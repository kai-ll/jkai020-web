(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function Hb(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ph={exports:{}},he={};var o_;function Gb(){if(o_)return he;o_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(G){return G===null||typeof G!="object"?null:(G=b&&G[b]||G["@@iterator"],typeof G=="function"?G:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,_={};function z(G,St,nt){this.props=G,this.context=St,this.refs=_,this.updater=nt||w}z.prototype.isReactComponent={},z.prototype.setState=function(G,St){if(typeof G!="object"&&typeof G!="function"&&G!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,G,St,"setState")},z.prototype.forceUpdate=function(G){this.updater.enqueueForceUpdate(this,G,"forceUpdate")};function O(){}O.prototype=z.prototype;function N(G,St,nt){this.props=G,this.context=St,this.refs=_,this.updater=nt||w}var F=N.prototype=new O;F.constructor=N,S(F,z.prototype),F.isPureReactComponent=!0;var P=Array.isArray;function L(){}var j={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function D(G,St,nt){var ct=nt.ref;return{$$typeof:o,type:G,key:St,ref:ct!==void 0?ct:null,props:nt}}function q(G,St){return D(G.type,St,G.props)}function X(G){return typeof G=="object"&&G!==null&&G.$$typeof===o}function dt(G){var St={"=":"=0",":":"=2"};return"$"+G.replace(/[=:]/g,function(nt){return St[nt]})}var bt=/\/+/g;function $(G,St){return typeof G=="object"&&G!==null&&G.key!=null?dt(""+G.key):St.toString(36)}function Z(G){switch(G.status){case"fulfilled":return G.value;case"rejected":throw G.reason;default:switch(typeof G.status=="string"?G.then(L,L):(G.status="pending",G.then(function(St){G.status==="pending"&&(G.status="fulfilled",G.value=St)},function(St){G.status==="pending"&&(G.status="rejected",G.reason=St)})),G.status){case"fulfilled":return G.value;case"rejected":throw G.reason}}throw G}function tt(G,St,nt,ct,Ct){var Nt=typeof G;(Nt==="undefined"||Nt==="boolean")&&(G=null);var Ot=!1;if(G===null)Ot=!0;else switch(Nt){case"bigint":case"string":case"number":Ot=!0;break;case"object":switch(G.$$typeof){case o:case e:Ot=!0;break;case v:return Ot=G._init,tt(Ot(G._payload),St,nt,ct,Ct)}}if(Ot)return Ct=Ct(G),Ot=ct===""?"."+$(G,0):ct,P(Ct)?(nt="",Ot!=null&&(nt=Ot.replace(bt,"$&/")+"/"),tt(Ct,St,nt,"",function(fe){return fe})):Ct!=null&&(X(Ct)&&(Ct=q(Ct,nt+(Ct.key==null||G&&G.key===Ct.key?"":(""+Ct.key).replace(bt,"$&/")+"/")+Ot)),St.push(Ct)),1;Ot=0;var Dt=ct===""?".":ct+":";if(P(G))for(var Yt=0;Yt<G.length;Yt++)ct=G[Yt],Nt=Dt+$(ct,Yt),Ot+=tt(ct,St,nt,Nt,Ct);else if(Yt=T(G),typeof Yt=="function")for(G=Yt.call(G),Yt=0;!(ct=G.next()).done;)ct=ct.value,Nt=Dt+$(ct,Yt++),Ot+=tt(ct,St,nt,Nt,Ct);else if(Nt==="object"){if(typeof G.then=="function")return tt(Z(G),St,nt,ct,Ct);throw St=String(G),Error("Objects are not valid as a React child (found: "+(St==="[object Object]"?"object with keys {"+Object.keys(G).join(", ")+"}":St)+"). If you meant to render a collection of children, use an array instead.")}return Ot}function it(G,St,nt){if(G==null)return G;var ct=[],Ct=0;return tt(G,ct,"","",function(Nt){return St.call(nt,Nt,Ct++)}),ct}function _t(G){if(G._status===-1){var St=G._result,nt=St();nt.then(function(ct){(G._status===0||G._status===-1)&&(G._status=1,G._result=ct,nt.status===void 0&&(nt.status="fulfilled",nt.value=ct))},function(ct){(G._status===0||G._status===-1)&&(G._status=2,G._result=ct,nt.status===void 0&&(nt.status="rejected",nt.reason=ct))}),G._status===-1&&(G._status=0,G._result=nt)}if(G._status===1)return G._result.default;throw G._result}var vt=typeof reportError=="function"?reportError:function(G){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var St=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof G=="object"&&G!==null&&typeof G.message=="string"?String(G.message):String(G),error:G});if(!window.dispatchEvent(St))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",G);return}console.error(G)};function wt(G){var St=j.T,nt={};nt.types=St!==null?St.types:null,j.T=nt;try{var ct=G(),Ct=j.S;Ct!==null&&Ct(nt,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(L,vt)}catch(Nt){vt(Nt)}finally{St!==null&&nt.types!==null&&(St.types=nt.types),j.T=St}}function le(G){var St=j.T;if(St!==null){var nt=St.types;nt===null?St.types=[G]:nt.indexOf(G)===-1&&nt.push(G)}else wt(le.bind(null,G))}var Ee={map:it,forEach:function(G,St,nt){it(G,function(){St.apply(this,arguments)},nt)},count:function(G){var St=0;return it(G,function(){St++}),St},toArray:function(G){return it(G,function(St){return St})||[]},only:function(G){if(!X(G))throw Error("React.Children.only expected to receive a single React element child.");return G}};return he.Activity=m,he.Children=Ee,he.Component=z,he.Fragment=i,he.Profiler=l,he.PureComponent=N,he.StrictMode=r,he.Suspense=g,he.ViewTransition=y,he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=j,he.__COMPILER_RUNTIME={__proto__:null,c:function(G){return j.H.useMemoCache(G)}},he.addTransitionType=le,he.cache=function(G){return function(){return G.apply(null,arguments)}},he.cacheSignal=function(){return null},he.cloneElement=function(G,St,nt){if(G==null)throw Error("The argument must be a React element, but you passed "+G+".");var ct=S({},G.props),Ct=G.key;if(St!=null)for(Nt in St.key!==void 0&&(Ct=""+St.key),St)!C.call(St,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&St.ref===void 0||(ct[Nt]=St[Nt]);var Nt=arguments.length-2;if(Nt===1)ct.children=nt;else if(1<Nt){for(var Ot=Array(Nt),Dt=0;Dt<Nt;Dt++)Ot[Dt]=arguments[Dt+2];ct.children=Ot}return D(G.type,Ct,ct)},he.createContext=function(G){return G={$$typeof:d,_currentValue:G,_currentValue2:G,_threadCount:0,Provider:null,Consumer:null},G.Provider=G,G.Consumer={$$typeof:f,_context:G},G},he.createElement=function(G,St,nt){var ct,Ct={},Nt=null;if(St!=null)for(ct in St.key!==void 0&&(Nt=""+St.key),St)C.call(St,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(Ct[ct]=St[ct]);var Ot=arguments.length-2;if(Ot===1)Ct.children=nt;else if(1<Ot){for(var Dt=Array(Ot),Yt=0;Yt<Ot;Yt++)Dt[Yt]=arguments[Yt+2];Ct.children=Dt}if(G&&G.defaultProps)for(ct in Ot=G.defaultProps,Ot)Ct[ct]===void 0&&(Ct[ct]=Ot[ct]);return D(G,Nt,Ct)},he.createRef=function(){return{current:null}},he.forwardRef=function(G){return{$$typeof:h,render:G}},he.isValidElement=X,he.lazy=function(G){return{$$typeof:v,_payload:{_status:-1,_result:G},_init:_t}},he.memo=function(G,St){return{$$typeof:p,type:G,compare:St===void 0?null:St}},he.startTransition=wt,he.unstable_useCacheRefresh=function(){return j.H.useCacheRefresh()},he.use=function(G){return j.H.use(G)},he.useActionState=function(G,St,nt){return j.H.useActionState(G,St,nt)},he.useCallback=function(G,St){return j.H.useCallback(G,St)},he.useContext=function(G){return j.H.useContext(G)},he.useDebugValue=function(){},he.useDeferredValue=function(G,St){return j.H.useDeferredValue(G,St)},he.useEffect=function(G,St){return j.H.useEffect(G,St)},he.useEffectEvent=function(G){return j.H.useEffectEvent(G)},he.useId=function(){return j.H.useId()},he.useImperativeHandle=function(G,St,nt){return j.H.useImperativeHandle(G,St,nt)},he.useInsertionEffect=function(G,St){return j.H.useInsertionEffect(G,St)},he.useLayoutEffect=function(G,St){return j.H.useLayoutEffect(G,St)},he.useMemo=function(G,St){return j.H.useMemo(G,St)},he.useOptimistic=function(G,St){return j.H.useOptimistic(G,St)},he.useReducer=function(G,St,nt){return j.H.useReducer(G,St,nt)},he.useRef=function(G){return j.H.useRef(G)},he.useState=function(G){return j.H.useState(G)},he.useSyncExternalStore=function(G,St,nt){return j.H.useSyncExternalStore(G,St,nt)},he.useTransition=function(){return j.H.useTransition()},he.version="19.3.1",he}var l_;function Vp(){return l_||(l_=1,ph.exports=Gb()),ph.exports}var me=Vp();const B=Hb(me);var mh={exports:{}},dl={},gh={exports:{}},xh={};var c_;function Vb(){return c_||(c_=1,(function(o){function e(Z,tt){var it=Z.length;Z.push(tt);t:for(;0<it;){var _t=it-1>>>1,vt=Z[_t];if(0<l(vt,tt))Z[_t]=tt,Z[it]=vt,it=_t;else break t}}function i(Z){return Z.length===0?null:Z[0]}function r(Z){if(Z.length===0)return null;var tt=Z[0],it=Z.pop();if(it!==tt){Z[0]=it;t:for(var _t=0,vt=Z.length,wt=vt>>>1;_t<wt;){var le=2*(_t+1)-1,Ee=Z[le],G=le+1,St=Z[G];if(0>l(Ee,it))G<vt&&0>l(St,Ee)?(Z[_t]=St,Z[G]=it,_t=G):(Z[_t]=Ee,Z[le]=it,_t=le);else if(G<vt&&0>l(St,it))Z[_t]=St,Z[G]=it,_t=G;else break t}}return tt}function l(Z,tt){var it=Z.sortIndex-tt.sortIndex;return it!==0?it:Z.id-tt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],p=[],v=1,m=null,y=3,b=!1,T=!1,w=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function N(Z){for(var tt=i(p);tt!==null;){if(tt.callback===null)r(p);else if(tt.startTime<=Z)r(p),tt.sortIndex=tt.expirationTime,e(g,tt);else break;tt=i(p)}}function F(Z){if(w=!1,N(Z),!T)if(i(g)!==null)T=!0,P||(P=!0,X());else{var tt=i(p);tt!==null&&$(F,tt.startTime-Z)}}var P=!1,L=-1,j=5,C=-1;function D(){return S?!0:!(o.unstable_now()-C<j)}function q(){if(S=!1,P){var Z=o.unstable_now();C=Z;var tt=!0;try{t:{T=!1,w&&(w=!1,z(L),L=-1),b=!0;var it=y;try{e:{for(N(Z),m=i(g);m!==null&&!(m.expirationTime>Z&&D());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,y=m.priorityLevel;var vt=_t(m.expirationTime<=Z);if(Z=o.unstable_now(),typeof vt=="function"){m.callback=vt,N(Z),tt=!0;break e}m===i(g)&&r(g),N(Z)}else r(g);m=i(g)}if(m!==null)tt=!0;else{var wt=i(p);wt!==null&&$(F,wt.startTime-Z),tt=!1}}break t}finally{m=null,y=it,b=!1}tt=void 0}}finally{tt?X():P=!1}}}var X;if(typeof O=="function")X=function(){O(q)};else if(typeof MessageChannel<"u"){var dt=new MessageChannel,bt=dt.port2;dt.port1.onmessage=q,X=function(){bt.postMessage(null)}}else X=function(){_(q,0)};function $(Z,tt){L=_(function(){Z(o.unstable_now())},tt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Z){Z.callback=null},o.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<Z?Math.floor(1e3/Z):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(Z){switch(y){case 1:case 2:case 3:var tt=3;break;default:tt=y}var it=y;y=tt;try{return Z()}finally{y=it}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(Z,tt){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var it=y;y=Z;try{return tt()}finally{y=it}},o.unstable_scheduleCallback=function(Z,tt,it){var _t=o.unstable_now();switch(typeof it=="object"&&it!==null?(it=it.delay,it=typeof it=="number"&&0<it?_t+it:_t):it=_t,Z){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=it+vt,Z={id:v++,callback:tt,priorityLevel:Z,startTime:it,expirationTime:vt,sortIndex:-1},it>_t?(Z.sortIndex=it,e(p,Z),i(g)===null&&Z===i(p)&&(w?(z(L),L=-1):w=!0,$(F,it-_t))):(Z.sortIndex=vt,e(g,Z),T||b||(T=!0,P||(P=!0,X()))),Z},o.unstable_shouldYield=D,o.unstable_wrapCallback=function(Z){var tt=y;return function(){var it=y;y=tt;try{return Z.apply(this,arguments)}finally{y=it}}}})(xh)),xh}var u_;function Xb(){return u_||(u_=1,gh.exports=Vb()),gh.exports}var _h={exports:{}},Hn={};var f_;function kb(){if(f_)return Hn;f_=1;var o=Vp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,m,y){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:v,containerInfo:m,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Hn.browser=function(v){return{$$typeof:f,_reason:v}},Hn.createPortal=function(v,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(v,m,null,y)},Hn.flushSync=function(v){var m=g.T,y=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=m,r.p=y,r.d.f()}},Hn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},Hn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Hn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var y=m.as,b=p(y,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,w=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:w}):y==="script"&&r.d.X(v,{crossOrigin:b,integrity:T,fetchPriority:w,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Hn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=p(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},Hn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,b=p(y,m.crossOrigin);r.d.L(v,y,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Hn.preloadModule=function(v,m){if(typeof v=="string")if(m){var y=p(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},Hn.requestFormReset=function(v){r.d.r(v)},Hn.unstable_batchedUpdates=function(v,m){return v(m)},Hn.useFormState=function(v,m,y){return g.H.useFormState(v,m,y)},Hn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var d_;function qb(){if(d_)return _h.exports;d_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_h.exports=kb(),_h.exports}var h_;function Yb(){if(h_)return dl;h_=1;var o=Xb(),e=Vp(),i=qb();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(s=c.return,s!==null){a=s;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return g(c),t;if(u===s)return g(c),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=c,s=u;else{for(var x=!1,E=c.child;E;){if(E===a){x=!0,a=c,s=u;break}if(E===s){x=!0,s=c,a=u;break}E=E.sibling}if(!x){for(E=u.child;E;){if(E===a){x=!0,a=u,s=c;break}if(E===s){x=!0,s=u,a=c;break}E=E.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,c,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=y(t);return a===null||w(n,t,a.child,{foundSelf:!1}),n}function w(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var _=null,z=null;function O(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function N(t,n,a){return t===a?(z=t,!1):t===n?(z!==null&&(_=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var s=0,c=t;c;c=a(c))s++;c=0;for(var u=n;u;u=a(u))c++;for(;0<s-c;)t=a(t),s--;for(;0<c-s;)n=a(n),c--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,j=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),dt=Symbol.for("react.profiler"),bt=Symbol.for("react.consumer"),$=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),tt=Symbol.for("react.suspense"),it=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),wt=Symbol.for("react.activity"),le=Symbol.for("react.legacy_hidden"),Ee=Symbol.for("react.memo_cache_sentinel"),G=Symbol.for("react.view_transition"),St=Symbol.for("react.recoverable"),nt=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=nt&&t[nt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case q:return"Fragment";case dt:return"Profiler";case X:return"StrictMode";case tt:return"Suspense";case it:return"SuspenseList";case wt:return"Activity";case G:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case D:return"Portal";case $:return t.displayName||"Context";case bt:return(t._context.displayName||"Context")+".Consumer";case Z:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var Ot=Array.isArray,Dt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Yt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe={pending:!1,data:null,method:null,action:null},Be=[],V=-1;function ae(t){return{current:t}}function Qt(t){0>V||(t.current=Be[V],Be[V]=null,V--)}function Gt(t,n){V++,Be[V]=t.current,t.current=n}var Vt=ae(null),Fe=ae(null),Zt=ae(null),ce=ae(null);function I(t,n){switch(Gt(Zt,n),Gt(Fe,t),Gt(Vt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?gx(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=gx(n),t=xx(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(Vt),Gt(Vt,t)}function M(){Qt(Vt),Qt(Fe),Qt(Zt)}function ot(t){var n=t.memoizedState;n!==null&&(Xr._currentValue=n.memoizedState,Gt(ce,t)),n=Vt.current;var a=xx(n,t.type);n!==a&&(Gt(Fe,t),Gt(Vt,a))}function Tt(t){Fe.current===t&&(Qt(Vt),Qt(Fe)),ce.current===t&&(Qt(ce),Xr._currentValue=fe)}var Rt,xt;function Wt(t){if(Rt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Rt=n&&n[1]||"",xt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Rt+t+xt}var It=!1;function te(t,n){if(!t||It)return"";It=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Mt=function(){throw Error()};if(Object.defineProperty(Mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Mt,[])}catch(Bt){var K=Bt}Reflect.construct(t,[],Mt)}else{try{Mt.call()}catch(Bt){K=Bt}Mt=!1;try{var lt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Mt=!0,new t}finally{Mt&&(lt!==void 0?Object.defineProperty(t.prototype,"props",lt):delete t.prototype.props)}}}else{try{throw Error()}catch(Bt){K=Bt}(Mt=t())&&typeof Mt.catch=="function"&&Mt.catch(function(){})}}catch(Bt){if(Bt&&K&&typeof Bt.stack=="string")return[Bt.stack,K.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),x=u[0],E=u[1];if(x&&E){var H=x.split(`
`),J=E.split(`
`);for(c=s=0;s<H.length&&!H[s].includes("DetermineComponentFrameRoot");)s++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(s===H.length||c===J.length)for(s=H.length-1,c=J.length-1;1<=s&&0<=c&&H[s]!==J[c];)c--;for(;1<=s&&0<=c;s--,c--)if(H[s]!==J[c]){if(s!==1||c!==1)do if(s--,c--,0>c||H[s]!==J[c]){var ut=`
`+H[s].replace(" at new "," at ");return t.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",t.displayName)),ut}while(1<=s&&0<=c);break}}}finally{It=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Wt(a):""}function Kt(t,n){switch(t.tag){case 26:case 27:case 5:return Wt(t.type);case 16:return Wt("Lazy");case 13:return t.child!==n&&n!==null?Wt("Suspense Fallback"):Wt("Suspense");case 19:return Wt("SuspenseList");case 0:case 15:return te(t.type,!1);case 11:return te(t.type.render,!1);case 1:return te(t.type,!0);case 31:return Wt("Activity");case 30:return Wt("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=Kt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Lt=Object.prototype.hasOwnProperty,ne=o.unstable_scheduleCallback,ie=o.unstable_cancelCallback,A=o.unstable_shouldYield,k=o.unstable_requestPaint,R=o.unstable_now,Y=o.unstable_getCurrentPriorityLevel,st=o.unstable_ImmediatePriority,yt=o.unstable_UserBlockingPriority,gt=o.unstable_NormalPriority,ht=o.unstable_LowPriority,Ut=o.unstable_IdlePriority,kt=o.log,re=o.unstable_setDisableYieldValue,Jt=null,ve=null;function Ke(t){if(typeof kt=="function"&&re(t),ve&&typeof ve.setStrictMode=="function")try{ve.setStrictMode(Jt,t)}catch{}}var gn=Math.clz32?Math.clz32:on,Fa=Math.log,rn=Math.LN2;function on(t){return t>>>=0,t===0?32:31-(Fa(t)/rn|0)|0}var En=256,Ms=262144,Ts=4194304;function vi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function As(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var c=0,u=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~u,s!==0?c=vi(s):(x&=E,x!==0?c=vi(x):a||(a=E&~t,a!==0&&(c=vi(a))))):(E=s&~u,E!==0?c=vi(E):x!==0?c=vi(x):a||(a=s&~t,a!==0&&(c=vi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function qi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function So(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-gn(a),c=1<<s;n|=t[s],a&=~c}return n}function Ul(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nl(){var t=Ts;return Ts<<=1,(Ts&62914560)===0&&(Ts=4194304),t}function bo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Rs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Vu(t,n,a,s,c,u){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,H=t.expirationTimes,J=t.hiddenUpdates;for(a=x&~a;0<a;){var ut=31-gn(a),Mt=1<<ut;E[ut]=0,H[ut]=-1;var K=J[ut];if(K!==null)for(J[ut]=null,ut=0;ut<K.length;ut++){var lt=K[ut];lt!==null&&(lt.lane&=-536870913)}a&=~Mt}s!==0&&Ll(t,s,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(x&~n))}function Ll(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-gn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Ol(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-gn(a),c=1<<s;c&n|t[s]&n&&(t[s]|=n),a&=~c}}function U(t,n){var a=n&-n;return a=(a&42)!==0?1:et(a),(a&(t.suspendedLanes|n))!==0?0:a}function et(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function pt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function mt(){var t=Yt.p;return t!==0?t:(t=window.event,t===void 0?32:t_(t.type))}function at(t,n){var a=Yt.p;try{return Yt.p=t,n()}finally{Yt.p=a}}var Pt=Math.random().toString(36).slice(2),zt="__reactFiber$"+Pt,Ft="__reactProps$"+Pt,Xt="__reactContainer$"+Pt,oe="__reactEvents$"+Pt,de="__reactListeners$"+Pt,se="__reactHandles$"+Pt,Me="__reactResources$"+Pt,Oe="__reactMarker$"+Pt,Qe="__reactLoad$"+Pt;function Je(t){delete t[zt],delete t[Ft],delete t[de],delete t[se]}function Le(t){var n;if(n=t[zt])return n;for(var a=t.parentNode;a;){if(n=a[Xt]||a[zt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Ox(t);t!==null;){if(a=t[zt])return a;t=Ox(t)}return n}t=a,a=t.parentNode}return null}function $t(t){if(t=t[zt]||t[Xt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Xe(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Te(t){var n=t[Me];return n||(n=t[Me]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ze(t){t[Oe]=!0}function la(t){t[Qe]=void 0}var Gn=new Set,Ha={};function He(t,n){hn(t,n),hn(t+"Capture",n)}function hn(t,n){for(Ha[t]=n,t=0;t<n.length;t++)Gn.add(n[t])}var Jn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},On={};function Eo(t){return Lt.call(On,t)?!0:Lt.call(Cn,t)?!1:Jn.test(t)?On[t]=!0:(Cn[t]=!0,!1)}var Se=!1;function nm(){var t=Se;return Se=!1,t}function Pl(t,n,a){if(Eo(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ca(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function oi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function im(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ry(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Xu(t){if(!t._valueTracker){var n=im(t)?"checked":"value";t._valueTracker=ry(t,n,""+t[n])}}function am(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=im(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var oy=/[\n"\\]/g;function yi(t){return t.replace(oy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ku(t,n,a,s,c,u,x,E){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+oi(n)):t.value!==""+oi(n)&&(t.value=""+oi(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?qu(t,oi(t.value)):qu(t,oi(n)):a!=null?qu(t,oi(a)):s!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+oi(E):t.removeAttribute("name")}function sm(t,n,a,s,c,u,x,E){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Xu(t);return}a=a!=null?""+oi(a):"",n=n!=null?""+oi(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??c,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Xu(t)}function qu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function or(t,n,a,s){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&s&&(t[a].defaultSelected=!0)}else{for(a=""+oi(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,s&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function rm(t,n,a){if(n!=null&&(n=""+oi(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+oi(a):""}function om(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Ot(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=oi(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Xu(t)}function lr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ly=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function lm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||ly.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function cm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Se=!0);for(var c in n)s=n[c],n.hasOwnProperty(c)&&a[c]!==s&&(lm(t,c,s),Se=!0)}else for(var u in n)n.hasOwnProperty(u)&&lm(t,u,n[u])}function Yu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return uy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Yi(){}var Wu=null;function ju(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var cr=null,ur=null;function um(t){var n=$t(t);if(n&&(t=n.stateNode)){var a=t[Ft]||null;t:switch(t=n.stateNode,n.type){case"input":if(ku(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var c=s[Ft]||null;if(!c)throw Error(r(90));ku(s,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&am(s)}break t;case"textarea":rm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&or(t,!!a.multiple,n,!1)}}}var Zu=!1;function fm(t,n,a){if(Zu)return t(n,a);Zu=!0;try{var s=t(n);return s}finally{if(Zu=!1,(cr!==null||ur!==null)&&(Ic(),cr&&(n=cr,t=ur,ur=cr=null,um(n),t)))for(n=0;n<t.length;n++)um(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ft]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ua=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ku=!1;if(ua)try{var To={};Object.defineProperty(To,"passive",{get:function(){Ku=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Ku=!1}var Ga=null,Qu=null,Bl=null;function dm(){if(Bl)return Bl;var t,n=Qu,a=n.length,s,c="value"in Ga?Ga.value:Ga.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(s=1;s<=x&&n[a-s]===c[u-s];s++);return Bl=c.slice(t,1<s?1-s:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function hm(){return!1}function Yn(t){function n(a,s,c,u,x){this._reactName=a,this._targetInst=c,this.type=s,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(u):u[E]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Hl:hm,this.isPropagationStopped=hm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Yn(Va),Ao=L({},Va,{view:0,detail:0}),fy=Yn(Ao),Ju,$u,Ro,Vl=L({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ef,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ro&&(Ro&&t.type==="mousemove"?(Ju=t.screenX-Ro.screenX,$u=t.screenY-Ro.screenY):$u=Ju=0,Ro=t),Ju)},movementY:function(t){return"movementY"in t?t.movementY:$u}}),pm=Yn(Vl),dy=L({},Vl,{dataTransfer:0}),hy=Yn(dy),py=L({},Ao,{relatedTarget:0}),tf=Yn(py),my=L({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),gy=Yn(my),xy=L({},Va,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_y=Yn(xy),vy=L({},Va,{data:0}),mm=Yn(vy),yy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},by={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ey(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=by[t])?!!n[t]:!1}function ef(){return Ey}var My=L({},Ao,{key:function(t){if(t.key){var n=yy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Sy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ef,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ty=Yn(My),Ay=L({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gm=Yn(Ay),Ry=L({},Va,{submitter:0}),Cy=Yn(Ry),wy=L({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ef}),Dy=Yn(wy),Uy=L({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ny=Yn(Uy),Ly=L({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Oy=Yn(Ly),Py=L({},Va,{newState:0,oldState:0,source:0}),zy=Yn(Py),Iy=[9,13,27,32],nf=ua&&"CompositionEvent"in window,Co=null;ua&&"documentMode"in document&&(Co=document.documentMode);var By=ua&&"TextEvent"in window&&!Co,xm=ua&&(!nf||Co&&8<Co&&11>=Co),_m=" ",vm=!1;function ym(t,n){switch(t){case"keyup":return Iy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var fr=!1;function Fy(t,n){switch(t){case"compositionend":return Sm(n);case"keypress":return n.which!==32?null:(vm=!0,_m);case"textInput":return t=n.data,t===_m&&vm?null:t;default:return null}}function Hy(t,n){if(fr)return t==="compositionend"||!nf&&ym(t,n)?(t=dm(),Bl=Qu=Ga=null,fr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return xm&&n.locale!=="ko"?null:n.data;default:return null}}var Gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Gy[t.type]:n==="textarea"}function Em(t,n,a,s){cr?ur?ur.push(s):ur=[s]:cr=s,n=Xc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var wo=null,Do=null;function Vy(t){ux(t,0)}function Xl(t){var n=Xe(t);if(am(n))return t}function Mm(t,n){if(t==="change")return n}var Tm=!1;if(ua){var af;if(ua){var sf="oninput"in document;if(!sf){var Am=document.createElement("div");Am.setAttribute("oninput","return;"),sf=typeof Am.oninput=="function"}af=sf}else af=!1;Tm=af&&(!document.documentMode||9<document.documentMode)}function Rm(){wo&&(wo.detachEvent("onpropertychange",Cm),Do=wo=null)}function Cm(t){if(t.propertyName==="value"&&Xl(Do)){var n=[];Em(n,Do,t,ju(t)),fm(Vy,n)}}function Xy(t,n,a){t==="focusin"?(Rm(),wo=n,Do=a,wo.attachEvent("onpropertychange",Cm)):t==="focusout"&&Rm()}function ky(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Do)}function qy(t,n){if(t==="click")return Xl(n)}function Yy(t,n){if(t==="input"||t==="change")return Xl(n)}function Wy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var li=typeof Object.is=="function"?Object.is:Wy;function Uo(t,n){if(li(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var c=a[s];if(!Lt.call(n,c)||!li(t[c],n[c]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dm(t,n){var a=wm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=wm(a)}}function Um(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Um(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Nm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=rf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=rf(t.document)}return n}function of(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var jy=ua&&"documentMode"in document&&11>=document.documentMode,dr=null,lf=null,No=null,cf=!1;function Lm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;cf||dr==null||dr!==rf(s)||(s=dr,"selectionStart"in s&&of(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),No&&Uo(No,s)||(No=s,s=Xc(lf,"onSelect"),0<s.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=dr)))}function Cs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var hr={animationend:Cs("Animation","AnimationEnd"),animationiteration:Cs("Animation","AnimationIteration"),animationstart:Cs("Animation","AnimationStart"),transitionrun:Cs("Transition","TransitionRun"),transitionstart:Cs("Transition","TransitionStart"),transitioncancel:Cs("Transition","TransitionCancel"),transitionend:Cs("Transition","TransitionEnd")},uf={},Om={};ua&&(Om=document.createElement("div").style,"AnimationEvent"in window||(delete hr.animationend.animation,delete hr.animationiteration.animation,delete hr.animationstart.animation),"TransitionEvent"in window||delete hr.transitionend.transition);function ws(t){if(uf[t])return uf[t];if(!hr[t])return t;var n=hr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Om)return uf[t]=n[a];return t}var Pm=ws("animationend"),zm=ws("animationiteration"),Im=ws("animationstart"),Zy=ws("transitionrun"),Ky=ws("transitionstart"),Qy=ws("transitioncancel"),Bm=ws("transitionend"),Fm=new Map,ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ff.push("scrollEnd");function Oi(t,n){Fm.set(t,n),He(n,[t])}var Jy=0;function fa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Bi.identifierPrefix;var a=Jy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Hm(t){if(t==null||typeof t=="string")return t;var n=null,a=Lr;if(a!==null)for(var s=0;s<a.length;s++){var c=t[a[s]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function da(t,n){return t=Hm(t),n=Hm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Si=[],pr=0,df=0;function ql(){for(var t=pr,n=df=pr=0;n<t;){var a=Si[n];Si[n++]=null;var s=Si[n];Si[n++]=null;var c=Si[n];Si[n++]=null;var u=Si[n];if(Si[n++]=null,s!==null&&c!==null){var x=s.pending;x===null?c.next=c:(c.next=x.next,x.next=c),s.pending=c}u!==0&&Gm(a,c,u)}}function Yl(t,n,a,s){Si[pr++]=t,Si[pr++]=n,Si[pr++]=a,Si[pr++]=s,df|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hf(t,n,a,s){return Yl(t,n,a,s),Wl(t)}function Ds(t,n){return Yl(t,null,null,n),Wl(t)}function Gm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-gn(a),t=u.hiddenUpdates,s=t[c],s===null?t[c]=[n]:s.push(n),n.lane=a|536870912),u):null}function Wl(t){if(50<tl)throw tl=0,zc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var mr={};function $y(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,n,a,s){return new $y(t,n,a,s)}function pf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ha(t,n){var a=t.alternate;return a===null?(a=$n(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Vm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,s,c,u){var x=0;if(s=t,typeof s=="function")pf(s)&&(x=1);else if(typeof s=="string")x=Rb(t,a,Vt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case wt:return t=$n(31,a,n,c),t.elementType=wt,t.lanes=u,t;case q:return Us(a.children,c,u,n);case X:x=8,c|=24;break;case dt:return t=$n(12,a,n,c|2),t.elementType=dt,t.lanes=u,t;case tt:return t=$n(13,a,n,c),t.elementType=tt,t.lanes=u,t;case it:return t=$n(19,a,n,c),t.elementType=it,t.lanes=u,t;case le:case G:return t=c|32,t=$n(30,a,n,t),t.elementType=G,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case $:x=10;break t;case bt:x=9;break t;case Z:x=11;break t;case _t:x=14;break t;case vt:x=16,s=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=$n(x,a,n,c),n.elementType=t,n.type=s,n.lanes=u,n}function Us(t,n,a,s){return t=$n(7,t,s,n),t.lanes=a,t}function mf(t,n,a){return t=$n(6,t,null,n),t.lanes=a,t}function Xm(t){var n=$n(18,null,null,0);return n.stateNode=t,n}function gf(t,n,a){return n=$n(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var km=new WeakMap;function bi(t,n){if(typeof t=="object"&&t!==null){var a=km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},km.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var gr=[],xr=0,Zl=null,Lo=0,Ei=[],Mi=0,Xa=null,Wi=1,ji="";function pa(t,n){gr[xr++]=Lo,gr[xr++]=Zl,Zl=t,Lo=n}function qm(t,n,a){Ei[Mi++]=Wi,Ei[Mi++]=ji,Ei[Mi++]=Xa,Xa=t;var s=Wi;t=ji;var c=32-gn(s)-1;s&=~(1<<c),a+=1;var u=32-gn(n)+c;if(30<u){var x=c-c%5;u=(s&(1<<x)-1).toString(32),s>>=x,c-=x,Wi=1<<32-gn(n)+c|a<<c|s,ji=u+t}else Wi=1<<u|a<<c|s,ji=t}function Kl(t){t.return!==null&&(pa(t,1),qm(t,1,0))}function xf(t){for(;t===Zl;)Zl=gr[--xr],gr[xr]=null,Lo=gr[--xr],gr[xr]=null;for(;t===Xa;)Xa=Ei[--Mi],Ei[Mi]=null,ji=Ei[--Mi],Ei[Mi]=null,Wi=Ei[--Mi],Ei[Mi]=null}function Ym(t,n){Ei[Mi++]=Wi,Ei[Mi++]=ji,Ei[Mi++]=Xa,Wi=n.id,ji=n.overflow,Xa=t}var wn=null,tn=null,Ae=!1,ka=null,Ti=!1,_f=Error(r(519));function qa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(bi(n,t)),_f}function Wm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[zt]=t,n[Ft]=s,a){case"dialog":Ce("cancel",n),Ce("close",n);break;case"iframe":case"object":case"embed":Ce("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)Ce(nl[a],n);break;case"source":Ce("error",n);break;case"img":case"image":case"link":Ce("error",n),Ce("load",n);break;case"details":Ce("toggle",n);break;case"input":Ce("invalid",n),sm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ce("invalid",n);break;case"textarea":Ce("invalid",n),om(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||px(n.textContent,a)?(s.popover!=null&&(Ce("beforetoggle",n),Ce("toggle",n)),s.onScroll!=null&&Ce("scroll",n),s.onScrollEnd!=null&&Ce("scrollend",n),s.onClick!=null&&(n.onclick=Yi),n=!0):n=!1,n||qa(t,!0)}function Ql(t){for(wn=t.return;wn;)switch(wn.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:wn=wn.return}}function _r(t){if(t!==wn)return!1;if(!Ae)return Ql(t),Ae=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jd(t.type,t.memoizedProps)),a=!a),a&&tn&&qa(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));tn=Lx(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));tn=Lx(t)}else n===27?(n=tn,os(t.type)?(t=ih,ih=null,tn=t):tn=n):tn=wn?Ri(t.stateNode.nextSibling):null;return!0}function Ns(){tn=wn=null,Ae=!1}function vf(){var t=ka;return t!==null&&(ni===null?ni=t:ni.push.apply(ni,t),ka=null),t}function Oo(t){ka===null?ka=[t]:ka.push(t)}var yf=ae(null),Ls=null,ma=null;function Ya(t,n,a){Gt(yf,n._currentValue),n._currentValue=a}function ga(t){t._currentValue=yf.current,Qt(yf)}function Jl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Sf(t,n,a,s){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;t:for(;u!==null;){var E=u;u=c;for(var H=0;H<n.length;H++)if(E.context===n[H]){u.lanes|=a,E=u.alternate,E!==null&&(E.lanes|=a),Jl(u.return,a,t),s||(x=null);break t}u=E.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(r(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),Jl(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Jl(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Os(t,n,a,s){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var E=c.type;li(c.pendingProps.value,x.value)||(t!==null?t.push(E):t=[E])}}else if(c===ce.current){if(x=c.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Xr):t=[Xr])}c=c.return}return t!==null&&Sf(n,t,a,s),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!li(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ps(t){Ls=t,ma=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Pn(t){return jm(Ls,t)}function tc(t,n){return Ls===null&&Ps(t),jm(t,n)}function jm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ma===null){if(t===null)throw Error(r(308));ma=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ma=ma.next=n;return a}var tS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},eS=o.unstable_scheduleCallback,nS=o.unstable_NormalPriority,xn={$$typeof:$,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new tS,data:new Map,refCount:0}}function Po(t){t.refCount--,t.refCount===0&&eS(nS,function(){t.controller.abort()})}function Zm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var zo=null;function iS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Io=null,Ef=0,zs=0,vr=null;function aS(t,n){if(Io===null){var a=Io=[];Ef=0,zs=Fd(),vr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Ef++,n.then(Km,Km),n}function Km(){if(--Ef===0&&(zo=null,Io!==null)){vr!==null&&(vr.status="fulfilled");var t=Io;Io=null,zs=0,vr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(s.status="rejected",s.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),s}var Qm=Dt.S;Dt.S=function(t,n){if(Xg=R(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&aS(t,n),zo!==null)for(var a=Ir;a!==null;)Zm(a,zo),a=a.next;if(a=t.types,a!==null){for(var s=Ir;s!==null;)Zm(s,a),s=s.next;if(zs!==0){s=zo,s===null&&(s=zo=[]);for(var c=0;c<a.length;c++){var u=a[c];s.indexOf(u)===-1&&s.push(u)}}}Qm!==null&&Qm(t,n)};var Is=ae(null);function Mf(){var t=Is.current;return t!==null?t:$e.pooledCache}function ec(t,n){n===null?Gt(Is,Is.current):Gt(Is,n.pool)}function Jm(){var t=Mf();return t===null?null:{parent:xn._currentValue,pool:t}}var yr=Error(r(460)),Tf=Error(r(474)),nc=Error(r(542)),ic={then:function(){}};function $m(t){return t=t.status,t==="fulfilled"||t==="rejected"}function t0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Yi,Yi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,n0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Yi,Yi);else{if(t=$e,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=s}},function(s){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,n0(t),t}throw Fs=n,yr}}function Bs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,yr):a}}var Fs=null;function e0(){if(Fs===null)throw Error(r(459));var t=Fs;return Fs=null,t}function n0(t){if(t===yr||t===nc)throw Error(r(483))}var Sr=null,Bo=0;function ac(t){var n=Bo;return Bo+=1,Sr===null&&(Sr=[]),t0(Sr,t,n)}function Wa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function sc(t,n){throw n.$$typeof===j?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function i0(t){function n(Q,W){if(t){var rt=Q.deletions;rt===null?(Q.deletions=[W],Q.flags|=16):rt.push(W)}}function a(Q,W){if(!t)return null;for(;W!==null;)n(Q,W),W=W.sibling;return null}function s(Q){for(var W=new Map;Q!==null;)Q.key===null?W.set(Q.index,Q):W.set(Q.key,Q),Q=Q.sibling;return W}function c(Q,W){return Q=ha(Q,W),Q.index=0,Q.sibling=null,Q}function u(Q,W,rt){return Q.index=rt,t?(rt=Q.alternate,rt!==null?(rt=rt.index,rt<W?(Q.flags|=2,W):rt):(Q.flags|=134217730,W)):(Q.flags|=1048576,W)}function x(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function E(Q,W,rt,Et){return W===null||W.tag!==6?(W=mf(rt,Q.mode,Et),W.return=Q,W):(W=c(W,rt),W.return=Q,W)}function H(Q,W,rt,Et){var qt=rt.type;return qt===q?(Q=ut(Q,W,rt.props.children,Et,rt.key),Wa(Q,rt),Q):W!==null&&(W.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===vt&&Bs(qt)===W.type)?(W=c(W,rt.props),Wa(W,rt),W.return=Q,W):(W=jl(rt.type,rt.key,rt.props,null,Q.mode,Et),Wa(W,rt),W.return=Q,W)}function J(Q,W,rt,Et){return W===null||W.tag!==4||W.stateNode.containerInfo!==rt.containerInfo||W.stateNode.implementation!==rt.implementation?(W=gf(rt,Q.mode,Et),W.return=Q,W):(W=c(W,rt.children||[]),W.return=Q,W)}function ut(Q,W,rt,Et,qt){return W===null||W.tag!==7?(W=Us(rt,Q.mode,Et,qt),W.return=Q,W):(W=c(W,rt),W.return=Q,W)}function Mt(Q,W,rt){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=mf(""+W,Q.mode,rt),W.return=Q,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case C:return rt=jl(W.type,W.key,W.props,null,Q.mode,rt),Wa(rt,W),rt.return=Q,rt;case D:return W=gf(W,Q.mode,rt),W.return=Q,W;case vt:return W=Bs(W),Mt(Q,W,rt)}if(Ot(W)||ct(W))return W=Us(W,Q.mode,rt,null),W.return=Q,W;if(typeof W.then=="function")return Mt(Q,ac(W),rt);if(W.$$typeof===$)return Mt(Q,tc(Q,W),rt);sc(Q,W)}return null}function K(Q,W,rt,Et){var qt=W!==null?W.key:null;if(typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint")return qt!==null?null:E(Q,W,""+rt,Et);if(typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case C:return rt.key===qt?H(Q,W,rt,Et):null;case D:return rt.key===qt?J(Q,W,rt,Et):null;case vt:return rt=Bs(rt),K(Q,W,rt,Et)}if(Ot(rt)||ct(rt))return qt!==null?null:ut(Q,W,rt,Et,null);if(typeof rt.then=="function")return K(Q,W,ac(rt),Et);if(rt.$$typeof===$)return K(Q,W,tc(Q,rt),Et);sc(Q,rt)}return null}function lt(Q,W,rt,Et,qt){if(typeof Et=="string"&&Et!==""||typeof Et=="number"||typeof Et=="bigint")return Q=Q.get(rt)||null,E(W,Q,""+Et,qt);if(typeof Et=="object"&&Et!==null){switch(Et.$$typeof){case C:return Q=Q.get(Et.key===null?rt:Et.key)||null,H(W,Q,Et,qt);case D:return Q=Q.get(Et.key===null?rt:Et.key)||null,J(W,Q,Et,qt);case vt:return Et=Bs(Et),lt(Q,W,rt,Et,qt)}if(Ot(Et)||ct(Et))return Q=Q.get(rt)||null,ut(W,Q,Et,qt,null);if(typeof Et.then=="function")return lt(Q,W,rt,ac(Et),qt);if(Et.$$typeof===$)return lt(Q,W,rt,tc(W,Et),qt);sc(W,Et)}return null}function Bt(Q,W,rt,Et){for(var qt=null,Ue=null,ee=W,ue=W=0,yn=null;ee!==null&&ue<rt.length;ue++){ee.index>ue?(yn=ee,ee=null):yn=ee.sibling;var Pe=K(Q,ee,rt[ue],Et);if(Pe===null){ee===null&&(ee=yn);break}t&&ee&&Pe.alternate===null&&n(Q,ee),W=u(Pe,W,ue),Ue===null?qt=Pe:Ue.sibling=Pe,Ue=Pe,ee=yn}if(ue===rt.length)return a(Q,ee),Ae&&pa(Q,ue),qt;if(ee===null){for(;ue<rt.length;ue++)ee=Mt(Q,rt[ue],Et),ee!==null&&(W=u(ee,W,ue),Ue===null?qt=ee:Ue.sibling=ee,Ue=ee);return Ae&&pa(Q,ue),qt}for(ee=s(ee);ue<rt.length;ue++)yn=lt(ee,Q,ue,rt[ue],Et),yn!==null&&(t&&(Pe=yn.alternate,Pe!==null&&ee.delete(Pe.key===null?ue:Pe.key)),W=u(yn,W,ue),Ue===null?qt=yn:Ue.sibling=yn,Ue=yn);return t&&ee.forEach(function(ds){return n(Q,ds)}),Ae&&pa(Q,ue),qt}function jt(Q,W,rt,Et){if(rt==null)throw Error(r(151));for(var qt=null,Ue=null,ee=W,ue=W=0,yn=null,Pe=rt.next();ee!==null&&!Pe.done;ue++,Pe=rt.next()){ee.index>ue?(yn=ee,ee=null):yn=ee.sibling;var ds=K(Q,ee,Pe.value,Et);if(ds===null){ee===null&&(ee=yn);break}t&&ee&&ds.alternate===null&&n(Q,ee),W=u(ds,W,ue),Ue===null?qt=ds:Ue.sibling=ds,Ue=ds,ee=yn}if(Pe.done)return a(Q,ee),Ae&&pa(Q,ue),qt;if(ee===null){for(;!Pe.done;ue++,Pe=rt.next())Pe=Mt(Q,Pe.value,Et),Pe!==null&&(W=u(Pe,W,ue),Ue===null?qt=Pe:Ue.sibling=Pe,Ue=Pe);return Ae&&pa(Q,ue),qt}for(ee=s(ee);!Pe.done;ue++,Pe=rt.next())Pe=lt(ee,Q,ue,Pe.value,Et),Pe!==null&&(t&&(yn=Pe.alternate,yn!==null&&ee.delete(yn.key===null?ue:yn.key)),W=u(Pe,W,ue),Ue===null?qt=Pe:Ue.sibling=Pe,Ue=Pe);return t&&ee.forEach(function(Fb){return n(Q,Fb)}),Ae&&pa(Q,ue),qt}function _e(Q,W,rt,Et){if(typeof rt=="object"&&rt!==null&&rt.type===q&&rt.key===null&&rt.props.ref===void 0&&(rt=rt.props.children),typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case C:t:{for(var qt=rt.key;W!==null;){if(W.key===qt){if(qt=rt.type,qt===q){if(W.tag===7){a(Q,W.sibling),Et=c(W,rt.props.children),Wa(Et,rt),Et.return=Q,Q=Et;break t}}else if(W.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===vt&&Bs(qt)===W.type){a(Q,W.sibling),Et=c(W,rt.props),Wa(Et,rt),Et.return=Q,Q=Et;break t}a(Q,W);break}else n(Q,W);W=W.sibling}rt.type===q?(Et=Us(rt.props.children,Q.mode,Et,rt.key),Wa(Et,rt),Et.return=Q,Q=Et):(Et=jl(rt.type,rt.key,rt.props,null,Q.mode,Et),Wa(Et,rt),Et.return=Q,Q=Et)}return x(Q);case D:t:{for(qt=rt.key;W!==null;){if(W.key===qt)if(W.tag===4&&W.stateNode.containerInfo===rt.containerInfo&&W.stateNode.implementation===rt.implementation){a(Q,W.sibling),Et=c(W,rt.children||[]),Et.return=Q,Q=Et;break t}else{a(Q,W);break}else n(Q,W);W=W.sibling}Et=gf(rt,Q.mode,Et),Et.return=Q,Q=Et}return x(Q);case vt:return rt=Bs(rt),_e(Q,W,rt,Et)}if(Ot(rt))return Bt(Q,W,rt,Et);if(ct(rt)){if(qt=ct(rt),typeof qt!="function")throw Error(r(150));return rt=qt.call(rt),jt(Q,W,rt,Et)}if(typeof rt.then=="function")return _e(Q,W,ac(rt),Et);if(rt.$$typeof===$)return _e(Q,W,tc(Q,rt),Et);sc(Q,rt)}return typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint"?(rt=""+rt,W!==null&&W.tag===6?(a(Q,W.sibling),Et=c(W,rt),Et.return=Q,Q=Et):(a(Q,W),Et=mf(rt,Q.mode,Et),Et.return=Q,Q=Et),x(Q)):a(Q,W)}return function(Q,W,rt,Et){try{Bo=0;var qt=_e(Q,W,rt,Et);return Sr=null,qt}catch(ee){if(ee===yr||ee===nc)throw ee;var Ue=$n(29,ee,null,Q.mode);return Ue.lanes=Et,Ue.return=Q,Ue}}}var Hs=i0(!0),a0=i0(!1),ja=!1;function Af(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ka(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ge&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,n=Wl(t),Gm(t,null,a),n}return Yl(t,s,n,a),Wl(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ol(t,a)}}function Cf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var wf=!1;function Ho(){if(wf){var t=vr;if(t!==null)throw t}}function Go(t,n,a,s){wf=!1;var c=t.updateQueue;ja=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,E=c.shared.pending;if(E!==null){c.shared.pending=null;var H=E,J=H.next;H.next=null,x===null?u=J:x.next=J,x=H;var ut=t.alternate;ut!==null&&(ut=ut.updateQueue,E=ut.lastBaseUpdate,E!==x&&(E===null?ut.firstBaseUpdate=J:E.next=J,ut.lastBaseUpdate=H))}if(u!==null){var Mt=c.baseState;x=0,ut=J=H=null,E=u;do{var K=E.lane&-536870913,lt=K!==E.lane;if(lt?(De&K)===K:(s&K)===K){K!==0&&K===zs&&(wf=!0),ut!==null&&(ut=ut.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Bt=t,jt=E;K=n;var _e=a;switch(jt.tag){case 1:if(Bt=jt.payload,typeof Bt=="function"){Mt=Bt.call(_e,Mt,K);break t}Mt=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=jt.payload,K=typeof Bt=="function"?Bt.call(_e,Mt,K):Bt,K==null)break t;Mt=L({},Mt,K);break t;case 2:ja=!0}}K=E.callback,K!==null&&(t.flags|=64,lt&&(t.flags|=8192),lt=c.callbacks,lt===null?c.callbacks=[K]:lt.push(K))}else lt={lane:K,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ut===null?(J=ut=lt,H=Mt):ut=ut.next=lt,x|=K;if(E=E.next,E===null){if(E=c.shared.pending,E===null)break;lt=E,E=lt.next,lt.next=null,c.lastBaseUpdate=lt,c.shared.pending=null}}while(!0);ut===null&&(H=Mt),c.baseState=H,c.firstBaseUpdate=J,c.lastBaseUpdate=ut,u===null&&(c.shared.lanes=0),is|=x,t.lanes=x,t.memoizedState=Mt}}function s0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function r0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)s0(a[t],n)}var Qa=ae(null),rc=ae(0);function o0(t,n){t=Sa,Gt(rc,t),Gt(Qa,n),Sa=t|n.baseLanes}function Df(){Gt(rc,Sa),Gt(Qa,Qa.current)}function Uf(){Sa=rc.current,Qt(Qa),Qt(rc)}var zn=ae(null),Vn=null;function Ja(t){var n=t.alternate;Gt(In,In.current&1),Gt(zn,t),Vn===null&&(n===null||Qa.current!==null||n.memoizedState!==null)&&(Vn=t)}function Nf(t){Gt(In,In.current),Gt(zn,t),Vn===null&&(Vn=t)}function l0(t){t.tag===22?(Gt(In,In.current),Gt(zn,t),Vn===null&&(Vn=t)):$a()}function $a(){Gt(In,In.current),Gt(zn,zn.current)}function ci(t){Qt(zn),Vn===t&&(Vn=null),Qt(In)}var In=ae(0);function Vo(t,n){Gt(zn,zn.current),Gt(In,n)}function Lf(t){Qt(In),Qt(zn),Vn===t&&(Vn=null)}function oc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||eh(a)||nh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=0,xe=null,We=null,_n=null,lc=!1,br=!1,Gs=!1,cc=0,Xo=0,Er=null,rS=0;function ln(){throw Error(r(321))}function Of(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!li(t[a],n[a]))return!1;return!0}function Pf(t,n,a,s,c,u){return xa=u,xe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Dt.H=t===null||t.memoizedState===null?q0:Y0,Gs=!1,u=a(s,c),Gs=!1,br&&(u=u0(n,a,s,c)),c0(t),u}function c0(t){Dt.H=gc;var n=We!==null&&We.next!==null;if(xa=0,_n=We=xe=null,lc=!1,Xo=0,Er=null,n)throw Error(r(300));t===null||vn||(t=t.dependencies,t!==null&&$l(t)&&(vn=!0))}function u0(t,n,a,s){xe=t;var c=0;do{if(br&&(Er=null),Xo=0,br=!1,25<=c)throw Error(r(301));if(c+=1,_n=We=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Dt.H=pS,u=n(a,s)}while(br);return u}function oS(){var t=Dt.H,n=t.useState()[0];return n=typeof n.then=="function"?ko(n):n,t=t.useState()[0],(We!==null?We.memoizedState:null)!==t&&(xe.flags|=1024),n}function zf(){var t=cc!==0;return cc=0,t}function If(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Bf(t){if(lc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lc=!1}xa=0,_n=We=xe=null,br=!1,Xo=cc=0,Er=null}function Wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?xe.memoizedState=_n=t:_n=_n.next=t,_n}function pn(){if(We===null){var t=xe.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var n=_n===null?xe.memoizedState:_n.next;if(n!==null)_n=n,We=t;else{if(t===null)throw xe.alternate===null?Error(r(467)):Error(r(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},_n===null?xe.memoizedState=_n=t:_n=_n.next=t}return _n}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(t){var n=Xo;return Xo+=1,Er===null&&(Er=[]),t=t0(Er,t,n),n=xe,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,Dt.H=n===null||n.memoizedState===null?q0:Y0),t}function fc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ko(t);if(t.$$typeof===St)return;if(t.$$typeof===$)return Pn(t)}throw Error(r(438,String(t)))}function Ff(t){var n=null,a=xe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=xe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),xe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Ee;return n.index++,a}function _a(t,n){return typeof n=="function"?n(t):n}function dc(t){var n=pn();return Hf(n,We,t)}function Hf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=t.baseQueue,u=s.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,s.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var E=x=null,H=null,J=n,ut=!1;do{var Mt=J.lane&-536870913;if(Mt!==J.lane?(De&Mt)===Mt:(xa&Mt)===Mt){var K=J.revertLane;if(K===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),Mt===zs&&(ut=!0);else if((xa&K)===K){J=J.next,K===zs&&(ut=!0);continue}else Mt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},H===null?(E=H=Mt,x=u):H=H.next=Mt,xe.lanes|=K,is|=K;Mt=J.action,Gs&&a(u,Mt),u=J.hasEagerState?J.eagerState:a(u,Mt)}else K={lane:Mt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},H===null?(E=H=K,x=u):H=H.next=K,xe.lanes|=Mt,is|=Mt;J=J.next}while(J!==null&&J!==n);if(H===null?x=u:H.next=E,!li(u,t.memoizedState)&&(vn=!0,ut&&(a=vr,a!==null)))throw a;t.memoizedState=u,t.baseState=x,t.baseQueue=H,s.lastRenderedState=u}return c===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Gf(t){var n=pn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=t(u,x.action),x=x.next;while(x!==c);li(u,n.memoizedState)||(vn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function f0(t,n,a){var s=xe,c=pn(),u=Ae;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!li((We||c).memoizedState,a);if(x&&(c.memoizedState=a,vn=!0),c=c.queue,kf(p0.bind(null,s,c,t),[t]),t=c.getSnapshot!==n||x||_n!==null&&(_n.memoizedState.tag&1)!==0,Mr(t?9:8,{destroy:void 0},h0.bind(null,s,c,a,n),null),t){if(s.flags|=2048,$e===null)throw Error(r(349));u||(xa&127)!==0||d0(s,n,a)}return a}function d0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=xe.updateQueue,n===null?(n=uc(),xe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function h0(t,n,a,s){n.value=a,n.getSnapshot=s,m0(n)&&g0(t)}function p0(t,n,a){return a(function(){m0(n)&&g0(t)})}function m0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!li(t,a)}catch{return!0}}function g0(t){var n=Ds(t,2);n!==null&&ii(n,t,2)}function Vf(t){var n=Wn();if(typeof t=="function"){var a=t;if(t=a(),Gs){Ke(!0);try{a()}finally{Ke(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},n}function x0(t,n,a,s){return t.baseState=a,Hf(t,We,typeof s=="function"?s:_a)}function lS(t,n,a,s,c){if(mc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};Dt.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,_0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function _0(t,n){var a=n.action,s=n.payload,c=t.state;if(n.isTransition){var u=Dt.T,x={};x.types=u!==null?u.types:null,Dt.T=x;try{var E=a(c,s),H=Dt.S;H!==null&&H(x,E),v0(t,n,E)}catch(J){Xf(t,n,J)}finally{u!==null&&x.types!==null&&(u.types=x.types),Dt.T=u}}else try{u=a(c,s),v0(t,n,u)}catch(J){Xf(t,n,J)}}function v0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){y0(t,n,s)},function(s){return Xf(t,n,s)}):y0(t,n,a)}function y0(t,n,a){n.status="fulfilled",n.value=a,S0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,_0(t,a)))}function Xf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,S0(n),n=n.next;while(n!==s)}t.action=null}function S0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function b0(t,n){return n}function E0(t,n){if(Ae){var a=$e.formState;if(a!==null){t:{var s=xe;if(Ae){if(tn){e:{for(var c=tn,u=Ti;c.nodeType!==8;){if(!u){c=null;break e}if(c=Ri(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){tn=Ri(c.nextSibling),s=c.data==="F!";break t}}qa(s)}s=!1}s&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:b0,lastRenderedState:n},a.queue=s,a=V0.bind(null,xe,s),s.dispatch=a,s=Vf(!1),u=Zf.bind(null,xe,!1,s.queue),s=Wn(),c={state:n,dispatch:null,action:t,pending:null},s.queue=c,a=lS.bind(null,xe,c,u,a),c.dispatch=a,s.memoizedState=t,[n,a,!1]}function M0(t){var n=pn();return T0(n,We,t)}function T0(t,n,a){if(n=Hf(t,n,b0)[0],t=dc(_a)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=ko(n)}catch(x){throw x===yr?nc:x}else s=n;n=pn();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(xe.flags|=2048,Mr(9,{destroy:void 0},cS.bind(null,c,a),null)),[s,u,t]}function cS(t,n){t.action=n}function A0(t){var n=pn(),a=We;if(a!==null)return T0(n,a,t);pn(),n=n.memoizedState,a=pn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Mr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=xe.updateQueue,n===null&&(n=uc(),xe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function R0(){return pn().memoizedState}function hc(t,n,a,s){var c=Wn();xe.flags|=t,c.memoizedState=Mr(1|n,{destroy:void 0},a,s===void 0?null:s)}function pc(t,n,a,s){var c=pn();s=s===void 0?null:s;var u=c.memoizedState.inst;We!==null&&s!==null&&Of(s,We.memoizedState.deps)?c.memoizedState=Mr(n,u,a,s):(xe.flags|=t,c.memoizedState=Mr(1|n,u,a,s))}function C0(t,n){hc(8390656,8,t,n)}function kf(t,n){pc(2048,8,t,n)}function uS(t){xe.flags|=4;var n=xe.updateQueue;if(n===null)n=uc(),xe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function w0(t){var n=pn().memoizedState;return uS({ref:n,nextImpl:t}),function(){if((Ge&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function D0(t,n){return pc(4,2,t,n)}function U0(t,n){return pc(4,4,t,n)}function N0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function L0(t,n,a){a=a!=null?a.concat([t]):null,pc(4,4,N0.bind(null,n,t),a)}function qf(){}function O0(t,n){var a=pn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Of(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function P0(t,n){var a=pn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Of(n,s[1]))return s[0];if(s=t(),Gs){Ke(!0);try{t()}finally{Ke(!1)}}return a.memoizedState=[s,n],s}function Yf(t,n,a){return a===void 0||(xa&1073741824)!==0&&(De&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=qg(),xe.lanes|=t,is|=t,a)}function z0(t,n,a,s){return li(a,n)?a:Qa.current!==null?(t=Yf(t,a,s),li(t,n)||(vn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(De&261930)===0?(vn=!0,t.memoizedState=a):(t=qg(),xe.lanes|=t,is|=t,n)}function I0(t,n,a,s,c){var u=Yt.p;Yt.p=u!==0&&8>u?u:8;var x=Dt.T,E={};E.types=x!==null?x.types:null,Dt.T=E,Zf(t,!1,n,a);try{var H=c(),J=Dt.S;if(J!==null&&J(E,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ut=sS(H,s);qo(t,n,ut,hi(t))}else qo(t,n,s,hi(t))}catch(Mt){qo(t,n,{then:function(){},status:"rejected",reason:Mt},hi())}finally{Yt.p=u,x!==null&&E.types!==null&&(x.types=E.types),Dt.T=x}}function fS(){}function Wf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var c=B0(t).queue;I0(t,c,n,fe,a===null?fS:function(){return F0(t),a(s)})}function B0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:fe,baseState:fe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:fe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function F0(t){var n=B0(t);n.next===null&&(n=t.alternate.memoizedState),qo(t,n.next.queue,{},hi())}function jf(){return Pn(Xr)}function H0(){return pn().memoizedState}function G0(){return pn().memoizedState}function dS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=hi();t=Za(a);var s=Ka(n,t,a);s!==null&&(ii(s,n,a),Fo(s,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function hS(t,n,a){var s=hi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(t)?X0(n,a):(a=hf(t,n,a,s),a!==null&&(ii(a,t,s),k0(a,n,s)))}function V0(t,n,a){var s=hi();qo(t,n,a,s)}function qo(t,n,a,s){var c={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(t))X0(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,E=u(x,a);if(c.hasEagerState=!0,c.eagerState=E,li(E,x))return Yl(t,n,c,0),$e===null&&ql(),!1}catch{}if(a=hf(t,n,c,s),a!==null)return ii(a,t,s),k0(a,n,s),!0}return!1}function Zf(t,n,a,s){if(s={lane:2,revertLane:Fd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},mc(t)){if(n)throw Error(r(479))}else n=hf(t,a,s,2),n!==null&&ii(n,t,2)}function mc(t){var n=t.alternate;return t===xe||n!==null&&n===xe}function X0(t,n){br=lc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function k0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ol(t,a)}}var gc={readContext:Pn,use:fc,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},q0={readContext:Pn,use:fc,useCallback:function(t,n){return Wn().memoizedState=[t,n===void 0?null:n],t},useContext:Pn,useEffect:C0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,N0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=Wn();n=n===void 0?null:n;var s=t();if(Gs){Ke(!0);try{t()}finally{Ke(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Wn();if(a!==void 0){var c=a(n);if(Gs){Ke(!0);try{a(n)}finally{Ke(!1)}}}else c=n;return s.memoizedState=s.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},s.queue=t,t=t.dispatch=hS.bind(null,xe,t),[s.memoizedState,t]},useRef:function(t){var n=Wn();return t={current:t},n.memoizedState=t},useState:function(t){t=Vf(t);var n=t.queue,a=V0.bind(null,xe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(t,n){var a=Wn();return Yf(a,t,n)},useTransition:function(){var t=Vf(!1);return t=I0.bind(null,xe,t.queue,!0,!1),Wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=xe,c=Wn();if(Ae){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),$e===null)throw Error(r(349));(De&127)!==0||d0(s,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,C0(p0.bind(null,s,u,t),[t]),s.flags|=2048,Mr(9,{destroy:void 0},h0.bind(null,s,u,a,n),null),a},useId:function(){var t=Wn(),n=$e.identifierPrefix;if(Ae){var a=ji,s=Wi;a=(s&~(1<<32-gn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=rS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:E0,useActionState:E0,useOptimistic:function(t){var n=Wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Zf.bind(null,xe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Ff,useCacheRefresh:function(){return Wn().memoizedState=dS.bind(null,xe)},useEffectEvent:function(t){var n=Wn(),a={impl:t};return n.memoizedState=a,function(){if((Ge&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Y0={readContext:Pn,use:fc,useCallback:O0,useContext:Pn,useEffect:kf,useImperativeHandle:L0,useInsertionEffect:D0,useLayoutEffect:U0,useMemo:P0,useReducer:dc,useRef:R0,useState:function(){return dc(_a)},useDebugValue:qf,useDeferredValue:function(t,n){var a=pn();return z0(a,We.memoizedState,t,n)},useTransition:function(){var t=dc(_a)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:f0,useId:H0,useHostTransitionStatus:jf,useFormState:M0,useActionState:M0,useOptimistic:function(t,n){var a=pn();return x0(a,We,t,n)},useMemoCache:Ff,useCacheRefresh:G0,useEffectEvent:w0},pS={readContext:Pn,use:fc,useCallback:O0,useContext:Pn,useEffect:kf,useImperativeHandle:L0,useInsertionEffect:D0,useLayoutEffect:U0,useMemo:P0,useReducer:Gf,useRef:R0,useState:function(){return Gf(_a)},useDebugValue:qf,useDeferredValue:function(t,n){var a=pn();return We===null?Yf(a,t,n):z0(a,We.memoizedState,t,n)},useTransition:function(){var t=Gf(_a)[0],n=pn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:f0,useId:H0,useHostTransitionStatus:jf,useFormState:A0,useActionState:A0,useOptimistic:function(t,n){var a=pn();return We!==null?x0(a,We,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:G0,useEffectEvent:w0};function Kf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Qf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=hi(),c=Za(s);c.payload=n,a!=null&&(c.callback=a),n=Ka(t,c,s),n!==null&&(ii(n,t,s),Fo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=hi(),c=Za(s);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ka(t,c,s),n!==null&&(ii(n,t,s),Fo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=hi(),s=Za(a);s.tag=2,n!=null&&(s.callback=n),n=Ka(t,s,a),n!==null&&(ii(n,t,a),Fo(n,t,a))}};function W0(t,n,a,s,c,u,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,x):n.prototype&&n.prototype.isPureReactComponent?!Uo(a,s)||!Uo(c,u):!0}function j0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Qf.enqueueReplaceState(n,n.state,null)}function Vs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Z0(t){kl(t)}function K0(t){console.error(t)}function Q0(t){kl(t)}function xc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function J0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Jf(t,n,a){return a=Za(a),a.tag=3,a.payload={element:null},a.callback=function(){xc(t,n)},a}function $0(t){return t=Za(t),t.tag=3,t}function tg(t,n,a,s){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=s.value;t.payload=function(){return c(u)},t.callback=function(){J0(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){J0(n,a,s),typeof c!="function"&&(as===null?as=new Set([this]):as.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function mS(t,n,a,s,c){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Os(n,a,c,!0),a=zn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Vn===null?Bc():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,s===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),zd(t,s,c)),!1;case 22:return a.flags|=65536,s===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),zd(t,s,c)),!1}throw Error(r(435,a.tag))}return zd(t,s,c),Bc(),!1}if(Ae)return n=zn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,s!==_f&&(t=Error(r(422),{cause:s}),Oo(bi(t,a)))):(s!==_f&&(n=Error(r(423),{cause:s}),Oo(bi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,s=bi(s,a),c=Jf(t.stateNode,s,c),Cf(t,c),cn!==4&&(cn=2)),!1;var u=Error(r(520),{cause:s});if(u=bi(u,a),$o===null?$o=[u]:$o.push(u),cn!==4&&(cn=2),n===null)return!0;s=bi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Jf(a.stateNode,s,t),Cf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(as===null||!as.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=$0(c),tg(c,t,a,s),Cf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $f=Error(r(461)),vn=!1;function Mn(t,n,a,s){n.child=t===null?a0(n,null,a,s):Hs(n,t.child,a,s)}function eg(t,n,a,s,c){a=a.render;var u=n.ref;if("ref"in s){var x={};for(var E in s)E!=="ref"&&(x[E]=s[E])}else x=s;return Ps(n),s=Pf(t,n,a,x,u,c),E=zf(),t!==null&&!vn?(If(t,n,c),va(t,n,c)):(Ae&&E&&Kl(n),n.flags|=1,Mn(t,n,s,c),n.child)}function ng(t,n,a,s,c){if(t===null){var u=a.type;return typeof u=="function"&&!pf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,ig(t,n,u,s,c)):(t=jl(a.type,null,s,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!od(t,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(x,s)&&t.ref===n.ref)return va(t,n,c)}return n.flags|=1,t=ha(u,s),t.ref=n.ref,t.return=n,n.child=t}function ig(t,n,a,s,c){if(t!==null){var u=t.memoizedProps;if(Uo(u,s)&&t.ref===n.ref)if(vn=!1,n.pendingProps=s=u,od(t,c))(t.flags&131072)!==0&&(vn=!0);else return n.lanes=t.lanes,va(t,n,c)}return td(t,n,a,s,c)}function ag(t,n,a,s){var c=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,c=0;s!==null;)c=c|s.lanes|s.childLanes,s=s.sibling;s=c&~u}else s=0,n.child=null;return sg(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ec(n,u!==null?u.cachePool:null),u!==null?o0(n,u):Df(),l0(n);else return s=n.lanes=536870912,sg(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(ec(n,u.cachePool),o0(n,u),$a(),n.memoizedState=null):(t!==null&&ec(n,null),Df(),$a());return Mn(t,n,c,a),n.child}function Yo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function sg(t,n,a,s,c){var u=Mf();return u=u===null?null:{parent:xn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&ec(n,null),Df(),l0(n),t!==null&&Os(t,n,s,!0),n.childLanes=c,null}function _c(t,n){return n=vc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function rg(t,n,a){return Hs(n,t.child,null,a),t=_c(n,n.pendingProps),t.flags|=2,ci(n),n.memoizedState=null,t}function gS(t,n,a){var s=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ae){if(s.mode==="hidden")return t=_c(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Yo(null,t);if(Nf(n),(t=tn)?(t=Nx(t,Ti),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Xa!==null?{id:Wi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,wn=n,tn=null)):t=null,t===null)throw qa(n);return n.lanes=536870912,null}return _c(n,s)}var u=t.memoizedState;if(u!==null){var x=u.dehydrated;if(Nf(n),c)if(n.flags&256)n.flags&=-257,n=rg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(vn||Os(t,n,a,!1),c=(a&t.childLanes)!==0,vn||c){if(Qa.current===null){if(s=$e,s!==null&&(x=U(s,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,Ds(t,x),ii(s,t,x),$f;Bc()}n=rg(t,n,a)}else t=u.treeContext,tn=Ri(x.nextSibling),wn=n,Ae=!0,ka=null,Ti=!1,t!==null&&Ym(n,t),n=_c(n,s),n.flags|=134221824;return n}return t=ha(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Tr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function td(t,n,a,s,c){return Ps(n),a=Pf(t,n,a,s,void 0,c),s=zf(),t!==null&&!vn?(If(t,n,c),va(t,n,c)):(Ae&&s&&Kl(n),n.flags|=1,Mn(t,n,a,c),n.child)}function og(t,n,a,s,c,u){return Ps(n),n.updateQueue=null,a=u0(n,s,a,c),c0(t),s=zf(),t!==null&&!vn?(If(t,n,u),va(t,n,u)):(Ae&&s&&Kl(n),n.flags|=1,Mn(t,n,a,u),n.child)}function lg(t,n,a,s,c){if(Ps(n),n.stateNode===null){var u=mr,x=a.contextType;typeof x=="object"&&x!==null&&(u=Pn(x)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Qf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Af(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?Pn(x):mr,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Kf(n,a,x,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&Qf.enqueueReplaceState(u,u.state,null),Go(n,s,u,c),Ho(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var E=n.memoizedProps,H=Vs(a,E);u.props=H;var J=u.context,ut=a.contextType;x=mr,typeof ut=="object"&&ut!==null&&(x=Pn(ut));var Mt=a.getDerivedStateFromProps;ut=typeof Mt=="function"||typeof u.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ut||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(E||J!==x)&&j0(n,u,s,x),ja=!1;var K=n.memoizedState;u.state=K,Go(n,s,u,c),Ho(),J=n.memoizedState,E||K!==J||ja?(typeof Mt=="function"&&(Kf(n,a,Mt,s),J=n.memoizedState),(H=ja||W0(n,a,H,s,K,J,x))?(ut||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=J),u.props=s,u.state=J,u.context=x,s=H):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Rf(t,n),x=n.memoizedProps,ut=Vs(a,x),u.props=ut,Mt=n.pendingProps,K=u.context,J=a.contextType,H=mr,typeof J=="object"&&J!==null&&(H=Pn(J)),E=a.getDerivedStateFromProps,(J=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==Mt||K!==H)&&j0(n,u,s,H),ja=!1,K=n.memoizedState,u.state=K,Go(n,s,u,c),Ho();var lt=n.memoizedState;x!==Mt||K!==lt||ja||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof E=="function"&&(Kf(n,a,E,s),lt=n.memoizedState),(ut=ja||W0(n,a,ut,s,K,lt,H)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(J||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,lt,H),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,lt,H)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=lt),u.props=s,u.state=lt,u.context=H,s=ut):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,Tr(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Hs(n,t.child,null,c),n.child=Hs(n,null,a,c)):Mn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=va(t,n,c),t}function cg(t,n,a,s){return Ns(),n.flags|=256,Mn(t,n,a,s),n.child}var ed={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nd(t){return{baseLanes:t,cachePool:Jm()}}function id(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=di),t}function ug(t,n,a){var s=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=t!==null&&t.memoizedState===null?!1:(In.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ae){if(c?Ja(n):$a(),(t=tn)?(t=Nx(t,Ti),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Xa!==null?{id:Wi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,wn=n,tn=null)):t=null,t===null)throw qa(n);return nh(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,c?($a(),c=n.mode,u=vc({mode:"hidden",children:u},c),s=Us(s,c,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=nd(a),s.childLanes=id(t,x,a),n.memoizedState=ed,Yo(null,s)):(Ja(n),ad(n,u))}var E=t.memoizedState;if(E!==null){var H=E.dehydrated;if(H!==null)return xS(t,n,u,x,s,H,E,a)}return c?($a(),c=s.fallback,u=n.mode,E=t.child,H=E.sibling,s=ha(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,H!==null?c=ha(H,c):(c=Us(c,u,a,null),c.flags|=2),c.return=n,s.return=n,s.sibling=c,n.child=s,Yo(null,s),s=n.child,c=t.child.memoizedState,c===null?c=nd(a):(u=c.cachePool,u!==null?(E=xn._currentValue,u=u.parent!==E?{parent:E,pool:E}:u):u=Jm(),c={baseLanes:c.baseLanes|a,cachePool:u}),s.memoizedState=c,s.childLanes=id(t,x,a),n.memoizedState=ed,Yo(t.child,s)):(Ja(n),a=t.child,t=a.sibling,a=ha(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function ad(t,n){return n=vc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function vc(t,n){return t=$n(22,t,null,n),t.lanes=0,t}function yc(t,n,a){return Hs(n,t.child,null,a),t=ad(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function xS(t,n,a,s,c,u,x,E){if(a)return n.flags&256?(Ja(n),n.flags&=-257,yc(t,n,E)):n.memoizedState!==null?($a(),n.child=t.child,n.flags|=128,null):($a(),u=c.fallback,x=n.mode,c=vc({mode:"visible",children:c.children},x),u=Us(u,x,E,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Hs(n,t.child,null,E),c=n.child,c.memoizedState=nd(E),c.childLanes=id(t,s,E),n.memoizedState=ed,Yo(null,c));if(Ja(n),nh(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var H=s.dgst;return s=H,s!==""&&(c=Error(r(419)),c.stack="",c.digest=s,Oo({value:c,source:null,stack:null})),yc(t,n,E)}if(vn||Os(t,n,E,!1),s=(E&t.childLanes)!==0,vn||s){if(Qa.current!==null)return yc(t,n,E);if(s=$e,s!==null&&(c=U(s,E),c!==0&&c!==x.retryLane))throw x.retryLane=c,Ds(t,c),ii(s,t,c),$f;return eh(u)||Bc(),yc(t,n,E)}return eh(u)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,tn=Ri(u.nextSibling),wn=n,Ae=!0,ka=null,Ti=!1,t!==null&&Ym(n,t),n=ad(n,c.children),n.flags|=134221824,n)}function fg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Jl(t.return,n,a)}function dg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&oc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,s,c,u){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function sd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function rd(t,n,a){var s=n.pendingProps,c=s.revealOrder,u=s.tail;s=s.children;var x=In.current;if(n.flags&128)return Vo(n,x),null;var E=(x&2)!==0;if(E?(x=x&1|2,n.flags|=128):x&=1,Vo(n,x),c==="backwards"&&t!==null?(sd(t),Mn(t,n,s,a),sd(t)):Mn(t,n,s,a),s=Ae?Lo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&fg(t,a,n);else if(t.tag===19)fg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=dg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,sd(n)),Sc(n,!0,c,null,u,s);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&oc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,u,s);break;case"together":Sc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=dg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,u,s)}return n.child}function hg(t,n,a){var s=n.pendingProps;return Ya(n,n.type,s.value),Mn(t,n,s.children,a),n.child}function va(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),is|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Os(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ha(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ha(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function od(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function _S(t,n,a){switch(n.tag){case 3:I(n,n.stateNode.containerInfo),Ya(n,xn,t.memoizedState.cache),Ns();break;case 27:case 5:ot(n);break;case 4:I(n,n.stateNode.containerInfo);break;case 10:Ya(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ja(n),n.flags|=128,null;s=Os(t,n,a,!1);var c=n.child.childLanes;return s||(a&c)!==0?ug(t,n,a):(Ja(n),t=va(t,n,a),t!==null?t.sibling:null)}Ja(n);break;case 19:if(n.flags&128)return rd(t,n,a);if(c=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Os(t,n,a,!1),s=(a&n.childLanes)!==0),c){if(s)return rd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Vo(n,In.current),s)break;return null;case 22:return n.lanes=0,ag(t,n,a,n.pendingProps);case 24:Ya(n,xn,t.memoizedState.cache)}return va(t,n,a)}function pg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)vn=!0;else{if(!od(t,a)&&(n.flags&128)===0)return vn=!1,_S(t,n,a);vn=(t.flags&131072)!==0}else vn=!1,Ae&&(n.flags&1048576)!==0&&qm(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Bs(n.elementType),n.type=t,typeof t=="function")pf(t)?(s=Vs(t,s),n.tag=1,n=lg(null,n,t,s,a)):(n.tag=0,n=td(null,n,t,s,a));else{if(t!=null){var c=t.$$typeof;if(c===Z){n.tag=11,n=eg(null,n,t,s,a);break t}else if(c===_t){n.tag=14,n=ng(null,n,t,s,a);break t}else if(c===$){n.tag=10,n.type=t,n=hg(null,n,a);break t}}throw n=Nt(t)||t,Error(r(306,n,""))}}return n;case 0:return td(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,c=Vs(s,n.pendingProps),lg(t,n,s,c,a);case 3:t:{if(I(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;c=u.element,Rf(t,n),Go(n,s,null,a);var x=n.memoizedState;if(s=x.cache,Ya(n,xn,s),s!==u.cache&&Sf(n,[xn],a,!0),Ho(),s=x.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=cg(t,n,s,a);break t}else if(s!==c){c=bi(Error(r(424)),n),Oo(c),n=cg(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,tn=Ri(t.firstChild),wn=n,Ae=!0,ka=null,Ti=!0,a=a0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ns(),s===c){n=va(t,n,a);break t}Mn(t,n,s,a)}n=n.child}return n;case 26:return Tr(t,n),t===null?(a=Fx(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ae||(n.stateNode=_x(n.type,n.pendingProps,Zt.current,n)):n.memoizedState=Fx(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ot(n),t===null&&Ae&&(s=n.stateNode=Px(n.type,n.pendingProps,Zt.current),wn=n,Ti=!0,c=tn,os(n.type)?(ih=c,tn=Ri(s.firstChild)):tn=c),Mn(t,n,n.pendingProps.children,a),Tr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ae&&((c=s=tn)&&(s=db(s,n.type,n.pendingProps,Ti),s!==null?(n.stateNode=s,wn=n,tn=Ri(s.firstChild),Ti=!1,c=!0):c=!1),c||qa(n)),ot(n),c=n.type,u=n.pendingProps,x=t!==null?t.memoizedProps:null,s=u.children,jd(c,u)?s=null:x!==null&&jd(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Pf(t,n,oS,null,null,a),Xr._currentValue=c),Tr(t,n),Mn(t,n,s,a),n.child;case 6:return t===null&&Ae&&((t=a=tn)&&(a=hb(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,wn=n,tn=null,t=!0):t=!1),t||qa(n)),null;case 13:return ug(t,n,a);case 4:return I(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Hs(n,null,s,a):Mn(t,n,s,a),n.child;case 11:return eg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Tr(t,n),Mn(t,n,s,a),n.child;case 8:return Mn(t,n,n.pendingProps.children,a),n.child;case 12:return Mn(t,n,n.pendingProps.children,a),n.child;case 10:return hg(t,n,a);case 9:return c=n.type._context,s=n.pendingProps.children,Ps(n),c=Pn(c),s=s(c),n.flags|=1,Mn(t,n,s,a),n.child;case 14:return ng(t,n,n.type,n.pendingProps,a);case 15:return ig(t,n,n.type,n.pendingProps,a);case 19:return rd(t,n,a);case 31:return gS(t,n,a);case 22:return ag(t,n,a,n.pendingProps);case 24:return Ps(n),s=Pn(xn),t===null?(c=Mf(),c===null&&(c=$e,u=bf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:s,cache:c},Af(n),Ya(n,xn,c)):((t.lanes&a)!==0&&(Rf(t,n),Go(n,null,null,a),Ho()),c=t.memoizedState,u=n.memoizedState,c.parent!==s?(c={parent:s,cache:s},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ya(n,xn,s)):(s=u.cache,Ya(n,xn,s),s!==c.cache&&Sf(n,[xn],a,!0))),Mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ae&&Kl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Tr(t,n),Mn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ya(t){t.flags|=4}function ld(t,n,a,s,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Xx(n,s):Xx(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Zg())t.flags|=8192;else throw Fs=ic,Tf}else t.flags&=-16777217}function mg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!kx(n))if(Zg())t.flags|=8192;else throw Fs=ic,Tf}function bc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Nl():536870912,t.lanes|=n,Dr|=n)}function Wo(t,n){if(!Ae)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function en(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags&1206910976,s|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function vS(t,n,a){var s=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ga(xn),M(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(_r(n)?ya(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vf())),en(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(ya(n),u!==null?(en(n),mg(n,u)):(en(n),ld(n,c,null,s,a))):u?u!==t.memoizedState?(ya(n),en(n),mg(n,u)):(en(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ya(n),en(n),ld(n,c,t,s,a)),null;case 27:if(Tt(n),a=Zt.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return en(n),n.subtreeFlags&=-33554433,null}t=Vt.current,_r(n)?Wm(n):(t=Px(c,s,a),n.stateNode=t,ya(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(Tt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return en(n),n.subtreeFlags&=-33554433,null}if(u=Vt.current,_r(n))Wm(n);else{var x=al(Zt.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?x.createElement(c,{is:s.is}):x.createElement(c)}}u[zt]=n,u[Ft]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;t:switch(Fn(u,c,s),c){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ya(n)}}return en(n),n.subtreeFlags&=-33554433,ld(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Zt.current,_r(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,c=wn,c!==null)switch(c.tag){case 27:case 5:s=c.memoizedProps}t[zt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||px(t.nodeValue,a)),t||qa(n,!0)}else t=al(t).createTextNode(s),t[zt]=n,n.stateNode=t}return en(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=_r(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[zt]=n}else Ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),t=!1}else a=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ci(n),n):(ci(n),null);if((n.flags&128)!==0)throw Error(r(558))}return en(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=_r(n),s!==null&&s.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[zt]=n}else Ns(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),c=!1}else c=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ci(n),n):(ci(n),null)}return ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,c=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(c=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==c&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),bc(n,n.updateQueue),en(n),null);case 4:return M(),t===null&&Xd(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return ga(n.type),en(n),null;case 19:if(Lf(n),s=n.memoizedState,s===null)return en(n),null;if(c=(n.flags&128)!==0,u=s.rendering,u===null)if(c)Wo(s,!1);else{if(cn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=oc(t),u!==null){for(n.flags|=128,Wo(s,!1),t=u.updateQueue,n.updateQueue=t,bc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Vm(a,t),a=a.sibling;return Vo(n,In.current&1|2),Ae&&pa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&R()>Oc&&(n.flags|=128,c=!0,Wo(s,!1),n.lanes=4194304)}else{if(!c)if(t=oc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,bc(n,t),Wo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!Ae)return en(n),null}else 2*R()-s.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,Wo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=R(),t.sibling=null,u=In.current,u=c?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ae?Vo(n,u):(a=u,Gt(zn,n),Gt(In,a),Vn===null&&(Vn=n)),Ae&&pa(n,s.treeForkCount),t}return en(n),null;case 22:case 23:return ci(n),Uf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&bc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Qt(Is),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ga(xn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(r(156,n.tag))}function yS(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ga(xn),M(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Tt(n),null;case 31:if(n.memoizedState!==null){if(ci(n),n.alternate===null)throw Error(r(340));Ns()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ci(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ns()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Lf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return M(),null;case 10:return ga(n.type),null;case 22:case 23:return ci(n),Uf(),t!==null&&Qt(Is),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ga(xn),null;case 25:return null;default:return null}}function gg(t,n){switch(xf(n),n.tag){case 3:ga(xn),M();break;case 26:case 27:case 5:Tt(n);break;case 4:M();break;case 31:n.memoizedState!==null&&ci(n);break;case 13:ci(n);break;case 19:Lf(n);break;case 10:ga(n.type);break;case 22:case 23:ci(n),Uf(),t!==null&&Qt(Is);break;case 24:ga(xn)}}function jo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var c=s.next;a=c;do{if((a.tag&t)===t){s=void 0;var u=a.create,x=a.inst;s=u(),x.destroy=s}a=a.next}while(a!==c)}}catch(E){qe(n,n.return,E)}}function ts(t,n,a){try{var s=n.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var u=c.next;s=u;do{if((s.tag&t)===t){var x=s.inst,E=x.destroy;if(E!==void 0){x.destroy=void 0,c=n;var H=a,J=E;try{J()}catch(ut){qe(c,H,ut)}}}s=s.next}while(s!==u)}}catch(ut){qe(n,n.return,ut)}}function xg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{r0(n,a)}catch(s){qe(t,t.return,s)}}}function _g(t,n,a){a.props=Vs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){qe(t,n,s)}}function Zi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var c=t.stateNode,u=fa(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Tx(u)),s=c.ref;break;case 7:if(t.stateNode===null){var x=new pi(t);m(t.child,!1,ub,x,void 0,void 0),t.stateNode=x}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){qe(t,n,E)}}function Bn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(c){qe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){qe(t,n,c)}else a.current=null}function Ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ux(t.stateNode,n[a])}function vg(t){for(var n=t.return;n!==null&&(ud(n)&&Ux(t.stateNode,n.stateNode),!cd(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(ud(n)&&fb(t.stateNode,n.stateNode),!cd(n));)n=n.return}function cd(t){return t.tag===5||t.tag===3||t.tag===27}function ud(t){return t&&t.tag===7&&t.stateNode!==null}function fd(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(c){qe(t,t.return,c)}}function dd(t,n,a){try{var s=t.stateNode;YS(s,t.type,a,n),s[Ft]=n}catch(c){qe(t,t.return,c)}}function yg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&os(t.type)||t.tag===4}function hd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||yg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&os(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function pd(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Yi)),Ec(t,s),Se=!0;else if(c!==4&&(c===27&&(Ec(t,s),s=null,os(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(pd(t,n,a,s),t=t.sibling;t!==null;)pd(t,n,a,s),t=t.sibling}function Mc(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ec(t,s),Se=!0;else if(c!==4&&(c===27&&(Ec(t,s),s=null,os(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mc(t,n,a,s),t=t.sibling;t!==null;)Mc(t,n,a,s),t=t.sibling}function Sg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Fn(n,s,a),n[zt]=t,n[Ft]=a}catch(u){qe(t,t.return,u)}}var Tc=!1,ui=null;function bg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Tc=!0)}var Ki=null;function Eg(){var t=Ki;return Ki=null,t}var ti=0;function Ar(t,n,a,s,c){return ti=0,Mg(t.child,n,a,s,c)}function Mg(t,n,a,s,c){for(var u=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(s!==null){var E=Qd(x);s.push(E),E.view&&(u=!0)}else u||Qd(x).view&&(u=!0);Tc=!0,Ex(x,ti===0?n:n+"_"+ti,a),ti++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Mg(t.child,n,a,s,c)&&(u=!0));t=t.sibling}return u}function Qi(t,n){for(;t!==null;)t.tag===5?Mx(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Qi(t.child,n)),t=t.sibling}function Ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=da(n.default,n.share),n!=="none"&&(Ar(t,a,n,null,!1)||Qi(t.child,!1))}t=t.sibling}}function md(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,c=fa(s,a),u=da(s.default,a.paired?s.share:s.enter);u!=="none"?Ar(t,c,u,null,!1)?(Ac(t),a.paired||n||Or(t,s.onEnter)):Qi(t.child,!1):Ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)md(t,n),t=t.sibling;else Ac(t)}function gd(t){if(ui!==null&&ui.size!==0){var n=ui;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var c=n.get(s);if(c!==void 0){var u=da(a.default,a.share);if(u!=="none"&&(Ar(t,s,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Or(t,a.onShare)):Qi(t.child,!1)),n.delete(s),n.size===0)break}}}gd(t)}t=t.sibling}}}function xd(t){if(t.tag===30){var n=t.memoizedProps,a=fa(n,t.stateNode),s=ui!==null?ui.get(a):void 0,c=da(n.default,s!==void 0?n.share:n.exit);c!=="none"&&(Ar(t,a,c,null,!1)?s!==void 0?(c=t.stateNode,s.paired=c,c.paired=s,ui.delete(a),Or(t,n.onShare)):Or(t,n.onExit):Qi(t.child,!1)),ui!==null&&gd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t),t=t.sibling;else ui!==null&&gd(t)}function Tg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=fa(n,t.stateNode);n=da(n.default,n.update),t.flags&=-5,n!=="none"&&Ar(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Tg(t);t=t.sibling}}function _d(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Qi(t.child,!1))}_d(t)}t=t.sibling}}function Rc(t){if(t.tag===30)t.stateNode.paired=null,Qi(t.child,!1),_d(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rc(t),t=t.sibling;else _d(t)}function Ag(t){for(t=t.child;t!==null;)t.tag===30?Qi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ag(t),t=t.sibling}function vd(t,n,a,s,c,u,x){for(var E=!1;n!==null;){if(n.tag===5){var H=n.stateNode;if(u!==null&&ti<u.length){var J=u[ti],ut=Qd(H);(J.view||ut.view)&&(E=!0);var Mt;if(Mt=(t.flags&4)===0)if(ut.clip)Mt=!0;else{Mt=J.rect;var K=ut.rect;Mt=Mt.y!==K.y||Mt.x!==K.x||Mt.height!==K.height||Mt.width!==K.width}Mt&&(t.flags|=4),ut.abs?ut=!J.abs:(J=J.rect,ut=ut.rect,ut=J.height!==ut.height||J.width!==ut.width),ut&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Ex(H,ti===0?a:a+"_"+ti,c),E&&(t.flags&4)!==0||(Ki===null&&(Ki=[]),Ki.push(H,ti===0?s:s+"_"+ti,n.memoizedProps)),ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:vd(t,n.child,a,s,c,u,x)&&(E=!0));n=n.sibling}return E}function Rg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,c=fa(a,s),u=da(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;ti=0,c=vd(s,E,c,c,u,x,!1),(t.flags&4)!==0&&c&&Or(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Rg(t);t=t.sibling}}var Dn=!1,Ve=!1,Ji=!1,yd=!1,Cg=typeof WeakSet=="function"?WeakSet:Set,Un=null,$i=!1,Ko=!1,Cc=!1,Sd=!1;function SS(t,n,a){if(t=t.containerInfo,Yd=kr,t=Nm(t),of(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break t}var E=0,H=-1,J=-1,ut=0,Mt=0,K=t,lt=null;e:for(;;){for(var Bt;K!==s||u!==0&&K.nodeType!==3||(H=E+u),K!==x||c!==0&&K.nodeType!==3||(J=E+c),K.nodeType===3&&(E+=K.nodeValue.length),(Bt=K.firstChild)!==null;)lt=K,K=Bt;for(;;){if(K===t)break e;if(lt===s&&++ut===u&&(H=E),lt===x&&++Mt===c&&(J=E),(Bt=K.nextSibling)!==null)break;K=lt,lt=K.parentNode}K=Bt}s=H===-1||J===-1?null:{start:H,end:J}}else s=null}s=s||{start:0,end:0}}else s=null;for(Wd={focusedElem:t,selectionRange:s},kr=!1,a=(a&335544064)===a,Un=n,n=a?9270:1024;Un!==null;){if(t=Un,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&xd(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&bg(t),wc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&xd(s),wc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&bg(t),wc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Un=s):(a&&Tg(t),wc(a))}}ui=null}function wc(t){for(;Un!==null;){var n=Un,a=t,s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&s!==null){a=void 0,c=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var x=Vs(n.type,c);a=u.getSnapshotBeforeUpdate(x,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(E){qe(n,n.return,E)}}break;case 3:if((c&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)th(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":th(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=fa(s.memoizedProps,s.stateNode),c=n.memoizedProps,c=da(c.default,c.update),c!=="none"&&Ar(s,a,c,s.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Un=s;break}Un=n.return}}function wg(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ta(t,a),s&4&&jo(5,a);break;case 1:if(ta(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){qe(a,a.return,x)}else{var c=Vs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){qe(a,a.return,x)}}s&64&&xg(a),s&512&&Zi(a,a.return);break;case 3:if(ta(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{r0(t,n)}catch(x){qe(a,a.return,x)}}break;case 27:n===null&&s&4&&Sg(a);case 26:case 5:ta(t,a),n===null&&s&4&&fd(a),s&512&&Zi(a,a.return);break;case 12:ta(t,a);break;case 31:ta(t,a),s&4&&Lg(t,a);break;case 13:ta(t,a),s&4&&Og(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=LS.bind(null,a),pb(t,a))));break;case 22:if(s=a.memoizedState!==null||Dn,!s){var u=n!==null&&n.memoizedState!==null||Ve;n=Dn,c=Ve,Dn=s,(Ve=u)&&!c?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ii(t,a,s)):ta(t,a),Dn=n,Ve=c}break;case 30:ta(t,a),s&512&&Zi(a,a.return);break;case 7:s&512&&Zi(a,a.return);default:ta(t,a)}}function bd(t,n){for(t=t.child;t!==null;)Dg(t,n),t=t.sibling}function Dg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(H){qe(t,t.return,H)}Ed(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Se=!0}catch(H){qe(t,t.return,H)}break;case 18:try{var E=t.stateNode;n?bx(E,!0):bx(t.stateNode,!1)}catch(H){qe(t,t.return,H)}break;case 22:case 23:t.memoizedState===null&&bd(t,n);break;default:bd(t,n)}}function Ed(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Dg(a,s);break t;case 22:a.memoizedState===null&&Ed(a,s);break t;default:Ed(a,s)}}t=t.sibling}}function Ug(t){var n=t.alternate;n!==null&&(t.alternate=null,Ug(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Je(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,ei=!1;function Pi(t,n,a){for(a=a.child;a!==null;)Ng(t,n,a),a=a.sibling}function Ng(t,n,a){if(ve&&typeof ve.onCommitFiberUnmount=="function")try{ve.onCommitFiberUnmount(Jt,a)}catch{}switch(a.tag){case 26:Ve||Bn(a,n),Pi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Bn(a,n),Zo(a);var s=nn,c=ei;os(a.type)&&(nn=a.stateNode,ei=!1),Pi(t,n,a),zx(a.stateNode,a.type,a.memoizedProps),nn=s,ei=c;break;case 5:Ve||Bn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),s=nn,c=ei,nn=null,Pi(t,n,a),nn=s,ei=c,nn!==null)if(ei)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),Se=!0}catch(u){qe(a,n,u)}else try{nn.removeChild(a.stateNode),Se=!0}catch(u){qe(a,n,u)}break;case 18:nn!==null&&(ei?(t=nn,Sx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),qr(t)):Sx(nn,a.stateNode));break;case 4:s=nn,c=ei,nn=a.stateNode.containerInfo,ei=!0,Pi(t,n,a),nn=s,ei=c;break;case 0:case 11:case 14:case 15:ts(2,a,n),Ve||ts(4,a,n),Pi(t,n,a);break;case 1:Ve||(Bn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&_g(a,n,s)),Pi(t,n,a);break;case 21:Pi(t,n,a);break;case 22:Ve=(s=Ve)||a.memoizedState!==null,Pi(t,n,a),Ve=s;break;case 30:Bn(a,n),Pi(t,n,a);break;case 7:Ve||Bn(a,n),Pi(t,n,a);break;default:Pi(t,n,a)}}function Lg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{qr(t)}catch(a){qe(n,n.return,a)}}}function Og(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{qr(t)}catch(a){qe(n,n.return,a)}}function bS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Cg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Cg),n;default:throw Error(r(435,t.tag))}}function Dc(t,n){var a=bS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var c=OS.bind(null,t,s);s.then(c,c)}})}function jn(t,n,a){var s=n.deletions;if(s!==null)for(var c=0;c<s.length;c++){var u=s[c],x=t,E=n,H=E;t:for(;H!==null;){switch(H.tag){case 27:if(os(H.type)){nn=H.stateNode,ei=!1;break t}break;case 5:nn=H.stateNode,ei=!1;break t;case 3:case 4:nn=H.stateNode.containerInfo,ei=!0;break t}H=H.return}if(nn===null)throw Error(r(160));Ng(x,E,u),nn=null,ei=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Pg(n,t,a),n=n.sibling}var zi=null;function Pg(t,n,a){var s=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var x=s[u];x.ref.impl=x.nextImpl}jn(n,t,a),Zn(t),c&4&&(ts(3,t,t.return),jo(3,t),ts(5,t,t.return));break;case 1:jn(n,t,a),Zn(t),c&512&&(Ve||s===null||Bn(s,s.return)),c&64&&Dn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=zi,jn(n,t,a),Zn(t),c&512&&(Ve||s===null||Bn(s,s.return)),c&4)if(c=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Dn)t.stateNode=_x(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":s=c.getElementsByTagName("title")[0],(!s||s[Oe]||s[zt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=c.createElement(n),c.head.insertBefore(s,c.querySelector("head > title"))),Fn(s,n,a),s[zt]=t,ze(s),n=s;break t;case"link":if(u=Vx("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(s=u[x],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break e}}s=c.createElement(n),Fn(s,n,a),c.head.appendChild(s);break;case"meta":if(u=Vx("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(s=u[x],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break e}}s=c.createElement(n),Fn(s,n,a),c.head.appendChild(s);break;default:throw Error(r(468,n))}s[zt]=t,ze(s),n=s}t.stateNode=n}else Dn||oh(u,t.type,t.stateNode);else t.stateNode=Gx(u,a,t.memoizedProps);else c!==a?(c===null?(n=s.stateNode,n===null||Ve||n.parentNode.removeChild(n)):c.count--,a===null?Dn||oh(u,t.type,t.stateNode):Gx(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&dd(t,t.memoizedProps,s.memoizedProps);break;case 27:jn(n,t,a),Zn(t),c&512&&(Ve||s===null||Bn(s,s.return)),s!==null&&c&4&&dd(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=Ji,Ji=!1,jn(n,t,a),Ji=u,Zn(t),c&512&&(Ve||s===null||Bn(s,s.return)),t.flags&32){n=t.stateNode;try{lr(n,""),Se=!0}catch(ut){qe(t,t.return,ut)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,dd(t,n,s!==null?s.memoizedProps:n)),c&1024&&(yd=!0);break;case 6:if(jn(n,t,a),Zn(t),c&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Se=!0}catch(ut){qe(t,t.return,ut)}}break;case 3:if(Se=!1,qc=null,u=zi,zi=sl(n.containerInfo),jn(n,t,a),zi=u,Zn(t),c&4&&s!==null&&s.memoizedState.isDehydrated)try{qr(n.containerInfo)}catch(ut){qe(t,t.return,ut)}yd&&(yd=!1,zg(t)),Se=!1;break;case 4:c=Ji,Ji=Dn,s=nm(),u=zi,zi=sl(t.stateNode.containerInfo),jn(n,t,a),Zn(t),zi=u,Se&&Ko&&(Cc=!0),Se=s,Ji=c;break;case 12:jn(n,t,a),Zn(t);break;case 31:jn(n,t,a),Zn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 13:jn(n,t,a),Zn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Lc=R()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 22:u=t.memoizedState!==null,x=s!==null&&s.memoizedState!==null;var E=Dn,H=Ve,J=Ji;Dn=E||u,Ji=J||u,Ve=H||x,jn(n,t,a),Ve=H,Ji=J,Dn=E,Zn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||x||Dn||Ve||(n=x||Ve,a=Dn,s=Ve,Dn=u||Dn,Ve=n,es(t,2),Dn=a,Ve=s),!u&&Ji||bd(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Dc(t,a))));break;case 19:jn(n,t,a),Zn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 30:c&512&&(Ve||s===null||Bn(s,s.return)),c=nm(),u=Ko,x=(a&335544064)===a,E=t.memoizedProps,Ko=x&&da(E.default,E.update)!=="none",jn(n,t,a),Zn(t),x&&s!==null&&Se&&(t.flags|=4),Ko=u,Se=c;break;case 21:break;case 7:c&512&&(Ve||s===null||Bn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:jn(n,t,a),Zn(t)}}function Zn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(yg(s)){a=s;break}s=s.return}s=null;for(var c=t.return;c!==null;){if(ud(c)){var u=c.stateNode;s===null?s=[u]:s.push(u)}if(cd(c))break;c=c.return}var x=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,H=hd(t);Mc(t,H,E,x);break;case 5:var J=a.stateNode;a.flags&32&&(lr(J,""),a.flags&=-33);var ut=hd(t);Mc(t,ut,J,x);break;case 3:case 4:var Mt=a.stateNode.containerInfo,K=hd(t);pd(t,K,Mt,x);break;default:throw Error(r(161))}}catch(lt){qe(t,t.return,lt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function zg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;zg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,kr=!0,n.reset(),kr=!1),t=t.sibling}}function Rr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ig(n,t),n=n.sibling;else Rg(n)}function Ig(t,n){var a=t.alternate;if(a===null)md(t,!1);else switch(t.tag){case 3:if(Sd=$i=!1,Eg(),Rr(n,t),!$i&&!Cc){if(t=Ki,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var c=t[s+1];Mx(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sd=!0}Ki=null;break;case 5:Rr(n,t);break;case 4:s=$i,$i=!1,Rr(n,t),$i&&(Cc=!0),$i=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?md(t,!1):Rr(n,t));break;case 30:s=$i,c=Eg(),$i=!1,Rr(n,t),$i&&(t.flags|=4);var u=t.memoizedProps,x=t.stateNode;n=fa(u,x),x=fa(a.memoizedProps,x);var E=da(u.default,u.update);E==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,ti=0,n=vd(t,a,n,x,E,u,!0),ti!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Or(t,t.memoizedProps.onUpdate),Ki=c):c!==null&&(c.push.apply(c,Ki),Ki=c),$i=(t.flags&32)!==0?!0:s;break;default:Rr(n,t)}}function ta(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)wg(t,n.alternate,n),n=n.sibling}function es(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:ts(4,a,a.return),es(a,s);break;case 1:Bn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&_g(a,a.return,c),es(a,s);break;case 27:(s&2)!==0&&zx(a.stateNode,a.type,a.memoizedProps);case 5:Bn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),es(a,s);break;case 6:Zo(a);break;case 26:Bn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ve||c.parentNode.removeChild(c),es(a,s);break;case 22:a.memoizedState===null&&es(a,s);break;case 30:Bn(a,a.return),es(a,s);break;case 7:Bn(a,a.return);default:es(a,s)}t=t.sibling}}function Ii(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,c=t,u=n,x=u.flags,E=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ii(c,u,a),jo(4,u);break;case 1:if(Ii(c,u,a),s=u,c=s.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ut){qe(s,s.return,ut)}if(s=u,c=s.updateQueue,c!==null){var H=s.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)s0(J[c],H)}catch(ut){qe(s,s.return,ut)}}E&&x&64&&xg(u),Zi(u,u.return);break;case 27:(a&2)!==0&&Sg(u);case 5:u.tag!==5&&u.tag!==27||vg(u),Ii(c,u,a),E&&s===null&&x&4&&fd(u),Zi(u,u.return);break;case 6:vg(u);break;case 26:H=u.stateNode,u.memoizedState!==null||H===null||Dn||oh(sl(H.ownerDocument),u.type,H),Ii(c,u,a),E&&s===null&&x&4&&fd(u),Zi(u,u.return);break;case 12:Ii(c,u,a);break;case 31:Ii(c,u,a),E&&x&4&&Lg(c,u);break;case 13:Ii(c,u,a),E&&x&4&&Og(c,u);break;case 22:u.memoizedState===null&&Ii(c,u,a),Zi(u,u.return);break;case 30:Ii(c,u,a),Zi(u,u.return);break;case 7:Zi(u,u.return);default:Ii(c,u,a)}n=n.sibling}}function Md(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Po(a))}function Td(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Po(t))}function Ai(t,n,a,s){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Bg(t,n,a,s),n=n.sibling;else c&&Ag(n)}function Bg(t,n,a,s){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Rc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(t,n,a,s),u&2048&&jo(9,n);break;case 1:Ai(t,n,a,s);break;case 3:Ai(t,n,a,s),c&&Sd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Po(u)));break;case 12:if(u&2048){Ai(t,n,a,s),u=n.stateNode;try{var x=n.memoizedProps,E=x.id,H=x.onPostCommit;typeof H=="function"&&H(E,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(J){qe(n,n.return,J)}}else Ai(t,n,a,s);break;case 31:Ai(t,n,a,s);break;case 13:Ai(t,n,a,s);break;case 23:break;case 22:x=n.stateNode,E=n.alternate,n.memoizedState!==null?(c&&E!==null&&E.memoizedState===null&&Rc(E),x._visibility&2?Ai(t,n,a,s):Qo(t,n)):(c&&E!==null&&E.memoizedState!==null&&Rc(n),x._visibility&2?Ai(t,n,a,s):(x._visibility|=2,Cr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Md(E,n);break;case 24:Ai(t,n,a,s),u&2048&&Td(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Qi(u.child,!0),Qi(n.child,!0))),Ai(t,n,a,s);break;default:Ai(t,n,a,s)}}function Cr(t,n,a,s,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,x=n,E=a,H=s,J=x.flags;switch(x.tag){case 0:case 11:case 15:Cr(u,x,E,H,c),jo(8,x);break;case 23:break;case 22:var ut=x.stateNode;x.memoizedState!==null?ut._visibility&2?Cr(u,x,E,H,c):Qo(u,x):(ut._visibility|=2,Cr(u,x,E,H,c)),c&&J&2048&&Md(x.alternate,x);break;case 24:Cr(u,x,E,H,c),c&&J&2048&&Td(x.alternate,x);break;default:Cr(u,x,E,H,c)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,c=s.flags;switch(s.tag){case 22:Qo(a,s),c&2048&&Md(s.alternate,s);break;case 24:Qo(a,s),c&2048&&Td(s.alternate,s);break;default:Qo(a,s)}n=n.sibling}}var Xs=8192;function ks(t,n,a){if(t.subtreeFlags&Xs)for(t=t.child;t!==null;)Fg(t,n,a),t=t.sibling}function Fg(t,n,a){switch(t.tag){case 26:ks(t,n,a),t.flags&Xs&&(t.memoizedState!==null?Cb(a,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Yx(a,t)));break;case 5:ks(t,n,a),t.flags&Xs&&(t=t.stateNode,(n&335544128)===n&&Yx(a,t));break;case 3:case 4:var s=zi;zi=sl(t.stateNode.containerInfo),ks(t,n,a),zi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Xs,Xs=16777216,ks(t,n,a),Xs=s):ks(t,n,a));break;case 30:if((t.flags&Xs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var c=t.stateNode;c.paired=null,ui===null&&(ui=new Map),ui.set(s,c)}ks(t,n,a);break;default:ks(t,n,a)}}function Hg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Un=s,Vg(s,t)}Hg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gg(t),t=t.sibling}function Gg(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&ts(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uc(t)):Jo(t);break;default:Jo(t)}}function Uc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Un=s,Vg(s,t)}Hg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ts(8,n,n.return),Uc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uc(n));break;default:Uc(n)}t=t.sibling}}function Vg(t,n){for(;Un!==null;){var a=Un;switch(a.tag){case 0:case 11:case 15:ts(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Po(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Un=s;else t:for(a=t;Un!==null;){s=Un;var c=s.sibling,u=s.return;if(Ug(s),s===a){Un=null;break t}if(c!==null){c.return=u,Un=c;break t}Un=u}}}var ES={getCacheForType:function(t){var n=Pn(xn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Pn(xn).controller.signal}},MS=typeof WeakMap=="function"?WeakMap:Map,Ge=0,$e=null,Re=null,De=0,ke=0,fi=null,ns=!1,wr=!1,Ad=!1,Sa=0,cn=0,is=0,qs=0,Nc=0,di=0,Dr=0,$o=null,ni=null,Rd=!1,Lc=0,Xg=0,Oc=1/0,Pc=null,as=null,an=0,Bi=null,Ys=null,ea=0,Cd=0,wd=null,kg=null,Ur=null,Nr=null,Lr=null,tl=0,zc=null;function hi(){return(Ge&2)!==0&&De!==0?De&-De:Dt.T!==null?Fd():mt()}function qg(){if(di===0)if((De&536870912)===0||Ae){var t=Ms;Ms<<=1,(Ms&3932160)===0&&(Ms=262144),di=t}else di=536870912;return t=zn.current,t!==null&&(t.flags|=32),di}function Or(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Tx(fa(t.memoizedProps,a))),Nr===null&&(Nr=[]),Nr.push(n.bind(null,s))}}function ii(t,n,a){(t===$e&&(ke===2||ke===9)||t.cancelPendingCommit!==null)&&(Pr(t,0),ss(t,De,di,!1)),Rs(t,a),((Ge&2)===0||t!==$e)&&(t===$e&&((Ge&2)===0&&(qs|=a),cn===4&&ss(t,De,di,!1)),na(t))}function Yg(t,n,a){if((Ge&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||qi(t,n),c=s?RS(t,n):Ud(t,n,!0),u=s;do{if(c===0){wr&&!s&&ss(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!TS(a)){c=Ud(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var E=t;c=$o;var H=E.current.memoizedState.isDehydrated;if(H&&(Pr(E,x).flags|=256),x=Ud(E,x,!1),x!==2&&x!==6){if(Ad&&!H){E.errorRecoveryDisabledLanes|=u,qs|=u,c=4;break t}u=ni,ni=c,u!==null&&(ni===null?ni=u:ni.push.apply(ni,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){Pr(t,0),ss(t,n,0,!0);break}t:{switch(s=t,u=c,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ss(s,n,di,!ns);break t;case 2:ni=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Lc+300-R(),10<c)){if(ss(s,n,di,!ns),As(s,0,!0)!==0)break t;ea=n,s.timeoutHandle=Kd(Wg.bind(null,s,a,ni,Pc,Rd,n,di,qs,Dr,ns,u,"Throttled",-0,0),c);break t}Wg(s,a,ni,Pc,Rd,n,di,qs,Dr,ns,u,null,-0,0)}}break}while(!0);na(t)}function Wg(t,n,a,s,c,u,x,E,H,J,ut,Mt,K,lt){t.timeoutHandle=-1;var Bt=n.subtreeFlags,jt=(u&335544064)===u;if(Mt=null,(jt||Bt&8192||(Bt&16785408)===16785408)&&(Mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yi},ui=null,Fg(n,u,Mt),jt&&(Bt=Mt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Bt.count++,Bt.waitingForViewTransition=!0,Bt=ll.bind(Bt),jt.finished.then(Bt,Bt))),Bt=(u&62914560)===u?Lc-R():(u&4194048)===u?Xg-R():0,Bt=wb(Mt,Bt),Bt!==null)){ea=u,t.cancelPendingCommit=Bt(ex.bind(null,t,n,u,a,s,c,x,E,H,J,ut,Mt,null,K,lt)),ss(t,u,x,!J);return}ex(t,n,u,a,s,c,x,E,H,J,ut,Mt)}function TS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var c=a[s],u=c.getSnapshot;c=c.value;try{if(!li(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ss(t,n,a,s){n=So(t,n),n&=~Nc,n&=~qs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var c=n;0<c;){var u=31-gn(c),x=1<<u;s[u]=-1,c&=~x}a!==0&&Ll(t,a,n)}function Ic(){return(Ge&6)===0?(el(0),!1):!0}function Dd(){if(Re!==null){if(ke===0)var t=Re.return;else t=Re,ma=Ls=null,Bf(t),Sr=null,Bo=0,t=Re;for(;t!==null;)gg(t.alternate,t),t=t.return;Re=null}}function Pr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ZS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ea=0,Dd(),$e=t,Re=a=ha(t.current,null),De=n,ke=0,fi=null,ns=!1,wr=qi(t,n),Ad=!1,Dr=di=Nc=qs=is=cn=0,ni=$o=null,Rd=!1,Sa=So(t,n),ql(),a}function jg(t,n){xe=null,Dt.H=gc,n===yr||n===nc?(n=e0(),ke=3):n===Tf?(n=e0(),ke=4):ke=n===$f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,Re===null&&(cn=1,xc(t,bi(n,t.current)))}function Zg(){var t=zn.current;return t===null?!0:(De&4194048)===De?Vn===null:(De&62914560)===De||(De&536870912)!==0?t===Vn:!1}function Kg(){var t=Dt.H;return Dt.H=gc,t===null?gc:t}function Qg(){var t=Dt.A;return Dt.A=ES,t}function Bc(){cn=4,ns||(De&4194048)!==De&&zn.current!==null||(wr=!0),(is&134217727)===0&&(qs&134217727)===0||$e===null||ss($e,De,di,!1)}function Ud(t,n,a){var s=Ge;Ge|=2;var c=Kg(),u=Qg();($e!==t||De!==n)&&(Pc=null,Pr(t,n)),n=!1;var x=cn;t:do try{if(ke!==0&&Re!==null){var E=Re,H=fi;switch(ke){case 8:Dd(),x=6;break t;case 3:case 2:case 9:case 6:zn.current===null&&(n=!0);var J=ke;if(ke=0,fi=null,zr(t,E,H,J),a&&wr){x=0;break t}break;default:J=ke,ke=0,fi=null,zr(t,E,H,J)}}AS(),x=cn;break}catch(ut){jg(t,ut)}while(!0);return n&&t.shellSuspendCounter++,ma=Ls=null,Ge=s,Dt.H=c,Dt.A=u,Re===null&&($e=null,De=0,ql()),x}function AS(){for(;Re!==null;)Jg(Re)}function RS(t,n){var a=Ge;Ge|=2;var s=Kg(),c=Qg();$e!==t||De!==n?(Pc=null,Oc=R()+500,Pr(t,n)):wr=qi(t,n);t:do try{if(ke!==0&&Re!==null){n=Re;var u=fi;e:switch(ke){case 1:ke=0,fi=null,zr(t,n,u,1);break;case 2:case 9:if($m(u)){ke=0,fi=null,$g(n);break}n=function(){ke!==2&&ke!==9||$e!==t||(ke=7),na(t)},u.then(n,n);break t;case 3:ke=7;break t;case 4:ke=5;break t;case 7:$m(u)?(ke=0,fi=null,$g(n)):(ke=0,fi=null,zr(t,n,u,7));break;case 5:var x=null;switch(Re.tag){case 26:x=Re.memoizedState;case 5:case 27:var E=Re;if(x?kx(x):E.stateNode.complete){ke=0,fi=null;var H=E.sibling;if(H!==null)Re=H;else{var J=E.return;J!==null?(Re=J,Fc(J)):Re=null}break e}}ke=0,fi=null,zr(t,n,u,5);break;case 6:ke=0,fi=null,zr(t,n,u,6);break;case 8:Dd(),cn=6;break t;default:throw Error(r(462))}}CS();break}catch(ut){jg(t,ut)}while(!0);return ma=Ls=null,Dt.H=s,Dt.A=c,Ge=a,Re!==null?0:($e=null,De=0,ql(),cn)}function CS(){for(;Re!==null&&!A();)Jg(Re)}function Jg(t){var n=pg(t.alternate,t,Sa);t.memoizedProps=t.pendingProps,n===null?Fc(t):Re=n}function $g(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=og(a,n,n.pendingProps,n.type,void 0,De);break;case 11:n=og(a,n,n.pendingProps,n.type.render,n.ref,De);break;case 5:Bf(n);var s=n;s===wn&&(Ae?(Ql(s),s.tag===5&&s.stateNode!=null&&(tn=s.stateNode)):(Ql(s),Ae=!0));default:gg(a,n),n=Re=Vm(n,Sa),n=pg(a,n,Sa)}t.memoizedProps=t.pendingProps,n===null?Fc(t):Re=n}function zr(t,n,a,s){ma=Ls=null,Bf(n),Sr=null,Bo=0;var c=n.return;try{if(mS(t,c,n,a,De)){cn=1,xc(t,bi(a,t.current)),Re=null;return}}catch(u){if(c!==null)throw Re=c,u;cn=1,xc(t,bi(a,t.current)),Re=null;return}n.flags&32768?(Ae||s===1?t=!0:wr||(De&536870912)!==0?t=!1:(ns=t=!0,(s===2||s===9||s===3||s===6)&&(s=zn.current,s!==null&&s.tag===13&&(s.flags|=16384))),tx(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){tx(n,ns);return}t=n.return;var a=vS(n.alternate,n,Sa);if(a!==null){Re=a;return}if(n=n.sibling,n!==null){Re=n;return}Re=n=t}while(n!==null);cn===0&&(cn=5)}function tx(t,n){do{var a=yS(t.alternate,t);if(a!==null){a.flags&=32767,Re=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Re=t;return}Re=t=a}while(t!==null);cn=6,Re=null}function ex(t,n,a,s,c,u,x,E,H,J,ut,Mt){t.cancelPendingCommit=null;do Hc();while(an!==0);if((Ge&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===$e&&(Re=$e=null,De=0),Ys=n,Bi=t,ea=a,wd=c,kg=s,wS(t,n,a,x,E,H,Mt)}}function wS(t,n,a,s,c,u,x){var E=n.lanes|n.childLanes;if(Cd=E,E|=df,Vu(t,a,E,s,c,u),Nr=null,(a&335544064)===a?(Lr=iS(t),s=10262):(Lr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,PS(gt,function(){return Pd(),null})):(t.callbackNode=null,t.callbackPriority=0),Tc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Dt.T,Dt.T=null,c=Yt.p,Yt.p=2,u=Ge,Ge|=4;try{SS(t,n,a)}finally{Ge=u,Yt.p=c,Dt.T=s}}an=1,Tc?Ur=eb(x,t.containerInfo,Lr,Nd,Ld,US,Od,Pd,DS):(Nd(),Ld(),Od())}function DS(t){if(an!==0){var n=Bi.onRecoverableError;n(t,{componentStack:null})}}function US(){an===3&&(an=0,Ig(Ys,Bi),an=4)}function Nd(){if(an===1){an=0;var t=Bi,n=Ys,a=ea,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Dt.T,Dt.T=null;var c=Yt.p;Yt.p=2;var u=Ge;Ge|=4;try{Ko=Cc=!1,Pg(n,t,a),a=Wd;var x=Nm(t.containerInfo),E=a.focusedElem,H=a.selectionRange;if(x!==E&&E&&E.ownerDocument&&Um(E.ownerDocument.documentElement,E)){if(H!==null&&of(E)){var J=H.start,ut=H.end;if(ut===void 0&&(ut=J),"selectionStart"in E)E.selectionStart=J,E.selectionEnd=Math.min(ut,E.value.length);else{var Mt=E.ownerDocument||document,K=Mt&&Mt.defaultView||window;if(K.getSelection){var lt=K.getSelection(),Bt=E.textContent.length,jt=Math.min(H.start,Bt),_e=H.end===void 0?jt:Math.min(H.end,Bt);!lt.extend&&jt>_e&&(x=_e,_e=jt,jt=x);var Q=Dm(E,jt),W=Dm(E,_e);if(Q&&W&&(lt.rangeCount!==1||lt.anchorNode!==Q.node||lt.anchorOffset!==Q.offset||lt.focusNode!==W.node||lt.focusOffset!==W.offset)){var rt=Mt.createRange();rt.setStart(Q.node,Q.offset),lt.removeAllRanges(),jt>_e?(lt.addRange(rt),lt.extend(W.node,W.offset)):(rt.setEnd(W.node,W.offset),lt.addRange(rt))}}}}for(Mt=[],lt=E;lt=lt.parentNode;)lt.nodeType===1&&Mt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<Mt.length;E++){var Et=Mt[E];Et.element.scrollLeft=Et.left,Et.element.scrollTop=Et.top}}kr=!!Yd,Wd=Yd=null}finally{Ge=u,Yt.p=c,Dt.T=s}}t.current=n,an=2}}function Ld(){if(an===2){an=0;var t=Bi,n=Ys,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Dt.T,Dt.T=null;var s=Yt.p;Yt.p=2;var c=Ge;Ge|=4;try{wg(t,n.alternate,n)}finally{Ge=c,Yt.p=s,Dt.T=a}}an=3}}function Od(){if(an===4||an===3){an=0;var t=Ur;Ur=null,k();var n=Bi,a=Ys,s=ea,c=kg,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?an=5:(an=0,Ys=Bi=null,nx(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(as=null),pt(s),a=a.stateNode,ve&&typeof ve.onCommitFiberRoot=="function")try{ve.onCommitFiberRoot(Jt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Dt.T,u=Yt.p,Yt.p=2,Dt.T=null;try{for(var x=n.onRecoverableError,E=0;E<c.length;E++){var H=c[E];x(H.value,{componentStack:H.stack})}}finally{Dt.T=a,Yt.p=u}}if(c=Nr,x=Lr,Lr=null,c!==null&&(Nr=null,x===null&&(x=[]),t!==null))for(H=0;H<c.length;H++)a=(0,c[H])(x),a!==void 0&&t.finished.finally(a);(ea&3)!==0&&Hc(),na(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===zc?tl++:(tl=0,zc=n):(tl=0,zc=null),el(0)}}function nx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Po(n)))}function Hc(){return Ur!==null&&(Ur.skipTransition(),Ur=null),Nd(),Ld(),Od(),Pd()}function Pd(){if(an!==5)return!1;var t=Bi,n=Cd;Cd=0;var a=pt(ea),s=Dt.T,c=Yt.p;try{Yt.p=32>a?32:a,Dt.T=null,a=wd,wd=null;var u=Bi,x=ea;if(an=0,Ys=Bi=null,ea=0,(Ge&6)!==0)throw Error(r(331));var E=Ge;if(Ge|=4,Gg(u.current),Bg(u,u.current,x,a),Ge=E,el(0,!1),ve&&typeof ve.onPostCommitFiberRoot=="function")try{ve.onPostCommitFiberRoot(Jt,u)}catch{}return!0}finally{Yt.p=c,Dt.T=s,nx(t,n)}}function ix(t,n,a){n=bi(a,n),n=Jf(t.stateNode,n,2),t=Ka(t,n,2),t!==null&&(Rs(t,2),na(t))}function qe(t,n,a){if(t.tag===3)ix(t,t,a);else for(;n!==null;){if(n.tag===3){ix(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(as===null||!as.has(s))){t=bi(a,t),a=$0(2),s=Ka(n,a,2),s!==null&&(tg(a,s,n,t),Rs(s,2),na(s));break}}n=n.return}}function zd(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new MS;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(a)||(Ad=!0,c.add(a),t=NS.bind(null,t,n,a),n.then(t,t))}function NS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,$e===t&&(De&a)===a&&((cn===4||cn===3&&(De&62914560)===De&&300>R()-Lc)&&(Ge&2)===0?Pr(t,0):Nc|=a,Dr===De&&(Dr=0)),na(t)}function ax(t,n){n===0&&(n=Nl()),t=Ds(t,n),t!==null&&(Rs(t,n),na(t))}function LS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ax(t,a)}function OS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),ax(t,a)}function PS(t,n){return ne(t,n)}var Ir=null,Br=null,Id=!1,Gc=!1,Bd=!1,rs=0;function na(t){t!==Br&&t.next===null&&(Br===null?Ir=Br=t:Br=Br.next=t),Gc=!0,Id||(Id=!0,IS())}function el(t,n){if(!Bd&&Gc){Bd=!0;do for(var a=!1,s=Ir;s!==null;){if(t!==0){var c=s.pendingLanes;if(c===0)var u=0;else{var x=s.suspendedLanes,E=s.pingedLanes;u=(1<<31-gn(42|t)+1)-1,u&=c&~(x&~E),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,lx(s,u))}else u=De,u=As(s,s===$e?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||qi(s,u)||(a=!0,lx(s,u));s=s.next}while(a);Bd=!1}}function zS(){sx()}function sx(){Gc=Id=!1;var t=0;rs!==0&&jS()&&(t=rs);for(var n=R(),a=null,s=Ir;s!==null;){var c=s.next,u=rx(s,n);u===0?(s.next=null,a===null?Ir=c:a.next=c,c===null&&(Br=a)):(a=s,(t!==0||(u&3)!==0)&&(Gc=!0)),s=c}an!==0&&an!==5||el(t),rs!==0&&(rs=0)}function rx(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var x=31-gn(u),E=1<<x,H=c[x];H===-1?((E&a)===0||(E&s)!==0)&&(c[x]=Ul(E,n)):H<=n&&(t.expiredLanes|=E),u&=~E}if(n=$e,a=De,a=As(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ke===2||ke===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ie(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||qi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ie(s),pt(a)){case 2:case 8:a=yt;break;case 32:a=gt;break;case 268435456:a=Ut;break;default:a=gt}return s=ox.bind(null,t),a=ne(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ie(s),t.callbackPriority=2,t.callbackNode=null,2}function ox(t,n){if(an!==0&&an!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hc()&&t.callbackNode!==a)return null;var s=De;return s=As(t,t===$e?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Yg(t,s,n),rx(t,R()),t.callbackNode!=null&&t.callbackNode===a?ox.bind(null,t):null)}function lx(t,n){if(Hc())return null;Yg(t,n,!0)}function IS(){KS(function(){(Ge&6)!==0?ne(st,zS):sx()})}function Fd(){if(rs===0){var t=zs;t===0&&(t=En,En<<=1,(En&261888)===0&&(En=256)),rs=t}return rs}function cx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function BS(t,n,a,s,c){if(n==="submit"&&a&&a.stateNode===c){var u=cx((c[Ft]||null).action),x=s.submitter;x&&(n=(n=x[Ft]||null)?cx(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var E=new Gl("action","action",null,s,c);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(rs!==0){var H=new FormData(c,x);Wf(a,{pending:!0,data:H,method:c.method,action:u},null,H)}}else typeof u=="function"&&(E.preventDefault(),H=new FormData(c,x),Wf(a,{pending:!0,data:H,method:c.method,action:u},u,H))},currentTarget:c}]})}}for(var Hd=0;Hd<ff.length;Hd++){var Gd=ff[Hd],FS=Gd.toLowerCase(),HS=Gd[0].toUpperCase()+Gd.slice(1);Oi(FS,"on"+HS)}Oi(Pm,"onAnimationEnd"),Oi(zm,"onAnimationIteration"),Oi(Im,"onAnimationStart"),Oi("dblclick","onDoubleClick"),Oi("focusin","onFocus"),Oi("focusout","onBlur"),Oi(Zy,"onTransitionRun"),Oi(Ky,"onTransitionStart"),Oi(Qy,"onTransitionCancel"),Oi(Bm,"onTransitionEnd"),hn("onMouseEnter",["mouseout","mouseover"]),hn("onMouseLeave",["mouseout","mouseover"]),hn("onPointerEnter",["pointerout","pointerover"]),hn("onPointerLeave",["pointerout","pointerover"]),He("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),He("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),He("onBeforeInput",["compositionend","keypress","textInput","paste"]),He("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),He("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),He("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function ux(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],c=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var x=s.length-1;0<=x;x--){var E=s[x],H=E.instance,J=E.currentTarget;if(E=E.listener,H!==u&&c.isPropagationStopped())break t;u=E,c.currentTarget=J;try{u(c)}catch(ut){kl(ut)}c.currentTarget=null,u=H}else for(x=0;x<s.length;x++){if(E=s[x],H=E.instance,J=E.currentTarget,E=E.listener,H!==u&&c.isPropagationStopped())break t;u=E,c.currentTarget=J;try{u(c)}catch(ut){kl(ut)}c.currentTarget=null,u=H}}}}function Ce(t,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var s=t+"__bubble";a.has(s)||(fx(n,t,2,!1),a.add(s))}function Vd(t,n,a){var s=0;n&&(s|=4),fx(a,t,s,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function Xd(t){if(!t[Vc]){t[Vc]=!0,Gn.forEach(function(a){a!=="selectionchange"&&(GS.has(a)||Vd(a,!1,t),Vd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,Vd("selectionchange",!1,n))}}function fx(t,n,a,s){switch(t_(n)){case 2:var c=Lb;break;case 8:c=Ob;break;default:c=ch}a=c.bind(null,n,a,t),c=void 0,!Ku||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function kd(t,n,a,s,c){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var E=s.stateNode.containerInfo;if(E===c)break;if(x===4)for(x=s.return;x!==null;){var H=x.tag;if((H===3||H===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;E!==null;){if(x=Le(E),x===null)return;if(H=x.tag,H===5||H===6||H===26||H===27){s=u=x;continue t}E=E.parentNode}}s=s.return}fm(function(){var J=u,ut=ju(a),Mt=[];t:{var K=Fm.get(t);if(K!==void 0){var lt=Gl,Bt=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":lt=Ty;break;case"focusin":Bt="focus",lt=tf;break;case"focusout":Bt="blur",lt=tf;break;case"beforeblur":case"afterblur":lt=tf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=Dy;break;case Pm:case zm:case Im:lt=gy;break;case Bm:lt=Ny;break;case"scroll":case"scrollend":lt=fy;break;case"wheel":lt=Oy;break;case"copy":case"cut":case"paste":lt=_y;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=gm;break;case"submit":lt=Cy;break;case"toggle":case"beforetoggle":lt=zy}var jt=(n&4)!==0,_e=!jt&&(t==="scroll"||t==="scrollend"),Q=jt?K!==null?K+"Capture":null:K;jt=[];for(var W=J,rt;W!==null;){var Et=W;if(rt=Et.stateNode,Et=Et.tag,Et!==5&&Et!==26&&Et!==27||rt===null||Q===null||(Et=Mo(W,Q),Et!=null&&jt.push(il(W,Et,rt))),_e)break;W=W.return}0<jt.length&&(K=new lt(K,Bt,null,a,ut),Mt.push({event:K,listeners:jt}))}}if((n&7)===0){t:{if(lt=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",lt&&a!==Wu&&(Bt=a.relatedTarget||a.fromElement)&&(Le(Bt)||Bt[Xt]))break t;(K||lt)&&(Bt=ut.window===ut?ut:(lt=ut.ownerDocument)?lt.defaultView||lt.parentWindow:window,K?(lt=a.relatedTarget||a.toElement,K=J,lt=lt?Le(lt):null,lt!==null&&(_e=f(lt),jt=lt.tag,lt!==_e||jt!==5&&jt!==27&&jt!==6)&&(lt=null)):(K=null,lt=J),K!==lt&&(jt=pm,Et="onMouseLeave",Q="onMouseEnter",W="mouse",(t==="pointerout"||t==="pointerover")&&(jt=gm,Et="onPointerLeave",Q="onPointerEnter",W="pointer"),_e=K==null?Bt:Xe(K),rt=lt==null?Bt:Xe(lt),Bt=new jt(Et,W+"leave",K,a,ut),Bt.target=_e,Bt.relatedTarget=rt,Et=null,Le(ut)===J&&(jt=new jt(Q,W+"enter",lt,a,ut),jt.target=rt,jt.relatedTarget=_e,Et=jt),_e=Et,jt=K&&lt?P(K,lt,VS):null,K!==null&&dx(Mt,Bt,K,jt,!1),lt!==null&&_e!==null&&dx(Mt,_e,lt,jt,!0)))}t:{if(K=J?Xe(J):window,lt=K.nodeName&&K.nodeName.toLowerCase(),lt==="select"||lt==="input"&&K.type==="file")var qt=Mm;else if(bm(K))if(Tm)qt=Yy;else{qt=ky;var Ue=Xy}else lt=K.nodeName,!lt||lt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?J&&Yu(J.elementType)&&(qt=Mm):qt=qy;if(qt&&(qt=qt(t,J))){Em(Mt,qt,a,ut);break t}Ue&&Ue(t,K,J)}switch(Ue=J?Xe(J):window,t){case"focusin":(bm(Ue)||Ue.contentEditable==="true")&&(dr=Ue,lf=J,No=null);break;case"focusout":No=lf=dr=null;break;case"mousedown":cf=!0;break;case"contextmenu":case"mouseup":case"dragend":cf=!1,Lm(Mt,a,ut);break;case"selectionchange":if(jy)break;case"keydown":case"keyup":Lm(Mt,a,ut)}var ee;if(nf)t:{switch(t){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else fr?ym(t,a)&&(ue="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ue="onCompositionStart");ue&&(xm&&a.locale!=="ko"&&(fr||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&fr&&(ee=dm()):(Ga=ut,Qu="value"in Ga?Ga.value:Ga.textContent,fr=!0)),Ue=Xc(J,ue),0<Ue.length&&(ue=new mm(ue,t,null,a,ut),Mt.push({event:ue,listeners:Ue}),ee?ue.data=ee:(ee=Sm(a),ee!==null&&(ue.data=ee)))),(ee=By?Fy(t,a):Hy(t,a))&&(ue=Xc(J,"onBeforeInput"),0<ue.length&&(Ue=new mm("onBeforeInput","beforeinput",null,a,ut),Mt.push({event:Ue,listeners:ue}),Ue.data=ee)),BS(Mt,t,J,a,ut)}ux(Mt,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xc(t,n){for(var a=n+"Capture",s=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=Mo(t,a),c!=null&&s.unshift(il(t,c,u)),c=Mo(t,n),c!=null&&s.push(il(t,c,u))),t.tag===3)return s;t=t.return}return[]}function VS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function dx(t,n,a,s,c){for(var u=n._reactName,x=[];a!==null&&a!==s;){var E=a,H=E.alternate,J=E.stateNode;if(E=E.tag,H!==null&&H===s)break;E!==5&&E!==26&&E!==27||J===null||(H=J,c?(J=Mo(a,u),J!=null&&x.unshift(il(a,J,H))):c||(J=Mo(a,u),J!=null&&x.push(il(a,J,H)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var XS=/\r\n?/g,kS=/\u0000|\uFFFD/g;function hx(t){return(typeof t=="string"?t:""+t).replace(XS,`
`).replace(kS,"")}function px(t,n){return n=hx(n),hx(t)===n}function Ye(t,n,a,s,c,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||lr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&lr(t,""+s);else return;break;case"className":zl(t,"class",s);break;case"tabIndex":zl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,s);break;case"style":cm(t,s,u);return;case"data":if(n!=="object"){zl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Il(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Ye(t,n,"name",c.name,c,null),Ye(t,n,"formEncType",c.formEncType,c,null),Ye(t,n,"formMethod",c.formMethod,c,null),Ye(t,n,"formTarget",c.formTarget,c,null)):(Ye(t,n,"encType",c.encType,c,null),Ye(t,n,"method",c.method,c,null),Ye(t,n,"target",c.target,c,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Il(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Yi);return;case"onScroll":s!=null&&Ce("scroll",t);return;case"onScrollEnd":s!=null&&Ce("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Il(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ce("beforetoggle",t),Ce("toggle",t),Pl(t,"popover",s);break;case"xlinkActuate":ca(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ca(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ca(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ca(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ca(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ca(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ca(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ca(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ca(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Pl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cy.get(a)||a,Pl(t,a,s);else return}Se=!0}function qd(t,n,a,s,c,u){switch(a){case"style":cm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")lr(t,s);else if(typeof s=="number"||typeof s=="bigint")lr(t,""+s);else return;break;case"onScroll":s!=null&&Ce("scroll",t);return;case"onScrollEnd":s!=null&&Ce("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Yi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ha.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Ft]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,c);break t}Se=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Pl(t,a,s)}return}Se=!0}function Fn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ce("error",t),Ce("load",t);var s=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":s=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ye(t,n,u,x,a,null)}}c&&Ye(t,n,"srcSet",a.srcSet,a,null),s&&Ye(t,n,"src",a.src,a,null);return;case"input":Ce("invalid",t);var E=u=x=c=null,H=null,J=null;for(s in a)if(a.hasOwnProperty(s)){var ut=a[s];if(ut!=null)switch(s){case"name":c=ut;break;case"type":x=ut;break;case"checked":H=ut;break;case"defaultChecked":J=ut;break;case"value":u=ut;break;case"defaultValue":E=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(r(137,n));break;default:Ye(t,n,s,ut,a,null)}}sm(t,u,E,H,J,x,c,!1);return;case"select":Ce("invalid",t),s=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(E=a[c],E!=null))switch(c){case"value":u=E;break;case"defaultValue":x=E;break;case"multiple":s=E;default:Ye(t,n,c,E,a,null)}n=u,a=x,t.multiple=!!s,n!=null?or(t,!!s,n,!1):a!=null&&or(t,!!s,a,!0);return;case"textarea":Ce("invalid",t),u=c=s=null;for(x in a)if(a.hasOwnProperty(x)&&(E=a[x],E!=null))switch(x){case"value":s=E;break;case"defaultValue":c=E;break;case"children":u=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Ye(t,n,x,E,a,null)}om(t,s,c,u);return;case"option":for(H in a)a.hasOwnProperty(H)&&(s=a[H],s!=null)&&(H==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Ye(t,n,H,s,a,null));return;case"dialog":Ce("beforetoggle",t),Ce("toggle",t),Ce("cancel",t),Ce("close",t);break;case"iframe":case"object":Ce("load",t);break;case"video":case"audio":for(s=0;s<nl.length;s++)Ce(nl[s],t);break;case"image":Ce("error",t),Ce("load",t);break;case"details":Ce("toggle",t);break;case"embed":case"source":case"link":Ce("error",t),Ce("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(s=a[J],s!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ye(t,n,J,s,a,null)}return;default:if(Yu(n)){for(ut in a)a.hasOwnProperty(ut)&&(s=a[ut],s!==void 0&&qd(t,n,ut,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Ye(t,n,E,s,a,null))}var qS={};function YS(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,E=null,H=null,J=null,ut=null;for(lt in a){var Mt=a[lt];if(a.hasOwnProperty(lt)&&Mt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":H=Mt;default:s.hasOwnProperty(lt)||Ye(t,n,lt,null,s,Mt)}}for(var K in s){var lt=s[K];if(Mt=a[K],s.hasOwnProperty(K)&&(lt!=null||Mt!=null))switch(K){case"type":lt!==Mt&&(Se=!0),u=lt;break;case"name":lt!==Mt&&(Se=!0),c=lt;break;case"checked":lt!==Mt&&(Se=!0),J=lt;break;case"defaultChecked":lt!==Mt&&(Se=!0),ut=lt;break;case"value":lt!==Mt&&(Se=!0),x=lt;break;case"defaultValue":lt!==Mt&&(Se=!0),E=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:lt!==Mt&&Ye(t,n,K,lt,s,Mt)}}ku(t,x,E,H,J,ut,u,c);return;case"select":lt=x=E=K=null;for(u in a)if(H=a[u],a.hasOwnProperty(u)&&H!=null)switch(u){case"value":break;case"multiple":lt=H;default:s.hasOwnProperty(u)||Ye(t,n,u,null,s,H)}for(c in s)if(u=s[c],H=a[c],s.hasOwnProperty(c)&&(u!=null||H!=null))switch(c){case"value":u!==H&&(Se=!0),K=u;break;case"defaultValue":u!==H&&(Se=!0),E=u;break;case"multiple":u!==H&&(Se=!0),x=u;default:u!==H&&Ye(t,n,c,u,s,H)}n=E,a=x,s=lt,K!=null?or(t,!!a,K,!1):!!s!=!!a&&(n!=null?or(t,!!a,n,!0):or(t,!!a,a?[]:"",!1));return;case"textarea":lt=K=null;for(E in a)if(c=a[E],a.hasOwnProperty(E)&&c!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ye(t,n,E,null,s,c)}for(x in s)if(c=s[x],u=a[x],s.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(Se=!0),K=c;break;case"defaultValue":c!==u&&(Se=!0),lt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==u&&Ye(t,n,x,c,s,u)}rm(t,K,lt);return;case"option":for(var Bt in a)K=a[Bt],a.hasOwnProperty(Bt)&&K!=null&&!s.hasOwnProperty(Bt)&&(Bt==="selected"?t.selected=!1:Ye(t,n,Bt,null,s,K));for(H in s)K=s[H],lt=a[H],s.hasOwnProperty(H)&&K!==lt&&(K!=null||lt!=null)&&(H==="selected"?(K!==lt&&(Se=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol"):Ye(t,n,H,K,s,lt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)K=a[jt],a.hasOwnProperty(jt)&&K!=null&&!s.hasOwnProperty(jt)&&Ye(t,n,jt,null,s,K);for(J in s)if(K=s[J],lt=a[J],s.hasOwnProperty(J)&&K!==lt&&(K!=null||lt!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(r(137,n));break;default:Ye(t,n,J,K,s,lt)}return;default:if(Yu(n)){for(var _e in a)K=a[_e],a.hasOwnProperty(_e)&&K!==void 0&&!s.hasOwnProperty(_e)&&qd(t,n,_e,void 0,s,K);for(ut in s)K=s[ut],lt=a[ut],!s.hasOwnProperty(ut)||K===lt||K===void 0&&lt===void 0||qd(t,n,ut,K,s,lt);return}}for(var Q in a)K=a[Q],a.hasOwnProperty(Q)&&K!=null&&!s.hasOwnProperty(Q)&&Ye(t,n,Q,null,s,K);for(Mt in s)K=s[Mt],lt=a[Mt],!s.hasOwnProperty(Mt)||K===lt||K==null&&lt==null||Ye(t,n,Mt,K,s,lt)}function mx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function WS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var c=a[s],u=c.transferSize,x=c.initiatorType,E=c.duration;if(u&&E&&mx(x)){for(x=0,E=c.responseEnd,s+=1;s<a.length;s++){var H=a[s],J=H.startTime;if(J>E)break;var ut=H.transferSize,Mt=H.initiatorType;ut&&mx(Mt)&&(H=H.responseEnd,x+=ut*(H<E?1:(E-J)/(H-J)))}if(--s,n+=8*(u+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Yd=null,Wd=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function gx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xx(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function _x(t,n,a,s){return a=al(a).createElement(t),a[zt]=s,a[Ft]=n,Fn(a,t,n),ze(a),a}function jd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Zd=null;function jS(){var t=window.event;return t&&t.type==="popstate"?t===Zd?!1:(Zd=t,!0):(Zd=null,!1)}var Kd=typeof setTimeout=="function"?setTimeout:void 0,ZS=typeof clearTimeout=="function"?clearTimeout:void 0,vx=typeof Promise=="function"?Promise:void 0,yx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kd,KS=typeof queueMicrotask=="function"?queueMicrotask:typeof vx<"u"?function(t){return vx.resolve(null).then(t).catch(QS)}:Kd;function QS(t){setTimeout(function(){throw t})}function os(t){return t==="head"}function Sx(t,n){var a=n,s=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(c),qr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")ah(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ah(a);for(var u=a.firstChild;u;){var x=u.nextSibling,E=u.nodeName;u[Oe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&ah(t.ownerDocument.body);a=c}while(a);qr(n)}function bx(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Ex(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var c=s=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Mx(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function JS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Qd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return JS(n,a,t)}function $S(t){return t.documentElement.clientHeight}function tb(t){this.addEventListener("load",t),this.addEventListener("error",t)}function eb(t,n,a,s,c,u,x,E,H){var J=n.nodeType===9?n:n.ownerDocument;try{var ut=J.startViewTransition({update:function(){var K=J.defaultView,lt=K.navigation&&K.navigation.transition,Bt=J.fonts.status;s();var jt=[];if(Bt==="loaded"&&($S(J),J.fonts.status==="loading"&&jt.push(J.fonts.ready)),Bt=jt.length,t!==null)for(var _e=t.suspenseyImages,Q=0,W=0;W<_e.length;W++){var rt=_e[W];if(!rt.complete){var Et=rt.getBoundingClientRect();if(0<Et.bottom&&0<Et.right&&Et.top<K.innerHeight&&Et.left<K.innerWidth){if(Q+=qx(rt),Q>Yc){jt.length=Bt;break}rt=new Promise(tb.bind(rt)),jt.push(rt)}}}if(0<jt.length)return K=Promise.race([Promise.all(jt),new Promise(function(qt){return setTimeout(qt,500)})]).then(c,c),(lt?Promise.allSettled([lt.finished,K]):K).then(u,u);if(c(),lt)return lt.finished.then(u,u);u()},types:a});J.__reactViewTransition=ut;var Mt=[];return ut.ready.then(function(){for(var K=J.documentElement.getAnimations({subtree:!0}),lt=0;lt<K.length;lt++){var Bt=K[lt],jt=Bt.effect,_e=jt.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){Mt.push(Bt),Bt=jt.getKeyframes();for(var Q=_e=void 0,W=!0,rt=0;rt<Bt.length;rt++){var Et=Bt[rt],qt=Et.width;if(_e===void 0)_e=qt;else if(_e!==qt){W=!1;break}if(qt=Et.height,Q===void 0)Q=qt;else if(Q!==qt){W=!1;break}delete Et.width,delete Et.height,Et.transform==="none"&&delete Et.transform}W&&_e!==void 0&&Q!==void 0&&(jt.setKeyframes(Bt),W=getComputedStyle(jt.target,jt.pseudoElement),W.width!==_e||W.height!==Q)&&(W=Bt[0],W.width=_e,W.height=Q,W=Bt[Bt.length-1],W.width=_e,W.height=Q,jt.setKeyframes(Bt))}}x()},function(K){J.__reactViewTransition===ut&&(J.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&H(K)}finally{s(),c(),x()}}),ut.finished.finally(function(){for(var K=0;K<Mt.length;K++)Mt[K].cancel();J.__reactViewTransition===ut&&(J.__reactViewTransition=null),E()}),ut}catch{return s(),c(),x(),null}}function Ws(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ws.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ws.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[c])}return s},Ws.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Tx(t){return{name:t,group:new Ws("group",t),imagePair:new Ws("image-pair",t),old:new Ws("old",t),new:new Ws("new",t)}}function pi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(t,n,a){var s=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Rx(u,t,n,a)===-1){var x=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(H){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,H):n.handleEvent(H)}),s!==null&&(c=x.removeEventListener.bind(x,t,n,a),s.addEventListener("abort",c,{once:!0}),c=s.removeEventListener.bind(s,"abort",c)),s=Fr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:c}),m(this._fragmentFiber.child,!1,nb,t,E,s)}this._eventListeners=u}};function nb(t,n,a,s){return S(t).addEventListener(n,a,s),!1}pi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Rx(s,t,n,a),n!==-1)){var c=s[n];a=c.attachedListener;var u=c.cleanup;c=Fr(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,ib,t,a,c),s.splice(n,1),u!==null&&u()}};function ib(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function Fr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ax(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Rx(t,n,a,s){if(t.length===0)return-1;s=Ax(s);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Ax(u.optionsOrUseCapture)===s)return c}return-1}pi.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];s.addEventListener(u.type,u.attachedListener,Fr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],s.removeEventListener(u.type,u.attachedListener,Fr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},pi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Cx,t,void 0,void 0)};function Cx(t,n){return t.tag===6?!1:(t=S(t),mb(t,n))}pi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Jd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Cx(n[a],t);a--);};function Jd(t,n){return n.push(t),!1}pi.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=al(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,ab,t,void 0,void 0))};function ab(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}pi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,sb,t,void 0,void 0)};function sb(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}pi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,rb,t,void 0,void 0);for(var a=n=0;a<Fi.length;a++){var s=Fi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Fi[n++]=s}Fi.length=n}};function rb(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Fi=[],$d=!1;function ob(t,n,a){Fi.push({fragmentInstance:t,observer:n,instance:a}),$d||($d=!0,gb(function(){$d=!1;var s=Fi;Fi=[];for(var c=0;c<s.length;c++){var u=s[c];u.observer.unobserve(u.instance)}}))}pi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,lb,t,void 0,void 0),t};function lb(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}pi.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},pi.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Jd,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,b(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=s=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var u=b(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),E=c.compareDocumentPosition(t),H=x&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&c===t||H||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cb(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cb(t,n,a,s,c){var u=Le(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=P(a,u,F),n===null?n=!1:(m(n,!0,O,u,a),u=_,_=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=P(s,u,F),n===null?n=!1:(m(n,!0,N,u,s),u=_,z=_=null,n=u!==null)),n):!1}function wx(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Jd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),wx(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var c=n[s];c.tag===6?(c=S(c),wx(c,a)):S(c).scrollIntoView(t),s+=a?-1:1}};function ub(t,n){return t=S(t),Dx(t,n),!1}function Dx(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ux(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.addEventListener(c.type,c.attachedListener,Fr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,E=0;E<Fi.length;E++){var H=Fi[E];(H.fragmentInstance!==n||H.observer!==u||H.instance!==t)&&(Fi[x++]=H)}Fi.length=x,u.observe(t)}),Dx(t,n))}function fb(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.removeEventListener(c.type,c.attachedListener,Fr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?ob(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function th(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":th(a),Je(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function db(t,n,a,s){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Oe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Ri(t.nextSibling),t===null)break}return null}function hb(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ri(t.nextSibling),t===null))return null;return t}function Nx(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ri(t.nextSibling),t===null))return null;return t}function eh(t){return t.data==="$?"||t.data==="$~"}function nh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pb(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ri(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ih=null;function Lx(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ri(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Ox(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function mb(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function gb(t){yx(function(){yx(function(n){return t(n)})})}function Px(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function zx(t,n,a){for(var s in a){var c=a[s];a.hasOwnProperty(s)&&c!=null&&Ye(t,n,s,null,qS,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Yi&&(t.onclick=null),Je(t)}function ah(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Je(t)}var Ci=new Map,Ix=new Set;function sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ba=Yt.d;Yt.d={f:xb,r:_b,D:vb,C:yb,L:Sb,m:bb,X:Mb,S:Eb,M:Tb};function xb(){var t=ba.f(),n=Ic();return t||n}function _b(t){var n=$t(t);n!==null&&n.tag===5&&n.type==="form"?F0(n):ba.r(t)}var Hr=typeof document>"u"?null:document;function Bx(t,n,a){var s=Hr;if(s&&typeof n=="string"&&n){var c=yi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Ix.has(c)||(Ix.add(c),t={rel:t,crossOrigin:a,href:n},s.querySelector(c)===null&&(n=s.createElement("link"),Fn(n,"link",t),ze(n),s.head.appendChild(n)))}}function vb(t){ba.D(t),Bx("dns-prefetch",t,null)}function yb(t,n){ba.C(t,n),Bx("preconnect",t,n)}function Sb(t,n,a){ba.L(t,n,a);var s=Hr;if(s&&t&&n){var c='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+yi(a.imageSizes)+'"]')):c+='[href="'+yi(t)+'"]';var u=c;switch(n){case"style":u=Gr(t);break;case"script":u=Vr(t)}if(!(Ci.has(u)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ci.set(u,t),s.querySelector(c)!==null||n==="style"&&s.querySelector(rl(u))||n==="script"&&s.querySelector(ol(u))))){var x=s.createElement("link");Fn(x,"link",t),n==="style"&&(x[Qe]=!0,x.onload=x.onerror=function(){la(x)}),ze(x),s.head.appendChild(x)}}}function bb(t,n){ba.m(t,n);var a=Hr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+yi(s)+'"][href="'+yi(t)+'"]',u=c;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Vr(t)}if(!Ci.has(u)&&(t=L({rel:"modulepreload",href:t},n),Ci.set(u,t),a.querySelector(c)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(u)))return}s=a.createElement("link"),Fn(s,"link",t),ze(s),a.head.appendChild(s)}}}function Eb(t,n,a){ba.S(t,n,a);var s=Hr;if(s&&t){var c=Te(s).hoistableStyles,u=Gr(t);n=n||"default";var x=c.get(u);if(!x){var E={loading:0,preload:null};if(x=s.querySelector(rl(u)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ci.get(u))&&sh(t,a);var H=x=s.createElement("link");ze(H),Fn(H,"link",t),H._p=new Promise(function(J,ut){H.onload=J,H.onerror=ut}),H.addEventListener("load",function(){E.loading|=1}),H.addEventListener("error",function(){E.loading|=2}),E.loading|=4,kc(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:E},c.set(u,x)}}}function Mb(t,n){ba.X(t,n);var a=Hr;if(a&&t){var s=Te(a).hoistableScripts,c=Vr(t),u=s.get(c);u||(u=a.querySelector(ol(c)),u||(t=L({src:t,async:!0},n),(n=Ci.get(c))&&rh(t,n),u=a.createElement("script"),ze(u),Fn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Tb(t,n){ba.M(t,n);var a=Hr;if(a&&t){var s=Te(a).hoistableScripts,c=Vr(t),u=s.get(c);u||(u=a.querySelector(ol(c)),u||(t=L({src:t,async:!0,type:"module"},n),(n=Ci.get(c))&&rh(t,n),u=a.createElement("script"),ze(u),Fn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Fx(t,n,a,s){var c=(c=Zt.current)?sl(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Gr(a.href),n=Te(c).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Gr(a.href);var u=Te(c).hoistableStyles,x=u.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,x),(u=c.querySelector(rl(t)))?u._p||(x.instance=u,x.state.loading=5):(u=Ci.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ci.set(t,u)),Ab(c,t,u,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Vr(a),n=Te(c).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Gr(t){return'href="'+yi(t)+'"'}function rl(t){return'link[rel="stylesheet"]['+t+"]"}function Hx(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function Ab(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qe]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Qe]=!0,n.onload=n.onerror=la.bind(null,n),Fn(n,"link",a),ze(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Vr(t){return'[src="'+yi(t)+'"]'}function ol(t){return"script[async]"+t}function Gx(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+yi(a.href)+'"]');if(s)return n.instance=s,ze(s),s;var c=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),ze(s),Fn(s,"style",c),kc(s,a.precedence,t),n.instance=s;case"stylesheet":c=Gr(a.href);var u=t.querySelector(rl(c));if(u)return n.state.loading|=4,n.instance=u,ze(u),u;s=Hx(a),(c=Ci.get(c))&&sh(s,c),u=(t.ownerDocument||t).createElement("link"),ze(u);var x=u;return x._p=new Promise(function(E,H){x.onload=E,x.onerror=H}),Fn(u,"link",s),n.state.loading|=4,kc(u,a.precedence,t),n.instance=u;case"script":return u=Vr(a.src),(c=t.querySelector(ol(u)))?(n.instance=c,ze(c),c):(s=a,(c=Ci.get(u))&&(s=L({},a),rh(s,c)),t=t.ownerDocument||t,c=t.createElement("script"),ze(c),Fn(c,"link",s),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,kc(s,a.precedence,t));return n.instance}function kc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=s.length?s[s.length-1]:null,u=c,x=0;x<s.length;x++){var E=s[x];if(E.dataset.precedence===n)u=E;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function sh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function rh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qc=null;function Vx(t,n,a){if(qc===null){var s=new Map,c=qc=new Map;c.set(a,s)}else c=qc,s=c.get(a),s||(s=new Map,c.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[Oe]||u[zt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=t+x;var E=s.get(x);E?E.push(u):s.set(x,[u])}}return s}function oh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Rb(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Xx(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function kx(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function qx(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Yx(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=qx(n),t.suspenseyImages.push(n)),t=Db.bind(t),n.decode().then(t,t))}function Cb(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Gr(s.href),u=n.querySelector(rl(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,ze(u);return}u=n.ownerDocument||n,s=Hx(s),(c=Ci.get(c))&&sh(s,c),u=u.createElement("link"),ze(u);var x=u;x._p=new Promise(function(E,H){x.onload=E,x.onerror=H}),Fn(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yc=0;function wb(t,n){return t.stylesheets&&t.count===0&&jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Yc===0&&(Yc=62500*WS());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Yc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(c)}}:null}function Wx(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)jc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,Wx(this)}function Db(){this.imgCount--,Wx(this)}var Wc=null;function jc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Wc=new Map,n.forEach(Ub,t),Wc=null,ll.call(t))}function Ub(t,n){if(!(n.state.loading&4)){var a=Wc.get(t);if(a)var s=a.get(null);else{a=new Map,Wc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||s,u===s&&a.set(null,c),a.set(x,c),this.count++,s=ll.bind(this),c.addEventListener("load",s),c.addEventListener("error",s),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Xr={$$typeof:$,Provider:null,Consumer:null,_currentValue:fe,_currentValue2:fe,_threadCount:0};function Nb(t,n,a,s,c,u,x,E,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bo(0),this.hiddenUpdates=bo(null),this.identifierPrefix=s,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.transitionTypes=null,this.incompleteTransitions=new Map}function jx(t,n,a,s,c,u,x,E,H,J,ut,Mt){return t=new Nb(t,n,a,x,H,J,ut,Mt,E),n=1,u===!0&&(n|=24),u=$n(3,null,null,n),t.current=u,u.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Af(u),t}function Zx(t){return t?(t=mr,t):mr}function Kx(t,n,a,s,c,u){c=Zx(c),s.context===null?s.context=c:s.pendingContext=c,s=Za(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Ka(t,s,n),a!==null&&(ii(a,t,n),Fo(a,t,n))}function Qx(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function lh(t,n){Qx(t,n),(t=t.alternate)&&Qx(t,n)}function Jx(t){if(t.tag===13||t.tag===31){var n=Ds(t,67108864);n!==null&&ii(n,t,67108864),lh(t,67108864)}}function $x(t){if(t.tag===13||t.tag===31){var n=hi();n=et(n);var a=Ds(t,n);a!==null&&ii(a,t,n),lh(t,n)}}var kr=!0;function Lb(t,n,a,s){var c=Dt.T;Dt.T=null;var u=Yt.p;try{Yt.p=2,ch(t,n,a,s)}finally{Yt.p=u,Dt.T=c}}function Ob(t,n,a,s){var c=Dt.T;Dt.T=null;var u=Yt.p;try{Yt.p=8,ch(t,n,a,s)}finally{Yt.p=u,Dt.T=c}}function ch(t,n,a,s){if(kr){var c=uh(s);if(c===null)kd(t,n,s,Zc,a),e_(t,s);else if(zb(c,t,n,a,s))s.stopPropagation();else if(e_(t,s),n&4&&-1<Pb.indexOf(t)){for(;c!==null;){var u=$t(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=vi(u.pendingLanes);if(x!==0){var E=u;for(E.pendingLanes|=2,E.entangledLanes|=2;x;){var H=1<<31-gn(x);E.entanglements[1]|=H,x&=~H}na(u),(Ge&6)===0&&(Oc=R()+500,el(0))}}break;case 31:case 13:E=Ds(u,2),E!==null&&ii(E,u,2),Ic(),lh(u,2)}if(u=uh(s),u===null&&kd(t,n,s,Zc,a),u===c)break;c=u}c!==null&&s.stopPropagation()}else kd(t,n,s,null,a)}}function uh(t){return t=ju(t),fh(t)}var Zc=null;function fh(t){if(Zc=null,t=Le(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zc=t,null}function t_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Y()){case st:return 2;case yt:return 8;case gt:case ht:return 32;case Ut:return 268435456;default:return 32}default:return 32}}var dh=!1,ls=null,cs=null,us=null,cl=new Map,ul=new Map,fs=[],Pb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function e_(t,n){switch(t){case"focusin":case"focusout":ls=null;break;case"dragenter":case"dragleave":cs=null;break;case"mouseover":case"mouseout":us=null;break;case"pointerover":case"pointerout":cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(n.pointerId)}}function fl(t,n,a,s,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[c]},n!==null&&(n=$t(n),n!==null&&Jx(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function zb(t,n,a,s,c){switch(n){case"focusin":return ls=fl(ls,t,n,a,s,c),!0;case"dragenter":return cs=fl(cs,t,n,a,s,c),!0;case"mouseover":return us=fl(us,t,n,a,s,c),!0;case"pointerover":var u=c.pointerId;return cl.set(u,fl(cl.get(u)||null,t,n,a,s,c)),!0;case"gotpointercapture":return u=c.pointerId,ul.set(u,fl(ul.get(u)||null,t,n,a,s,c)),!0}return!1}function n_(t){var n=Le(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,at(t.priority,function(){$x(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,at(t.priority,function(){$x(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=uh(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Wu=s,a.target.dispatchEvent(s),Wu=null}else return n=$t(a),n!==null&&Jx(n),t.blockedOn=a,!1;n.shift()}return!0}function i_(t,n,a){Kc(t)&&a.delete(n)}function Ib(){dh=!1,ls!==null&&Kc(ls)&&(ls=null),cs!==null&&Kc(cs)&&(cs=null),us!==null&&Kc(us)&&(us=null),cl.forEach(i_),ul.forEach(i_)}function Qc(t,n){t.blockedOn===n&&(t.blockedOn=null,dh||(dh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ib)))}var Jc=null;function a_(t){Jc!==t&&(Jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jc===t&&(Jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],c=t[n+2];if(typeof s!="function"){if(fh(s||a)===null)continue;break}var u=$t(a);u!==null&&(t.splice(n,3),n-=3,Wf(u,{pending:!0,data:c,method:a.method,action:s},s,c))}}))}function qr(t){function n(H){return Qc(H,t)}ls!==null&&Qc(ls,t),cs!==null&&Qc(cs,t),us!==null&&Qc(us,t),cl.forEach(n),ul.forEach(n);for(var a=0;a<fs.length;a++){var s=fs[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<fs.length&&(a=fs[0],a.blockedOn===null);)n_(a),a.blockedOn===null&&fs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var c=a[s],u=a[s+1],x=c[Ft]||null;if(typeof u=="function")x||a_(a);else if(x){var E=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Ft]||null)E=x.formAction;else if(fh(c)!==null)continue}else E=x.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),a_(a)}}}function s_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function hh(t){this._internalRoot=t}$c.prototype.render=hh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=hi();Kx(a,s,t,n,null,null)},$c.prototype.unmount=hh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Kx(t.current,2,null,t,null,null),Ic(),n[Xt]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var n=mt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<fs.length&&n!==0&&n<fs[a].priority;a++);fs.splice(a,0,t),a===0&&n_(t)}};var r_=e.version;if(r_!=="19.3.1")throw Error(r(527,r_,"19.3.1"));Yt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Bb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Dt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{Jt=tu.inject(Bb),ve=tu}catch{}}return dl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",c=Z0,u=K0,x=Q0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=jx(t,1,!1,null,null,a,s,null,c,u,x,s_),t[Xt]=n.current,Xd(t),new hh(n)},dl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,c="",u=Z0,x=K0,E=Q0,H=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=jx(t,1,!0,n,a??null,s,c,H,u,x,E,s_),n.context=Zx(null),a=n.current,s=hi(),s=et(s),c=Za(s),c.callback=null,Ka(a,c,s),a=s,n.current.lanes=a,Rs(n,a),na(n),t[Xt]=n.current,Xd(t),new $c(n)},dl.version="19.3.1",dl}var p_;function Wb(){if(p_)return mh.exports;p_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),mh.exports=Yb(),mh.exports}var jb=Wb();const m_=o=>{let e;const i=new Set,r=(p,v)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const y=e;e=v??(typeof m!="object"||m===null)?m:Object.assign({},e,m),i.forEach(b=>b(e,y))}},l=()=>e,h={setState:r,getState:l,getInitialState:()=>g,subscribe:p=>(i.add(p),()=>i.delete(p))},g=e=o(r,l,h);return h},Zb=(o=>o?m_(o):m_),Kb=o=>o;function Qb(o,e=Kb){const i=B.useSyncExternalStore(o.subscribe,B.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return B.useDebugValue(i),i}const g_=o=>{const e=Zb(o),i=r=>Qb(e,r);return Object.assign(i,e),i},Jb=(o=>o?g_(o):g_),oo=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),$b={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...oo("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...oo("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...oo("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},Ev="jkai020.studio.v1";function tE(){try{const o=JSON.parse(localStorage.getItem(Ev)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone($b)}const eE=Jb(o=>({project:tE(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(Ev,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Xp="181",lo={ROTATE:0,DOLLY:1,PAN:2},ro={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nE=0,x_=1,iE=2,Mv=1,aE=2,Ua=3,Es=0,ri=1,Na=2,Pa=0,co=1,__=2,v_=3,y_=4,sE=5,tr=100,rE=101,oE=102,lE=103,cE=104,uE=200,fE=201,dE=202,hE=203,Qh=204,Jh=205,pE=206,mE=207,gE=208,xE=209,_E=210,vE=211,yE=212,SE=213,bE=214,$h=0,tp=1,ep=2,fo=3,np=4,ip=5,ap=6,sp=7,Tv=0,EE=1,ME=2,bs=0,TE=1,AE=2,RE=3,CE=4,wE=5,DE=6,UE=7,Av=300,ho=301,po=302,rp=303,op=304,Bu=306,lp=1e3,La=1001,cp=1002,xi=1003,NE=1004,eu=1005,Li=1006,vh=1007,nr=1008,ra=1009,Rv=1010,Cv=1011,El=1012,kp=1013,ir=1014,Oa=1015,xo=1016,qp=1017,Yp=1018,Ml=1020,wv=35902,Dv=35899,Uv=1021,Nv=1022,ki=1023,Tl=1026,Al=1027,Lv=1028,Wp=1029,jp=1030,Zp=1031,Kp=1033,Mu=33776,Tu=33777,Au=33778,Ru=33779,up=35840,fp=35841,dp=35842,hp=35843,pp=36196,mp=37492,gp=37496,xp=37808,_p=37809,vp=37810,yp=37811,Sp=37812,bp=37813,Ep=37814,Mp=37815,Tp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Up=36492,Np=36494,Lp=36495,Op=36283,Pp=36284,zp=36285,Ip=36286,LE=3200,OE=3201,Ov=0,PE=1,ys="",Ui="srgb",mo="srgb-linear",Uu="linear",je="srgb",Yr=7680,S_=519,zE=512,IE=513,BE=514,Pv=515,FE=516,HE=517,GE=518,VE=519,b_=35044,E_="300 es",aa=2e3,Nu=2001;function zv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Lu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function XE(){const o=Lu("canvas");return o.style.display="block",o}const M_={};function T_(...o){const e="THREE."+o.shift();console.log(e,...o)}function pe(...o){const e="THREE."+o.shift();console.warn(e,...o)}function mn(...o){const e="THREE."+o.shift();console.error(e,...o)}function Rl(...o){const e=o.join(" ");e in M_||(M_[e]=!0,pe(...o))}function kE(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class rr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=Math.PI/180,Bp=180/Math.PI;function Cl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[r&255]+Xn[r>>8&255]+Xn[r>>16&255]+Xn[r>>24&255]).toLowerCase()}function we(o,e,i){return Math.max(e,Math.min(i,o))}function qE(o,e){return(o%e+e)%e}function yh(o,e,i){return(1-i)*o+i*e}function hl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ai(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const YE={DEG2RAD:Cu};class ge{constructor(e=0,i=0){ge.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(we(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*l+e.x,this.y=f*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ar{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,d,h){let g=r[l+0],p=r[l+1],v=r[l+2],m=r[l+3],y=f[d+0],b=f[d+1],T=f[d+2],w=f[d+3];if(h<=0){e[i+0]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m;return}if(h>=1){e[i+0]=y,e[i+1]=b,e[i+2]=T,e[i+3]=w;return}if(m!==w||g!==y||p!==b||v!==T){let S=g*y+p*b+v*T+m*w;S<0&&(y=-y,b=-b,T=-T,w=-w,S=-S);let _=1-h;if(S<.9995){const z=Math.acos(S),O=Math.sin(z);_=Math.sin(_*z)/O,h=Math.sin(h*z)/O,g=g*_+y*h,p=p*_+b*h,v=v*_+T*h,m=m*_+w*h}else{g=g*_+y*h,p=p*_+b*h,v=v*_+T*h,m=m*_+w*h;const z=1/Math.sqrt(g*g+p*p+v*v+m*m);g*=z,p*=z,v*=z,m*=z}}e[i]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,f,d){const h=r[l],g=r[l+1],p=r[l+2],v=r[l+3],m=f[d],y=f[d+1],b=f[d+2],T=f[d+3];return e[i]=h*T+v*m+g*b-p*y,e[i+1]=g*T+v*y+p*m-h*b,e[i+2]=p*T+v*b+h*y-g*m,e[i+3]=v*T-h*m-g*y-p*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,p=h(r/2),v=h(l/2),m=h(f/2),y=g(r/2),b=g(l/2),T=g(f/2);switch(d){case"XYZ":this._x=y*v*m+p*b*T,this._y=p*b*m-y*v*T,this._z=p*v*T+y*b*m,this._w=p*v*m-y*b*T;break;case"YXZ":this._x=y*v*m+p*b*T,this._y=p*b*m-y*v*T,this._z=p*v*T-y*b*m,this._w=p*v*m+y*b*T;break;case"ZXY":this._x=y*v*m-p*b*T,this._y=p*b*m+y*v*T,this._z=p*v*T+y*b*m,this._w=p*v*m-y*b*T;break;case"ZYX":this._x=y*v*m-p*b*T,this._y=p*b*m+y*v*T,this._z=p*v*T-y*b*m,this._w=p*v*m+y*b*T;break;case"YZX":this._x=y*v*m+p*b*T,this._y=p*b*m+y*v*T,this._z=p*v*T-y*b*m,this._w=p*v*m-y*b*T;break;case"XZY":this._x=y*v*m-p*b*T,this._y=p*b*m-y*v*T,this._z=p*v*T+y*b*m,this._w=p*v*m+y*b*T;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],d=i[1],h=i[5],g=i[9],p=i[2],v=i[6],m=i[10],y=r+h+m;if(y>0){const b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(v-g)*b,this._y=(f-p)*b,this._z=(d-l)*b}else if(r>h&&r>m){const b=2*Math.sqrt(1+r-h-m);this._w=(v-g)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(f+p)/b}else if(h>m){const b=2*Math.sqrt(1+h-r-m);this._w=(f-p)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(g+v)/b}else{const b=2*Math.sqrt(1+m-r-h);this._w=(d-l)/b,this._x=(f+p)/b,this._y=(g+v)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(we(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,d=e._w,h=i._x,g=i._y,p=i._z,v=i._w;return this._x=r*v+d*h+l*p-f*g,this._y=l*v+d*g+f*h-r*p,this._z=f*v+d*p+r*g-l*h,this._w=d*v-r*h-l*g-f*p,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,l=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,l=-l,f=-f,d=-d,h=-h);let g=1-i;if(h<.9995){const p=Math.acos(h),v=Math.sin(p);g=Math.sin(g*p)/v,i=Math.sin(i*p)/v,this._x=this._x*g+r*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this._onChangeCallback()}else this._x=this._x*g+r*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ft{constructor(e=0,i=0,r=0){ft.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(A_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(A_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,d=e.y,h=e.z,g=e.w,p=2*(d*l-h*r),v=2*(h*i-f*l),m=2*(f*r-d*i);return this.x=i+g*p+d*m-h*v,this.y=r+g*v+h*p-f*m,this.z=l+g*m+f*v-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=l*g-f*h,this.y=f*d-r*g,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(we(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sh=new ft,A_=new ar;class ye{constructor(e,i,r,l,f,d,h,g,p){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,d,h,g,p)}set(e,i,r,l,f,d,h,g,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=f,v[5]=g,v[6]=r,v[7]=d,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,d=r[0],h=r[3],g=r[6],p=r[1],v=r[4],m=r[7],y=r[2],b=r[5],T=r[8],w=l[0],S=l[3],_=l[6],z=l[1],O=l[4],N=l[7],F=l[2],P=l[5],L=l[8];return f[0]=d*w+h*z+g*F,f[3]=d*S+h*O+g*P,f[6]=d*_+h*N+g*L,f[1]=p*w+v*z+m*F,f[4]=p*S+v*O+m*P,f[7]=p*_+v*N+m*L,f[2]=y*w+b*z+T*F,f[5]=y*S+b*O+T*P,f[8]=y*_+b*N+T*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],v=e[8];return i*d*v-i*h*p-r*f*v+r*h*g+l*f*p-l*d*g}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],v=e[8],m=v*d-h*p,y=h*g-v*f,b=p*f-d*g,T=i*m+r*y+l*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=m*w,e[1]=(l*p-v*r)*w,e[2]=(h*r-l*d)*w,e[3]=y*w,e[4]=(v*i-l*g)*w,e[5]=(l*f-h*i)*w,e[6]=b*w,e[7]=(r*g-p*i)*w,e[8]=(d*i-r*f)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,d,h){const g=Math.cos(f),p=Math.sin(f);return this.set(r*g,r*p,-r*(g*d+p*h)+d+e,-l*p,l*g,-l*(-p*d+g*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(bh.makeScale(e,i)),this}rotate(e){return this.premultiply(bh.makeRotation(-e)),this}translate(e,i){return this.premultiply(bh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bh=new ye,R_=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C_=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WE(){const o={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===je&&(l.r=za(l.r),l.g=za(l.g),l.b=za(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===je&&(l.r=uo(l.r),l.g=uo(l.g),l.b=uo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ys?Uu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return Rl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return Rl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[mo]:{primaries:e,whitePoint:r,transfer:Uu,toXYZ:R_,fromXYZ:C_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:e,whitePoint:r,transfer:je,toXYZ:R_,fromXYZ:C_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),o}const Ie=WE();function za(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function uo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Wr;class jE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Wr===void 0&&(Wr=Lu("canvas")),Wr.width=e.width,Wr.height=e.height;const l=Wr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Wr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Lu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=za(f[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(za(i[r]/255)*255):i[r]=za(i[r]);return{data:i,width:e.width,height:e.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ZE=0;class Qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZE++}),this.uuid=Cl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Eh(l[d].image)):f.push(Eh(l[d]))}else f=Eh(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function Eh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}let KE=0;const Mh=new ft;class Qn extends rr{constructor(e=Qn.DEFAULT_IMAGE,i=Qn.DEFAULT_MAPPING,r=La,l=La,f=Li,d=nr,h=ki,g=ra,p=Qn.DEFAULT_ANISOTROPY,v=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=Cl(),this.name="",this.source=new Qp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=g,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){pe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){pe(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Av)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case La:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case La:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Av;Qn.DEFAULT_ANISOTROPY=1;class fn{constructor(e=0,i=0,r=0,l=1){fn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const g=e.elements,p=g[0],v=g[4],m=g[8],y=g[1],b=g[5],T=g[9],w=g[2],S=g[6],_=g[10];if(Math.abs(v-y)<.01&&Math.abs(m-w)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(m+w)<.1&&Math.abs(T+S)<.1&&Math.abs(p+b+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(p+1)/2,N=(b+1)/2,F=(_+1)/2,P=(v+y)/4,L=(m+w)/4,j=(T+S)/4;return O>N&&O>F?O<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(O),l=P/r,f=L/r):N>F?N<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(N),r=P/l,f=j/l):F<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(F),r=L/f,l=j/f),this.set(r,l,f,i),this}let z=Math.sqrt((S-T)*(S-T)+(m-w)*(m-w)+(y-v)*(y-v));return Math.abs(z)<.001&&(z=1),this.x=(S-T)/z,this.y=(m-w)/z,this.z=(y-v)/z,this.w=Math.acos((p+b+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=we(this.x,e.x,i.x),this.y=we(this.y,e.y,i.y),this.z=we(this.z,e.z,i.z),this.w=we(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=we(this.x,e,i),this.y=we(this.y,e,i),this.z=we(this.z,e,i),this.w=we(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(we(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QE extends rr{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new fn(0,0,e,i),this.scissorTest=!1,this.viewport=new fn(0,0,e,i);const l={width:e,height:i,depth:r.depth},f=new Qn(l);this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Qp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends QE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Iv extends Qn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=xi,this.minFilter=xi,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JE extends Qn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=xi,this.minFilter=xi,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wl{constructor(e=new ft(1/0,1/0,1/0),i=new ft(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Hi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Hi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Hi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Hi):Hi.fromBufferAttribute(f,d),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),nu.copy(r.boundingBox)),nu.applyMatrix4(e.matrixWorld),this.union(nu)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),iu.subVectors(this.max,pl),jr.subVectors(e.a,pl),Zr.subVectors(e.b,pl),Kr.subVectors(e.c,pl),hs.subVectors(Zr,jr),ps.subVectors(Kr,Zr),js.subVectors(jr,Kr);let i=[0,-hs.z,hs.y,0,-ps.z,ps.y,0,-js.z,js.y,hs.z,0,-hs.x,ps.z,0,-ps.x,js.z,0,-js.x,-hs.y,hs.x,0,-ps.y,ps.x,0,-js.y,js.x,0];return!Th(i,jr,Zr,Kr,iu)||(i=[1,0,0,0,1,0,0,0,1],!Th(i,jr,Zr,Kr,iu))?!1:(au.crossVectors(hs,ps),i=[au.x,au.y,au.z],Th(i,jr,Zr,Kr,iu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ea),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ea=[new ft,new ft,new ft,new ft,new ft,new ft,new ft,new ft],Hi=new ft,nu=new wl,jr=new ft,Zr=new ft,Kr=new ft,hs=new ft,ps=new ft,js=new ft,pl=new ft,iu=new ft,au=new ft,Zs=new ft;function Th(o,e,i,r,l){for(let f=0,d=o.length-3;f<=d;f+=3){Zs.fromArray(o,f);const h=l.x*Math.abs(Zs.x)+l.y*Math.abs(Zs.y)+l.z*Math.abs(Zs.z),g=e.dot(Zs),p=i.dot(Zs),v=r.dot(Zs);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>h)return!1}return!0}const $E=new wl,ml=new ft,Ah=new ft;class Fu{constructor(e=new ft,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):$E.setFromPoints(e).getCenter(r);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(ml,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(Ah)),this.expandByPoint(ml.copy(e.center).sub(Ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ma=new ft,Rh=new ft,su=new ft,ms=new ft,Ch=new ft,ru=new ft,wh=new ft;class Jp{constructor(e=new ft,i=new ft(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ma)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ma.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ma.copy(this.origin).addScaledVector(this.direction,i),Ma.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Rh.copy(e).add(i).multiplyScalar(.5),su.copy(i).sub(e).normalize(),ms.copy(this.origin).sub(Rh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(su),h=ms.dot(this.direction),g=-ms.dot(su),p=ms.lengthSq(),v=Math.abs(1-d*d);let m,y,b,T;if(v>0)if(m=d*g-h,y=d*h-g,T=f*v,m>=0)if(y>=-T)if(y<=T){const w=1/v;m*=w,y*=w,b=m*(m+d*y+2*h)+y*(d*m+y+2*g)+p}else y=f,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*g)+p;else y=-f,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*g)+p;else y<=-T?(m=Math.max(0,-(-d*f+h)),y=m>0?-f:Math.min(Math.max(-f,-g),f),b=-m*m+y*(y+2*g)+p):y<=T?(m=0,y=Math.min(Math.max(-f,-g),f),b=y*(y+2*g)+p):(m=Math.max(0,-(d*f+h)),y=m>0?f:Math.min(Math.max(-f,-g),f),b=-m*m+y*(y+2*g)+p);else y=d>0?-f:f,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*g)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Rh).addScaledVector(su,y),b}intersectSphere(e,i){Ma.subVectors(e.center,this.origin);const r=Ma.dot(this.direction),l=Ma.dot(Ma)-r*r,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=r-d,g=r+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,d,h,g;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,y=this.origin;return p>=0?(r=(e.min.x-y.x)*p,l=(e.max.x-y.x)*p):(r=(e.max.x-y.x)*p,l=(e.min.x-y.x)*p),v>=0?(f=(e.min.y-y.y)*v,d=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,d=(e.min.y-y.y)*v),r>d||f>l||((f>r||isNaN(r))&&(r=f),(d<l||isNaN(l))&&(l=d),m>=0?(h=(e.min.z-y.z)*m,g=(e.max.z-y.z)*m):(h=(e.max.z-y.z)*m,g=(e.min.z-y.z)*m),r>g||h>l)||((h>r||r!==r)&&(r=h),(g<l||l!==l)&&(l=g),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Ma)!==null}intersectTriangle(e,i,r,l,f){Ch.subVectors(i,e),ru.subVectors(r,e),wh.crossVectors(Ch,ru);let d=this.direction.dot(wh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ms.subVectors(this.origin,e);const g=h*this.direction.dot(ru.crossVectors(ms,ru));if(g<0)return null;const p=h*this.direction.dot(Ch.cross(ms));if(p<0||g+p>d)return null;const v=-h*ms.dot(wh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dn{constructor(e,i,r,l,f,d,h,g,p,v,m,y,b,T,w,S){dn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,d,h,g,p,v,m,y,b,T,w,S)}set(e,i,r,l,f,d,h,g,p,v,m,y,b,T,w,S){const _=this.elements;return _[0]=e,_[4]=i,_[8]=r,_[12]=l,_[1]=f,_[5]=d,_[9]=h,_[13]=g,_[2]=p,_[6]=v,_[10]=m,_[14]=y,_[3]=b,_[7]=T,_[11]=w,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/Qr.setFromMatrixColumn(e,0).length(),f=1/Qr.setFromMatrixColumn(e,1).length(),d=1/Qr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),g=Math.cos(l),p=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const y=d*v,b=d*m,T=h*v,w=h*m;i[0]=g*v,i[4]=-g*m,i[8]=p,i[1]=b+T*p,i[5]=y-w*p,i[9]=-h*g,i[2]=w-y*p,i[6]=T+b*p,i[10]=d*g}else if(e.order==="YXZ"){const y=g*v,b=g*m,T=p*v,w=p*m;i[0]=y+w*h,i[4]=T*h-b,i[8]=d*p,i[1]=d*m,i[5]=d*v,i[9]=-h,i[2]=b*h-T,i[6]=w+y*h,i[10]=d*g}else if(e.order==="ZXY"){const y=g*v,b=g*m,T=p*v,w=p*m;i[0]=y-w*h,i[4]=-d*m,i[8]=T+b*h,i[1]=b+T*h,i[5]=d*v,i[9]=w-y*h,i[2]=-d*p,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const y=d*v,b=d*m,T=h*v,w=h*m;i[0]=g*v,i[4]=T*p-b,i[8]=y*p+w,i[1]=g*m,i[5]=w*p+y,i[9]=b*p-T,i[2]=-p,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const y=d*g,b=d*p,T=h*g,w=h*p;i[0]=g*v,i[4]=w-y*m,i[8]=T*m+b,i[1]=m,i[5]=d*v,i[9]=-h*v,i[2]=-p*v,i[6]=b*m+T,i[10]=y-w*m}else if(e.order==="XZY"){const y=d*g,b=d*p,T=h*g,w=h*p;i[0]=g*v,i[4]=-m,i[8]=p*v,i[1]=y*m+w,i[5]=d*v,i[9]=b*m-T,i[2]=T*m-b,i[6]=h*v,i[10]=w*m+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tM,e,eM)}lookAt(e,i,r){const l=this.elements;return mi.subVectors(e,i),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),gs.crossVectors(r,mi),gs.lengthSq()===0&&(Math.abs(r.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),gs.crossVectors(r,mi)),gs.normalize(),ou.crossVectors(mi,gs),l[0]=gs.x,l[4]=ou.x,l[8]=mi.x,l[1]=gs.y,l[5]=ou.y,l[9]=mi.y,l[2]=gs.z,l[6]=ou.z,l[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,d=r[0],h=r[4],g=r[8],p=r[12],v=r[1],m=r[5],y=r[9],b=r[13],T=r[2],w=r[6],S=r[10],_=r[14],z=r[3],O=r[7],N=r[11],F=r[15],P=l[0],L=l[4],j=l[8],C=l[12],D=l[1],q=l[5],X=l[9],dt=l[13],bt=l[2],$=l[6],Z=l[10],tt=l[14],it=l[3],_t=l[7],vt=l[11],wt=l[15];return f[0]=d*P+h*D+g*bt+p*it,f[4]=d*L+h*q+g*$+p*_t,f[8]=d*j+h*X+g*Z+p*vt,f[12]=d*C+h*dt+g*tt+p*wt,f[1]=v*P+m*D+y*bt+b*it,f[5]=v*L+m*q+y*$+b*_t,f[9]=v*j+m*X+y*Z+b*vt,f[13]=v*C+m*dt+y*tt+b*wt,f[2]=T*P+w*D+S*bt+_*it,f[6]=T*L+w*q+S*$+_*_t,f[10]=T*j+w*X+S*Z+_*vt,f[14]=T*C+w*dt+S*tt+_*wt,f[3]=z*P+O*D+N*bt+F*it,f[7]=z*L+O*q+N*$+F*_t,f[11]=z*j+O*X+N*Z+F*vt,f[15]=z*C+O*dt+N*tt+F*wt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],d=e[1],h=e[5],g=e[9],p=e[13],v=e[2],m=e[6],y=e[10],b=e[14],T=e[3],w=e[7],S=e[11],_=e[15];return T*(+f*g*m-l*p*m-f*h*y+r*p*y+l*h*b-r*g*b)+w*(+i*g*b-i*p*y+f*d*y-l*d*b+l*p*v-f*g*v)+S*(+i*p*m-i*h*b-f*d*m+r*d*b+f*h*v-r*p*v)+_*(-l*h*v-i*g*m+i*h*y+l*d*m-r*d*y+r*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],v=e[8],m=e[9],y=e[10],b=e[11],T=e[12],w=e[13],S=e[14],_=e[15],z=m*S*p-w*y*p+w*g*b-h*S*b-m*g*_+h*y*_,O=T*y*p-v*S*p-T*g*b+d*S*b+v*g*_-d*y*_,N=v*w*p-T*m*p+T*h*b-d*w*b-v*h*_+d*m*_,F=T*m*g-v*w*g-T*h*y+d*w*y+v*h*S-d*m*S,P=i*z+r*O+l*N+f*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return e[0]=z*L,e[1]=(w*y*f-m*S*f-w*l*b+r*S*b+m*l*_-r*y*_)*L,e[2]=(h*S*f-w*g*f+w*l*p-r*S*p-h*l*_+r*g*_)*L,e[3]=(m*g*f-h*y*f-m*l*p+r*y*p+h*l*b-r*g*b)*L,e[4]=O*L,e[5]=(v*S*f-T*y*f+T*l*b-i*S*b-v*l*_+i*y*_)*L,e[6]=(T*g*f-d*S*f-T*l*p+i*S*p+d*l*_-i*g*_)*L,e[7]=(d*y*f-v*g*f+v*l*p-i*y*p-d*l*b+i*g*b)*L,e[8]=N*L,e[9]=(T*m*f-v*w*f-T*r*b+i*w*b+v*r*_-i*m*_)*L,e[10]=(d*w*f-T*h*f+T*r*p-i*w*p-d*r*_+i*h*_)*L,e[11]=(v*h*f-d*m*f-v*r*p+i*m*p+d*r*b-i*h*b)*L,e[12]=F*L,e[13]=(v*w*l-T*m*l+T*r*y-i*w*y-v*r*S+i*m*S)*L,e[14]=(T*h*l-d*w*l-T*r*g+i*w*g+d*r*S-i*h*S)*L,e[15]=(d*m*l-v*h*l+v*r*g-i*m*g-d*r*y+i*h*y)*L,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,d=e.x,h=e.y,g=e.z,p=f*d,v=f*h;return this.set(p*d+r,p*h-l*g,p*g+l*h,0,p*h+l*g,v*h+r,v*g-l*d,0,p*g-l*h,v*g+l*d,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,d){return this.set(1,r,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,p=f+f,v=d+d,m=h+h,y=f*p,b=f*v,T=f*m,w=d*v,S=d*m,_=h*m,z=g*p,O=g*v,N=g*m,F=r.x,P=r.y,L=r.z;return l[0]=(1-(w+_))*F,l[1]=(b+N)*F,l[2]=(T-O)*F,l[3]=0,l[4]=(b-N)*P,l[5]=(1-(y+_))*P,l[6]=(S+z)*P,l[7]=0,l[8]=(T+O)*L,l[9]=(S-z)*L,l[10]=(1-(y+w))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=Qr.set(l[0],l[1],l[2]).length();const d=Qr.set(l[4],l[5],l[6]).length(),h=Qr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Gi.copy(this);const p=1/f,v=1/d,m=1/h;return Gi.elements[0]*=p,Gi.elements[1]*=p,Gi.elements[2]*=p,Gi.elements[4]*=v,Gi.elements[5]*=v,Gi.elements[6]*=v,Gi.elements[8]*=m,Gi.elements[9]*=m,Gi.elements[10]*=m,i.setFromRotationMatrix(Gi),r.x=f,r.y=d,r.z=h,this}makePerspective(e,i,r,l,f,d,h=aa,g=!1){const p=this.elements,v=2*f/(i-e),m=2*f/(r-l),y=(i+e)/(i-e),b=(r+l)/(r-l);let T,w;if(g)T=f/(d-f),w=d*f/(d-f);else if(h===aa)T=-(d+f)/(d-f),w=-2*d*f/(d-f);else if(h===Nu)T=-d/(d-f),w=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=m,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,f,d,h=aa,g=!1){const p=this.elements,v=2/(i-e),m=2/(r-l),y=-(i+e)/(i-e),b=-(r+l)/(r-l);let T,w;if(g)T=1/(d-f),w=d/(d-f);else if(h===aa)T=-2/(d-f),w=-(d+f)/(d-f);else if(h===Nu)T=-1/(d-f),w=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=y,p[1]=0,p[5]=m,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=T,p[14]=w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Qr=new ft,Gi=new dn,tM=new ft(0,0,0),eM=new ft(1,1,1),gs=new ft,ou=new ft,mi=new ft,w_=new dn,D_=new ar;class oa{constructor(e=0,i=0,r=0,l=oa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],g=l[1],p=l[5],v=l[9],m=l[2],y=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,b),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-we(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(we(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-we(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,b),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return w_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return D_.setFromEuler(this),this.setFromQuaternion(D_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oa.DEFAULT_ORDER="XYZ";class Bv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nM=0;const U_=new ft,Jr=new ar,Ta=new dn,lu=new ft,gl=new ft,iM=new ft,aM=new ar,N_=new ft(1,0,0),L_=new ft(0,1,0),O_=new ft(0,0,1),P_={type:"added"},sM={type:"removed"},$r={type:"childadded",child:null},Dh={type:"childremoved",child:null};class Ln extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new ft,i=new oa,r=new ar,l=new ft(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new dn},normalMatrix:{value:new ye}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Jr.setFromAxisAngle(e,i),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,i){return Jr.setFromAxisAngle(e,i),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(N_,e)}rotateY(e){return this.rotateOnAxis(L_,e)}rotateZ(e){return this.rotateOnAxis(O_,e)}translateOnAxis(e,i){return U_.copy(e).applyQuaternion(this.quaternion),this.position.add(U_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(N_,e)}translateY(e){return this.translateOnAxis(L_,e)}translateZ(e){return this.translateOnAxis(O_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ta.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?lu.copy(e):lu.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ta.lookAt(gl,lu,this.up):Ta.lookAt(lu,gl,this.up),this.quaternion.setFromRotationMatrix(Ta),l&&(Ta.extractRotation(l.matrixWorld),Jr.setFromRotationMatrix(Ta),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(mn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P_),$r.child=e,this.dispatchEvent($r),$r.child=null):mn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(sM),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P_),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,iM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,aM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const m=g[p];f(e.shapes,m)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,p=this.material.length;g<p;g++)h.push(f(e.materials,this.material[g]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];l.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),p=d(e.textures),v=d(e.images),m=d(e.shapes),y=d(e.skeletons),b=d(e.animations),T=d(e.nodes);h.length>0&&(r.geometries=h),g.length>0&&(r.materials=g),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),y.length>0&&(r.skeletons=y),b.length>0&&(r.animations=b),T.length>0&&(r.nodes=T)}return r.object=l,r;function d(h){const g=[];for(const p in h){const v=h[p];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Ln.DEFAULT_UP=new ft(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vi=new ft,Aa=new ft,Uh=new ft,Ra=new ft,to=new ft,eo=new ft,z_=new ft,Nh=new ft,Lh=new ft,Oh=new ft,Ph=new fn,zh=new fn,Ih=new fn;class Xi{constructor(e=new ft,i=new ft,r=new ft){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Vi.subVectors(e,i),l.cross(Vi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Vi.subVectors(l,i),Aa.subVectors(r,i),Uh.subVectors(e,i);const d=Vi.dot(Vi),h=Vi.dot(Aa),g=Vi.dot(Uh),p=Aa.dot(Aa),v=Aa.dot(Uh),m=d*p-h*h;if(m===0)return f.set(0,0,0),null;const y=1/m,b=(p*g-h*v)*y,T=(d*v-h*g)*y;return f.set(1-b-T,T,b)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ra)===null?!1:Ra.x>=0&&Ra.y>=0&&Ra.x+Ra.y<=1}static getInterpolation(e,i,r,l,f,d,h,g){return this.getBarycoord(e,i,r,l,Ra)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,Ra.x),g.addScaledVector(d,Ra.y),g.addScaledVector(h,Ra.z),g)}static getInterpolatedAttribute(e,i,r,l,f,d){return Ph.setScalar(0),zh.setScalar(0),Ih.setScalar(0),Ph.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,r),Ih.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Ph,f.x),d.addScaledVector(zh,f.y),d.addScaledVector(Ih,f.z),d}static isFrontFacing(e,i,r,l){return Vi.subVectors(r,i),Aa.subVectors(e,i),Vi.cross(Aa).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Aa.subVectors(this.a,this.b),Vi.cross(Aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Xi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Xi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let d,h;to.subVectors(l,r),eo.subVectors(f,r),Nh.subVectors(e,r);const g=to.dot(Nh),p=eo.dot(Nh);if(g<=0&&p<=0)return i.copy(r);Lh.subVectors(e,l);const v=to.dot(Lh),m=eo.dot(Lh);if(v>=0&&m<=v)return i.copy(l);const y=g*m-v*p;if(y<=0&&g>=0&&v<=0)return d=g/(g-v),i.copy(r).addScaledVector(to,d);Oh.subVectors(e,f);const b=to.dot(Oh),T=eo.dot(Oh);if(T>=0&&b<=T)return i.copy(f);const w=b*p-g*T;if(w<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(r).addScaledVector(eo,h);const S=v*T-b*m;if(S<=0&&m-v>=0&&b-T>=0)return z_.subVectors(f,l),h=(m-v)/(m-v+(b-T)),i.copy(l).addScaledVector(z_,h);const _=1/(S+w+y);return d=w*_,h=y*_,i.copy(r).addScaledVector(to,d).addScaledVector(eo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},cu={h:0,s:0,l:0};function Bh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ne{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ie.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Ie.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ie.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Ie.workingColorSpace){if(e=qE(e,1),i=we(i,0,1),r=we(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Bh(d,f,e+1/3),this.g=Bh(d,f,e),this.b=Bh(d,f,e-1/3)}return Ie.colorSpaceToWorking(this,l),this}setStyle(e,i=Ui){function r(f){f!==void 0&&parseFloat(f)<1&&pe("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:pe("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ui){const r=Fv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ui){return Ie.workingToColorSpace(kn.copy(this),e),Math.round(we(kn.r*255,0,255))*65536+Math.round(we(kn.g*255,0,255))*256+Math.round(we(kn.b*255,0,255))}getHexString(e=Ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ie.workingColorSpace){Ie.workingToColorSpace(kn.copy(this),i);const r=kn.r,l=kn.g,f=kn.b,d=Math.max(r,l,f),h=Math.min(r,l,f);let g,p;const v=(h+d)/2;if(h===d)g=0,p=0;else{const m=d-h;switch(p=v<=.5?m/(d+h):m/(2-d-h),d){case r:g=(l-f)/m+(l<f?6:0);break;case l:g=(f-r)/m+2;break;case f:g=(r-l)/m+4;break}g/=6}return e.h=g,e.s=p,e.l=v,e}getRGB(e,i=Ie.workingColorSpace){return Ie.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Ui){Ie.workingToColorSpace(kn.copy(this),e);const i=kn.r,r=kn.g,l=kn.b;return e!==Ui?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+i,xs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(xs),e.getHSL(cu);const r=yh(xs.h,cu.h,i),l=yh(xs.s,cu.s,i),f=yh(xs.l,cu.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Ne;Ne.NAMES=Fv;let rM=0;class _o extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rM++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=co,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=Jh,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){pe(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){pe(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(r.blending=this.blending),this.side!==Es&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Qh&&(r.blendSrc=this.blendSrc),this.blendDst!==Jh&&(r.blendDst=this.blendDst),this.blendEquation!==tr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==S_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Yr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Yr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hv extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oa,this.combine=Tv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sn=new ft,uu=new ge;let oM=0;class sa{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=b_,this.updateRanges=[],this.gpuType=Oa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)uu.fromBufferAttribute(this,i),uu.applyMatrix3(e),this.setXY(i,uu.x,uu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(e),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=hl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=ai(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=hl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=hl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=hl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=hl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ai(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=ai(i,this.array),r=ai(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=ai(i,this.array),r=ai(r,this.array),l=ai(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=ai(i,this.array),r=ai(r,this.array),l=ai(l,this.array),f=ai(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==b_&&(e.usage=this.usage),e}}class Gv extends sa{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Vv extends sa{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class bn extends sa{constructor(e,i,r){super(new Float32Array(e),i,r)}}let lM=0;const wi=new dn,Fh=new Ln,no=new ft,gi=new wl,xl=new wl,Nn=new ft;class _i extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zv(e)?Vv:Gv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new ye().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,i,r){return wi.makeTranslation(e,i,r),this.applyMatrix4(wi),this}scale(e,i,r){return wi.makeScale(e,i,r),this.applyMatrix4(wi),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new bn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ft(-1/0,-1/0,-1/0),new ft(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];gi.setFromBufferAttribute(f),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ft,1/0);return}if(e){const r=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];xl.setFromBufferAttribute(h),this.morphTargetsRelative?(Nn.addVectors(gi.min,xl.min),gi.expandByPoint(Nn),Nn.addVectors(gi.max,xl.max),gi.expandByPoint(Nn)):(gi.expandByPoint(xl.min),gi.expandByPoint(xl.max))}gi.getCenter(r);let l=0;for(let f=0,d=e.count;f<d;f++)Nn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(Nn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)Nn.fromBufferAttribute(h,p),g&&(no.fromBufferAttribute(e,p),Nn.add(no)),l=Math.max(l,r.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&mn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){mn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sa(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let j=0;j<r.count;j++)h[j]=new ft,g[j]=new ft;const p=new ft,v=new ft,m=new ft,y=new ge,b=new ge,T=new ge,w=new ft,S=new ft;function _(j,C,D){p.fromBufferAttribute(r,j),v.fromBufferAttribute(r,C),m.fromBufferAttribute(r,D),y.fromBufferAttribute(f,j),b.fromBufferAttribute(f,C),T.fromBufferAttribute(f,D),v.sub(p),m.sub(p),b.sub(y),T.sub(y);const q=1/(b.x*T.y-T.x*b.y);isFinite(q)&&(w.copy(v).multiplyScalar(T.y).addScaledVector(m,-b.y).multiplyScalar(q),S.copy(m).multiplyScalar(b.x).addScaledVector(v,-T.x).multiplyScalar(q),h[j].add(w),h[C].add(w),h[D].add(w),g[j].add(S),g[C].add(S),g[D].add(S))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let j=0,C=z.length;j<C;++j){const D=z[j],q=D.start,X=D.count;for(let dt=q,bt=q+X;dt<bt;dt+=3)_(e.getX(dt+0),e.getX(dt+1),e.getX(dt+2))}const O=new ft,N=new ft,F=new ft,P=new ft;function L(j){F.fromBufferAttribute(l,j),P.copy(F);const C=h[j];O.copy(C),O.sub(F.multiplyScalar(F.dot(C))).normalize(),N.crossVectors(P,C);const q=N.dot(g[j])<0?-1:1;d.setXYZW(j,O.x,O.y,O.z,q)}for(let j=0,C=z.length;j<C;++j){const D=z[j],q=D.start,X=D.count;for(let dt=q,bt=q+X;dt<bt;dt+=3)L(e.getX(dt+0)),L(e.getX(dt+1)),L(e.getX(dt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new sa(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,b=r.count;y<b;y++)r.setXYZ(y,0,0,0);const l=new ft,f=new ft,d=new ft,h=new ft,g=new ft,p=new ft,v=new ft,m=new ft;if(e)for(let y=0,b=e.count;y<b;y+=3){const T=e.getX(y+0),w=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,S),v.subVectors(d,f),m.subVectors(l,f),v.cross(m),h.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),h.add(v),g.add(v),p.add(v),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(w,g.x,g.y,g.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let y=0,b=i.count;y<b;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),v.subVectors(d,f),m.subVectors(l,f),v.cross(m),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Nn.fromBufferAttribute(e,i),Nn.normalize(),e.setXYZ(i,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(h,g){const p=h.array,v=h.itemSize,m=h.normalized,y=new p.constructor(g.length*v);let b=0,T=0;for(let w=0,S=g.length;w<S;w++){h.isInterleavedBufferAttribute?b=g[w]*h.data.stride+h.offset:b=g[w]*v;for(let _=0;_<v;_++)y[T++]=p[b++]}return new sa(y,v,m)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new _i,r=this.index.array,l=this.attributes;for(const h in l){const g=l[h],p=e(g,r);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const g=[],p=f[h];for(let v=0,m=p.length;v<m;v++){const y=p[v],b=e(y,r);g.push(b)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const p=r[g];e.data.attributes[g]=p.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let m=0,y=p.length;m<y;m++){const b=p[m];v.push(b.toJSON(e.data))}v.length>0&&(l[g]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],m=f[p];for(let y=0,b=m.length;y<b;y++)v.push(m[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,v=d.length;p<v;p++){const m=d[p];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const I_=new dn,Ks=new Jp,fu=new Fu,B_=new ft,du=new ft,hu=new ft,pu=new ft,Hh=new ft,mu=new ft,F_=new ft,gu=new ft;class Ia extends Ln{constructor(e=new _i,i=new Hv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){mu.set(0,0,0);for(let g=0,p=f.length;g<p;g++){const v=h[g],m=f[g];v!==0&&(Hh.fromBufferAttribute(m,e),d?mu.addScaledVector(Hh,v):mu.addScaledVector(Hh.sub(i),v))}i.add(mu)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),fu.copy(r.boundingSphere),fu.applyMatrix4(f),Ks.copy(e.ray).recast(e.near),!(fu.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(fu,B_)===null||Ks.origin.distanceToSquared(B_)>(e.far-e.near)**2))&&(I_.copy(f).invert(),Ks.copy(e.ray).applyMatrix4(I_),!(r.boundingBox!==null&&Ks.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Ks)))}_computeIntersections(e,i,r){let l;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,y=f.groups,b=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,w=y.length;T<w;T++){const S=y[T],_=d[S.materialIndex],z=Math.max(S.start,b.start),O=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let N=z,F=O;N<F;N+=3){const P=h.getX(N),L=h.getX(N+1),j=h.getX(N+2);l=xu(this,_,e,r,p,v,m,P,L,j),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),w=Math.min(h.count,b.start+b.count);for(let S=T,_=w;S<_;S+=3){const z=h.getX(S),O=h.getX(S+1),N=h.getX(S+2);l=xu(this,d,e,r,p,v,m,z,O,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(d))for(let T=0,w=y.length;T<w;T++){const S=y[T],_=d[S.materialIndex],z=Math.max(S.start,b.start),O=Math.min(g.count,Math.min(S.start+S.count,b.start+b.count));for(let N=z,F=O;N<F;N+=3){const P=N,L=N+1,j=N+2;l=xu(this,_,e,r,p,v,m,P,L,j),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),w=Math.min(g.count,b.start+b.count);for(let S=T,_=w;S<_;S+=3){const z=S,O=S+1,N=S+2;l=xu(this,d,e,r,p,v,m,z,O,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function cM(o,e,i,r,l,f,d,h){let g;if(e.side===ri?g=r.intersectTriangle(d,f,l,!0,h):g=r.intersectTriangle(l,f,d,e.side===Es,h),g===null)return null;gu.copy(h),gu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(gu);return p<i.near||p>i.far?null:{distance:p,point:gu.clone(),object:o}}function xu(o,e,i,r,l,f,d,h,g,p){o.getVertexPosition(h,du),o.getVertexPosition(g,hu),o.getVertexPosition(p,pu);const v=cM(o,e,i,r,du,hu,pu,F_);if(v){const m=new ft;Xi.getBarycoord(F_,du,hu,pu,m),l&&(v.uv=Xi.getInterpolatedAttribute(l,h,g,p,m,new ge)),f&&(v.uv1=Xi.getInterpolatedAttribute(f,h,g,p,m,new ge)),d&&(v.normal=Xi.getInterpolatedAttribute(d,h,g,p,m,new ft),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:h,b:g,c:p,normal:new ft,materialIndex:0};Xi.getNormal(du,hu,pu,y.normal),v.face=y,v.barycoord=m}return v}class vo extends _i{constructor(e=1,i=1,r=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const g=[],p=[],v=[],m=[];let y=0,b=0;T("z","y","x",-1,-1,r,i,e,d,f,0),T("z","y","x",1,-1,r,i,-e,d,f,1),T("x","z","y",1,1,e,r,i,l,d,2),T("x","z","y",1,-1,e,r,-i,l,d,3),T("x","y","z",1,-1,e,i,r,l,f,4),T("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(g),this.setAttribute("position",new bn(p,3)),this.setAttribute("normal",new bn(v,3)),this.setAttribute("uv",new bn(m,2));function T(w,S,_,z,O,N,F,P,L,j,C){const D=N/L,q=F/j,X=N/2,dt=F/2,bt=P/2,$=L+1,Z=j+1;let tt=0,it=0;const _t=new ft;for(let vt=0;vt<Z;vt++){const wt=vt*q-dt;for(let le=0;le<$;le++){const Ee=le*D-X;_t[w]=Ee*z,_t[S]=wt*O,_t[_]=bt,p.push(_t.x,_t.y,_t.z),_t[w]=0,_t[S]=0,_t[_]=P>0?1:-1,v.push(_t.x,_t.y,_t.z),m.push(le/L),m.push(1-vt/j),tt+=1}}for(let vt=0;vt<j;vt++)for(let wt=0;wt<L;wt++){const le=y+wt+$*vt,Ee=y+wt+$*(vt+1),G=y+(wt+1)+$*(vt+1),St=y+(wt+1)+$*vt;g.push(le,Ee,St),g.push(Ee,G,St),it+=6}h.addGroup(b,it,C),b+=it,y+=tt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Kn(o){const e={};for(let i=0;i<o.length;i++){const r=go(o[i]);for(const l in r)e[l]=r[l]}return e}function uM(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Xv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ie.workingColorSpace}const fM={clone:go,merge:Kn};var dM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ba extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dM,this.fragmentShader=hM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=uM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class kv extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=aa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _s=new ft,H_=new ge,G_=new ge;class Ni extends kv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(Cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,i){return this.getViewBounds(e,H_,G_),i.subVectors(G_,H_)}setViewOffset(e,i,r,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Cu*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,p=d.fullHeight;f+=d.offsetX*l/g,i-=d.offsetY*r/p,l*=d.width/g,r*=d.height/p}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const io=-90,ao=1;class pM extends Ln{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ni(io,ao,e,i);l.layers=this.layers,this.add(l);const f=new Ni(io,ao,e,i);f.layers=this.layers,this.add(f);const d=new Ni(io,ao,e,i);d.layers=this.layers,this.add(d);const h=new Ni(io,ao,e,i);h.layers=this.layers,this.add(h);const g=new Ni(io,ao,e,i);g.layers=this.layers,this.add(g);const p=new Ni(io,ao,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,d,h,g]=i;for(const p of i)this.remove(p);if(e===aa)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Nu)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,p,v]=this.children,m=e.getRenderTarget(),y=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,d),e.setRenderTarget(r,2,l),e.render(i,h),e.setRenderTarget(r,3,l),e.render(i,g),e.setRenderTarget(r,4,l),e.render(i,p),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,y,b),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class qv extends Qn{constructor(e=[],i=ho,r,l,f,d,h,g,p,v){super(e,i,r,l,f,d,h,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mM extends sr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new qv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new vo(5,5,5),f=new Ba({name:"CubemapFromEquirect",uniforms:go(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ri,blending:Pa});f.uniforms.tEquirect.value=i;const d=new Ia(l,f),h=i.minFilter;return i.minFilter===nr&&(i.minFilter=Li),new pM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(f)}}class Sl extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gM={type:"move"};class Gh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ft,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ft),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ft,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ft),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,d=null;const h=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const w of e.hand.values()){const S=i.getJointPose(w,r),_=this._getHandJoint(p,w);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],y=v.position.distanceTo(m.position),b=.02,T=.005;p.inputState.pinching&&y>b+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=b-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(gM)))}return h!==null&&(h.visible=l!==null),g!==null&&(g.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Sl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class xM extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oa,this.environmentIntensity=1,this.environmentRotation=new oa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class _M extends Qn{constructor(e=null,i=1,r=1,l,f,d,h,g,p=xi,v=xi,m,y){super(null,d,h,g,p,v,l,f,m,y),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vh=new ft,vM=new ft,yM=new ye;class vs{constructor(e=new ft(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Vh.subVectors(r,i).cross(vM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Vh),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||yM.getNormalMatrix(e),l=this.coplanarPoint(Vh).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qs=new Fu,SM=new ge(.5,.5),_u=new ft;class $p{constructor(e=new vs,i=new vs,r=new vs,l=new vs,f=new vs,d=new vs){this.planes=[e,i,r,l,f,d]}set(e,i,r,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=aa,r=!1){const l=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],p=f[3],v=f[4],m=f[5],y=f[6],b=f[7],T=f[8],w=f[9],S=f[10],_=f[11],z=f[12],O=f[13],N=f[14],F=f[15];if(l[0].setComponents(p-d,b-v,_-T,F-z).normalize(),l[1].setComponents(p+d,b+v,_+T,F+z).normalize(),l[2].setComponents(p+h,b+m,_+w,F+O).normalize(),l[3].setComponents(p-h,b-m,_-w,F-O).normalize(),r)l[4].setComponents(g,y,S,N).normalize(),l[5].setComponents(p-g,b-y,_-S,F-N).normalize();else if(l[4].setComponents(p-g,b-y,_-S,F-N).normalize(),i===aa)l[5].setComponents(p+g,b+y,_+S,F+N).normalize();else if(i===Nu)l[5].setComponents(g,y,S,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);const i=SM.distanceTo(e.center);return Qs.radius=.7071067811865476+i,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(_u.x=l.normal.x>0?e.max.x:e.min.x,_u.y=l.normal.y>0?e.max.y:e.min.y,_u.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(_u)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yv extends _o{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ou=new ft,Pu=new ft,V_=new dn,_l=new Jp,vu=new Fu,Xh=new ft,X_=new ft;class bM extends Ln{constructor(e=new _i,i=new Yv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,f=i.count;l<f;l++)Ou.fromBufferAttribute(i,l-1),Pu.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Ou.distanceTo(Pu);e.setAttribute("lineDistance",new bn(r,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),vu.copy(r.boundingSphere),vu.applyMatrix4(l),vu.radius+=f,e.ray.intersectsSphere(vu)===!1)return;V_.copy(l).invert(),_l.copy(e.ray).applyMatrix4(V_);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),g=h*h,p=this.isLineSegments?2:1,v=r.index,y=r.attributes.position;if(v!==null){const b=Math.max(0,d.start),T=Math.min(v.count,d.start+d.count);for(let w=b,S=T-1;w<S;w+=p){const _=v.getX(w),z=v.getX(w+1),O=yu(this,e,_l,g,_,z,w);O&&i.push(O)}if(this.isLineLoop){const w=v.getX(T-1),S=v.getX(b),_=yu(this,e,_l,g,w,S,T-1);_&&i.push(_)}}else{const b=Math.max(0,d.start),T=Math.min(y.count,d.start+d.count);for(let w=b,S=T-1;w<S;w+=p){const _=yu(this,e,_l,g,w,w+1,w);_&&i.push(_)}if(this.isLineLoop){const w=yu(this,e,_l,g,T-1,b,T-1);w&&i.push(w)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function yu(o,e,i,r,l,f,d){const h=o.geometry.attributes.position;if(Ou.fromBufferAttribute(h,l),Pu.fromBufferAttribute(h,f),i.distanceSqToSegment(Ou,Pu,Xh,X_)>r)return;Xh.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Xh);if(!(p<e.near||p>e.far))return{distance:p,point:X_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const k_=new ft,q_=new ft;class EM extends bM{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,f=i.count;l<f;l+=2)k_.fromBufferAttribute(i,l),q_.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+k_.distanceTo(q_);e.setAttribute("lineDistance",new bn(r,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wv extends Qn{constructor(e,i,r=ir,l,f,d,h=xi,g=xi,p,v=Tl,m=1){if(v!==Tl&&v!==Al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:m};super(y,l,f,d,h,g,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class jv extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zu extends _i{constructor(e=1,i=1,r=4,l=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:l,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),l=Math.max(3,Math.floor(l)),f=Math.max(1,Math.floor(f));const d=[],h=[],g=[],p=[],v=i/2,m=Math.PI/2*e,y=i,b=2*m+y,T=r*2+f,w=l+1,S=new ft,_=new ft;for(let z=0;z<=T;z++){let O=0,N=0,F=0,P=0;if(z<=r){const C=z/r,D=C*Math.PI/2;N=-v-e*Math.cos(D),F=e*Math.sin(D),P=-e*Math.cos(D),O=C*m}else if(z<=r+f){const C=(z-r)/f;N=-v+C*i,F=e,P=0,O=m+C*y}else{const C=(z-r-f)/r,D=C*Math.PI/2;N=v+e*Math.sin(D),F=e*Math.cos(D),P=e*Math.sin(D),O=m+y+C*m}const L=Math.max(0,Math.min(1,O/b));let j=0;z===0?j=.5/l:z===T&&(j=-.5/l);for(let C=0;C<=l;C++){const D=C/l,q=D*Math.PI*2,X=Math.sin(q),dt=Math.cos(q);_.x=-F*dt,_.y=N,_.z=F*X,h.push(_.x,_.y,_.z),S.set(-F*dt,P,F*X),S.normalize(),g.push(S.x,S.y,S.z),p.push(D+j,L)}if(z>0){const C=(z-1)*w;for(let D=0;D<l;D++){const q=C+D,X=C+D+1,dt=z*w+D,bt=z*w+D+1;d.push(q,X,dt),d.push(X,bt,dt)}}}this.setIndex(d),this.setAttribute("position",new bn(h,3)),this.setAttribute("normal",new bn(g,3)),this.setAttribute("uv",new bn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Iu extends _i{constructor(e=1,i=1,r=1,l=32,f=1,d=!1,h=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:g};const p=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],y=[],b=[];let T=0;const w=[],S=r/2;let _=0;z(),d===!1&&(e>0&&O(!0),i>0&&O(!1)),this.setIndex(v),this.setAttribute("position",new bn(m,3)),this.setAttribute("normal",new bn(y,3)),this.setAttribute("uv",new bn(b,2));function z(){const N=new ft,F=new ft;let P=0;const L=(i-e)/r;for(let j=0;j<=f;j++){const C=[],D=j/f,q=D*(i-e)+e;for(let X=0;X<=l;X++){const dt=X/l,bt=dt*g+h,$=Math.sin(bt),Z=Math.cos(bt);F.x=q*$,F.y=-D*r+S,F.z=q*Z,m.push(F.x,F.y,F.z),N.set($,L,Z).normalize(),y.push(N.x,N.y,N.z),b.push(dt,1-D),C.push(T++)}w.push(C)}for(let j=0;j<l;j++)for(let C=0;C<f;C++){const D=w[C][j],q=w[C+1][j],X=w[C+1][j+1],dt=w[C][j+1];(e>0||C!==0)&&(v.push(D,q,dt),P+=3),(i>0||C!==f-1)&&(v.push(q,X,dt),P+=3)}p.addGroup(_,P,0),_+=P}function O(N){const F=T,P=new ge,L=new ft;let j=0;const C=N===!0?e:i,D=N===!0?1:-1;for(let X=1;X<=l;X++)m.push(0,S*D,0),y.push(0,D,0),b.push(.5,.5),T++;const q=T;for(let X=0;X<=l;X++){const bt=X/l*g+h,$=Math.cos(bt),Z=Math.sin(bt);L.x=C*Z,L.y=S*D,L.z=C*$,m.push(L.x,L.y,L.z),y.push(0,D,0),P.x=$*.5+.5,P.y=Z*.5*D+.5,b.push(P.x,P.y),T++}for(let X=0;X<l;X++){const dt=F+X,bt=q+X;N===!0?v.push(bt,bt+1,dt):v.push(bt+1,bt,dt),j+=3}p.addGroup(_,j,N===!0?1:2),_+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dl extends _i{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(r),g=Math.floor(l),p=h+1,v=g+1,m=e/h,y=i/g,b=[],T=[],w=[],S=[];for(let _=0;_<v;_++){const z=_*y-d;for(let O=0;O<p;O++){const N=O*m-f;T.push(N,-z,0),w.push(0,0,1),S.push(O/h),S.push(1-_/g)}}for(let _=0;_<g;_++)for(let z=0;z<h;z++){const O=z+p*_,N=z+p*(_+1),F=z+1+p*(_+1),P=z+1+p*_;b.push(O,N,P),b.push(N,F,P)}this.setIndex(b),this.setAttribute("position",new bn(T,3)),this.setAttribute("normal",new bn(w,3)),this.setAttribute("uv",new bn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.width,e.height,e.widthSegments,e.heightSegments)}}class tm extends _i{constructor(e=1,i=32,r=16,l=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:f,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const g=Math.min(d+h,Math.PI);let p=0;const v=[],m=new ft,y=new ft,b=[],T=[],w=[],S=[];for(let _=0;_<=r;_++){const z=[],O=_/r;let N=0;_===0&&d===0?N=.5/i:_===r&&g===Math.PI&&(N=-.5/i);for(let F=0;F<=i;F++){const P=F/i;m.x=-e*Math.cos(l+P*f)*Math.sin(d+O*h),m.y=e*Math.cos(d+O*h),m.z=e*Math.sin(l+P*f)*Math.sin(d+O*h),T.push(m.x,m.y,m.z),y.copy(m).normalize(),w.push(y.x,y.y,y.z),S.push(P+N,1-O),z.push(p++)}v.push(z)}for(let _=0;_<r;_++)for(let z=0;z<i;z++){const O=v[_][z+1],N=v[_][z],F=v[_+1][z],P=v[_+1][z+1];(_!==0||d>0)&&b.push(O,N,P),(_!==r-1||g<Math.PI)&&b.push(N,F,P)}this.setIndex(b),this.setAttribute("position",new bn(T,3)),this.setAttribute("normal",new bn(w,3)),this.setAttribute("uv",new bn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class MM extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ov,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TM extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=LE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AM extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zv extends Ln{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class RM extends Zv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const kh=new dn,Y_=new ft,W_=new ft;class CM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=ra,this.map=null,this.mapPass=null,this.matrix=new dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $p,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Y_.setFromMatrixPosition(e.matrixWorld),i.position.copy(Y_),W_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(W_),i.updateMatrixWorld(),kh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kv extends kv{constructor(e=-1,i=1,r=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=v*this.view.offsetY,g=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class wM extends CM{constructor(){super(new Kv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class DM extends Zv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new wM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class UM extends Ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class j_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=we(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(we(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NM extends EM{constructor(e=10,i=10,r=4473924,l=8947848){r=new Ne(r),l=new Ne(l);const f=i/2,d=e/i,h=e/2,g=[],p=[];for(let y=0,b=0,T=-h;y<=i;y++,T+=d){g.push(-h,0,T,h,0,T),g.push(T,0,-h,T,0,h);const w=y===f?r:l;w.toArray(p,b),b+=3,w.toArray(p,b),b+=3,w.toArray(p,b),b+=3,w.toArray(p,b),b+=3}const v=new _i;v.setAttribute("position",new bn(g,3)),v.setAttribute("color",new bn(p,3));const m=new Yv({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class LM extends rr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){pe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Z_(o,e,i,r){const l=OM(r);switch(i){case Uv:return o*e;case Lv:return o*e/l.components*l.byteLength;case Wp:return o*e/l.components*l.byteLength;case jp:return o*e*2/l.components*l.byteLength;case Zp:return o*e*2/l.components*l.byteLength;case Nv:return o*e*3/l.components*l.byteLength;case ki:return o*e*4/l.components*l.byteLength;case Kp:return o*e*4/l.components*l.byteLength;case Mu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Au:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case hp:return Math.max(o,16)*Math.max(e,8)/4;case up:case dp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Up:case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case zp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function OM(o){switch(o){case ra:case Rv:return{byteLength:1,components:1};case El:case Cv:case xo:return{byteLength:2,components:1};case qp:case Yp:return{byteLength:2,components:4};case ir:case kp:case Oa:return{byteLength:4,components:1};case wv:case Dv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xp}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xp);function Qv(){let o=null,e=!1,i=null,r=null;function l(f,d){i(f,d),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function PM(o){const e=new WeakMap;function i(h,g){const p=h.array,v=h.usage,m=p.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,p,v),h.onUploadCallback();let b;if(p instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)b=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=o.SHORT;else if(p instanceof Uint32Array)b=o.UNSIGNED_INT;else if(p instanceof Int32Array)b=o.INT;else if(p instanceof Int8Array)b=o.BYTE;else if(p instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,g,p){const v=g.array,m=g.updateRanges;if(o.bindBuffer(p,h),m.length===0)o.bufferSubData(p,0,v);else{m.sort((b,T)=>b.start-T.start);let y=0;for(let b=1;b<m.length;b++){const T=m[y],w=m[b];w.start<=T.start+T.count+1?T.count=Math.max(T.count,w.start+w.count-T.start):(++y,m[y]=w)}m.length=y+1;for(let b=0,T=m.length;b<T;b++){const w=m[b];o.bufferSubData(p,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,g));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,g),p.version=h.version}}return{get:l,remove:f,update:d}}var zM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IM=`#ifdef USE_ALPHAHASH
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
#endif`,BM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VM=`#ifdef USE_AOMAP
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
#endif`,XM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kM=`#ifdef USE_BATCHING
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
#endif`,qM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZM=`#ifdef USE_IRIDESCENCE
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
#endif`,KM=`#ifdef USE_BUMPMAP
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
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s1=`#define PI 3.141592653589793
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
} // validated`,r1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o1=`vec3 transformedNormal = objectNormal;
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
#endif`,l1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R1=`uniform bool receiveShadow;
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
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L1=`PhysicalMaterial material;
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
#endif`,O1=`uniform sampler2D dfgLUT;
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
}`,P1=`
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q1=`#if defined( USE_POINTS_UV )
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
#endif`,Y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q1=`#ifdef USE_MORPHTARGETS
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
#endif`,J1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a3=`#ifdef USE_NORMALMAP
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
#endif`,s3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y3=`float getShadowMask() {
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
}`,S3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b3=`#ifdef USE_SKINNING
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
#endif`,E3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M3=`#ifdef USE_SKINNING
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
#endif`,T3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w3=`#ifdef USE_TRANSMISSION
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
#endif`,D3=`#ifdef USE_TRANSMISSION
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
#endif`,U3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z3=`uniform sampler2D t2D;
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
}`,I3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G3=`#include <common>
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
}`,V3=`#if DEPTH_PACKING == 3200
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
}`,X3=`#define DISTANCE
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
}`,k3=`#define DISTANCE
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
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W3=`uniform float scale;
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
}`,j3=`uniform vec3 diffuse;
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
}`,Z3=`#include <common>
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
}`,K3=`uniform vec3 diffuse;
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
}`,Q3=`#define LAMBERT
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
}`,J3=`#define LAMBERT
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
}`,$3=`#define MATCAP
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
}`,dT=`uniform vec3 color;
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
}`,be={alphahash_fragment:zM,alphahash_pars_fragment:IM,alphamap_fragment:BM,alphamap_pars_fragment:FM,alphatest_fragment:HM,alphatest_pars_fragment:GM,aomap_fragment:VM,aomap_pars_fragment:XM,batching_pars_vertex:kM,batching_vertex:qM,begin_vertex:YM,beginnormal_vertex:WM,bsdfs:jM,iridescence_fragment:ZM,bumpmap_pars_fragment:KM,clipping_planes_fragment:QM,clipping_planes_pars_fragment:JM,clipping_planes_pars_vertex:$M,clipping_planes_vertex:t1,color_fragment:e1,color_pars_fragment:n1,color_pars_vertex:i1,color_vertex:a1,common:s1,cube_uv_reflection_fragment:r1,defaultnormal_vertex:o1,displacementmap_pars_vertex:l1,displacementmap_vertex:c1,emissivemap_fragment:u1,emissivemap_pars_fragment:f1,colorspace_fragment:d1,colorspace_pars_fragment:h1,envmap_fragment:p1,envmap_common_pars_fragment:m1,envmap_pars_fragment:g1,envmap_pars_vertex:x1,envmap_physical_pars_fragment:C1,envmap_vertex:_1,fog_vertex:v1,fog_pars_vertex:y1,fog_fragment:S1,fog_pars_fragment:b1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:M1,lights_lambert_fragment:T1,lights_lambert_pars_fragment:A1,lights_pars_begin:R1,lights_toon_fragment:w1,lights_toon_pars_fragment:D1,lights_phong_fragment:U1,lights_phong_pars_fragment:N1,lights_physical_fragment:L1,lights_physical_pars_fragment:O1,lights_fragment_begin:P1,lights_fragment_maps:z1,lights_fragment_end:I1,logdepthbuf_fragment:B1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:H1,logdepthbuf_vertex:G1,map_fragment:V1,map_pars_fragment:X1,map_particle_fragment:k1,map_particle_pars_fragment:q1,metalnessmap_fragment:Y1,metalnessmap_pars_fragment:W1,morphinstance_vertex:j1,morphcolor_vertex:Z1,morphnormal_vertex:K1,morphtarget_pars_vertex:Q1,morphtarget_vertex:J1,normal_fragment_begin:$1,normal_fragment_maps:t3,normal_pars_fragment:e3,normal_pars_vertex:n3,normal_vertex:i3,normalmap_pars_fragment:a3,clearcoat_normal_fragment_begin:s3,clearcoat_normal_fragment_maps:r3,clearcoat_pars_fragment:o3,iridescence_pars_fragment:l3,opaque_fragment:c3,packing:u3,premultiplied_alpha_fragment:f3,project_vertex:d3,dithering_fragment:h3,dithering_pars_fragment:p3,roughnessmap_fragment:m3,roughnessmap_pars_fragment:g3,shadowmap_pars_fragment:x3,shadowmap_pars_vertex:_3,shadowmap_vertex:v3,shadowmask_pars_fragment:y3,skinbase_vertex:S3,skinning_pars_vertex:b3,skinning_vertex:E3,skinnormal_vertex:M3,specularmap_fragment:T3,specularmap_pars_fragment:A3,tonemapping_fragment:R3,tonemapping_pars_fragment:C3,transmission_fragment:w3,transmission_pars_fragment:D3,uv_pars_fragment:U3,uv_pars_vertex:N3,uv_vertex:L3,worldpos_vertex:O3,background_vert:P3,background_frag:z3,backgroundCube_vert:I3,backgroundCube_frag:B3,cube_vert:F3,cube_frag:H3,depth_vert:G3,depth_frag:V3,distanceRGBA_vert:X3,distanceRGBA_frag:k3,equirect_vert:q3,equirect_frag:Y3,linedashed_vert:W3,linedashed_frag:j3,meshbasic_vert:Z3,meshbasic_frag:K3,meshlambert_vert:Q3,meshlambert_frag:J3,meshmatcap_vert:$3,meshmatcap_frag:tT,meshnormal_vert:eT,meshnormal_frag:nT,meshphong_vert:iT,meshphong_frag:aT,meshphysical_vert:sT,meshphysical_frag:rT,meshtoon_vert:oT,meshtoon_frag:lT,points_vert:cT,points_frag:uT,shadow_vert:fT,shadow_frag:dT,sprite_vert:hT,sprite_frag:pT},Ht={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},ia={basic:{uniforms:Kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ne(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Kn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Kn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ne(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Kn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Kn([Ht.points,Ht.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Kn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Kn([Ht.common,Ht.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Kn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Kn([Ht.sprite,Ht.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Kn([Ht.common,Ht.displacementmap,{referencePosition:{value:new ft},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Kn([Ht.lights,Ht.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};ia.physical={uniforms:Kn([ia.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};const Su={r:0,b:0,g:0},Js=new oa,mT=new dn;function gT(o,e,i,r,l,f,d){const h=new Ne(0);let g=f===!0?0:1,p,v,m=null,y=0,b=null;function T(O){let N=O.isScene===!0?O.background:null;return N&&N.isTexture&&(N=(O.backgroundBlurriness>0?i:e).get(N)),N}function w(O){let N=!1;const F=T(O);F===null?_(h,g):F&&F.isColor&&(_(F,1),N=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,d):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(O,N){const F=T(N);F&&(F.isCubeTexture||F.mapping===Bu)?(v===void 0&&(v=new Ia(new vo(1,1,1),new Ba({name:"BackgroundCubeMaterial",uniforms:go(ia.backgroundCube.uniforms),vertexShader:ia.backgroundCube.vertexShader,fragmentShader:ia.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(P,L,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Js.copy(N.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),v.material.uniforms.envMap.value=F,v.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(mT.makeRotationFromEuler(Js)),v.material.toneMapped=Ie.getTransfer(F.colorSpace)!==je,(m!==F||y!==F.version||b!==o.toneMapping)&&(v.material.needsUpdate=!0,m=F,y=F.version,b=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):F&&F.isTexture&&(p===void 0&&(p=new Ia(new Dl(2,2),new Ba({name:"BackgroundMaterial",uniforms:go(ia.background.uniforms),vertexShader:ia.background.vertexShader,fragmentShader:ia.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=F,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Ie.getTransfer(F.colorSpace)!==je,F.matrixAutoUpdate===!0&&F.updateMatrix(),p.material.uniforms.uvTransform.value.copy(F.matrix),(m!==F||y!==F.version||b!==o.toneMapping)&&(p.material.needsUpdate=!0,m=F,y=F.version,b=o.toneMapping),p.layers.enableAll(),O.unshift(p,p.geometry,p.material,0,0,null))}function _(O,N){O.getRGB(Su,Xv(o)),r.buffers.color.setClear(Su.r,Su.g,Su.b,N,d)}function z(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(O,N=1){h.set(O),g=N,_(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(O){g=O,_(h,g)},render:w,addToRenderList:S,dispose:z}}function xT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let f=l,d=!1;function h(D,q,X,dt,bt){let $=!1;const Z=m(dt,X,q);f!==Z&&(f=Z,p(f.object)),$=b(D,dt,X,bt),$&&T(D,dt,X,bt),bt!==null&&e.update(bt,o.ELEMENT_ARRAY_BUFFER),($||d)&&(d=!1,N(D,q,X,dt),bt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(bt).buffer))}function g(){return o.createVertexArray()}function p(D){return o.bindVertexArray(D)}function v(D){return o.deleteVertexArray(D)}function m(D,q,X){const dt=X.wireframe===!0;let bt=r[D.id];bt===void 0&&(bt={},r[D.id]=bt);let $=bt[q.id];$===void 0&&($={},bt[q.id]=$);let Z=$[dt];return Z===void 0&&(Z=y(g()),$[dt]=Z),Z}function y(D){const q=[],X=[],dt=[];for(let bt=0;bt<i;bt++)q[bt]=0,X[bt]=0,dt[bt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:X,attributeDivisors:dt,object:D,attributes:{},index:null}}function b(D,q,X,dt){const bt=f.attributes,$=q.attributes;let Z=0;const tt=X.getAttributes();for(const it in tt)if(tt[it].location>=0){const vt=bt[it];let wt=$[it];if(wt===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),vt===void 0||vt.attribute!==wt||wt&&vt.data!==wt.data)return!0;Z++}return f.attributesNum!==Z||f.index!==dt}function T(D,q,X,dt){const bt={},$=q.attributes;let Z=0;const tt=X.getAttributes();for(const it in tt)if(tt[it].location>=0){let vt=$[it];vt===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(vt=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(vt=D.instanceColor));const wt={};wt.attribute=vt,vt&&vt.data&&(wt.data=vt.data),bt[it]=wt,Z++}f.attributes=bt,f.attributesNum=Z,f.index=dt}function w(){const D=f.newAttributes;for(let q=0,X=D.length;q<X;q++)D[q]=0}function S(D){_(D,0)}function _(D,q){const X=f.newAttributes,dt=f.enabledAttributes,bt=f.attributeDivisors;X[D]=1,dt[D]===0&&(o.enableVertexAttribArray(D),dt[D]=1),bt[D]!==q&&(o.vertexAttribDivisor(D,q),bt[D]=q)}function z(){const D=f.newAttributes,q=f.enabledAttributes;for(let X=0,dt=q.length;X<dt;X++)q[X]!==D[X]&&(o.disableVertexAttribArray(X),q[X]=0)}function O(D,q,X,dt,bt,$,Z){Z===!0?o.vertexAttribIPointer(D,q,X,bt,$):o.vertexAttribPointer(D,q,X,dt,bt,$)}function N(D,q,X,dt){w();const bt=dt.attributes,$=X.getAttributes(),Z=q.defaultAttributeValues;for(const tt in $){const it=$[tt];if(it.location>=0){let _t=bt[tt];if(_t===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor)),_t!==void 0){const vt=_t.normalized,wt=_t.itemSize,le=e.get(_t);if(le===void 0)continue;const Ee=le.buffer,G=le.type,St=le.bytesPerElement,nt=G===o.INT||G===o.UNSIGNED_INT||_t.gpuType===kp;if(_t.isInterleavedBufferAttribute){const ct=_t.data,Ct=ct.stride,Nt=_t.offset;if(ct.isInstancedInterleavedBuffer){for(let Ot=0;Ot<it.locationSize;Ot++)_(it.location+Ot,ct.meshPerAttribute);D.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<it.locationSize;Ot++)S(it.location+Ot);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let Ot=0;Ot<it.locationSize;Ot++)O(it.location+Ot,wt/it.locationSize,G,vt,Ct*St,(Nt+wt/it.locationSize*Ot)*St,nt)}else{if(_t.isInstancedBufferAttribute){for(let ct=0;ct<it.locationSize;ct++)_(it.location+ct,_t.meshPerAttribute);D.isInstancedMesh!==!0&&dt._maxInstanceCount===void 0&&(dt._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ct=0;ct<it.locationSize;ct++)S(it.location+ct);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let ct=0;ct<it.locationSize;ct++)O(it.location+ct,wt/it.locationSize,G,vt,wt*St,wt/it.locationSize*ct*St,nt)}}else if(Z!==void 0){const vt=Z[tt];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(it.location,vt);break;case 3:o.vertexAttrib3fv(it.location,vt);break;case 4:o.vertexAttrib4fv(it.location,vt);break;default:o.vertexAttrib1fv(it.location,vt)}}}}z()}function F(){j();for(const D in r){const q=r[D];for(const X in q){const dt=q[X];for(const bt in dt)v(dt[bt].object),delete dt[bt];delete q[X]}delete r[D]}}function P(D){if(r[D.id]===void 0)return;const q=r[D.id];for(const X in q){const dt=q[X];for(const bt in dt)v(dt[bt].object),delete dt[bt];delete q[X]}delete r[D.id]}function L(D){for(const q in r){const X=r[q];if(X[D.id]===void 0)continue;const dt=X[D.id];for(const bt in dt)v(dt[bt].object),delete dt[bt];delete X[D.id]}}function j(){C(),d=!0,f!==l&&(f=l,p(f.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:j,resetDefaultState:C,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:w,enableAttribute:S,disableUnusedAttributes:z}}function _T(o,e,i){let r;function l(p){r=p}function f(p,v){o.drawArrays(r,p,v),i.update(v,r,1)}function d(p,v,m){m!==0&&(o.drawArraysInstanced(r,p,v,m),i.update(v,r,m))}function h(p,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,m);let b=0;for(let T=0;T<m;T++)b+=v[T];i.update(b,r,1)}function g(p,v,m,y){if(m===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let T=0;T<p.length;T++)d(p[T],v[T],y[T]);else{b.multiDrawArraysInstancedWEBGL(r,p,0,v,0,y,0,m);let T=0;for(let w=0;w<m;w++)T+=v[w]*y[w];i.update(T,r,1)}}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function vT(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(L){return!(L!==ki&&r.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(L){const j=L===xo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ra&&r.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Oa&&!j)}function g(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=g(p);v!==p&&(pe("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),z=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=T>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:y,maxTextures:b,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:z,maxVaryings:O,maxFragmentUniforms:N,vertexTextures:F,maxSamples:P}}function yT(o){const e=this;let i=null,r=0,l=!1,f=!1;const d=new vs,h=new ye,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,y){const b=m.length!==0||y||r!==0||l;return l=y,r=m.length,b},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,y){i=v(m,y,0)},this.setState=function(m,y,b){const T=m.clippingPlanes,w=m.clipIntersection,S=m.clipShadows,_=o.get(m);if(!l||T===null||T.length===0||f&&!S)f?v(null):p();else{const z=f?0:r,O=z*4;let N=_.clippingState||null;g.value=N,N=v(T,y,O,b);for(let F=0;F!==O;++F)N[F]=i[F];_.clippingState=N,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=z}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,y,b,T){const w=m!==null?m.length:0;let S=null;if(w!==0){if(S=g.value,T!==!0||S===null){const _=b+w*4,z=y.matrixWorldInverse;h.getNormalMatrix(z),(S===null||S.length<_)&&(S=new Float32Array(_));for(let O=0,N=b;O!==w;++O,N+=4)d.copy(m[O]).applyMatrix4(z,h),d.normal.toArray(S,N),S[N+3]=d.constant}g.value=S,g.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function ST(o){let e=new WeakMap;function i(d,h){return h===rp?d.mapping=ho:h===op&&(d.mapping=po),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===rp||h===op)if(e.has(d)){const g=e.get(d).texture;return i(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const p=new mM(g.height);return p.fromEquirectangularTexture(o,d),e.set(d,p),d.addEventListener("dispose",l),i(p.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const Ss=4,K_=[.125,.215,.35,.446,.526,.582],er=20,bT=256,vl=new Kv,Q_=new Ne;let qh=null,Yh=0,Wh=0,jh=!1;const ET=new ft;class J_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,f={}){const{size:d=256,position:h=ET}=f;qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,l,g,h),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(qh,Yh,Wh),this._renderer.xr.enabled=jh,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ho||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:xo,format:ki,colorSpace:mo,depthBuffer:!1},l=$_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=MT(f)),this._blurMaterial=AT(f,e,i),this._ggxMaterial=TT(f,e,i)}return l}_compileMaterial(e){const i=new Ia(new _i,e);this._renderer.compile(i,vl)}_sceneToCubeUV(e,i,r,l,f){const g=new Ni(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,b=m.toneMapping;m.getClearColor(Q_),m.toneMapping=bs,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ia(new vo,new Hv({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,S=w.material;let _=!1;const z=e.background;z?z.isColor&&(S.color.copy(z),e.background=null,_=!0):(S.color.copy(Q_),_=!0);for(let O=0;O<6;O++){const N=O%3;N===0?(g.up.set(0,p[O],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[O],f.y,f.z)):N===1?(g.up.set(0,0,p[O]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[O],f.z)):(g.up.set(0,p[O],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[O]));const F=this._cubeSize;so(l,N*F,O>2?F:0,F,F),m.setRenderTarget(l),_&&m.render(w,g),m.render(e,g)}m.toneMapping=b,m.autoClear=y,e.background=z}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===ho||e.mapping===po;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ev()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tv());const f=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=f;const h=f.uniforms;h.envMap.value=e;const g=this._cubeSize;so(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(d,vl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let f=1;f<l;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,f=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[r];h.material=d;const g=d.uniforms,p=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-v*v),y=.05+p*.95,b=m*y,{_lodMax:T}=this,w=this._sizeLods[r],S=3*w*(r>T-Ss?r-T+Ss:0),_=4*(this._cubeSize-w);g.envMap.value=e.texture,g.roughness.value=b,g.mipInt.value=T-i,so(f,S,_,3*w,2*w),l.setRenderTarget(f),l.render(h,vl),g.envMap.value=f.texture,g.roughness.value=0,g.mipInt.value=T-r,so(e,S,_,3*w,2*w),l.setRenderTarget(e),l.render(h,vl)}_blur(e,i,r,l,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",f),this._halfBlur(d,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,d,h){const g=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&mn("blur direction must be either latitudinal or longitudinal!");const v=3,m=this._lodMeshes[l];m.material=p;const y=p.uniforms,b=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*b):2*Math.PI/(2*er-1),w=f/T,S=isFinite(f)?1+Math.floor(v*w):er;S>er&&pe(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${er}`);const _=[];let z=0;for(let L=0;L<er;++L){const j=L/w,C=Math.exp(-j*j/2);_.push(C),L===0?z+=C:L<S&&(z+=2*C)}for(let L=0;L<_.length;L++)_[L]=_[L]/z;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=_,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:O}=this;y.dTheta.value=T,y.mipInt.value=O-r;const N=this._sizeLods[l],F=3*N*(l>O-Ss?l-O+Ss:0),P=4*(this._cubeSize-N);so(i,F,P,3*N,2*N),g.setRenderTarget(i),g.render(m,vl)}}function MT(o){const e=[],i=[],r=[];let l=o;const f=o-Ss+1+K_.length;for(let d=0;d<f;d++){const h=Math.pow(2,l);e.push(h);let g=1/h;d>o-Ss?g=K_[d-o+Ss-1]:d===0&&(g=0),i.push(g);const p=1/(h-2),v=-p,m=1+p,y=[v,v,m,v,m,m,v,v,m,m,v,m],b=6,T=6,w=3,S=2,_=1,z=new Float32Array(w*T*b),O=new Float32Array(S*T*b),N=new Float32Array(_*T*b);for(let P=0;P<b;P++){const L=P%3*2/3-1,j=P>2?0:-1,C=[L,j,0,L+2/3,j,0,L+2/3,j+1,0,L,j,0,L+2/3,j+1,0,L,j+1,0];z.set(C,w*T*P),O.set(y,S*T*P);const D=[P,P,P,P,P,P];N.set(D,_*T*P)}const F=new _i;F.setAttribute("position",new sa(z,w)),F.setAttribute("uv",new sa(O,S)),F.setAttribute("faceIndex",new sa(N,_)),r.push(new Ia(F,null)),l>Ss&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function $_(o,e,i){const r=new sr(o,e,i);return r.texture.mapping=Bu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function so(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function TT(o,e,i){return new Ba({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function AT(o,e,i){const r=new Float32Array(er),l=new ft(0,1,0);return new Ba({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function tv(){return new Ba({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function ev(){return new Ba({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function Hu(){return`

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
	`}function RT(o){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const g=h.mapping,p=g===rp||g===op,v=g===ho||g===po;if(p||v){let m=e.get(h);const y=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new J_(o)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const b=h.image;return p&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new J_(o)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function l(h){let g=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&g++;return g===p}function f(h){const g=h.target;g.removeEventListener("dispose",f);const p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function CT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=o.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Rl("WebGLRenderer: "+r+" extension not supported."),l}}}function wT(o,e,i,r){const l={},f=new WeakMap;function d(m){const y=m.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);y.removeEventListener("dispose",d),delete l[y.id];const b=f.get(y);b&&(e.remove(b),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(m,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function g(m){const y=m.attributes;for(const b in y)e.update(y[b],o.ARRAY_BUFFER)}function p(m){const y=[],b=m.index,T=m.attributes.position;let w=0;if(b!==null){const z=b.array;w=b.version;for(let O=0,N=z.length;O<N;O+=3){const F=z[O+0],P=z[O+1],L=z[O+2];y.push(F,P,P,L,L,F)}}else if(T!==void 0){const z=T.array;w=T.version;for(let O=0,N=z.length/3-1;O<N;O+=3){const F=O+0,P=O+1,L=O+2;y.push(F,P,P,L,L,F)}}else return;const S=new(zv(y)?Vv:Gv)(y,1);S.version=w;const _=f.get(m);_&&e.remove(_),f.set(m,S)}function v(m){const y=f.get(m);if(y){const b=m.index;b!==null&&y.version<b.version&&p(m)}else p(m);return f.get(m)}return{get:h,update:g,getWireframeAttribute:v}}function DT(o,e,i){let r;function l(y){r=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function g(y,b){o.drawElements(r,b,f,y*d),i.update(b,r,1)}function p(y,b,T){T!==0&&(o.drawElementsInstanced(r,b,f,y*d,T),i.update(b,r,T))}function v(y,b,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,f,y,0,T);let S=0;for(let _=0;_<T;_++)S+=b[_];i.update(S,r,1)}function m(y,b,T,w){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<y.length;_++)p(y[_]/d,b[_],w[_]);else{S.multiDrawElementsInstancedWEBGL(r,b,0,f,y,0,w,0,T);let _=0;for(let z=0;z<T;z++)_+=b[z]*w[z];i.update(_,r,1)}}this.setMode=l,this.setIndex=h,this.render=g,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function UT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:mn("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function NT(o,e,i){const r=new WeakMap,l=new fn;function f(d,h,g){const p=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=v!==void 0?v.length:0;let y=r.get(h);if(y===void 0||y.count!==m){let D=function(){j.dispose(),r.delete(h),h.removeEventListener("dispose",D)};var b=D;y!==void 0&&y.texture.dispose();const T=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],z=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let N=0;T===!0&&(N=1),w===!0&&(N=2),S===!0&&(N=3);let F=h.attributes.position.count*N,P=1;F>e.maxTextureSize&&(P=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const L=new Float32Array(F*P*4*m),j=new Iv(L,F,P,m);j.type=Oa,j.needsUpdate=!0;const C=N*4;for(let q=0;q<m;q++){const X=_[q],dt=z[q],bt=O[q],$=F*P*4*q;for(let Z=0;Z<X.count;Z++){const tt=Z*C;T===!0&&(l.fromBufferAttribute(X,Z),L[$+tt+0]=l.x,L[$+tt+1]=l.y,L[$+tt+2]=l.z,L[$+tt+3]=0),w===!0&&(l.fromBufferAttribute(dt,Z),L[$+tt+4]=l.x,L[$+tt+5]=l.y,L[$+tt+6]=l.z,L[$+tt+7]=0),S===!0&&(l.fromBufferAttribute(bt,Z),L[$+tt+8]=l.x,L[$+tt+9]=l.y,L[$+tt+10]=l.z,L[$+tt+11]=bt.itemSize===4?l.w:1)}}y={count:m,texture:j,size:new ge(F,P)},r.set(h,y),h.addEventListener("dispose",D)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let S=0;S<p.length;S++)T+=p[S];const w=h.morphTargetsRelative?1:1-T;g.getUniforms().setValue(o,"morphTargetBaseInfluence",w),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function LT(o,e,i,r){let l=new WeakMap;function f(g){const p=r.render.frame,v=g.geometry,m=e.get(g,v);if(l.get(m)!==p&&(e.update(m),l.set(m,p)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),l.get(g)!==p&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,p))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return m}function d(){l=new WeakMap}function h(g){const p=g.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:d}}const Jv=new Qn,nv=new Wv(1,1),$v=new Iv,ty=new JE,ey=new qv,iv=[],av=[],sv=new Float32Array(16),rv=new Float32Array(9),ov=new Float32Array(4);function yo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=iv[l];if(f===void 0&&(f=new Float32Array(l),iv[l]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function An(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Rn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Gu(o,e){let i=av[e];i===void 0&&(i=new Int32Array(e),av[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function OT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2fv(this.addr,e),Rn(i,e)}}function zT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(An(i,e))return;o.uniform3fv(this.addr,e),Rn(i,e)}}function IT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4fv(this.addr,e),Rn(i,e)}}function BT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;ov.set(r),o.uniformMatrix2fv(this.addr,!1,ov),Rn(i,r)}}function FT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;rv.set(r),o.uniformMatrix3fv(this.addr,!1,rv),Rn(i,r)}}function HT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;sv.set(r),o.uniformMatrix4fv(this.addr,!1,sv),Rn(i,r)}}function GT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function VT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2iv(this.addr,e),Rn(i,e)}}function XT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3iv(this.addr,e),Rn(i,e)}}function kT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4iv(this.addr,e),Rn(i,e)}}function qT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function YT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2uiv(this.addr,e),Rn(i,e)}}function WT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3uiv(this.addr,e),Rn(i,e)}}function jT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4uiv(this.addr,e),Rn(i,e)}}function ZT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(nv.compareFunction=Pv,f=nv):f=Jv,i.setTexture2D(e||f,l)}function KT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||ty,l)}function QT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||ey,l)}function JT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||$v,l)}function $T(o){switch(o){case 5126:return OT;case 35664:return PT;case 35665:return zT;case 35666:return IT;case 35674:return BT;case 35675:return FT;case 35676:return HT;case 5124:case 35670:return GT;case 35667:case 35671:return VT;case 35668:case 35672:return XT;case 35669:case 35673:return kT;case 5125:return qT;case 36294:return YT;case 36295:return WT;case 36296:return jT;case 35678:case 36198:case 36298:case 36306:case 35682:return ZT;case 35679:case 36299:case 36307:return KT;case 35680:case 36300:case 36308:case 36293:return QT;case 36289:case 36303:case 36311:case 36292:return JT}}function tA(o,e){o.uniform1fv(this.addr,e)}function eA(o,e){const i=yo(e,this.size,2);o.uniform2fv(this.addr,i)}function nA(o,e){const i=yo(e,this.size,3);o.uniform3fv(this.addr,i)}function iA(o,e){const i=yo(e,this.size,4);o.uniform4fv(this.addr,i)}function aA(o,e){const i=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function sA(o,e){const i=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function rA(o,e){const i=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function oA(o,e){o.uniform1iv(this.addr,e)}function lA(o,e){o.uniform2iv(this.addr,e)}function cA(o,e){o.uniform3iv(this.addr,e)}function uA(o,e){o.uniform4iv(this.addr,e)}function fA(o,e){o.uniform1uiv(this.addr,e)}function dA(o,e){o.uniform2uiv(this.addr,e)}function hA(o,e){o.uniform3uiv(this.addr,e)}function pA(o,e){o.uniform4uiv(this.addr,e)}function mA(o,e,i){const r=this.cache,l=e.length,f=Gu(i,l);An(r,f)||(o.uniform1iv(this.addr,f),Rn(r,f));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Jv,f[d])}function gA(o,e,i){const r=this.cache,l=e.length,f=Gu(i,l);An(r,f)||(o.uniform1iv(this.addr,f),Rn(r,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||ty,f[d])}function xA(o,e,i){const r=this.cache,l=e.length,f=Gu(i,l);An(r,f)||(o.uniform1iv(this.addr,f),Rn(r,f));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||ey,f[d])}function _A(o,e,i){const r=this.cache,l=e.length,f=Gu(i,l);An(r,f)||(o.uniform1iv(this.addr,f),Rn(r,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||$v,f[d])}function vA(o){switch(o){case 5126:return tA;case 35664:return eA;case 35665:return nA;case 35666:return iA;case 35674:return aA;case 35675:return sA;case 35676:return rA;case 5124:case 35670:return oA;case 35667:case 35671:return lA;case 35668:case 35672:return cA;case 35669:case 35673:return uA;case 5125:return fA;case 36294:return dA;case 36295:return hA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return _A}}class yA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=$T(i.type)}}class SA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=vA(i.type)}}class bA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],r)}}}const Zh=/(\w+)(\])?(\[|\.)?/g;function lv(o,e){o.seq.push(e),o.map[e.id]=e}function EA(o,e,i){const r=o.name,l=r.length;for(Zh.lastIndex=0;;){const f=Zh.exec(r),d=Zh.lastIndex;let h=f[1];const g=f[2]==="]",p=f[3];if(g&&(h=h|0),p===void 0||p==="["&&d+2===l){lv(i,p===void 0?new yA(h,o,e):new SA(h,o,e));break}else{let m=i.map[h];m===void 0&&(m=new bA(h),lv(i,m)),i=m}}}class wu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),d=e.getUniformLocation(i,f.name);EA(f,d,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=r[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function cv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const MA=37297;let TA=0;function AA(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const uv=new ye;function RA(o){Ie._getMatrix(uv,Ie.workingColorSpace,o);const e=`mat3( ${uv.elements.map(i=>i.toFixed(4))} )`;switch(Ie.getTransfer(o)){case Uu:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function fv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+AA(o.getShaderSource(e),h)}else return f}function CA(o,e){const i=RA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function wA(o,e){let i;switch(e){case TE:i="Linear";break;case AE:i="Reinhard";break;case RE:i="Cineon";break;case CE:i="ACESFilmic";break;case DE:i="AgX";break;case UE:i="Neutral";break;case wE:i="Custom";break;default:pe("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const bu=new ft;function DA(){Ie.getLuminanceCoefficients(bu);const o=bu.x.toFixed(4),e=bu.y.toFixed(4),i=bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bl).join(`
`)}function NA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function LA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function bl(o){return o!==""}function dv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const OA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(o){return o.replace(OA,zA)}const PA=new Map;function zA(o,e){let i=be[e];if(i===void 0){const r=PA.get(e);if(r!==void 0)i=be[r],pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Fp(i)}const IA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pv(o){return o.replace(IA,BA)}function BA(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function mv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function FA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Mv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===aE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ua&&(e="SHADOWMAP_TYPE_VSM"),e}function HA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ho:case po:e="ENVMAP_TYPE_CUBE";break;case Bu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===po&&(e="ENVMAP_MODE_REFRACTION"),e}function VA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Tv:e="ENVMAP_BLENDING_MULTIPLY";break;case EE:e="ENVMAP_BLENDING_MIX";break;case ME:e="ENVMAP_BLENDING_ADD";break}return e}function XA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function kA(o,e,i,r){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=FA(i),p=HA(i),v=GA(i),m=VA(i),y=XA(i),b=UA(i),T=NA(f),w=l.createProgram();let S,_,z=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(bl).join(`
`),_.length>0&&(_+=`
`)):(S=[mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bl).join(`
`),_=[mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==bs?"#define TONE_MAPPING":"",i.toneMapping!==bs?be.tonemapping_pars_fragment:"",i.toneMapping!==bs?wA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,CA("linearToOutputTexel",i.outputColorSpace),DA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(bl).join(`
`)),d=Fp(d),d=dv(d,i),d=hv(d,i),h=Fp(h),h=dv(h,i),h=hv(h,i),d=pv(d),h=pv(h),i.isRawShaderMaterial!==!0&&(z=`#version 300 es
`,S=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",i.glslVersion===E_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===E_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const O=z+S+d,N=z+_+h,F=cv(l,l.VERTEX_SHADER,O),P=cv(l,l.FRAGMENT_SHADER,N);l.attachShader(w,F),l.attachShader(w,P),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function L(q){if(o.debug.checkShaderErrors){const X=l.getProgramInfoLog(w)||"",dt=l.getShaderInfoLog(F)||"",bt=l.getShaderInfoLog(P)||"",$=X.trim(),Z=dt.trim(),tt=bt.trim();let it=!0,_t=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(it=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,w,F,P);else{const vt=fv(l,F,"vertex"),wt=fv(l,P,"fragment");mn("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+$+`
`+vt+`
`+wt)}else $!==""?pe("WebGLProgram: Program Info Log:",$):(Z===""||tt==="")&&(_t=!1);_t&&(q.diagnostics={runnable:it,programLog:$,vertexShader:{log:Z,prefix:S},fragmentShader:{log:tt,prefix:_}})}l.deleteShader(F),l.deleteShader(P),j=new wu(l,w),C=LA(l,w)}let j;this.getUniforms=function(){return j===void 0&&L(this),j};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(w,MA)),D},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=F,this.fragmentShader=P,this}let qA=0;class YA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new WA(e),i.set(e,r)),r}}class WA{constructor(e){this.id=qA++,this.code=e,this.usedTimes=0}}function jA(o,e,i,r,l,f,d){const h=new Bv,g=new YA,p=new Set,v=[],m=l.logarithmicDepthBuffer,y=l.vertexTextures;let b=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(C){return p.add(C),C===0?"uv":`uv${C}`}function S(C,D,q,X,dt){const bt=X.fog,$=dt.geometry,Z=C.isMeshStandardMaterial?X.environment:null,tt=(C.isMeshStandardMaterial?i:e).get(C.envMap||Z),it=tt&&tt.mapping===Bu?tt.image.height:null,_t=T[C.type];C.precision!==null&&(b=l.getMaxPrecision(C.precision),b!==C.precision&&pe("WebGLProgram.getParameters:",C.precision,"not supported, using",b,"instead."));const vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wt=vt!==void 0?vt.length:0;let le=0;$.morphAttributes.position!==void 0&&(le=1),$.morphAttributes.normal!==void 0&&(le=2),$.morphAttributes.color!==void 0&&(le=3);let Ee,G,St,nt;if(_t){const Jt=ia[_t];Ee=Jt.vertexShader,G=Jt.fragmentShader}else Ee=C.vertexShader,G=C.fragmentShader,g.update(C),St=g.getVertexShaderID(C),nt=g.getFragmentShaderID(C);const ct=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),Nt=dt.isInstancedMesh===!0,Ot=dt.isBatchedMesh===!0,Dt=!!C.map,Yt=!!C.matcap,fe=!!tt,Be=!!C.aoMap,V=!!C.lightMap,ae=!!C.bumpMap,Qt=!!C.normalMap,Gt=!!C.displacementMap,Vt=!!C.emissiveMap,Fe=!!C.metalnessMap,Zt=!!C.roughnessMap,ce=C.anisotropy>0,I=C.clearcoat>0,M=C.dispersion>0,ot=C.iridescence>0,Tt=C.sheen>0,Rt=C.transmission>0,xt=ce&&!!C.anisotropyMap,Wt=I&&!!C.clearcoatMap,It=I&&!!C.clearcoatNormalMap,te=I&&!!C.clearcoatRoughnessMap,Kt=ot&&!!C.iridescenceMap,At=ot&&!!C.iridescenceThicknessMap,Lt=Tt&&!!C.sheenColorMap,ne=Tt&&!!C.sheenRoughnessMap,ie=!!C.specularMap,A=!!C.specularColorMap,k=!!C.specularIntensityMap,R=Rt&&!!C.transmissionMap,Y=Rt&&!!C.thicknessMap,st=!!C.gradientMap,yt=!!C.alphaMap,gt=C.alphaTest>0,ht=!!C.alphaHash,Ut=!!C.extensions;let kt=bs;C.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(kt=o.toneMapping);const re={shaderID:_t,shaderType:C.type,shaderName:C.name,vertexShader:Ee,fragmentShader:G,defines:C.defines,customVertexShaderID:St,customFragmentShaderID:nt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:b,batching:Ot,batchingColor:Ot&&dt._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&dt.instanceColor!==null,instancingMorph:Nt&&dt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:mo,alphaToCoverage:!!C.alphaToCoverage,map:Dt,matcap:Yt,envMap:fe,envMapMode:fe&&tt.mapping,envMapCubeUVHeight:it,aoMap:Be,lightMap:V,bumpMap:ae,normalMap:Qt,displacementMap:y&&Gt,emissiveMap:Vt,normalMapObjectSpace:Qt&&C.normalMapType===PE,normalMapTangentSpace:Qt&&C.normalMapType===Ov,metalnessMap:Fe,roughnessMap:Zt,anisotropy:ce,anisotropyMap:xt,clearcoat:I,clearcoatMap:Wt,clearcoatNormalMap:It,clearcoatRoughnessMap:te,dispersion:M,iridescence:ot,iridescenceMap:Kt,iridescenceThicknessMap:At,sheen:Tt,sheenColorMap:Lt,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:A,specularIntensityMap:k,transmission:Rt,transmissionMap:R,thicknessMap:Y,gradientMap:st,opaque:C.transparent===!1&&C.blending===co&&C.alphaToCoverage===!1,alphaMap:yt,alphaTest:gt,alphaHash:ht,combine:C.combine,mapUv:Dt&&w(C.map.channel),aoMapUv:Be&&w(C.aoMap.channel),lightMapUv:V&&w(C.lightMap.channel),bumpMapUv:ae&&w(C.bumpMap.channel),normalMapUv:Qt&&w(C.normalMap.channel),displacementMapUv:Gt&&w(C.displacementMap.channel),emissiveMapUv:Vt&&w(C.emissiveMap.channel),metalnessMapUv:Fe&&w(C.metalnessMap.channel),roughnessMapUv:Zt&&w(C.roughnessMap.channel),anisotropyMapUv:xt&&w(C.anisotropyMap.channel),clearcoatMapUv:Wt&&w(C.clearcoatMap.channel),clearcoatNormalMapUv:It&&w(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&w(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&w(C.iridescenceMap.channel),iridescenceThicknessMapUv:At&&w(C.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&w(C.sheenColorMap.channel),sheenRoughnessMapUv:ne&&w(C.sheenRoughnessMap.channel),specularMapUv:ie&&w(C.specularMap.channel),specularColorMapUv:A&&w(C.specularColorMap.channel),specularIntensityMapUv:k&&w(C.specularIntensityMap.channel),transmissionMapUv:R&&w(C.transmissionMap.channel),thicknessMapUv:Y&&w(C.thicknessMap.channel),alphaMapUv:yt&&w(C.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Qt||ce),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:dt.isPoints===!0&&!!$.attributes.uv&&(Dt||yt),fog:!!bt,useFog:C.fog===!0,fogExp2:!!bt&&bt.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ct,skinning:dt.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:le,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&q.length>0,shadowMapType:o.shadowMap.type,toneMapping:kt,decodeVideoTexture:Dt&&C.map.isVideoTexture===!0&&Ie.getTransfer(C.map.colorSpace)===je,decodeVideoTextureEmissive:Vt&&C.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(C.emissiveMap.colorSpace)===je,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Na,flipSided:C.side===ri,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Ut&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&C.extensions.multiDraw===!0||Ot)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return re.vertexUv1s=p.has(1),re.vertexUv2s=p.has(2),re.vertexUv3s=p.has(3),p.clear(),re}function _(C){const D=[];if(C.shaderID?D.push(C.shaderID):(D.push(C.customVertexShaderID),D.push(C.customFragmentShaderID)),C.defines!==void 0)for(const q in C.defines)D.push(q),D.push(C.defines[q]);return C.isRawShaderMaterial===!1&&(z(D,C),O(D,C),D.push(o.outputColorSpace)),D.push(C.customProgramCacheKey),D.join()}function z(C,D){C.push(D.precision),C.push(D.outputColorSpace),C.push(D.envMapMode),C.push(D.envMapCubeUVHeight),C.push(D.mapUv),C.push(D.alphaMapUv),C.push(D.lightMapUv),C.push(D.aoMapUv),C.push(D.bumpMapUv),C.push(D.normalMapUv),C.push(D.displacementMapUv),C.push(D.emissiveMapUv),C.push(D.metalnessMapUv),C.push(D.roughnessMapUv),C.push(D.anisotropyMapUv),C.push(D.clearcoatMapUv),C.push(D.clearcoatNormalMapUv),C.push(D.clearcoatRoughnessMapUv),C.push(D.iridescenceMapUv),C.push(D.iridescenceThicknessMapUv),C.push(D.sheenColorMapUv),C.push(D.sheenRoughnessMapUv),C.push(D.specularMapUv),C.push(D.specularColorMapUv),C.push(D.specularIntensityMapUv),C.push(D.transmissionMapUv),C.push(D.thicknessMapUv),C.push(D.combine),C.push(D.fogExp2),C.push(D.sizeAttenuation),C.push(D.morphTargetsCount),C.push(D.morphAttributeCount),C.push(D.numDirLights),C.push(D.numPointLights),C.push(D.numSpotLights),C.push(D.numSpotLightMaps),C.push(D.numHemiLights),C.push(D.numRectAreaLights),C.push(D.numDirLightShadows),C.push(D.numPointLightShadows),C.push(D.numSpotLightShadows),C.push(D.numSpotLightShadowsWithMaps),C.push(D.numLightProbes),C.push(D.shadowMapType),C.push(D.toneMapping),C.push(D.numClippingPlanes),C.push(D.numClipIntersection),C.push(D.depthPacking)}function O(C,D){h.disableAll(),D.supportsVertexTextures&&h.enable(0),D.instancing&&h.enable(1),D.instancingColor&&h.enable(2),D.instancingMorph&&h.enable(3),D.matcap&&h.enable(4),D.envMap&&h.enable(5),D.normalMapObjectSpace&&h.enable(6),D.normalMapTangentSpace&&h.enable(7),D.clearcoat&&h.enable(8),D.iridescence&&h.enable(9),D.alphaTest&&h.enable(10),D.vertexColors&&h.enable(11),D.vertexAlphas&&h.enable(12),D.vertexUv1s&&h.enable(13),D.vertexUv2s&&h.enable(14),D.vertexUv3s&&h.enable(15),D.vertexTangents&&h.enable(16),D.anisotropy&&h.enable(17),D.alphaHash&&h.enable(18),D.batching&&h.enable(19),D.dispersion&&h.enable(20),D.batchingColor&&h.enable(21),D.gradientMap&&h.enable(22),C.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),C.push(h.mask)}function N(C){const D=T[C.type];let q;if(D){const X=ia[D];q=fM.clone(X.uniforms)}else q=C.uniforms;return q}function F(C,D){let q;for(let X=0,dt=v.length;X<dt;X++){const bt=v[X];if(bt.cacheKey===D){q=bt,++q.usedTimes;break}}return q===void 0&&(q=new kA(o,D,C,f),v.push(q)),q}function P(C){if(--C.usedTimes===0){const D=v.indexOf(C);v[D]=v[v.length-1],v.pop(),C.destroy()}}function L(C){g.remove(C)}function j(){g.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:N,acquireProgram:F,releaseProgram:P,releaseShaderCache:L,programs:v,dispose:j}}function ZA(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function l(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function KA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function gv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xv(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function d(m,y,b,T,w,S){let _=o[e];return _===void 0?(_={id:m.id,object:m,geometry:y,material:b,groupOrder:T,renderOrder:m.renderOrder,z:w,group:S},o[e]=_):(_.id=m.id,_.object=m,_.geometry=y,_.material=b,_.groupOrder=T,_.renderOrder=m.renderOrder,_.z=w,_.group=S),e++,_}function h(m,y,b,T,w,S){const _=d(m,y,b,T,w,S);b.transmission>0?r.push(_):b.transparent===!0?l.push(_):i.push(_)}function g(m,y,b,T,w,S){const _=d(m,y,b,T,w,S);b.transmission>0?r.unshift(_):b.transparent===!0?l.unshift(_):i.unshift(_)}function p(m,y){i.length>1&&i.sort(m||KA),r.length>1&&r.sort(y||gv),l.length>1&&l.sort(y||gv)}function v(){for(let m=e,y=o.length;m<y;m++){const b=o[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:h,unshift:g,finish:v,sort:p}}function QA(){let o=new WeakMap;function e(r,l){const f=o.get(r);let d;return f===void 0?(d=new xv,o.set(r,[d])):l>=f.length?(d=new xv,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function JA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ft,color:new Ne};break;case"SpotLight":i={position:new ft,direction:new ft,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ft,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ft,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":i={color:new Ne,position:new ft,halfWidth:new ft,halfHeight:new ft};break}return o[e.id]=i,i}}}function $A(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let t2=0;function e2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function n2(o){const e=new JA,i=$A(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new ft);const l=new ft,f=new dn,d=new dn;function h(p){let v=0,m=0,y=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let b=0,T=0,w=0,S=0,_=0,z=0,O=0,N=0,F=0,P=0,L=0;p.sort(e2);for(let C=0,D=p.length;C<D;C++){const q=p[C],X=q.color,dt=q.intensity,bt=q.distance,$=q.shadow&&q.shadow.map?q.shadow.map.texture:null;if(q.isAmbientLight)v+=X.r*dt,m+=X.g*dt,y+=X.b*dt;else if(q.isLightProbe){for(let Z=0;Z<9;Z++)r.probe[Z].addScaledVector(q.sh.coefficients[Z],dt);L++}else if(q.isDirectionalLight){const Z=e.get(q);if(Z.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){const tt=q.shadow,it=i.get(q);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,r.directionalShadow[b]=it,r.directionalShadowMap[b]=$,r.directionalShadowMatrix[b]=q.shadow.matrix,z++}r.directional[b]=Z,b++}else if(q.isSpotLight){const Z=e.get(q);Z.position.setFromMatrixPosition(q.matrixWorld),Z.color.copy(X).multiplyScalar(dt),Z.distance=bt,Z.coneCos=Math.cos(q.angle),Z.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),Z.decay=q.decay,r.spot[w]=Z;const tt=q.shadow;if(q.map&&(r.spotLightMap[F]=q.map,F++,tt.updateMatrices(q),q.castShadow&&P++),r.spotLightMatrix[w]=tt.matrix,q.castShadow){const it=i.get(q);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,r.spotShadow[w]=it,r.spotShadowMap[w]=$,N++}w++}else if(q.isRectAreaLight){const Z=e.get(q);Z.color.copy(X).multiplyScalar(dt),Z.halfWidth.set(q.width*.5,0,0),Z.halfHeight.set(0,q.height*.5,0),r.rectArea[S]=Z,S++}else if(q.isPointLight){const Z=e.get(q);if(Z.color.copy(q.color).multiplyScalar(q.intensity),Z.distance=q.distance,Z.decay=q.decay,q.castShadow){const tt=q.shadow,it=i.get(q);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,it.shadowCameraNear=tt.camera.near,it.shadowCameraFar=tt.camera.far,r.pointShadow[T]=it,r.pointShadowMap[T]=$,r.pointShadowMatrix[T]=q.shadow.matrix,O++}r.point[T]=Z,T++}else if(q.isHemisphereLight){const Z=e.get(q);Z.skyColor.copy(q.color).multiplyScalar(dt),Z.groundColor.copy(q.groundColor).multiplyScalar(dt),r.hemi[_]=Z,_++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ht.LTC_FLOAT_1,r.rectAreaLTC2=Ht.LTC_FLOAT_2):(r.rectAreaLTC1=Ht.LTC_HALF_1,r.rectAreaLTC2=Ht.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=y;const j=r.hash;(j.directionalLength!==b||j.pointLength!==T||j.spotLength!==w||j.rectAreaLength!==S||j.hemiLength!==_||j.numDirectionalShadows!==z||j.numPointShadows!==O||j.numSpotShadows!==N||j.numSpotMaps!==F||j.numLightProbes!==L)&&(r.directional.length=b,r.spot.length=w,r.rectArea.length=S,r.point.length=T,r.hemi.length=_,r.directionalShadow.length=z,r.directionalShadowMap.length=z,r.pointShadow.length=O,r.pointShadowMap.length=O,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=z,r.pointShadowMatrix.length=O,r.spotLightMatrix.length=N+F-P,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=L,j.directionalLength=b,j.pointLength=T,j.spotLength=w,j.rectAreaLength=S,j.hemiLength=_,j.numDirectionalShadows=z,j.numPointShadows=O,j.numSpotShadows=N,j.numSpotMaps=F,j.numLightProbes=L,r.version=t2++)}function g(p,v){let m=0,y=0,b=0,T=0,w=0;const S=v.matrixWorldInverse;for(let _=0,z=p.length;_<z;_++){const O=p[_];if(O.isDirectionalLight){const N=r.directional[m];N.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),m++}else if(O.isSpotLight){const N=r.spot[b];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),b++}else if(O.isRectAreaLight){const N=r.rectArea[T];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(S),d.identity(),f.copy(O.matrixWorld),f.premultiply(S),d.extractRotation(f),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),T++}else if(O.isPointLight){const N=r.point[y];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(S),y++}else if(O.isHemisphereLight){const N=r.hemi[w];N.direction.setFromMatrixPosition(O.matrixWorld),N.direction.transformDirection(S),w++}}}return{setup:h,setupView:g,state:r}}function _v(o){const e=new n2(o),i=[],r=[];function l(v){p.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function d(v){r.push(v)}function h(){e.setup(i)}function g(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function i2(o){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new _v(o),e.set(l,[h])):f>=d.length?(h=new _v(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const a2=`void main() {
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
}`;function r2(o,e,i){let r=new $p;const l=new ge,f=new ge,d=new fn,h=new TM({depthPacking:OE}),g=new AM,p={},v=i.maxTextureSize,m={[Es]:ri,[ri]:Es,[Na]:Na},y=new Ba({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:a2,fragmentShader:s2}),b=y.clone();b.defines.HORIZONTAL_PASS=1;const T=new _i;T.setAttribute("position",new sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Ia(T,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mv;let _=this.type;this.render=function(P,L,j){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;const C=o.getRenderTarget(),D=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),X=o.state;X.setBlending(Pa),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const dt=_!==Ua&&this.type===Ua,bt=_===Ua&&this.type!==Ua;for(let $=0,Z=P.length;$<Z;$++){const tt=P[$],it=tt.shadow;if(it===void 0){pe("WebGLShadowMap:",tt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;l.copy(it.mapSize);const _t=it.getFrameExtents();if(l.multiply(_t),f.copy(it.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/_t.x),l.x=f.x*_t.x,it.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/_t.y),l.y=f.y*_t.y,it.mapSize.y=f.y)),it.map===null||dt===!0||bt===!0){const wt=this.type!==Ua?{minFilter:xi,magFilter:xi}:{};it.map!==null&&it.map.dispose(),it.map=new sr(l.x,l.y,wt),it.map.texture.name=tt.name+".shadowMap",it.camera.updateProjectionMatrix()}o.setRenderTarget(it.map),o.clear();const vt=it.getViewportCount();for(let wt=0;wt<vt;wt++){const le=it.getViewport(wt);d.set(f.x*le.x,f.y*le.y,f.x*le.z,f.y*le.w),X.viewport(d),it.updateMatrices(tt,wt),r=it.getFrustum(),N(L,j,it.camera,tt,this.type)}it.isPointLightShadow!==!0&&this.type===Ua&&z(it,j),it.needsUpdate=!1}_=this.type,S.needsUpdate=!1,o.setRenderTarget(C,D,q)};function z(P,L){const j=e.update(w);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,b.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new sr(l.x,l.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(L,null,j,y,w,null),b.uniforms.shadow_pass.value=P.mapPass.texture,b.uniforms.resolution.value=P.mapSize,b.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(L,null,j,b,w,null)}function O(P,L,j,C){let D=null;const q=j.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(q!==void 0)D=q;else if(D=j.isPointLight===!0?g:h,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const X=D.uuid,dt=L.uuid;let bt=p[X];bt===void 0&&(bt={},p[X]=bt);let $=bt[dt];$===void 0&&($=D.clone(),bt[dt]=$,L.addEventListener("dispose",F)),D=$}if(D.visible=L.visible,D.wireframe=L.wireframe,C===Ua?D.side=L.shadowSide!==null?L.shadowSide:L.side:D.side=L.shadowSide!==null?L.shadowSide:m[L.side],D.alphaMap=L.alphaMap,D.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,D.map=L.map,D.clipShadows=L.clipShadows,D.clippingPlanes=L.clippingPlanes,D.clipIntersection=L.clipIntersection,D.displacementMap=L.displacementMap,D.displacementScale=L.displacementScale,D.displacementBias=L.displacementBias,D.wireframeLinewidth=L.wireframeLinewidth,D.linewidth=L.linewidth,j.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const X=o.properties.get(D);X.light=j}return D}function N(P,L,j,C,D){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&D===Ua)&&(!P.frustumCulled||r.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld);const dt=e.update(P),bt=P.material;if(Array.isArray(bt)){const $=dt.groups;for(let Z=0,tt=$.length;Z<tt;Z++){const it=$[Z],_t=bt[it.materialIndex];if(_t&&_t.visible){const vt=O(P,_t,C,D);P.onBeforeShadow(o,P,L,j,dt,vt,it),o.renderBufferDirect(j,null,dt,vt,P,it),P.onAfterShadow(o,P,L,j,dt,vt,it)}}}else if(bt.visible){const $=O(P,bt,C,D);P.onBeforeShadow(o,P,L,j,dt,$,null),o.renderBufferDirect(j,null,dt,$,P,null),P.onAfterShadow(o,P,L,j,dt,$,null)}}const X=P.children;for(let dt=0,bt=X.length;dt<bt;dt++)N(X[dt],L,j,C,D)}function F(P){P.target.removeEventListener("dispose",F);for(const j in p){const C=p[j],D=P.target.uuid;D in C&&(C[D].dispose(),delete C[D])}}}const o2={[$h]:tp,[ep]:ap,[np]:sp,[fo]:ip,[tp]:$h,[ap]:ep,[sp]:np,[ip]:fo};function l2(o,e){function i(){let R=!1;const Y=new fn;let st=null;const yt=new fn(0,0,0,0);return{setMask:function(gt){st!==gt&&!R&&(o.colorMask(gt,gt,gt,gt),st=gt)},setLocked:function(gt){R=gt},setClear:function(gt,ht,Ut,kt,re){re===!0&&(gt*=kt,ht*=kt,Ut*=kt),Y.set(gt,ht,Ut,kt),yt.equals(Y)===!1&&(o.clearColor(gt,ht,Ut,kt),yt.copy(Y))},reset:function(){R=!1,st=null,yt.set(-1,0,0,0)}}}function r(){let R=!1,Y=!1,st=null,yt=null,gt=null;return{setReversed:function(ht){if(Y!==ht){const Ut=e.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Y=ht;const kt=gt;gt=null,this.setClear(kt)}},getReversed:function(){return Y},setTest:function(ht){ht?ct(o.DEPTH_TEST):Ct(o.DEPTH_TEST)},setMask:function(ht){st!==ht&&!R&&(o.depthMask(ht),st=ht)},setFunc:function(ht){if(Y&&(ht=o2[ht]),yt!==ht){switch(ht){case $h:o.depthFunc(o.NEVER);break;case tp:o.depthFunc(o.ALWAYS);break;case ep:o.depthFunc(o.LESS);break;case fo:o.depthFunc(o.LEQUAL);break;case np:o.depthFunc(o.EQUAL);break;case ip:o.depthFunc(o.GEQUAL);break;case ap:o.depthFunc(o.GREATER);break;case sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=ht}},setLocked:function(ht){R=ht},setClear:function(ht){gt!==ht&&(Y&&(ht=1-ht),o.clearDepth(ht),gt=ht)},reset:function(){R=!1,st=null,yt=null,gt=null,Y=!1}}}function l(){let R=!1,Y=null,st=null,yt=null,gt=null,ht=null,Ut=null,kt=null,re=null;return{setTest:function(Jt){R||(Jt?ct(o.STENCIL_TEST):Ct(o.STENCIL_TEST))},setMask:function(Jt){Y!==Jt&&!R&&(o.stencilMask(Jt),Y=Jt)},setFunc:function(Jt,ve,Ke){(st!==Jt||yt!==ve||gt!==Ke)&&(o.stencilFunc(Jt,ve,Ke),st=Jt,yt=ve,gt=Ke)},setOp:function(Jt,ve,Ke){(ht!==Jt||Ut!==ve||kt!==Ke)&&(o.stencilOp(Jt,ve,Ke),ht=Jt,Ut=ve,kt=Ke)},setLocked:function(Jt){R=Jt},setClear:function(Jt){re!==Jt&&(o.clearStencil(Jt),re=Jt)},reset:function(){R=!1,Y=null,st=null,yt=null,gt=null,ht=null,Ut=null,kt=null,re=null}}}const f=new i,d=new r,h=new l,g=new WeakMap,p=new WeakMap;let v={},m={},y=new WeakMap,b=[],T=null,w=!1,S=null,_=null,z=null,O=null,N=null,F=null,P=null,L=new Ne(0,0,0),j=0,C=!1,D=null,q=null,X=null,dt=null,bt=null;const $=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,tt=0;const it=o.getParameter(o.VERSION);it.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(it)[1]),Z=tt>=1):it.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),Z=tt>=2);let _t=null,vt={};const wt=o.getParameter(o.SCISSOR_BOX),le=o.getParameter(o.VIEWPORT),Ee=new fn().fromArray(wt),G=new fn().fromArray(le);function St(R,Y,st,yt){const gt=new Uint8Array(4),ht=o.createTexture();o.bindTexture(R,ht),o.texParameteri(R,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(R,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ut=0;Ut<st;Ut++)R===o.TEXTURE_3D||R===o.TEXTURE_2D_ARRAY?o.texImage3D(Y,0,o.RGBA,1,1,yt,0,o.RGBA,o.UNSIGNED_BYTE,gt):o.texImage2D(Y+Ut,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,gt);return ht}const nt={};nt[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),nt[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),nt[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ct(o.DEPTH_TEST),d.setFunc(fo),ae(!1),Qt(x_),ct(o.CULL_FACE),Be(Pa);function ct(R){v[R]!==!0&&(o.enable(R),v[R]=!0)}function Ct(R){v[R]!==!1&&(o.disable(R),v[R]=!1)}function Nt(R,Y){return m[R]!==Y?(o.bindFramebuffer(R,Y),m[R]=Y,R===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Y),R===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Y),!0):!1}function Ot(R,Y){let st=b,yt=!1;if(R){st=y.get(Y),st===void 0&&(st=[],y.set(Y,st));const gt=R.textures;if(st.length!==gt.length||st[0]!==o.COLOR_ATTACHMENT0){for(let ht=0,Ut=gt.length;ht<Ut;ht++)st[ht]=o.COLOR_ATTACHMENT0+ht;st.length=gt.length,yt=!0}}else st[0]!==o.BACK&&(st[0]=o.BACK,yt=!0);yt&&o.drawBuffers(st)}function Dt(R){return T!==R?(o.useProgram(R),T=R,!0):!1}const Yt={[tr]:o.FUNC_ADD,[rE]:o.FUNC_SUBTRACT,[oE]:o.FUNC_REVERSE_SUBTRACT};Yt[lE]=o.MIN,Yt[cE]=o.MAX;const fe={[uE]:o.ZERO,[fE]:o.ONE,[dE]:o.SRC_COLOR,[Qh]:o.SRC_ALPHA,[_E]:o.SRC_ALPHA_SATURATE,[gE]:o.DST_COLOR,[pE]:o.DST_ALPHA,[hE]:o.ONE_MINUS_SRC_COLOR,[Jh]:o.ONE_MINUS_SRC_ALPHA,[xE]:o.ONE_MINUS_DST_COLOR,[mE]:o.ONE_MINUS_DST_ALPHA,[vE]:o.CONSTANT_COLOR,[yE]:o.ONE_MINUS_CONSTANT_COLOR,[SE]:o.CONSTANT_ALPHA,[bE]:o.ONE_MINUS_CONSTANT_ALPHA};function Be(R,Y,st,yt,gt,ht,Ut,kt,re,Jt){if(R===Pa){w===!0&&(Ct(o.BLEND),w=!1);return}if(w===!1&&(ct(o.BLEND),w=!0),R!==sE){if(R!==S||Jt!==C){if((_!==tr||N!==tr)&&(o.blendEquation(o.FUNC_ADD),_=tr,N=tr),Jt)switch(R){case co:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case __:o.blendFunc(o.ONE,o.ONE);break;case v_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case y_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:mn("WebGLState: Invalid blending: ",R);break}else switch(R){case co:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case __:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case v_:mn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case y_:mn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mn("WebGLState: Invalid blending: ",R);break}z=null,O=null,F=null,P=null,L.set(0,0,0),j=0,S=R,C=Jt}return}gt=gt||Y,ht=ht||st,Ut=Ut||yt,(Y!==_||gt!==N)&&(o.blendEquationSeparate(Yt[Y],Yt[gt]),_=Y,N=gt),(st!==z||yt!==O||ht!==F||Ut!==P)&&(o.blendFuncSeparate(fe[st],fe[yt],fe[ht],fe[Ut]),z=st,O=yt,F=ht,P=Ut),(kt.equals(L)===!1||re!==j)&&(o.blendColor(kt.r,kt.g,kt.b,re),L.copy(kt),j=re),S=R,C=!1}function V(R,Y){R.side===Na?Ct(o.CULL_FACE):ct(o.CULL_FACE);let st=R.side===ri;Y&&(st=!st),ae(st),R.blending===co&&R.transparent===!1?Be(Pa):Be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),d.setFunc(R.depthFunc),d.setTest(R.depthTest),d.setMask(R.depthWrite),f.setMask(R.colorWrite);const yt=R.stencilWrite;h.setTest(yt),yt&&(h.setMask(R.stencilWriteMask),h.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),h.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Vt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Ct(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(R){D!==R&&(R?o.frontFace(o.CW):o.frontFace(o.CCW),D=R)}function Qt(R){R!==nE?(ct(o.CULL_FACE),R!==q&&(R===x_?o.cullFace(o.BACK):R===iE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ct(o.CULL_FACE),q=R}function Gt(R){R!==X&&(Z&&o.lineWidth(R),X=R)}function Vt(R,Y,st){R?(ct(o.POLYGON_OFFSET_FILL),(dt!==Y||bt!==st)&&(o.polygonOffset(Y,st),dt=Y,bt=st)):Ct(o.POLYGON_OFFSET_FILL)}function Fe(R){R?ct(o.SCISSOR_TEST):Ct(o.SCISSOR_TEST)}function Zt(R){R===void 0&&(R=o.TEXTURE0+$-1),_t!==R&&(o.activeTexture(R),_t=R)}function ce(R,Y,st){st===void 0&&(_t===null?st=o.TEXTURE0+$-1:st=_t);let yt=vt[st];yt===void 0&&(yt={type:void 0,texture:void 0},vt[st]=yt),(yt.type!==R||yt.texture!==Y)&&(_t!==st&&(o.activeTexture(st),_t=st),o.bindTexture(R,Y||nt[R]),yt.type=R,yt.texture=Y)}function I(){const R=vt[_t];R!==void 0&&R.type!==void 0&&(o.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function M(){try{o.compressedTexImage2D(...arguments)}catch(R){R("WebGLState:",R)}}function ot(){try{o.compressedTexImage3D(...arguments)}catch(R){R("WebGLState:",R)}}function Tt(){try{o.texSubImage2D(...arguments)}catch(R){R("WebGLState:",R)}}function Rt(){try{o.texSubImage3D(...arguments)}catch(R){R("WebGLState:",R)}}function xt(){try{o.compressedTexSubImage2D(...arguments)}catch(R){R("WebGLState:",R)}}function Wt(){try{o.compressedTexSubImage3D(...arguments)}catch(R){R("WebGLState:",R)}}function It(){try{o.texStorage2D(...arguments)}catch(R){R("WebGLState:",R)}}function te(){try{o.texStorage3D(...arguments)}catch(R){R("WebGLState:",R)}}function Kt(){try{o.texImage2D(...arguments)}catch(R){R("WebGLState:",R)}}function At(){try{o.texImage3D(...arguments)}catch(R){R("WebGLState:",R)}}function Lt(R){Ee.equals(R)===!1&&(o.scissor(R.x,R.y,R.z,R.w),Ee.copy(R))}function ne(R){G.equals(R)===!1&&(o.viewport(R.x,R.y,R.z,R.w),G.copy(R))}function ie(R,Y){let st=p.get(Y);st===void 0&&(st=new WeakMap,p.set(Y,st));let yt=st.get(R);yt===void 0&&(yt=o.getUniformBlockIndex(Y,R.name),st.set(R,yt))}function A(R,Y){const yt=p.get(Y).get(R);g.get(Y)!==yt&&(o.uniformBlockBinding(Y,yt,R.__bindingPointIndex),g.set(Y,yt))}function k(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,vt={},m={},y=new WeakMap,b=[],T=null,w=!1,S=null,_=null,z=null,O=null,N=null,F=null,P=null,L=new Ne(0,0,0),j=0,C=!1,D=null,q=null,X=null,dt=null,bt=null,Ee.set(0,0,o.canvas.width,o.canvas.height),G.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:ct,disable:Ct,bindFramebuffer:Nt,drawBuffers:Ot,useProgram:Dt,setBlending:Be,setMaterial:V,setFlipSided:ae,setCullFace:Qt,setLineWidth:Gt,setPolygonOffset:Vt,setScissorTest:Fe,activeTexture:Zt,bindTexture:ce,unbindTexture:I,compressedTexImage2D:M,compressedTexImage3D:ot,texImage2D:Kt,texImage3D:At,updateUBOMapping:ie,uniformBlockBinding:A,texStorage2D:It,texStorage3D:te,texSubImage2D:Tt,texSubImage3D:Rt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Wt,scissor:Lt,viewport:ne,reset:k}}function c2(o,e,i,r,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ge,v=new WeakMap;let m;const y=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(I,M){return b?new OffscreenCanvas(I,M):Lu("canvas")}function w(I,M,ot){let Tt=1;const Rt=ce(I);if((Rt.width>ot||Rt.height>ot)&&(Tt=ot/Math.max(Rt.width,Rt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const xt=Math.floor(Tt*Rt.width),Wt=Math.floor(Tt*Rt.height);m===void 0&&(m=T(xt,Wt));const It=M?T(xt,Wt):m;return It.width=xt,It.height=Wt,It.getContext("2d").drawImage(I,0,0,xt,Wt),pe("WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+xt+"x"+Wt+")."),It}else return"data"in I&&pe("WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),I;return I}function S(I){return I.generateMipmaps}function _(I){o.generateMipmap(I)}function z(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(I,M,ot,Tt,Rt=!1){if(I!==null){if(o[I]!==void 0)return o[I];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xt=M;if(M===o.RED&&(ot===o.FLOAT&&(xt=o.R32F),ot===o.HALF_FLOAT&&(xt=o.R16F),ot===o.UNSIGNED_BYTE&&(xt=o.R8)),M===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(xt=o.R8UI),ot===o.UNSIGNED_SHORT&&(xt=o.R16UI),ot===o.UNSIGNED_INT&&(xt=o.R32UI),ot===o.BYTE&&(xt=o.R8I),ot===o.SHORT&&(xt=o.R16I),ot===o.INT&&(xt=o.R32I)),M===o.RG&&(ot===o.FLOAT&&(xt=o.RG32F),ot===o.HALF_FLOAT&&(xt=o.RG16F),ot===o.UNSIGNED_BYTE&&(xt=o.RG8)),M===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(xt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(xt=o.RG16UI),ot===o.UNSIGNED_INT&&(xt=o.RG32UI),ot===o.BYTE&&(xt=o.RG8I),ot===o.SHORT&&(xt=o.RG16I),ot===o.INT&&(xt=o.RG32I)),M===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(xt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(xt=o.RGB16UI),ot===o.UNSIGNED_INT&&(xt=o.RGB32UI),ot===o.BYTE&&(xt=o.RGB8I),ot===o.SHORT&&(xt=o.RGB16I),ot===o.INT&&(xt=o.RGB32I)),M===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(xt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(xt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(xt=o.RGBA32UI),ot===o.BYTE&&(xt=o.RGBA8I),ot===o.SHORT&&(xt=o.RGBA16I),ot===o.INT&&(xt=o.RGBA32I)),M===o.RGB&&(ot===o.UNSIGNED_INT_5_9_9_9_REV&&(xt=o.RGB9_E5),ot===o.UNSIGNED_INT_10F_11F_11F_REV&&(xt=o.R11F_G11F_B10F)),M===o.RGBA){const Wt=Rt?Uu:Ie.getTransfer(Tt);ot===o.FLOAT&&(xt=o.RGBA32F),ot===o.HALF_FLOAT&&(xt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(xt=Wt===je?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(xt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(xt=o.RGB5_A1)}return(xt===o.R16F||xt===o.R32F||xt===o.RG16F||xt===o.RG32F||xt===o.RGBA16F||xt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),xt}function N(I,M){let ot;return I?M===null||M===ir||M===Ml?ot=o.DEPTH24_STENCIL8:M===Oa?ot=o.DEPTH32F_STENCIL8:M===El&&(ot=o.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ir||M===Ml?ot=o.DEPTH_COMPONENT24:M===Oa?ot=o.DEPTH_COMPONENT32F:M===El&&(ot=o.DEPTH_COMPONENT16),ot}function F(I,M){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==xi&&I.minFilter!==Li?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function P(I){const M=I.target;M.removeEventListener("dispose",P),j(M),M.isVideoTexture&&v.delete(M)}function L(I){const M=I.target;M.removeEventListener("dispose",L),D(M)}function j(I){const M=r.get(I);if(M.__webglInit===void 0)return;const ot=I.source,Tt=y.get(ot);if(Tt){const Rt=Tt[M.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&C(I),Object.keys(Tt).length===0&&y.delete(ot)}r.remove(I)}function C(I){const M=r.get(I);o.deleteTexture(M.__webglTexture);const ot=I.source,Tt=y.get(ot);delete Tt[M.__cacheKey],d.memory.textures--}function D(I){const M=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(M.__webglFramebuffer[Tt]))for(let Rt=0;Rt<M.__webglFramebuffer[Tt].length;Rt++)o.deleteFramebuffer(M.__webglFramebuffer[Tt][Rt]);else o.deleteFramebuffer(M.__webglFramebuffer[Tt]);M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer[Tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let Tt=0;Tt<M.__webglFramebuffer.length;Tt++)o.deleteFramebuffer(M.__webglFramebuffer[Tt]);else o.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&o.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Tt=0;Tt<M.__webglColorRenderbuffer.length;Tt++)M.__webglColorRenderbuffer[Tt]&&o.deleteRenderbuffer(M.__webglColorRenderbuffer[Tt]);M.__webglDepthRenderbuffer&&o.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ot=I.textures;for(let Tt=0,Rt=ot.length;Tt<Rt;Tt++){const xt=r.get(ot[Tt]);xt.__webglTexture&&(o.deleteTexture(xt.__webglTexture),d.memory.textures--),r.remove(ot[Tt])}r.remove(I)}let q=0;function X(){q=0}function dt(){const I=q;return I>=l.maxTextures&&pe("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+l.maxTextures),q+=1,I}function bt(I){const M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function $(I,M){const ot=r.get(I);if(I.isVideoTexture&&Fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ot.__version!==I.version){const Tt=I.image;if(Tt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(ot,I,M);return}}else I.isExternalTexture&&(ot.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+M)}function Z(I,M){const ot=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){nt(ot,I,M);return}else I.isExternalTexture&&(ot.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+M)}function tt(I,M){const ot=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){nt(ot,I,M);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+M)}function it(I,M){const ot=r.get(I);if(I.version>0&&ot.__version!==I.version){ct(ot,I,M);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+M)}const _t={[lp]:o.REPEAT,[La]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},vt={[xi]:o.NEAREST,[NE]:o.NEAREST_MIPMAP_NEAREST,[eu]:o.NEAREST_MIPMAP_LINEAR,[Li]:o.LINEAR,[vh]:o.LINEAR_MIPMAP_NEAREST,[nr]:o.LINEAR_MIPMAP_LINEAR},wt={[zE]:o.NEVER,[VE]:o.ALWAYS,[IE]:o.LESS,[Pv]:o.LEQUAL,[BE]:o.EQUAL,[GE]:o.GEQUAL,[FE]:o.GREATER,[HE]:o.NOTEQUAL};function le(I,M){if(M.type===Oa&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Li||M.magFilter===vh||M.magFilter===eu||M.magFilter===nr||M.minFilter===Li||M.minFilter===vh||M.minFilter===eu||M.minFilter===nr)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,_t[M.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,_t[M.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,_t[M.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,vt[M.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,vt[M.minFilter]),M.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,wt[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xi||M.minFilter!==eu&&M.minFilter!==nr||M.type===Oa&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,l.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function Ee(I,M){let ot=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",P));const Tt=M.source;let Rt=y.get(Tt);Rt===void 0&&(Rt={},y.set(Tt,Rt));const xt=bt(M);if(xt!==I.__cacheKey){Rt[xt]===void 0&&(Rt[xt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ot=!0),Rt[xt].usedTimes++;const Wt=Rt[I.__cacheKey];Wt!==void 0&&(Rt[I.__cacheKey].usedTimes--,Wt.usedTimes===0&&C(M)),I.__cacheKey=xt,I.__webglTexture=Rt[xt].texture}return ot}function G(I,M,ot){return Math.floor(Math.floor(I/ot)/M)}function St(I,M,ot,Tt){const xt=I.updateRanges;if(xt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,M.width,M.height,ot,Tt,M.data);else{xt.sort((At,Lt)=>At.start-Lt.start);let Wt=0;for(let At=1;At<xt.length;At++){const Lt=xt[Wt],ne=xt[At],ie=Lt.start+Lt.count,A=G(ne.start,M.width,4),k=G(Lt.start,M.width,4);ne.start<=ie+1&&A===k&&G(ne.start+ne.count-1,M.width,4)===A?Lt.count=Math.max(Lt.count,ne.start+ne.count-Lt.start):(++Wt,xt[Wt]=ne)}xt.length=Wt+1;const It=o.getParameter(o.UNPACK_ROW_LENGTH),te=o.getParameter(o.UNPACK_SKIP_PIXELS),Kt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,M.width);for(let At=0,Lt=xt.length;At<Lt;At++){const ne=xt[At],ie=Math.floor(ne.start/4),A=Math.ceil(ne.count/4),k=ie%M.width,R=Math.floor(ie/M.width),Y=A,st=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,k),o.pixelStorei(o.UNPACK_SKIP_ROWS,R),i.texSubImage2D(o.TEXTURE_2D,0,k,R,Y,st,ot,Tt,M.data)}I.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,It),o.pixelStorei(o.UNPACK_SKIP_PIXELS,te),o.pixelStorei(o.UNPACK_SKIP_ROWS,Kt)}}function nt(I,M,ot){let Tt=o.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Tt=o.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Tt=o.TEXTURE_3D);const Rt=Ee(I,M),xt=M.source;i.bindTexture(Tt,I.__webglTexture,o.TEXTURE0+ot);const Wt=r.get(xt);if(xt.version!==Wt.__version||Rt===!0){i.activeTexture(o.TEXTURE0+ot);const It=Ie.getPrimaries(Ie.workingColorSpace),te=M.colorSpace===ys?null:Ie.getPrimaries(M.colorSpace),Kt=M.colorSpace===ys||It===te?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let At=w(M.image,!1,l.maxTextureSize);At=Zt(M,At);const Lt=f.convert(M.format,M.colorSpace),ne=f.convert(M.type);let ie=O(M.internalFormat,Lt,ne,M.colorSpace,M.isVideoTexture);le(Tt,M);let A;const k=M.mipmaps,R=M.isVideoTexture!==!0,Y=Wt.__version===void 0||Rt===!0,st=xt.dataReady,yt=F(M,At);if(M.isDepthTexture)ie=N(M.format===Al,M.type),Y&&(R?i.texStorage2D(o.TEXTURE_2D,1,ie,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,ie,At.width,At.height,0,Lt,ne,null));else if(M.isDataTexture)if(k.length>0){R&&Y&&i.texStorage2D(o.TEXTURE_2D,yt,ie,k[0].width,k[0].height);for(let gt=0,ht=k.length;gt<ht;gt++)A=k[gt],R?st&&i.texSubImage2D(o.TEXTURE_2D,gt,0,0,A.width,A.height,Lt,ne,A.data):i.texImage2D(o.TEXTURE_2D,gt,ie,A.width,A.height,0,Lt,ne,A.data);M.generateMipmaps=!1}else R?(Y&&i.texStorage2D(o.TEXTURE_2D,yt,ie,At.width,At.height),st&&St(M,At,Lt,ne)):i.texImage2D(o.TEXTURE_2D,0,ie,At.width,At.height,0,Lt,ne,At.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){R&&Y&&i.texStorage3D(o.TEXTURE_2D_ARRAY,yt,ie,k[0].width,k[0].height,At.depth);for(let gt=0,ht=k.length;gt<ht;gt++)if(A=k[gt],M.format!==ki)if(Lt!==null)if(R){if(st)if(M.layerUpdates.size>0){const Ut=Z_(A.width,A.height,M.format,M.type);for(const kt of M.layerUpdates){const re=A.data.subarray(kt*Ut/A.data.BYTES_PER_ELEMENT,(kt+1)*Ut/A.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,gt,0,0,kt,A.width,A.height,1,Lt,re)}M.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,gt,0,0,0,A.width,A.height,At.depth,Lt,A.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,gt,ie,A.width,A.height,At.depth,0,A.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?st&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,gt,0,0,0,A.width,A.height,At.depth,Lt,ne,A.data):i.texImage3D(o.TEXTURE_2D_ARRAY,gt,ie,A.width,A.height,At.depth,0,Lt,ne,A.data)}else{R&&Y&&i.texStorage2D(o.TEXTURE_2D,yt,ie,k[0].width,k[0].height);for(let gt=0,ht=k.length;gt<ht;gt++)A=k[gt],M.format!==ki?Lt!==null?R?st&&i.compressedTexSubImage2D(o.TEXTURE_2D,gt,0,0,A.width,A.height,Lt,A.data):i.compressedTexImage2D(o.TEXTURE_2D,gt,ie,A.width,A.height,0,A.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?st&&i.texSubImage2D(o.TEXTURE_2D,gt,0,0,A.width,A.height,Lt,ne,A.data):i.texImage2D(o.TEXTURE_2D,gt,ie,A.width,A.height,0,Lt,ne,A.data)}else if(M.isDataArrayTexture)if(R){if(Y&&i.texStorage3D(o.TEXTURE_2D_ARRAY,yt,ie,At.width,At.height,At.depth),st)if(M.layerUpdates.size>0){const gt=Z_(At.width,At.height,M.format,M.type);for(const ht of M.layerUpdates){const Ut=At.data.subarray(ht*gt/At.data.BYTES_PER_ELEMENT,(ht+1)*gt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ht,At.width,At.height,1,Lt,ne,Ut)}M.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Lt,ne,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,At.width,At.height,At.depth,0,Lt,ne,At.data);else if(M.isData3DTexture)R?(Y&&i.texStorage3D(o.TEXTURE_3D,yt,ie,At.width,At.height,At.depth),st&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Lt,ne,At.data)):i.texImage3D(o.TEXTURE_3D,0,ie,At.width,At.height,At.depth,0,Lt,ne,At.data);else if(M.isFramebufferTexture){if(Y)if(R)i.texStorage2D(o.TEXTURE_2D,yt,ie,At.width,At.height);else{let gt=At.width,ht=At.height;for(let Ut=0;Ut<yt;Ut++)i.texImage2D(o.TEXTURE_2D,Ut,ie,gt,ht,0,Lt,ne,null),gt>>=1,ht>>=1}}else if(k.length>0){if(R&&Y){const gt=ce(k[0]);i.texStorage2D(o.TEXTURE_2D,yt,ie,gt.width,gt.height)}for(let gt=0,ht=k.length;gt<ht;gt++)A=k[gt],R?st&&i.texSubImage2D(o.TEXTURE_2D,gt,0,0,Lt,ne,A):i.texImage2D(o.TEXTURE_2D,gt,ie,Lt,ne,A);M.generateMipmaps=!1}else if(R){if(Y){const gt=ce(At);i.texStorage2D(o.TEXTURE_2D,yt,ie,gt.width,gt.height)}st&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Lt,ne,At)}else i.texImage2D(o.TEXTURE_2D,0,ie,Lt,ne,At);S(M)&&_(Tt),Wt.__version=xt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ct(I,M,ot){if(M.image.length!==6)return;const Tt=Ee(I,M),Rt=M.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+ot);const xt=r.get(Rt);if(Rt.version!==xt.__version||Tt===!0){i.activeTexture(o.TEXTURE0+ot);const Wt=Ie.getPrimaries(Ie.workingColorSpace),It=M.colorSpace===ys?null:Ie.getPrimaries(M.colorSpace),te=M.colorSpace===ys||Wt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const Kt=M.isCompressedTexture||M.image[0].isCompressedTexture,At=M.image[0]&&M.image[0].isDataTexture,Lt=[];for(let ht=0;ht<6;ht++)!Kt&&!At?Lt[ht]=w(M.image[ht],!0,l.maxCubemapSize):Lt[ht]=At?M.image[ht].image:M.image[ht],Lt[ht]=Zt(M,Lt[ht]);const ne=Lt[0],ie=f.convert(M.format,M.colorSpace),A=f.convert(M.type),k=O(M.internalFormat,ie,A,M.colorSpace),R=M.isVideoTexture!==!0,Y=xt.__version===void 0||Tt===!0,st=Rt.dataReady;let yt=F(M,ne);le(o.TEXTURE_CUBE_MAP,M);let gt;if(Kt){R&&Y&&i.texStorage2D(o.TEXTURE_CUBE_MAP,yt,k,ne.width,ne.height);for(let ht=0;ht<6;ht++){gt=Lt[ht].mipmaps;for(let Ut=0;Ut<gt.length;Ut++){const kt=gt[Ut];M.format!==ki?ie!==null?R?st&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,0,0,kt.width,kt.height,ie,kt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,k,kt.width,kt.height,0,kt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?st&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,0,0,kt.width,kt.height,ie,A,kt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,k,kt.width,kt.height,0,ie,A,kt.data)}}}else{if(gt=M.mipmaps,R&&Y){gt.length>0&&yt++;const ht=ce(Lt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,yt,k,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(At){R?st&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Lt[ht].width,Lt[ht].height,ie,A,Lt[ht].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,k,Lt[ht].width,Lt[ht].height,0,ie,A,Lt[ht].data);for(let Ut=0;Ut<gt.length;Ut++){const re=gt[Ut].image[ht].image;R?st&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,0,0,re.width,re.height,ie,A,re.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,k,re.width,re.height,0,ie,A,re.data)}}else{R?st&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ie,A,Lt[ht]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,k,ie,A,Lt[ht]);for(let Ut=0;Ut<gt.length;Ut++){const kt=gt[Ut];R?st&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,0,0,ie,A,kt.image[ht]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,k,ie,A,kt.image[ht])}}}S(M)&&_(o.TEXTURE_CUBE_MAP),xt.__version=Rt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Ct(I,M,ot,Tt,Rt,xt){const Wt=f.convert(ot.format,ot.colorSpace),It=f.convert(ot.type),te=O(ot.internalFormat,Wt,It,ot.colorSpace),Kt=r.get(M),At=r.get(ot);if(At.__renderTarget=M,!Kt.__hasExternalTextures){const Lt=Math.max(1,M.width>>xt),ne=Math.max(1,M.height>>xt);Rt===o.TEXTURE_3D||Rt===o.TEXTURE_2D_ARRAY?i.texImage3D(Rt,xt,te,Lt,ne,M.depth,0,Wt,It,null):i.texImage2D(Rt,xt,te,Lt,ne,0,Wt,It,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),Vt(M)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Tt,Rt,At.__webglTexture,0,Gt(M)):(Rt===o.TEXTURE_2D||Rt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Tt,Rt,At.__webglTexture,xt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(I,M,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,I),M.depthBuffer){const Tt=M.depthTexture,Rt=Tt&&Tt.isDepthTexture?Tt.type:null,xt=N(M.stencilBuffer,Rt),Wt=M.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=Gt(M);Vt(M)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,It,xt,M.width,M.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,It,xt,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,xt,M.width,M.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Wt,o.RENDERBUFFER,I)}else{const Tt=M.textures;for(let Rt=0;Rt<Tt.length;Rt++){const xt=Tt[Rt],Wt=f.convert(xt.format,xt.colorSpace),It=f.convert(xt.type),te=O(xt.internalFormat,Wt,It,xt.colorSpace),Kt=Gt(M);ot&&Vt(M)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Kt,te,M.width,M.height):Vt(M)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Kt,te,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,te,M.width,M.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ot(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Tt=r.get(M.depthTexture);Tt.__renderTarget=M,(!Tt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const Rt=Tt.__webglTexture,xt=Gt(M);if(M.depthTexture.format===Tl)Vt(M)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Rt,0,xt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Rt,0);else if(M.depthTexture.format===Al)Vt(M)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Rt,0,xt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Rt,0);else throw new Error("Unknown depthTexture format")}function Dt(I){const M=r.get(I),ot=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){const Tt=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Tt){const Rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Tt.removeEventListener("dispose",Rt)};Tt.addEventListener("dispose",Rt),M.__depthDisposeCallback=Rt}M.__boundDepthTexture=Tt}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const Tt=I.texture.mipmaps;Tt&&Tt.length>0?Ot(M.__webglFramebuffer[0],I):Ot(M.__webglFramebuffer,I)}else if(ot){M.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[Tt]),M.__webglDepthbuffer[Tt]===void 0)M.__webglDepthbuffer[Tt]=o.createRenderbuffer(),Nt(M.__webglDepthbuffer[Tt],I,!1);else{const Rt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer[Tt];o.bindRenderbuffer(o.RENDERBUFFER,xt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Rt,o.RENDERBUFFER,xt)}}else{const Tt=I.texture.mipmaps;if(Tt&&Tt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=o.createRenderbuffer(),Nt(M.__webglDepthbuffer,I,!1);else{const Rt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,xt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Rt,o.RENDERBUFFER,xt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Yt(I,M,ot){const Tt=r.get(I);M!==void 0&&Ct(Tt.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&Dt(I)}function fe(I){const M=I.texture,ot=r.get(I),Tt=r.get(M);I.addEventListener("dispose",L);const Rt=I.textures,xt=I.isWebGLCubeRenderTarget===!0,Wt=Rt.length>1;if(Wt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=o.createTexture()),Tt.__version=M.version,d.memory.textures++),xt){ot.__webglFramebuffer=[];for(let It=0;It<6;It++)if(M.mipmaps&&M.mipmaps.length>0){ot.__webglFramebuffer[It]=[];for(let te=0;te<M.mipmaps.length;te++)ot.__webglFramebuffer[It][te]=o.createFramebuffer()}else ot.__webglFramebuffer[It]=o.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){ot.__webglFramebuffer=[];for(let It=0;It<M.mipmaps.length;It++)ot.__webglFramebuffer[It]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(Wt)for(let It=0,te=Rt.length;It<te;It++){const Kt=r.get(Rt[It]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=o.createTexture(),d.memory.textures++)}if(I.samples>0&&Vt(I)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let It=0;It<Rt.length;It++){const te=Rt[It];ot.__webglColorRenderbuffer[It]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[It]);const Kt=f.convert(te.format,te.colorSpace),At=f.convert(te.type),Lt=O(te.internalFormat,Kt,At,te.colorSpace,I.isXRRenderTarget===!0),ne=Gt(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Lt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,ot.__webglColorRenderbuffer[It])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),Nt(ot.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(xt){i.bindTexture(o.TEXTURE_CUBE_MAP,Tt.__webglTexture),le(o.TEXTURE_CUBE_MAP,M);for(let It=0;It<6;It++)if(M.mipmaps&&M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)Ct(ot.__webglFramebuffer[It][te],I,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,te);else Ct(ot.__webglFramebuffer[It],I,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);S(M)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Wt){for(let It=0,te=Rt.length;It<te;It++){const Kt=Rt[It],At=r.get(Kt);let Lt=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Lt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,At.__webglTexture),le(Lt,Kt),Ct(ot.__webglFramebuffer,I,Kt,o.COLOR_ATTACHMENT0+It,Lt,0),S(Kt)&&_(Lt)}i.unbindTexture()}else{let It=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,Tt.__webglTexture),le(It,M),M.mipmaps&&M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)Ct(ot.__webglFramebuffer[te],I,M,o.COLOR_ATTACHMENT0,It,te);else Ct(ot.__webglFramebuffer,I,M,o.COLOR_ATTACHMENT0,It,0);S(M)&&_(It),i.unbindTexture()}I.depthBuffer&&Dt(I)}function Be(I){const M=I.textures;for(let ot=0,Tt=M.length;ot<Tt;ot++){const Rt=M[ot];if(S(Rt)){const xt=z(I),Wt=r.get(Rt).__webglTexture;i.bindTexture(xt,Wt),_(xt),i.unbindTexture()}}}const V=[],ae=[];function Qt(I){if(I.samples>0){if(Vt(I)===!1){const M=I.textures,ot=I.width,Tt=I.height;let Rt=o.COLOR_BUFFER_BIT;const xt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Wt=r.get(I),It=M.length>1;if(It)for(let Kt=0;Kt<M.length;Kt++)i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);const te=I.texture.mipmaps;te&&te.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Kt=0;Kt<M.length;Kt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Rt|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Rt|=o.STENCIL_BUFFER_BIT)),It){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[Kt]);const At=r.get(M[Kt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,ot,Tt,0,0,ot,Tt,Rt,o.NEAREST),g===!0&&(V.length=0,ae.length=0,V.push(o.COLOR_ATTACHMENT0+Kt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(V.push(xt),ae.push(xt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ae)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,V))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),It)for(let Kt=0;Kt<M.length;Kt++){i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[Kt]);const At=r.get(M[Kt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&g){const M=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[M])}}}function Gt(I){return Math.min(l.maxSamples,I.samples)}function Vt(I){const M=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Fe(I){const M=d.render.frame;v.get(I)!==M&&(v.set(I,M),I.update())}function Zt(I,M){const ot=I.colorSpace,Tt=I.format,Rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ot!==mo&&ot!==ys&&(Ie.getTransfer(ot)===je?(Tt!==ki||Rt!==ra)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mn("WebGLTextures: Unsupported texture color space:",ot)),M}function ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=dt,this.resetTextureUnits=X,this.setTexture2D=$,this.setTexture2DArray=Z,this.setTexture3D=tt,this.setTextureCube=it,this.rebindTextures=Yt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Vt}function u2(o,e){function i(r,l=ys){let f;const d=Ie.getTransfer(l);if(r===ra)return o.UNSIGNED_BYTE;if(r===qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Yp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===wv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Dv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Rv)return o.BYTE;if(r===Cv)return o.SHORT;if(r===El)return o.UNSIGNED_SHORT;if(r===kp)return o.INT;if(r===ir)return o.UNSIGNED_INT;if(r===Oa)return o.FLOAT;if(r===xo)return o.HALF_FLOAT;if(r===Uv)return o.ALPHA;if(r===Nv)return o.RGB;if(r===ki)return o.RGBA;if(r===Tl)return o.DEPTH_COMPONENT;if(r===Al)return o.DEPTH_STENCIL;if(r===Lv)return o.RED;if(r===Wp)return o.RED_INTEGER;if(r===jp)return o.RG;if(r===Zp)return o.RG_INTEGER;if(r===Kp)return o.RGBA_INTEGER;if(r===Mu||r===Tu||r===Au||r===Ru)if(d===je)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Mu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ru)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Mu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Au)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ru)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===up||r===fp||r===dp||r===hp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pp||r===mp||r===gp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===pp||r===mp)return d===je?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===gp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xp||r===_p||r===vp||r===yp||r===Sp||r===bp||r===Ep||r===Mp||r===Tp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===xp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_p)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ep)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ap)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return d===je?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Up)return d===je?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Pp||r===zp||r===Ip)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Op)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ml?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const f2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new jv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Ba({vertexShader:f2,fragmentShader:d2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ia(new Dl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p2 extends rr{constructor(e,i){super();const r=this;let l=null,f=1,d=null,h="local-floor",g=1,p=null,v=null,m=null,y=null,b=null,T=null;const w=typeof XRWebGLBinding<"u",S=new h2,_={},z=i.getContextAttributes();let O=null,N=null;const F=[],P=[],L=new ge;let j=null;const C=new Ni;C.viewport=new fn;const D=new Ni;D.viewport=new fn;const q=[C,D],X=new UM;let dt=null,bt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=F[nt];return ct===void 0&&(ct=new Gh,F[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=F[nt];return ct===void 0&&(ct=new Gh,F[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=F[nt];return ct===void 0&&(ct=new Gh,F[nt]=ct),ct.getHandSpace()};function $(nt){const ct=P.indexOf(nt.inputSource);if(ct===-1)return;const Ct=F[ct];Ct!==void 0&&(Ct.update(nt.inputSource,nt.frame,p||d),Ct.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Z(){l.removeEventListener("select",$),l.removeEventListener("selectstart",$),l.removeEventListener("selectend",$),l.removeEventListener("squeeze",$),l.removeEventListener("squeezestart",$),l.removeEventListener("squeezeend",$),l.removeEventListener("end",Z),l.removeEventListener("inputsourceschange",tt);for(let nt=0;nt<F.length;nt++){const ct=P[nt];ct!==null&&(P[nt]=null,F[nt].disconnect(ct))}dt=null,bt=null,S.reset();for(const nt in _)delete _[nt];e.setRenderTarget(O),b=null,y=null,m=null,l=null,N=null,St.stop(),r.isPresenting=!1,e.setPixelRatio(j),e.setSize(L.width,L.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){f=nt,r.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){h=nt,r.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(nt){p=nt},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return m===null&&w&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(nt){if(l=nt,l!==null){if(O=e.getRenderTarget(),l.addEventListener("select",$),l.addEventListener("selectstart",$),l.addEventListener("selectend",$),l.addEventListener("squeeze",$),l.addEventListener("squeezestart",$),l.addEventListener("squeezeend",$),l.addEventListener("end",Z),l.addEventListener("inputsourceschange",tt),z.xrCompatible!==!0&&await i.makeXRCompatible(),j=e.getPixelRatio(),e.getSize(L),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Nt=null,Ot=null;z.depth&&(Ot=z.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ct=z.stencil?Al:Tl,Nt=z.stencil?Ml:ir);const Dt={colorFormat:i.RGBA8,depthFormat:Ot,scaleFactor:f};m=this.getBinding(),y=m.createProjectionLayer(Dt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),N=new sr(y.textureWidth,y.textureHeight,{format:ki,type:ra,depthTexture:new Wv(y.textureWidth,y.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:z.stencil,colorSpace:e.outputColorSpace,samples:z.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Ct={antialias:z.antialias,alpha:!0,depth:z.depth,stencil:z.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(l,i,Ct),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),N=new sr(b.framebufferWidth,b.framebufferHeight,{format:ki,type:ra,colorSpace:e.outputColorSpace,stencilBuffer:z.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(g),p=null,d=await l.requestReferenceSpace(h),St.setContext(l),St.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function tt(nt){for(let ct=0;ct<nt.removed.length;ct++){const Ct=nt.removed[ct],Nt=P.indexOf(Ct);Nt>=0&&(P[Nt]=null,F[Nt].disconnect(Ct))}for(let ct=0;ct<nt.added.length;ct++){const Ct=nt.added[ct];let Nt=P.indexOf(Ct);if(Nt===-1){for(let Dt=0;Dt<F.length;Dt++)if(Dt>=P.length){P.push(Ct),Nt=Dt;break}else if(P[Dt]===null){P[Dt]=Ct,Nt=Dt;break}if(Nt===-1)break}const Ot=F[Nt];Ot&&Ot.connect(Ct)}}const it=new ft,_t=new ft;function vt(nt,ct,Ct){it.setFromMatrixPosition(ct.matrixWorld),_t.setFromMatrixPosition(Ct.matrixWorld);const Nt=it.distanceTo(_t),Ot=ct.projectionMatrix.elements,Dt=Ct.projectionMatrix.elements,Yt=Ot[14]/(Ot[10]-1),fe=Ot[14]/(Ot[10]+1),Be=(Ot[9]+1)/Ot[5],V=(Ot[9]-1)/Ot[5],ae=(Ot[8]-1)/Ot[0],Qt=(Dt[8]+1)/Dt[0],Gt=Yt*ae,Vt=Yt*Qt,Fe=Nt/(-ae+Qt),Zt=Fe*-ae;if(ct.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Zt),nt.translateZ(Fe),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ot[10]===-1)nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const ce=Yt+Fe,I=fe+Fe,M=Gt-Zt,ot=Vt+(Nt-Zt),Tt=Be*fe/I*ce,Rt=V*fe/I*ce;nt.projectionMatrix.makePerspective(M,ot,Tt,Rt,ce,I),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function wt(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(l===null)return;let ct=nt.near,Ct=nt.far;S.texture!==null&&(S.depthNear>0&&(ct=S.depthNear),S.depthFar>0&&(Ct=S.depthFar)),X.near=D.near=C.near=ct,X.far=D.far=C.far=Ct,(dt!==X.near||bt!==X.far)&&(l.updateRenderState({depthNear:X.near,depthFar:X.far}),dt=X.near,bt=X.far),X.layers.mask=nt.layers.mask|6,C.layers.mask=X.layers.mask&3,D.layers.mask=X.layers.mask&5;const Nt=nt.parent,Ot=X.cameras;wt(X,Nt);for(let Dt=0;Dt<Ot.length;Dt++)wt(Ot[Dt],Nt);Ot.length===2?vt(X,C,D):X.projectionMatrix.copy(C.projectionMatrix),le(nt,X,Nt)};function le(nt,ct,Ct){Ct===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(Ct.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Bp*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(y===null&&b===null))return g},this.setFoveation=function(nt){g=nt,y!==null&&(y.fixedFoveation=nt),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=nt)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(X)},this.getCameraTexture=function(nt){return _[nt]};let Ee=null;function G(nt,ct){if(v=ct.getViewerPose(p||d),T=ct,v!==null){const Ct=v.views;b!==null&&(e.setRenderTargetFramebuffer(N,b.framebuffer),e.setRenderTarget(N));let Nt=!1;Ct.length!==X.cameras.length&&(X.cameras.length=0,Nt=!0);for(let fe=0;fe<Ct.length;fe++){const Be=Ct[fe];let V=null;if(b!==null)V=b.getViewport(Be);else{const Qt=m.getViewSubImage(y,Be);V=Qt.viewport,fe===0&&(e.setRenderTargetTextures(N,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(N))}let ae=q[fe];ae===void 0&&(ae=new Ni,ae.layers.enable(fe),ae.viewport=new fn,q[fe]=ae),ae.matrix.fromArray(Be.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Be.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(V.x,V.y,V.width,V.height),fe===0&&(X.matrix.copy(ae.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Nt===!0&&X.cameras.push(ae)}const Ot=l.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){m=r.getBinding();const fe=m.getDepthInformation(Ct[0]);fe&&fe.isValid&&fe.texture&&S.init(fe,l.renderState)}if(Ot&&Ot.includes("camera-access")&&w){e.state.unbindTexture(),m=r.getBinding();for(let fe=0;fe<Ct.length;fe++){const Be=Ct[fe].camera;if(Be){let V=_[Be];V||(V=new jv,_[Be]=V);const ae=m.getCameraImage(Be);V.sourceTexture=ae}}}}for(let Ct=0;Ct<F.length;Ct++){const Nt=P[Ct],Ot=F[Ct];Nt!==null&&Ot!==void 0&&Ot.update(Nt,ct,p||d)}Ee&&Ee(nt,ct),ct.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ct}),T=null}const St=new Qv;St.setAnimationLoop(G),this.setAnimationLoop=function(nt){Ee=nt},this.dispose=function(){}}}const $s=new oa,m2=new dn;function g2(o,e){function i(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,Xv(o)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function l(S,_,z,O,N){_.isMeshBasicMaterial||_.isMeshLambertMaterial?f(S,_):_.isMeshToonMaterial?(f(S,_),m(S,_)):_.isMeshPhongMaterial?(f(S,_),v(S,_)):_.isMeshStandardMaterial?(f(S,_),y(S,_),_.isMeshPhysicalMaterial&&b(S,_,N)):_.isMeshMatcapMaterial?(f(S,_),T(S,_)):_.isMeshDepthMaterial?f(S,_):_.isMeshDistanceMaterial?(f(S,_),w(S,_)):_.isMeshNormalMaterial?f(S,_):_.isLineBasicMaterial?(d(S,_),_.isLineDashedMaterial&&h(S,_)):_.isPointsMaterial?g(S,_,z,O):_.isSpriteMaterial?p(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function f(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,i(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===ri&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,i(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===ri&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,i(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,i(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const z=e.get(_),O=z.envMap,N=z.envMapRotation;O&&(S.envMap.value=O,$s.copy(N),$s.x*=-1,$s.y*=-1,$s.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),S.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler($s)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,S.aoMapTransform))}function d(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform))}function h(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function g(S,_,z,O){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*z,S.scale.value=O*.5,_.map&&(S.map.value=_.map,i(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function v(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function m(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function y(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function b(S,_,z){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ri&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=z.texture,S.transmissionSamplerSize.value.set(z.width,z.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,_){_.matcap&&(S.matcap.value=_.matcap)}function w(S,_){const z=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(z.matrixWorld),S.nearDistance.value=z.shadow.camera.near,S.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function x2(o,e,i,r){let l={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(z,O){const N=O.program;r.uniformBlockBinding(z,N)}function p(z,O){let N=l[z.id];N===void 0&&(T(z),N=v(z),l[z.id]=N,z.addEventListener("dispose",S));const F=O.program;r.updateUBOMapping(z,F);const P=e.render.frame;f[z.id]!==P&&(y(z),f[z.id]=P)}function v(z){const O=m();z.__bindingPointIndex=O;const N=o.createBuffer(),F=z.__size,P=z.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,F,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,N),N}function m(){for(let z=0;z<h;z++)if(d.indexOf(z)===-1)return d.push(z),z;return mn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(z){const O=l[z.id],N=z.uniforms,F=z.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let P=0,L=N.length;P<L;P++){const j=Array.isArray(N[P])?N[P]:[N[P]];for(let C=0,D=j.length;C<D;C++){const q=j[C];if(b(q,P,C,F)===!0){const X=q.__offset,dt=Array.isArray(q.value)?q.value:[q.value];let bt=0;for(let $=0;$<dt.length;$++){const Z=dt[$],tt=w(Z);typeof Z=="number"||typeof Z=="boolean"?(q.__data[0]=Z,o.bufferSubData(o.UNIFORM_BUFFER,X+bt,q.__data)):Z.isMatrix3?(q.__data[0]=Z.elements[0],q.__data[1]=Z.elements[1],q.__data[2]=Z.elements[2],q.__data[3]=0,q.__data[4]=Z.elements[3],q.__data[5]=Z.elements[4],q.__data[6]=Z.elements[5],q.__data[7]=0,q.__data[8]=Z.elements[6],q.__data[9]=Z.elements[7],q.__data[10]=Z.elements[8],q.__data[11]=0):(Z.toArray(q.__data,bt),bt+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,X,q.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(z,O,N,F){const P=z.value,L=O+"_"+N;if(F[L]===void 0)return typeof P=="number"||typeof P=="boolean"?F[L]=P:F[L]=P.clone(),!0;{const j=F[L];if(typeof P=="number"||typeof P=="boolean"){if(j!==P)return F[L]=P,!0}else if(j.equals(P)===!1)return j.copy(P),!0}return!1}function T(z){const O=z.uniforms;let N=0;const F=16;for(let L=0,j=O.length;L<j;L++){const C=Array.isArray(O[L])?O[L]:[O[L]];for(let D=0,q=C.length;D<q;D++){const X=C[D],dt=Array.isArray(X.value)?X.value:[X.value];for(let bt=0,$=dt.length;bt<$;bt++){const Z=dt[bt],tt=w(Z),it=N%F,_t=it%tt.boundary,vt=it+_t;N+=_t,vt!==0&&F-vt<tt.storage&&(N+=F-vt),X.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=N,N+=tt.storage}}}const P=N%F;return P>0&&(N+=F-P),z.__size=N,z.__cache={},this}function w(z){const O={boundary:0,storage:0};return typeof z=="number"||typeof z=="boolean"?(O.boundary=4,O.storage=4):z.isVector2?(O.boundary=8,O.storage=8):z.isVector3||z.isColor?(O.boundary=16,O.storage=12):z.isVector4?(O.boundary=16,O.storage=16):z.isMatrix3?(O.boundary=48,O.storage=48):z.isMatrix4?(O.boundary=64,O.storage=64):z.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):pe("WebGLRenderer: Unsupported uniform value type.",z),O}function S(z){const O=z.target;O.removeEventListener("dispose",S);const N=d.indexOf(O.__bindingPointIndex);d.splice(N,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete f[O.id]}function _(){for(const z in l)o.deleteBuffer(l[z]);d=[],l={},f={}}return{bind:g,update:p,dispose:_}}const _2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ca=null;function v2(){return Ca===null&&(Ca=new _M(_2,32,32,jp,xo),Ca.minFilter=Li,Ca.magFilter=Li,Ca.wrapS=La,Ca.wrapT=La,Ca.generateMipmaps=!1,Ca.needsUpdate=!0),Ca}class y2{constructor(e={}){const{canvas:i=XE(),context:r=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=d;const T=new Set([Kp,Zp,Wp]),w=new Set([ra,ir,El,Ml,qp,Yp]),S=new Uint32Array(4),_=new Int32Array(4);let z=null,O=null;const N=[],F=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let L=!1;this._outputColorSpace=Ui;let j=0,C=0,D=null,q=-1,X=null;const dt=new fn,bt=new fn;let $=null;const Z=new Ne(0);let tt=0,it=i.width,_t=i.height,vt=1,wt=null,le=null;const Ee=new fn(0,0,it,_t),G=new fn(0,0,it,_t);let St=!1;const nt=new $p;let ct=!1,Ct=!1;const Nt=new dn,Ot=new ft,Dt=new fn,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function Be(){return D===null?vt:1}let V=r;function ae(U,et){return i.getContext(U,et)}try{const U={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Xp}`),i.addEventListener("webglcontextlost",gt,!1),i.addEventListener("webglcontextrestored",ht,!1),i.addEventListener("webglcontextcreationerror",Ut,!1),V===null){const et="webgl2";if(V=ae(et,U),V===null)throw ae(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw U("WebGLRenderer: "+U.message),U}let Qt,Gt,Vt,Fe,Zt,ce,I,M,ot,Tt,Rt,xt,Wt,It,te,Kt,At,Lt,ne,ie,A,k,R,Y;function st(){Qt=new CT(V),Qt.init(),k=new u2(V,Qt),Gt=new vT(V,Qt,e,k),Vt=new l2(V,Qt),Gt.reversedDepthBuffer&&y&&Vt.buffers.depth.setReversed(!0),Fe=new UT(V),Zt=new ZA,ce=new c2(V,Qt,Vt,Zt,Gt,k,Fe),I=new ST(P),M=new RT(P),ot=new PM(V),R=new xT(V,ot),Tt=new wT(V,ot,Fe,R),Rt=new LT(V,Tt,ot,Fe),ne=new NT(V,Gt,ce),Kt=new yT(Zt),xt=new jA(P,I,M,Qt,Gt,R,Kt),Wt=new g2(P,Zt),It=new QA,te=new i2(Qt),Lt=new gT(P,I,M,Vt,Rt,b,g),At=new r2(P,Rt,Gt),Y=new x2(V,Fe,Gt,Vt),ie=new _T(V,Qt,Fe),A=new DT(V,Qt,Fe),Fe.programs=xt.programs,P.capabilities=Gt,P.extensions=Qt,P.properties=Zt,P.renderLists=It,P.shadowMap=At,P.state=Vt,P.info=Fe}st();const yt=new p2(P,V);this.xr=yt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const U=Qt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Qt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(U){U!==void 0&&(vt=U,this.setSize(it,_t,!1))},this.getSize=function(U){return U.set(it,_t)},this.setSize=function(U,et,pt=!0){if(yt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}it=U,_t=et,i.width=Math.floor(U*vt),i.height=Math.floor(et*vt),pt===!0&&(i.style.width=U+"px",i.style.height=et+"px"),this.setViewport(0,0,U,et)},this.getDrawingBufferSize=function(U){return U.set(it*vt,_t*vt).floor()},this.setDrawingBufferSize=function(U,et,pt){it=U,_t=et,vt=pt,i.width=Math.floor(U*pt),i.height=Math.floor(et*pt),this.setViewport(0,0,U,et)},this.getCurrentViewport=function(U){return U.copy(dt)},this.getViewport=function(U){return U.copy(Ee)},this.setViewport=function(U,et,pt,mt){U.isVector4?Ee.set(U.x,U.y,U.z,U.w):Ee.set(U,et,pt,mt),Vt.viewport(dt.copy(Ee).multiplyScalar(vt).round())},this.getScissor=function(U){return U.copy(G)},this.setScissor=function(U,et,pt,mt){U.isVector4?G.set(U.x,U.y,U.z,U.w):G.set(U,et,pt,mt),Vt.scissor(bt.copy(G).multiplyScalar(vt).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(U){Vt.setScissorTest(St=U)},this.setOpaqueSort=function(U){wt=U},this.setTransparentSort=function(U){le=U},this.getClearColor=function(U){return U.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(U=!0,et=!0,pt=!0){let mt=0;if(U){let at=!1;if(D!==null){const Pt=D.texture.format;at=T.has(Pt)}if(at){const Pt=D.texture.type,zt=w.has(Pt),Ft=Lt.getClearColor(),Xt=Lt.getClearAlpha(),oe=Ft.r,de=Ft.g,se=Ft.b;zt?(S[0]=oe,S[1]=de,S[2]=se,S[3]=Xt,V.clearBufferuiv(V.COLOR,0,S)):(_[0]=oe,_[1]=de,_[2]=se,_[3]=Xt,V.clearBufferiv(V.COLOR,0,_))}else mt|=V.COLOR_BUFFER_BIT}et&&(mt|=V.DEPTH_BUFFER_BIT),pt&&(mt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",gt,!1),i.removeEventListener("webglcontextrestored",ht,!1),i.removeEventListener("webglcontextcreationerror",Ut,!1),Lt.dispose(),It.dispose(),te.dispose(),Zt.dispose(),I.dispose(),M.dispose(),Rt.dispose(),R.dispose(),Y.dispose(),xt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Fa),yt.removeEventListener("sessionend",rn),on.stop()};function gt(U){U.preventDefault(),T_("WebGLRenderer: Context Lost."),L=!0}function ht(){T_("WebGLRenderer: Context Restored."),L=!1;const U=Fe.autoReset,et=At.enabled,pt=At.autoUpdate,mt=At.needsUpdate,at=At.type;st(),Fe.autoReset=U,At.enabled=et,At.autoUpdate=pt,At.needsUpdate=mt,At.type=at}function Ut(U){mn("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function kt(U){const et=U.target;et.removeEventListener("dispose",kt),re(et)}function re(U){Jt(U),Zt.remove(U)}function Jt(U){const et=Zt.get(U).programs;et!==void 0&&(et.forEach(function(pt){xt.releaseProgram(pt)}),U.isShaderMaterial&&xt.releaseShaderCache(U))}this.renderBufferDirect=function(U,et,pt,mt,at,Pt){et===null&&(et=Yt);const zt=at.isMesh&&at.matrixWorld.determinant()<0,Ft=Nl(U,et,pt,mt,at);Vt.setMaterial(mt,zt);let Xt=pt.index,oe=1;if(mt.wireframe===!0){if(Xt=Tt.getWireframeAttribute(pt),Xt===void 0)return;oe=2}const de=pt.drawRange,se=pt.attributes.position;let Me=de.start*oe,Oe=(de.start+de.count)*oe;Pt!==null&&(Me=Math.max(Me,Pt.start*oe),Oe=Math.min(Oe,(Pt.start+Pt.count)*oe)),Xt!==null?(Me=Math.max(Me,0),Oe=Math.min(Oe,Xt.count)):se!=null&&(Me=Math.max(Me,0),Oe=Math.min(Oe,se.count));const Qe=Oe-Me;if(Qe<0||Qe===1/0)return;R.setup(at,mt,Ft,pt,Xt);let Je,Le=ie;if(Xt!==null&&(Je=ot.get(Xt),Le=A,Le.setIndex(Je)),at.isMesh)mt.wireframe===!0?(Vt.setLineWidth(mt.wireframeLinewidth*Be()),Le.setMode(V.LINES)):Le.setMode(V.TRIANGLES);else if(at.isLine){let $t=mt.linewidth;$t===void 0&&($t=1),Vt.setLineWidth($t*Be()),at.isLineSegments?Le.setMode(V.LINES):at.isLineLoop?Le.setMode(V.LINE_LOOP):Le.setMode(V.LINE_STRIP)}else at.isPoints?Le.setMode(V.POINTS):at.isSprite&&Le.setMode(V.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)Rl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))Le.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const $t=at._multiDrawStarts,Xe=at._multiDrawCounts,Te=at._multiDrawCount,ze=Xt?ot.get(Xt).bytesPerElement:1,la=Zt.get(mt).currentProgram.getUniforms();for(let Gn=0;Gn<Te;Gn++)la.setValue(V,"_gl_DrawID",Gn),Le.render($t[Gn]/ze,Xe[Gn])}else if(at.isInstancedMesh)Le.renderInstances(Me,Qe,at.count);else if(pt.isInstancedBufferGeometry){const $t=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Xe=Math.min(pt.instanceCount,$t);Le.renderInstances(Me,Qe,Xe)}else Le.render(Me,Qe)};function ve(U,et,pt){U.transparent===!0&&U.side===Na&&U.forceSinglePass===!1?(U.side=ri,U.needsUpdate=!0,qi(U,et,pt),U.side=Es,U.needsUpdate=!0,qi(U,et,pt),U.side=Na):qi(U,et,pt)}this.compile=function(U,et,pt=null){pt===null&&(pt=U),O=te.get(pt),O.init(et),F.push(O),pt.traverseVisible(function(at){at.isLight&&at.layers.test(et.layers)&&(O.pushLight(at),at.castShadow&&O.pushShadow(at))}),U!==pt&&U.traverseVisible(function(at){at.isLight&&at.layers.test(et.layers)&&(O.pushLight(at),at.castShadow&&O.pushShadow(at))}),O.setupLights();const mt=new Set;return U.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Pt=at.material;if(Pt)if(Array.isArray(Pt))for(let zt=0;zt<Pt.length;zt++){const Ft=Pt[zt];ve(Ft,pt,at),mt.add(Ft)}else ve(Pt,pt,at),mt.add(Pt)}),O=F.pop(),mt},this.compileAsync=function(U,et,pt=null){const mt=this.compile(U,et,pt);return new Promise(at=>{function Pt(){if(mt.forEach(function(zt){Zt.get(zt).currentProgram.isReady()&&mt.delete(zt)}),mt.size===0){at(U);return}setTimeout(Pt,10)}Qt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ke=null;function gn(U){Ke&&Ke(U)}function Fa(){on.stop()}function rn(){on.start()}const on=new Qv;on.setAnimationLoop(gn),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(U){Ke=U,yt.setAnimationLoop(U),U===null?on.stop():on.start()},yt.addEventListener("sessionstart",Fa),yt.addEventListener("sessionend",rn),this.render=function(U,et){if(et!==void 0&&et.isCamera!==!0){mn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(et),et=yt.getCamera()),U.isScene===!0&&U.onBeforeRender(P,U,et,D),O=te.get(U,F.length),O.init(et),F.push(O),Nt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),nt.setFromProjectionMatrix(Nt,aa,et.reversedDepth),Ct=this.localClippingEnabled,ct=Kt.init(this.clippingPlanes,Ct),z=It.get(U,N.length),z.init(),N.push(z),yt.enabled===!0&&yt.isPresenting===!0){const Pt=P.xr.getDepthSensingMesh();Pt!==null&&En(Pt,et,-1/0,P.sortObjects)}En(U,et,0,P.sortObjects),z.finish(),P.sortObjects===!0&&z.sort(wt,le),fe=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,fe&&Lt.addToRenderList(z,U),this.info.render.frame++,ct===!0&&Kt.beginShadows();const pt=O.state.shadowsArray;At.render(pt,U,et),ct===!0&&Kt.endShadows(),this.info.autoReset===!0&&this.info.reset();const mt=z.opaque,at=z.transmissive;if(O.setupLights(),et.isArrayCamera){const Pt=et.cameras;if(at.length>0)for(let zt=0,Ft=Pt.length;zt<Ft;zt++){const Xt=Pt[zt];Ts(mt,at,U,Xt)}fe&&Lt.render(U);for(let zt=0,Ft=Pt.length;zt<Ft;zt++){const Xt=Pt[zt];Ms(z,U,Xt,Xt.viewport)}}else at.length>0&&Ts(mt,at,U,et),fe&&Lt.render(U),Ms(z,U,et);D!==null&&C===0&&(ce.updateMultisampleRenderTarget(D),ce.updateRenderTargetMipmap(D)),U.isScene===!0&&U.onAfterRender(P,U,et),R.resetDefaultState(),q=-1,X=null,F.pop(),F.length>0?(O=F[F.length-1],ct===!0&&Kt.setGlobalState(P.clippingPlanes,O.state.camera)):O=null,N.pop(),N.length>0?z=N[N.length-1]:z=null};function En(U,et,pt,mt){if(U.visible===!1)return;if(U.layers.test(et.layers)){if(U.isGroup)pt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(et);else if(U.isLight)O.pushLight(U),U.castShadow&&O.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||nt.intersectsSprite(U)){mt&&Dt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Nt);const zt=Rt.update(U),Ft=U.material;Ft.visible&&z.push(U,zt,Ft,pt,Dt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||nt.intersectsObject(U))){const zt=Rt.update(U),Ft=U.material;if(mt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Dt.copy(U.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Dt.copy(zt.boundingSphere.center)),Dt.applyMatrix4(U.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ft)){const Xt=zt.groups;for(let oe=0,de=Xt.length;oe<de;oe++){const se=Xt[oe],Me=Ft[se.materialIndex];Me&&Me.visible&&z.push(U,zt,Me,pt,Dt.z,se)}}else Ft.visible&&z.push(U,zt,Ft,pt,Dt.z,null)}}const Pt=U.children;for(let zt=0,Ft=Pt.length;zt<Ft;zt++)En(Pt[zt],et,pt,mt)}function Ms(U,et,pt,mt){const{opaque:at,transmissive:Pt,transparent:zt}=U;O.setupLightsView(pt),ct===!0&&Kt.setGlobalState(P.clippingPlanes,pt),mt&&Vt.viewport(dt.copy(mt)),at.length>0&&vi(at,et,pt),Pt.length>0&&vi(Pt,et,pt),zt.length>0&&vi(zt,et,pt),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function Ts(U,et,pt,mt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;O.state.transmissionRenderTarget[mt.id]===void 0&&(O.state.transmissionRenderTarget[mt.id]=new sr(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?xo:ra,minFilter:nr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const Pt=O.state.transmissionRenderTarget[mt.id],zt=mt.viewport||dt;Pt.setSize(zt.z*P.transmissionResolutionScale,zt.w*P.transmissionResolutionScale);const Ft=P.getRenderTarget(),Xt=P.getActiveCubeFace(),oe=P.getActiveMipmapLevel();P.setRenderTarget(Pt),P.getClearColor(Z),tt=P.getClearAlpha(),tt<1&&P.setClearColor(16777215,.5),P.clear(),fe&&Lt.render(pt);const de=P.toneMapping;P.toneMapping=bs;const se=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),O.setupLightsView(mt),ct===!0&&Kt.setGlobalState(P.clippingPlanes,mt),vi(U,pt,mt),ce.updateMultisampleRenderTarget(Pt),ce.updateRenderTargetMipmap(Pt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Oe=0,Qe=et.length;Oe<Qe;Oe++){const Je=et[Oe],{object:Le,geometry:$t,material:Xe,group:Te}=Je;if(Xe.side===Na&&Le.layers.test(mt.layers)){const ze=Xe.side;Xe.side=ri,Xe.needsUpdate=!0,As(Le,pt,mt,$t,Xe,Te),Xe.side=ze,Xe.needsUpdate=!0,Me=!0}}Me===!0&&(ce.updateMultisampleRenderTarget(Pt),ce.updateRenderTargetMipmap(Pt))}P.setRenderTarget(Ft,Xt,oe),P.setClearColor(Z,tt),se!==void 0&&(mt.viewport=se),P.toneMapping=de}function vi(U,et,pt){const mt=et.isScene===!0?et.overrideMaterial:null;for(let at=0,Pt=U.length;at<Pt;at++){const zt=U[at],{object:Ft,geometry:Xt,group:oe}=zt;let de=zt.material;de.allowOverride===!0&&mt!==null&&(de=mt),Ft.layers.test(pt.layers)&&As(Ft,et,pt,Xt,de,oe)}}function As(U,et,pt,mt,at,Pt){U.onBeforeRender(P,et,pt,mt,at,Pt),U.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),at.onBeforeRender(P,et,pt,mt,U,Pt),at.transparent===!0&&at.side===Na&&at.forceSinglePass===!1?(at.side=ri,at.needsUpdate=!0,P.renderBufferDirect(pt,et,mt,at,U,Pt),at.side=Es,at.needsUpdate=!0,P.renderBufferDirect(pt,et,mt,at,U,Pt),at.side=Na):P.renderBufferDirect(pt,et,mt,at,U,Pt),U.onAfterRender(P,et,pt,mt,at,Pt)}function qi(U,et,pt){et.isScene!==!0&&(et=Yt);const mt=Zt.get(U),at=O.state.lights,Pt=O.state.shadowsArray,zt=at.state.version,Ft=xt.getParameters(U,at.state,Pt,et,pt),Xt=xt.getProgramCacheKey(Ft);let oe=mt.programs;mt.environment=U.isMeshStandardMaterial?et.environment:null,mt.fog=et.fog,mt.envMap=(U.isMeshStandardMaterial?M:I).get(U.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&U.envMap===null?et.environmentRotation:U.envMapRotation,oe===void 0&&(U.addEventListener("dispose",kt),oe=new Map,mt.programs=oe);let de=oe.get(Xt);if(de!==void 0){if(mt.currentProgram===de&&mt.lightsStateVersion===zt)return Ul(U,Ft),de}else Ft.uniforms=xt.getUniforms(U),U.onBeforeCompile(Ft,P),de=xt.acquireProgram(Ft,Xt),oe.set(Xt,de),mt.uniforms=Ft.uniforms;const se=mt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(se.clippingPlanes=Kt.uniform),Ul(U,Ft),mt.needsLights=Rs(U),mt.lightsStateVersion=zt,mt.needsLights&&(se.ambientLightColor.value=at.state.ambient,se.lightProbe.value=at.state.probe,se.directionalLights.value=at.state.directional,se.directionalLightShadows.value=at.state.directionalShadow,se.spotLights.value=at.state.spot,se.spotLightShadows.value=at.state.spotShadow,se.rectAreaLights.value=at.state.rectArea,se.ltc_1.value=at.state.rectAreaLTC1,se.ltc_2.value=at.state.rectAreaLTC2,se.pointLights.value=at.state.point,se.pointLightShadows.value=at.state.pointShadow,se.hemisphereLights.value=at.state.hemi,se.directionalShadowMap.value=at.state.directionalShadowMap,se.directionalShadowMatrix.value=at.state.directionalShadowMatrix,se.spotShadowMap.value=at.state.spotShadowMap,se.spotLightMatrix.value=at.state.spotLightMatrix,se.spotLightMap.value=at.state.spotLightMap,se.pointShadowMap.value=at.state.pointShadowMap,se.pointShadowMatrix.value=at.state.pointShadowMatrix),mt.currentProgram=de,mt.uniformsList=null,de}function So(U){if(U.uniformsList===null){const et=U.currentProgram.getUniforms();U.uniformsList=wu.seqWithValue(et.seq,U.uniforms)}return U.uniformsList}function Ul(U,et){const pt=Zt.get(U);pt.outputColorSpace=et.outputColorSpace,pt.batching=et.batching,pt.batchingColor=et.batchingColor,pt.instancing=et.instancing,pt.instancingColor=et.instancingColor,pt.instancingMorph=et.instancingMorph,pt.skinning=et.skinning,pt.morphTargets=et.morphTargets,pt.morphNormals=et.morphNormals,pt.morphColors=et.morphColors,pt.morphTargetsCount=et.morphTargetsCount,pt.numClippingPlanes=et.numClippingPlanes,pt.numIntersection=et.numClipIntersection,pt.vertexAlphas=et.vertexAlphas,pt.vertexTangents=et.vertexTangents,pt.toneMapping=et.toneMapping}function Nl(U,et,pt,mt,at){et.isScene!==!0&&(et=Yt),ce.resetTextureUnits();const Pt=et.fog,zt=mt.isMeshStandardMaterial?et.environment:null,Ft=D===null?P.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:mo,Xt=(mt.isMeshStandardMaterial?M:I).get(mt.envMap||zt),oe=mt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,de=!!pt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),se=!!pt.morphAttributes.position,Me=!!pt.morphAttributes.normal,Oe=!!pt.morphAttributes.color;let Qe=bs;mt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Qe=P.toneMapping);const Je=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Le=Je!==void 0?Je.length:0,$t=Zt.get(mt),Xe=O.state.lights;if(ct===!0&&(Ct===!0||U!==X)){const Cn=U===X&&mt.id===q;Kt.setState(mt,U,Cn)}let Te=!1;mt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Xe.state.version||$t.outputColorSpace!==Ft||at.isBatchedMesh&&$t.batching===!1||!at.isBatchedMesh&&$t.batching===!0||at.isBatchedMesh&&$t.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&$t.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&$t.instancing===!1||!at.isInstancedMesh&&$t.instancing===!0||at.isSkinnedMesh&&$t.skinning===!1||!at.isSkinnedMesh&&$t.skinning===!0||at.isInstancedMesh&&$t.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&$t.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&$t.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&$t.instancingMorph===!1&&at.morphTexture!==null||$t.envMap!==Xt||mt.fog===!0&&$t.fog!==Pt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Kt.numPlanes||$t.numIntersection!==Kt.numIntersection)||$t.vertexAlphas!==oe||$t.vertexTangents!==de||$t.morphTargets!==se||$t.morphNormals!==Me||$t.morphColors!==Oe||$t.toneMapping!==Qe||$t.morphTargetsCount!==Le)&&(Te=!0):(Te=!0,$t.__version=mt.version);let ze=$t.currentProgram;Te===!0&&(ze=qi(mt,et,at));let la=!1,Gn=!1,Ha=!1;const He=ze.getUniforms(),hn=$t.uniforms;if(Vt.useProgram(ze.program)&&(la=!0,Gn=!0,Ha=!0),mt.id!==q&&(q=mt.id,Gn=!0),la||X!==U){Vt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),He.setValue(V,"projectionMatrix",U.projectionMatrix),He.setValue(V,"viewMatrix",U.matrixWorldInverse);const On=He.map.cameraPosition;On!==void 0&&On.setValue(V,Ot.setFromMatrixPosition(U.matrixWorld)),Gt.logarithmicDepthBuffer&&He.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&He.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),X!==U&&(X=U,Gn=!0,Ha=!0)}if(at.isSkinnedMesh){He.setOptional(V,at,"bindMatrix"),He.setOptional(V,at,"bindMatrixInverse");const Cn=at.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),He.setValue(V,"boneTexture",Cn.boneTexture,ce))}at.isBatchedMesh&&(He.setOptional(V,at,"batchingTexture"),He.setValue(V,"batchingTexture",at._matricesTexture,ce),He.setOptional(V,at,"batchingIdTexture"),He.setValue(V,"batchingIdTexture",at._indirectTexture,ce),He.setOptional(V,at,"batchingColorTexture"),at._colorsTexture!==null&&He.setValue(V,"batchingColorTexture",at._colorsTexture,ce));const Jn=pt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&ne.update(at,pt,ze),(Gn||$t.receiveShadow!==at.receiveShadow)&&($t.receiveShadow=at.receiveShadow,He.setValue(V,"receiveShadow",at.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(hn.envMap.value=Xt,hn.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&et.environment!==null&&(hn.envMapIntensity.value=et.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=v2()),Gn&&(He.setValue(V,"toneMappingExposure",P.toneMappingExposure),$t.needsLights&&bo(hn,Ha),Pt&&mt.fog===!0&&Wt.refreshFogUniforms(hn,Pt),Wt.refreshMaterialUniforms(hn,mt,vt,_t,O.state.transmissionRenderTarget[U.id]),wu.upload(V,So($t),hn,ce)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(wu.upload(V,So($t),hn,ce),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&He.setValue(V,"center",at.center),He.setValue(V,"modelViewMatrix",at.modelViewMatrix),He.setValue(V,"normalMatrix",at.normalMatrix),He.setValue(V,"modelMatrix",at.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){const Cn=mt.uniformsGroups;for(let On=0,Eo=Cn.length;On<Eo;On++){const Se=Cn[On];Y.update(Se,ze),Y.bind(Se,ze)}}return ze}function bo(U,et){U.ambientLightColor.needsUpdate=et,U.lightProbe.needsUpdate=et,U.directionalLights.needsUpdate=et,U.directionalLightShadows.needsUpdate=et,U.pointLights.needsUpdate=et,U.pointLightShadows.needsUpdate=et,U.spotLights.needsUpdate=et,U.spotLightShadows.needsUpdate=et,U.rectAreaLights.needsUpdate=et,U.hemisphereLights.needsUpdate=et}function Rs(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(U,et,pt){const mt=Zt.get(U);mt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),Zt.get(U.texture).__webglTexture=et,Zt.get(U.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:pt,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,et){const pt=Zt.get(U);pt.__webglFramebuffer=et,pt.__useDefaultFramebuffer=et===void 0};const Vu=V.createFramebuffer();this.setRenderTarget=function(U,et=0,pt=0){D=U,j=et,C=pt;let mt=!0,at=null,Pt=!1,zt=!1;if(U){const Xt=Zt.get(U);if(Xt.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(V.FRAMEBUFFER,null),mt=!1;else if(Xt.__webglFramebuffer===void 0)ce.setupRenderTarget(U);else if(Xt.__hasExternalTextures)ce.rebindTextures(U,Zt.get(U.texture).__webglTexture,Zt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const se=U.depthTexture;if(Xt.__boundDepthTexture!==se){if(se!==null&&Zt.has(se)&&(U.width!==se.image.width||U.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(U)}}const oe=U.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(zt=!0);const de=Zt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(de[et])?at=de[et][pt]:at=de[et],Pt=!0):U.samples>0&&ce.useMultisampledRTT(U)===!1?at=Zt.get(U).__webglMultisampledFramebuffer:Array.isArray(de)?at=de[pt]:at=de,dt.copy(U.viewport),bt.copy(U.scissor),$=U.scissorTest}else dt.copy(Ee).multiplyScalar(vt).floor(),bt.copy(G).multiplyScalar(vt).floor(),$=St;if(pt!==0&&(at=Vu),Vt.bindFramebuffer(V.FRAMEBUFFER,at)&&mt&&Vt.drawBuffers(U,at),Vt.viewport(dt),Vt.scissor(bt),Vt.setScissorTest($),Pt){const Xt=Zt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+et,Xt.__webglTexture,pt)}else if(zt){const Xt=et;for(let oe=0;oe<U.textures.length;oe++){const de=Zt.get(U.textures[oe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+oe,de.__webglTexture,pt,Xt)}}else if(U!==null&&pt!==0){const Xt=Zt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Xt.__webglTexture,pt)}q=-1},this.readRenderTargetPixels=function(U,et,pt,mt,at,Pt,zt,Ft=0){if(!(U&&U.isWebGLRenderTarget)){mn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Zt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&zt!==void 0&&(Xt=Xt[zt]),Xt){Vt.bindFramebuffer(V.FRAMEBUFFER,Xt);try{const oe=U.textures[Ft],de=oe.format,se=oe.type;if(!Gt.textureFormatReadable(de)){mn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(se)){mn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=U.width-mt&&pt>=0&&pt<=U.height-at&&(U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ft),V.readPixels(et,pt,mt,at,k.convert(de),k.convert(se),Pt))}finally{const oe=D!==null?Zt.get(D).__webglFramebuffer:null;Vt.bindFramebuffer(V.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(U,et,pt,mt,at,Pt,zt,Ft=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Zt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&zt!==void 0&&(Xt=Xt[zt]),Xt)if(et>=0&&et<=U.width-mt&&pt>=0&&pt<=U.height-at){Vt.bindFramebuffer(V.FRAMEBUFFER,Xt);const oe=U.textures[Ft],de=oe.format,se=oe.type;if(!Gt.textureFormatReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Me),V.bufferData(V.PIXEL_PACK_BUFFER,Pt.byteLength,V.STREAM_READ),U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ft),V.readPixels(et,pt,mt,at,k.convert(de),k.convert(se),0);const Oe=D!==null?Zt.get(D).__webglFramebuffer:null;Vt.bindFramebuffer(V.FRAMEBUFFER,Oe);const Qe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await kE(V,Qe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Me),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pt),V.deleteBuffer(Me),V.deleteSync(Qe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,et=null,pt=0){const mt=Math.pow(2,-pt),at=Math.floor(U.image.width*mt),Pt=Math.floor(U.image.height*mt),zt=et!==null?et.x:0,Ft=et!==null?et.y:0;ce.setTexture2D(U,0),V.copyTexSubImage2D(V.TEXTURE_2D,pt,0,0,zt,Ft,at,Pt),Vt.unbindTexture()};const Ll=V.createFramebuffer(),Ol=V.createFramebuffer();this.copyTextureToTexture=function(U,et,pt=null,mt=null,at=0,Pt=null){Pt===null&&(at!==0?(Rl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pt=at,at=0):Pt=0);let zt,Ft,Xt,oe,de,se,Me,Oe,Qe;const Je=U.isCompressedTexture?U.mipmaps[Pt]:U.image;if(pt!==null)zt=pt.max.x-pt.min.x,Ft=pt.max.y-pt.min.y,Xt=pt.isBox3?pt.max.z-pt.min.z:1,oe=pt.min.x,de=pt.min.y,se=pt.isBox3?pt.min.z:0;else{const Jn=Math.pow(2,-at);zt=Math.floor(Je.width*Jn),Ft=Math.floor(Je.height*Jn),U.isDataArrayTexture?Xt=Je.depth:U.isData3DTexture?Xt=Math.floor(Je.depth*Jn):Xt=1,oe=0,de=0,se=0}mt!==null?(Me=mt.x,Oe=mt.y,Qe=mt.z):(Me=0,Oe=0,Qe=0);const Le=k.convert(et.format),$t=k.convert(et.type);let Xe;et.isData3DTexture?(ce.setTexture3D(et,0),Xe=V.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(ce.setTexture2DArray(et,0),Xe=V.TEXTURE_2D_ARRAY):(ce.setTexture2D(et,0),Xe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,et.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,et.unpackAlignment);const Te=V.getParameter(V.UNPACK_ROW_LENGTH),ze=V.getParameter(V.UNPACK_IMAGE_HEIGHT),la=V.getParameter(V.UNPACK_SKIP_PIXELS),Gn=V.getParameter(V.UNPACK_SKIP_ROWS),Ha=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Je.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Je.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,oe),V.pixelStorei(V.UNPACK_SKIP_ROWS,de),V.pixelStorei(V.UNPACK_SKIP_IMAGES,se);const He=U.isDataArrayTexture||U.isData3DTexture,hn=et.isDataArrayTexture||et.isData3DTexture;if(U.isDepthTexture){const Jn=Zt.get(U),Cn=Zt.get(et),On=Zt.get(Jn.__renderTarget),Eo=Zt.get(Cn.__renderTarget);Vt.bindFramebuffer(V.READ_FRAMEBUFFER,On.__webglFramebuffer),Vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Eo.__webglFramebuffer);for(let Se=0;Se<Xt;Se++)He&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.get(U).__webglTexture,at,se+Se),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.get(et).__webglTexture,Pt,Qe+Se)),V.blitFramebuffer(oe,de,zt,Ft,Me,Oe,zt,Ft,V.DEPTH_BUFFER_BIT,V.NEAREST);Vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(at!==0||U.isRenderTargetTexture||Zt.has(U)){const Jn=Zt.get(U),Cn=Zt.get(et);Vt.bindFramebuffer(V.READ_FRAMEBUFFER,Ll),Vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ol);for(let On=0;On<Xt;On++)He?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Jn.__webglTexture,at,se+On):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Jn.__webglTexture,at),hn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Cn.__webglTexture,Pt,Qe+On):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Cn.__webglTexture,Pt),at!==0?V.blitFramebuffer(oe,de,zt,Ft,Me,Oe,zt,Ft,V.COLOR_BUFFER_BIT,V.NEAREST):hn?V.copyTexSubImage3D(Xe,Pt,Me,Oe,Qe+On,oe,de,zt,Ft):V.copyTexSubImage2D(Xe,Pt,Me,Oe,oe,de,zt,Ft);Vt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else hn?U.isDataTexture||U.isData3DTexture?V.texSubImage3D(Xe,Pt,Me,Oe,Qe,zt,Ft,Xt,Le,$t,Je.data):et.isCompressedArrayTexture?V.compressedTexSubImage3D(Xe,Pt,Me,Oe,Qe,zt,Ft,Xt,Le,Je.data):V.texSubImage3D(Xe,Pt,Me,Oe,Qe,zt,Ft,Xt,Le,$t,Je):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pt,Me,Oe,zt,Ft,Le,$t,Je.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pt,Me,Oe,Je.width,Je.height,Le,Je.data):V.texSubImage2D(V.TEXTURE_2D,Pt,Me,Oe,zt,Ft,Le,$t,Je);V.pixelStorei(V.UNPACK_ROW_LENGTH,Te),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ze),V.pixelStorei(V.UNPACK_SKIP_PIXELS,la),V.pixelStorei(V.UNPACK_SKIP_ROWS,Gn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ha),Pt===0&&et.generateMipmaps&&V.generateMipmap(Xe),Vt.unbindTexture()},this.initRenderTarget=function(U){Zt.get(U).__webglFramebuffer===void 0&&ce.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ce.setTextureCube(U,0):U.isData3DTexture?ce.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ce.setTexture2DArray(U,0):ce.setTexture2D(U,0),Vt.unbindTexture()},this.resetState=function(){j=0,C=0,D=null,Vt.reset(),R.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ie._getUnpackColorSpace()}}const vv={type:"change"},em={type:"start"},ny={type:"end"},Eu=new Jp,yv=new vs,S2=Math.cos(70*YE.DEG2RAD),Tn=new ft,si=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6;class b2 extends LM{constructor(e,i=null){super(e,i),this.state=Ze.NONE,this.target=new ft,this.cursor=new ft,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lo.ROTATE,MIDDLE:lo.DOLLY,RIGHT:lo.PAN},this.touches={ONE:ro.ROTATE,TWO:ro.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ft,this._lastQuaternion=new ar,this._lastTargetPosition=new ft,this._quat=new ar().setFromUnitVectors(e.up,new ft(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new j_,this._sphericalDelta=new j_,this._scale=1,this._panOffset=new ft,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new ft,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M2.bind(this),this._onPointerDown=E2.bind(this),this._onPointerUp=T2.bind(this),this._onContextMenu=N2.bind(this),this._onMouseWheel=C2.bind(this),this._onKeyDown=w2.bind(this),this._onTouchStart=D2.bind(this),this._onTouchMove=U2.bind(this),this._onMouseDown=A2.bind(this),this._onMouseMove=R2.bind(this),this._interceptControlDown=L2.bind(this),this._interceptControlUp=O2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vv),this.update(),this.state=Ze.NONE}update(e=null){const i=this.object.position;Tn.copy(i).sub(this.target),Tn.applyQuaternion(this._quat),this._spherical.setFromVector3(Tn),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=si:r>Math.PI&&(r-=si),l<-Math.PI?l+=si:l>Math.PI&&(l-=si),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=d!=this._spherical.radius}if(Tn.setFromSpherical(this._spherical),Tn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const h=Tn.length();d=this._clampDistance(h*this._scale);const g=h-d;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),f=!!g}else if(this.object.isOrthographicCamera){const h=new ft(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=g!==this.object.zoom;const p=new ft(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(h),this.object.updateMatrixWorld(),d=Tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Eu.origin.copy(this.object.position),Eu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eu.direction))<S2?this.object.lookAt(this.target):(yv.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eu.intersectPlane(yv,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(vv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?si/60*this.autoRotateSpeed*e:si/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){Tn.setFromMatrixColumn(i,0),Tn.multiplyScalar(-e),this._panOffset.add(Tn)}_panUp(e,i){this.screenSpacePanning===!0?Tn.setFromMatrixColumn(i,1):(Tn.setFromMatrixColumn(i,0),Tn.crossVectors(this.object.up,Tn)),Tn.multiplyScalar(e),this._panOffset.add(Tn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Tn.copy(l).sub(this.target);let f=Tn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,d=r.width,h=r.height;this._mouse.x=l/d*2-1,this._mouse.y=-(f/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(si*this._rotateDelta.x/i.clientHeight),this._rotateUp(si*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(si*this._rotateDelta.x/i.clientHeight),this._rotateUp(si*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+i.x)*.5,h=(e.pageY+i.y)*.5;this._updateZoomParameters(d,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ge,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function E2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function M2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function T2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ny),this.state=Ze.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function A2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case lo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ze.DOLLY;break;case lo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ze.ROTATE}break;case lo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(em)}function R2(o){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function C2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(o.preventDefault(),this.dispatchEvent(em),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(ny))}function w2(o){this.enabled!==!1&&this._handleKeyDown(o)}function D2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case ro.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ze.TOUCH_ROTATE;break;case ro.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case ro.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ze.TOUCH_DOLLY_PAN;break;case ro.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(em)}function U2(o){switch(this._trackPointer(o),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ze.NONE}}function N2(o){this.enabled!==!1&&o.preventDefault()}function L2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Hp=()=>{};function iy(){Hp(),Hp=()=>{}}function P2(o,e,i){iy();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},l=new xM;l.background=new Ne(3423568);const f=new Ni(42,9/16,.1,100);let d;try{d=new y2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}d.setPixelRatio(Math.min(devicePixelRatio,2)),d.setSize(180,320),o.append(d.domElement);const h=new b2(f,d.domElement);h.target.set(0,1,0),h.enableDamping=!0,l.add(new RM(16777215,6713472,2.1));const g=new DM(16777215,2);g.position.set(4,7,5),l.add(g);const p=(_,z,O,N,F,P=l)=>{const L=new Ia(_,new MM({color:z}));return L.position.set(O,N,F),P.add(L),L};p(new Dl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,l.add(new NM(20,20,8884643,6712957));function v(_){const z=new Sl;l.add(z),p(new zu(.25,.65,4,8),_,0,1.03,0,z),p(new tm(.24,16,12),_,0,1.72,0,z);for(const O of[-.14,.14])p(new zu(.095,.48,4,8),_,O,.37,0,z);return p(new vo(.12,.09,.1),2435382,0,1.72,.22,z),z}const m=v(8829413),y=v(14984842);p(new Iu(.65,.65,.1,32),9205348,0,.85,0),p(new Iu(.08,.12,.8,16),7234397,0,.4,0);function b(_=!0){if(m.position.set(r.a,0,r.az),y.position.set(r.b,0,r.bz),m.lookAt(y.position.x,0,y.position.z),y.lookAt(m.position.x,0,m.position.z),_){const z=r.angle*Math.PI/180,O=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(z)*O,r.height,Math.cos(z)*O),h.target.set(0,1,0),h.update()}}b();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[_,z,O,N,F]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const P=document.createElement("label");P.textContent=z+" ";const L=document.createElement("span");L.textContent=r[_],P.append(L);const j=document.createElement("input");j.type="range",j.min=O,j.max=N,j.step=F,j.value=r[_],j.addEventListener("input",()=>{r[_]=Number(j.value),L.textContent=j.value,b(!["a","az","b","bz"].includes(_)),i()}),P.append(j),T.append(P)}o.parentElement.after(T);let w;function S(){w=requestAnimationFrame(S),h.update(),d.render(l,f)}S(),Hp=()=>{cancelAnimationFrame(w),h.dispose(),l.traverse(_=>{_.geometry?.dispose(),_.material&&_.material.dispose()}),d.dispose(),d.domElement.remove(),T.remove()}}const z2="https://www.googleapis.com/auth/drive.readonly",yl="https://www.googleapis.com/auth/drive",sn="https://www.googleapis.com/drive/v3/files",wa="jkai020.drive.session.v1",ay="jkai020.drive.workspace.v1";function Du(){try{return JSON.parse(localStorage.getItem(ay)||"{}")}catch{return{}}}function I2(o){try{localStorage.setItem(ay,JSON.stringify({...Du(),...o}))}catch{}}const Di={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function un(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function qn(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",l=await(await un(o,sn+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(l.files.length!==1||l.nextPageToken)throw new Error("Expected one "+i+" in folder");return l.files[0].id}function Da({token:o,id:e,video:i=!1}){const[r,l]=me.useState(""),[f,d]=me.useState("");return me.useEffect(()=>{let h=!0,g="";return l(""),d(""),e&&un(o,sn+"/"+encodeURIComponent(e)+"?alt=media").then(p=>p.blob()).then(p=>{h&&(g=URL.createObjectURL(p),l(g))}).catch(()=>{h&&d("Media access failed")}),()=>{h=!1,g&&URL.revokeObjectURL(g)}},[o,e]),e?f?B.createElement("small",null,f):r?i?B.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):B.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):B.createElement("small",null,"Loading media…"):B.createElement("small",null,"Drive backup pending")}const Sv=["characters","environments","props"];function bv(o){return o.startsWith("ENV")?"environments":o.startsWith("PRP")?"props":"characters"}async function Gp(o,e,i){if(!/^[\w-]+$/.test(e))throw new Error("Invalid folder ID");const r=[];let l="";do{const f="'"+e+"' in parents and trashed = false and mimeType = 'application/vnd.google-apps.folder'",d=new URLSearchParams({q:f,fields:"files(id,name),nextPageToken",pageSize:"100",orderBy:"name_natural"});l&&d.set("pageToken",l);const h=await(await un(o,sn+"?"+d)).json();r.push(...(h.files||[]).filter(g=>i.test(g.name))),l=h.nextPageToken||""}while(l);if(new Set(r.map(f=>f.name)).size!==r.length)throw new Error("Duplicate production folder names");return r}async function sy(o,e,i=!1){return Promise.all(e.map(async r=>{try{const l=await qn(o,r.id,"episode.json"),f=await(await un(o,sn+"/"+l+"?alt=media")).json();if(f.episode_id!==r.name||typeof f.title!="string"||!f.title.trim())throw new Error("Missing title or episode identity mismatch");return{...r,title:i?typeof f.series_title=="string"?f.series_title.trim():f.title.trim():typeof f.subtitle=="string"?f.subtitle.trim():void 0}}catch(l){return{...r,titleError:String(l)}}}))}async function B2(o,e){return Promise.all(e.map(async i=>{try{const r=await(await un(o,sn+"/"+i.id+"?fields=description")).json();if(typeof r.description=="string"&&r.description.trim())return{...i,title:r.description.trim()};const l=await qn(o,i.id,"episodes"),f=await Gp(o,l,/^EP\d+$/);if(!f.length)return{...i,titleError:"No episodes"};const h=(await sy(o,f,!0)).find(g=>g.title);return{...i,title:h?.title,titleError:h?void 0:"No readable episode title"}}catch(r){return{...i,titleError:String(r)}}}))}function F2({token:o,onSelect:e,onClose:i}){const[r,l]=me.useState([{id:"root",name:"My Drive"}]),[f,d]=me.useState([]),[h,g]=me.useState(!0),[p,v]=me.useState(""),[m,y]=me.useState(""),[b,T]=me.useState(""),[w,S]=me.useState(0),_=r[r.length-1];me.useEffect(()=>{let O=!0;g(!0),v(""),d([]),T(""),y("");async function N(){try{const F="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),P=await(await un(o,sn+"?"+new URLSearchParams({q:F,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();O&&(d(P.files||[]),T(P.nextPageToken||""))}catch(F){O&&v(String(F))}finally{O&&g(!1)}}return N(),()=>{O=!1}},[o,_.id,w]);async function z(){g(!0);try{const O="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),N=await(await un(o,sn+"?"+new URLSearchParams({q:O,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",pageToken:b,supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();d(F=>[...F,...N.files]),T(N.nextPageToken||"")}catch(O){v(String(O))}finally{g(!1)}}return B.createElement("section",{style:{...Di,marginTop:16},"aria-label":"Drive folder explorer"},B.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},B.createElement("h2",null,"Select workspace folder"),B.createElement("button",{disabled:h,onClick:i},"Close")),B.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},B.createElement("button",{disabled:h,onClick:()=>l([{id:"root",name:"My Drive"}])},"My Drive"),B.createElement("button",{disabled:h,onClick:()=>l([{id:"shared",name:"Shared with me"}])},"Shared with me"),B.createElement("button",{disabled:h||r.length===1,onClick:()=>l(O=>O.slice(0,-1))},"↑ Up")),B.createElement("p",{style:{overflowWrap:"anywhere"}},r.map(O=>O.name).join(" / ")),B.createElement("input",{"aria-label":"Filter folders",placeholder:"Filter loaded folders",value:m,onChange:O=>y(O.target.value)}),B.createElement("div",{style:{maxHeight:320,overflowY:"auto",display:"grid",gap:4,margin:"12px 0"}},f.filter(O=>O.name.toLowerCase().includes(m.toLowerCase())).map(O=>B.createElement("button",{key:O.id,disabled:h,style:{textAlign:"left",padding:12},onClick:()=>l(N=>[...N,O])},"📁 ",O.name," ›")),h&&B.createElement("p",null,"Loading folders…"),!h&&!f.length&&!p&&B.createElement("p",null,"No subfolders")),p&&B.createElement("p",{role:"alert"},p," ",B.createElement("button",{disabled:h,onClick:()=>S(O=>O+1)},"Retry")),b&&B.createElement("button",{disabled:h,onClick:z},"Load more"),B.createElement("p",null,"Select the Animation Studio folder, not an episode subfolder."),B.createElement("button",{disabled:h||_.id==="root"||_.id==="shared",onClick:()=>e(_.id)},"Use this folder"))}function H2({onEditor:o}){const[e,i]=me.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,l]=me.useState(()=>Du().folder||""),[f,d]=me.useState(()=>Du().series||"SER001"),[h,g]=me.useState(()=>Du().episode||"EP001"),[p,v]=me.useState([]),[m,y]=me.useState([]),[b,T]=me.useState([]),[w,S]=me.useState(""),[_,z]=me.useState("characters"),[O,N]=me.useState(!1),[F,P]=me.useState(!1),[L,j]=me.useState(""),[C,D]=me.useState(null),[q,X]=me.useState(""),[dt,bt]=me.useState(!1),[$,Z]=me.useState(!1),[tt,it]=me.useState(!1),[_t,vt]=me.useState(""),[wt,le]=me.useState(null),[Ee,G]=me.useState(""),St=me.useRef(void 0);me.useEffect(()=>{const A=document.createElement("script");return A.src="https://accounts.google.com/gsi/client",A.async=!0,A.onload=()=>bt(!0),A.onerror=()=>X("Google Identity Services failed to load"),document.head.appendChild(A),()=>{A.remove(),window.clearTimeout(St.current)}},[]),me.useEffect(()=>{try{const A=JSON.parse(sessionStorage.getItem(wa)||localStorage.getItem(wa)||"null");if(!A||A.clientId!==e.trim()||typeof A.token!="string"||A.expires<=Date.now()){sessionStorage.removeItem(wa),localStorage.removeItem(wa);return}j(A.token),it(A.writable===!0),St.current=window.setTimeout(()=>{nt(),X("Session expired; reconnect Google Drive")},A.expires-Date.now()),r.trim()?Ct(A.token):P(!0)}catch{try{sessionStorage.removeItem(wa),localStorage.removeItem(wa)}catch{}}},[]);function nt(){try{sessionStorage.removeItem(wa),localStorage.removeItem(wa)}catch{}P(!1),window.clearTimeout(St.current),j(""),D(null),it(!1),le(null),vt("")}function ct(A=!1){X(""),N(!0),A||nt();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:A?yl:z2,include_granted_scopes:A,callback:R=>{if(N(!1),R.error||!R.access_token){X(R.error||"Authorization failed");return}try{!A&&String(R.scope||"").split(" ").includes(yl)&&G("Google returned write access; session is tab-only. Reconnect with read-only access."),(String(R.scope||"").split(" ").includes(yl)?sessionStorage:localStorage).setItem(wa,JSON.stringify({token:R.access_token,expires:Date.now()+Math.max(0,(Number(R.expires_in)||3600)-30)*1e3,clientId:e.trim(),writable:String(R.scope||"").split(" ").includes(yl)}))}catch{}j(R.access_token),A||(r.trim()?Ct(R.access_token):P(!0)),it(String(R.scope||"").split(" ").includes(yl)),window.clearTimeout(St.current),St.current=window.setTimeout(()=>{nt(),X("Session expired; reconnect Google Drive")},Math.max(0,(Number(R.expires_in)||3600)-30)*1e3)},error_callback:()=>{N(!1),X("Google authorization cancelled or failed")}}).requestAccessToken({prompt:A?"consent":""})}catch(k){N(!1),X(String(k))}}async function Ct(A=L,k=r,R=f,Y=h){Z(!0),D(null),le(null),vt(""),X(""),v([]),y([]);let st=!1;try{let yt=k.trim().match(/\/folders\/([\w-]+)/)?.[1]||k.trim();if(!yt){P(!0);return}if(!/^[\w-]+$/.test(yt))throw new Error("Invalid workspace or episode ID");if((await(await un(A,sn+"/"+encodeURIComponent(yt)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");st=!0,l(yt),P(!1);const ht=await Gp(A,yt,/^SER\d+$/);v(await B2(A,ht));const Ut=ht.find(on=>on.name===R)||ht[0];if(!Ut)throw d(""),g(""),new Error("No series folders found");d(Ut.name);const kt=Ut.id,re=await qn(A,kt,"episodes"),Jt=await Gp(A,re,/^EP\d+$/);y(await sy(A,Jt));const ve=Jt.find(on=>on.name===Y)||Jt[0];if(!ve)throw g(""),new Error("No episode folders found");g(ve.name);const Ke=ve.id,gn=await qn(A,Ke,"episode.json"),Fa=await(await un(A,sn+"/"+gn+"?alt=media")).text(),rn=JSON.parse(Fa);if(!Array.isArray(rn.scenes)||!Array.isArray(rn.asset_refs)||typeof rn.title!="string")throw new Error("Invalid episode manifest");if(rn.series_id!==Ut.name||rn.episode_id!==ve.name)throw new Error("Episode identity mismatch");P(!1),l(yt),I2({folder:yt,series:Ut.name,episode:ve.name}),y(on=>on.map(En=>En.id===Ke?{...En,title:typeof rn.subtitle=="string"?rn.subtitle.trim():void 0,titleError:void 0}:En)),v(on=>on.map(En=>En.id===kt&&!En.title?{...En,title:rn.series_title||rn.title,titleError:void 0}:En)),D(rn),le({id:gn,ep:Ke,series:kt,original:Fa}),vt(JSON.stringify(rn,null,2))}catch(yt){String(yt).includes("Drive access failed: 401")?(nt(),X("Session expired; reconnect Google Drive")):(X(String(yt)),st||P(!0))}finally{Z(!1)}}function Nt(A){const k=JSON.parse(A);if(!C||k.series_id!==C.series_id||k.episode_id!==C.episode_id||typeof k.title!="string"||!Array.isArray(k.asset_refs)||!Array.isArray(k.scenes)||k.asset_refs.some(R=>!R||typeof R.id!="string")||k.scenes.some(R=>!R||typeof R.scene_id!="string"||!R.generation))throw new Error("Invalid manifest or episode identity mismatch");return k}async function Ot(A,k,R,Y){const st="'"+A+"' in parents and trashed = false and name = '"+k+"'",yt=await(await un(L,sn+"?"+new URLSearchParams({q:st,fields:"files(id),nextPageToken"}))).json();if(yt.files.length||yt.nextPageToken)throw new Error("File already exists: "+k);const gt="jkai_"+crypto.randomUUID(),ht=new Blob(["--"+gt+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify({name:k,parents:[A],description:Y}),`\r
--`+gt+`\r
Content-Type: `+(R.type||"application/octet-stream")+`\r
\r
`,R,`\r
--`+gt+`--\r
`]),Ut=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",{method:"POST",headers:{Authorization:"Bearer "+L,"Content-Type":"multipart/related; boundary="+gt},body:ht});if(!Ut.ok)throw new Error("Upload failed: "+Ut.status);return await Ut.json()}async function Dt(A,k){const R=await qn(A,k,"assets"),Y=[];for(const st of Sv){const yt=await qn(A,R,st);let gt="";do{const ht="'"+yt+"' in parents and trashed = false",Ut=new URLSearchParams({q:ht,fields:"files(id,name,description,mimeType),nextPageToken",pageSize:"100"});gt&&Ut.set("pageToken",gt);const kt=await(await un(A,sn+"?"+Ut)).json();for(const re of kt.files||[]){const Jt=re.name.match(/^((?:CHR|ENV|PRP)\d+)_asset_v(\d+)\.(png|jpe?g|webp)$/i);Jt&&bv(Jt[1])===st&&Y.push({id:re.id,name:re.name,kind:st,assetId:Jt[1],version:Number(Jt[2]),description:re.description||""})}gt=kt.nextPageToken||""}while(gt)}return Y}me.useEffect(()=>{let A=!0;return T([]),S(""),L&&wt?.series&&Dt(L,wt.series).then(k=>{A&&T(k)}).catch(k=>{A&&S(String(k))}),()=>{A=!1}},[L,wt?.series]);function Yt(A){try{if(!tt||C?.status==="approved")return;const k=Nt(_t),R=k.asset_refs.find(st=>st.id===A.assetId);if(R&&!window.confirm("Replace episode reference "+A.assetId+"?"))return;const Y={id:A.assetId,version:A.version,description:A.description,file_id:A.id,kind:A.kind};k.asset_refs=R?k.asset_refs.map(st=>st.id===A.assetId?Y:st):[...k.asset_refs,Y],vt(JSON.stringify(k,null,2)),G("Reference staged. Save manifest to apply.")}catch(k){X(String(k))}}async function fe(A){if(!wt||!tt||$)return;const k=_==="characters"?"CHR":_==="environments"?"ENV":"PRP",R=window.prompt("Asset ID",k+"001");if(!R)return;if(!new RegExp("^"+k+"[0-9]{3,}$").test(R)){X("Invalid asset ID");return}const Y=window.prompt("Version","1");if(!Y)return;const st=Number(Y);if(!Number.isSafeInteger(st)||st<1){X("Invalid version");return}const yt=window.prompt("Asset description");if(yt===null)return;const gt=A.name.split(".").pop()?.toLowerCase()||"";if(!["png","jpg","jpeg","webp"].includes(gt)||A.size>50*1024*1024){X("Image required, maximum 50 MB");return}if(window.confirm("Register "+R+" v"+st+" in series library?")){Z(!0),X(""),G("");try{const ht=await qn(L,await qn(L,wt.series,"assets"),_),Ut=R+"_asset_v"+String(st).padStart(3,"0")+"."+gt;if((await Dt(L,wt.series)).some(ve=>ve.assetId===R&&ve.version===st))throw new Error("Asset version already exists");const re=await Ot(ht,Ut,A,yt),Jt=await(await un(L,sn+"/"+re.id+"?fields=id,size,parents")).json();if(Number(Jt.size)!==A.size||!Jt.parents?.includes(ht))throw new Error("Asset verification failed");T(await Dt(L,wt.series)),G("Asset registered in series library. Attach it to the episode if needed.")}catch(ht){X(String(ht))}finally{Z(!1)}}}async function Be(A,k,R){const Y="'"+A+"' in parents and trashed = false and name = '"+k+"'",st=await(await un(L,sn+"?"+new URLSearchParams({q:Y,fields:"files(id,mimeType),nextPageToken"}))).json();if(st.files.length||st.nextPageToken)throw new Error("Already exists: "+k);const yt=await fetch(sn+"?fields=id,name,parents",{method:"POST",headers:{Authorization:"Bearer "+L,"Content-Type":"application/json"},body:JSON.stringify({name:k,parents:[A],description:R,mimeType:"application/vnd.google-apps.folder"})});if(!yt.ok)throw new Error("Folder creation failed: "+yt.status);const gt=await yt.json();if(!gt.id||!gt.parents?.includes(A))throw new Error("Folder verification failed: "+k);return gt.id}async function V(A){if(!tt||$||!L)return;const k=r.trim().match(/\/folders\/([\w-]+)/)?.[1]||r.trim();if(!/^[\w-]+$/.test(k)){X("Select a workspace first");return}if(wt&&_t!==JSON.stringify(JSON.parse(wt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?"))return;const R=A?window.prompt("New series ID (e.g. SER002)","SER002"):f;if(!R)return;if(!/^SER\d{3,}$/.test(R)){X("Use SER followed by at least three digits");return}const Y=window.prompt("New episode ID (e.g. EP001)",A?"EP001":"EP002");if(!Y)return;if(!/^EP\d{3,}$/.test(Y)){X("Use EP followed by at least three digits");return}const st=A?window.prompt("Series title"):null;if(A&&!st?.trim())return;const yt=window.prompt("Episode subtitle (optional)","");if(yt===null)return;const gt=st?.trim()||p.find(Ut=>Ut.name===R)?.title||R;if(!window.confirm("Create "+R+"/"+Y+" in Google Drive?"))return;Z(!0),X(""),G("");const ht=[];try{if((await(await un(L,sn+"/"+k+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Invalid workspace");const kt=async(rn,on)=>{const En=await Be(rn,on);return ht.push(on),En};let re,Jt;if(A){re=await Be(k,R,st?.trim()),ht.push(R);const rn=await kt(re,"assets");for(const on of["characters","environments","props","voices"])await kt(rn,on);Jt=await kt(re,"episodes"),await Ot(re,"world-bible.md",new Blob([`# World bible
`],{type:"text/markdown"})),ht.push("world-bible.md")}else re=await qn(L,k,R),Jt=await qn(L,re,"episodes");const ve=await kt(Jt,Y);for(const rn of["previz","shots","audio","final"])await kt(ve,rn);await Ot(ve,"script.md",new Blob(["# "+gt.trim()+`
`],{type:"text/markdown"})),ht.push("script.md");const Ke=JSON.stringify({series_id:R,episode_id:Y,title:gt.trim(),series_title:gt.trim(),subtitle:yt.trim()||null,version:1,status:"draft",duration_sec:null,aspect_ratio:"9:16",fps:24,updated_at:new Date().toISOString(),drive_folder_id:ve,asset_refs:[],scenes:[],review_notes:null},null,2),gn=await Ot(ve,"episode.json",new Blob([Ke],{type:"application/json"}));if(ht.push("episode.json"),await(await un(L,sn+"/"+gn.id+"?alt=media")).text()!==Ke)throw new Error("Manifest readback mismatch");await Ct(L,k,R,Y),G("Created and verified "+R+"/"+Y)}catch(Ut){X(String(Ut)+(ht.length?" — Partial creation retained: "+ht.join(", ")+". Inspect Drive before retrying.":""))}finally{Z(!1)}}function ae(A){return A.scenes.map(k=>({scene_id:k.scene_id,shot_id:k.shot_id,file_id:k.generation?.output_file_id,version:k.generation?.version??null,previz_file_id:k.previz?.file_id}))}function Qt(A){return A.scenes.length>0&&A.scenes.every(k=>I(k)&&k.generation?.status==="approved"&&k.generation?.output_file_id&&k.generation.previz_file_id===k.previz.file_id)}let Gt=C;try{tt&&C&&(Gt=Nt(_t))}catch{}async function Vt(A){if(!(!wt||!tt||$||C?.status==="approved")){Z(!0),X(""),G("");try{const k=Nt(_t),R=JSON.parse(wt.original);if(!Qt(k)||!Qt(R)||JSON.stringify(ae(k))!==JSON.stringify(ae(R)))throw new Error("Save all approved scene videos in final order first");if(k.final?.status==="approved")throw new Error("Approved final is locked");if(!/\.mp4$/i.test(A.name)||A.size>50*1024*1024)throw new Error("MP4 required, maximum 50 MB");const Y=k.final||{},st=Number(Y.version||0)+1,yt=k.episode_id+"_final_v"+String(st).padStart(3,"0")+".mp4";if(!/^[A-Za-z0-9_-]+\.mp4$/.test(yt))throw new Error("Invalid episode ID");if(!window.confirm("Archive "+yt+"?"))return;const gt=await qn(L,wt.ep,"final"),ht=await Ot(gt,yt,A),Ut=await(await un(L,sn+"/"+ht.id+"?fields=id,size,parents")).json();if(Number(Ut.size)!==A.size||!Ut.parents?.includes(gt))throw new Error("Final upload verification failed");k.final={version:st,status:"review",file_id:ht.id,input_refs:ae(k),review_notes:null,history:[...Y.history||[],...Y.file_id?[{...Y,history:void 0}]:[]]},vt(JSON.stringify(k,null,2)),G("Final archived. Save manifest to register.")}catch(k){X(String(k))}finally{Z(!1)}}}function Fe(A){try{if(!tt||$||C?.status==="approved")return;const k=Nt(_t);if(!k.final||k.final.status==="approved")return;k.final.review_notes=A,vt(JSON.stringify(k,null,2))}catch(k){X(String(k))}}function Zt(){try{if(!wt||!tt||$||C?.status==="approved")return;const A=Nt(_t),k=JSON.parse(wt.original);if(!Qt(A)||!A.final?.file_id||k.final?.file_id!==A.final.file_id||JSON.stringify(A.final.input_refs)!==JSON.stringify(ae(A))||JSON.stringify(ae(k))!==JSON.stringify(ae(A)))throw new Error("Save final and matching approved scene inputs before approval");if(!window.confirm("Confirm final playback, audio, format and continuity reviewed? Approve episode on next save?"))return;A.final.status="approved",A.status="approved",vt(JSON.stringify(A,null,2)),G("Approval staged. Save manifest to complete episode.")}catch(A){X(String(A))}}function ce(){try{const A=tt?Nt(_t):C;if(!A||!Qt(A))throw new Error("All scenes need approved matching videos");const k=JSON.stringify({series_id:A.series_id,episode_id:A.episode_id,aspect_ratio:A.aspect_ratio,fps:A.fps,duration_sec:A.duration_sec,shots:ae(A)},null,2),R=URL.createObjectURL(new Blob([k],{type:"application/json"})),Y=document.createElement("a");Y.href=R,Y.download=A.episode_id+"_edit_plan.json",Y.click(),setTimeout(()=>URL.revokeObjectURL(R),1e3)}catch(A){X(String(A))}}function I(A){return A?.previz?.status==="approved"&&!!A.previz.file_id}function M(A,k){try{if(!tt||$||C?.status==="approved")return;const R=Nt(_t),Y=R.scenes[A];if(!Y||Y.status==="approved"||Y.generation?.status==="approved")return;const st=Y.generation||{};if(k.status==="approved"){if(!I(Y)||!st.output_file_id||st.previz_file_id!==Y.previz.file_id)throw new Error("Approved matching previz and archived video required");if(!window.confirm("Confirm you reviewed and approve this video?"))return}Y.generation={...st,...k},vt(JSON.stringify(R,null,2))}catch(R){X(String(R))}}async function ot(A,k){if(!(!wt||!tt||$||C?.status==="approved")){Z(!0),X(""),G("");try{const R=Nt(_t),Y=R.scenes[A];if(!Y||Y.status==="approved"||Y.generation?.status==="approved"||!I(Y))throw new Error("Approved previz required; approved video is locked");const st=JSON.parse(wt.original).scenes.find(ve=>ve.scene_id===Y.scene_id&&ve.shot_id===Y.shot_id);if(!I(st)||st.previz.file_id!==Y.previz.file_id)throw new Error("Save approved previz first");if(!/\.mp4$/i.test(k.name)||k.size>50*1024*1024)throw new Error("MP4 required, maximum 50 MB");const yt=R.episode_id+"_"+Y.scene_id+"_"+Y.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(yt))throw new Error("Invalid shot ID");const gt=Y.generation||{},ht=Number(gt.version||(gt.output_file_id?1:0))+1,Ut=yt+"_video_v"+String(ht).padStart(3,"0")+".mp4";if(!window.confirm("Archive "+Ut+"?"))return;const kt=await qn(L,wt.ep,"shots"),re=await Ot(kt,Ut,k),Jt=await(await un(L,sn+"/"+re.id+"?fields=id,size,parents")).json();if(Number(Jt.size)!==k.size||!Jt.parents?.includes(kt))throw new Error("Video upload verification failed");Y.generation={...gt,version:ht,status:"review",output_file_id:re.id,previz_file_id:Y.previz.file_id,history:[...Array.isArray(gt.history)?gt.history:[],...gt.output_file_id?[{...gt,history:void 0}]:[]]},vt(JSON.stringify(R,null,2)),G("Video archived. Save storyboard to register.")}catch(R){X(String(R))}finally{Z(!1)}}}function Tt(A){try{if(!tt||$||C?.status==="approved")return;const k=Nt(_t),R=k.scenes[A];if(!R||R.status==="approved"||!R.generation?.output_file_id||!window.confirm("Start new video revision and retain previous output?"))return;const Y=R.generation;R.generation={...Y,version:Y.version||1,status:"draft",request_id:null,seed:null,output_file_id:null,previz_file_id:null,review_notes:null,history:[...Y.history||[],{...Y,history:void 0}]},vt(JSON.stringify(k,null,2))}catch(k){X(String(k))}}async function Rt(A,k){if(!(!wt||!tt||$||C?.status==="approved")){Z(!0),X(""),G("");try{const R=Nt(_t),Y=R.scenes[A];if(!Y||Y.status==="approved"||Y.previz?.status==="approved")throw new Error("Approved scene or previz is locked");if(!/\.mp4$/i.test(k.name)||k.size>50*1024*1024)throw new Error("MP4 required, maximum 50 MB");const st=R.episode_id+"_"+Y.scene_id+"_"+Y.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(st))throw new Error("Invalid shot ID");const yt=Y.previz||{},gt=Number(yt.version||0)+1,ht=st+"_previz_v"+String(gt).padStart(3,"0")+".mp4";if(!window.confirm("Archive "+ht+"?"))return;const Ut=await qn(L,wt.ep,"previz"),kt=await Ot(Ut,ht,k),re=await(await un(L,sn+"/"+kt.id+"?fields=id,size,parents")).json();if(Number(re.size)!==k.size||!re.parents?.includes(Ut))throw new Error("Previz upload verification failed");Y.previz={...yt,version:gt,status:"review",file_id:kt.id,review_notes:null,history:[...Array.isArray(yt.history)?yt.history:[],...yt.file_id?[{...yt,history:void 0}]:[]]},vt(JSON.stringify(R,null,2)),G("Previz archived. Save storyboard to register.")}catch(R){X(String(R))}finally{Z(!1)}}}function xt(A,k){try{if(!tt||$||C?.status==="approved")return;const R=Nt(_t),Y=R.scenes[A];if(!Y||Y.status==="approved"||Y.previz?.status==="approved")return;const st=Y.previz||{project_id:null,revision_id:null,artifact_id:null,file_id:null,version:0,status:"draft"};if(k.status==="approved"&&(!st.file_id||!st.project_id||!st.revision_id||!st.artifact_id))throw new Error("Archive MP4 and enter Sceneplane project, revision and artifact IDs before approval");if(k.status==="approved"&&!window.confirm("Confirm you reviewed the archived previz and approve it?"))return;Y.previz={...st,...k},vt(JSON.stringify(R,null,2))}catch(R){X(String(R))}}function Wt(A){try{if(!tt||$||C?.status==="approved")return;const k=Nt(_t),R=k.scenes[A];if(!R||R.status==="approved"||R.previz?.status!=="approved"||!window.confirm("Start a new previz revision? Approved record will be retained."))return;const Y=R.previz;R.previz={project_id:null,revision_id:null,artifact_id:null,file_id:null,version:Y.version||1,status:"draft",history:[...Y.history||[],{...Y,history:void 0}]},vt(JSON.stringify(k,null,2))}catch(k){X(String(k))}}function It(A,k){try{if(!tt||$||C?.status==="approved")return;const R=Nt(_t),Y=R.scenes[A];if(!Y||Y.status==="approved")return;Object.assign(Y,k),R.duration_sec=R.scenes.length?R.scenes.reduce((st,yt)=>st+Number(yt.duration_sec||0),0):null,vt(JSON.stringify(R,null,2))}catch(R){X(String(R))}}function te(){try{if(!tt||$||C?.status==="approved")return;const A=Nt(_t),k=Math.max(0,...A.scenes.map(Y=>Number(String(Y.scene_id).match(/^SC(\d+)$/)?.[1]||0)))+1,R="SC"+String(k).padStart(3,"0");A.scenes.push({scene_id:R,shot_id:"SH001",version:1,status:"draft",duration_sec:5,action:"",emotion:null,camera:null,dialogue:null,continuity:null,asset_refs:[],previz:null,generation:{model:null,endpoint:null,prompt:null,seed:null,request_id:null,input_refs:[],output_file_id:null},review_notes:null}),A.duration_sec=A.scenes.reduce((Y,st)=>Y+Number(st.duration_sec||0),0),vt(JSON.stringify(A,null,2))}catch(A){X(String(A))}}function Kt(A,k){try{if(!tt||$||C?.status==="approved")return;const R=Nt(_t),Y=A+k;if(Y<0||Y>=R.scenes.length||R.scenes[A].status==="approved"||R.scenes[Y].status==="approved")return;[R.scenes[A],R.scenes[Y]]=[R.scenes[Y],R.scenes[A]],vt(JSON.stringify(R,null,2))}catch(R){X(String(R))}}let At=C?.scenes||[],Lt=!0;try{tt&&C&&(At=Nt(_t).scenes)}catch{Lt=!1}async function ne(){if(!(!wt||!tt||$)){Z(!0),X(""),G("");try{const A=Nt(_t),k=await(await un(L,sn+"/"+wt.id+"?alt=media")).text();if(k!==wt.original)throw new Error("Manifest changed remotely; reload before saving");if(C?.status==="approved")throw new Error("Approved manifest cannot be overwritten");if(!window.confirm("Create a backup and save this episode manifest?"))return;const R=new Date().toISOString().replace(/[^0-9]/g,"");if(await Ot(wt.ep,"episode.backup."+R+".json",new Blob([k],{type:"application/json"})),await(await un(L,sn+"/"+wt.id+"?alt=media")).text()!==k)throw new Error("Concurrent change detected; backup retained");A.version=Math.max(Number(A.version)||0,Number(JSON.parse(k).version)||0)+1,A.updated_at=new Date().toISOString();const st=JSON.stringify(A,null,2),yt=await fetch("https://www.googleapis.com/upload/drive/v3/files/"+wt.id+"?uploadType=media",{method:"PATCH",headers:{Authorization:"Bearer "+L,"Content-Type":"application/json"},body:st});if(!yt.ok)throw new Error("Save failed: "+yt.status);const gt=await(await un(L,sn+"/"+wt.id+"?alt=media")).text();if(gt!==st)throw new Error("Save readback mismatch");le({...wt,original:gt}),D(A),y(ht=>ht.map(Ut=>Ut.id===wt.ep?{...Ut,title:A.subtitle||void 0}:Ut)),vt(st),G("Manifest saved and verified")}catch(A){X(String(A))}finally{Z(!1)}}}async function ie(A,k,R){if(!(!wt||!tt||$)){Z(!0),X(""),G("");try{const Y=Nt(_t),st=A==="asset"?Y.asset_refs.find(Jt=>Jt.id===C?.asset_refs[k]?.id):Y.scenes.find(Jt=>Jt.scene_id===C?.scenes[k]?.scene_id&&Jt.shot_id===C?.scenes[k]?.shot_id);if(!st)throw new Error("Invalid target");A==="previz"&&st.previz;const yt=R.name.split(".").pop()?.toLowerCase()||"";if(A==="asset"?!["png","jpg","jpeg","webp"].includes(yt):yt!=="mp4")throw new Error("Unsupported file extension");const gt=A==="asset"?st.id:st.scene_id+"_"+st.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(gt))throw new Error("Invalid asset ID");if(R.size>50*1024*1024)throw new Error("Initial upload limit: 50 MB");const ht=A==="asset"?await qn(L,await qn(L,wt.series,"assets"),bv(st.id)):await qn(L,wt.ep,A==="shot"?"shots":"previz"),Ut=gt+"_"+A+"_v"+String(st.version||1).padStart(3,"0")+"."+yt;if(!window.confirm("Upload "+Ut+" to Drive?"))return;const kt=await Ot(ht,Ut,R),re=await(await un(L,sn+"/"+kt.id+"?fields=id,size,parents")).json();if(Number(re.size)!==R.size||!re.parents?.includes(ht))throw new Error("Upload verification failed");A==="asset"&&(st.file_id=kt.id),vt(JSON.stringify(Y,null,2)),G("Media uploaded. Save manifest to register the file ID.")}catch(Y){X(String(Y))}finally{Z(!1)}}}return B.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},B.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},B.createElement("strong",null,"JKAI020 · Animation Studio"),B.createElement("button",{disabled:$,onClick:o},"Local 3D sandbox")),B.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},B.createElement("h1",null,"Google Drive Studio"),B.createElement("small",null,"Workspace final editing · v0.14"),B.createElement("div",{style:Di},L?B.createElement(B.Fragment,null,B.createElement("label",null,"Animation Studio folder URL or ID",B.createElement("input",{disabled:$,value:r,onChange:A=>{l(A.target.value),D(null),le(null),vt("")}})),B.createElement("button",{disabled:$||O,onClick:()=>P(!0)},"Browse Drive folders"),B.createElement("div",{style:{display:"flex",gap:12,flexWrap:"wrap"}},B.createElement("label",null,"Series",B.createElement("select",{disabled:$||!p.length,value:f,onChange:A=>{wt&&_t!==JSON.stringify(JSON.parse(wt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Ct(L,r,A.target.value,"")}},B.createElement("option",{value:"",disabled:!0},"Select series"),p.map(A=>B.createElement("option",{key:A.id,value:A.name},A.name,A.title?" · "+A.title:" · Title unavailable")))),B.createElement("label",null,"Episode",B.createElement("select",{disabled:$||!m.length,value:h,onChange:A=>{wt&&_t!==JSON.stringify(JSON.parse(wt.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Ct(L,r,f,A.target.value)}},B.createElement("option",{value:"",disabled:!0},"Select episode"),m.map(A=>B.createElement("option",{key:A.id,value:A.name},A.name,A.title?" · "+A.title:""))))),B.createElement("button",{disabled:$||O,onClick:()=>Ct()},$?"Loading…":"Load / refresh production")," ",B.createElement("button",{disabled:$,onClick:()=>{window.google.accounts.oauth2.revoke(L,()=>{}),nt()}},"Disconnect")):B.createElement(B.Fragment,null,B.createElement("label",null,"Google OAuth client ID",B.createElement("input",{value:e,onChange:A=>i(A.target.value),placeholder:"…apps.googleusercontent.com"})),B.createElement("button",{disabled:O||!dt||!e.trim(),onClick:()=>ct(!1)},O?"Connecting…":"Connect Google Drive")),L&&tt&&B.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},B.createElement("button",{disabled:$||!r.trim(),onClick:()=>V(!0)},"New series + episode"),B.createElement("button",{disabled:$||!p.some(A=>A.name===f),onClick:()=>V(!1)},"New episode")),L&&!tt&&B.createElement("button",{disabled:$,onClick:()=>ct(!0)},"Enable Drive editing"),L&&[...p,...m].some(A=>A.titleError)&&B.createElement("details",null,B.createElement("summary",null,"Title lookup diagnostics"),[...p,...m].filter(A=>A.titleError).map(A=>B.createElement("p",{key:A.id},A.name,": ",A.titleError))),B.createElement("p",null,tt?"Drive editing enabled":"Read-only Drive access",". No production data bundled with this website."),Ee&&B.createElement("p",{role:"status"},Ee),q&&B.createElement("p",{role:"alert"},q)),L&&F&&B.createElement(F2,{token:L,onClose:()=>P(!1),onSelect:A=>{l(A),P(!1),Ct(L,A)}}),L&&C&&B.createElement(B.Fragment,null,B.createElement("h1",null,C.title,C.subtitle?" · "+C.subtitle:""),B.createElement("p",null,C.series_id," / ",C.episode_id," · ",C.duration_sec===null?"Duration TBD":C.duration_sec+"s"," · ",C.aspect_ratio," · ",C.status),tt&&B.createElement("section",{style:Di},B.createElement("h2",null,"Manifest Import / Save"),B.createElement("input",{type:"file",accept:".json,application/json,text/plain",disabled:$,onChange:async A=>{try{const k=A.target.files?.[0];if(k){const R=await k.text();Nt(R),vt(R),X("")}}catch(k){X(String(k))}}}),B.createElement("textarea",{style:{width:"100%",minHeight:220,fontFamily:"monospace"},disabled:$,value:_t,onChange:A=>vt(A.target.value)}),B.createElement("button",{disabled:$||!wt,onClick:ne},"Save manifest to Drive")),B.createElement("section",{style:Di},B.createElement("h2",null,"Series asset library"),B.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},Sv.map(A=>B.createElement("button",{key:A,disabled:$,"aria-pressed":_===A,onClick:()=>z(A)},A))),w&&B.createElement("p",{role:"alert"},w),tt&&B.createElement("label",null,"Register reference image",B.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:$,onChange:A=>{const k=A.target.files?.[0];A.target.value="",k&&fe(k)}})),B.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}},b.filter(A=>A.kind===_).map(A=>B.createElement("article",{key:A.id,style:Di},B.createElement("strong",null,A.assetId," · v",A.version),B.createElement(Da,{token:L,id:A.id}),B.createElement("p",null,A.description),tt&&B.createElement("button",{disabled:$||C.status==="approved",onClick:()=>Yt(A)},"Use in episode")))),!b.some(A=>A.kind===_)&&B.createElement("p",null,"No registered reference images in this category.")),B.createElement("h2",null,"Episode asset references"),B.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},C.asset_refs.map((A,k)=>B.createElement("article",{key:A.id,style:Di},B.createElement("h3",null,A.id),B.createElement(Da,{token:L,id:A.file_id}),B.createElement("p",null,A.description),tt&&B.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:$,onChange:R=>{const Y=R.target.files?.[0];Y&&ie("asset",k,Y)}})))),B.createElement("section",{style:{...Di,marginTop:16}},B.createElement("h2",null,"Storyboard / Scene planning"),tt&&B.createElement("label",null,"Episode subtitle (optional)",B.createElement("input",{disabled:$||!Lt||C.status==="approved",value:(()=>{try{return Nt(_t).subtitle||""}catch{return C.subtitle||""}})(),onChange:A=>{try{const k=Nt(_t);k.subtitle=A.target.value||null,vt(JSON.stringify(k,null,2))}catch(k){X(String(k))}}})),B.createElement("p",null,At.length," scenes · ",At.reduce((A,k)=>A+Number(k.duration_sec||0),0),"s planned"),!Lt&&B.createElement("p",{role:"alert"},"Fix manifest JSON before editing storyboard."),tt&&B.createElement("button",{disabled:$||!Lt||C.status==="approved",onClick:te},"+ Add scene"),At.map((A,k)=>{const R=$||!tt||!Lt||C.status==="approved"||A.status==="approved";return B.createElement("article",{key:A.scene_id+"_"+(A.shot_id||k),style:{...Di,marginTop:12}},B.createElement("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}},B.createElement("strong",null,A.scene_id," / ",A.shot_id||"SH001"),B.createElement("small",null,A.status),tt&&B.createElement(B.Fragment,null,B.createElement("button",{disabled:R||k===0||At[k-1]?.status==="approved",onClick:()=>Kt(k,-1)},"↑"),B.createElement("button",{disabled:R||k===At.length-1||At[k+1]?.status==="approved",onClick:()=>Kt(k,1)},"↓"))),B.createElement("label",null,"Duration (seconds)",B.createElement("input",{type:"number",min:"1",max:"600",step:"1",disabled:R,value:A.duration_sec??"",onChange:Y=>{const st=Number(Y.target.value);Number.isInteger(st)&&st>=1&&st<=600&&It(k,{duration_sec:st})}})),["action","emotion","camera","dialogue","continuity","review_notes"].map(Y=>B.createElement("label",{key:Y,style:{display:"block",marginTop:8}},Y,B.createElement("textarea",{style:{width:"100%",minHeight:48},disabled:R,value:typeof A[Y]=="string"?A[Y]:A[Y]==null?"":JSON.stringify(A[Y]),onChange:st=>It(k,{[Y]:st.target.value})}))),B.createElement("section",{style:{...Di,marginTop:12}},B.createElement("h3",null,"Sceneplane 3D Previz"),B.createElement("p",null,A.previz?.status||"Not reviewed"," · ",A.previz?.file_id?"MP4 archived":"MP4 required"," · v",A.previz?.version||0),B.createElement(Da,{token:L,id:A.previz?.file_id||null,video:!0}),["project_id","revision_id","artifact_id","review_notes"].map(Y=>B.createElement("label",{key:Y,style:{display:"block"}},Y,B.createElement("input",{disabled:R||A.previz?.status==="approved",value:A.previz?.[Y]||"",onChange:st=>xt(k,{[Y]:st.target.value||null})}))),tt&&B.createElement(B.Fragment,null,B.createElement("label",null,"Archive Sceneplane MP4",B.createElement("input",{type:"file",accept:"video/mp4",disabled:R||A.previz?.status==="approved",onChange:Y=>{const st=Y.target.files?.[0];Y.target.value="",st&&Rt(k,st)}})),B.createElement("button",{disabled:R||!A.previz?.file_id||A.previz?.status==="approved",onClick:()=>xt(k,{status:"review"})},"Review pending"),B.createElement("button",{disabled:R||!A.previz?.file_id||A.previz?.status==="approved",onClick:()=>xt(k,{status:"approved"})},"Approve previz"),B.createElement("button",{disabled:R||A.previz?.status!=="approved",onClick:()=>Wt(k)},"New revision")),A.previz?.history?.length>0&&B.createElement("details",null,B.createElement("summary",null,"Previous revisions"),A.previz.history.map((Y,st)=>B.createElement("div",{key:st},B.createElement("p",null,"v",Y.version||"?"," · ",Y.status||"Unknown"),B.createElement(Da,{token:L,id:Y.file_id||null,video:!0})))),B.createElement("p",null,A.previz?.status==="approved"&&A.previz?.file_id?"Previz approved — save before rendering":"Final generation requires approved previz")),B.createElement("section",{style:{...Di,marginTop:12}},B.createElement("h3",null,"Seedance AI video"),B.createElement("p",null,A.generation?.status||"Not reviewed"," · v",A.generation?.version||0," · ",I(A)?"Previz ready":"Approved previz required"),B.createElement(Da,{token:L,id:A.generation?.output_file_id||null,video:!0}),["model","endpoint","prompt","request_id","seed","review_notes"].map(Y=>B.createElement("label",{key:Y,style:{display:"block"}},Y,B.createElement("textarea",{style:{width:"100%",minHeight:40},disabled:R||A.generation?.status==="approved",value:A.generation?.[Y]??"",onChange:st=>M(k,{[Y]:Y==="seed"?st.target.value===""?null:Number(st.target.value):st.target.value||null})}))),tt&&B.createElement(B.Fragment,null,B.createElement("label",null,"Archive generated MP4",B.createElement("input",{type:"file",accept:"video/mp4",disabled:R||!I(A)||A.generation?.status==="approved",onChange:Y=>{const st=Y.target.files?.[0];Y.target.value="",st&&ot(k,st)}})),B.createElement("button",{disabled:R||!I(A)||!A.generation?.output_file_id||A.generation?.status==="approved",onClick:()=>M(k,{status:"approved"})},"Approve video"),B.createElement("button",{disabled:R||!A.generation?.output_file_id,onClick:()=>Tt(k)},"New video revision")),A.generation?.history?.length>0&&B.createElement("details",null,B.createElement("summary",null,"Previous video revisions"),A.generation.history.map((Y,st)=>B.createElement("div",{key:st},B.createElement("p",null,"v",Y.version||"?"," · ",Y.status||"Unknown"),B.createElement(Da,{token:L,id:Y.output_file_id||null,video:!0}))))))}),tt&&B.createElement("button",{disabled:$||!Lt||C.status==="approved",onClick:ne},"Save storyboard to Drive")),B.createElement("section",{style:{...Di,marginTop:16}},B.createElement("h2",null,"Final editing / Episode review"),B.createElement("p",null,Gt?.scenes?.filter(A=>I(A)&&A.generation?.status==="approved"&&A.generation?.output_file_id&&A.generation.previz_file_id===A.previz.file_id).length||0," / ",Gt?.scenes?.length||0," approved shots"),B.createElement("ol",null,Gt?.scenes?.map((A,k)=>B.createElement("li",{key:k},A.scene_id," / ",A.shot_id," · ",A.duration_sec,"s · ",A.generation?.status||"Not reviewed"))),B.createElement("button",{disabled:!Lt||!Gt||!Qt(Gt),onClick:ce},"Download edit plan JSON"),B.createElement("p",null,"Join approved clips externally in this order, then archive the final MP4."),B.createElement(Da,{token:L,id:Gt?.final?.file_id||null,video:!0}),B.createElement("p",null,"Final v",Gt?.final?.version||0," · ",Gt?.final?.status||"Not archived"),tt&&B.createElement(B.Fragment,null,B.createElement("label",null,"Archive final MP4",B.createElement("input",{type:"file",accept:"video/mp4",disabled:$||!Lt||!Gt||!Qt(Gt)||C.status==="approved"||Gt?.final?.status==="approved",onChange:A=>{const k=A.target.files?.[0];A.target.value="",k&&Vt(k)}})),B.createElement("label",null,"Final review notes",B.createElement("textarea",{style:{width:"100%"},disabled:$||!Gt?.final||C.status==="approved"||Gt?.final?.status==="approved",value:Gt?.final?.review_notes||"",onChange:A=>Fe(A.target.value)})),B.createElement("button",{disabled:$||!Lt||!Gt?.final?.file_id||C.status==="approved"||Gt?.final?.status==="approved",onClick:Zt},"Approve final episode"),B.createElement("button",{disabled:$||!Lt||C.status==="approved",onClick:ne},"Save final manifest")),Gt?.final?.history?.length>0&&B.createElement("details",null,B.createElement("summary",null,"Previous final versions"),Gt.final.history.map((A,k)=>B.createElement("div",{key:k},"v",A.version,B.createElement(Da,{token:L,id:A.file_id||null,video:!0}))))),B.createElement("h2",null,"Saved scene media"),B.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},C.scenes.map((A,k)=>B.createElement("article",{key:A.scene_id,style:Di},B.createElement("h3",null,A.scene_id),B.createElement(Da,{token:L,id:A.generation?.output_file_id||null,video:!0}),B.createElement("p",null,A.action),B.createElement("p",null,A.duration_sec,"s · ",A.status),B.createElement("p",null,A.previz?"Previz registered":"Previz missing")))))))}const G2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function V2({shot:o,onSave:e,identity:i}){const r=me.useRef(null),l=me.useRef({shot:o,onSave:e});return l.current={shot:o,onSave:e},me.useEffect(()=>{const f=structuredClone(l.current.shot);return P2(r.current,f,()=>{f.blocking&&l.current.onSave({...f.blocking})}),iy},[i,o.camera]),B.createElement("div",{className:"panel"},B.createElement("div",{className:"row"},B.createElement("h2",null,"Previz Monitor"),B.createElement("small",null,"9:16 · ",o.camera)),B.createElement("div",{className:"preview"},B.createElement("div",{ref:r,style:{lineHeight:0}})),B.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function X2(){const{project:o,ei:e,si:i,hi:r,edit:l,select:f}=eE(),[d,h]=me.useState(!0),[g,p]=me.useState("Previz"),[v,m]=me.useState(!0),[y,b]=me.useState(!0),T=o.episodes[e],w=T.scenes[i],S=w.shots[r],_=N=>l(F=>Object.assign(F.episodes[e].scenes[i].shots[r],N));function z(N){const F=prompt("Name")?.trim();F&&(l(P=>{const L=P.episodes[e],j=L.scenes[i];N==="episode"&&P.episodes.push({name:F,script:"",scenes:[{name:"SC01",shots:[oo()]}]}),N==="scene"&&L.scenes.push({name:F,shots:[oo()]}),N==="shot"&&j.shots.push(oo(F)),N==="asset"&&P.assets.push({name:F,type:"Asset"})}),N==="episode"&&f(o.episodes.length,0,0),N==="scene"&&f(e,T.scenes.length,0),N==="shot"&&f(e,i,w.shots.length))}function O(){const N=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),F=document.createElement("a");F.href=N,F.download="jkai020-project.json",F.click(),setTimeout(()=>URL.revokeObjectURL(N),1e3)}return d?B.createElement(H2,{onEditor:()=>h(!1)}):B.createElement(B.Fragment,null,B.createElement("header",null,B.createElement("div",null,B.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!v)},"☰"),B.createElement("strong",null,"JKAI020"),B.createElement("small",null,"AI Animation Studio")),B.createElement("div",null,B.createElement("button",{onClick:()=>h(!0)},"Production Dashboard"),B.createElement("span",{className:"status"},"REACT PREVIEW")," ",B.createElement("button",{onClick:()=>b(!y)},"Inspector"))),B.createElement("div",{className:"layout "+(v?"":"no-left ")+(y?"":"no-right")},v&&B.createElement("aside",{className:"left"},B.createElement("h2",null,"Production"),B.createElement("label",null,"Series",B.createElement("input",{value:o.series,onChange:N=>l(F=>{F.series=N.target.value})})),B.createElement("div",{className:"tree"},B.createElement("h3",null,"Episodes"),o.episodes.map((N,F)=>B.createElement("button",{key:F,className:e===F?"active":"",onClick:()=>f(F,0,0)},N.name)),B.createElement("button",{onClick:()=>z("episode")},"＋ Episode"),B.createElement("h3",null,"Scenes"),T.scenes.map((N,F)=>B.createElement("button",{key:F,className:"scene "+(i===F?"active":""),onClick:()=>f(e,F,0)},N.name)),B.createElement("button",{onClick:()=>z("scene")},"＋ Scene"),B.createElement("h3",null,"Shots"),w.shots.map((N,F)=>B.createElement("button",{key:F,className:"shot "+(r===F?"active":""),onClick:()=>f(e,i,F)},N.name)),B.createElement("button",{onClick:()=>z("shot")},"＋ Shot"))),B.createElement("main",null,B.createElement("div",{className:"muted"},o.series," / ",T.name," / ",w.name),B.createElement("h1",null,S.name),B.createElement("nav",null,G2.map(N=>B.createElement("button",{key:N,className:g===N?"active":"",onClick:()=>p(N)},N))),g==="Story"?B.createElement("div",{className:"panel"},B.createElement("h2",null,"Episode Script"),B.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:N=>l(F=>{F.episodes[e].script=N.target.value})})):g==="Assets"?B.createElement("div",{className:"panel"},B.createElement("div",{className:"row"},B.createElement("h2",null,"Asset Library"),B.createElement("button",{onClick:()=>z("asset")},"＋ Asset")),B.createElement("div",{className:"cards"},o.assets.map((N,F)=>B.createElement("div",{className:"card",key:F},B.createElement("small",null,N.type),B.createElement("p",null,N.name))))):g==="Previz"?B.createElement(B.Fragment,null,B.createElement(V2,{shot:S,identity:e+"/"+i+"/"+r,onSave:N=>_({blocking:N})}),B.createElement("div",{className:"panel"},B.createElement("div",{className:"row"},B.createElement("h2",null,"Scene Timeline"),B.createElement("small",null,w.shots.reduce((N,F)=>N+F.duration,0)," sec")),B.createElement("div",{className:"timeline"},w.shots.map((N,F)=>B.createElement("button",{key:F,className:r===F?"active":"",onClick:()=>f(e,i,F)},N.name,B.createElement("small",null,N.duration," sec")))))):B.createElement("div",{className:"panel"},B.createElement("h2",null,g," Studio"),B.createElement("p",{className:"notice"},"연동 예정"))),y&&B.createElement("aside",{className:"right"},B.createElement("h2",null,"Shot Inspector"),B.createElement("label",null,"Shot name",B.createElement("input",{value:S.name,onChange:N=>_({name:N.target.value})})),B.createElement("label",null,"Duration (sec)",B.createElement("input",{type:"number",min:1,max:300,value:S.duration,onChange:N=>_({duration:Math.max(1,Math.min(300,Number(N.target.value)||1))})})),B.createElement("label",null,"Camera",B.createElement("select",{value:S.camera,onChange:N=>_({camera:N.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(N=>B.createElement("option",{key:N},N)))),B.createElement("label",null,"Direction",B.createElement("textarea",{value:S.direction,onChange:N=>_({direction:N.target.value})})),B.createElement("label",null,"Status",B.createElement("select",{value:S.status,onChange:N=>_({status:N.target.value})},["Draft","Review","Approved"].map(N=>B.createElement("option",{key:N},N)))),B.createElement("h3",null,"Storage"),B.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),B.createElement("button",{onClick:O},"Export project JSON"))))}jb.createRoot(document.getElementById("root")).render(B.createElement(X2,null));
