(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function Hb(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ph={exports:{}},fe={};var o_;function Gb(){if(o_)return fe;o_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(G){return G===null||typeof G!="object"?null:(G=b&&G[b]||G["@@iterator"],typeof G=="function"?G:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,_={};function P(G,xt,et){this.props=G,this.context=xt,this.refs=_,this.updater=et||R}P.prototype.isReactComponent={},P.prototype.setState=function(G,xt){if(typeof G!="object"&&typeof G!="function"&&G!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,G,xt,"setState")},P.prototype.forceUpdate=function(G){this.updater.enqueueForceUpdate(this,G,"forceUpdate")};function L(){}L.prototype=P.prototype;function U(G,xt,et){this.props=G,this.context=xt,this.refs=_,this.updater=et||R}var I=U.prototype=new L;I.constructor=U,S(I,P.prototype),I.isPureReactComponent=!0;var O=Array.isArray;function N(){}var W={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function C(G,xt,et){var ut=et.ref;return{$$typeof:o,type:G,key:xt,ref:ut!==void 0?ut:null,props:et}}function q(G,xt){return C(G.type,xt,G.props)}function k(G){return typeof G=="object"&&G!==null&&G.$$typeof===o}function ht(G){var xt={"=":"=0",":":"=2"};return"$"+G.replace(/[=:]/g,function(et){return xt[et]})}var yt=/\/+/g;function nt(G,xt){return typeof G=="object"&&G!==null&&G.key!=null?ht(""+G.key):xt.toString(36)}function j(G){switch(G.status){case"fulfilled":return G.value;case"rejected":throw G.reason;default:switch(typeof G.status=="string"?G.then(N,N):(G.status="pending",G.then(function(xt){G.status==="pending"&&(G.status="fulfilled",G.value=xt)},function(xt){G.status==="pending"&&(G.status="rejected",G.reason=xt)})),G.status){case"fulfilled":return G.value;case"rejected":throw G.reason}}throw G}function st(G,xt,et,ut,Rt){var Bt=typeof G;(Bt==="undefined"||Bt==="boolean")&&(G=null);var Pt=!1;if(G===null)Pt=!0;else switch(Bt){case"bigint":case"string":case"number":Pt=!0;break;case"object":switch(G.$$typeof){case o:case e:Pt=!0;break;case v:return Pt=G._init,st(Pt(G._payload),xt,et,ut,Rt)}}if(Pt)return Rt=Rt(G),Pt=ut===""?"."+nt(G,0):ut,O(Rt)?(et="",Pt!=null&&(et=Pt.replace(yt,"$&/")+"/"),st(Rt,xt,et,"",function(ce){return ce})):Rt!=null&&(k(Rt)&&(Rt=q(Rt,et+(Rt.key==null||G&&G.key===Rt.key?"":(""+Rt.key).replace(yt,"$&/")+"/")+Pt)),xt.push(Rt)),1;Pt=0;var Ut=ut===""?".":ut+":";if(O(G))for(var jt=0;jt<G.length;jt++)ut=G[jt],Bt=Ut+nt(ut,jt),Pt+=st(ut,xt,et,Bt,Rt);else if(jt=T(G),typeof jt=="function")for(G=jt.call(G),jt=0;!(ut=G.next()).done;)ut=ut.value,Bt=Ut+nt(ut,jt++),Pt+=st(ut,xt,et,Bt,Rt);else if(Bt==="object"){if(typeof G.then=="function")return st(j(G),xt,et,ut,Rt);throw xt=String(G),Error("Objects are not valid as a React child (found: "+(xt==="[object Object]"?"object with keys {"+Object.keys(G).join(", ")+"}":xt)+"). If you meant to render a collection of children, use an array instead.")}return Pt}function it(G,xt,et){if(G==null)return G;var ut=[],Rt=0;return st(G,ut,"","",function(Bt){return xt.call(et,Bt,Rt++)}),ut}function _t(G){if(G._status===-1){var xt=G._result,et=xt();et.then(function(ut){(G._status===0||G._status===-1)&&(G._status=1,G._result=ut,et.status===void 0&&(et.status="fulfilled",et.value=ut))},function(ut){(G._status===0||G._status===-1)&&(G._status=2,G._result=ut,et.status===void 0&&(et.status="rejected",et.reason=ut))}),G._status===-1&&(G._status=0,G._result=et)}if(G._status===1)return G._result.default;throw G._result}var vt=typeof reportError=="function"?reportError:function(G){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var xt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof G=="object"&&G!==null&&typeof G.message=="string"?String(G.message):String(G),error:G});if(!window.dispatchEvent(xt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",G);return}console.error(G)};function Ot(G){var xt=W.T,et={};et.types=xt!==null?xt.types:null,W.T=et;try{var ut=G(),Rt=W.S;Rt!==null&&Rt(et,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(N,vt)}catch(Bt){vt(Bt)}finally{xt!==null&&et.types!==null&&(xt.types=et.types),W.T=xt}}function re(G){var xt=W.T;if(xt!==null){var et=xt.types;et===null?xt.types=[G]:et.indexOf(G)===-1&&et.push(G)}else Ot(re.bind(null,G))}var be={map:it,forEach:function(G,xt,et){it(G,function(){xt.apply(this,arguments)},et)},count:function(G){var xt=0;return it(G,function(){xt++}),xt},toArray:function(G){return it(G,function(xt){return xt})||[]},only:function(G){if(!k(G))throw Error("React.Children.only expected to receive a single React element child.");return G}};return fe.Activity=m,fe.Children=be,fe.Component=P,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=U,fe.StrictMode=r,fe.Suspense=g,fe.ViewTransition=y,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,fe.__COMPILER_RUNTIME={__proto__:null,c:function(G){return W.H.useMemoCache(G)}},fe.addTransitionType=re,fe.cache=function(G){return function(){return G.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(G,xt,et){if(G==null)throw Error("The argument must be a React element, but you passed "+G+".");var ut=S({},G.props),Rt=G.key;if(xt!=null)for(Bt in xt.key!==void 0&&(Rt=""+xt.key),xt)!A.call(xt,Bt)||Bt==="key"||Bt==="__self"||Bt==="__source"||Bt==="ref"&&xt.ref===void 0||(ut[Bt]=xt[Bt]);var Bt=arguments.length-2;if(Bt===1)ut.children=et;else if(1<Bt){for(var Pt=Array(Bt),Ut=0;Ut<Bt;Ut++)Pt[Ut]=arguments[Ut+2];ut.children=Pt}return C(G.type,Rt,ut)},fe.createContext=function(G){return G={$$typeof:d,_currentValue:G,_currentValue2:G,_threadCount:0,Provider:null,Consumer:null},G.Provider=G,G.Consumer={$$typeof:f,_context:G},G},fe.createElement=function(G,xt,et){var ut,Rt={},Bt=null;if(xt!=null)for(ut in xt.key!==void 0&&(Bt=""+xt.key),xt)A.call(xt,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(Rt[ut]=xt[ut]);var Pt=arguments.length-2;if(Pt===1)Rt.children=et;else if(1<Pt){for(var Ut=Array(Pt),jt=0;jt<Pt;jt++)Ut[jt]=arguments[jt+2];Rt.children=Ut}if(G&&G.defaultProps)for(ut in Pt=G.defaultProps,Pt)Rt[ut]===void 0&&(Rt[ut]=Pt[ut]);return C(G,Bt,Rt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(G){return{$$typeof:h,render:G}},fe.isValidElement=k,fe.lazy=function(G){return{$$typeof:v,_payload:{_status:-1,_result:G},_init:_t}},fe.memo=function(G,xt){return{$$typeof:p,type:G,compare:xt===void 0?null:xt}},fe.startTransition=Ot,fe.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},fe.use=function(G){return W.H.use(G)},fe.useActionState=function(G,xt,et){return W.H.useActionState(G,xt,et)},fe.useCallback=function(G,xt){return W.H.useCallback(G,xt)},fe.useContext=function(G){return W.H.useContext(G)},fe.useDebugValue=function(){},fe.useDeferredValue=function(G,xt){return W.H.useDeferredValue(G,xt)},fe.useEffect=function(G,xt){return W.H.useEffect(G,xt)},fe.useEffectEvent=function(G){return W.H.useEffectEvent(G)},fe.useId=function(){return W.H.useId()},fe.useImperativeHandle=function(G,xt,et){return W.H.useImperativeHandle(G,xt,et)},fe.useInsertionEffect=function(G,xt){return W.H.useInsertionEffect(G,xt)},fe.useLayoutEffect=function(G,xt){return W.H.useLayoutEffect(G,xt)},fe.useMemo=function(G,xt){return W.H.useMemo(G,xt)},fe.useOptimistic=function(G,xt){return W.H.useOptimistic(G,xt)},fe.useReducer=function(G,xt,et){return W.H.useReducer(G,xt,et)},fe.useRef=function(G){return W.H.useRef(G)},fe.useState=function(G){return W.H.useState(G)},fe.useSyncExternalStore=function(G,xt,et){return W.H.useSyncExternalStore(G,xt,et)},fe.useTransition=function(){return W.H.useTransition()},fe.version="19.3.1",fe}var l_;function Vp(){return l_||(l_=1,ph.exports=Gb()),ph.exports}var pe=Vp();const H=Hb(pe);var mh={exports:{}},ul={},gh={exports:{}},xh={};var c_;function Vb(){return c_||(c_=1,(function(o){function e(j,st){var it=j.length;j.push(st);t:for(;0<it;){var _t=it-1>>>1,vt=j[_t];if(0<l(vt,st))j[_t]=st,j[it]=vt,it=_t;else break t}}function i(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var st=j[0],it=j.pop();if(it!==st){j[0]=it;t:for(var _t=0,vt=j.length,Ot=vt>>>1;_t<Ot;){var re=2*(_t+1)-1,be=j[re],G=re+1,xt=j[G];if(0>l(be,it))G<vt&&0>l(xt,be)?(j[_t]=xt,j[G]=it,_t=G):(j[_t]=be,j[re]=it,_t=re);else if(G<vt&&0>l(xt,it))j[_t]=xt,j[G]=it,_t=G;else break t}}return st}function l(j,st){var it=j.sortIndex-st.sortIndex;return it!==0?it:j.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],p=[],v=1,m=null,y=3,b=!1,T=!1,R=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function U(j){for(var st=i(p);st!==null;){if(st.callback===null)r(p);else if(st.startTime<=j)r(p),st.sortIndex=st.expirationTime,e(g,st);else break;st=i(p)}}function I(j){if(R=!1,U(j),!T)if(i(g)!==null)T=!0,O||(O=!0,k());else{var st=i(p);st!==null&&nt(I,st.startTime-j)}}var O=!1,N=-1,W=5,A=-1;function C(){return S?!0:!(o.unstable_now()-A<W)}function q(){if(S=!1,O){var j=o.unstable_now();A=j;var st=!0;try{t:{T=!1,R&&(R=!1,P(N),N=-1),b=!0;var it=y;try{e:{for(U(j),m=i(g);m!==null&&!(m.expirationTime>j&&C());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,y=m.priorityLevel;var vt=_t(m.expirationTime<=j);if(j=o.unstable_now(),typeof vt=="function"){m.callback=vt,U(j),st=!0;break e}m===i(g)&&r(g),U(j)}else r(g);m=i(g)}if(m!==null)st=!0;else{var Ot=i(p);Ot!==null&&nt(I,Ot.startTime-j),st=!1}}break t}finally{m=null,y=it,b=!1}st=void 0}}finally{st?k():O=!1}}}var k;if(typeof L=="function")k=function(){L(q)};else if(typeof MessageChannel<"u"){var ht=new MessageChannel,yt=ht.port2;ht.port1.onmessage=q,k=function(){yt.postMessage(null)}}else k=function(){_(q,0)};function nt(j,st){N=_(function(){j(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(j){switch(y){case 1:case 2:case 3:var st=3;break;default:st=y}var it=y;y=st;try{return j()}finally{y=it}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(j,st){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var it=y;y=j;try{return st()}finally{y=it}},o.unstable_scheduleCallback=function(j,st,it){var _t=o.unstable_now();switch(typeof it=="object"&&it!==null?(it=it.delay,it=typeof it=="number"&&0<it?_t+it:_t):it=_t,j){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=it+vt,j={id:v++,callback:st,priorityLevel:j,startTime:it,expirationTime:vt,sortIndex:-1},it>_t?(j.sortIndex=it,e(p,j),i(g)===null&&j===i(p)&&(R?(P(N),N=-1):R=!0,nt(I,it-_t))):(j.sortIndex=vt,e(g,j),T||b||(T=!0,O||(O=!0,k()))),j},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(j){var st=y;return function(){var it=y;y=st;try{return j.apply(this,arguments)}finally{y=it}}}})(xh)),xh}var u_;function Xb(){return u_||(u_=1,gh.exports=Vb()),gh.exports}var _h={exports:{}},zn={};var f_;function kb(){if(f_)return zn;f_=1;var o=Vp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,m,y){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:v,containerInfo:m,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,zn.browser=function(v){return{$$typeof:f,_reason:v}},zn.createPortal=function(v,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(v,m,null,y)},zn.flushSync=function(v){var m=g.T,y=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=m,r.p=y,r.d.f()}},zn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},zn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},zn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var y=m.as,b=p(y,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,R=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:R}):y==="script"&&r.d.X(v,{crossOrigin:b,integrity:T,fetchPriority:R,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},zn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=p(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},zn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,b=p(y,m.crossOrigin);r.d.L(v,y,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},zn.preloadModule=function(v,m){if(typeof v=="string")if(m){var y=p(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},zn.requestFormReset=function(v){r.d.r(v)},zn.unstable_batchedUpdates=function(v,m){return v(m)},zn.useFormState=function(v,m,y){return g.H.useFormState(v,m,y)},zn.useFormStatus=function(){return g.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var d_;function qb(){if(d_)return _h.exports;d_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_h.exports=kb(),_h.exports}var h_;function Yb(){if(h_)return ul;h_=1;var o=Xb(),e=Vp(),i=qb();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(s=c.return,s!==null){a=s;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return g(c),t;if(u===s)return g(c),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=c,s=u;else{for(var x=!1,E=c.child;E;){if(E===a){x=!0,a=c,s=u;break}if(E===s){x=!0,s=c,a=u;break}E=E.sibling}if(!x){for(E=u.child;E;){if(E===a){x=!0,a=u,s=c;break}if(E===s){x=!0,s=u,a=c;break}E=E.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,c,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=y(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var _=null,P=null;function L(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function U(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(_=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var s=0,c=t;c;c=a(c))s++;c=0;for(var u=n;u;u=a(u))c++;for(;0<s-c;)t=a(t),s--;for(;0<c-s;)n=a(n),c--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var N=Object.assign,W=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),ht=Symbol.for("react.profiler"),yt=Symbol.for("react.consumer"),nt=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),it=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),Ot=Symbol.for("react.activity"),re=Symbol.for("react.legacy_hidden"),be=Symbol.for("react.memo_cache_sentinel"),G=Symbol.for("react.view_transition"),xt=Symbol.for("react.recoverable"),et=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=et&&t[et]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Symbol.for("react.client.reference");function Bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case q:return"Fragment";case ht:return"Profiler";case k:return"StrictMode";case st:return"Suspense";case it:return"SuspenseList";case Ot:return"Activity";case G:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case nt:return t.displayName||"Context";case yt:return(t._context.displayName||"Context")+".Consumer";case j:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Bt(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return Bt(t(n))}catch{}}return null}var Pt=Array.isArray,Ut=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,jt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce={pending:!1,data:null,method:null,action:null},Ie=[],X=-1;function ae(t){return{current:t}}function te(t){0>X||(t.current=Ie[X],Ie[X]=null,X--)}function ne(t,n){X++,Ie[X]=t.current,t.current=n}var kt=ae(null),Be=ae(null),Kt=ae(null),oe=ae(null);function z(t,n){switch(ne(Kt,n),ne(Be,t),ne(kt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?gx(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=gx(n),t=xx(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}te(kt),ne(kt,t)}function M(){te(kt),te(Be),te(Kt)}function lt(t){var n=t.memoizedState;n!==null&&(Gr._currentValue=n.memoizedState,ne(oe,t)),n=kt.current;var a=xx(n,t.type);n!==a&&(ne(Be,t),ne(kt,a))}function St(t){Be.current===t&&(te(kt),te(Be)),oe.current===t&&(te(oe),Gr._currentValue=ce)}var Tt,gt;function Zt(t){if(Tt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Tt=n&&n[1]||"",gt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tt+t+gt}var D=!1;function $(t,n){if(!t||D)return"";D=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(Gt){var K=Gt}Reflect.construct(t,[],Et)}else{try{Et.call()}catch(Gt){K=Gt}Et=!1;try{var ct=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Et=!0,new t}finally{Et&&(ct!==void 0?Object.defineProperty(t.prototype,"props",ct):delete t.prototype.props)}}}else{try{throw Error()}catch(Gt){K=Gt}(Et=t())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(Gt){if(Gt&&K&&typeof Gt.stack=="string")return[Gt.stack,K.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),x=u[0],E=u[1];if(x&&E){var B=x.split(`
`),J=E.split(`
`);for(c=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(s===B.length||c===J.length)for(s=B.length-1,c=J.length-1;1<=s&&0<=c&&B[s]!==J[c];)c--;for(;1<=s&&0<=c;s--,c--)if(B[s]!==J[c]){if(s!==1||c!==1)do if(s--,c--,0>c||B[s]!==J[c]){var ft=`
`+B[s].replace(" at new "," at ");return t.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",t.displayName)),ft}while(1<=s&&0<=c);break}}}finally{D=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Zt(a):""}function Z(t,n){switch(t.tag){case 26:case 27:case 5:return Zt(t.type);case 16:return Zt("Lazy");case 13:return t.child!==n&&n!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return $(t.type,!1);case 11:return $(t.type.render,!1);case 1:return $(t.type,!0);case 31:return Zt("Activity");case 30:return Zt("ViewTransition");default:return""}}function V(t){try{var n="",a=null;do n+=Z(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var rt=Object.prototype.hasOwnProperty,Lt=o.unstable_scheduleCallback,zt=o.unstable_cancelCallback,wt=o.unstable_shouldYield,Ht=o.unstable_requestPaint,F=o.unstable_now,Dt=o.unstable_getCurrentPriorityLevel,At=o.unstable_ImmediatePriority,Nt=o.unstable_UserBlockingPriority,Ct=o.unstable_NormalPriority,Mt=o.unstable_LowPriority,Yt=o.unstable_IdlePriority,Qt=o.log,ve=o.unstable_setDisableYieldValue,de=null,tn=null;function hn(t){if(typeof Qt=="function"&&ve(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(de,t)}catch{}}var Gn=Math.clz32?Math.clz32:sa,wl=Math.log,Dl=Math.LN2;function sa(t){return t>>>=0,t===0?32:31-(wl(t)/Dl|0)|0}var za=256,Ss=262144,bs=4194304;function gi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Es(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var c=0,u=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~u,s!==0?c=gi(s):(x&=E,x!==0?c=gi(x):a||(a=E&~t,a!==0&&(c=gi(a))))):(E=s&~u,E!==0?c=gi(E):x!==0?c=gi(x):a||(a=s&~t,a!==0&&(c=gi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Vi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function vo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Gn(a),c=1<<s;n|=t[s],a&=~c}return n}function Ul(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nl(){var t=bs;return bs<<=1,(bs&62914560)===0&&(bs=4194304),t}function yo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ms(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Vu(t,n,a,s,c,u){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,B=t.expirationTimes,J=t.hiddenUpdates;for(a=x&~a;0<a;){var ft=31-Gn(a),Et=1<<ft;E[ft]=0,B[ft]=-1;var K=J[ft];if(K!==null)for(J[ft]=null,ft=0;ft<K.length;ft++){var ct=K[ft];ct!==null&&(ct.lane&=-536870913)}a&=~Et}s!==0&&Ll(t,s,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(x&~n))}function Ll(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Gn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Ol(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Gn(a),c=1<<s;c&n|t[s]&n&&(t[s]|=n),a&=~c}}function w(t,n){var a=n&-n;return a=(a&42)!==0?1:tt(a),(a&(t.suspendedLanes|n))!==0?0:a}function tt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function pt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function mt(){var t=jt.p;return t!==0?t:(t=window.event,t===void 0?32:t_(t.type))}function at(t,n){var a=jt.p;try{return jt.p=t,n()}finally{jt.p=a}}var It=Math.random().toString(36).slice(2),Ft="__reactFiber$"+It,Vt="__reactProps$"+It,qt="__reactContainer$"+It,se="__reactEvents$"+It,ue="__reactListeners$"+It,ie="__reactHandles$"+It,Ee="__reactResources$"+It,Le="__reactMarker$"+It,Ze="__reactLoad$"+It;function Ke(t){delete t[Ft],delete t[Vt],delete t[ue],delete t[ie]}function Ne(t){var n;if(n=t[Ft])return n;for(var a=t.parentNode;a;){if(n=a[qt]||a[Ft]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Ox(t);t!==null;){if(a=t[Ft])return a;t=Ox(t)}return n}t=a,a=t.parentNode}return null}function $t(t){if(t=t[Ft]||t[qt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ve(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Me(t){var n=t[Ee];return n||(n=t[Ee]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pe(t){t[Le]=!0}function ra(t){t[Ze]=void 0}var In=new Set,Ia={};function Fe(t,n){cn(t,n),cn(t+"Capture",n)}function cn(t,n){for(Ia[t]=n,t=0;t<n.length;t++)In.add(n[t])}var Zn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mn={},Dn={};function So(t){return rt.call(Dn,t)?!0:rt.call(Mn,t)?!1:Zn.test(t)?Dn[t]=!0:(Mn[t]=!0,!1)}var ye=!1;function nm(){var t=ye;return ye=!1,t}function Pl(t,n,a){if(So(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function oa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ai(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function im(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ry(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Xu(t){if(!t._valueTracker){var n=im(t)?"checked":"value";t._valueTracker=ry(t,n,""+t[n])}}function am(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=im(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var oy=/[\n"\\]/g;function xi(t){return t.replace(oy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ku(t,n,a,s,c,u,x,E){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ai(n)):t.value!==""+ai(n)&&(t.value=""+ai(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?qu(t,ai(t.value)):qu(t,ai(n)):a!=null?qu(t,ai(a)):s!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ai(E):t.removeAttribute("name")}function sm(t,n,a,s,c,u,x,E){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Xu(t);return}a=a!=null?""+ai(a):"",n=n!=null?""+ai(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??c,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Xu(t)}function qu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function sr(t,n,a,s){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ai(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,s&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function rm(t,n,a){if(n!=null&&(n=""+ai(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ai(a):""}function om(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Pt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ai(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Xu(t)}function rr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ly=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function lm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||ly.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function cm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",ye=!0);for(var c in n)s=n[c],n.hasOwnProperty(c)&&a[c]!==s&&(lm(t,c,s),ye=!0)}else for(var u in n)n.hasOwnProperty(u)&&lm(t,u,n[u])}function Yu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return uy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Xi(){}var Wu=null;function ju(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var or=null,lr=null;function um(t){var n=$t(t);if(n&&(t=n.stateNode)){var a=t[Vt]||null;t:switch(t=n.stateNode,n.type){case"input":if(ku(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var c=s[Vt]||null;if(!c)throw Error(r(90));ku(s,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&am(s)}break t;case"textarea":rm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&sr(t,!!a.multiple,n,!1)}}}var Zu=!1;function fm(t,n,a){if(Zu)return t(n,a);Zu=!0;try{var s=t(n);return s}finally{if(Zu=!1,(or!==null||lr!==null)&&(Ic(),or&&(n=or,t=lr,lr=or=null,um(n),t)))for(n=0;n<t.length;n++)um(t[n])}}function bo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Vt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var la=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ku=!1;if(la)try{var Eo={};Object.defineProperty(Eo,"passive",{get:function(){Ku=!0}}),window.addEventListener("test",Eo,Eo),window.removeEventListener("test",Eo,Eo)}catch{Ku=!1}var Ba=null,Qu=null,Bl=null;function dm(){if(Bl)return Bl;var t,n=Qu,a=n.length,s,c="value"in Ba?Ba.value:Ba.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(s=1;s<=x&&n[a-s]===c[u-s];s++);return Bl=c.slice(t,1<s?1-s:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function hm(){return!1}function Vn(t){function n(a,s,c,u,x){this._reactName=a,this._targetInst=c,this.type=s,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(u):u[E]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Hl:hm,this.isPropagationStopped=hm,this}return N(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=Vn(Fa),Mo=N({},Fa,{view:0,detail:0}),fy=Vn(Mo),Ju,$u,To,Vl=N({},Mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ef,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(Ju=t.screenX-To.screenX,$u=t.screenY-To.screenY):$u=Ju=0,To=t),Ju)},movementY:function(t){return"movementY"in t?t.movementY:$u}}),pm=Vn(Vl),dy=N({},Vl,{dataTransfer:0}),hy=Vn(dy),py=N({},Mo,{relatedTarget:0}),tf=Vn(py),my=N({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),gy=Vn(my),xy=N({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_y=Vn(xy),vy=N({},Fa,{data:0}),mm=Vn(vy),yy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},by={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ey(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=by[t])?!!n[t]:!1}function ef(){return Ey}var My=N({},Mo,{key:function(t){if(t.key){var n=yy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Sy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ef,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ty=Vn(My),Ay=N({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gm=Vn(Ay),Ry=N({},Fa,{submitter:0}),Cy=Vn(Ry),wy=N({},Mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ef}),Dy=Vn(wy),Uy=N({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ny=Vn(Uy),Ly=N({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Oy=Vn(Ly),Py=N({},Fa,{newState:0,oldState:0,source:0}),zy=Vn(Py),Iy=[9,13,27,32],nf=la&&"CompositionEvent"in window,Ao=null;la&&"documentMode"in document&&(Ao=document.documentMode);var By=la&&"TextEvent"in window&&!Ao,xm=la&&(!nf||Ao&&8<Ao&&11>=Ao),_m=" ",vm=!1;function ym(t,n){switch(t){case"keyup":return Iy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var cr=!1;function Fy(t,n){switch(t){case"compositionend":return Sm(n);case"keypress":return n.which!==32?null:(vm=!0,_m);case"textInput":return t=n.data,t===_m&&vm?null:t;default:return null}}function Hy(t,n){if(cr)return t==="compositionend"||!nf&&ym(t,n)?(t=dm(),Bl=Qu=Ba=null,cr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return xm&&n.locale!=="ko"?null:n.data;default:return null}}var Gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Gy[t.type]:n==="textarea"}function Em(t,n,a,s){or?lr?lr.push(s):lr=[s]:or=s,n=Xc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Ro=null,Co=null;function Vy(t){ux(t,0)}function Xl(t){var n=Ve(t);if(am(n))return t}function Mm(t,n){if(t==="change")return n}var Tm=!1;if(la){var af;if(la){var sf="oninput"in document;if(!sf){var Am=document.createElement("div");Am.setAttribute("oninput","return;"),sf=typeof Am.oninput=="function"}af=sf}else af=!1;Tm=af&&(!document.documentMode||9<document.documentMode)}function Rm(){Ro&&(Ro.detachEvent("onpropertychange",Cm),Co=Ro=null)}function Cm(t){if(t.propertyName==="value"&&Xl(Co)){var n=[];Em(n,Co,t,ju(t)),fm(Vy,n)}}function Xy(t,n,a){t==="focusin"?(Rm(),Ro=n,Co=a,Ro.attachEvent("onpropertychange",Cm)):t==="focusout"&&Rm()}function ky(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Co)}function qy(t,n){if(t==="click")return Xl(n)}function Yy(t,n){if(t==="input"||t==="change")return Xl(n)}function Wy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var si=typeof Object.is=="function"?Object.is:Wy;function wo(t,n){if(si(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var c=a[s];if(!rt.call(n,c)||!si(t[c],n[c]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dm(t,n){var a=wm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=wm(a)}}function Um(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Um(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Nm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=rf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=rf(t.document)}return n}function of(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var jy=la&&"documentMode"in document&&11>=document.documentMode,ur=null,lf=null,Do=null,cf=!1;function Lm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;cf||ur==null||ur!==rf(s)||(s=ur,"selectionStart"in s&&of(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Do&&wo(Do,s)||(Do=s,s=Xc(lf,"onSelect"),0<s.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ur)))}function Ts(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var fr={animationend:Ts("Animation","AnimationEnd"),animationiteration:Ts("Animation","AnimationIteration"),animationstart:Ts("Animation","AnimationStart"),transitionrun:Ts("Transition","TransitionRun"),transitionstart:Ts("Transition","TransitionStart"),transitioncancel:Ts("Transition","TransitionCancel"),transitionend:Ts("Transition","TransitionEnd")},uf={},Om={};la&&(Om=document.createElement("div").style,"AnimationEvent"in window||(delete fr.animationend.animation,delete fr.animationiteration.animation,delete fr.animationstart.animation),"TransitionEvent"in window||delete fr.transitionend.transition);function As(t){if(uf[t])return uf[t];if(!fr[t])return t;var n=fr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Om)return uf[t]=n[a];return t}var Pm=As("animationend"),zm=As("animationiteration"),Im=As("animationstart"),Zy=As("transitionrun"),Ky=As("transitionstart"),Qy=As("transitioncancel"),Bm=As("transitionend"),Fm=new Map,ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ff.push("scrollEnd");function Di(t,n){Fm.set(t,n),Fe(n,[t])}var Jy=0;function ca(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Oi.identifierPrefix;var a=Jy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Hm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ur;if(a!==null)for(var s=0;s<a.length;s++){var c=t[a[s]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ua(t,n){return t=Hm(t),n=Hm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},_i=[],dr=0,df=0;function ql(){for(var t=dr,n=df=dr=0;n<t;){var a=_i[n];_i[n++]=null;var s=_i[n];_i[n++]=null;var c=_i[n];_i[n++]=null;var u=_i[n];if(_i[n++]=null,s!==null&&c!==null){var x=s.pending;x===null?c.next=c:(c.next=x.next,x.next=c),s.pending=c}u!==0&&Gm(a,c,u)}}function Yl(t,n,a,s){_i[dr++]=t,_i[dr++]=n,_i[dr++]=a,_i[dr++]=s,df|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hf(t,n,a,s){return Yl(t,n,a,s),Wl(t)}function Rs(t,n){return Yl(t,null,null,n),Wl(t)}function Gm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Gn(a),t=u.hiddenUpdates,s=t[c],s===null?t[c]=[n]:s.push(n),n.lane=a|536870912),u):null}function Wl(t){if(50<Jo)throw Jo=0,zc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function $y(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,n,a,s){return new $y(t,n,a,s)}function pf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function fa(t,n){var a=t.alternate;return a===null?(a=Kn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Vm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,s,c,u){var x=0;if(s=t,typeof s=="function")pf(s)&&(x=1);else if(typeof s=="string")x=Rb(t,a,kt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Ot:return t=Kn(31,a,n,c),t.elementType=Ot,t.lanes=u,t;case q:return Cs(a.children,c,u,n);case k:x=8,c|=24;break;case ht:return t=Kn(12,a,n,c|2),t.elementType=ht,t.lanes=u,t;case st:return t=Kn(13,a,n,c),t.elementType=st,t.lanes=u,t;case it:return t=Kn(19,a,n,c),t.elementType=it,t.lanes=u,t;case re:case G:return t=c|32,t=Kn(30,a,n,t),t.elementType=G,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case nt:x=10;break t;case yt:x=9;break t;case j:x=11;break t;case _t:x=14;break t;case vt:x=16,s=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Kn(x,a,n,c),n.elementType=t,n.type=s,n.lanes=u,n}function Cs(t,n,a,s){return t=Kn(7,t,s,n),t.lanes=a,t}function mf(t,n,a){return t=Kn(6,t,null,n),t.lanes=a,t}function Xm(t){var n=Kn(18,null,null,0);return n.stateNode=t,n}function gf(t,n,a){return n=Kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var km=new WeakMap;function vi(t,n){if(typeof t=="object"&&t!==null){var a=km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:V(n)},km.set(t,n),n)}return{value:t,source:n,stack:V(n)}}var pr=[],mr=0,Zl=null,Uo=0,yi=[],Si=0,Ha=null,ki=1,qi="";function da(t,n){pr[mr++]=Uo,pr[mr++]=Zl,Zl=t,Uo=n}function qm(t,n,a){yi[Si++]=ki,yi[Si++]=qi,yi[Si++]=Ha,Ha=t;var s=ki;t=qi;var c=32-Gn(s)-1;s&=~(1<<c),a+=1;var u=32-Gn(n)+c;if(30<u){var x=c-c%5;u=(s&(1<<x)-1).toString(32),s>>=x,c-=x,ki=1<<32-Gn(n)+c|a<<c|s,qi=u+t}else ki=1<<u|a<<c|s,qi=t}function Kl(t){t.return!==null&&(da(t,1),qm(t,1,0))}function xf(t){for(;t===Zl;)Zl=pr[--mr],pr[mr]=null,Uo=pr[--mr],pr[mr]=null;for(;t===Ha;)Ha=yi[--Si],yi[Si]=null,qi=yi[--Si],yi[Si]=null,ki=yi[--Si],yi[Si]=null}function Ym(t,n){yi[Si++]=ki,yi[Si++]=qi,yi[Si++]=Ha,ki=n.id,qi=n.overflow,Ha=t}var Tn=null,Je=null,Te=!1,Ga=null,bi=!1,_f=Error(r(519));function Va(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(vi(n,t)),_f}function Wm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Ft]=t,n[Vt]=s,a){case"dialog":Re("cancel",n),Re("close",n);break;case"iframe":case"object":case"embed":Re("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)Re(tl[a],n);break;case"source":Re("error",n);break;case"img":case"image":case"link":Re("error",n),Re("load",n);break;case"details":Re("toggle",n);break;case"input":Re("invalid",n),sm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Re("invalid",n);break;case"textarea":Re("invalid",n),om(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||px(n.textContent,a)?(s.popover!=null&&(Re("beforetoggle",n),Re("toggle",n)),s.onScroll!=null&&Re("scroll",n),s.onScrollEnd!=null&&Re("scrollend",n),s.onClick!=null&&(n.onclick=Xi),n=!0):n=!1,n||Va(t,!0)}function Ql(t){for(Tn=t.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:Tn=Tn.return}}function gr(t){if(t!==Tn)return!1;if(!Te)return Ql(t),Te=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jd(t.type,t.memoizedProps)),a=!a),a&&Je&&Va(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Lx(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Lx(t)}else n===27?(n=Je,as(t.type)?(t=ih,ih=null,Je=t):Je=n):Je=Tn?Mi(t.stateNode.nextSibling):null;return!0}function ws(){Je=Tn=null,Te=!1}function vf(){var t=Ga;return t!==null&&($n===null?$n=t:$n.push.apply($n,t),Ga=null),t}function No(t){Ga===null?Ga=[t]:Ga.push(t)}var yf=ae(null),Ds=null,ha=null;function Xa(t,n,a){ne(yf,n._currentValue),n._currentValue=a}function pa(t){t._currentValue=yf.current,te(yf)}function Jl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Sf(t,n,a,s){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;t:for(;u!==null;){var E=u;u=c;for(var B=0;B<n.length;B++)if(E.context===n[B]){u.lanes|=a,E=u.alternate,E!==null&&(E.lanes|=a),Jl(u.return,a,t),s||(x=null);break t}u=E.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(r(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),Jl(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Jl(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Us(t,n,a,s){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var E=c.type;si(c.pendingProps.value,x.value)||(t!==null?t.push(E):t=[E])}}else if(c===oe.current){if(x=c.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Gr):t=[Gr])}c=c.return}return t!==null&&Sf(n,t,a,s),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!si(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ns(t){Ds=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return jm(Ds,t)}function tc(t,n){return Ds===null&&Ns(t),jm(t,n)}function jm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(r(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var tS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},eS=o.unstable_scheduleCallback,nS=o.unstable_NormalPriority,pn={$$typeof:nt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bf(){return{controller:new tS,data:new Map,refCount:0}}function Lo(t){t.refCount--,t.refCount===0&&eS(nS,function(){t.controller.abort()})}function Zm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Oo=null;function iS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Po=null,Ef=0,Ls=0,xr=null;function aS(t,n){if(Po===null){var a=Po=[];Ef=0,Ls=Fd(),xr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Ef++,n.then(Km,Km),n}function Km(){if(--Ef===0&&(Oo=null,Po!==null)){xr!==null&&(xr.status="fulfilled");var t=Po;Po=null,Ls=0,xr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(s.status="rejected",s.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),s}var Qm=Ut.S;Ut.S=function(t,n){if(Xg=F(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&aS(t,n),Oo!==null)for(var a=Pr;a!==null;)Zm(a,Oo),a=a.next;if(a=t.types,a!==null){for(var s=Pr;s!==null;)Zm(s,a),s=s.next;if(Ls!==0){s=Oo,s===null&&(s=Oo=[]);for(var c=0;c<a.length;c++){var u=a[c];s.indexOf(u)===-1&&s.push(u)}}}Qm!==null&&Qm(t,n)};var Os=ae(null);function Mf(){var t=Os.current;return t!==null?t:Qe.pooledCache}function ec(t,n){n===null?ne(Os,Os.current):ne(Os,n.pool)}function Jm(){var t=Mf();return t===null?null:{parent:pn._currentValue,pool:t}}var _r=Error(r(460)),Tf=Error(r(474)),nc=Error(r(542)),ic={then:function(){}};function $m(t){return t=t.status,t==="fulfilled"||t==="rejected"}function t0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Xi,Xi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,n0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Xi,Xi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=s}},function(s){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,n0(t),t}throw zs=n,_r}}function Ps(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(zs=a,_r):a}}var zs=null;function e0(){if(zs===null)throw Error(r(459));var t=zs;return zs=null,t}function n0(t){if(t===_r||t===nc)throw Error(r(483))}var vr=null,zo=0;function ac(t){var n=zo;return zo+=1,vr===null&&(vr=[]),t0(vr,t,n)}function ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function sc(t,n){throw n.$$typeof===W?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function i0(t){function n(Q,Y){if(t){var ot=Q.deletions;ot===null?(Q.deletions=[Y],Q.flags|=16):ot.push(Y)}}function a(Q,Y){if(!t)return null;for(;Y!==null;)n(Q,Y),Y=Y.sibling;return null}function s(Q){for(var Y=new Map;Q!==null;)Q.key===null?Y.set(Q.index,Q):Y.set(Q.key,Q),Q=Q.sibling;return Y}function c(Q,Y){return Q=fa(Q,Y),Q.index=0,Q.sibling=null,Q}function u(Q,Y,ot){return Q.index=ot,t?(ot=Q.alternate,ot!==null?(ot=ot.index,ot<Y?(Q.flags|=2,Y):ot):(Q.flags|=134217730,Y)):(Q.flags|=1048576,Y)}function x(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function E(Q,Y,ot,bt){return Y===null||Y.tag!==6?(Y=mf(ot,Q.mode,bt),Y.return=Q,Y):(Y=c(Y,ot),Y.return=Q,Y)}function B(Q,Y,ot,bt){var Wt=ot.type;return Wt===q?(Q=ft(Q,Y,ot.props.children,bt,ot.key),ka(Q,ot),Q):Y!==null&&(Y.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===vt&&Ps(Wt)===Y.type)?(Y=c(Y,ot.props),ka(Y,ot),Y.return=Q,Y):(Y=jl(ot.type,ot.key,ot.props,null,Q.mode,bt),ka(Y,ot),Y.return=Q,Y)}function J(Q,Y,ot,bt){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==ot.containerInfo||Y.stateNode.implementation!==ot.implementation?(Y=gf(ot,Q.mode,bt),Y.return=Q,Y):(Y=c(Y,ot.children||[]),Y.return=Q,Y)}function ft(Q,Y,ot,bt,Wt){return Y===null||Y.tag!==7?(Y=Cs(ot,Q.mode,bt,Wt),Y.return=Q,Y):(Y=c(Y,ot),Y.return=Q,Y)}function Et(Q,Y,ot){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=mf(""+Y,Q.mode,ot),Y.return=Q,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case A:return ot=jl(Y.type,Y.key,Y.props,null,Q.mode,ot),ka(ot,Y),ot.return=Q,ot;case C:return Y=gf(Y,Q.mode,ot),Y.return=Q,Y;case vt:return Y=Ps(Y),Et(Q,Y,ot)}if(Pt(Y)||ut(Y))return Y=Cs(Y,Q.mode,ot,null),Y.return=Q,Y;if(typeof Y.then=="function")return Et(Q,ac(Y),ot);if(Y.$$typeof===nt)return Et(Q,tc(Q,Y),ot);sc(Q,Y)}return null}function K(Q,Y,ot,bt){var Wt=Y!==null?Y.key:null;if(typeof ot=="string"&&ot!==""||typeof ot=="number"||typeof ot=="bigint")return Wt!==null?null:E(Q,Y,""+ot,bt);if(typeof ot=="object"&&ot!==null){switch(ot.$$typeof){case A:return ot.key===Wt?B(Q,Y,ot,bt):null;case C:return ot.key===Wt?J(Q,Y,ot,bt):null;case vt:return ot=Ps(ot),K(Q,Y,ot,bt)}if(Pt(ot)||ut(ot))return Wt!==null?null:ft(Q,Y,ot,bt,null);if(typeof ot.then=="function")return K(Q,Y,ac(ot),bt);if(ot.$$typeof===nt)return K(Q,Y,tc(Q,ot),bt);sc(Q,ot)}return null}function ct(Q,Y,ot,bt,Wt){if(typeof bt=="string"&&bt!==""||typeof bt=="number"||typeof bt=="bigint")return Q=Q.get(ot)||null,E(Y,Q,""+bt,Wt);if(typeof bt=="object"&&bt!==null){switch(bt.$$typeof){case A:return Q=Q.get(bt.key===null?ot:bt.key)||null,B(Y,Q,bt,Wt);case C:return Q=Q.get(bt.key===null?ot:bt.key)||null,J(Y,Q,bt,Wt);case vt:return bt=Ps(bt),ct(Q,Y,ot,bt,Wt)}if(Pt(bt)||ut(bt))return Q=Q.get(ot)||null,ft(Y,Q,bt,Wt,null);if(typeof bt.then=="function")return ct(Q,Y,ot,ac(bt),Wt);if(bt.$$typeof===nt)return ct(Q,Y,ot,tc(Y,bt),Wt);sc(Y,bt)}return null}function Gt(Q,Y,ot,bt){for(var Wt=null,De=null,ee=Y,le=Y=0,xn=null;ee!==null&&le<ot.length;le++){ee.index>le?(xn=ee,ee=null):xn=ee.sibling;var Oe=K(Q,ee,ot[le],bt);if(Oe===null){ee===null&&(ee=xn);break}t&&ee&&Oe.alternate===null&&n(Q,ee),Y=u(Oe,Y,le),De===null?Wt=Oe:De.sibling=Oe,De=Oe,ee=xn}if(le===ot.length)return a(Q,ee),Te&&da(Q,le),Wt;if(ee===null){for(;le<ot.length;le++)ee=Et(Q,ot[le],bt),ee!==null&&(Y=u(ee,Y,le),De===null?Wt=ee:De.sibling=ee,De=ee);return Te&&da(Q,le),Wt}for(ee=s(ee);le<ot.length;le++)xn=ct(ee,Q,le,ot[le],bt),xn!==null&&(t&&(Oe=xn.alternate,Oe!==null&&ee.delete(Oe.key===null?le:Oe.key)),Y=u(xn,Y,le),De===null?Wt=xn:De.sibling=xn,De=xn);return t&&ee.forEach(function(cs){return n(Q,cs)}),Te&&da(Q,le),Wt}function Jt(Q,Y,ot,bt){if(ot==null)throw Error(r(151));for(var Wt=null,De=null,ee=Y,le=Y=0,xn=null,Oe=ot.next();ee!==null&&!Oe.done;le++,Oe=ot.next()){ee.index>le?(xn=ee,ee=null):xn=ee.sibling;var cs=K(Q,ee,Oe.value,bt);if(cs===null){ee===null&&(ee=xn);break}t&&ee&&cs.alternate===null&&n(Q,ee),Y=u(cs,Y,le),De===null?Wt=cs:De.sibling=cs,De=cs,ee=xn}if(Oe.done)return a(Q,ee),Te&&da(Q,le),Wt;if(ee===null){for(;!Oe.done;le++,Oe=ot.next())Oe=Et(Q,Oe.value,bt),Oe!==null&&(Y=u(Oe,Y,le),De===null?Wt=Oe:De.sibling=Oe,De=Oe);return Te&&da(Q,le),Wt}for(ee=s(ee);!Oe.done;le++,Oe=ot.next())Oe=ct(ee,Q,le,Oe.value,bt),Oe!==null&&(t&&(xn=Oe.alternate,xn!==null&&ee.delete(xn.key===null?le:xn.key)),Y=u(Oe,Y,le),De===null?Wt=Oe:De.sibling=Oe,De=Oe);return t&&ee.forEach(function(Fb){return n(Q,Fb)}),Te&&da(Q,le),Wt}function xe(Q,Y,ot,bt){if(typeof ot=="object"&&ot!==null&&ot.type===q&&ot.key===null&&ot.props.ref===void 0&&(ot=ot.props.children),typeof ot=="object"&&ot!==null){switch(ot.$$typeof){case A:t:{for(var Wt=ot.key;Y!==null;){if(Y.key===Wt){if(Wt=ot.type,Wt===q){if(Y.tag===7){a(Q,Y.sibling),bt=c(Y,ot.props.children),ka(bt,ot),bt.return=Q,Q=bt;break t}}else if(Y.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===vt&&Ps(Wt)===Y.type){a(Q,Y.sibling),bt=c(Y,ot.props),ka(bt,ot),bt.return=Q,Q=bt;break t}a(Q,Y);break}else n(Q,Y);Y=Y.sibling}ot.type===q?(bt=Cs(ot.props.children,Q.mode,bt,ot.key),ka(bt,ot),bt.return=Q,Q=bt):(bt=jl(ot.type,ot.key,ot.props,null,Q.mode,bt),ka(bt,ot),bt.return=Q,Q=bt)}return x(Q);case C:t:{for(Wt=ot.key;Y!==null;){if(Y.key===Wt)if(Y.tag===4&&Y.stateNode.containerInfo===ot.containerInfo&&Y.stateNode.implementation===ot.implementation){a(Q,Y.sibling),bt=c(Y,ot.children||[]),bt.return=Q,Q=bt;break t}else{a(Q,Y);break}else n(Q,Y);Y=Y.sibling}bt=gf(ot,Q.mode,bt),bt.return=Q,Q=bt}return x(Q);case vt:return ot=Ps(ot),xe(Q,Y,ot,bt)}if(Pt(ot))return Gt(Q,Y,ot,bt);if(ut(ot)){if(Wt=ut(ot),typeof Wt!="function")throw Error(r(150));return ot=Wt.call(ot),Jt(Q,Y,ot,bt)}if(typeof ot.then=="function")return xe(Q,Y,ac(ot),bt);if(ot.$$typeof===nt)return xe(Q,Y,tc(Q,ot),bt);sc(Q,ot)}return typeof ot=="string"&&ot!==""||typeof ot=="number"||typeof ot=="bigint"?(ot=""+ot,Y!==null&&Y.tag===6?(a(Q,Y.sibling),bt=c(Y,ot),bt.return=Q,Q=bt):(a(Q,Y),bt=mf(ot,Q.mode,bt),bt.return=Q,Q=bt),x(Q)):a(Q,Y)}return function(Q,Y,ot,bt){try{zo=0;var Wt=xe(Q,Y,ot,bt);return vr=null,Wt}catch(ee){if(ee===_r||ee===nc)throw ee;var De=Kn(29,ee,null,Q.mode);return De.lanes=bt,De.return=Q,De}}}var Is=i0(!0),a0=i0(!1),qa=!1;function Af(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(He&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,n=Wl(t),Gm(t,null,a),n}return Yl(t,s,n,a),Wl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ol(t,a)}}function Cf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var wf=!1;function Bo(){if(wf){var t=xr;if(t!==null)throw t}}function Fo(t,n,a,s){wf=!1;var c=t.updateQueue;qa=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,E=c.shared.pending;if(E!==null){c.shared.pending=null;var B=E,J=B.next;B.next=null,x===null?u=J:x.next=J,x=B;var ft=t.alternate;ft!==null&&(ft=ft.updateQueue,E=ft.lastBaseUpdate,E!==x&&(E===null?ft.firstBaseUpdate=J:E.next=J,ft.lastBaseUpdate=B))}if(u!==null){var Et=c.baseState;x=0,ft=J=B=null,E=u;do{var K=E.lane&-536870913,ct=K!==E.lane;if(ct?(we&K)===K:(s&K)===K){K!==0&&K===Ls&&(wf=!0),ft!==null&&(ft=ft.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Gt=t,Jt=E;K=n;var xe=a;switch(Jt.tag){case 1:if(Gt=Jt.payload,typeof Gt=="function"){Et=Gt.call(xe,Et,K);break t}Et=Gt;break t;case 3:Gt.flags=Gt.flags&-65537|128;case 0:if(Gt=Jt.payload,K=typeof Gt=="function"?Gt.call(xe,Et,K):Gt,K==null)break t;Et=N({},Et,K);break t;case 2:qa=!0}}K=E.callback,K!==null&&(t.flags|=64,ct&&(t.flags|=8192),ct=c.callbacks,ct===null?c.callbacks=[K]:ct.push(K))}else ct={lane:K,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ft===null?(J=ft=ct,B=Et):ft=ft.next=ct,x|=K;if(E=E.next,E===null){if(E=c.shared.pending,E===null)break;ct=E,E=ct.next,ct.next=null,c.lastBaseUpdate=ct,c.shared.pending=null}}while(!0);ft===null&&(B=Et),c.baseState=B,c.firstBaseUpdate=J,c.lastBaseUpdate=ft,u===null&&(c.shared.lanes=0),ts|=x,t.lanes=x,t.memoizedState=Et}}function s0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function r0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)s0(a[t],n)}var ja=ae(null),rc=ae(0);function o0(t,n){t=va,ne(rc,t),ne(ja,n),va=t|n.baseLanes}function Df(){ne(rc,va),ne(ja,ja.current)}function Uf(){va=rc.current,te(ja),te(rc)}var Nn=ae(null),Bn=null;function Za(t){var n=t.alternate;ne(Ln,Ln.current&1),ne(Nn,t),Bn===null&&(n===null||ja.current!==null||n.memoizedState!==null)&&(Bn=t)}function Nf(t){ne(Ln,Ln.current),ne(Nn,t),Bn===null&&(Bn=t)}function l0(t){t.tag===22?(ne(Ln,Ln.current),ne(Nn,t),Bn===null&&(Bn=t)):Ka()}function Ka(){ne(Ln,Ln.current),ne(Nn,Nn.current)}function ri(t){te(Nn),Bn===t&&(Bn=null),te(Ln)}var Ln=ae(0);function Ho(t,n){ne(Nn,Nn.current),ne(Ln,n)}function Lf(t){te(Ln),te(Nn),Bn===t&&(Bn=null)}function oc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||eh(a)||nh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ma=0,ge=null,Ye=null,mn=null,lc=!1,yr=!1,Bs=!1,cc=0,Go=0,Sr=null,rS=0;function an(){throw Error(r(321))}function Of(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!si(t[a],n[a]))return!1;return!0}function Pf(t,n,a,s,c,u){return ma=u,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ut.H=t===null||t.memoizedState===null?q0:Y0,Bs=!1,u=a(s,c),Bs=!1,yr&&(u=u0(n,a,s,c)),c0(t),u}function c0(t){Ut.H=gc;var n=Ye!==null&&Ye.next!==null;if(ma=0,mn=Ye=ge=null,lc=!1,Go=0,Sr=null,n)throw Error(r(300));t===null||gn||(t=t.dependencies,t!==null&&$l(t)&&(gn=!0))}function u0(t,n,a,s){ge=t;var c=0;do{if(yr&&(Sr=null),Go=0,yr=!1,25<=c)throw Error(r(301));if(c+=1,mn=Ye=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Ut.H=pS,u=n(a,s)}while(yr);return u}function oS(){var t=Ut.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(Ye!==null?Ye.memoizedState:null)!==t&&(ge.flags|=1024),n}function zf(){var t=cc!==0;return cc=0,t}function If(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Bf(t){if(lc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lc=!1}ma=0,mn=Ye=ge=null,yr=!1,Go=cc=0,Sr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?ge.memoizedState=mn=t:mn=mn.next=t,mn}function un(){if(Ye===null){var t=ge.alternate;t=t!==null?t.memoizedState:null}else t=Ye.next;var n=mn===null?ge.memoizedState:mn.next;if(n!==null)mn=n,Ye=t;else{if(t===null)throw ge.alternate===null?Error(r(467)):Error(r(310));Ye=t,t={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},mn===null?ge.memoizedState=mn=t:mn=mn.next=t}return mn}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Go;return Go+=1,Sr===null&&(Sr=[]),t=t0(Sr,t,n),n=ge,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Ut.H=n===null||n.memoizedState===null?q0:Y0),t}function fc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===xt)return;if(t.$$typeof===nt)return Un(t)}throw Error(r(438,String(t)))}function Ff(t){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ge.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=be;return n.index++,a}function ga(t,n){return typeof n=="function"?n(t):n}function dc(t){var n=un();return Hf(n,Ye,t)}function Hf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=t.baseQueue,u=s.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,s.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var E=x=null,B=null,J=n,ft=!1;do{var Et=J.lane&-536870913;if(Et!==J.lane?(we&Et)===Et:(ma&Et)===Et){var K=J.revertLane;if(K===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),Et===Ls&&(ft=!0);else if((ma&K)===K){J=J.next,K===Ls&&(ft=!0);continue}else Et={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(E=B=Et,x=u):B=B.next=Et,ge.lanes|=K,ts|=K;Et=J.action,Bs&&a(u,Et),u=J.hasEagerState?J.eagerState:a(u,Et)}else K={lane:Et,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(E=B=K,x=u):B=B.next=K,ge.lanes|=Et,ts|=Et;J=J.next}while(J!==null&&J!==n);if(B===null?x=u:B.next=E,!si(u,t.memoizedState)&&(gn=!0,ft&&(a=xr,a!==null)))throw a;t.memoizedState=u,t.baseState=x,t.baseQueue=B,s.lastRenderedState=u}return c===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Gf(t){var n=un(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=t(u,x.action),x=x.next;while(x!==c);si(u,n.memoizedState)||(gn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function f0(t,n,a){var s=ge,c=un(),u=Te;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!si((Ye||c).memoizedState,a);if(x&&(c.memoizedState=a,gn=!0),c=c.queue,kf(p0.bind(null,s,c,t),[t]),t=c.getSnapshot!==n||x||mn!==null&&(mn.memoizedState.tag&1)!==0,br(t?9:8,{destroy:void 0},h0.bind(null,s,c,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));u||(ma&127)!==0||d0(s,n,a)}return a}function d0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=uc(),ge.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function h0(t,n,a,s){n.value=a,n.getSnapshot=s,m0(n)&&g0(t)}function p0(t,n,a){return a(function(){m0(n)&&g0(t)})}function m0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!si(t,a)}catch{return!0}}function g0(t){var n=Rs(t,2);n!==null&&ti(n,t,2)}function Vf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Bs){hn(!0);try{a()}finally{hn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:t},n}function x0(t,n,a,s){return t.baseState=a,Hf(t,Ye,typeof s=="function"?s:ga)}function lS(t,n,a,s,c){if(mc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};Ut.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,_0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function _0(t,n){var a=n.action,s=n.payload,c=t.state;if(n.isTransition){var u=Ut.T,x={};x.types=u!==null?u.types:null,Ut.T=x;try{var E=a(c,s),B=Ut.S;B!==null&&B(x,E),v0(t,n,E)}catch(J){Xf(t,n,J)}finally{u!==null&&x.types!==null&&(u.types=x.types),Ut.T=u}}else try{u=a(c,s),v0(t,n,u)}catch(J){Xf(t,n,J)}}function v0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){y0(t,n,s)},function(s){return Xf(t,n,s)}):y0(t,n,a)}function y0(t,n,a){n.status="fulfilled",n.value=a,S0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,_0(t,a)))}function Xf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,S0(n),n=n.next;while(n!==s)}t.action=null}function S0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function b0(t,n){return n}function E0(t,n){if(Te){var a=Qe.formState;if(a!==null){t:{var s=ge;if(Te){if(Je){e:{for(var c=Je,u=bi;c.nodeType!==8;){if(!u){c=null;break e}if(c=Mi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Je=Mi(c.nextSibling),s=c.data==="F!";break t}}Va(s)}s=!1}s&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:b0,lastRenderedState:n},a.queue=s,a=V0.bind(null,ge,s),s.dispatch=a,s=Vf(!1),u=Zf.bind(null,ge,!1,s.queue),s=Xn(),c={state:n,dispatch:null,action:t,pending:null},s.queue=c,a=lS.bind(null,ge,c,u,a),c.dispatch=a,s.memoizedState=t,[n,a,!1]}function M0(t){var n=un();return T0(n,Ye,t)}function T0(t,n,a){if(n=Hf(t,n,b0)[0],t=dc(ga)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Vo(n)}catch(x){throw x===_r?nc:x}else s=n;n=un();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,br(9,{destroy:void 0},cS.bind(null,c,a),null)),[s,u,t]}function cS(t,n){t.action=n}function A0(t){var n=un(),a=Ye;if(a!==null)return T0(n,a,t);un(),n=n.memoizedState,a=un();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function br(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ge.updateQueue,n===null&&(n=uc(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function R0(){return un().memoizedState}function hc(t,n,a,s){var c=Xn();ge.flags|=t,c.memoizedState=br(1|n,{destroy:void 0},a,s===void 0?null:s)}function pc(t,n,a,s){var c=un();s=s===void 0?null:s;var u=c.memoizedState.inst;Ye!==null&&s!==null&&Of(s,Ye.memoizedState.deps)?c.memoizedState=br(n,u,a,s):(ge.flags|=t,c.memoizedState=br(1|n,u,a,s))}function C0(t,n){hc(8390656,8,t,n)}function kf(t,n){pc(2048,8,t,n)}function uS(t){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=uc(),ge.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function w0(t){var n=un().memoizedState;return uS({ref:n,nextImpl:t}),function(){if((He&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function D0(t,n){return pc(4,2,t,n)}function U0(t,n){return pc(4,4,t,n)}function N0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function L0(t,n,a){a=a!=null?a.concat([t]):null,pc(4,4,N0.bind(null,n,t),a)}function qf(){}function O0(t,n){var a=un();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Of(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function P0(t,n){var a=un();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Of(n,s[1]))return s[0];if(s=t(),Bs){hn(!0);try{t()}finally{hn(!1)}}return a.memoizedState=[s,n],s}function Yf(t,n,a){return a===void 0||(ma&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=qg(),ge.lanes|=t,ts|=t,a)}function z0(t,n,a,s){return si(a,n)?a:ja.current!==null?(t=Yf(t,a,s),si(t,n)||(gn=!0),t):(ma&106)===0||(ma&1073741824)!==0&&(we&261930)===0?(gn=!0,t.memoizedState=a):(t=qg(),ge.lanes|=t,ts|=t,n)}function I0(t,n,a,s,c){var u=jt.p;jt.p=u!==0&&8>u?u:8;var x=Ut.T,E={};E.types=x!==null?x.types:null,Ut.T=E,Zf(t,!1,n,a);try{var B=c(),J=Ut.S;if(J!==null&&J(E,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ft=sS(B,s);Xo(t,n,ft,ui(t))}else Xo(t,n,s,ui(t))}catch(Et){Xo(t,n,{then:function(){},status:"rejected",reason:Et},ui())}finally{jt.p=u,x!==null&&E.types!==null&&(x.types=E.types),Ut.T=x}}function fS(){}function Wf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var c=B0(t).queue;I0(t,c,n,ce,a===null?fS:function(){return F0(t),a(s)})}function B0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ce,baseState:ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:ce},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function F0(t){var n=B0(t);n.next===null&&(n=t.alternate.memoizedState),Xo(t,n.next.queue,{},ui())}function jf(){return Un(Gr)}function H0(){return un().memoizedState}function G0(){return un().memoizedState}function dS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ui();t=Ya(a);var s=Wa(n,t,a);s!==null&&(ti(s,n,a),Io(s,n,a)),n={cache:bf()},t.payload=n;return}n=n.return}}function hS(t,n,a){var s=ui();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(t)?X0(n,a):(a=hf(t,n,a,s),a!==null&&(ti(a,t,s),k0(a,n,s)))}function V0(t,n,a){var s=ui();Xo(t,n,a,s)}function Xo(t,n,a,s){var c={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(t))X0(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,E=u(x,a);if(c.hasEagerState=!0,c.eagerState=E,si(E,x))return Yl(t,n,c,0),Qe===null&&ql(),!1}catch{}if(a=hf(t,n,c,s),a!==null)return ti(a,t,s),k0(a,n,s),!0}return!1}function Zf(t,n,a,s){if(s={lane:2,revertLane:Fd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},mc(t)){if(n)throw Error(r(479))}else n=hf(t,a,s,2),n!==null&&ti(n,t,2)}function mc(t){var n=t.alternate;return t===ge||n!==null&&n===ge}function X0(t,n){yr=lc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function k0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ol(t,a)}}var gc={readContext:Un,use:fc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},q0={readContext:Un,use:fc,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:C0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,N0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var s=t();if(Bs){hn(!0);try{t()}finally{hn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Xn();if(a!==void 0){var c=a(n);if(Bs){hn(!0);try{a(n)}finally{hn(!1)}}}else c=n;return s.memoizedState=s.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},s.queue=t,t=t.dispatch=hS.bind(null,ge,t),[s.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=Vf(t);var n=t.queue,a=V0.bind(null,ge,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(t,n){var a=Xn();return Yf(a,t,n)},useTransition:function(){var t=Vf(!1);return t=I0.bind(null,ge,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ge,c=Xn();if(Te){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(we&127)!==0||d0(s,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,C0(p0.bind(null,s,u,t),[t]),s.flags|=2048,br(9,{destroy:void 0},h0.bind(null,s,u,a,n),null),a},useId:function(){var t=Xn(),n=Qe.identifierPrefix;if(Te){var a=qi,s=ki;a=(s&~(1<<32-Gn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=rS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:E0,useActionState:E0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Zf.bind(null,ge,!0,a),a.dispatch=n,[t,n]},useMemoCache:Ff,useCacheRefresh:function(){return Xn().memoizedState=dS.bind(null,ge)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((He&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Y0={readContext:Un,use:fc,useCallback:O0,useContext:Un,useEffect:kf,useImperativeHandle:L0,useInsertionEffect:D0,useLayoutEffect:U0,useMemo:P0,useReducer:dc,useRef:R0,useState:function(){return dc(ga)},useDebugValue:qf,useDeferredValue:function(t,n){var a=un();return z0(a,Ye.memoizedState,t,n)},useTransition:function(){var t=dc(ga)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:f0,useId:H0,useHostTransitionStatus:jf,useFormState:M0,useActionState:M0,useOptimistic:function(t,n){var a=un();return x0(a,Ye,t,n)},useMemoCache:Ff,useCacheRefresh:G0,useEffectEvent:w0},pS={readContext:Un,use:fc,useCallback:O0,useContext:Un,useEffect:kf,useImperativeHandle:L0,useInsertionEffect:D0,useLayoutEffect:U0,useMemo:P0,useReducer:Gf,useRef:R0,useState:function(){return Gf(ga)},useDebugValue:qf,useDeferredValue:function(t,n){var a=un();return Ye===null?Yf(a,t,n):z0(a,Ye.memoizedState,t,n)},useTransition:function(){var t=Gf(ga)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:f0,useId:H0,useHostTransitionStatus:jf,useFormState:A0,useActionState:A0,useOptimistic:function(t,n){var a=un();return Ye!==null?x0(a,Ye,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:G0,useEffectEvent:w0};function Kf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:N({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Qf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ui(),c=Ya(s);c.payload=n,a!=null&&(c.callback=a),n=Wa(t,c,s),n!==null&&(ti(n,t,s),Io(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ui(),c=Ya(s);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Wa(t,c,s),n!==null&&(ti(n,t,s),Io(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ui(),s=Ya(a);s.tag=2,n!=null&&(s.callback=n),n=Wa(t,s,a),n!==null&&(ti(n,t,a),Io(n,t,a))}};function W0(t,n,a,s,c,u,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,x):n.prototype&&n.prototype.isPureReactComponent?!wo(a,s)||!wo(c,u):!0}function j0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Qf.enqueueReplaceState(n,n.state,null)}function Fs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=N({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Z0(t){kl(t)}function K0(t){console.error(t)}function Q0(t){kl(t)}function xc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function J0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Jf(t,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){xc(t,n)},a}function $0(t){return t=Ya(t),t.tag=3,t}function tg(t,n,a,s){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=s.value;t.payload=function(){return c(u)},t.callback=function(){J0(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){J0(n,a,s),typeof c!="function"&&(es===null?es=new Set([this]):es.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function mS(t,n,a,s,c){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Us(n,a,c,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Bc():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,s===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),zd(t,s,c)),!1;case 22:return a.flags|=65536,s===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),zd(t,s,c)),!1}throw Error(r(435,a.tag))}return zd(t,s,c),Bc(),!1}if(Te)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,s!==_f&&(t=Error(r(422),{cause:s}),No(vi(t,a)))):(s!==_f&&(n=Error(r(423),{cause:s}),No(vi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,s=vi(s,a),c=Jf(t.stateNode,s,c),Cf(t,c),sn!==4&&(sn=2)),!1;var u=Error(r(520),{cause:s});if(u=vi(u,a),Qo===null?Qo=[u]:Qo.push(u),sn!==4&&(sn=2),n===null)return!0;s=vi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Jf(a.stateNode,s,t),Cf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(es===null||!es.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=$0(c),tg(c,t,a,s),Cf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $f=Error(r(461)),gn=!1;function yn(t,n,a,s){n.child=t===null?a0(n,null,a,s):Is(n,t.child,a,s)}function eg(t,n,a,s,c){a=a.render;var u=n.ref;if("ref"in s){var x={};for(var E in s)E!=="ref"&&(x[E]=s[E])}else x=s;return Ns(n),s=Pf(t,n,a,x,u,c),E=zf(),t!==null&&!gn?(If(t,n,c),xa(t,n,c)):(Te&&E&&Kl(n),n.flags|=1,yn(t,n,s,c),n.child)}function ng(t,n,a,s,c){if(t===null){var u=a.type;return typeof u=="function"&&!pf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,ig(t,n,u,s,c)):(t=jl(a.type,null,s,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!od(t,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(x,s)&&t.ref===n.ref)return xa(t,n,c)}return n.flags|=1,t=fa(u,s),t.ref=n.ref,t.return=n,n.child=t}function ig(t,n,a,s,c){if(t!==null){var u=t.memoizedProps;if(wo(u,s)&&t.ref===n.ref)if(gn=!1,n.pendingProps=s=u,od(t,c))(t.flags&131072)!==0&&(gn=!0);else return n.lanes=t.lanes,xa(t,n,c)}return td(t,n,a,s,c)}function ag(t,n,a,s){var c=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,c=0;s!==null;)c=c|s.lanes|s.childLanes,s=s.sibling;s=c&~u}else s=0,n.child=null;return sg(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ec(n,u!==null?u.cachePool:null),u!==null?o0(n,u):Df(),l0(n);else return s=n.lanes=536870912,sg(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(ec(n,u.cachePool),o0(n,u),Ka(),n.memoizedState=null):(t!==null&&ec(n,null),Df(),Ka());return yn(t,n,c,a),n.child}function ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function sg(t,n,a,s,c){var u=Mf();return u=u===null?null:{parent:pn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&ec(n,null),Df(),l0(n),t!==null&&Us(t,n,s,!0),n.childLanes=c,null}function _c(t,n){return n=vc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function rg(t,n,a){return Is(n,t.child,null,a),t=_c(n,n.pendingProps),t.flags|=2,ri(n),n.memoizedState=null,t}function gS(t,n,a){var s=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Te){if(s.mode==="hidden")return t=_c(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(Nf(n),(t=Je)?(t=Nx(t,bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:ki,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,Tn=n,Je=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return _c(n,s)}var u=t.memoizedState;if(u!==null){var x=u.dehydrated;if(Nf(n),c)if(n.flags&256)n.flags&=-257,n=rg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(gn||Us(t,n,a,!1),c=(a&t.childLanes)!==0,gn||c){if(ja.current===null){if(s=Qe,s!==null&&(x=w(s,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,Rs(t,x),ti(s,t,x),$f;Bc()}n=rg(t,n,a)}else t=u.treeContext,Je=Mi(x.nextSibling),Tn=n,Te=!0,Ga=null,bi=!1,t!==null&&Ym(n,t),n=_c(n,s),n.flags|=134221824;return n}return t=fa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Er(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function td(t,n,a,s,c){return Ns(n),a=Pf(t,n,a,s,void 0,c),s=zf(),t!==null&&!gn?(If(t,n,c),xa(t,n,c)):(Te&&s&&Kl(n),n.flags|=1,yn(t,n,a,c),n.child)}function og(t,n,a,s,c,u){return Ns(n),n.updateQueue=null,a=u0(n,s,a,c),c0(t),s=zf(),t!==null&&!gn?(If(t,n,u),xa(t,n,u)):(Te&&s&&Kl(n),n.flags|=1,yn(t,n,a,u),n.child)}function lg(t,n,a,s,c){if(Ns(n),n.stateNode===null){var u=hr,x=a.contextType;typeof x=="object"&&x!==null&&(u=Un(x)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Qf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Af(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?Un(x):hr,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Kf(n,a,x,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&Qf.enqueueReplaceState(u,u.state,null),Fo(n,s,u,c),Bo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var E=n.memoizedProps,B=Fs(a,E);u.props=B;var J=u.context,ft=a.contextType;x=hr,typeof ft=="object"&&ft!==null&&(x=Un(ft));var Et=a.getDerivedStateFromProps;ft=typeof Et=="function"||typeof u.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ft||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(E||J!==x)&&j0(n,u,s,x),qa=!1;var K=n.memoizedState;u.state=K,Fo(n,s,u,c),Bo(),J=n.memoizedState,E||K!==J||qa?(typeof Et=="function"&&(Kf(n,a,Et,s),J=n.memoizedState),(B=qa||W0(n,a,B,s,K,J,x))?(ft||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=J),u.props=s,u.state=J,u.context=x,s=B):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Rf(t,n),x=n.memoizedProps,ft=Fs(a,x),u.props=ft,Et=n.pendingProps,K=u.context,J=a.contextType,B=hr,typeof J=="object"&&J!==null&&(B=Un(J)),E=a.getDerivedStateFromProps,(J=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==Et||K!==B)&&j0(n,u,s,B),qa=!1,K=n.memoizedState,u.state=K,Fo(n,s,u,c),Bo();var ct=n.memoizedState;x!==Et||K!==ct||qa||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof E=="function"&&(Kf(n,a,E,s),ct=n.memoizedState),(ft=qa||W0(n,a,ft,s,K,ct,B)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(J||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,ct,B),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,ct,B)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=ct),u.props=s,u.state=ct,u.context=B,s=ft):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&K===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,Er(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Is(n,t.child,null,c),n.child=Is(n,null,a,c)):yn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=xa(t,n,c),t}function cg(t,n,a,s){return ws(),n.flags|=256,yn(t,n,a,s),n.child}var ed={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nd(t){return{baseLanes:t,cachePool:Jm()}}function id(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ci),t}function ug(t,n,a){var s=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(Te){if(c?Za(n):Ka(),(t=Je)?(t=Nx(t,bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:ki,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,Tn=n,Je=null)):t=null,t===null)throw Va(n);return nh(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,c?(Ka(),c=n.mode,u=vc({mode:"hidden",children:u},c),s=Cs(s,c,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=nd(a),s.childLanes=id(t,x,a),n.memoizedState=ed,ko(null,s)):(Za(n),ad(n,u))}var E=t.memoizedState;if(E!==null){var B=E.dehydrated;if(B!==null)return xS(t,n,u,x,s,B,E,a)}return c?(Ka(),c=s.fallback,u=n.mode,E=t.child,B=E.sibling,s=fa(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,B!==null?c=fa(B,c):(c=Cs(c,u,a,null),c.flags|=2),c.return=n,s.return=n,s.sibling=c,n.child=s,ko(null,s),s=n.child,c=t.child.memoizedState,c===null?c=nd(a):(u=c.cachePool,u!==null?(E=pn._currentValue,u=u.parent!==E?{parent:E,pool:E}:u):u=Jm(),c={baseLanes:c.baseLanes|a,cachePool:u}),s.memoizedState=c,s.childLanes=id(t,x,a),n.memoizedState=ed,ko(t.child,s)):(Za(n),a=t.child,t=a.sibling,a=fa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function ad(t,n){return n=vc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function vc(t,n){return t=Kn(22,t,null,n),t.lanes=0,t}function yc(t,n,a){return Is(n,t.child,null,a),t=ad(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function xS(t,n,a,s,c,u,x,E){if(a)return n.flags&256?(Za(n),n.flags&=-257,yc(t,n,E)):n.memoizedState!==null?(Ka(),n.child=t.child,n.flags|=128,null):(Ka(),u=c.fallback,x=n.mode,c=vc({mode:"visible",children:c.children},x),u=Cs(u,x,E,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Is(n,t.child,null,E),c=n.child,c.memoizedState=nd(E),c.childLanes=id(t,s,E),n.memoizedState=ed,ko(null,c));if(Za(n),nh(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var B=s.dgst;return s=B,s!==""&&(c=Error(r(419)),c.stack="",c.digest=s,No({value:c,source:null,stack:null})),yc(t,n,E)}if(gn||Us(t,n,E,!1),s=(E&t.childLanes)!==0,gn||s){if(ja.current!==null)return yc(t,n,E);if(s=Qe,s!==null&&(c=w(s,E),c!==0&&c!==x.retryLane))throw x.retryLane=c,Rs(t,c),ti(s,t,c),$f;return eh(u)||Bc(),yc(t,n,E)}return eh(u)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,Je=Mi(u.nextSibling),Tn=n,Te=!0,Ga=null,bi=!1,t!==null&&Ym(n,t),n=ad(n,c.children),n.flags|=134221824,n)}function fg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Jl(t.return,n,a)}function dg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&oc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,s,c,u){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function sd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function rd(t,n,a){var s=n.pendingProps,c=s.revealOrder,u=s.tail;s=s.children;var x=Ln.current;if(n.flags&128)return Ho(n,x),null;var E=(x&2)!==0;if(E?(x=x&1|2,n.flags|=128):x&=1,Ho(n,x),c==="backwards"&&t!==null?(sd(t),yn(t,n,s,a),sd(t)):yn(t,n,s,a),s=Te?Uo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&fg(t,a,n);else if(t.tag===19)fg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=dg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,sd(n)),Sc(n,!0,c,null,u,s);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&oc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,u,s);break;case"together":Sc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=dg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,u,s)}return n.child}function hg(t,n,a){var s=n.pendingProps;return Xa(n,n.type,s.value),yn(t,n,s.children,a),n.child}function xa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ts|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Us(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=fa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=fa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function od(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function _S(t,n,a){switch(n.tag){case 3:z(n,n.stateNode.containerInfo),Xa(n,pn,t.memoizedState.cache),ws();break;case 27:case 5:lt(n);break;case 4:z(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Nf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Za(n),n.flags|=128,null;s=Us(t,n,a,!1);var c=n.child.childLanes;return s||(a&c)!==0?ug(t,n,a):(Za(n),t=xa(t,n,a),t!==null?t.sibling:null)}Za(n);break;case 19:if(n.flags&128)return rd(t,n,a);if(c=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Us(t,n,a,!1),s=(a&n.childLanes)!==0),c){if(s)return rd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ho(n,Ln.current),s)break;return null;case 22:return n.lanes=0,ag(t,n,a,n.pendingProps);case 24:Xa(n,pn,t.memoizedState.cache)}return xa(t,n,a)}function pg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)gn=!0;else{if(!od(t,a)&&(n.flags&128)===0)return gn=!1,_S(t,n,a);gn=(t.flags&131072)!==0}else gn=!1,Te&&(n.flags&1048576)!==0&&qm(n,Uo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ps(n.elementType),n.type=t,typeof t=="function")pf(t)?(s=Fs(t,s),n.tag=1,n=lg(null,n,t,s,a)):(n.tag=0,n=td(null,n,t,s,a));else{if(t!=null){var c=t.$$typeof;if(c===j){n.tag=11,n=eg(null,n,t,s,a);break t}else if(c===_t){n.tag=14,n=ng(null,n,t,s,a);break t}else if(c===nt){n.tag=10,n.type=t,n=hg(null,n,a);break t}}throw n=Bt(t)||t,Error(r(306,n,""))}}return n;case 0:return td(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,c=Fs(s,n.pendingProps),lg(t,n,s,c,a);case 3:t:{if(z(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;c=u.element,Rf(t,n),Fo(n,s,null,a);var x=n.memoizedState;if(s=x.cache,Xa(n,pn,s),s!==u.cache&&Sf(n,[pn],a,!0),Bo(),s=x.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=cg(t,n,s,a);break t}else if(s!==c){c=vi(Error(r(424)),n),No(c),n=cg(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Je=Mi(t.firstChild),Tn=n,Te=!0,Ga=null,bi=!0,a=a0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(ws(),s===c){n=xa(t,n,a);break t}yn(t,n,s,a)}n=n.child}return n;case 26:return Er(t,n),t===null?(a=Fx(n.type,null,n.pendingProps,null))?n.memoizedState=a:Te||(n.stateNode=_x(n.type,n.pendingProps,Kt.current,n)):n.memoizedState=Fx(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return lt(n),t===null&&Te&&(s=n.stateNode=Px(n.type,n.pendingProps,Kt.current),Tn=n,bi=!0,c=Je,as(n.type)?(ih=c,Je=Mi(s.firstChild)):Je=c),yn(t,n,n.pendingProps.children,a),Er(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Te&&((c=s=Je)&&(s=db(s,n.type,n.pendingProps,bi),s!==null?(n.stateNode=s,Tn=n,Je=Mi(s.firstChild),bi=!1,c=!0):c=!1),c||Va(n)),lt(n),c=n.type,u=n.pendingProps,x=t!==null?t.memoizedProps:null,s=u.children,jd(c,u)?s=null:x!==null&&jd(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Pf(t,n,oS,null,null,a),Gr._currentValue=c),Er(t,n),yn(t,n,s,a),n.child;case 6:return t===null&&Te&&((t=a=Je)&&(a=hb(a,n.pendingProps,bi),a!==null?(n.stateNode=a,Tn=n,Je=null,t=!0):t=!1),t||Va(n)),null;case 13:return ug(t,n,a);case 4:return z(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Is(n,null,s,a):yn(t,n,s,a),n.child;case 11:return eg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Er(t,n),yn(t,n,s,a),n.child;case 8:return yn(t,n,n.pendingProps.children,a),n.child;case 12:return yn(t,n,n.pendingProps.children,a),n.child;case 10:return hg(t,n,a);case 9:return c=n.type._context,s=n.pendingProps.children,Ns(n),c=Un(c),s=s(c),n.flags|=1,yn(t,n,s,a),n.child;case 14:return ng(t,n,n.type,n.pendingProps,a);case 15:return ig(t,n,n.type,n.pendingProps,a);case 19:return rd(t,n,a);case 31:return gS(t,n,a);case 22:return ag(t,n,a,n.pendingProps);case 24:return Ns(n),s=Un(pn),t===null?(c=Mf(),c===null&&(c=Qe,u=bf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:s,cache:c},Af(n),Xa(n,pn,c)):((t.lanes&a)!==0&&(Rf(t,n),Fo(n,null,null,a),Bo()),c=t.memoizedState,u=n.memoizedState,c.parent!==s?(c={parent:s,cache:s},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Xa(n,pn,s)):(s=u.cache,Xa(n,pn,s),s!==c.cache&&Sf(n,[pn],a,!0))),yn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Te&&Kl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Er(t,n),yn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function _a(t){t.flags|=4}function ld(t,n,a,s,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Xx(n,s):Xx(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Zg())t.flags|=8192;else throw zs=ic,Tf}else t.flags&=-16777217}function mg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!kx(n))if(Zg())t.flags|=8192;else throw zs=ic,Tf}function bc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Nl():536870912,t.lanes|=n,Cr|=n)}function qo(t,n){if(!Te)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags&1206910976,s|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function vS(t,n,a){var s=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),pa(pn),M(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(gr(n)?_a(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vf())),$e(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(_a(n),u!==null?($e(n),mg(n,u)):($e(n),ld(n,c,null,s,a))):u?u!==t.memoizedState?(_a(n),$e(n),mg(n,u)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&_a(n),$e(n),ld(n,c,t,s,a)),null;case 27:if(St(n),a=Kt.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&_a(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=kt.current,gr(n)?Wm(n):(t=Px(c,s,a),n.stateNode=t,_a(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(St(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&_a(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(u=kt.current,gr(n))Wm(n);else{var x=nl(Kt.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?x.createElement(c,{is:s.is}):x.createElement(c)}}u[Ft]=n,u[Vt]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;t:switch(Pn(u,c,s),c){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&_a(n)}}return $e(n),n.subtreeFlags&=-33554433,ld(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&_a(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Kt.current,gr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,c=Tn,c!==null)switch(c.tag){case 27:case 5:s=c.memoizedProps}t[Ft]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||px(t.nodeValue,a)),t||Va(n,!0)}else t=nl(t).createTextNode(s),t[Ft]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=gr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Ft]=n}else ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=gr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[Ft]=n}else ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),c=!1}else c=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,c=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(c=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==c&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),bc(n,n.updateQueue),$e(n),null);case 4:return M(),t===null&&Xd(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return pa(n.type),$e(n),null;case 19:if(Lf(n),s=n.memoizedState,s===null)return $e(n),null;if(c=(n.flags&128)!==0,u=s.rendering,u===null)if(c)qo(s,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=oc(t),u!==null){for(n.flags|=128,qo(s,!1),t=u.updateQueue,n.updateQueue=t,bc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Vm(a,t),a=a.sibling;return Ho(n,Ln.current&1|2),Te&&da(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&F()>Oc&&(n.flags|=128,c=!0,qo(s,!1),n.lanes=4194304)}else{if(!c)if(t=oc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,bc(n,t),qo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!Te)return $e(n),null}else 2*F()-s.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,qo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=F(),t.sibling=null,u=Ln.current,u=c?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Te?Ho(n,u):(a=u,ne(Nn,n),ne(Ln,a),Bn===null&&(Bn=n)),Te&&da(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return ri(n),Uf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&bc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&te(Os),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),pa(pn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function yS(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return pa(pn),M(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return St(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(r(340));ws()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ri(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));ws()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Lf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return M(),null;case 10:return pa(n.type),null;case 22:case 23:return ri(n),Uf(),t!==null&&te(Os),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return pa(pn),null;case 25:return null;default:return null}}function gg(t,n){switch(xf(n),n.tag){case 3:pa(pn),M();break;case 26:case 27:case 5:St(n);break;case 4:M();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:Lf(n);break;case 10:pa(n.type);break;case 22:case 23:ri(n),Uf(),t!==null&&te(Os);break;case 24:pa(pn)}}function Yo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var c=s.next;a=c;do{if((a.tag&t)===t){s=void 0;var u=a.create,x=a.inst;s=u(),x.destroy=s}a=a.next}while(a!==c)}}catch(E){ke(n,n.return,E)}}function Qa(t,n,a){try{var s=n.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var u=c.next;s=u;do{if((s.tag&t)===t){var x=s.inst,E=x.destroy;if(E!==void 0){x.destroy=void 0,c=n;var B=a,J=E;try{J()}catch(ft){ke(c,B,ft)}}}s=s.next}while(s!==u)}}catch(ft){ke(n,n.return,ft)}}function xg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{r0(n,a)}catch(s){ke(t,t.return,s)}}}function _g(t,n,a){a.props=Fs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ke(t,n,s)}}function Yi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var c=t.stateNode,u=ca(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Tx(u)),s=c.ref;break;case 7:if(t.stateNode===null){var x=new fi(t);m(t.child,!1,ub,x,void 0,void 0),t.stateNode=x}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){ke(t,n,E)}}function On(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(c){ke(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){ke(t,n,c)}else a.current=null}function Ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ux(t.stateNode,n[a])}function vg(t){for(var n=t.return;n!==null&&(ud(n)&&Ux(t.stateNode,n.stateNode),!cd(n));)n=n.return}function Wo(t){for(var n=t.return;n!==null&&(ud(n)&&fb(t.stateNode,n.stateNode),!cd(n));)n=n.return}function cd(t){return t.tag===5||t.tag===3||t.tag===27}function ud(t){return t&&t.tag===7&&t.stateNode!==null}function fd(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(c){ke(t,t.return,c)}}function dd(t,n,a){try{var s=t.stateNode;YS(s,t.type,a,n),s[Vt]=n}catch(c){ke(t,t.return,c)}}function yg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&as(t.type)||t.tag===4}function hd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||yg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&as(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function pd(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Xi)),Ec(t,s),ye=!0;else if(c!==4&&(c===27&&(Ec(t,s),s=null,as(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(pd(t,n,a,s),t=t.sibling;t!==null;)pd(t,n,a,s),t=t.sibling}function Mc(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ec(t,s),ye=!0;else if(c!==4&&(c===27&&(Ec(t,s),s=null,as(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mc(t,n,a,s),t=t.sibling;t!==null;)Mc(t,n,a,s),t=t.sibling}function Sg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Pn(n,s,a),n[Ft]=t,n[Vt]=a}catch(u){ke(t,t.return,u)}}var Tc=!1,oi=null;function bg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Tc=!0)}var Wi=null;function Eg(){var t=Wi;return Wi=null,t}var Qn=0;function Mr(t,n,a,s,c){return Qn=0,Mg(t.child,n,a,s,c)}function Mg(t,n,a,s,c){for(var u=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(s!==null){var E=Qd(x);s.push(E),E.view&&(u=!0)}else u||Qd(x).view&&(u=!0);Tc=!0,Ex(x,Qn===0?n:n+"_"+Qn,a),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Mg(t.child,n,a,s,c)&&(u=!0));t=t.sibling}return u}function ji(t,n){for(;t!==null;)t.tag===5?Mx(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ji(t.child,n)),t=t.sibling}function Ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ua(n.default,n.share),n!=="none"&&(Mr(t,a,n,null,!1)||ji(t.child,!1))}t=t.sibling}}function md(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,c=ca(s,a),u=ua(s.default,a.paired?s.share:s.enter);u!=="none"?Mr(t,c,u,null,!1)?(Ac(t),a.paired||n||Nr(t,s.onEnter)):ji(t.child,!1):Ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)md(t,n),t=t.sibling;else Ac(t)}function gd(t){if(oi!==null&&oi.size!==0){var n=oi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var c=n.get(s);if(c!==void 0){var u=ua(a.default,a.share);if(u!=="none"&&(Mr(t,s,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Nr(t,a.onShare)):ji(t.child,!1)),n.delete(s),n.size===0)break}}}gd(t)}t=t.sibling}}}function xd(t){if(t.tag===30){var n=t.memoizedProps,a=ca(n,t.stateNode),s=oi!==null?oi.get(a):void 0,c=ua(n.default,s!==void 0?n.share:n.exit);c!=="none"&&(Mr(t,a,c,null,!1)?s!==void 0?(c=t.stateNode,s.paired=c,c.paired=s,oi.delete(a),Nr(t,n.onShare)):Nr(t,n.onExit):ji(t.child,!1)),oi!==null&&gd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t),t=t.sibling;else oi!==null&&gd(t)}function Tg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ca(n,t.stateNode);n=ua(n.default,n.update),t.flags&=-5,n!=="none"&&Mr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Tg(t);t=t.sibling}}function _d(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ji(t.child,!1))}_d(t)}t=t.sibling}}function Rc(t){if(t.tag===30)t.stateNode.paired=null,ji(t.child,!1),_d(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rc(t),t=t.sibling;else _d(t)}function Ag(t){for(t=t.child;t!==null;)t.tag===30?ji(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ag(t),t=t.sibling}function vd(t,n,a,s,c,u,x){for(var E=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(u!==null&&Qn<u.length){var J=u[Qn],ft=Qd(B);(J.view||ft.view)&&(E=!0);var Et;if(Et=(t.flags&4)===0)if(ft.clip)Et=!0;else{Et=J.rect;var K=ft.rect;Et=Et.y!==K.y||Et.x!==K.x||Et.height!==K.height||Et.width!==K.width}Et&&(t.flags|=4),ft.abs?ft=!J.abs:(J=J.rect,ft=ft.rect,ft=J.height!==ft.height||J.width!==ft.width),ft&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Ex(B,Qn===0?a:a+"_"+Qn,c),E&&(t.flags&4)!==0||(Wi===null&&(Wi=[]),Wi.push(B,Qn===0?s:s+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:vd(t,n.child,a,s,c,u,x)&&(E=!0));n=n.sibling}return E}function Rg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,c=ca(a,s),u=ua(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Qn=0,c=vd(s,E,c,c,u,x,!1),(t.flags&4)!==0&&c&&Nr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Rg(t);t=t.sibling}}var An=!1,Ge=!1,Zi=!1,yd=!1,Cg=typeof WeakSet=="function"?WeakSet:Set,Rn=null,Ki=!1,jo=!1,Cc=!1,Sd=!1;function SS(t,n,a){if(t=t.containerInfo,Yd=Vr,t=Nm(t),of(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break t}var E=0,B=-1,J=-1,ft=0,Et=0,K=t,ct=null;e:for(;;){for(var Gt;K!==s||u!==0&&K.nodeType!==3||(B=E+u),K!==x||c!==0&&K.nodeType!==3||(J=E+c),K.nodeType===3&&(E+=K.nodeValue.length),(Gt=K.firstChild)!==null;)ct=K,K=Gt;for(;;){if(K===t)break e;if(ct===s&&++ft===u&&(B=E),ct===x&&++Et===c&&(J=E),(Gt=K.nextSibling)!==null)break;K=ct,ct=K.parentNode}K=Gt}s=B===-1||J===-1?null:{start:B,end:J}}else s=null}s=s||{start:0,end:0}}else s=null;for(Wd={focusedElem:t,selectionRange:s},Vr=!1,a=(a&335544064)===a,Rn=n,n=a?9270:1024;Rn!==null;){if(t=Rn,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&xd(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&bg(t),wc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&xd(s),wc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&bg(t),wc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Rn=s):(a&&Tg(t),wc(a))}}oi=null}function wc(t){for(;Rn!==null;){var n=Rn,a=t,s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&s!==null){a=void 0,c=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var x=Fs(n.type,c);a=u.getSnapshotBeforeUpdate(x,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(E){ke(n,n.return,E)}}break;case 3:if((c&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)th(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":th(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ca(s.memoizedProps,s.stateNode),c=n.memoizedProps,c=ua(c.default,c.update),c!=="none"&&Mr(s,a,c,s.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Rn=s;break}Rn=n.return}}function wg(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Qi(t,a),s&4&&Yo(5,a);break;case 1:if(Qi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){ke(a,a.return,x)}else{var c=Fs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){ke(a,a.return,x)}}s&64&&xg(a),s&512&&Yi(a,a.return);break;case 3:if(Qi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{r0(t,n)}catch(x){ke(a,a.return,x)}}break;case 27:n===null&&s&4&&Sg(a);case 26:case 5:Qi(t,a),n===null&&s&4&&fd(a),s&512&&Yi(a,a.return);break;case 12:Qi(t,a);break;case 31:Qi(t,a),s&4&&Lg(t,a);break;case 13:Qi(t,a),s&4&&Og(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=LS.bind(null,a),pb(t,a))));break;case 22:if(s=a.memoizedState!==null||An,!s){var u=n!==null&&n.memoizedState!==null||Ge;n=An,c=Ge,An=s,(Ge=u)&&!c?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Li(t,a,s)):Qi(t,a),An=n,Ge=c}break;case 30:Qi(t,a),s&512&&Yi(a,a.return);break;case 7:s&512&&Yi(a,a.return);default:Qi(t,a)}}function bd(t,n){for(t=t.child;t!==null;)Dg(t,n),t=t.sibling}function Dg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){ke(t,t.return,B)}Ed(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ye=!0}catch(B){ke(t,t.return,B)}break;case 18:try{var E=t.stateNode;n?bx(E,!0):bx(t.stateNode,!1)}catch(B){ke(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&bd(t,n);break;default:bd(t,n)}}function Ed(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Dg(a,s);break t;case 22:a.memoizedState===null&&Ed(a,s);break t;default:Ed(a,s)}}t=t.sibling}}function Ug(t){var n=t.alternate;n!==null&&(t.alternate=null,Ug(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ke(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Jn=!1;function Ui(t,n,a){for(a=a.child;a!==null;)Ng(t,n,a),a=a.sibling}function Ng(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(de,a)}catch{}switch(a.tag){case 26:Ge||On(a,n),Ui(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ge&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ge||On(a,n),Wo(a);var s=en,c=Jn;as(a.type)&&(en=a.stateNode,Jn=!1),Ui(t,n,a),zx(a.stateNode,a.type,a.memoizedProps),en=s,Jn=c;break;case 5:Ge||On(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),s=en,c=Jn,en=null,Ui(t,n,a),en=s,Jn=c,en!==null)if(Jn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),ye=!0}catch(u){ke(a,n,u)}else try{en.removeChild(a.stateNode),ye=!0}catch(u){ke(a,n,u)}break;case 18:en!==null&&(Jn?(t=en,Sx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Xr(t)):Sx(en,a.stateNode));break;case 4:s=en,c=Jn,en=a.stateNode.containerInfo,Jn=!0,Ui(t,n,a),en=s,Jn=c;break;case 0:case 11:case 14:case 15:Qa(2,a,n),Ge||Qa(4,a,n),Ui(t,n,a);break;case 1:Ge||(On(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&_g(a,n,s)),Ui(t,n,a);break;case 21:Ui(t,n,a);break;case 22:Ge=(s=Ge)||a.memoizedState!==null,Ui(t,n,a),Ge=s;break;case 30:On(a,n),Ui(t,n,a);break;case 7:Ge||On(a,n),Ui(t,n,a);break;default:Ui(t,n,a)}}function Lg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Xr(t)}catch(a){ke(n,n.return,a)}}}function Og(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Xr(t)}catch(a){ke(n,n.return,a)}}function bS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Cg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Cg),n;default:throw Error(r(435,t.tag))}}function Dc(t,n){var a=bS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var c=OS.bind(null,t,s);s.then(c,c)}})}function kn(t,n,a){var s=n.deletions;if(s!==null)for(var c=0;c<s.length;c++){var u=s[c],x=t,E=n,B=E;t:for(;B!==null;){switch(B.tag){case 27:if(as(B.type)){en=B.stateNode,Jn=!1;break t}break;case 5:en=B.stateNode,Jn=!1;break t;case 3:case 4:en=B.stateNode.containerInfo,Jn=!0;break t}B=B.return}if(en===null)throw Error(r(160));Ng(x,E,u),en=null,Jn=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Pg(n,t,a),n=n.sibling}var Ni=null;function Pg(t,n,a){var s=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var x=s[u];x.ref.impl=x.nextImpl}kn(n,t,a),qn(t),c&4&&(Qa(3,t,t.return),Yo(3,t),Qa(5,t,t.return));break;case 1:kn(n,t,a),qn(t),c&512&&(Ge||s===null||On(s,s.return)),c&64&&An&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ni,kn(n,t,a),qn(t),c&512&&(Ge||s===null||On(s,s.return)),c&4)if(c=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(An)t.stateNode=_x(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":s=c.getElementsByTagName("title")[0],(!s||s[Le]||s[Ft]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=c.createElement(n),c.head.insertBefore(s,c.querySelector("head > title"))),Pn(s,n,a),s[Ft]=t,Pe(s),n=s;break t;case"link":if(u=Vx("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(s=u[x],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break e}}s=c.createElement(n),Pn(s,n,a),c.head.appendChild(s);break;case"meta":if(u=Vx("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(s=u[x],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break e}}s=c.createElement(n),Pn(s,n,a),c.head.appendChild(s);break;default:throw Error(r(468,n))}s[Ft]=t,Pe(s),n=s}t.stateNode=n}else An||oh(u,t.type,t.stateNode);else t.stateNode=Gx(u,a,t.memoizedProps);else c!==a?(c===null?(n=s.stateNode,n===null||Ge||n.parentNode.removeChild(n)):c.count--,a===null?An||oh(u,t.type,t.stateNode):Gx(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&dd(t,t.memoizedProps,s.memoizedProps);break;case 27:kn(n,t,a),qn(t),c&512&&(Ge||s===null||On(s,s.return)),s!==null&&c&4&&dd(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=Zi,Zi=!1,kn(n,t,a),Zi=u,qn(t),c&512&&(Ge||s===null||On(s,s.return)),t.flags&32){n=t.stateNode;try{rr(n,""),ye=!0}catch(ft){ke(t,t.return,ft)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,dd(t,n,s!==null?s.memoizedProps:n)),c&1024&&(yd=!0);break;case 6:if(kn(n,t,a),qn(t),c&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ye=!0}catch(ft){ke(t,t.return,ft)}}break;case 3:if(ye=!1,qc=null,u=Ni,Ni=il(n.containerInfo),kn(n,t,a),Ni=u,qn(t),c&4&&s!==null&&s.memoizedState.isDehydrated)try{Xr(n.containerInfo)}catch(ft){ke(t,t.return,ft)}yd&&(yd=!1,zg(t)),ye=!1;break;case 4:c=Zi,Zi=An,s=nm(),u=Ni,Ni=il(t.stateNode.containerInfo),kn(n,t,a),qn(t),Ni=u,ye&&jo&&(Cc=!0),ye=s,Zi=c;break;case 12:kn(n,t,a),qn(t);break;case 31:kn(n,t,a),qn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 13:kn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Lc=F()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 22:u=t.memoizedState!==null,x=s!==null&&s.memoizedState!==null;var E=An,B=Ge,J=Zi;An=E||u,Zi=J||u,Ge=B||x,kn(n,t,a),Ge=B,Zi=J,An=E,qn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||x||An||Ge||(n=x||Ge,a=An,s=Ge,An=u||An,Ge=n,Ja(t,2),An=a,Ge=s),!u&&Zi||bd(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Dc(t,a))));break;case 19:kn(n,t,a),qn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 30:c&512&&(Ge||s===null||On(s,s.return)),c=nm(),u=jo,x=(a&335544064)===a,E=t.memoizedProps,jo=x&&ua(E.default,E.update)!=="none",kn(n,t,a),qn(t),x&&s!==null&&ye&&(t.flags|=4),jo=u,ye=c;break;case 21:break;case 7:c&512&&(Ge||s===null||On(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:kn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(yg(s)){a=s;break}s=s.return}s=null;for(var c=t.return;c!==null;){if(ud(c)){var u=c.stateNode;s===null?s=[u]:s.push(u)}if(cd(c))break;c=c.return}var x=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,B=hd(t);Mc(t,B,E,x);break;case 5:var J=a.stateNode;a.flags&32&&(rr(J,""),a.flags&=-33);var ft=hd(t);Mc(t,ft,J,x);break;case 3:case 4:var Et=a.stateNode.containerInfo,K=hd(t);pd(t,K,Et,x);break;default:throw Error(r(161))}}catch(ct){ke(t,t.return,ct)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function zg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;zg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Vr=!0,n.reset(),Vr=!1),t=t.sibling}}function Tr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ig(n,t),n=n.sibling;else Rg(n)}function Ig(t,n){var a=t.alternate;if(a===null)md(t,!1);else switch(t.tag){case 3:if(Sd=Ki=!1,Eg(),Tr(n,t),!Ki&&!Cc){if(t=Wi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var c=t[s+1];Mx(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sd=!0}Wi=null;break;case 5:Tr(n,t);break;case 4:s=Ki,Ki=!1,Tr(n,t),Ki&&(Cc=!0),Ki=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?md(t,!1):Tr(n,t));break;case 30:s=Ki,c=Eg(),Ki=!1,Tr(n,t),Ki&&(t.flags|=4);var u=t.memoizedProps,x=t.stateNode;n=ca(u,x),x=ca(a.memoizedProps,x);var E=ua(u.default,u.update);E==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Qn=0,n=vd(t,a,n,x,E,u,!0),Qn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Nr(t,t.memoizedProps.onUpdate),Wi=c):c!==null&&(c.push.apply(c,Wi),Wi=c),Ki=(t.flags&32)!==0?!0:s;break;default:Tr(n,t)}}function Qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)wg(t,n.alternate,n),n=n.sibling}function Ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Qa(4,a,a.return),Ja(a,s);break;case 1:On(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&_g(a,a.return,c),Ja(a,s);break;case 27:(s&2)!==0&&zx(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),Ja(a,s);break;case 6:Wo(a);break;case 26:On(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ge||c.parentNode.removeChild(c),Ja(a,s);break;case 22:a.memoizedState===null&&Ja(a,s);break;case 30:On(a,a.return),Ja(a,s);break;case 7:On(a,a.return);default:Ja(a,s)}t=t.sibling}}function Li(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,c=t,u=n,x=u.flags,E=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Li(c,u,a),Yo(4,u);break;case 1:if(Li(c,u,a),s=u,c=s.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ft){ke(s,s.return,ft)}if(s=u,c=s.updateQueue,c!==null){var B=s.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)s0(J[c],B)}catch(ft){ke(s,s.return,ft)}}E&&x&64&&xg(u),Yi(u,u.return);break;case 27:(a&2)!==0&&Sg(u);case 5:u.tag!==5&&u.tag!==27||vg(u),Li(c,u,a),E&&s===null&&x&4&&fd(u),Yi(u,u.return);break;case 6:vg(u);break;case 26:B=u.stateNode,u.memoizedState!==null||B===null||An||oh(il(B.ownerDocument),u.type,B),Li(c,u,a),E&&s===null&&x&4&&fd(u),Yi(u,u.return);break;case 12:Li(c,u,a);break;case 31:Li(c,u,a),E&&x&4&&Lg(c,u);break;case 13:Li(c,u,a),E&&x&4&&Og(c,u);break;case 22:u.memoizedState===null&&Li(c,u,a),Yi(u,u.return);break;case 30:Li(c,u,a),Yi(u,u.return);break;case 7:Yi(u,u.return);default:Li(c,u,a)}n=n.sibling}}function Md(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Lo(a))}function Td(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Lo(t))}function Ei(t,n,a,s){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Bg(t,n,a,s),n=n.sibling;else c&&Ag(n)}function Bg(t,n,a,s){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Rc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,s),u&2048&&Yo(9,n);break;case 1:Ei(t,n,a,s);break;case 3:Ei(t,n,a,s),c&&Sd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Lo(u)));break;case 12:if(u&2048){Ei(t,n,a,s),u=n.stateNode;try{var x=n.memoizedProps,E=x.id,B=x.onPostCommit;typeof B=="function"&&B(E,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(J){ke(n,n.return,J)}}else Ei(t,n,a,s);break;case 31:Ei(t,n,a,s);break;case 13:Ei(t,n,a,s);break;case 23:break;case 22:x=n.stateNode,E=n.alternate,n.memoizedState!==null?(c&&E!==null&&E.memoizedState===null&&Rc(E),x._visibility&2?Ei(t,n,a,s):Zo(t,n)):(c&&E!==null&&E.memoizedState!==null&&Rc(n),x._visibility&2?Ei(t,n,a,s):(x._visibility|=2,Ar(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Md(E,n);break;case 24:Ei(t,n,a,s),u&2048&&Td(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(ji(u.child,!0),ji(n.child,!0))),Ei(t,n,a,s);break;default:Ei(t,n,a,s)}}function Ar(t,n,a,s,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,x=n,E=a,B=s,J=x.flags;switch(x.tag){case 0:case 11:case 15:Ar(u,x,E,B,c),Yo(8,x);break;case 23:break;case 22:var ft=x.stateNode;x.memoizedState!==null?ft._visibility&2?Ar(u,x,E,B,c):Zo(u,x):(ft._visibility|=2,Ar(u,x,E,B,c)),c&&J&2048&&Md(x.alternate,x);break;case 24:Ar(u,x,E,B,c),c&&J&2048&&Td(x.alternate,x);break;default:Ar(u,x,E,B,c)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,c=s.flags;switch(s.tag){case 22:Zo(a,s),c&2048&&Md(s.alternate,s);break;case 24:Zo(a,s),c&2048&&Td(s.alternate,s);break;default:Zo(a,s)}n=n.sibling}}var Hs=8192;function Gs(t,n,a){if(t.subtreeFlags&Hs)for(t=t.child;t!==null;)Fg(t,n,a),t=t.sibling}function Fg(t,n,a){switch(t.tag){case 26:Gs(t,n,a),t.flags&Hs&&(t.memoizedState!==null?Cb(a,Ni,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Yx(a,t)));break;case 5:Gs(t,n,a),t.flags&Hs&&(t=t.stateNode,(n&335544128)===n&&Yx(a,t));break;case 3:case 4:var s=Ni;Ni=il(t.stateNode.containerInfo),Gs(t,n,a),Ni=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Hs,Hs=16777216,Gs(t,n,a),Hs=s):Gs(t,n,a));break;case 30:if((t.flags&Hs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var c=t.stateNode;c.paired=null,oi===null&&(oi=new Map),oi.set(s,c)}Gs(t,n,a);break;default:Gs(t,n,a)}}function Hg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ko(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Rn=s,Vg(s,t)}Hg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gg(t),t=t.sibling}function Gg(t){switch(t.tag){case 0:case 11:case 15:Ko(t),t.flags&2048&&Qa(9,t,t.return);break;case 3:Ko(t);break;case 12:Ko(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uc(t)):Ko(t);break;default:Ko(t)}}function Uc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Rn=s,Vg(s,t)}Hg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),Uc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uc(n));break;default:Uc(n)}t=t.sibling}}function Vg(t,n){for(;Rn!==null;){var a=Rn;switch(a.tag){case 0:case 11:case 15:Qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Rn=s;else t:for(a=t;Rn!==null;){s=Rn;var c=s.sibling,u=s.return;if(Ug(s),s===a){Rn=null;break t}if(c!==null){c.return=u,Rn=c;break t}Rn=u}}}var ES={getCacheForType:function(t){var n=Un(pn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(pn).controller.signal}},MS=typeof WeakMap=="function"?WeakMap:Map,He=0,Qe=null,Ae=null,we=0,Xe=0,li=null,$a=!1,Rr=!1,Ad=!1,va=0,sn=0,ts=0,Vs=0,Nc=0,ci=0,Cr=0,Qo=null,$n=null,Rd=!1,Lc=0,Xg=0,Oc=1/0,Pc=null,es=null,nn=0,Oi=null,Xs=null,Ji=0,Cd=0,wd=null,kg=null,wr=null,Dr=null,Ur=null,Jo=0,zc=null;function ui(){return(He&2)!==0&&we!==0?we&-we:Ut.T!==null?Fd():mt()}function qg(){if(ci===0)if((we&536870912)===0||Te){var t=Ss;Ss<<=1,(Ss&3932160)===0&&(Ss=262144),ci=t}else ci=536870912;return t=Nn.current,t!==null&&(t.flags|=32),ci}function Nr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Tx(ca(t.memoizedProps,a))),Dr===null&&(Dr=[]),Dr.push(n.bind(null,s))}}function ti(t,n,a){(t===Qe&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)&&(Lr(t,0),ns(t,we,ci,!1)),Ms(t,a),((He&2)===0||t!==Qe)&&(t===Qe&&((He&2)===0&&(Vs|=a),sn===4&&ns(t,we,ci,!1)),$i(t))}function Yg(t,n,a){if((He&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Vi(t,n),c=s?RS(t,n):Ud(t,n,!0),u=s;do{if(c===0){Rr&&!s&&ns(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!TS(a)){c=Ud(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var E=t;c=Qo;var B=E.current.memoizedState.isDehydrated;if(B&&(Lr(E,x).flags|=256),x=Ud(E,x,!1),x!==2&&x!==6){if(Ad&&!B){E.errorRecoveryDisabledLanes|=u,Vs|=u,c=4;break t}u=$n,$n=c,u!==null&&($n===null?$n=u:$n.push.apply($n,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){Lr(t,0),ns(t,n,0,!0);break}t:{switch(s=t,u=c,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ns(s,n,ci,!$a);break t;case 2:$n=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Lc+300-F(),10<c)){if(ns(s,n,ci,!$a),Es(s,0,!0)!==0)break t;Ji=n,s.timeoutHandle=Kd(Wg.bind(null,s,a,$n,Pc,Rd,n,ci,Vs,Cr,$a,u,"Throttled",-0,0),c);break t}Wg(s,a,$n,Pc,Rd,n,ci,Vs,Cr,$a,u,null,-0,0)}}break}while(!0);$i(t)}function Wg(t,n,a,s,c,u,x,E,B,J,ft,Et,K,ct){t.timeoutHandle=-1;var Gt=n.subtreeFlags,Jt=(u&335544064)===u;if(Et=null,(Jt||Gt&8192||(Gt&16785408)===16785408)&&(Et={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Xi},oi=null,Fg(n,u,Et),Jt&&(Gt=Et,Jt=t.containerInfo,Jt=(Jt.nodeType===9?Jt:Jt.ownerDocument).__reactViewTransition,Jt!=null&&(Gt.count++,Gt.waitingForViewTransition=!0,Gt=rl.bind(Gt),Jt.finished.then(Gt,Gt))),Gt=(u&62914560)===u?Lc-F():(u&4194048)===u?Xg-F():0,Gt=wb(Et,Gt),Gt!==null)){Ji=u,t.cancelPendingCommit=Gt(ex.bind(null,t,n,u,a,s,c,x,E,B,J,ft,Et,null,K,ct)),ns(t,u,x,!J);return}ex(t,n,u,a,s,c,x,E,B,J,ft,Et)}function TS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var c=a[s],u=c.getSnapshot;c=c.value;try{if(!si(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ns(t,n,a,s){n=vo(t,n),n&=~Nc,n&=~Vs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var c=n;0<c;){var u=31-Gn(c),x=1<<u;s[u]=-1,c&=~x}a!==0&&Ll(t,a,n)}function Ic(){return(He&6)===0?($o(0),!1):!0}function Dd(){if(Ae!==null){if(Xe===0)var t=Ae.return;else t=Ae,ha=Ds=null,Bf(t),vr=null,zo=0,t=Ae;for(;t!==null;)gg(t.alternate,t),t=t.return;Ae=null}}function Lr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ZS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ji=0,Dd(),Qe=t,Ae=a=fa(t.current,null),we=n,Xe=0,li=null,$a=!1,Rr=Vi(t,n),Ad=!1,Cr=ci=Nc=Vs=ts=sn=0,$n=Qo=null,Rd=!1,va=vo(t,n),ql(),a}function jg(t,n){ge=null,Ut.H=gc,n===_r||n===nc?(n=e0(),Xe=3):n===Tf?(n=e0(),Xe=4):Xe=n===$f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,li=n,Ae===null&&(sn=1,xc(t,vi(n,t.current)))}function Zg(){var t=Nn.current;return t===null?!0:(we&4194048)===we?Bn===null:(we&62914560)===we||(we&536870912)!==0?t===Bn:!1}function Kg(){var t=Ut.H;return Ut.H=gc,t===null?gc:t}function Qg(){var t=Ut.A;return Ut.A=ES,t}function Bc(){sn=4,$a||(we&4194048)!==we&&Nn.current!==null||(Rr=!0),(ts&134217727)===0&&(Vs&134217727)===0||Qe===null||ns(Qe,we,ci,!1)}function Ud(t,n,a){var s=He;He|=2;var c=Kg(),u=Qg();(Qe!==t||we!==n)&&(Pc=null,Lr(t,n)),n=!1;var x=sn;t:do try{if(Xe!==0&&Ae!==null){var E=Ae,B=li;switch(Xe){case 8:Dd(),x=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var J=Xe;if(Xe=0,li=null,Or(t,E,B,J),a&&Rr){x=0;break t}break;default:J=Xe,Xe=0,li=null,Or(t,E,B,J)}}AS(),x=sn;break}catch(ft){jg(t,ft)}while(!0);return n&&t.shellSuspendCounter++,ha=Ds=null,He=s,Ut.H=c,Ut.A=u,Ae===null&&(Qe=null,we=0,ql()),x}function AS(){for(;Ae!==null;)Jg(Ae)}function RS(t,n){var a=He;He|=2;var s=Kg(),c=Qg();Qe!==t||we!==n?(Pc=null,Oc=F()+500,Lr(t,n)):Rr=Vi(t,n);t:do try{if(Xe!==0&&Ae!==null){n=Ae;var u=li;e:switch(Xe){case 1:Xe=0,li=null,Or(t,n,u,1);break;case 2:case 9:if($m(u)){Xe=0,li=null,$g(n);break}n=function(){Xe!==2&&Xe!==9||Qe!==t||(Xe=7),$i(t)},u.then(n,n);break t;case 3:Xe=7;break t;case 4:Xe=5;break t;case 7:$m(u)?(Xe=0,li=null,$g(n)):(Xe=0,li=null,Or(t,n,u,7));break;case 5:var x=null;switch(Ae.tag){case 26:x=Ae.memoizedState;case 5:case 27:var E=Ae;if(x?kx(x):E.stateNode.complete){Xe=0,li=null;var B=E.sibling;if(B!==null)Ae=B;else{var J=E.return;J!==null?(Ae=J,Fc(J)):Ae=null}break e}}Xe=0,li=null,Or(t,n,u,5);break;case 6:Xe=0,li=null,Or(t,n,u,6);break;case 8:Dd(),sn=6;break t;default:throw Error(r(462))}}CS();break}catch(ft){jg(t,ft)}while(!0);return ha=Ds=null,Ut.H=s,Ut.A=c,He=a,Ae!==null?0:(Qe=null,we=0,ql(),sn)}function CS(){for(;Ae!==null&&!wt();)Jg(Ae)}function Jg(t){var n=pg(t.alternate,t,va);t.memoizedProps=t.pendingProps,n===null?Fc(t):Ae=n}function $g(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=og(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=og(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:Bf(n);var s=n;s===Tn&&(Te?(Ql(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(Ql(s),Te=!0));default:gg(a,n),n=Ae=Vm(n,va),n=pg(a,n,va)}t.memoizedProps=t.pendingProps,n===null?Fc(t):Ae=n}function Or(t,n,a,s){ha=Ds=null,Bf(n),vr=null,zo=0;var c=n.return;try{if(mS(t,c,n,a,we)){sn=1,xc(t,vi(a,t.current)),Ae=null;return}}catch(u){if(c!==null)throw Ae=c,u;sn=1,xc(t,vi(a,t.current)),Ae=null;return}n.flags&32768?(Te||s===1?t=!0:Rr||(we&536870912)!==0?t=!1:($a=t=!0,(s===2||s===9||s===3||s===6)&&(s=Nn.current,s!==null&&s.tag===13&&(s.flags|=16384))),tx(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){tx(n,$a);return}t=n.return;var a=vS(n.alternate,n,va);if(a!==null){Ae=a;return}if(n=n.sibling,n!==null){Ae=n;return}Ae=n=t}while(n!==null);sn===0&&(sn=5)}function tx(t,n){do{var a=yS(t.alternate,t);if(a!==null){a.flags&=32767,Ae=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ae=t;return}Ae=t=a}while(t!==null);sn=6,Ae=null}function ex(t,n,a,s,c,u,x,E,B,J,ft,Et){t.cancelPendingCommit=null;do Hc();while(nn!==0);if((He&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(Ae=Qe=null,we=0),Xs=n,Oi=t,Ji=a,wd=c,kg=s,wS(t,n,a,x,E,B,Et)}}function wS(t,n,a,s,c,u,x){var E=n.lanes|n.childLanes;if(Cd=E,E|=df,Vu(t,a,E,s,c,u),Dr=null,(a&335544064)===a?(Ur=iS(t),s=10262):(Ur=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,PS(Ct,function(){return Pd(),null})):(t.callbackNode=null,t.callbackPriority=0),Tc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Ut.T,Ut.T=null,c=jt.p,jt.p=2,u=He,He|=4;try{SS(t,n,a)}finally{He=u,jt.p=c,Ut.T=s}}nn=1,Tc?wr=eb(x,t.containerInfo,Ur,Nd,Ld,US,Od,Pd,DS):(Nd(),Ld(),Od())}function DS(t){if(nn!==0){var n=Oi.onRecoverableError;n(t,{componentStack:null})}}function US(){nn===3&&(nn=0,Ig(Xs,Oi),nn=4)}function Nd(){if(nn===1){nn=0;var t=Oi,n=Xs,a=Ji,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Ut.T,Ut.T=null;var c=jt.p;jt.p=2;var u=He;He|=4;try{jo=Cc=!1,Pg(n,t,a),a=Wd;var x=Nm(t.containerInfo),E=a.focusedElem,B=a.selectionRange;if(x!==E&&E&&E.ownerDocument&&Um(E.ownerDocument.documentElement,E)){if(B!==null&&of(E)){var J=B.start,ft=B.end;if(ft===void 0&&(ft=J),"selectionStart"in E)E.selectionStart=J,E.selectionEnd=Math.min(ft,E.value.length);else{var Et=E.ownerDocument||document,K=Et&&Et.defaultView||window;if(K.getSelection){var ct=K.getSelection(),Gt=E.textContent.length,Jt=Math.min(B.start,Gt),xe=B.end===void 0?Jt:Math.min(B.end,Gt);!ct.extend&&Jt>xe&&(x=xe,xe=Jt,Jt=x);var Q=Dm(E,Jt),Y=Dm(E,xe);if(Q&&Y&&(ct.rangeCount!==1||ct.anchorNode!==Q.node||ct.anchorOffset!==Q.offset||ct.focusNode!==Y.node||ct.focusOffset!==Y.offset)){var ot=Et.createRange();ot.setStart(Q.node,Q.offset),ct.removeAllRanges(),Jt>xe?(ct.addRange(ot),ct.extend(Y.node,Y.offset)):(ot.setEnd(Y.node,Y.offset),ct.addRange(ot))}}}}for(Et=[],ct=E;ct=ct.parentNode;)ct.nodeType===1&&Et.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<Et.length;E++){var bt=Et[E];bt.element.scrollLeft=bt.left,bt.element.scrollTop=bt.top}}Vr=!!Yd,Wd=Yd=null}finally{He=u,jt.p=c,Ut.T=s}}t.current=n,nn=2}}function Ld(){if(nn===2){nn=0;var t=Oi,n=Xs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ut.T,Ut.T=null;var s=jt.p;jt.p=2;var c=He;He|=4;try{wg(t,n.alternate,n)}finally{He=c,jt.p=s,Ut.T=a}}nn=3}}function Od(){if(nn===4||nn===3){nn=0;var t=wr;wr=null,Ht();var n=Oi,a=Xs,s=Ji,c=kg,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Xs=Oi=null,nx(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(es=null),pt(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(de,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Ut.T,u=jt.p,jt.p=2,Ut.T=null;try{for(var x=n.onRecoverableError,E=0;E<c.length;E++){var B=c[E];x(B.value,{componentStack:B.stack})}}finally{Ut.T=a,jt.p=u}}if(c=Dr,x=Ur,Ur=null,c!==null&&(Dr=null,x===null&&(x=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(x),a!==void 0&&t.finished.finally(a);(Ji&3)!==0&&Hc(),$i(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===zc?Jo++:(Jo=0,zc=n):(Jo=0,zc=null),$o(0)}}function nx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Lo(n)))}function Hc(){return wr!==null&&(wr.skipTransition(),wr=null),Nd(),Ld(),Od(),Pd()}function Pd(){if(nn!==5)return!1;var t=Oi,n=Cd;Cd=0;var a=pt(Ji),s=Ut.T,c=jt.p;try{jt.p=32>a?32:a,Ut.T=null,a=wd,wd=null;var u=Oi,x=Ji;if(nn=0,Xs=Oi=null,Ji=0,(He&6)!==0)throw Error(r(331));var E=He;if(He|=4,Gg(u.current),Bg(u,u.current,x,a),He=E,$o(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(de,u)}catch{}return!0}finally{jt.p=c,Ut.T=s,nx(t,n)}}function ix(t,n,a){n=vi(a,n),n=Jf(t.stateNode,n,2),t=Wa(t,n,2),t!==null&&(Ms(t,2),$i(t))}function ke(t,n,a){if(t.tag===3)ix(t,t,a);else for(;n!==null;){if(n.tag===3){ix(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(es===null||!es.has(s))){t=vi(a,t),a=$0(2),s=Wa(n,a,2),s!==null&&(tg(a,s,n,t),Ms(s,2),$i(s));break}}n=n.return}}function zd(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new MS;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(a)||(Ad=!0,c.add(a),t=NS.bind(null,t,n,a),n.then(t,t))}function NS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(we&a)===a&&((sn===4||sn===3&&(we&62914560)===we&&300>F()-Lc)&&(He&2)===0?Lr(t,0):Nc|=a,Cr===we&&(Cr=0)),$i(t)}function ax(t,n){n===0&&(n=Nl()),t=Rs(t,n),t!==null&&(Ms(t,n),$i(t))}function LS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ax(t,a)}function OS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),ax(t,a)}function PS(t,n){return Lt(t,n)}var Pr=null,zr=null,Id=!1,Gc=!1,Bd=!1,is=0;function $i(t){t!==zr&&t.next===null&&(zr===null?Pr=zr=t:zr=zr.next=t),Gc=!0,Id||(Id=!0,IS())}function $o(t,n){if(!Bd&&Gc){Bd=!0;do for(var a=!1,s=Pr;s!==null;){if(t!==0){var c=s.pendingLanes;if(c===0)var u=0;else{var x=s.suspendedLanes,E=s.pingedLanes;u=(1<<31-Gn(42|t)+1)-1,u&=c&~(x&~E),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,lx(s,u))}else u=we,u=Es(s,s===Qe?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Vi(s,u)||(a=!0,lx(s,u));s=s.next}while(a);Bd=!1}}function zS(){sx()}function sx(){Gc=Id=!1;var t=0;is!==0&&jS()&&(t=is);for(var n=F(),a=null,s=Pr;s!==null;){var c=s.next,u=rx(s,n);u===0?(s.next=null,a===null?Pr=c:a.next=c,c===null&&(zr=a)):(a=s,(t!==0||(u&3)!==0)&&(Gc=!0)),s=c}nn!==0&&nn!==5||$o(t),is!==0&&(is=0)}function rx(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var x=31-Gn(u),E=1<<x,B=c[x];B===-1?((E&a)===0||(E&s)!==0)&&(c[x]=Ul(E,n)):B<=n&&(t.expiredLanes|=E),u&=~E}if(n=Qe,a=we,a=Es(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&zt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Vi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&zt(s),pt(a)){case 2:case 8:a=Nt;break;case 32:a=Ct;break;case 268435456:a=Yt;break;default:a=Ct}return s=ox.bind(null,t),a=Lt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&zt(s),t.callbackPriority=2,t.callbackNode=null,2}function ox(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hc()&&t.callbackNode!==a)return null;var s=we;return s=Es(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Yg(t,s,n),rx(t,F()),t.callbackNode!=null&&t.callbackNode===a?ox.bind(null,t):null)}function lx(t,n){if(Hc())return null;Yg(t,n,!0)}function IS(){KS(function(){(He&6)!==0?Lt(At,zS):sx()})}function Fd(){if(is===0){var t=Ls;t===0&&(t=za,za<<=1,(za&261888)===0&&(za=256)),is=t}return is}function cx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function BS(t,n,a,s,c){if(n==="submit"&&a&&a.stateNode===c){var u=cx((c[Vt]||null).action),x=s.submitter;x&&(n=(n=x[Vt]||null)?cx(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var E=new Gl("action","action",null,s,c);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(is!==0){var B=new FormData(c,x);Wf(a,{pending:!0,data:B,method:c.method,action:u},null,B)}}else typeof u=="function"&&(E.preventDefault(),B=new FormData(c,x),Wf(a,{pending:!0,data:B,method:c.method,action:u},u,B))},currentTarget:c}]})}}for(var Hd=0;Hd<ff.length;Hd++){var Gd=ff[Hd],FS=Gd.toLowerCase(),HS=Gd[0].toUpperCase()+Gd.slice(1);Di(FS,"on"+HS)}Di(Pm,"onAnimationEnd"),Di(zm,"onAnimationIteration"),Di(Im,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(Zy,"onTransitionRun"),Di(Ky,"onTransitionStart"),Di(Qy,"onTransitionCancel"),Di(Bm,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),Fe("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Fe("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Fe("onBeforeInput",["compositionend","keypress","textInput","paste"]),Fe("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Fe("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Fe("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function ux(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],c=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var x=s.length-1;0<=x;x--){var E=s[x],B=E.instance,J=E.currentTarget;if(E=E.listener,B!==u&&c.isPropagationStopped())break t;u=E,c.currentTarget=J;try{u(c)}catch(ft){kl(ft)}c.currentTarget=null,u=B}else for(x=0;x<s.length;x++){if(E=s[x],B=E.instance,J=E.currentTarget,E=E.listener,B!==u&&c.isPropagationStopped())break t;u=E,c.currentTarget=J;try{u(c)}catch(ft){kl(ft)}c.currentTarget=null,u=B}}}}function Re(t,n){var a=n[se];a===void 0&&(a=n[se]=new Set);var s=t+"__bubble";a.has(s)||(fx(n,t,2,!1),a.add(s))}function Vd(t,n,a){var s=0;n&&(s|=4),fx(a,t,s,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function Xd(t){if(!t[Vc]){t[Vc]=!0,In.forEach(function(a){a!=="selectionchange"&&(GS.has(a)||Vd(a,!1,t),Vd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,Vd("selectionchange",!1,n))}}function fx(t,n,a,s){switch(t_(n)){case 2:var c=Lb;break;case 8:c=Ob;break;default:c=ch}a=c.bind(null,n,a,t),c=void 0,!Ku||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function kd(t,n,a,s,c){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var E=s.stateNode.containerInfo;if(E===c)break;if(x===4)for(x=s.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;E!==null;){if(x=Ne(E),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){s=u=x;continue t}E=E.parentNode}}s=s.return}fm(function(){var J=u,ft=ju(a),Et=[];t:{var K=Fm.get(t);if(K!==void 0){var ct=Gl,Gt=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":ct=Ty;break;case"focusin":Gt="focus",ct=tf;break;case"focusout":Gt="blur",ct=tf;break;case"beforeblur":case"afterblur":ct=tf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=Dy;break;case Pm:case zm:case Im:ct=gy;break;case Bm:ct=Ny;break;case"scroll":case"scrollend":ct=fy;break;case"wheel":ct=Oy;break;case"copy":case"cut":case"paste":ct=_y;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=gm;break;case"submit":ct=Cy;break;case"toggle":case"beforetoggle":ct=zy}var Jt=(n&4)!==0,xe=!Jt&&(t==="scroll"||t==="scrollend"),Q=Jt?K!==null?K+"Capture":null:K;Jt=[];for(var Y=J,ot;Y!==null;){var bt=Y;if(ot=bt.stateNode,bt=bt.tag,bt!==5&&bt!==26&&bt!==27||ot===null||Q===null||(bt=bo(Y,Q),bt!=null&&Jt.push(el(Y,bt,ot))),xe)break;Y=Y.return}0<Jt.length&&(K=new ct(K,Gt,null,a,ft),Et.push({event:K,listeners:Jt}))}}if((n&7)===0){t:{if(ct=t==="mouseover"||t==="pointerover",K=t==="mouseout"||t==="pointerout",ct&&a!==Wu&&(Gt=a.relatedTarget||a.fromElement)&&(Ne(Gt)||Gt[qt]))break t;(K||ct)&&(Gt=ft.window===ft?ft:(ct=ft.ownerDocument)?ct.defaultView||ct.parentWindow:window,K?(ct=a.relatedTarget||a.toElement,K=J,ct=ct?Ne(ct):null,ct!==null&&(xe=f(ct),Jt=ct.tag,ct!==xe||Jt!==5&&Jt!==27&&Jt!==6)&&(ct=null)):(K=null,ct=J),K!==ct&&(Jt=pm,bt="onMouseLeave",Q="onMouseEnter",Y="mouse",(t==="pointerout"||t==="pointerover")&&(Jt=gm,bt="onPointerLeave",Q="onPointerEnter",Y="pointer"),xe=K==null?Gt:Ve(K),ot=ct==null?Gt:Ve(ct),Gt=new Jt(bt,Y+"leave",K,a,ft),Gt.target=xe,Gt.relatedTarget=ot,bt=null,Ne(ft)===J&&(Jt=new Jt(Q,Y+"enter",ct,a,ft),Jt.target=ot,Jt.relatedTarget=xe,bt=Jt),xe=bt,Jt=K&&ct?O(K,ct,VS):null,K!==null&&dx(Et,Gt,K,Jt,!1),ct!==null&&xe!==null&&dx(Et,xe,ct,Jt,!0)))}t:{if(K=J?Ve(J):window,ct=K.nodeName&&K.nodeName.toLowerCase(),ct==="select"||ct==="input"&&K.type==="file")var Wt=Mm;else if(bm(K))if(Tm)Wt=Yy;else{Wt=ky;var De=Xy}else ct=K.nodeName,!ct||ct.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?J&&Yu(J.elementType)&&(Wt=Mm):Wt=qy;if(Wt&&(Wt=Wt(t,J))){Em(Et,Wt,a,ft);break t}De&&De(t,K,J)}switch(De=J?Ve(J):window,t){case"focusin":(bm(De)||De.contentEditable==="true")&&(ur=De,lf=J,Do=null);break;case"focusout":Do=lf=ur=null;break;case"mousedown":cf=!0;break;case"contextmenu":case"mouseup":case"dragend":cf=!1,Lm(Et,a,ft);break;case"selectionchange":if(jy)break;case"keydown":case"keyup":Lm(Et,a,ft)}var ee;if(nf)t:{switch(t){case"compositionstart":var le="onCompositionStart";break t;case"compositionend":le="onCompositionEnd";break t;case"compositionupdate":le="onCompositionUpdate";break t}le=void 0}else cr?ym(t,a)&&(le="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(le="onCompositionStart");le&&(xm&&a.locale!=="ko"&&(cr||le!=="onCompositionStart"?le==="onCompositionEnd"&&cr&&(ee=dm()):(Ba=ft,Qu="value"in Ba?Ba.value:Ba.textContent,cr=!0)),De=Xc(J,le),0<De.length&&(le=new mm(le,t,null,a,ft),Et.push({event:le,listeners:De}),ee?le.data=ee:(ee=Sm(a),ee!==null&&(le.data=ee)))),(ee=By?Fy(t,a):Hy(t,a))&&(le=Xc(J,"onBeforeInput"),0<le.length&&(De=new mm("onBeforeInput","beforeinput",null,a,ft),Et.push({event:De,listeners:le}),De.data=ee)),BS(Et,t,J,a,ft)}ux(Et,n)})}function el(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xc(t,n){for(var a=n+"Capture",s=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=bo(t,a),c!=null&&s.unshift(el(t,c,u)),c=bo(t,n),c!=null&&s.push(el(t,c,u))),t.tag===3)return s;t=t.return}return[]}function VS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function dx(t,n,a,s,c){for(var u=n._reactName,x=[];a!==null&&a!==s;){var E=a,B=E.alternate,J=E.stateNode;if(E=E.tag,B!==null&&B===s)break;E!==5&&E!==26&&E!==27||J===null||(B=J,c?(J=bo(a,u),J!=null&&x.unshift(el(a,J,B))):c||(J=bo(a,u),J!=null&&x.push(el(a,J,B)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var XS=/\r\n?/g,kS=/\u0000|\uFFFD/g;function hx(t){return(typeof t=="string"?t:""+t).replace(XS,`
`).replace(kS,"")}function px(t,n){return n=hx(n),hx(t)===n}function qe(t,n,a,s,c,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||rr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&rr(t,""+s);else return;break;case"className":zl(t,"class",s);break;case"tabIndex":zl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,s);break;case"style":cm(t,s,u);return;case"data":if(n!=="object"){zl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Il(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&qe(t,n,"name",c.name,c,null),qe(t,n,"formEncType",c.formEncType,c,null),qe(t,n,"formMethod",c.formMethod,c,null),qe(t,n,"formTarget",c.formTarget,c,null)):(qe(t,n,"encType",c.encType,c,null),qe(t,n,"method",c.method,c,null),qe(t,n,"target",c.target,c,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Il(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Xi);return;case"onScroll":s!=null&&Re("scroll",t);return;case"onScrollEnd":s!=null&&Re("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Il(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Re("beforetoggle",t),Re("toggle",t),Pl(t,"popover",s);break;case"xlinkActuate":oa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":oa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":oa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":oa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":oa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":oa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":oa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":oa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":oa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Pl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cy.get(a)||a,Pl(t,a,s);else return}ye=!0}function qd(t,n,a,s,c,u){switch(a){case"style":cm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")rr(t,s);else if(typeof s=="number"||typeof s=="bigint")rr(t,""+s);else return;break;case"onScroll":s!=null&&Re("scroll",t);return;case"onScrollEnd":s!=null&&Re("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Xi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ia.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Vt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,c);break t}ye=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Pl(t,a,s)}return}ye=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",t),Re("load",t);var s=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":s=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:qe(t,n,u,x,a,null)}}c&&qe(t,n,"srcSet",a.srcSet,a,null),s&&qe(t,n,"src",a.src,a,null);return;case"input":Re("invalid",t);var E=u=x=c=null,B=null,J=null;for(s in a)if(a.hasOwnProperty(s)){var ft=a[s];if(ft!=null)switch(s){case"name":c=ft;break;case"type":x=ft;break;case"checked":B=ft;break;case"defaultChecked":J=ft;break;case"value":u=ft;break;case"defaultValue":E=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(r(137,n));break;default:qe(t,n,s,ft,a,null)}}sm(t,u,E,B,J,x,c,!1);return;case"select":Re("invalid",t),s=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(E=a[c],E!=null))switch(c){case"value":u=E;break;case"defaultValue":x=E;break;case"multiple":s=E;default:qe(t,n,c,E,a,null)}n=u,a=x,t.multiple=!!s,n!=null?sr(t,!!s,n,!1):a!=null&&sr(t,!!s,a,!0);return;case"textarea":Re("invalid",t),u=c=s=null;for(x in a)if(a.hasOwnProperty(x)&&(E=a[x],E!=null))switch(x){case"value":s=E;break;case"defaultValue":c=E;break;case"children":u=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:qe(t,n,x,E,a,null)}om(t,s,c,u);return;case"option":for(B in a)a.hasOwnProperty(B)&&(s=a[B],s!=null)&&(B==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":qe(t,n,B,s,a,null));return;case"dialog":Re("beforetoggle",t),Re("toggle",t),Re("cancel",t),Re("close",t);break;case"iframe":case"object":Re("load",t);break;case"video":case"audio":for(s=0;s<tl.length;s++)Re(tl[s],t);break;case"image":Re("error",t),Re("load",t);break;case"details":Re("toggle",t);break;case"embed":case"source":case"link":Re("error",t),Re("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(s=a[J],s!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:qe(t,n,J,s,a,null)}return;default:if(Yu(n)){for(ft in a)a.hasOwnProperty(ft)&&(s=a[ft],s!==void 0&&qd(t,n,ft,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&qe(t,n,E,s,a,null))}var qS={};function YS(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,E=null,B=null,J=null,ft=null;for(ct in a){var Et=a[ct];if(a.hasOwnProperty(ct)&&Et!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":B=Et;default:s.hasOwnProperty(ct)||qe(t,n,ct,null,s,Et)}}for(var K in s){var ct=s[K];if(Et=a[K],s.hasOwnProperty(K)&&(ct!=null||Et!=null))switch(K){case"type":ct!==Et&&(ye=!0),u=ct;break;case"name":ct!==Et&&(ye=!0),c=ct;break;case"checked":ct!==Et&&(ye=!0),J=ct;break;case"defaultChecked":ct!==Et&&(ye=!0),ft=ct;break;case"value":ct!==Et&&(ye=!0),x=ct;break;case"defaultValue":ct!==Et&&(ye=!0),E=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(r(137,n));break;default:ct!==Et&&qe(t,n,K,ct,s,Et)}}ku(t,x,E,B,J,ft,u,c);return;case"select":ct=x=E=K=null;for(u in a)if(B=a[u],a.hasOwnProperty(u)&&B!=null)switch(u){case"value":break;case"multiple":ct=B;default:s.hasOwnProperty(u)||qe(t,n,u,null,s,B)}for(c in s)if(u=s[c],B=a[c],s.hasOwnProperty(c)&&(u!=null||B!=null))switch(c){case"value":u!==B&&(ye=!0),K=u;break;case"defaultValue":u!==B&&(ye=!0),E=u;break;case"multiple":u!==B&&(ye=!0),x=u;default:u!==B&&qe(t,n,c,u,s,B)}n=E,a=x,s=ct,K!=null?sr(t,!!a,K,!1):!!s!=!!a&&(n!=null?sr(t,!!a,n,!0):sr(t,!!a,a?[]:"",!1));return;case"textarea":ct=K=null;for(E in a)if(c=a[E],a.hasOwnProperty(E)&&c!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:qe(t,n,E,null,s,c)}for(x in s)if(c=s[x],u=a[x],s.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(ye=!0),K=c;break;case"defaultValue":c!==u&&(ye=!0),ct=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==u&&qe(t,n,x,c,s,u)}rm(t,K,ct);return;case"option":for(var Gt in a)K=a[Gt],a.hasOwnProperty(Gt)&&K!=null&&!s.hasOwnProperty(Gt)&&(Gt==="selected"?t.selected=!1:qe(t,n,Gt,null,s,K));for(B in s)K=s[B],ct=a[B],s.hasOwnProperty(B)&&K!==ct&&(K!=null||ct!=null)&&(B==="selected"?(K!==ct&&(ye=!0),t.selected=K&&typeof K!="function"&&typeof K!="symbol"):qe(t,n,B,K,s,ct));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)K=a[Jt],a.hasOwnProperty(Jt)&&K!=null&&!s.hasOwnProperty(Jt)&&qe(t,n,Jt,null,s,K);for(J in s)if(K=s[J],ct=a[J],s.hasOwnProperty(J)&&K!==ct&&(K!=null||ct!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(r(137,n));break;default:qe(t,n,J,K,s,ct)}return;default:if(Yu(n)){for(var xe in a)K=a[xe],a.hasOwnProperty(xe)&&K!==void 0&&!s.hasOwnProperty(xe)&&qd(t,n,xe,void 0,s,K);for(ft in s)K=s[ft],ct=a[ft],!s.hasOwnProperty(ft)||K===ct||K===void 0&&ct===void 0||qd(t,n,ft,K,s,ct);return}}for(var Q in a)K=a[Q],a.hasOwnProperty(Q)&&K!=null&&!s.hasOwnProperty(Q)&&qe(t,n,Q,null,s,K);for(Et in s)K=s[Et],ct=a[Et],!s.hasOwnProperty(Et)||K===ct||K==null&&ct==null||qe(t,n,Et,K,s,ct)}function mx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function WS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var c=a[s],u=c.transferSize,x=c.initiatorType,E=c.duration;if(u&&E&&mx(x)){for(x=0,E=c.responseEnd,s+=1;s<a.length;s++){var B=a[s],J=B.startTime;if(J>E)break;var ft=B.transferSize,Et=B.initiatorType;ft&&mx(Et)&&(B=B.responseEnd,x+=ft*(B<E?1:(E-J)/(B-J)))}if(--s,n+=8*(u+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Yd=null,Wd=null;function nl(t){return t.nodeType===9?t:t.ownerDocument}function gx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xx(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function _x(t,n,a,s){return a=nl(a).createElement(t),a[Ft]=s,a[Vt]=n,Pn(a,t,n),Pe(a),a}function jd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Zd=null;function jS(){var t=window.event;return t&&t.type==="popstate"?t===Zd?!1:(Zd=t,!0):(Zd=null,!1)}var Kd=typeof setTimeout=="function"?setTimeout:void 0,ZS=typeof clearTimeout=="function"?clearTimeout:void 0,vx=typeof Promise=="function"?Promise:void 0,yx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kd,KS=typeof queueMicrotask=="function"?queueMicrotask:typeof vx<"u"?function(t){return vx.resolve(null).then(t).catch(QS)}:Kd;function QS(t){setTimeout(function(){throw t})}function as(t){return t==="head"}function Sx(t,n){var a=n,s=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(c),Xr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")ah(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ah(a);for(var u=a.firstChild;u;){var x=u.nextSibling,E=u.nodeName;u[Le]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&ah(t.ownerDocument.body);a=c}while(a);Xr(n)}function bx(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Ex(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var c=s=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Mx(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function JS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Qd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return JS(n,a,t)}function $S(t){return t.documentElement.clientHeight}function tb(t){this.addEventListener("load",t),this.addEventListener("error",t)}function eb(t,n,a,s,c,u,x,E,B){var J=n.nodeType===9?n:n.ownerDocument;try{var ft=J.startViewTransition({update:function(){var K=J.defaultView,ct=K.navigation&&K.navigation.transition,Gt=J.fonts.status;s();var Jt=[];if(Gt==="loaded"&&($S(J),J.fonts.status==="loading"&&Jt.push(J.fonts.ready)),Gt=Jt.length,t!==null)for(var xe=t.suspenseyImages,Q=0,Y=0;Y<xe.length;Y++){var ot=xe[Y];if(!ot.complete){var bt=ot.getBoundingClientRect();if(0<bt.bottom&&0<bt.right&&bt.top<K.innerHeight&&bt.left<K.innerWidth){if(Q+=qx(ot),Q>Yc){Jt.length=Gt;break}ot=new Promise(tb.bind(ot)),Jt.push(ot)}}}if(0<Jt.length)return K=Promise.race([Promise.all(Jt),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(c,c),(ct?Promise.allSettled([ct.finished,K]):K).then(u,u);if(c(),ct)return ct.finished.then(u,u);u()},types:a});J.__reactViewTransition=ft;var Et=[];return ft.ready.then(function(){for(var K=J.documentElement.getAnimations({subtree:!0}),ct=0;ct<K.length;ct++){var Gt=K[ct],Jt=Gt.effect,xe=Jt.pseudoElement;if(xe!=null&&xe.startsWith("::view-transition")){Et.push(Gt),Gt=Jt.getKeyframes();for(var Q=xe=void 0,Y=!0,ot=0;ot<Gt.length;ot++){var bt=Gt[ot],Wt=bt.width;if(xe===void 0)xe=Wt;else if(xe!==Wt){Y=!1;break}if(Wt=bt.height,Q===void 0)Q=Wt;else if(Q!==Wt){Y=!1;break}delete bt.width,delete bt.height,bt.transform==="none"&&delete bt.transform}Y&&xe!==void 0&&Q!==void 0&&(Jt.setKeyframes(Gt),Y=getComputedStyle(Jt.target,Jt.pseudoElement),Y.width!==xe||Y.height!==Q)&&(Y=Gt[0],Y.width=xe,Y.height=Q,Y=Gt[Gt.length-1],Y.width=xe,Y.height=Q,Jt.setKeyframes(Gt))}}x()},function(K){J.__reactViewTransition===ft&&(J.__reactViewTransition=null);try{typeof K=="object"&&K!==null&&K.name==="InvalidStateError"&&(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null),K!==null&&B(K)}finally{s(),c(),x()}}),ft.finished.finally(function(){for(var K=0;K<Et.length;K++)Et[K].cancel();J.__reactViewTransition===ft&&(J.__reactViewTransition=null),E()}),ft}catch{return s(),c(),x(),null}}function ks(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}ks.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:N({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},ks.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[c])}return s},ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Tx(t){return{name:t,group:new ks("group",t),imagePair:new ks("image-pair",t),old:new ks("old",t),new:new ks("new",t)}}function fi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(t,n,a){var s=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Rx(u,t,n,a)===-1){var x=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(B){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),s!==null&&(c=x.removeEventListener.bind(x,t,n,a),s.addEventListener("abort",c,{once:!0}),c=s.removeEventListener.bind(s,"abort",c)),s=Ir(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:c}),m(this._fragmentFiber.child,!1,nb,t,E,s)}this._eventListeners=u}};function nb(t,n,a,s){return S(t).addEventListener(n,a,s),!1}fi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Rx(s,t,n,a),n!==-1)){var c=s[n];a=c.attachedListener;var u=c.cleanup;c=Ir(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,ib,t,a,c),s.splice(n,1),u!==null&&u()}};function ib(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function Ir(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ax(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Rx(t,n,a,s){if(t.length===0)return-1;s=Ax(s);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Ax(u.optionsOrUseCapture)===s)return c}return-1}fi.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];s.addEventListener(u.type,u.attachedListener,Ir(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],s.removeEventListener(u.type,u.attachedListener,Ir(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},fi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Cx,t,void 0,void 0)};function Cx(t,n){return t.tag===6?!1:(t=S(t),mb(t,n))}fi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Jd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Cx(n[a],t);a--);};function Jd(t,n){return n.push(t),!1}fi.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=nl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,ab,t,void 0,void 0))};function ab(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}fi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,sb,t,void 0,void 0)};function sb(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}fi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,rb,t,void 0,void 0);for(var a=n=0;a<Pi.length;a++){var s=Pi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Pi[n++]=s}Pi.length=n}};function rb(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Pi=[],$d=!1;function ob(t,n,a){Pi.push({fragmentInstance:t,observer:n,instance:a}),$d||($d=!0,gb(function(){$d=!1;var s=Pi;Pi=[];for(var c=0;c<s.length;c++){var u=s[c];u.observer.unobserve(u.instance)}}))}fi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,lb,t,void 0,void 0),t};function lb(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}fi.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},fi.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Jd,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,b(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=s=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var u=b(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),E=c.compareDocumentPosition(t),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&c===t||B||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cb(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cb(t,n,a,s,c){var u=Ne(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=O(a,u,I),n===null?n=!1:(m(n,!0,L,u,a),u=_,_=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=O(s,u,I),n===null?n=!1:(m(n,!0,U,u,s),u=_,P=_=null,n=u!==null)),n):!1}function wx(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Jd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),wx(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var c=n[s];c.tag===6?(c=S(c),wx(c,a)):S(c).scrollIntoView(t),s+=a?-1:1}};function ub(t,n){return t=S(t),Dx(t,n),!1}function Dx(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ux(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.addEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,E=0;E<Pi.length;E++){var B=Pi[E];(B.fragmentInstance!==n||B.observer!==u||B.instance!==t)&&(Pi[x++]=B)}Pi.length=x,u.observe(t)}),Dx(t,n))}function fb(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.removeEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?ob(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function th(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":th(a),Ke(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function db(t,n,a,s){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Le])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function hb(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function Nx(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function eh(t){return t.data==="$?"||t.data==="$~"}function nh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pb(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ih=null;function Lx(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Ox(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function mb(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function gb(t){yx(function(){yx(function(n){return t(n)})})}function Px(t,n,a){switch(n=nl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function zx(t,n,a){for(var s in a){var c=a[s];a.hasOwnProperty(s)&&c!=null&&qe(t,n,s,null,qS,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Xi&&(t.onclick=null),Ke(t)}function ah(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ke(t)}var Ti=new Map,Ix=new Set;function il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ya=jt.d;jt.d={f:xb,r:_b,D:vb,C:yb,L:Sb,m:bb,X:Mb,S:Eb,M:Tb};function xb(){var t=ya.f(),n=Ic();return t||n}function _b(t){var n=$t(t);n!==null&&n.tag===5&&n.type==="form"?F0(n):ya.r(t)}var Br=typeof document>"u"?null:document;function Bx(t,n,a){var s=Br;if(s&&typeof n=="string"&&n){var c=xi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Ix.has(c)||(Ix.add(c),t={rel:t,crossOrigin:a,href:n},s.querySelector(c)===null&&(n=s.createElement("link"),Pn(n,"link",t),Pe(n),s.head.appendChild(n)))}}function vb(t){ya.D(t),Bx("dns-prefetch",t,null)}function yb(t,n){ya.C(t,n),Bx("preconnect",t,n)}function Sb(t,n,a){ya.L(t,n,a);var s=Br;if(s&&t&&n){var c='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+xi(a.imageSizes)+'"]')):c+='[href="'+xi(t)+'"]';var u=c;switch(n){case"style":u=Fr(t);break;case"script":u=Hr(t)}if(!(Ti.has(u)||(t=N({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ti.set(u,t),s.querySelector(c)!==null||n==="style"&&s.querySelector(al(u))||n==="script"&&s.querySelector(sl(u))))){var x=s.createElement("link");Pn(x,"link",t),n==="style"&&(x[Ze]=!0,x.onload=x.onerror=function(){ra(x)}),Pe(x),s.head.appendChild(x)}}}function bb(t,n){ya.m(t,n);var a=Br;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+xi(s)+'"][href="'+xi(t)+'"]',u=c;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Hr(t)}if(!Ti.has(u)&&(t=N({rel:"modulepreload",href:t},n),Ti.set(u,t),a.querySelector(c)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(sl(u)))return}s=a.createElement("link"),Pn(s,"link",t),Pe(s),a.head.appendChild(s)}}}function Eb(t,n,a){ya.S(t,n,a);var s=Br;if(s&&t){var c=Me(s).hoistableStyles,u=Fr(t);n=n||"default";var x=c.get(u);if(!x){var E={loading:0,preload:null};if(x=s.querySelector(al(u)))E.loading=5;else{t=N({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ti.get(u))&&sh(t,a);var B=x=s.createElement("link");Pe(B),Pn(B,"link",t),B._p=new Promise(function(J,ft){B.onload=J,B.onerror=ft}),B.addEventListener("load",function(){E.loading|=1}),B.addEventListener("error",function(){E.loading|=2}),E.loading|=4,kc(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:E},c.set(u,x)}}}function Mb(t,n){ya.X(t,n);var a=Br;if(a&&t){var s=Me(a).hoistableScripts,c=Hr(t),u=s.get(c);u||(u=a.querySelector(sl(c)),u||(t=N({src:t,async:!0},n),(n=Ti.get(c))&&rh(t,n),u=a.createElement("script"),Pe(u),Pn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Tb(t,n){ya.M(t,n);var a=Br;if(a&&t){var s=Me(a).hoistableScripts,c=Hr(t),u=s.get(c);u||(u=a.querySelector(sl(c)),u||(t=N({src:t,async:!0,type:"module"},n),(n=Ti.get(c))&&rh(t,n),u=a.createElement("script"),Pe(u),Pn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Fx(t,n,a,s){var c=(c=Kt.current)?il(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Fr(a.href),n=Me(c).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Fr(a.href);var u=Me(c).hoistableStyles,x=u.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,x),(u=c.querySelector(al(t)))?u._p||(x.instance=u,x.state.loading=5):(u=Ti.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(t,u)),Ab(c,t,u,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Hr(a),n=Me(c).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Fr(t){return'href="'+xi(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function Hx(t){return N({},t,{"data-precedence":t.precedence,precedence:null})}function Ab(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ze]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ze]=!0,n.onload=n.onerror=ra.bind(null,n),Pn(n,"link",a),Pe(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Hr(t){return'[src="'+xi(t)+'"]'}function sl(t){return"script[async]"+t}function Gx(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+xi(a.href)+'"]');if(s)return n.instance=s,Pe(s),s;var c=N({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Pe(s),Pn(s,"style",c),kc(s,a.precedence,t),n.instance=s;case"stylesheet":c=Fr(a.href);var u=t.querySelector(al(c));if(u)return n.state.loading|=4,n.instance=u,Pe(u),u;s=Hx(a),(c=Ti.get(c))&&sh(s,c),u=(t.ownerDocument||t).createElement("link"),Pe(u);var x=u;return x._p=new Promise(function(E,B){x.onload=E,x.onerror=B}),Pn(u,"link",s),n.state.loading|=4,kc(u,a.precedence,t),n.instance=u;case"script":return u=Hr(a.src),(c=t.querySelector(sl(u)))?(n.instance=c,Pe(c),c):(s=a,(c=Ti.get(u))&&(s=N({},a),rh(s,c)),t=t.ownerDocument||t,c=t.createElement("script"),Pe(c),Pn(c,"link",s),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,kc(s,a.precedence,t));return n.instance}function kc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=s.length?s[s.length-1]:null,u=c,x=0;x<s.length;x++){var E=s[x];if(E.dataset.precedence===n)u=E;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function sh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function rh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qc=null;function Vx(t,n,a){if(qc===null){var s=new Map,c=qc=new Map;c.set(a,s)}else c=qc,s=c.get(a),s||(s=new Map,c.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[Le]||u[Ft]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=t+x;var E=s.get(x);E?E.push(u):s.set(x,[u])}}return s}function oh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Rb(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Xx(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function kx(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function qx(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Yx(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=qx(n),t.suspenseyImages.push(n)),t=Db.bind(t),n.decode().then(t,t))}function Cb(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Fr(s.href),u=n.querySelector(al(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=rl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Pe(u);return}u=n.ownerDocument||n,s=Hx(s),(c=Ti.get(c))&&sh(s,c),u=u.createElement("link"),Pe(u);var x=u;x._p=new Promise(function(E,B){x.onload=E,x.onerror=B}),Pn(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=rl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Yc=0;function wb(t,n){return t.stylesheets&&t.count===0&&jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Yc===0&&(Yc=62500*WS());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Yc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(c)}}:null}function Wx(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)jc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function rl(){this.count--,Wx(this)}function Db(){this.imgCount--,Wx(this)}var Wc=null;function jc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Wc=new Map,n.forEach(Ub,t),Wc=null,rl.call(t))}function Ub(t,n){if(!(n.state.loading&4)){var a=Wc.get(t);if(a)var s=a.get(null);else{a=new Map,Wc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||s,u===s&&a.set(null,c),a.set(x,c),this.count++,s=rl.bind(this),c.addEventListener("load",s),c.addEventListener("error",s),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Gr={$$typeof:nt,Provider:null,Consumer:null,_currentValue:ce,_currentValue2:ce,_threadCount:0};function Nb(t,n,a,s,c,u,x,E,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yo(0),this.hiddenUpdates=yo(null),this.identifierPrefix=s,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function jx(t,n,a,s,c,u,x,E,B,J,ft,Et){return t=new Nb(t,n,a,x,B,J,ft,Et,E),n=1,u===!0&&(n|=24),u=Kn(3,null,null,n),t.current=u,u.stateNode=t,n=bf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Af(u),t}function Zx(t){return t?(t=hr,t):hr}function Kx(t,n,a,s,c,u){c=Zx(c),s.context===null?s.context=c:s.pendingContext=c,s=Ya(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Wa(t,s,n),a!==null&&(ti(a,t,n),Io(a,t,n))}function Qx(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function lh(t,n){Qx(t,n),(t=t.alternate)&&Qx(t,n)}function Jx(t){if(t.tag===13||t.tag===31){var n=Rs(t,67108864);n!==null&&ti(n,t,67108864),lh(t,67108864)}}function $x(t){if(t.tag===13||t.tag===31){var n=ui();n=tt(n);var a=Rs(t,n);a!==null&&ti(a,t,n),lh(t,n)}}var Vr=!0;function Lb(t,n,a,s){var c=Ut.T;Ut.T=null;var u=jt.p;try{jt.p=2,ch(t,n,a,s)}finally{jt.p=u,Ut.T=c}}function Ob(t,n,a,s){var c=Ut.T;Ut.T=null;var u=jt.p;try{jt.p=8,ch(t,n,a,s)}finally{jt.p=u,Ut.T=c}}function ch(t,n,a,s){if(Vr){var c=uh(s);if(c===null)kd(t,n,s,Zc,a),e_(t,s);else if(zb(c,t,n,a,s))s.stopPropagation();else if(e_(t,s),n&4&&-1<Pb.indexOf(t)){for(;c!==null;){var u=$t(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=gi(u.pendingLanes);if(x!==0){var E=u;for(E.pendingLanes|=2,E.entangledLanes|=2;x;){var B=1<<31-Gn(x);E.entanglements[1]|=B,x&=~B}$i(u),(He&6)===0&&(Oc=F()+500,$o(0))}}break;case 31:case 13:E=Rs(u,2),E!==null&&ti(E,u,2),Ic(),lh(u,2)}if(u=uh(s),u===null&&kd(t,n,s,Zc,a),u===c)break;c=u}c!==null&&s.stopPropagation()}else kd(t,n,s,null,a)}}function uh(t){return t=ju(t),fh(t)}var Zc=null;function fh(t){if(Zc=null,t=Ne(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zc=t,null}function t_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Dt()){case At:return 2;case Nt:return 8;case Ct:case Mt:return 32;case Yt:return 268435456;default:return 32}default:return 32}}var dh=!1,ss=null,rs=null,os=null,ol=new Map,ll=new Map,ls=[],Pb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function e_(t,n){switch(t){case"focusin":case"focusout":ss=null;break;case"dragenter":case"dragleave":rs=null;break;case"mouseover":case"mouseout":os=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function cl(t,n,a,s,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[c]},n!==null&&(n=$t(n),n!==null&&Jx(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function zb(t,n,a,s,c){switch(n){case"focusin":return ss=cl(ss,t,n,a,s,c),!0;case"dragenter":return rs=cl(rs,t,n,a,s,c),!0;case"mouseover":return os=cl(os,t,n,a,s,c),!0;case"pointerover":var u=c.pointerId;return ol.set(u,cl(ol.get(u)||null,t,n,a,s,c)),!0;case"gotpointercapture":return u=c.pointerId,ll.set(u,cl(ll.get(u)||null,t,n,a,s,c)),!0}return!1}function n_(t){var n=Ne(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,at(t.priority,function(){$x(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,at(t.priority,function(){$x(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=uh(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Wu=s,a.target.dispatchEvent(s),Wu=null}else return n=$t(a),n!==null&&Jx(n),t.blockedOn=a,!1;n.shift()}return!0}function i_(t,n,a){Kc(t)&&a.delete(n)}function Ib(){dh=!1,ss!==null&&Kc(ss)&&(ss=null),rs!==null&&Kc(rs)&&(rs=null),os!==null&&Kc(os)&&(os=null),ol.forEach(i_),ll.forEach(i_)}function Qc(t,n){t.blockedOn===n&&(t.blockedOn=null,dh||(dh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ib)))}var Jc=null;function a_(t){Jc!==t&&(Jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jc===t&&(Jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],c=t[n+2];if(typeof s!="function"){if(fh(s||a)===null)continue;break}var u=$t(a);u!==null&&(t.splice(n,3),n-=3,Wf(u,{pending:!0,data:c,method:a.method,action:s},s,c))}}))}function Xr(t){function n(B){return Qc(B,t)}ss!==null&&Qc(ss,t),rs!==null&&Qc(rs,t),os!==null&&Qc(os,t),ol.forEach(n),ll.forEach(n);for(var a=0;a<ls.length;a++){var s=ls[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ls.length&&(a=ls[0],a.blockedOn===null);)n_(a),a.blockedOn===null&&ls.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var c=a[s],u=a[s+1],x=c[Vt]||null;if(typeof u=="function")x||a_(a);else if(x){var E=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Vt]||null)E=x.formAction;else if(fh(c)!==null)continue}else E=x.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),a_(a)}}}function s_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function hh(t){this._internalRoot=t}$c.prototype.render=hh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ui();Kx(a,s,t,n,null,null)},$c.prototype.unmount=hh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Kx(t.current,2,null,t,null,null),Ic(),n[qt]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var n=mt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ls.length&&n!==0&&n<ls[a].priority;a++);ls.splice(a,0,t),a===0&&n_(t)}};var r_=e.version;if(r_!=="19.3.1")throw Error(r(527,r_,"19.3.1"));jt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Bb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ut,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{de=tu.inject(Bb),tn=tu}catch{}}return ul.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",c=Z0,u=K0,x=Q0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=jx(t,1,!1,null,null,a,s,null,c,u,x,s_),t[qt]=n.current,Xd(t),new hh(n)},ul.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,c="",u=Z0,x=K0,E=Q0,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=jx(t,1,!0,n,a??null,s,c,B,u,x,E,s_),n.context=Zx(null),a=n.current,s=ui(),s=tt(s),c=Ya(s),c.callback=null,Wa(a,c,s),a=s,n.current.lanes=a,Ms(n,a),$i(n),t[qt]=n.current,Xd(t),new $c(n)},ul.version="19.3.1",ul}var p_;function Wb(){if(p_)return mh.exports;p_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),mh.exports=Yb(),mh.exports}var jb=Wb();const m_=o=>{let e;const i=new Set,r=(p,v)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const y=e;e=v??(typeof m!="object"||m===null)?m:Object.assign({},e,m),i.forEach(b=>b(e,y))}},l=()=>e,h={setState:r,getState:l,getInitialState:()=>g,subscribe:p=>(i.add(p),()=>i.delete(p))},g=e=o(r,l,h);return h},Zb=(o=>o?m_(o):m_),Kb=o=>o;function Qb(o,e=Kb){const i=H.useSyncExternalStore(o.subscribe,H.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return H.useDebugValue(i),i}const g_=o=>{const e=Zb(o),i=r=>Qb(e,r);return Object.assign(i,e),i},Jb=(o=>o?g_(o):g_),so=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),$b={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...so("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...so("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...so("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},Ev="jkai020.studio.v1";function tE(){try{const o=JSON.parse(localStorage.getItem(Ev)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone($b)}const eE=Jb(o=>({project:tE(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(Ev,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Xp="181",ro={ROTATE:0,DOLLY:1,PAN:2},ao={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nE=0,x_=1,iE=2,Mv=1,aE=2,Ca=3,ys=0,ii=1,wa=2,Na=0,oo=1,__=2,v_=3,y_=4,sE=5,Js=100,rE=101,oE=102,lE=103,cE=104,uE=200,fE=201,dE=202,hE=203,Qh=204,Jh=205,pE=206,mE=207,gE=208,xE=209,_E=210,vE=211,yE=212,SE=213,bE=214,$h=0,tp=1,ep=2,co=3,np=4,ip=5,ap=6,sp=7,Tv=0,EE=1,ME=2,vs=0,TE=1,AE=2,RE=3,CE=4,wE=5,DE=6,UE=7,Av=300,uo=301,fo=302,rp=303,op=304,Bu=306,lp=1e3,Da=1001,cp=1002,pi=1003,NE=1004,eu=1005,wi=1006,vh=1007,tr=1008,ia=1009,Rv=1010,Cv=1011,Sl=1012,kp=1013,er=1014,Ua=1015,mo=1016,qp=1017,Yp=1018,bl=1020,wv=35902,Dv=35899,Uv=1021,Nv=1022,Gi=1023,El=1026,Ml=1027,Lv=1028,Wp=1029,jp=1030,Zp=1031,Kp=1033,Mu=33776,Tu=33777,Au=33778,Ru=33779,up=35840,fp=35841,dp=35842,hp=35843,pp=36196,mp=37492,gp=37496,xp=37808,_p=37809,vp=37810,yp=37811,Sp=37812,bp=37813,Ep=37814,Mp=37815,Tp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Up=36492,Np=36494,Lp=36495,Op=36283,Pp=36284,zp=36285,Ip=36286,LE=3200,OE=3201,Ov=0,PE=1,xs="",Ri="srgb",ho="srgb-linear",Uu="linear",We="srgb",kr=7680,S_=519,zE=512,IE=513,BE=514,Pv=515,FE=516,HE=517,GE=518,VE=519,b_=35044,E_="300 es",ea=2e3,Nu=2001;function zv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Lu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function XE(){const o=Lu("canvas");return o.style.display="block",o}const M_={};function T_(...o){const e="THREE."+o.shift();console.log(e,...o)}function he(...o){const e="THREE."+o.shift();console.warn(e,...o)}function dn(...o){const e="THREE."+o.shift();console.error(e,...o)}function Tl(...o){const e=o.join(" ");e in M_||(M_[e]=!0,he(...o))}function kE(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class ar{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=Math.PI/180,Bp=180/Math.PI;function Al(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function Ce(o,e,i){return Math.max(e,Math.min(i,o))}function qE(o,e){return(o%e+e)%e}function yh(o,e,i){return(1-i)*o+i*e}function fl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ei(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const YE={DEG2RAD:Cu};class me{constructor(e=0,i=0){me.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ce(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ce(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*l+e.x,this.y=f*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nr{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,d,h){let g=r[l+0],p=r[l+1],v=r[l+2],m=r[l+3],y=f[d+0],b=f[d+1],T=f[d+2],R=f[d+3];if(h<=0){e[i+0]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m;return}if(h>=1){e[i+0]=y,e[i+1]=b,e[i+2]=T,e[i+3]=R;return}if(m!==R||g!==y||p!==b||v!==T){let S=g*y+p*b+v*T+m*R;S<0&&(y=-y,b=-b,T=-T,R=-R,S=-S);let _=1-h;if(S<.9995){const P=Math.acos(S),L=Math.sin(P);_=Math.sin(_*P)/L,h=Math.sin(h*P)/L,g=g*_+y*h,p=p*_+b*h,v=v*_+T*h,m=m*_+R*h}else{g=g*_+y*h,p=p*_+b*h,v=v*_+T*h,m=m*_+R*h;const P=1/Math.sqrt(g*g+p*p+v*v+m*m);g*=P,p*=P,v*=P,m*=P}}e[i]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,f,d){const h=r[l],g=r[l+1],p=r[l+2],v=r[l+3],m=f[d],y=f[d+1],b=f[d+2],T=f[d+3];return e[i]=h*T+v*m+g*b-p*y,e[i+1]=g*T+v*y+p*m-h*b,e[i+2]=p*T+v*b+h*y-g*m,e[i+3]=v*T-h*m-g*y-p*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,p=h(r/2),v=h(l/2),m=h(f/2),y=g(r/2),b=g(l/2),T=g(f/2);switch(d){case"XYZ":this._x=y*v*m+p*b*T,this._y=p*b*m-y*v*T,this._z=p*v*T+y*b*m,this._w=p*v*m-y*b*T;break;case"YXZ":this._x=y*v*m+p*b*T,this._y=p*b*m-y*v*T,this._z=p*v*T-y*b*m,this._w=p*v*m+y*b*T;break;case"ZXY":this._x=y*v*m-p*b*T,this._y=p*b*m+y*v*T,this._z=p*v*T+y*b*m,this._w=p*v*m-y*b*T;break;case"ZYX":this._x=y*v*m-p*b*T,this._y=p*b*m+y*v*T,this._z=p*v*T-y*b*m,this._w=p*v*m+y*b*T;break;case"YZX":this._x=y*v*m+p*b*T,this._y=p*b*m+y*v*T,this._z=p*v*T-y*b*m,this._w=p*v*m-y*b*T;break;case"XZY":this._x=y*v*m-p*b*T,this._y=p*b*m-y*v*T,this._z=p*v*T+y*b*m,this._w=p*v*m+y*b*T;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],d=i[1],h=i[5],g=i[9],p=i[2],v=i[6],m=i[10],y=r+h+m;if(y>0){const b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(v-g)*b,this._y=(f-p)*b,this._z=(d-l)*b}else if(r>h&&r>m){const b=2*Math.sqrt(1+r-h-m);this._w=(v-g)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(f+p)/b}else if(h>m){const b=2*Math.sqrt(1+h-r-m);this._w=(f-p)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(g+v)/b}else{const b=2*Math.sqrt(1+m-r-h);this._w=(d-l)/b,this._x=(f+p)/b,this._y=(g+v)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,d=e._w,h=i._x,g=i._y,p=i._z,v=i._w;return this._x=r*v+d*h+l*p-f*g,this._y=l*v+d*g+f*h-r*p,this._z=f*v+d*p+r*g-l*h,this._w=d*v-r*h-l*g-f*p,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,l=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(r=-r,l=-l,f=-f,d=-d,h=-h);let g=1-i;if(h<.9995){const p=Math.acos(h),v=Math.sin(p);g=Math.sin(g*p)/v,i=Math.sin(i*p)/v,this._x=this._x*g+r*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this._onChangeCallback()}else this._x=this._x*g+r*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+d*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class dt{constructor(e=0,i=0,r=0){dt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(A_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(A_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,d=e.y,h=e.z,g=e.w,p=2*(d*l-h*r),v=2*(h*i-f*l),m=2*(f*r-d*i);return this.x=i+g*p+d*m-h*v,this.y=r+g*v+h*p-f*m,this.z=l+g*m+f*v-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ce(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,d=i.x,h=i.y,g=i.z;return this.x=l*g-f*h,this.y=f*d-r*g,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ce(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sh=new dt,A_=new nr;class _e{constructor(e,i,r,l,f,d,h,g,p){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,d,h,g,p)}set(e,i,r,l,f,d,h,g,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=f,v[5]=g,v[6]=r,v[7]=d,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,d=r[0],h=r[3],g=r[6],p=r[1],v=r[4],m=r[7],y=r[2],b=r[5],T=r[8],R=l[0],S=l[3],_=l[6],P=l[1],L=l[4],U=l[7],I=l[2],O=l[5],N=l[8];return f[0]=d*R+h*P+g*I,f[3]=d*S+h*L+g*O,f[6]=d*_+h*U+g*N,f[1]=p*R+v*P+m*I,f[4]=p*S+v*L+m*O,f[7]=p*_+v*U+m*N,f[2]=y*R+b*P+T*I,f[5]=y*S+b*L+T*O,f[8]=y*_+b*U+T*N,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],v=e[8];return i*d*v-i*h*p-r*f*v+r*h*g+l*f*p-l*d*g}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],v=e[8],m=v*d-h*p,y=h*g-v*f,b=p*f-d*g,T=i*m+r*y+l*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=m*R,e[1]=(l*p-v*r)*R,e[2]=(h*r-l*d)*R,e[3]=y*R,e[4]=(v*i-l*g)*R,e[5]=(l*f-h*i)*R,e[6]=b*R,e[7]=(r*g-p*i)*R,e[8]=(d*i-r*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,d,h){const g=Math.cos(f),p=Math.sin(f);return this.set(r*g,r*p,-r*(g*d+p*h)+d+e,-l*p,l*g,-l*(-p*d+g*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(bh.makeScale(e,i)),this}rotate(e){return this.premultiply(bh.makeRotation(-e)),this}translate(e,i){return this.premultiply(bh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bh=new _e,R_=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C_=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WE(){const o={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===We&&(l.r=La(l.r),l.g=La(l.g),l.b=La(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===We&&(l.r=lo(l.r),l.g=lo(l.g),l.b=lo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===xs?Uu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return Tl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return Tl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ho]:{primaries:e,whitePoint:r,transfer:Uu,toXYZ:R_,fromXYZ:C_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:e,whitePoint:r,transfer:We,toXYZ:R_,fromXYZ:C_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),o}const ze=WE();function La(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function lo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let qr;class jE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{qr===void 0&&(qr=Lu("canvas")),qr.width=e.width,qr.height=e.height;const l=qr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=qr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Lu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=La(f[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(La(i[r]/255)*255):i[r]=La(i[r]);return{data:i,width:e.width,height:e.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ZE=0;class Qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZE++}),this.uuid=Al(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Eh(l[d].image)):f.push(Eh(l[d]))}else f=Eh(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function Eh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let KE=0;const Mh=new dt;class jn extends ar{constructor(e=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,r=Da,l=Da,f=wi,d=tr,h=Gi,g=ia,p=jn.DEFAULT_ANISOTROPY,v=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=Al(),this.name="",this.source=new Qp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=g,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){he(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){he(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Av)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case Da:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case Da:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Av;jn.DEFAULT_ANISOTROPY=1;class on{constructor(e=0,i=0,r=0,l=1){on.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const g=e.elements,p=g[0],v=g[4],m=g[8],y=g[1],b=g[5],T=g[9],R=g[2],S=g[6],_=g[10];if(Math.abs(v-y)<.01&&Math.abs(m-R)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(m+R)<.1&&Math.abs(T+S)<.1&&Math.abs(p+b+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(p+1)/2,U=(b+1)/2,I=(_+1)/2,O=(v+y)/4,N=(m+R)/4,W=(T+S)/4;return L>U&&L>I?L<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(L),l=O/r,f=N/r):U>I?U<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),r=O/l,f=W/l):I<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(I),r=N/f,l=W/f),this.set(r,l,f,i),this}let P=Math.sqrt((S-T)*(S-T)+(m-R)*(m-R)+(y-v)*(y-v));return Math.abs(P)<.001&&(P=1),this.x=(S-T)/P,this.y=(m-R)/P,this.z=(y-v)/P,this.w=Math.acos((p+b+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this.w=Ce(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this.w=Ce(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ce(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QE extends ar{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new on(0,0,e,i),this.scissorTest=!1,this.viewport=new on(0,0,e,i);const l={width:e,height:i,depth:r.depth},f=new jn(l);this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Qp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ir extends QE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Iv extends jn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=Da,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JE extends jn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=Da,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl{constructor(e=new dt(1/0,1/0,1/0),i=new dt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(zi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(zi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=zi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,zi):zi.fromBufferAttribute(f,d),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),nu.copy(r.boundingBox)),nu.applyMatrix4(e.matrixWorld),this.union(nu)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dl),iu.subVectors(this.max,dl),Yr.subVectors(e.a,dl),Wr.subVectors(e.b,dl),jr.subVectors(e.c,dl),us.subVectors(Wr,Yr),fs.subVectors(jr,Wr),qs.subVectors(Yr,jr);let i=[0,-us.z,us.y,0,-fs.z,fs.y,0,-qs.z,qs.y,us.z,0,-us.x,fs.z,0,-fs.x,qs.z,0,-qs.x,-us.y,us.x,0,-fs.y,fs.x,0,-qs.y,qs.x,0];return!Th(i,Yr,Wr,jr,iu)||(i=[1,0,0,0,1,0,0,0,1],!Th(i,Yr,Wr,jr,iu))?!1:(au.crossVectors(us,fs),i=[au.x,au.y,au.z],Th(i,Yr,Wr,jr,iu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sa=[new dt,new dt,new dt,new dt,new dt,new dt,new dt,new dt],zi=new dt,nu=new Rl,Yr=new dt,Wr=new dt,jr=new dt,us=new dt,fs=new dt,qs=new dt,dl=new dt,iu=new dt,au=new dt,Ys=new dt;function Th(o,e,i,r,l){for(let f=0,d=o.length-3;f<=d;f+=3){Ys.fromArray(o,f);const h=l.x*Math.abs(Ys.x)+l.y*Math.abs(Ys.y)+l.z*Math.abs(Ys.z),g=e.dot(Ys),p=i.dot(Ys),v=r.dot(Ys);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>h)return!1}return!0}const $E=new Rl,hl=new dt,Ah=new dt;class Fu{constructor(e=new dt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):$E.setFromPoints(e).getCenter(r);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(hl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(Ah)),this.expandByPoint(hl.copy(e.center).sub(Ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ba=new dt,Rh=new dt,su=new dt,ds=new dt,Ch=new dt,ru=new dt,wh=new dt;class Jp{constructor(e=new dt,i=new dt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ba)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ba.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ba.copy(this.origin).addScaledVector(this.direction,i),ba.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Rh.copy(e).add(i).multiplyScalar(.5),su.copy(i).sub(e).normalize(),ds.copy(this.origin).sub(Rh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(su),h=ds.dot(this.direction),g=-ds.dot(su),p=ds.lengthSq(),v=Math.abs(1-d*d);let m,y,b,T;if(v>0)if(m=d*g-h,y=d*h-g,T=f*v,m>=0)if(y>=-T)if(y<=T){const R=1/v;m*=R,y*=R,b=m*(m+d*y+2*h)+y*(d*m+y+2*g)+p}else y=f,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*g)+p;else y=-f,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*g)+p;else y<=-T?(m=Math.max(0,-(-d*f+h)),y=m>0?-f:Math.min(Math.max(-f,-g),f),b=-m*m+y*(y+2*g)+p):y<=T?(m=0,y=Math.min(Math.max(-f,-g),f),b=y*(y+2*g)+p):(m=Math.max(0,-(d*f+h)),y=m>0?f:Math.min(Math.max(-f,-g),f),b=-m*m+y*(y+2*g)+p);else y=d>0?-f:f,m=Math.max(0,-(d*y+h)),b=-m*m+y*(y+2*g)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Rh).addScaledVector(su,y),b}intersectSphere(e,i){ba.subVectors(e.center,this.origin);const r=ba.dot(this.direction),l=ba.dot(ba)-r*r,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=r-d,g=r+d;return g<0?null:h<0?this.at(g,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,d,h,g;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,y=this.origin;return p>=0?(r=(e.min.x-y.x)*p,l=(e.max.x-y.x)*p):(r=(e.max.x-y.x)*p,l=(e.min.x-y.x)*p),v>=0?(f=(e.min.y-y.y)*v,d=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,d=(e.min.y-y.y)*v),r>d||f>l||((f>r||isNaN(r))&&(r=f),(d<l||isNaN(l))&&(l=d),m>=0?(h=(e.min.z-y.z)*m,g=(e.max.z-y.z)*m):(h=(e.max.z-y.z)*m,g=(e.min.z-y.z)*m),r>g||h>l)||((h>r||r!==r)&&(r=h),(g<l||l!==l)&&(l=g),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ba)!==null}intersectTriangle(e,i,r,l,f){Ch.subVectors(i,e),ru.subVectors(r,e),wh.crossVectors(Ch,ru);let d=this.direction.dot(wh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ds.subVectors(this.origin,e);const g=h*this.direction.dot(ru.crossVectors(ds,ru));if(g<0)return null;const p=h*this.direction.dot(Ch.cross(ds));if(p<0||g+p>d)return null;const v=-h*ds.dot(wh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ln{constructor(e,i,r,l,f,d,h,g,p,v,m,y,b,T,R,S){ln.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,d,h,g,p,v,m,y,b,T,R,S)}set(e,i,r,l,f,d,h,g,p,v,m,y,b,T,R,S){const _=this.elements;return _[0]=e,_[4]=i,_[8]=r,_[12]=l,_[1]=f,_[5]=d,_[9]=h,_[13]=g,_[2]=p,_[6]=v,_[10]=m,_[14]=y,_[3]=b,_[7]=T,_[11]=R,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ln().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/Zr.setFromMatrixColumn(e,0).length(),f=1/Zr.setFromMatrixColumn(e,1).length(),d=1/Zr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),g=Math.cos(l),p=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const y=d*v,b=d*m,T=h*v,R=h*m;i[0]=g*v,i[4]=-g*m,i[8]=p,i[1]=b+T*p,i[5]=y-R*p,i[9]=-h*g,i[2]=R-y*p,i[6]=T+b*p,i[10]=d*g}else if(e.order==="YXZ"){const y=g*v,b=g*m,T=p*v,R=p*m;i[0]=y+R*h,i[4]=T*h-b,i[8]=d*p,i[1]=d*m,i[5]=d*v,i[9]=-h,i[2]=b*h-T,i[6]=R+y*h,i[10]=d*g}else if(e.order==="ZXY"){const y=g*v,b=g*m,T=p*v,R=p*m;i[0]=y-R*h,i[4]=-d*m,i[8]=T+b*h,i[1]=b+T*h,i[5]=d*v,i[9]=R-y*h,i[2]=-d*p,i[6]=h,i[10]=d*g}else if(e.order==="ZYX"){const y=d*v,b=d*m,T=h*v,R=h*m;i[0]=g*v,i[4]=T*p-b,i[8]=y*p+R,i[1]=g*m,i[5]=R*p+y,i[9]=b*p-T,i[2]=-p,i[6]=h*g,i[10]=d*g}else if(e.order==="YZX"){const y=d*g,b=d*p,T=h*g,R=h*p;i[0]=g*v,i[4]=R-y*m,i[8]=T*m+b,i[1]=m,i[5]=d*v,i[9]=-h*v,i[2]=-p*v,i[6]=b*m+T,i[10]=y-R*m}else if(e.order==="XZY"){const y=d*g,b=d*p,T=h*g,R=h*p;i[0]=g*v,i[4]=-m,i[8]=p*v,i[1]=y*m+R,i[5]=d*v,i[9]=b*m-T,i[2]=T*m-b,i[6]=h*v,i[10]=R*m+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tM,e,eM)}lookAt(e,i,r){const l=this.elements;return di.subVectors(e,i),di.lengthSq()===0&&(di.z=1),di.normalize(),hs.crossVectors(r,di),hs.lengthSq()===0&&(Math.abs(r.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),hs.crossVectors(r,di)),hs.normalize(),ou.crossVectors(di,hs),l[0]=hs.x,l[4]=ou.x,l[8]=di.x,l[1]=hs.y,l[5]=ou.y,l[9]=di.y,l[2]=hs.z,l[6]=ou.z,l[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,d=r[0],h=r[4],g=r[8],p=r[12],v=r[1],m=r[5],y=r[9],b=r[13],T=r[2],R=r[6],S=r[10],_=r[14],P=r[3],L=r[7],U=r[11],I=r[15],O=l[0],N=l[4],W=l[8],A=l[12],C=l[1],q=l[5],k=l[9],ht=l[13],yt=l[2],nt=l[6],j=l[10],st=l[14],it=l[3],_t=l[7],vt=l[11],Ot=l[15];return f[0]=d*O+h*C+g*yt+p*it,f[4]=d*N+h*q+g*nt+p*_t,f[8]=d*W+h*k+g*j+p*vt,f[12]=d*A+h*ht+g*st+p*Ot,f[1]=v*O+m*C+y*yt+b*it,f[5]=v*N+m*q+y*nt+b*_t,f[9]=v*W+m*k+y*j+b*vt,f[13]=v*A+m*ht+y*st+b*Ot,f[2]=T*O+R*C+S*yt+_*it,f[6]=T*N+R*q+S*nt+_*_t,f[10]=T*W+R*k+S*j+_*vt,f[14]=T*A+R*ht+S*st+_*Ot,f[3]=P*O+L*C+U*yt+I*it,f[7]=P*N+L*q+U*nt+I*_t,f[11]=P*W+L*k+U*j+I*vt,f[15]=P*A+L*ht+U*st+I*Ot,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],d=e[1],h=e[5],g=e[9],p=e[13],v=e[2],m=e[6],y=e[10],b=e[14],T=e[3],R=e[7],S=e[11],_=e[15];return T*(+f*g*m-l*p*m-f*h*y+r*p*y+l*h*b-r*g*b)+R*(+i*g*b-i*p*y+f*d*y-l*d*b+l*p*v-f*g*v)+S*(+i*p*m-i*h*b-f*d*m+r*d*b+f*h*v-r*p*v)+_*(-l*h*v-i*g*m+i*h*y+l*d*m-r*d*y+r*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],d=e[4],h=e[5],g=e[6],p=e[7],v=e[8],m=e[9],y=e[10],b=e[11],T=e[12],R=e[13],S=e[14],_=e[15],P=m*S*p-R*y*p+R*g*b-h*S*b-m*g*_+h*y*_,L=T*y*p-v*S*p-T*g*b+d*S*b+v*g*_-d*y*_,U=v*R*p-T*m*p+T*h*b-d*R*b-v*h*_+d*m*_,I=T*m*g-v*R*g-T*h*y+d*R*y+v*h*S-d*m*S,O=i*P+r*L+l*U+f*I;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/O;return e[0]=P*N,e[1]=(R*y*f-m*S*f-R*l*b+r*S*b+m*l*_-r*y*_)*N,e[2]=(h*S*f-R*g*f+R*l*p-r*S*p-h*l*_+r*g*_)*N,e[3]=(m*g*f-h*y*f-m*l*p+r*y*p+h*l*b-r*g*b)*N,e[4]=L*N,e[5]=(v*S*f-T*y*f+T*l*b-i*S*b-v*l*_+i*y*_)*N,e[6]=(T*g*f-d*S*f-T*l*p+i*S*p+d*l*_-i*g*_)*N,e[7]=(d*y*f-v*g*f+v*l*p-i*y*p-d*l*b+i*g*b)*N,e[8]=U*N,e[9]=(T*m*f-v*R*f-T*r*b+i*R*b+v*r*_-i*m*_)*N,e[10]=(d*R*f-T*h*f+T*r*p-i*R*p-d*r*_+i*h*_)*N,e[11]=(v*h*f-d*m*f-v*r*p+i*m*p+d*r*b-i*h*b)*N,e[12]=I*N,e[13]=(v*R*l-T*m*l+T*r*y-i*R*y-v*r*S+i*m*S)*N,e[14]=(T*h*l-d*R*l-T*r*g+i*R*g+d*r*S-i*h*S)*N,e[15]=(d*m*l-v*h*l+v*r*g-i*m*g-d*r*y+i*h*y)*N,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,d=e.x,h=e.y,g=e.z,p=f*d,v=f*h;return this.set(p*d+r,p*h-l*g,p*g+l*h,0,p*h+l*g,v*h+r,v*g-l*d,0,p*g-l*h,v*g+l*d,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,d){return this.set(1,r,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,d=i._y,h=i._z,g=i._w,p=f+f,v=d+d,m=h+h,y=f*p,b=f*v,T=f*m,R=d*v,S=d*m,_=h*m,P=g*p,L=g*v,U=g*m,I=r.x,O=r.y,N=r.z;return l[0]=(1-(R+_))*I,l[1]=(b+U)*I,l[2]=(T-L)*I,l[3]=0,l[4]=(b-U)*O,l[5]=(1-(y+_))*O,l[6]=(S+P)*O,l[7]=0,l[8]=(T+L)*N,l[9]=(S-P)*N,l[10]=(1-(y+R))*N,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=Zr.set(l[0],l[1],l[2]).length();const d=Zr.set(l[4],l[5],l[6]).length(),h=Zr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ii.copy(this);const p=1/f,v=1/d,m=1/h;return Ii.elements[0]*=p,Ii.elements[1]*=p,Ii.elements[2]*=p,Ii.elements[4]*=v,Ii.elements[5]*=v,Ii.elements[6]*=v,Ii.elements[8]*=m,Ii.elements[9]*=m,Ii.elements[10]*=m,i.setFromRotationMatrix(Ii),r.x=f,r.y=d,r.z=h,this}makePerspective(e,i,r,l,f,d,h=ea,g=!1){const p=this.elements,v=2*f/(i-e),m=2*f/(r-l),y=(i+e)/(i-e),b=(r+l)/(r-l);let T,R;if(g)T=f/(d-f),R=d*f/(d-f);else if(h===ea)T=-(d+f)/(d-f),R=-2*d*f/(d-f);else if(h===Nu)T=-d/(d-f),R=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=m,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,f,d,h=ea,g=!1){const p=this.elements,v=2/(i-e),m=2/(r-l),y=-(i+e)/(i-e),b=-(r+l)/(r-l);let T,R;if(g)T=1/(d-f),R=d/(d-f);else if(h===ea)T=-2/(d-f),R=-(d+f)/(d-f);else if(h===Nu)T=-1/(d-f),R=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=y,p[1]=0,p[5]=m,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=T,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Zr=new dt,Ii=new ln,tM=new dt(0,0,0),eM=new dt(1,1,1),hs=new dt,ou=new dt,di=new dt,w_=new ln,D_=new nr;class aa{constructor(e=0,i=0,r=0,l=aa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],g=l[1],p=l[5],v=l[9],m=l[2],y=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,b),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ce(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,b),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return w_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return D_.setFromEuler(this),this.setFromQuaternion(D_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}aa.DEFAULT_ORDER="XYZ";class Bv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nM=0;const U_=new dt,Kr=new nr,Ea=new ln,lu=new dt,pl=new dt,iM=new dt,aM=new nr,N_=new dt(1,0,0),L_=new dt(0,1,0),O_=new dt(0,0,1),P_={type:"added"},sM={type:"removed"},Qr={type:"childadded",child:null},Dh={type:"childremoved",child:null};class wn extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Al(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new dt,i=new aa,r=new nr,l=new dt(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ln},normalMatrix:{value:new _e}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Kr.setFromAxisAngle(e,i),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,i){return Kr.setFromAxisAngle(e,i),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(N_,e)}rotateY(e){return this.rotateOnAxis(L_,e)}rotateZ(e){return this.rotateOnAxis(O_,e)}translateOnAxis(e,i){return U_.copy(e).applyQuaternion(this.quaternion),this.position.add(U_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(N_,e)}translateY(e){return this.translateOnAxis(L_,e)}translateZ(e){return this.translateOnAxis(O_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ea.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?lu.copy(e):lu.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ea.lookAt(pl,lu,this.up):Ea.lookAt(lu,pl,this.up),this.quaternion.setFromRotationMatrix(Ea),l&&(Ea.extractRotation(l.matrixWorld),Kr.setFromRotationMatrix(Ea),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(dn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P_),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):dn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(sM),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ea.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ea.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ea),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P_),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,iM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,aM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const m=g[p];f(e.shapes,m)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,p=this.material.length;g<p;g++)h.push(f(e.materials,this.material[g]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];l.animations.push(f(e.animations,g))}}if(i){const h=d(e.geometries),g=d(e.materials),p=d(e.textures),v=d(e.images),m=d(e.shapes),y=d(e.skeletons),b=d(e.animations),T=d(e.nodes);h.length>0&&(r.geometries=h),g.length>0&&(r.materials=g),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),y.length>0&&(r.skeletons=y),b.length>0&&(r.animations=b),T.length>0&&(r.nodes=T)}return r.object=l,r;function d(h){const g=[];for(const p in h){const v=h[p];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}wn.DEFAULT_UP=new dt(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new dt,Ma=new dt,Uh=new dt,Ta=new dt,Jr=new dt,$r=new dt,z_=new dt,Nh=new dt,Lh=new dt,Oh=new dt,Ph=new on,zh=new on,Ih=new on;class Hi{constructor(e=new dt,i=new dt,r=new dt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Bi.subVectors(e,i),l.cross(Bi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Bi.subVectors(l,i),Ma.subVectors(r,i),Uh.subVectors(e,i);const d=Bi.dot(Bi),h=Bi.dot(Ma),g=Bi.dot(Uh),p=Ma.dot(Ma),v=Ma.dot(Uh),m=d*p-h*h;if(m===0)return f.set(0,0,0),null;const y=1/m,b=(p*g-h*v)*y,T=(d*v-h*g)*y;return f.set(1-b-T,T,b)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ta)===null?!1:Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(e,i,r,l,f,d,h,g){return this.getBarycoord(e,i,r,l,Ta)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,Ta.x),g.addScaledVector(d,Ta.y),g.addScaledVector(h,Ta.z),g)}static getInterpolatedAttribute(e,i,r,l,f,d){return Ph.setScalar(0),zh.setScalar(0),Ih.setScalar(0),Ph.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,r),Ih.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Ph,f.x),d.addScaledVector(zh,f.y),d.addScaledVector(Ih,f.z),d}static isFrontFacing(e,i,r,l){return Bi.subVectors(r,i),Ma.subVectors(e,i),Bi.cross(Ma).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Bi.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Hi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Hi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let d,h;Jr.subVectors(l,r),$r.subVectors(f,r),Nh.subVectors(e,r);const g=Jr.dot(Nh),p=$r.dot(Nh);if(g<=0&&p<=0)return i.copy(r);Lh.subVectors(e,l);const v=Jr.dot(Lh),m=$r.dot(Lh);if(v>=0&&m<=v)return i.copy(l);const y=g*m-v*p;if(y<=0&&g>=0&&v<=0)return d=g/(g-v),i.copy(r).addScaledVector(Jr,d);Oh.subVectors(e,f);const b=Jr.dot(Oh),T=$r.dot(Oh);if(T>=0&&b<=T)return i.copy(f);const R=b*p-g*T;if(R<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(r).addScaledVector($r,h);const S=v*T-b*m;if(S<=0&&m-v>=0&&b-T>=0)return z_.subVectors(f,l),h=(m-v)/(m-v+(b-T)),i.copy(l).addScaledVector(z_,h);const _=1/(S+R+y);return d=R*_,h=y*_,i.copy(r).addScaledVector(Jr,d).addScaledVector($r,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},cu={h:0,s:0,l:0};function Bh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ue{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=r,ze.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=ze.workingColorSpace){if(e=qE(e,1),i=Ce(i,0,1),r=Ce(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=Bh(d,f,e+1/3),this.g=Bh(d,f,e),this.b=Bh(d,f,e-1/3)}return ze.colorSpaceToWorking(this,l),this}setStyle(e,i=Ri){function r(f){f!==void 0&&parseFloat(f)<1&&he("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:he("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);he("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ri){const r=Fv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):he("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ri){return ze.workingToColorSpace(Hn.copy(this),e),Math.round(Ce(Hn.r*255,0,255))*65536+Math.round(Ce(Hn.g*255,0,255))*256+Math.round(Ce(Hn.b*255,0,255))}getHexString(e=Ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.workingToColorSpace(Hn.copy(this),i);const r=Hn.r,l=Hn.g,f=Hn.b,d=Math.max(r,l,f),h=Math.min(r,l,f);let g,p;const v=(h+d)/2;if(h===d)g=0,p=0;else{const m=d-h;switch(p=v<=.5?m/(d+h):m/(2-d-h),d){case r:g=(l-f)/m+(l<f?6:0);break;case l:g=(f-r)/m+2;break;case f:g=(r-l)/m+4;break}g/=6}return e.h=g,e.s=p,e.l=v,e}getRGB(e,i=ze.workingColorSpace){return ze.workingToColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Ri){ze.workingToColorSpace(Hn.copy(this),e);const i=Hn.r,r=Hn.g,l=Hn.b;return e!==Ri?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+i,ps.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ps),e.getHSL(cu);const r=yh(ps.h,cu.h,i),l=yh(ps.s,cu.s,i),f=yh(ps.l,cu.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Ue;Ue.NAMES=Fv;let rM=0;class go extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rM++}),this.uuid=Al(),this.name="",this.type="Material",this.blending=oo,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=Jh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){he(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){he(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(r.blending=this.blending),this.side!==ys&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Qh&&(r.blendSrc=this.blendSrc),this.blendDst!==Jh&&(r.blendDst=this.blendDst),this.blendEquation!==Js&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==S_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hv extends go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.combine=Tv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _n=new dt,uu=new me;let oM=0;class na{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=b_,this.updateRanges=[],this.gpuType=Ua,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)uu.fromBufferAttribute(this,i),uu.applyMatrix3(e),this.setXY(i,uu.x,uu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix3(e),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix4(e),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyNormalMatrix(e),this.setXYZ(i,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.transformDirection(e),this.setXYZ(i,_n.x,_n.y,_n.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=fl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=ei(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=fl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=fl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=fl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=fl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=ei(i,this.array),r=ei(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=ei(i,this.array),r=ei(r,this.array),l=ei(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=ei(i,this.array),r=ei(r,this.array),l=ei(l,this.array),f=ei(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==b_&&(e.usage=this.usage),e}}class Gv extends na{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Vv extends na{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class vn extends na{constructor(e,i,r){super(new Float32Array(e),i,r)}}let lM=0;const Ai=new ln,Fh=new wn,to=new dt,hi=new Rl,ml=new Rl,Cn=new dt;class mi extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=Al(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zv(e)?Vv:Gv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new _e().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,i,r){return Ai.makeTranslation(e,i,r),this.applyMatrix4(Ai),this}scale(e,i,r){return Ai.makeScale(e,i,r),this.applyMatrix4(Ai),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new vn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new dt(-1/0,-1/0,-1/0),new dt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];hi.setFromBufferAttribute(f),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new dt,1/0);return}if(e){const r=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];ml.setFromBufferAttribute(h),this.morphTargetsRelative?(Cn.addVectors(hi.min,ml.min),hi.expandByPoint(Cn),Cn.addVectors(hi.max,ml.max),hi.expandByPoint(Cn)):(hi.expandByPoint(ml.min),hi.expandByPoint(ml.max))}hi.getCenter(r);let l=0;for(let f=0,d=e.count;f<d;f++)Cn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(Cn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],g=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)Cn.fromBufferAttribute(h,p),g&&(to.fromBufferAttribute(e,p),Cn.add(to)),l=Math.max(l,r.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&dn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){dn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new na(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let W=0;W<r.count;W++)h[W]=new dt,g[W]=new dt;const p=new dt,v=new dt,m=new dt,y=new me,b=new me,T=new me,R=new dt,S=new dt;function _(W,A,C){p.fromBufferAttribute(r,W),v.fromBufferAttribute(r,A),m.fromBufferAttribute(r,C),y.fromBufferAttribute(f,W),b.fromBufferAttribute(f,A),T.fromBufferAttribute(f,C),v.sub(p),m.sub(p),b.sub(y),T.sub(y);const q=1/(b.x*T.y-T.x*b.y);isFinite(q)&&(R.copy(v).multiplyScalar(T.y).addScaledVector(m,-b.y).multiplyScalar(q),S.copy(m).multiplyScalar(b.x).addScaledVector(v,-T.x).multiplyScalar(q),h[W].add(R),h[A].add(R),h[C].add(R),g[W].add(S),g[A].add(S),g[C].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let W=0,A=P.length;W<A;++W){const C=P[W],q=C.start,k=C.count;for(let ht=q,yt=q+k;ht<yt;ht+=3)_(e.getX(ht+0),e.getX(ht+1),e.getX(ht+2))}const L=new dt,U=new dt,I=new dt,O=new dt;function N(W){I.fromBufferAttribute(l,W),O.copy(I);const A=h[W];L.copy(A),L.sub(I.multiplyScalar(I.dot(A))).normalize(),U.crossVectors(O,A);const q=U.dot(g[W])<0?-1:1;d.setXYZW(W,L.x,L.y,L.z,q)}for(let W=0,A=P.length;W<A;++W){const C=P[W],q=C.start,k=C.count;for(let ht=q,yt=q+k;ht<yt;ht+=3)N(e.getX(ht+0)),N(e.getX(ht+1)),N(e.getX(ht+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new na(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,b=r.count;y<b;y++)r.setXYZ(y,0,0,0);const l=new dt,f=new dt,d=new dt,h=new dt,g=new dt,p=new dt,v=new dt,m=new dt;if(e)for(let y=0,b=e.count;y<b;y+=3){const T=e.getX(y+0),R=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,S),v.subVectors(d,f),m.subVectors(l,f),v.cross(m),h.fromBufferAttribute(r,T),g.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),h.add(v),g.add(v),p.add(v),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(R,g.x,g.y,g.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let y=0,b=i.count;y<b;y+=3)l.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),d.fromBufferAttribute(i,y+2),v.subVectors(d,f),m.subVectors(l,f),v.cross(m),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Cn.fromBufferAttribute(e,i),Cn.normalize(),e.setXYZ(i,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(h,g){const p=h.array,v=h.itemSize,m=h.normalized,y=new p.constructor(g.length*v);let b=0,T=0;for(let R=0,S=g.length;R<S;R++){h.isInterleavedBufferAttribute?b=g[R]*h.data.stride+h.offset:b=g[R]*v;for(let _=0;_<v;_++)y[T++]=p[b++]}return new na(y,v,m)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new mi,r=this.index.array,l=this.attributes;for(const h in l){const g=l[h],p=e(g,r);i.setAttribute(h,p)}const f=this.morphAttributes;for(const h in f){const g=[],p=f[h];for(let v=0,m=p.length;v<m;v++){const y=p[v],b=e(y,r);g.push(b)}i.morphAttributes[h]=g}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const p=r[g];e.data.attributes[g]=p.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let m=0,y=p.length;m<y;m++){const b=p[m];v.push(b.toJSON(e.data))}v.length>0&&(l[g]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],m=f[p];for(let y=0,b=m.length;y<b;y++)v.push(m[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,v=d.length;p<v;p++){const m=d[p];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const I_=new ln,Ws=new Jp,fu=new Fu,B_=new dt,du=new dt,hu=new dt,pu=new dt,Hh=new dt,mu=new dt,F_=new dt,gu=new dt;class Oa extends wn{constructor(e=new mi,i=new Hv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){mu.set(0,0,0);for(let g=0,p=f.length;g<p;g++){const v=h[g],m=f[g];v!==0&&(Hh.fromBufferAttribute(m,e),d?mu.addScaledVector(Hh,v):mu.addScaledVector(Hh.sub(i),v))}i.add(mu)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),fu.copy(r.boundingSphere),fu.applyMatrix4(f),Ws.copy(e.ray).recast(e.near),!(fu.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(fu,B_)===null||Ws.origin.distanceToSquared(B_)>(e.far-e.near)**2))&&(I_.copy(f).invert(),Ws.copy(e.ray).applyMatrix4(I_),!(r.boundingBox!==null&&Ws.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Ws)))}_computeIntersections(e,i,r){let l;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,y=f.groups,b=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,R=y.length;T<R;T++){const S=y[T],_=d[S.materialIndex],P=Math.max(S.start,b.start),L=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let U=P,I=L;U<I;U+=3){const O=h.getX(U),N=h.getX(U+1),W=h.getX(U+2);l=xu(this,_,e,r,p,v,m,O,N,W),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),R=Math.min(h.count,b.start+b.count);for(let S=T,_=R;S<_;S+=3){const P=h.getX(S),L=h.getX(S+1),U=h.getX(S+2);l=xu(this,d,e,r,p,v,m,P,L,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(d))for(let T=0,R=y.length;T<R;T++){const S=y[T],_=d[S.materialIndex],P=Math.max(S.start,b.start),L=Math.min(g.count,Math.min(S.start+S.count,b.start+b.count));for(let U=P,I=L;U<I;U+=3){const O=U,N=U+1,W=U+2;l=xu(this,_,e,r,p,v,m,O,N,W),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,b.start),R=Math.min(g.count,b.start+b.count);for(let S=T,_=R;S<_;S+=3){const P=S,L=S+1,U=S+2;l=xu(this,d,e,r,p,v,m,P,L,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function cM(o,e,i,r,l,f,d,h){let g;if(e.side===ii?g=r.intersectTriangle(d,f,l,!0,h):g=r.intersectTriangle(l,f,d,e.side===ys,h),g===null)return null;gu.copy(h),gu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(gu);return p<i.near||p>i.far?null:{distance:p,point:gu.clone(),object:o}}function xu(o,e,i,r,l,f,d,h,g,p){o.getVertexPosition(h,du),o.getVertexPosition(g,hu),o.getVertexPosition(p,pu);const v=cM(o,e,i,r,du,hu,pu,F_);if(v){const m=new dt;Hi.getBarycoord(F_,du,hu,pu,m),l&&(v.uv=Hi.getInterpolatedAttribute(l,h,g,p,m,new me)),f&&(v.uv1=Hi.getInterpolatedAttribute(f,h,g,p,m,new me)),d&&(v.normal=Hi.getInterpolatedAttribute(d,h,g,p,m,new dt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:h,b:g,c:p,normal:new dt,materialIndex:0};Hi.getNormal(du,hu,pu,y.normal),v.face=y,v.barycoord=m}return v}class xo extends mi{constructor(e=1,i=1,r=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const g=[],p=[],v=[],m=[];let y=0,b=0;T("z","y","x",-1,-1,r,i,e,d,f,0),T("z","y","x",1,-1,r,i,-e,d,f,1),T("x","z","y",1,1,e,r,i,l,d,2),T("x","z","y",1,-1,e,r,-i,l,d,3),T("x","y","z",1,-1,e,i,r,l,f,4),T("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(g),this.setAttribute("position",new vn(p,3)),this.setAttribute("normal",new vn(v,3)),this.setAttribute("uv",new vn(m,2));function T(R,S,_,P,L,U,I,O,N,W,A){const C=U/N,q=I/W,k=U/2,ht=I/2,yt=O/2,nt=N+1,j=W+1;let st=0,it=0;const _t=new dt;for(let vt=0;vt<j;vt++){const Ot=vt*q-ht;for(let re=0;re<nt;re++){const be=re*C-k;_t[R]=be*P,_t[S]=Ot*L,_t[_]=yt,p.push(_t.x,_t.y,_t.z),_t[R]=0,_t[S]=0,_t[_]=O>0?1:-1,v.push(_t.x,_t.y,_t.z),m.push(re/N),m.push(1-vt/W),st+=1}}for(let vt=0;vt<W;vt++)for(let Ot=0;Ot<N;Ot++){const re=y+Ot+nt*vt,be=y+Ot+nt*(vt+1),G=y+(Ot+1)+nt*(vt+1),xt=y+(Ot+1)+nt*vt;g.push(re,be,xt),g.push(be,G,xt),it+=6}h.addGroup(b,it,A),b+=it,y+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function po(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const r=po(o[i]);for(const l in r)e[l]=r[l]}return e}function uM(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Xv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const fM={clone:po,merge:Yn};var dM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pa extends go{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dM,this.fragmentShader=hM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=uM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class kv extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=ea,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ms=new dt,H_=new me,G_=new me;class Ci extends kv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(Cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,i){return this.getViewBounds(e,H_,G_),i.subVectors(G_,H_)}setViewOffset(e,i,r,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Cu*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,p=d.fullHeight;f+=d.offsetX*l/g,i-=d.offsetY*r/p,l*=d.width/g,r*=d.height/p}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const eo=-90,no=1;class pM extends wn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ci(eo,no,e,i);l.layers=this.layers,this.add(l);const f=new Ci(eo,no,e,i);f.layers=this.layers,this.add(f);const d=new Ci(eo,no,e,i);d.layers=this.layers,this.add(d);const h=new Ci(eo,no,e,i);h.layers=this.layers,this.add(h);const g=new Ci(eo,no,e,i);g.layers=this.layers,this.add(g);const p=new Ci(eo,no,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,d,h,g]=i;for(const p of i)this.remove(p);if(e===ea)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Nu)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,p,v]=this.children,m=e.getRenderTarget(),y=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,d),e.setRenderTarget(r,2,l),e.render(i,h),e.setRenderTarget(r,3,l),e.render(i,g),e.setRenderTarget(r,4,l),e.render(i,p),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,y,b),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class qv extends jn{constructor(e=[],i=uo,r,l,f,d,h,g,p,v){super(e,i,r,l,f,d,h,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mM extends ir{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new qv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new xo(5,5,5),f=new Pa({name:"CubemapFromEquirect",uniforms:po(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ii,blending:Na});f.uniforms.tEquirect.value=i;const d=new Oa(l,f),h=i.minFilter;return i.minFilter===tr&&(i.minFilter=wi),new pM(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(f)}}class vl extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gM={type:"move"};class Gh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new dt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new dt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new dt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new dt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,d=null;const h=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,r),_=this._getHandJoint(p,R);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],y=v.position.distanceTo(m.position),b=.02,T=.005;p.inputState.pinching&&y>b+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=b-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(gM)))}return h!==null&&(h.visible=l!==null),g!==null&&(g.visible=f!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new vl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class xM extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new aa,this.environmentIntensity=1,this.environmentRotation=new aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class _M extends jn{constructor(e=null,i=1,r=1,l,f,d,h,g,p=pi,v=pi,m,y){super(null,d,h,g,p,v,l,f,m,y),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vh=new dt,vM=new dt,yM=new _e;class gs{constructor(e=new dt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Vh.subVectors(r,i).cross(vM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Vh),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||yM.getNormalMatrix(e),l=this.coplanarPoint(Vh).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const js=new Fu,SM=new me(.5,.5),_u=new dt;class $p{constructor(e=new gs,i=new gs,r=new gs,l=new gs,f=new gs,d=new gs){this.planes=[e,i,r,l,f,d]}set(e,i,r,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ea,r=!1){const l=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],p=f[3],v=f[4],m=f[5],y=f[6],b=f[7],T=f[8],R=f[9],S=f[10],_=f[11],P=f[12],L=f[13],U=f[14],I=f[15];if(l[0].setComponents(p-d,b-v,_-T,I-P).normalize(),l[1].setComponents(p+d,b+v,_+T,I+P).normalize(),l[2].setComponents(p+h,b+m,_+R,I+L).normalize(),l[3].setComponents(p-h,b-m,_-R,I-L).normalize(),r)l[4].setComponents(g,y,S,U).normalize(),l[5].setComponents(p-g,b-y,_-S,I-U).normalize();else if(l[4].setComponents(p-g,b-y,_-S,I-U).normalize(),i===ea)l[5].setComponents(p+g,b+y,_+S,I+U).normalize();else if(i===Nu)l[5].setComponents(g,y,S,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);const i=SM.distanceTo(e.center);return js.radius=.7071067811865476+i,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(_u.x=l.normal.x>0?e.max.x:e.min.x,_u.y=l.normal.y>0?e.max.y:e.min.y,_u.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(_u)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yv extends go{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ou=new dt,Pu=new dt,V_=new ln,gl=new Jp,vu=new Fu,Xh=new dt,X_=new dt;class bM extends wn{constructor(e=new mi,i=new Yv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,f=i.count;l<f;l++)Ou.fromBufferAttribute(i,l-1),Pu.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Ou.distanceTo(Pu);e.setAttribute("lineDistance",new vn(r,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),vu.copy(r.boundingSphere),vu.applyMatrix4(l),vu.radius+=f,e.ray.intersectsSphere(vu)===!1)return;V_.copy(l).invert(),gl.copy(e.ray).applyMatrix4(V_);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),g=h*h,p=this.isLineSegments?2:1,v=r.index,y=r.attributes.position;if(v!==null){const b=Math.max(0,d.start),T=Math.min(v.count,d.start+d.count);for(let R=b,S=T-1;R<S;R+=p){const _=v.getX(R),P=v.getX(R+1),L=yu(this,e,gl,g,_,P,R);L&&i.push(L)}if(this.isLineLoop){const R=v.getX(T-1),S=v.getX(b),_=yu(this,e,gl,g,R,S,T-1);_&&i.push(_)}}else{const b=Math.max(0,d.start),T=Math.min(y.count,d.start+d.count);for(let R=b,S=T-1;R<S;R+=p){const _=yu(this,e,gl,g,R,R+1,R);_&&i.push(_)}if(this.isLineLoop){const R=yu(this,e,gl,g,T-1,b,T-1);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function yu(o,e,i,r,l,f,d){const h=o.geometry.attributes.position;if(Ou.fromBufferAttribute(h,l),Pu.fromBufferAttribute(h,f),i.distanceSqToSegment(Ou,Pu,Xh,X_)>r)return;Xh.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Xh);if(!(p<e.near||p>e.far))return{distance:p,point:X_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const k_=new dt,q_=new dt;class EM extends bM{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,f=i.count;l<f;l+=2)k_.fromBufferAttribute(i,l),q_.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+k_.distanceTo(q_);e.setAttribute("lineDistance",new vn(r,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wv extends jn{constructor(e,i,r=er,l,f,d,h=pi,g=pi,p,v=El,m=1){if(v!==El&&v!==Ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:m};super(y,l,f,d,h,g,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class jv extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zu extends mi{constructor(e=1,i=1,r=4,l=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:l,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),l=Math.max(3,Math.floor(l)),f=Math.max(1,Math.floor(f));const d=[],h=[],g=[],p=[],v=i/2,m=Math.PI/2*e,y=i,b=2*m+y,T=r*2+f,R=l+1,S=new dt,_=new dt;for(let P=0;P<=T;P++){let L=0,U=0,I=0,O=0;if(P<=r){const A=P/r,C=A*Math.PI/2;U=-v-e*Math.cos(C),I=e*Math.sin(C),O=-e*Math.cos(C),L=A*m}else if(P<=r+f){const A=(P-r)/f;U=-v+A*i,I=e,O=0,L=m+A*y}else{const A=(P-r-f)/r,C=A*Math.PI/2;U=v+e*Math.sin(C),I=e*Math.cos(C),O=e*Math.sin(C),L=m+y+A*m}const N=Math.max(0,Math.min(1,L/b));let W=0;P===0?W=.5/l:P===T&&(W=-.5/l);for(let A=0;A<=l;A++){const C=A/l,q=C*Math.PI*2,k=Math.sin(q),ht=Math.cos(q);_.x=-I*ht,_.y=U,_.z=I*k,h.push(_.x,_.y,_.z),S.set(-I*ht,O,I*k),S.normalize(),g.push(S.x,S.y,S.z),p.push(C+W,N)}if(P>0){const A=(P-1)*R;for(let C=0;C<l;C++){const q=A+C,k=A+C+1,ht=P*R+C,yt=P*R+C+1;d.push(q,k,ht),d.push(k,yt,ht)}}}this.setIndex(d),this.setAttribute("position",new vn(h,3)),this.setAttribute("normal",new vn(g,3)),this.setAttribute("uv",new vn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Iu extends mi{constructor(e=1,i=1,r=1,l=32,f=1,d=!1,h=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:g};const p=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],y=[],b=[];let T=0;const R=[],S=r/2;let _=0;P(),d===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new vn(m,3)),this.setAttribute("normal",new vn(y,3)),this.setAttribute("uv",new vn(b,2));function P(){const U=new dt,I=new dt;let O=0;const N=(i-e)/r;for(let W=0;W<=f;W++){const A=[],C=W/f,q=C*(i-e)+e;for(let k=0;k<=l;k++){const ht=k/l,yt=ht*g+h,nt=Math.sin(yt),j=Math.cos(yt);I.x=q*nt,I.y=-C*r+S,I.z=q*j,m.push(I.x,I.y,I.z),U.set(nt,N,j).normalize(),y.push(U.x,U.y,U.z),b.push(ht,1-C),A.push(T++)}R.push(A)}for(let W=0;W<l;W++)for(let A=0;A<f;A++){const C=R[A][W],q=R[A+1][W],k=R[A+1][W+1],ht=R[A][W+1];(e>0||A!==0)&&(v.push(C,q,ht),O+=3),(i>0||A!==f-1)&&(v.push(q,k,ht),O+=3)}p.addGroup(_,O,0),_+=O}function L(U){const I=T,O=new me,N=new dt;let W=0;const A=U===!0?e:i,C=U===!0?1:-1;for(let k=1;k<=l;k++)m.push(0,S*C,0),y.push(0,C,0),b.push(.5,.5),T++;const q=T;for(let k=0;k<=l;k++){const yt=k/l*g+h,nt=Math.cos(yt),j=Math.sin(yt);N.x=A*j,N.y=S*C,N.z=A*nt,m.push(N.x,N.y,N.z),y.push(0,C,0),O.x=nt*.5+.5,O.y=j*.5*C+.5,b.push(O.x,O.y),T++}for(let k=0;k<l;k++){const ht=I+k,yt=q+k;U===!0?v.push(yt,yt+1,ht):v.push(yt+1,yt,ht),W+=3}p.addGroup(_,W,U===!0?1:2),_+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cl extends mi{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(r),g=Math.floor(l),p=h+1,v=g+1,m=e/h,y=i/g,b=[],T=[],R=[],S=[];for(let _=0;_<v;_++){const P=_*y-d;for(let L=0;L<p;L++){const U=L*m-f;T.push(U,-P,0),R.push(0,0,1),S.push(L/h),S.push(1-_/g)}}for(let _=0;_<g;_++)for(let P=0;P<h;P++){const L=P+p*_,U=P+p*(_+1),I=P+1+p*(_+1),O=P+1+p*_;b.push(L,U,O),b.push(U,I,O)}this.setIndex(b),this.setAttribute("position",new vn(T,3)),this.setAttribute("normal",new vn(R,3)),this.setAttribute("uv",new vn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cl(e.width,e.height,e.widthSegments,e.heightSegments)}}class tm extends mi{constructor(e=1,i=32,r=16,l=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:f,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const g=Math.min(d+h,Math.PI);let p=0;const v=[],m=new dt,y=new dt,b=[],T=[],R=[],S=[];for(let _=0;_<=r;_++){const P=[],L=_/r;let U=0;_===0&&d===0?U=.5/i:_===r&&g===Math.PI&&(U=-.5/i);for(let I=0;I<=i;I++){const O=I/i;m.x=-e*Math.cos(l+O*f)*Math.sin(d+L*h),m.y=e*Math.cos(d+L*h),m.z=e*Math.sin(l+O*f)*Math.sin(d+L*h),T.push(m.x,m.y,m.z),y.copy(m).normalize(),R.push(y.x,y.y,y.z),S.push(O+U,1-L),P.push(p++)}v.push(P)}for(let _=0;_<r;_++)for(let P=0;P<i;P++){const L=v[_][P+1],U=v[_][P],I=v[_+1][P],O=v[_+1][P+1];(_!==0||d>0)&&b.push(L,U,O),(_!==r-1||g<Math.PI)&&b.push(U,I,O)}this.setIndex(b),this.setAttribute("position",new vn(T,3)),this.setAttribute("normal",new vn(R,3)),this.setAttribute("uv",new vn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class MM extends go{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ov,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new aa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TM extends go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=LE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AM extends go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zv extends wn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class RM extends Zv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const kh=new ln,Y_=new dt,W_=new dt;class CM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ia,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $p,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Y_.setFromMatrixPosition(e.matrixWorld),i.position.copy(Y_),W_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(W_),i.updateMatrixWorld(),kh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kv extends kv{constructor(e=-1,i=1,r=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,d=f+p*this.view.width,h-=v*this.view.offsetY,g=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class wM extends CM{constructor(){super(new Kv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class DM extends Zv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new wM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class UM extends Ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class j_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Ce(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NM extends EM{constructor(e=10,i=10,r=4473924,l=8947848){r=new Ue(r),l=new Ue(l);const f=i/2,d=e/i,h=e/2,g=[],p=[];for(let y=0,b=0,T=-h;y<=i;y++,T+=d){g.push(-h,0,T,h,0,T),g.push(T,0,-h,T,0,h);const R=y===f?r:l;R.toArray(p,b),b+=3,R.toArray(p,b),b+=3,R.toArray(p,b),b+=3,R.toArray(p,b),b+=3}const v=new mi;v.setAttribute("position",new vn(g,3)),v.setAttribute("color",new vn(p,3));const m=new Yv({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class LM extends ar{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){he("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Z_(o,e,i,r){const l=OM(r);switch(i){case Uv:return o*e;case Lv:return o*e/l.components*l.byteLength;case Wp:return o*e/l.components*l.byteLength;case jp:return o*e*2/l.components*l.byteLength;case Zp:return o*e*2/l.components*l.byteLength;case Nv:return o*e*3/l.components*l.byteLength;case Gi:return o*e*4/l.components*l.byteLength;case Kp:return o*e*4/l.components*l.byteLength;case Mu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Au:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case hp:return Math.max(o,16)*Math.max(e,8)/4;case up:case dp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Up:case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case zp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function OM(o){switch(o){case ia:case Rv:return{byteLength:1,components:1};case Sl:case Cv:case mo:return{byteLength:2,components:1};case qp:case Yp:return{byteLength:2,components:4};case er:case kp:case Ua:return{byteLength:4,components:1};case wv:case Dv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xp}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xp);function Qv(){let o=null,e=!1,i=null,r=null;function l(f,d){i(f,d),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function PM(o){const e=new WeakMap;function i(h,g){const p=h.array,v=h.usage,m=p.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,p,v),h.onUploadCallback();let b;if(p instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)b=o.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=o.SHORT;else if(p instanceof Uint32Array)b=o.UNSIGNED_INT;else if(p instanceof Int32Array)b=o.INT;else if(p instanceof Int8Array)b=o.BYTE;else if(p instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,g,p){const v=g.array,m=g.updateRanges;if(o.bindBuffer(p,h),m.length===0)o.bufferSubData(p,0,v);else{m.sort((b,T)=>b.start-T.start);let y=0;for(let b=1;b<m.length;b++){const T=m[y],R=m[b];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++y,m[y]=R)}m.length=y+1;for(let b=0,T=m.length;b<T;b++){const R=m[b];o.bufferSubData(p,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,g));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,g),p.version=h.version}}return{get:l,remove:f,update:d}}var zM=`#ifdef USE_ALPHAHASH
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
#endif`,d3="gl_FragColor = linearToOutputTexel( gl_FragColor );",h3=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,g3=`#ifdef USE_ENVMAP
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
#endif`,y3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S3=`#ifdef USE_FOG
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
#endif`,E3=`#ifdef USE_GRADIENTMAP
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
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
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
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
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
#endif`,y1=`float getShadowMask() {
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
#endif`,E1=`#ifdef USE_SKINNING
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
}`,Se={alphahash_fragment:zM,alphahash_pars_fragment:IM,alphamap_fragment:BM,alphamap_pars_fragment:FM,alphatest_fragment:HM,alphatest_pars_fragment:GM,aomap_fragment:VM,aomap_pars_fragment:XM,batching_pars_vertex:kM,batching_vertex:qM,begin_vertex:YM,beginnormal_vertex:WM,bsdfs:jM,iridescence_fragment:ZM,bumpmap_pars_fragment:KM,clipping_planes_fragment:QM,clipping_planes_pars_fragment:JM,clipping_planes_pars_vertex:$M,clipping_planes_vertex:t3,color_fragment:e3,color_pars_fragment:n3,color_pars_vertex:i3,color_vertex:a3,common:s3,cube_uv_reflection_fragment:r3,defaultnormal_vertex:o3,displacementmap_pars_vertex:l3,displacementmap_vertex:c3,emissivemap_fragment:u3,emissivemap_pars_fragment:f3,colorspace_fragment:d3,colorspace_pars_fragment:h3,envmap_fragment:p3,envmap_common_pars_fragment:m3,envmap_pars_fragment:g3,envmap_pars_vertex:x3,envmap_physical_pars_fragment:C3,envmap_vertex:_3,fog_vertex:v3,fog_pars_vertex:y3,fog_fragment:S3,fog_pars_fragment:b3,gradientmap_pars_fragment:E3,lightmap_pars_fragment:M3,lights_lambert_fragment:T3,lights_lambert_pars_fragment:A3,lights_pars_begin:R3,lights_toon_fragment:w3,lights_toon_pars_fragment:D3,lights_phong_fragment:U3,lights_phong_pars_fragment:N3,lights_physical_fragment:L3,lights_physical_pars_fragment:O3,lights_fragment_begin:P3,lights_fragment_maps:z3,lights_fragment_end:I3,logdepthbuf_fragment:B3,logdepthbuf_pars_fragment:F3,logdepthbuf_pars_vertex:H3,logdepthbuf_vertex:G3,map_fragment:V3,map_pars_fragment:X3,map_particle_fragment:k3,map_particle_pars_fragment:q3,metalnessmap_fragment:Y3,metalnessmap_pars_fragment:W3,morphinstance_vertex:j3,morphcolor_vertex:Z3,morphnormal_vertex:K3,morphtarget_pars_vertex:Q3,morphtarget_vertex:J3,normal_fragment_begin:$3,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:u1,premultiplied_alpha_fragment:f1,project_vertex:d1,dithering_fragment:h1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:_1,shadowmap_vertex:v1,shadowmask_pars_fragment:y1,skinbase_vertex:S1,skinning_pars_vertex:b1,skinning_vertex:E1,skinnormal_vertex:M1,specularmap_fragment:T1,specularmap_pars_fragment:A1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:w1,transmission_pars_fragment:D1,uv_pars_fragment:U1,uv_pars_vertex:N1,uv_vertex:L1,worldpos_vertex:O1,background_vert:P1,background_frag:z1,backgroundCube_vert:I1,backgroundCube_frag:B1,cube_vert:F1,cube_frag:H1,depth_vert:G1,depth_frag:V1,distanceRGBA_vert:X1,distanceRGBA_frag:k1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:W1,linedashed_frag:j1,meshbasic_vert:Z1,meshbasic_frag:K1,meshlambert_vert:Q1,meshlambert_frag:J1,meshmatcap_vert:$1,meshmatcap_frag:tT,meshnormal_vert:eT,meshnormal_frag:nT,meshphong_vert:iT,meshphong_frag:aT,meshphysical_vert:sT,meshphysical_frag:rT,meshtoon_vert:oT,meshtoon_frag:lT,points_vert:cT,points_frag:uT,shadow_vert:fT,shadow_frag:dT,sprite_vert:hT,sprite_frag:pT},Xt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ta={basic:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Yn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Yn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Yn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Yn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Yn([Xt.points,Xt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Yn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Yn([Xt.common,Xt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Yn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Yn([Xt.sprite,Xt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:Yn([Xt.common,Xt.displacementmap,{referencePosition:{value:new dt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:Yn([Xt.lights,Xt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ta.physical={uniforms:Yn([ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};const Su={r:0,b:0,g:0},Zs=new aa,mT=new ln;function gT(o,e,i,r,l,f,d){const h=new Ue(0);let g=f===!0?0:1,p,v,m=null,y=0,b=null;function T(L){let U=L.isScene===!0?L.background:null;return U&&U.isTexture&&(U=(L.backgroundBlurriness>0?i:e).get(U)),U}function R(L){let U=!1;const I=T(L);I===null?_(h,g):I&&I.isColor&&(_(I,1),U=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,d):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,U){const I=T(U);I&&(I.isCubeTexture||I.mapping===Bu)?(v===void 0&&(v=new Oa(new xo(1,1,1),new Pa({name:"BackgroundCubeMaterial",uniforms:po(ta.backgroundCube.uniforms),vertexShader:ta.backgroundCube.vertexShader,fragmentShader:ta.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(O,N,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Zs.copy(U.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),v.material.uniforms.envMap.value=I,v.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(mT.makeRotationFromEuler(Zs)),v.material.toneMapped=ze.getTransfer(I.colorSpace)!==We,(m!==I||y!==I.version||b!==o.toneMapping)&&(v.material.needsUpdate=!0,m=I,y=I.version,b=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):I&&I.isTexture&&(p===void 0&&(p=new Oa(new Cl(2,2),new Pa({name:"BackgroundMaterial",uniforms:po(ta.background.uniforms),vertexShader:ta.background.vertexShader,fragmentShader:ta.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=I,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.toneMapped=ze.getTransfer(I.colorSpace)!==We,I.matrixAutoUpdate===!0&&I.updateMatrix(),p.material.uniforms.uvTransform.value.copy(I.matrix),(m!==I||y!==I.version||b!==o.toneMapping)&&(p.material.needsUpdate=!0,m=I,y=I.version,b=o.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null))}function _(L,U){L.getRGB(Su,Xv(o)),r.buffers.color.setClear(Su.r,Su.g,Su.b,U,d)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,U=1){h.set(L),g=U,_(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,_(h,g)},render:R,addToRenderList:S,dispose:P}}function xT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let f=l,d=!1;function h(C,q,k,ht,yt){let nt=!1;const j=m(ht,k,q);f!==j&&(f=j,p(f.object)),nt=b(C,ht,k,yt),nt&&T(C,ht,k,yt),yt!==null&&e.update(yt,o.ELEMENT_ARRAY_BUFFER),(nt||d)&&(d=!1,U(C,q,k,ht),yt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(yt).buffer))}function g(){return o.createVertexArray()}function p(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function m(C,q,k){const ht=k.wireframe===!0;let yt=r[C.id];yt===void 0&&(yt={},r[C.id]=yt);let nt=yt[q.id];nt===void 0&&(nt={},yt[q.id]=nt);let j=nt[ht];return j===void 0&&(j=y(g()),nt[ht]=j),j}function y(C){const q=[],k=[],ht=[];for(let yt=0;yt<i;yt++)q[yt]=0,k[yt]=0,ht[yt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:k,attributeDivisors:ht,object:C,attributes:{},index:null}}function b(C,q,k,ht){const yt=f.attributes,nt=q.attributes;let j=0;const st=k.getAttributes();for(const it in st)if(st[it].location>=0){const vt=yt[it];let Ot=nt[it];if(Ot===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(Ot=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(Ot=C.instanceColor)),vt===void 0||vt.attribute!==Ot||Ot&&vt.data!==Ot.data)return!0;j++}return f.attributesNum!==j||f.index!==ht}function T(C,q,k,ht){const yt={},nt=q.attributes;let j=0;const st=k.getAttributes();for(const it in st)if(st[it].location>=0){let vt=nt[it];vt===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor));const Ot={};Ot.attribute=vt,vt&&vt.data&&(Ot.data=vt.data),yt[it]=Ot,j++}f.attributes=yt,f.attributesNum=j,f.index=ht}function R(){const C=f.newAttributes;for(let q=0,k=C.length;q<k;q++)C[q]=0}function S(C){_(C,0)}function _(C,q){const k=f.newAttributes,ht=f.enabledAttributes,yt=f.attributeDivisors;k[C]=1,ht[C]===0&&(o.enableVertexAttribArray(C),ht[C]=1),yt[C]!==q&&(o.vertexAttribDivisor(C,q),yt[C]=q)}function P(){const C=f.newAttributes,q=f.enabledAttributes;for(let k=0,ht=q.length;k<ht;k++)q[k]!==C[k]&&(o.disableVertexAttribArray(k),q[k]=0)}function L(C,q,k,ht,yt,nt,j){j===!0?o.vertexAttribIPointer(C,q,k,yt,nt):o.vertexAttribPointer(C,q,k,ht,yt,nt)}function U(C,q,k,ht){R();const yt=ht.attributes,nt=k.getAttributes(),j=q.defaultAttributeValues;for(const st in nt){const it=nt[st];if(it.location>=0){let _t=yt[st];if(_t===void 0&&(st==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),st==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),_t!==void 0){const vt=_t.normalized,Ot=_t.itemSize,re=e.get(_t);if(re===void 0)continue;const be=re.buffer,G=re.type,xt=re.bytesPerElement,et=G===o.INT||G===o.UNSIGNED_INT||_t.gpuType===kp;if(_t.isInterleavedBufferAttribute){const ut=_t.data,Rt=ut.stride,Bt=_t.offset;if(ut.isInstancedInterleavedBuffer){for(let Pt=0;Pt<it.locationSize;Pt++)_(it.location+Pt,ut.meshPerAttribute);C.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Pt=0;Pt<it.locationSize;Pt++)S(it.location+Pt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let Pt=0;Pt<it.locationSize;Pt++)L(it.location+Pt,Ot/it.locationSize,G,vt,Rt*xt,(Bt+Ot/it.locationSize*Pt)*xt,et)}else{if(_t.isInstancedBufferAttribute){for(let ut=0;ut<it.locationSize;ut++)_(it.location+ut,_t.meshPerAttribute);C.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ut=0;ut<it.locationSize;ut++)S(it.location+ut);o.bindBuffer(o.ARRAY_BUFFER,be);for(let ut=0;ut<it.locationSize;ut++)L(it.location+ut,Ot/it.locationSize,G,vt,Ot*xt,Ot/it.locationSize*ut*xt,et)}}else if(j!==void 0){const vt=j[st];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(it.location,vt);break;case 3:o.vertexAttrib3fv(it.location,vt);break;case 4:o.vertexAttrib4fv(it.location,vt);break;default:o.vertexAttrib1fv(it.location,vt)}}}}P()}function I(){W();for(const C in r){const q=r[C];for(const k in q){const ht=q[k];for(const yt in ht)v(ht[yt].object),delete ht[yt];delete q[k]}delete r[C]}}function O(C){if(r[C.id]===void 0)return;const q=r[C.id];for(const k in q){const ht=q[k];for(const yt in ht)v(ht[yt].object),delete ht[yt];delete q[k]}delete r[C.id]}function N(C){for(const q in r){const k=r[q];if(k[C.id]===void 0)continue;const ht=k[C.id];for(const yt in ht)v(ht[yt].object),delete ht[yt];delete k[C.id]}}function W(){A(),d=!0,f!==l&&(f=l,p(f.object))}function A(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:W,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:O,releaseStatesOfProgram:N,initAttributes:R,enableAttribute:S,disableUnusedAttributes:P}}function _T(o,e,i){let r;function l(p){r=p}function f(p,v){o.drawArrays(r,p,v),i.update(v,r,1)}function d(p,v,m){m!==0&&(o.drawArraysInstanced(r,p,v,m),i.update(v,r,m))}function h(p,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,m);let b=0;for(let T=0;T<m;T++)b+=v[T];i.update(b,r,1)}function g(p,v,m,y){if(m===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let T=0;T<p.length;T++)d(p[T],v[T],y[T]);else{b.multiDrawArraysInstancedWEBGL(r,p,0,v,0,y,0,m);let T=0;for(let R=0;R<m;R++)T+=v[R]*y[R];i.update(T,r,1)}}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function vT(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(N){return!(N!==Gi&&r.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(N){const W=N===mo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==ia&&r.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Ua&&!W)}function g(N){if(N==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=g(p);v!==p&&(he("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=T>0,O=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:y,maxTextures:b,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:P,maxVaryings:L,maxFragmentUniforms:U,vertexTextures:I,maxSamples:O}}function yT(o){const e=this;let i=null,r=0,l=!1,f=!1;const d=new gs,h=new _e,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,y){const b=m.length!==0||y||r!==0||l;return l=y,r=m.length,b},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,y){i=v(m,y,0)},this.setState=function(m,y,b){const T=m.clippingPlanes,R=m.clipIntersection,S=m.clipShadows,_=o.get(m);if(!l||T===null||T.length===0||f&&!S)f?v(null):p();else{const P=f?0:r,L=P*4;let U=_.clippingState||null;g.value=U,U=v(T,y,L,b);for(let I=0;I!==L;++I)U[I]=i[I];_.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=P}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,y,b,T){const R=m!==null?m.length:0;let S=null;if(R!==0){if(S=g.value,T!==!0||S===null){const _=b+R*4,P=y.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<_)&&(S=new Float32Array(_));for(let L=0,U=b;L!==R;++L,U+=4)d.copy(m[L]).applyMatrix4(P,h),d.normal.toArray(S,U),S[U+3]=d.constant}g.value=S,g.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}function ST(o){let e=new WeakMap;function i(d,h){return h===rp?d.mapping=uo:h===op&&(d.mapping=fo),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===rp||h===op)if(e.has(d)){const g=e.get(d).texture;return i(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const p=new mM(g.height);return p.fromEquirectangularTexture(o,d),e.set(d,p),d.addEventListener("dispose",l),i(p.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const _s=4,K_=[.125,.215,.35,.446,.526,.582],$s=20,bT=256,xl=new Kv,Q_=new Ue;let qh=null,Yh=0,Wh=0,jh=!1;const ET=new dt;class J_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,f={}){const{size:d=256,position:h=ET}=f;qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,l,g,h),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(qh,Yh,Wh),this._renderer.xr.enabled=jh,e.scissorTest=!1,io(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===uo||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:mo,format:Gi,colorSpace:ho,depthBuffer:!1},l=$_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=MT(f)),this._blurMaterial=AT(f,e,i),this._ggxMaterial=TT(f,e,i)}return l}_compileMaterial(e){const i=new Oa(new mi,e);this._renderer.compile(i,xl)}_sceneToCubeUV(e,i,r,l,f){const g=new Ci(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,b=m.toneMapping;m.getClearColor(Q_),m.toneMapping=vs,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oa(new xo,new Hv({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,S=R.material;let _=!1;const P=e.background;P?P.isColor&&(S.color.copy(P),e.background=null,_=!0):(S.color.copy(Q_),_=!0);for(let L=0;L<6;L++){const U=L%3;U===0?(g.up.set(0,p[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[L],f.y,f.z)):U===1?(g.up.set(0,0,p[L]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[L],f.z)):(g.up.set(0,p[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[L]));const I=this._cubeSize;io(l,U*I,L>2?I:0,I,I),m.setRenderTarget(l),_&&m.render(R,g),m.render(e,g)}m.toneMapping=b,m.autoClear=y,e.background=P}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===uo||e.mapping===fo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ev()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tv());const f=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=f;const h=f.uniforms;h.envMap.value=e;const g=this._cubeSize;io(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(d,xl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let f=1;f<l;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,f=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[r];h.material=d;const g=d.uniforms,p=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-v*v),y=.05+p*.95,b=m*y,{_lodMax:T}=this,R=this._sizeLods[r],S=3*R*(r>T-_s?r-T+_s:0),_=4*(this._cubeSize-R);g.envMap.value=e.texture,g.roughness.value=b,g.mipInt.value=T-i,io(f,S,_,3*R,2*R),l.setRenderTarget(f),l.render(h,xl),g.envMap.value=f.texture,g.roughness.value=0,g.mipInt.value=T-r,io(e,S,_,3*R,2*R),l.setRenderTarget(e),l.render(h,xl)}_blur(e,i,r,l,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",f),this._halfBlur(d,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,d,h){const g=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&dn("blur direction must be either latitudinal or longitudinal!");const v=3,m=this._lodMeshes[l];m.material=p;const y=p.uniforms,b=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*b):2*Math.PI/(2*$s-1),R=f/T,S=isFinite(f)?1+Math.floor(v*R):$s;S>$s&&he(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${$s}`);const _=[];let P=0;for(let N=0;N<$s;++N){const W=N/R,A=Math.exp(-W*W/2);_.push(A),N===0?P+=A:N<S&&(P+=2*A)}for(let N=0;N<_.length;N++)_[N]=_[N]/P;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=_,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:L}=this;y.dTheta.value=T,y.mipInt.value=L-r;const U=this._sizeLods[l],I=3*U*(l>L-_s?l-L+_s:0),O=4*(this._cubeSize-U);io(i,I,O,3*U,2*U),g.setRenderTarget(i),g.render(m,xl)}}function MT(o){const e=[],i=[],r=[];let l=o;const f=o-_s+1+K_.length;for(let d=0;d<f;d++){const h=Math.pow(2,l);e.push(h);let g=1/h;d>o-_s?g=K_[d-o+_s-1]:d===0&&(g=0),i.push(g);const p=1/(h-2),v=-p,m=1+p,y=[v,v,m,v,m,m,v,v,m,m,v,m],b=6,T=6,R=3,S=2,_=1,P=new Float32Array(R*T*b),L=new Float32Array(S*T*b),U=new Float32Array(_*T*b);for(let O=0;O<b;O++){const N=O%3*2/3-1,W=O>2?0:-1,A=[N,W,0,N+2/3,W,0,N+2/3,W+1,0,N,W,0,N+2/3,W+1,0,N,W+1,0];P.set(A,R*T*O),L.set(y,S*T*O);const C=[O,O,O,O,O,O];U.set(C,_*T*O)}const I=new mi;I.setAttribute("position",new na(P,R)),I.setAttribute("uv",new na(L,S)),I.setAttribute("faceIndex",new na(U,_)),r.push(new Oa(I,null)),l>_s&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function $_(o,e,i){const r=new ir(o,e,i);return r.texture.mapping=Bu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function io(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function TT(o,e,i){return new Pa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Na,depthTest:!1,depthWrite:!1})}function AT(o,e,i){const r=new Float32Array($s),l=new dt(0,1,0);return new Pa({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Na,depthTest:!1,depthWrite:!1})}function tv(){return new Pa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Na,depthTest:!1,depthWrite:!1})}function ev(){return new Pa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Na,depthTest:!1,depthWrite:!1})}function Hu(){return`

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
	`}function RT(o){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const g=h.mapping,p=g===rp||g===op,v=g===uo||g===fo;if(p||v){let m=e.get(h);const y=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return i===null&&(i=new J_(o)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const b=h.image;return p&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new J_(o)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function l(h){let g=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&g++;return g===p}function f(h){const g=h.target;g.removeEventListener("dispose",f);const p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function CT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=o.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Tl("WebGLRenderer: "+r+" extension not supported."),l}}}function wT(o,e,i,r){const l={},f=new WeakMap;function d(m){const y=m.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);y.removeEventListener("dispose",d),delete l[y.id];const b=f.get(y);b&&(e.remove(b),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function h(m,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,i.memory.geometries++),y}function g(m){const y=m.attributes;for(const b in y)e.update(y[b],o.ARRAY_BUFFER)}function p(m){const y=[],b=m.index,T=m.attributes.position;let R=0;if(b!==null){const P=b.array;R=b.version;for(let L=0,U=P.length;L<U;L+=3){const I=P[L+0],O=P[L+1],N=P[L+2];y.push(I,O,O,N,N,I)}}else if(T!==void 0){const P=T.array;R=T.version;for(let L=0,U=P.length/3-1;L<U;L+=3){const I=L+0,O=L+1,N=L+2;y.push(I,O,O,N,N,I)}}else return;const S=new(zv(y)?Vv:Gv)(y,1);S.version=R;const _=f.get(m);_&&e.remove(_),f.set(m,S)}function v(m){const y=f.get(m);if(y){const b=m.index;b!==null&&y.version<b.version&&p(m)}else p(m);return f.get(m)}return{get:h,update:g,getWireframeAttribute:v}}function DT(o,e,i){let r;function l(y){r=y}let f,d;function h(y){f=y.type,d=y.bytesPerElement}function g(y,b){o.drawElements(r,b,f,y*d),i.update(b,r,1)}function p(y,b,T){T!==0&&(o.drawElementsInstanced(r,b,f,y*d,T),i.update(b,r,T))}function v(y,b,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,f,y,0,T);let S=0;for(let _=0;_<T;_++)S+=b[_];i.update(S,r,1)}function m(y,b,T,R){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<y.length;_++)p(y[_]/d,b[_],R[_]);else{S.multiDrawElementsInstancedWEBGL(r,b,0,f,y,0,R,0,T);let _=0;for(let P=0;P<T;P++)_+=b[P]*R[P];i.update(_,r,1)}}this.setMode=l,this.setIndex=h,this.render=g,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function UT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:dn("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function NT(o,e,i){const r=new WeakMap,l=new on;function f(d,h,g){const p=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=v!==void 0?v.length:0;let y=r.get(h);if(y===void 0||y.count!==m){let C=function(){W.dispose(),r.delete(h),h.removeEventListener("dispose",C)};var b=C;y!==void 0&&y.texture.dispose();const T=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let U=0;T===!0&&(U=1),R===!0&&(U=2),S===!0&&(U=3);let I=h.attributes.position.count*U,O=1;I>e.maxTextureSize&&(O=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const N=new Float32Array(I*O*4*m),W=new Iv(N,I,O,m);W.type=Ua,W.needsUpdate=!0;const A=U*4;for(let q=0;q<m;q++){const k=_[q],ht=P[q],yt=L[q],nt=I*O*4*q;for(let j=0;j<k.count;j++){const st=j*A;T===!0&&(l.fromBufferAttribute(k,j),N[nt+st+0]=l.x,N[nt+st+1]=l.y,N[nt+st+2]=l.z,N[nt+st+3]=0),R===!0&&(l.fromBufferAttribute(ht,j),N[nt+st+4]=l.x,N[nt+st+5]=l.y,N[nt+st+6]=l.z,N[nt+st+7]=0),S===!0&&(l.fromBufferAttribute(yt,j),N[nt+st+8]=l.x,N[nt+st+9]=l.y,N[nt+st+10]=l.z,N[nt+st+11]=yt.itemSize===4?l.w:1)}}y={count:m,texture:W,size:new me(I,O)},r.set(h,y),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let S=0;S<p.length;S++)T+=p[S];const R=h.morphTargetsRelative?1:1-T;g.getUniforms().setValue(o,"morphTargetBaseInfluence",R),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function LT(o,e,i,r){let l=new WeakMap;function f(g){const p=r.render.frame,v=g.geometry,m=e.get(g,v);if(l.get(m)!==p&&(e.update(m),l.set(m,p)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),l.get(g)!==p&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,p))),g.isSkinnedMesh){const y=g.skeleton;l.get(y)!==p&&(y.update(),l.set(y,p))}return m}function d(){l=new WeakMap}function h(g){const p=g.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:d}}const Jv=new jn,nv=new Wv(1,1),$v=new Iv,ty=new JE,ey=new qv,iv=[],av=[],sv=new Float32Array(16),rv=new Float32Array(9),ov=new Float32Array(4);function _o(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=iv[l];if(f===void 0&&(f=new Float32Array(l),iv[l]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function bn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function En(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Gu(o,e){let i=av[e];i===void 0&&(i=new Int32Array(e),av[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function OT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2fv(this.addr,e),En(i,e)}}function zT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(bn(i,e))return;o.uniform3fv(this.addr,e),En(i,e)}}function IT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4fv(this.addr,e),En(i,e)}}function BT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),En(i,e)}else{if(bn(i,r))return;ov.set(r),o.uniformMatrix2fv(this.addr,!1,ov),En(i,r)}}function FT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),En(i,e)}else{if(bn(i,r))return;rv.set(r),o.uniformMatrix3fv(this.addr,!1,rv),En(i,r)}}function HT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),En(i,e)}else{if(bn(i,r))return;sv.set(r),o.uniformMatrix4fv(this.addr,!1,sv),En(i,r)}}function GT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function VT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2iv(this.addr,e),En(i,e)}}function XT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3iv(this.addr,e),En(i,e)}}function kT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4iv(this.addr,e),En(i,e)}}function qT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function YT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2uiv(this.addr,e),En(i,e)}}function WT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3uiv(this.addr,e),En(i,e)}}function jT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4uiv(this.addr,e),En(i,e)}}function ZT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(nv.compareFunction=Pv,f=nv):f=Jv,i.setTexture2D(e||f,l)}function KT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||ty,l)}function QT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||ey,l)}function JT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||$v,l)}function $T(o){switch(o){case 5126:return OT;case 35664:return PT;case 35665:return zT;case 35666:return IT;case 35674:return BT;case 35675:return FT;case 35676:return HT;case 5124:case 35670:return GT;case 35667:case 35671:return VT;case 35668:case 35672:return XT;case 35669:case 35673:return kT;case 5125:return qT;case 36294:return YT;case 36295:return WT;case 36296:return jT;case 35678:case 36198:case 36298:case 36306:case 35682:return ZT;case 35679:case 36299:case 36307:return KT;case 35680:case 36300:case 36308:case 36293:return QT;case 36289:case 36303:case 36311:case 36292:return JT}}function tA(o,e){o.uniform1fv(this.addr,e)}function eA(o,e){const i=_o(e,this.size,2);o.uniform2fv(this.addr,i)}function nA(o,e){const i=_o(e,this.size,3);o.uniform3fv(this.addr,i)}function iA(o,e){const i=_o(e,this.size,4);o.uniform4fv(this.addr,i)}function aA(o,e){const i=_o(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function sA(o,e){const i=_o(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function rA(o,e){const i=_o(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function oA(o,e){o.uniform1iv(this.addr,e)}function lA(o,e){o.uniform2iv(this.addr,e)}function cA(o,e){o.uniform3iv(this.addr,e)}function uA(o,e){o.uniform4iv(this.addr,e)}function fA(o,e){o.uniform1uiv(this.addr,e)}function dA(o,e){o.uniform2uiv(this.addr,e)}function hA(o,e){o.uniform3uiv(this.addr,e)}function pA(o,e){o.uniform4uiv(this.addr,e)}function mA(o,e,i){const r=this.cache,l=e.length,f=Gu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||Jv,f[d])}function gA(o,e,i){const r=this.cache,l=e.length,f=Gu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||ty,f[d])}function xA(o,e,i){const r=this.cache,l=e.length,f=Gu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||ey,f[d])}function _A(o,e,i){const r=this.cache,l=e.length,f=Gu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||$v,f[d])}function vA(o){switch(o){case 5126:return tA;case 35664:return eA;case 35665:return nA;case 35666:return iA;case 35674:return aA;case 35675:return sA;case 35676:return rA;case 5124:case 35670:return oA;case 35667:case 35671:return lA;case 35668:case 35672:return cA;case 35669:case 35673:return uA;case 5125:return fA;case 36294:return dA;case 36295:return hA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return _A}}class yA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=$T(i.type)}}class SA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=vA(i.type)}}class bA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],r)}}}const Zh=/(\w+)(\])?(\[|\.)?/g;function lv(o,e){o.seq.push(e),o.map[e.id]=e}function EA(o,e,i){const r=o.name,l=r.length;for(Zh.lastIndex=0;;){const f=Zh.exec(r),d=Zh.lastIndex;let h=f[1];const g=f[2]==="]",p=f[3];if(g&&(h=h|0),p===void 0||p==="["&&d+2===l){lv(i,p===void 0?new yA(h,o,e):new SA(h,o,e));break}else{let m=i.map[h];m===void 0&&(m=new bA(h),lv(i,m)),i=m}}}class wu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),d=e.getUniformLocation(i,f.name);EA(f,d,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],g=r[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function cv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const MA=37297;let TA=0;function AA(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const uv=new _e;function RA(o){ze._getMatrix(uv,ze.workingColorSpace,o);const e=`mat3( ${uv.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(o)){case Uu:return[e,"LinearTransferOETF"];case We:return[e,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function fv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+AA(o.getShaderSource(e),h)}else return f}function CA(o,e){const i=RA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function wA(o,e){let i;switch(e){case TE:i="Linear";break;case AE:i="Reinhard";break;case RE:i="Cineon";break;case CE:i="ACESFilmic";break;case DE:i="AgX";break;case UE:i="Neutral";break;case wE:i="Custom";break;default:he("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const bu=new dt;function DA(){ze.getLuminanceCoefficients(bu);const o=bu.x.toFixed(4),e=bu.y.toFixed(4),i=bu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function NA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function LA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function yl(o){return o!==""}function dv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const OA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(o){return o.replace(OA,zA)}const PA=new Map;function zA(o,e){let i=Se[e];if(i===void 0){const r=PA.get(e);if(r!==void 0)i=Se[r],he('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Fp(i)}const IA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pv(o){return o.replace(IA,BA)}function BA(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function mv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function FA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Mv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===aE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ca&&(e="SHADOWMAP_TYPE_VSM"),e}function HA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case uo:case fo:e="ENVMAP_TYPE_CUBE";break;case Bu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===fo&&(e="ENVMAP_MODE_REFRACTION"),e}function VA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Tv:e="ENVMAP_BLENDING_MULTIPLY";break;case EE:e="ENVMAP_BLENDING_MIX";break;case ME:e="ENVMAP_BLENDING_ADD";break}return e}function XA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function kA(o,e,i,r){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const g=FA(i),p=HA(i),v=GA(i),m=VA(i),y=XA(i),b=UA(i),T=NA(f),R=l.createProgram();let S,_,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(yl).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(yl).join(`
`),_.length>0&&(_+=`
`)):(S=[mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),_=[mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==vs?"#define TONE_MAPPING":"",i.toneMapping!==vs?Se.tonemapping_pars_fragment:"",i.toneMapping!==vs?wA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,CA("linearToOutputTexel",i.outputColorSpace),DA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yl).join(`
`)),d=Fp(d),d=dv(d,i),d=hv(d,i),h=Fp(h),h=dv(h,i),h=hv(h,i),d=pv(d),h=pv(h),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",i.glslVersion===E_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===E_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const L=P+S+d,U=P+_+h,I=cv(l,l.VERTEX_SHADER,L),O=cv(l,l.FRAGMENT_SHADER,U);l.attachShader(R,I),l.attachShader(R,O),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function N(q){if(o.debug.checkShaderErrors){const k=l.getProgramInfoLog(R)||"",ht=l.getShaderInfoLog(I)||"",yt=l.getShaderInfoLog(O)||"",nt=k.trim(),j=ht.trim(),st=yt.trim();let it=!0,_t=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(it=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,I,O);else{const vt=fv(l,I,"vertex"),Ot=fv(l,O,"fragment");dn("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+nt+`
`+vt+`
`+Ot)}else nt!==""?he("WebGLProgram: Program Info Log:",nt):(j===""||st==="")&&(_t=!1);_t&&(q.diagnostics={runnable:it,programLog:nt,vertexShader:{log:j,prefix:S},fragmentShader:{log:st,prefix:_}})}l.deleteShader(I),l.deleteShader(O),W=new wu(l,R),A=LA(l,R)}let W;this.getUniforms=function(){return W===void 0&&N(this),W};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,MA)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=I,this.fragmentShader=O,this}let qA=0;class YA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new WA(e),i.set(e,r)),r}}class WA{constructor(e){this.id=qA++,this.code=e,this.usedTimes=0}}function jA(o,e,i,r,l,f,d){const h=new Bv,g=new YA,p=new Set,v=[],m=l.logarithmicDepthBuffer,y=l.vertexTextures;let b=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(A){return p.add(A),A===0?"uv":`uv${A}`}function S(A,C,q,k,ht){const yt=k.fog,nt=ht.geometry,j=A.isMeshStandardMaterial?k.environment:null,st=(A.isMeshStandardMaterial?i:e).get(A.envMap||j),it=st&&st.mapping===Bu?st.image.height:null,_t=T[A.type];A.precision!==null&&(b=l.getMaxPrecision(A.precision),b!==A.precision&&he("WebGLProgram.getParameters:",A.precision,"not supported, using",b,"instead."));const vt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ot=vt!==void 0?vt.length:0;let re=0;nt.morphAttributes.position!==void 0&&(re=1),nt.morphAttributes.normal!==void 0&&(re=2),nt.morphAttributes.color!==void 0&&(re=3);let be,G,xt,et;if(_t){const de=ta[_t];be=de.vertexShader,G=de.fragmentShader}else be=A.vertexShader,G=A.fragmentShader,g.update(A),xt=g.getVertexShaderID(A),et=g.getFragmentShaderID(A);const ut=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),Bt=ht.isInstancedMesh===!0,Pt=ht.isBatchedMesh===!0,Ut=!!A.map,jt=!!A.matcap,ce=!!st,Ie=!!A.aoMap,X=!!A.lightMap,ae=!!A.bumpMap,te=!!A.normalMap,ne=!!A.displacementMap,kt=!!A.emissiveMap,Be=!!A.metalnessMap,Kt=!!A.roughnessMap,oe=A.anisotropy>0,z=A.clearcoat>0,M=A.dispersion>0,lt=A.iridescence>0,St=A.sheen>0,Tt=A.transmission>0,gt=oe&&!!A.anisotropyMap,Zt=z&&!!A.clearcoatMap,D=z&&!!A.clearcoatNormalMap,$=z&&!!A.clearcoatRoughnessMap,Z=lt&&!!A.iridescenceMap,V=lt&&!!A.iridescenceThicknessMap,rt=St&&!!A.sheenColorMap,Lt=St&&!!A.sheenRoughnessMap,zt=!!A.specularMap,wt=!!A.specularColorMap,Ht=!!A.specularIntensityMap,F=Tt&&!!A.transmissionMap,Dt=Tt&&!!A.thicknessMap,At=!!A.gradientMap,Nt=!!A.alphaMap,Ct=A.alphaTest>0,Mt=!!A.alphaHash,Yt=!!A.extensions;let Qt=vs;A.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Qt=o.toneMapping);const ve={shaderID:_t,shaderType:A.type,shaderName:A.name,vertexShader:be,fragmentShader:G,defines:A.defines,customVertexShaderID:xt,customFragmentShaderID:et,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:b,batching:Pt,batchingColor:Pt&&ht._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&ht.instanceColor!==null,instancingMorph:Bt&&ht.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ho,alphaToCoverage:!!A.alphaToCoverage,map:Ut,matcap:jt,envMap:ce,envMapMode:ce&&st.mapping,envMapCubeUVHeight:it,aoMap:Ie,lightMap:X,bumpMap:ae,normalMap:te,displacementMap:y&&ne,emissiveMap:kt,normalMapObjectSpace:te&&A.normalMapType===PE,normalMapTangentSpace:te&&A.normalMapType===Ov,metalnessMap:Be,roughnessMap:Kt,anisotropy:oe,anisotropyMap:gt,clearcoat:z,clearcoatMap:Zt,clearcoatNormalMap:D,clearcoatRoughnessMap:$,dispersion:M,iridescence:lt,iridescenceMap:Z,iridescenceThicknessMap:V,sheen:St,sheenColorMap:rt,sheenRoughnessMap:Lt,specularMap:zt,specularColorMap:wt,specularIntensityMap:Ht,transmission:Tt,transmissionMap:F,thicknessMap:Dt,gradientMap:At,opaque:A.transparent===!1&&A.blending===oo&&A.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Ct,alphaHash:Mt,combine:A.combine,mapUv:Ut&&R(A.map.channel),aoMapUv:Ie&&R(A.aoMap.channel),lightMapUv:X&&R(A.lightMap.channel),bumpMapUv:ae&&R(A.bumpMap.channel),normalMapUv:te&&R(A.normalMap.channel),displacementMapUv:ne&&R(A.displacementMap.channel),emissiveMapUv:kt&&R(A.emissiveMap.channel),metalnessMapUv:Be&&R(A.metalnessMap.channel),roughnessMapUv:Kt&&R(A.roughnessMap.channel),anisotropyMapUv:gt&&R(A.anisotropyMap.channel),clearcoatMapUv:Zt&&R(A.clearcoatMap.channel),clearcoatNormalMapUv:D&&R(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&R(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&R(A.iridescenceMap.channel),iridescenceThicknessMapUv:V&&R(A.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&R(A.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&R(A.sheenRoughnessMap.channel),specularMapUv:zt&&R(A.specularMap.channel),specularColorMapUv:wt&&R(A.specularColorMap.channel),specularIntensityMapUv:Ht&&R(A.specularIntensityMap.channel),transmissionMapUv:F&&R(A.transmissionMap.channel),thicknessMapUv:Dt&&R(A.thicknessMap.channel),alphaMapUv:Nt&&R(A.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(te||oe),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:ht.isPoints===!0&&!!nt.attributes.uv&&(Ut||Nt),fog:!!yt,useFog:A.fog===!0,fogExp2:!!yt&&yt.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Rt,skinning:ht.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:re,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&q.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Ut&&A.map.isVideoTexture===!0&&ze.getTransfer(A.map.colorSpace)===We,decodeVideoTextureEmissive:kt&&A.emissiveMap.isVideoTexture===!0&&ze.getTransfer(A.emissiveMap.colorSpace)===We,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===wa,flipSided:A.side===ii,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Yt&&A.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&A.extensions.multiDraw===!0||Pt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ve.vertexUv1s=p.has(1),ve.vertexUv2s=p.has(2),ve.vertexUv3s=p.has(3),p.clear(),ve}function _(A){const C=[];if(A.shaderID?C.push(A.shaderID):(C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID)),A.defines!==void 0)for(const q in A.defines)C.push(q),C.push(A.defines[q]);return A.isRawShaderMaterial===!1&&(P(C,A),L(C,A),C.push(o.outputColorSpace)),C.push(A.customProgramCacheKey),C.join()}function P(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapCubeUVHeight),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.morphAttributeCount),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbes),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function L(A,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),A.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),A.push(h.mask)}function U(A){const C=T[A.type];let q;if(C){const k=ta[C];q=fM.clone(k.uniforms)}else q=A.uniforms;return q}function I(A,C){let q;for(let k=0,ht=v.length;k<ht;k++){const yt=v[k];if(yt.cacheKey===C){q=yt,++q.usedTimes;break}}return q===void 0&&(q=new kA(o,C,A,f),v.push(q)),q}function O(A){if(--A.usedTimes===0){const C=v.indexOf(A);v[C]=v[v.length-1],v.pop(),A.destroy()}}function N(A){g.remove(A)}function W(){g.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:U,acquireProgram:I,releaseProgram:O,releaseShaderCache:N,programs:v,dispose:W}}function ZA(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function l(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function KA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function gv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xv(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function d(m,y,b,T,R,S){let _=o[e];return _===void 0?(_={id:m.id,object:m,geometry:y,material:b,groupOrder:T,renderOrder:m.renderOrder,z:R,group:S},o[e]=_):(_.id=m.id,_.object=m,_.geometry=y,_.material=b,_.groupOrder=T,_.renderOrder=m.renderOrder,_.z=R,_.group=S),e++,_}function h(m,y,b,T,R,S){const _=d(m,y,b,T,R,S);b.transmission>0?r.push(_):b.transparent===!0?l.push(_):i.push(_)}function g(m,y,b,T,R,S){const _=d(m,y,b,T,R,S);b.transmission>0?r.unshift(_):b.transparent===!0?l.unshift(_):i.unshift(_)}function p(m,y){i.length>1&&i.sort(m||KA),r.length>1&&r.sort(y||gv),l.length>1&&l.sort(y||gv)}function v(){for(let m=e,y=o.length;m<y;m++){const b=o[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:h,unshift:g,finish:v,sort:p}}function QA(){let o=new WeakMap;function e(r,l){const f=o.get(r);let d;return f===void 0?(d=new xv,o.set(r,[d])):l>=f.length?(d=new xv,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function JA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new dt,color:new Ue};break;case"SpotLight":i={position:new dt,direction:new dt,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new dt,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":i={direction:new dt,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":i={color:new Ue,position:new dt,halfWidth:new dt,halfHeight:new dt};break}return o[e.id]=i,i}}}function $A(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let t2=0;function e2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function n2(o){const e=new JA,i=$A(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new dt);const l=new dt,f=new ln,d=new ln;function h(p){let v=0,m=0,y=0;for(let A=0;A<9;A++)r.probe[A].set(0,0,0);let b=0,T=0,R=0,S=0,_=0,P=0,L=0,U=0,I=0,O=0,N=0;p.sort(e2);for(let A=0,C=p.length;A<C;A++){const q=p[A],k=q.color,ht=q.intensity,yt=q.distance,nt=q.shadow&&q.shadow.map?q.shadow.map.texture:null;if(q.isAmbientLight)v+=k.r*ht,m+=k.g*ht,y+=k.b*ht;else if(q.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(q.sh.coefficients[j],ht);N++}else if(q.isDirectionalLight){const j=e.get(q);if(j.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){const st=q.shadow,it=i.get(q);it.shadowIntensity=st.intensity,it.shadowBias=st.bias,it.shadowNormalBias=st.normalBias,it.shadowRadius=st.radius,it.shadowMapSize=st.mapSize,r.directionalShadow[b]=it,r.directionalShadowMap[b]=nt,r.directionalShadowMatrix[b]=q.shadow.matrix,P++}r.directional[b]=j,b++}else if(q.isSpotLight){const j=e.get(q);j.position.setFromMatrixPosition(q.matrixWorld),j.color.copy(k).multiplyScalar(ht),j.distance=yt,j.coneCos=Math.cos(q.angle),j.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),j.decay=q.decay,r.spot[R]=j;const st=q.shadow;if(q.map&&(r.spotLightMap[I]=q.map,I++,st.updateMatrices(q),q.castShadow&&O++),r.spotLightMatrix[R]=st.matrix,q.castShadow){const it=i.get(q);it.shadowIntensity=st.intensity,it.shadowBias=st.bias,it.shadowNormalBias=st.normalBias,it.shadowRadius=st.radius,it.shadowMapSize=st.mapSize,r.spotShadow[R]=it,r.spotShadowMap[R]=nt,U++}R++}else if(q.isRectAreaLight){const j=e.get(q);j.color.copy(k).multiplyScalar(ht),j.halfWidth.set(q.width*.5,0,0),j.halfHeight.set(0,q.height*.5,0),r.rectArea[S]=j,S++}else if(q.isPointLight){const j=e.get(q);if(j.color.copy(q.color).multiplyScalar(q.intensity),j.distance=q.distance,j.decay=q.decay,q.castShadow){const st=q.shadow,it=i.get(q);it.shadowIntensity=st.intensity,it.shadowBias=st.bias,it.shadowNormalBias=st.normalBias,it.shadowRadius=st.radius,it.shadowMapSize=st.mapSize,it.shadowCameraNear=st.camera.near,it.shadowCameraFar=st.camera.far,r.pointShadow[T]=it,r.pointShadowMap[T]=nt,r.pointShadowMatrix[T]=q.shadow.matrix,L++}r.point[T]=j,T++}else if(q.isHemisphereLight){const j=e.get(q);j.skyColor.copy(q.color).multiplyScalar(ht),j.groundColor.copy(q.groundColor).multiplyScalar(ht),r.hemi[_]=j,_++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xt.LTC_FLOAT_1,r.rectAreaLTC2=Xt.LTC_FLOAT_2):(r.rectAreaLTC1=Xt.LTC_HALF_1,r.rectAreaLTC2=Xt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=y;const W=r.hash;(W.directionalLength!==b||W.pointLength!==T||W.spotLength!==R||W.rectAreaLength!==S||W.hemiLength!==_||W.numDirectionalShadows!==P||W.numPointShadows!==L||W.numSpotShadows!==U||W.numSpotMaps!==I||W.numLightProbes!==N)&&(r.directional.length=b,r.spot.length=R,r.rectArea.length=S,r.point.length=T,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=U+I-O,r.spotLightMap.length=I,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=N,W.directionalLength=b,W.pointLength=T,W.spotLength=R,W.rectAreaLength=S,W.hemiLength=_,W.numDirectionalShadows=P,W.numPointShadows=L,W.numSpotShadows=U,W.numSpotMaps=I,W.numLightProbes=N,r.version=t2++)}function g(p,v){let m=0,y=0,b=0,T=0,R=0;const S=v.matrixWorldInverse;for(let _=0,P=p.length;_<P;_++){const L=p[_];if(L.isDirectionalLight){const U=r.directional[m];U.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),m++}else if(L.isSpotLight){const U=r.spot[b];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),b++}else if(L.isRectAreaLight){const U=r.rectArea[T];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),d.identity(),f.copy(L.matrixWorld),f.premultiply(S),d.extractRotation(f),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),U.halfWidth.applyMatrix4(d),U.halfHeight.applyMatrix4(d),T++}else if(L.isPointLight){const U=r.point[y];U.position.setFromMatrixPosition(L.matrixWorld),U.position.applyMatrix4(S),y++}else if(L.isHemisphereLight){const U=r.hemi[R];U.direction.setFromMatrixPosition(L.matrixWorld),U.direction.transformDirection(S),R++}}}return{setup:h,setupView:g,state:r}}function _v(o){const e=new n2(o),i=[],r=[];function l(v){p.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function d(v){r.push(v)}function h(){e.setup(i)}function g(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function i2(o){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new _v(o),e.set(l,[h])):f>=d.length?(h=new _v(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const a2=`void main() {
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
}`;function r2(o,e,i){let r=new $p;const l=new me,f=new me,d=new on,h=new TM({depthPacking:OE}),g=new AM,p={},v=i.maxTextureSize,m={[ys]:ii,[ii]:ys,[wa]:wa},y=new Pa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:a2,fragmentShader:s2}),b=y.clone();b.defines.HORIZONTAL_PASS=1;const T=new mi;T.setAttribute("position",new na(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Oa(T,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mv;let _=this.type;this.render=function(O,N,W){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;const A=o.getRenderTarget(),C=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),k=o.state;k.setBlending(Na),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const ht=_!==Ca&&this.type===Ca,yt=_===Ca&&this.type!==Ca;for(let nt=0,j=O.length;nt<j;nt++){const st=O[nt],it=st.shadow;if(it===void 0){he("WebGLShadowMap:",st,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;l.copy(it.mapSize);const _t=it.getFrameExtents();if(l.multiply(_t),f.copy(it.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/_t.x),l.x=f.x*_t.x,it.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/_t.y),l.y=f.y*_t.y,it.mapSize.y=f.y)),it.map===null||ht===!0||yt===!0){const Ot=this.type!==Ca?{minFilter:pi,magFilter:pi}:{};it.map!==null&&it.map.dispose(),it.map=new ir(l.x,l.y,Ot),it.map.texture.name=st.name+".shadowMap",it.camera.updateProjectionMatrix()}o.setRenderTarget(it.map),o.clear();const vt=it.getViewportCount();for(let Ot=0;Ot<vt;Ot++){const re=it.getViewport(Ot);d.set(f.x*re.x,f.y*re.y,f.x*re.z,f.y*re.w),k.viewport(d),it.updateMatrices(st,Ot),r=it.getFrustum(),U(N,W,it.camera,st,this.type)}it.isPointLightShadow!==!0&&this.type===Ca&&P(it,W),it.needsUpdate=!1}_=this.type,S.needsUpdate=!1,o.setRenderTarget(A,C,q)};function P(O,N){const W=e.update(R);y.defines.VSM_SAMPLES!==O.blurSamples&&(y.defines.VSM_SAMPLES=O.blurSamples,b.defines.VSM_SAMPLES=O.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new ir(l.x,l.y)),y.uniforms.shadow_pass.value=O.map.texture,y.uniforms.resolution.value=O.mapSize,y.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(N,null,W,y,R,null),b.uniforms.shadow_pass.value=O.mapPass.texture,b.uniforms.resolution.value=O.mapSize,b.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(N,null,W,b,R,null)}function L(O,N,W,A){let C=null;const q=W.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(q!==void 0)C=q;else if(C=W.isPointLight===!0?g:h,o.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const k=C.uuid,ht=N.uuid;let yt=p[k];yt===void 0&&(yt={},p[k]=yt);let nt=yt[ht];nt===void 0&&(nt=C.clone(),yt[ht]=nt,N.addEventListener("dispose",I)),C=nt}if(C.visible=N.visible,C.wireframe=N.wireframe,A===Ca?C.side=N.shadowSide!==null?N.shadowSide:N.side:C.side=N.shadowSide!==null?N.shadowSide:m[N.side],C.alphaMap=N.alphaMap,C.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,C.map=N.map,C.clipShadows=N.clipShadows,C.clippingPlanes=N.clippingPlanes,C.clipIntersection=N.clipIntersection,C.displacementMap=N.displacementMap,C.displacementScale=N.displacementScale,C.displacementBias=N.displacementBias,C.wireframeLinewidth=N.wireframeLinewidth,C.linewidth=N.linewidth,W.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=o.properties.get(C);k.light=W}return C}function U(O,N,W,A,C){if(O.visible===!1)return;if(O.layers.test(N.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&C===Ca)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,O.matrixWorld);const ht=e.update(O),yt=O.material;if(Array.isArray(yt)){const nt=ht.groups;for(let j=0,st=nt.length;j<st;j++){const it=nt[j],_t=yt[it.materialIndex];if(_t&&_t.visible){const vt=L(O,_t,A,C);O.onBeforeShadow(o,O,N,W,ht,vt,it),o.renderBufferDirect(W,null,ht,vt,O,it),O.onAfterShadow(o,O,N,W,ht,vt,it)}}}else if(yt.visible){const nt=L(O,yt,A,C);O.onBeforeShadow(o,O,N,W,ht,nt,null),o.renderBufferDirect(W,null,ht,nt,O,null),O.onAfterShadow(o,O,N,W,ht,nt,null)}}const k=O.children;for(let ht=0,yt=k.length;ht<yt;ht++)U(k[ht],N,W,A,C)}function I(O){O.target.removeEventListener("dispose",I);for(const W in p){const A=p[W],C=O.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}const o2={[$h]:tp,[ep]:ap,[np]:sp,[co]:ip,[tp]:$h,[ap]:ep,[sp]:np,[ip]:co};function l2(o,e){function i(){let F=!1;const Dt=new on;let At=null;const Nt=new on(0,0,0,0);return{setMask:function(Ct){At!==Ct&&!F&&(o.colorMask(Ct,Ct,Ct,Ct),At=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,Mt,Yt,Qt,ve){ve===!0&&(Ct*=Qt,Mt*=Qt,Yt*=Qt),Dt.set(Ct,Mt,Yt,Qt),Nt.equals(Dt)===!1&&(o.clearColor(Ct,Mt,Yt,Qt),Nt.copy(Dt))},reset:function(){F=!1,At=null,Nt.set(-1,0,0,0)}}}function r(){let F=!1,Dt=!1,At=null,Nt=null,Ct=null;return{setReversed:function(Mt){if(Dt!==Mt){const Yt=e.get("EXT_clip_control");Mt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),Dt=Mt;const Qt=Ct;Ct=null,this.setClear(Qt)}},getReversed:function(){return Dt},setTest:function(Mt){Mt?ut(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Mt){At!==Mt&&!F&&(o.depthMask(Mt),At=Mt)},setFunc:function(Mt){if(Dt&&(Mt=o2[Mt]),Nt!==Mt){switch(Mt){case $h:o.depthFunc(o.NEVER);break;case tp:o.depthFunc(o.ALWAYS);break;case ep:o.depthFunc(o.LESS);break;case co:o.depthFunc(o.LEQUAL);break;case np:o.depthFunc(o.EQUAL);break;case ip:o.depthFunc(o.GEQUAL);break;case ap:o.depthFunc(o.GREATER);break;case sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Nt=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){Ct!==Mt&&(Dt&&(Mt=1-Mt),o.clearDepth(Mt),Ct=Mt)},reset:function(){F=!1,At=null,Nt=null,Ct=null,Dt=!1}}}function l(){let F=!1,Dt=null,At=null,Nt=null,Ct=null,Mt=null,Yt=null,Qt=null,ve=null;return{setTest:function(de){F||(de?ut(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(de){Dt!==de&&!F&&(o.stencilMask(de),Dt=de)},setFunc:function(de,tn,hn){(At!==de||Nt!==tn||Ct!==hn)&&(o.stencilFunc(de,tn,hn),At=de,Nt=tn,Ct=hn)},setOp:function(de,tn,hn){(Mt!==de||Yt!==tn||Qt!==hn)&&(o.stencilOp(de,tn,hn),Mt=de,Yt=tn,Qt=hn)},setLocked:function(de){F=de},setClear:function(de){ve!==de&&(o.clearStencil(de),ve=de)},reset:function(){F=!1,Dt=null,At=null,Nt=null,Ct=null,Mt=null,Yt=null,Qt=null,ve=null}}}const f=new i,d=new r,h=new l,g=new WeakMap,p=new WeakMap;let v={},m={},y=new WeakMap,b=[],T=null,R=!1,S=null,_=null,P=null,L=null,U=null,I=null,O=null,N=new Ue(0,0,0),W=0,A=!1,C=null,q=null,k=null,ht=null,yt=null;const nt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,st=0;const it=o.getParameter(o.VERSION);it.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(it)[1]),j=st>=1):it.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),j=st>=2);let _t=null,vt={};const Ot=o.getParameter(o.SCISSOR_BOX),re=o.getParameter(o.VIEWPORT),be=new on().fromArray(Ot),G=new on().fromArray(re);function xt(F,Dt,At,Nt){const Ct=new Uint8Array(4),Mt=o.createTexture();o.bindTexture(F,Mt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Yt=0;Yt<At;Yt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(Dt,0,o.RGBA,1,1,Nt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Dt+Yt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Mt}const et={};et[o.TEXTURE_2D]=xt(o.TEXTURE_2D,o.TEXTURE_2D,1),et[o.TEXTURE_CUBE_MAP]=xt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[o.TEXTURE_2D_ARRAY]=xt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),et[o.TEXTURE_3D]=xt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ut(o.DEPTH_TEST),d.setFunc(co),ae(!1),te(x_),ut(o.CULL_FACE),Ie(Na);function ut(F){v[F]!==!0&&(o.enable(F),v[F]=!0)}function Rt(F){v[F]!==!1&&(o.disable(F),v[F]=!1)}function Bt(F,Dt){return m[F]!==Dt?(o.bindFramebuffer(F,Dt),m[F]=Dt,F===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Dt),F===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Dt),!0):!1}function Pt(F,Dt){let At=b,Nt=!1;if(F){At=y.get(Dt),At===void 0&&(At=[],y.set(Dt,At));const Ct=F.textures;if(At.length!==Ct.length||At[0]!==o.COLOR_ATTACHMENT0){for(let Mt=0,Yt=Ct.length;Mt<Yt;Mt++)At[Mt]=o.COLOR_ATTACHMENT0+Mt;At.length=Ct.length,Nt=!0}}else At[0]!==o.BACK&&(At[0]=o.BACK,Nt=!0);Nt&&o.drawBuffers(At)}function Ut(F){return T!==F?(o.useProgram(F),T=F,!0):!1}const jt={[Js]:o.FUNC_ADD,[rE]:o.FUNC_SUBTRACT,[oE]:o.FUNC_REVERSE_SUBTRACT};jt[lE]=o.MIN,jt[cE]=o.MAX;const ce={[uE]:o.ZERO,[fE]:o.ONE,[dE]:o.SRC_COLOR,[Qh]:o.SRC_ALPHA,[_E]:o.SRC_ALPHA_SATURATE,[gE]:o.DST_COLOR,[pE]:o.DST_ALPHA,[hE]:o.ONE_MINUS_SRC_COLOR,[Jh]:o.ONE_MINUS_SRC_ALPHA,[xE]:o.ONE_MINUS_DST_COLOR,[mE]:o.ONE_MINUS_DST_ALPHA,[vE]:o.CONSTANT_COLOR,[yE]:o.ONE_MINUS_CONSTANT_COLOR,[SE]:o.CONSTANT_ALPHA,[bE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ie(F,Dt,At,Nt,Ct,Mt,Yt,Qt,ve,de){if(F===Na){R===!0&&(Rt(o.BLEND),R=!1);return}if(R===!1&&(ut(o.BLEND),R=!0),F!==sE){if(F!==S||de!==A){if((_!==Js||U!==Js)&&(o.blendEquation(o.FUNC_ADD),_=Js,U=Js),de)switch(F){case oo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case __:o.blendFunc(o.ONE,o.ONE);break;case v_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case y_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:dn("WebGLState: Invalid blending: ",F);break}else switch(F){case oo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case __:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case v_:dn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case y_:dn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dn("WebGLState: Invalid blending: ",F);break}P=null,L=null,I=null,O=null,N.set(0,0,0),W=0,S=F,A=de}return}Ct=Ct||Dt,Mt=Mt||At,Yt=Yt||Nt,(Dt!==_||Ct!==U)&&(o.blendEquationSeparate(jt[Dt],jt[Ct]),_=Dt,U=Ct),(At!==P||Nt!==L||Mt!==I||Yt!==O)&&(o.blendFuncSeparate(ce[At],ce[Nt],ce[Mt],ce[Yt]),P=At,L=Nt,I=Mt,O=Yt),(Qt.equals(N)===!1||ve!==W)&&(o.blendColor(Qt.r,Qt.g,Qt.b,ve),N.copy(Qt),W=ve),S=F,A=!1}function X(F,Dt){F.side===wa?Rt(o.CULL_FACE):ut(o.CULL_FACE);let At=F.side===ii;Dt&&(At=!At),ae(At),F.blending===oo&&F.transparent===!1?Ie(Na):Ie(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),f.setMask(F.colorWrite);const Nt=F.stencilWrite;h.setTest(Nt),Nt&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(F){C!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),C=F)}function te(F){F!==nE?(ut(o.CULL_FACE),F!==q&&(F===x_?o.cullFace(o.BACK):F===iE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),q=F}function ne(F){F!==k&&(j&&o.lineWidth(F),k=F)}function kt(F,Dt,At){F?(ut(o.POLYGON_OFFSET_FILL),(ht!==Dt||yt!==At)&&(o.polygonOffset(Dt,At),ht=Dt,yt=At)):Rt(o.POLYGON_OFFSET_FILL)}function Be(F){F?ut(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function Kt(F){F===void 0&&(F=o.TEXTURE0+nt-1),_t!==F&&(o.activeTexture(F),_t=F)}function oe(F,Dt,At){At===void 0&&(_t===null?At=o.TEXTURE0+nt-1:At=_t);let Nt=vt[At];Nt===void 0&&(Nt={type:void 0,texture:void 0},vt[At]=Nt),(Nt.type!==F||Nt.texture!==Dt)&&(_t!==At&&(o.activeTexture(At),_t=At),o.bindTexture(F,Dt||et[F]),Nt.type=F,Nt.texture=Dt)}function z(){const F=vt[_t];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{o.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function lt(){try{o.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function St(){try{o.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Tt(){try{o.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function gt(){try{o.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Zt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function D(){try{o.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function $(){try{o.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Z(){try{o.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function V(){try{o.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function rt(F){be.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),be.copy(F))}function Lt(F){G.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),G.copy(F))}function zt(F,Dt){let At=p.get(Dt);At===void 0&&(At=new WeakMap,p.set(Dt,At));let Nt=At.get(F);Nt===void 0&&(Nt=o.getUniformBlockIndex(Dt,F.name),At.set(F,Nt))}function wt(F,Dt){const Nt=p.get(Dt).get(F);g.get(Dt)!==Nt&&(o.uniformBlockBinding(Dt,Nt,F.__bindingPointIndex),g.set(Dt,Nt))}function Ht(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,vt={},m={},y=new WeakMap,b=[],T=null,R=!1,S=null,_=null,P=null,L=null,U=null,I=null,O=null,N=new Ue(0,0,0),W=0,A=!1,C=null,q=null,k=null,ht=null,yt=null,be.set(0,0,o.canvas.width,o.canvas.height),G.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:ut,disable:Rt,bindFramebuffer:Bt,drawBuffers:Pt,useProgram:Ut,setBlending:Ie,setMaterial:X,setFlipSided:ae,setCullFace:te,setLineWidth:ne,setPolygonOffset:kt,setScissorTest:Be,activeTexture:Kt,bindTexture:oe,unbindTexture:z,compressedTexImage2D:M,compressedTexImage3D:lt,texImage2D:Z,texImage3D:V,updateUBOMapping:zt,uniformBlockBinding:wt,texStorage2D:D,texStorage3D:$,texSubImage2D:St,texSubImage3D:Tt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Zt,scissor:rt,viewport:Lt,reset:Ht}}function c2(o,e,i,r,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new me,v=new WeakMap;let m;const y=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(z,M){return b?new OffscreenCanvas(z,M):Lu("canvas")}function R(z,M,lt){let St=1;const Tt=oe(z);if((Tt.width>lt||Tt.height>lt)&&(St=lt/Math.max(Tt.width,Tt.height)),St<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const gt=Math.floor(St*Tt.width),Zt=Math.floor(St*Tt.height);m===void 0&&(m=T(gt,Zt));const D=M?T(gt,Zt):m;return D.width=gt,D.height=Zt,D.getContext("2d").drawImage(z,0,0,gt,Zt),he("WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+gt+"x"+Zt+")."),D}else return"data"in z&&he("WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),z;return z}function S(z){return z.generateMipmaps}function _(z){o.generateMipmap(z)}function P(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(z,M,lt,St,Tt=!1){if(z!==null){if(o[z]!==void 0)return o[z];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let gt=M;if(M===o.RED&&(lt===o.FLOAT&&(gt=o.R32F),lt===o.HALF_FLOAT&&(gt=o.R16F),lt===o.UNSIGNED_BYTE&&(gt=o.R8)),M===o.RED_INTEGER&&(lt===o.UNSIGNED_BYTE&&(gt=o.R8UI),lt===o.UNSIGNED_SHORT&&(gt=o.R16UI),lt===o.UNSIGNED_INT&&(gt=o.R32UI),lt===o.BYTE&&(gt=o.R8I),lt===o.SHORT&&(gt=o.R16I),lt===o.INT&&(gt=o.R32I)),M===o.RG&&(lt===o.FLOAT&&(gt=o.RG32F),lt===o.HALF_FLOAT&&(gt=o.RG16F),lt===o.UNSIGNED_BYTE&&(gt=o.RG8)),M===o.RG_INTEGER&&(lt===o.UNSIGNED_BYTE&&(gt=o.RG8UI),lt===o.UNSIGNED_SHORT&&(gt=o.RG16UI),lt===o.UNSIGNED_INT&&(gt=o.RG32UI),lt===o.BYTE&&(gt=o.RG8I),lt===o.SHORT&&(gt=o.RG16I),lt===o.INT&&(gt=o.RG32I)),M===o.RGB_INTEGER&&(lt===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),lt===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),lt===o.UNSIGNED_INT&&(gt=o.RGB32UI),lt===o.BYTE&&(gt=o.RGB8I),lt===o.SHORT&&(gt=o.RGB16I),lt===o.INT&&(gt=o.RGB32I)),M===o.RGBA_INTEGER&&(lt===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),lt===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),lt===o.UNSIGNED_INT&&(gt=o.RGBA32UI),lt===o.BYTE&&(gt=o.RGBA8I),lt===o.SHORT&&(gt=o.RGBA16I),lt===o.INT&&(gt=o.RGBA32I)),M===o.RGB&&(lt===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),lt===o.UNSIGNED_INT_10F_11F_11F_REV&&(gt=o.R11F_G11F_B10F)),M===o.RGBA){const Zt=Tt?Uu:ze.getTransfer(St);lt===o.FLOAT&&(gt=o.RGBA32F),lt===o.HALF_FLOAT&&(gt=o.RGBA16F),lt===o.UNSIGNED_BYTE&&(gt=Zt===We?o.SRGB8_ALPHA8:o.RGBA8),lt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),lt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function U(z,M){let lt;return z?M===null||M===er||M===bl?lt=o.DEPTH24_STENCIL8:M===Ua?lt=o.DEPTH32F_STENCIL8:M===Sl&&(lt=o.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===er||M===bl?lt=o.DEPTH_COMPONENT24:M===Ua?lt=o.DEPTH_COMPONENT32F:M===Sl&&(lt=o.DEPTH_COMPONENT16),lt}function I(z,M){return S(z)===!0||z.isFramebufferTexture&&z.minFilter!==pi&&z.minFilter!==wi?Math.log2(Math.max(M.width,M.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?M.mipmaps.length:1}function O(z){const M=z.target;M.removeEventListener("dispose",O),W(M),M.isVideoTexture&&v.delete(M)}function N(z){const M=z.target;M.removeEventListener("dispose",N),C(M)}function W(z){const M=r.get(z);if(M.__webglInit===void 0)return;const lt=z.source,St=y.get(lt);if(St){const Tt=St[M.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&A(z),Object.keys(St).length===0&&y.delete(lt)}r.remove(z)}function A(z){const M=r.get(z);o.deleteTexture(M.__webglTexture);const lt=z.source,St=y.get(lt);delete St[M.__cacheKey],d.memory.textures--}function C(z){const M=r.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),r.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(M.__webglFramebuffer[St]))for(let Tt=0;Tt<M.__webglFramebuffer[St].length;Tt++)o.deleteFramebuffer(M.__webglFramebuffer[St][Tt]);else o.deleteFramebuffer(M.__webglFramebuffer[St]);M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer[St])}else{if(Array.isArray(M.__webglFramebuffer))for(let St=0;St<M.__webglFramebuffer.length;St++)o.deleteFramebuffer(M.__webglFramebuffer[St]);else o.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&o.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let St=0;St<M.__webglColorRenderbuffer.length;St++)M.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(M.__webglColorRenderbuffer[St]);M.__webglDepthRenderbuffer&&o.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const lt=z.textures;for(let St=0,Tt=lt.length;St<Tt;St++){const gt=r.get(lt[St]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),d.memory.textures--),r.remove(lt[St])}r.remove(z)}let q=0;function k(){q=0}function ht(){const z=q;return z>=l.maxTextures&&he("WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l.maxTextures),q+=1,z}function yt(z){const M=[];return M.push(z.wrapS),M.push(z.wrapT),M.push(z.wrapR||0),M.push(z.magFilter),M.push(z.minFilter),M.push(z.anisotropy),M.push(z.internalFormat),M.push(z.format),M.push(z.type),M.push(z.generateMipmaps),M.push(z.premultiplyAlpha),M.push(z.flipY),M.push(z.unpackAlignment),M.push(z.colorSpace),M.join()}function nt(z,M){const lt=r.get(z);if(z.isVideoTexture&&Be(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&lt.__version!==z.version){const St=z.image;if(St===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{et(lt,z,M);return}}else z.isExternalTexture&&(lt.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,lt.__webglTexture,o.TEXTURE0+M)}function j(z,M){const lt=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&lt.__version!==z.version){et(lt,z,M);return}else z.isExternalTexture&&(lt.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,lt.__webglTexture,o.TEXTURE0+M)}function st(z,M){const lt=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&lt.__version!==z.version){et(lt,z,M);return}i.bindTexture(o.TEXTURE_3D,lt.__webglTexture,o.TEXTURE0+M)}function it(z,M){const lt=r.get(z);if(z.version>0&&lt.__version!==z.version){ut(lt,z,M);return}i.bindTexture(o.TEXTURE_CUBE_MAP,lt.__webglTexture,o.TEXTURE0+M)}const _t={[lp]:o.REPEAT,[Da]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},vt={[pi]:o.NEAREST,[NE]:o.NEAREST_MIPMAP_NEAREST,[eu]:o.NEAREST_MIPMAP_LINEAR,[wi]:o.LINEAR,[vh]:o.LINEAR_MIPMAP_NEAREST,[tr]:o.LINEAR_MIPMAP_LINEAR},Ot={[zE]:o.NEVER,[VE]:o.ALWAYS,[IE]:o.LESS,[Pv]:o.LEQUAL,[BE]:o.EQUAL,[GE]:o.GEQUAL,[FE]:o.GREATER,[HE]:o.NOTEQUAL};function re(z,M){if(M.type===Ua&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===wi||M.magFilter===vh||M.magFilter===eu||M.magFilter===tr||M.minFilter===wi||M.minFilter===vh||M.minFilter===eu||M.minFilter===tr)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(z,o.TEXTURE_WRAP_S,_t[M.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,_t[M.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,_t[M.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,vt[M.magFilter]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,vt[M.minFilter]),M.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,Ot[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pi||M.minFilter!==eu&&M.minFilter!==tr||M.type===Ua&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){const lt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(z,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,l.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function be(z,M){let lt=!1;z.__webglInit===void 0&&(z.__webglInit=!0,M.addEventListener("dispose",O));const St=M.source;let Tt=y.get(St);Tt===void 0&&(Tt={},y.set(St,Tt));const gt=yt(M);if(gt!==z.__cacheKey){Tt[gt]===void 0&&(Tt[gt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,lt=!0),Tt[gt].usedTimes++;const Zt=Tt[z.__cacheKey];Zt!==void 0&&(Tt[z.__cacheKey].usedTimes--,Zt.usedTimes===0&&A(M)),z.__cacheKey=gt,z.__webglTexture=Tt[gt].texture}return lt}function G(z,M,lt){return Math.floor(Math.floor(z/lt)/M)}function xt(z,M,lt,St){const gt=z.updateRanges;if(gt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,M.width,M.height,lt,St,M.data);else{gt.sort((V,rt)=>V.start-rt.start);let Zt=0;for(let V=1;V<gt.length;V++){const rt=gt[Zt],Lt=gt[V],zt=rt.start+rt.count,wt=G(Lt.start,M.width,4),Ht=G(rt.start,M.width,4);Lt.start<=zt+1&&wt===Ht&&G(Lt.start+Lt.count-1,M.width,4)===wt?rt.count=Math.max(rt.count,Lt.start+Lt.count-rt.start):(++Zt,gt[Zt]=Lt)}gt.length=Zt+1;const D=o.getParameter(o.UNPACK_ROW_LENGTH),$=o.getParameter(o.UNPACK_SKIP_PIXELS),Z=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,M.width);for(let V=0,rt=gt.length;V<rt;V++){const Lt=gt[V],zt=Math.floor(Lt.start/4),wt=Math.ceil(Lt.count/4),Ht=zt%M.width,F=Math.floor(zt/M.width),Dt=wt,At=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,Ht),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),i.texSubImage2D(o.TEXTURE_2D,0,Ht,F,Dt,At,lt,St,M.data)}z.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,D),o.pixelStorei(o.UNPACK_SKIP_PIXELS,$),o.pixelStorei(o.UNPACK_SKIP_ROWS,Z)}}function et(z,M,lt){let St=o.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(St=o.TEXTURE_2D_ARRAY),M.isData3DTexture&&(St=o.TEXTURE_3D);const Tt=be(z,M),gt=M.source;i.bindTexture(St,z.__webglTexture,o.TEXTURE0+lt);const Zt=r.get(gt);if(gt.version!==Zt.__version||Tt===!0){i.activeTexture(o.TEXTURE0+lt);const D=ze.getPrimaries(ze.workingColorSpace),$=M.colorSpace===xs?null:ze.getPrimaries(M.colorSpace),Z=M.colorSpace===xs||D===$?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let V=R(M.image,!1,l.maxTextureSize);V=Kt(M,V);const rt=f.convert(M.format,M.colorSpace),Lt=f.convert(M.type);let zt=L(M.internalFormat,rt,Lt,M.colorSpace,M.isVideoTexture);re(St,M);let wt;const Ht=M.mipmaps,F=M.isVideoTexture!==!0,Dt=Zt.__version===void 0||Tt===!0,At=gt.dataReady,Nt=I(M,V);if(M.isDepthTexture)zt=U(M.format===Ml,M.type),Dt&&(F?i.texStorage2D(o.TEXTURE_2D,1,zt,V.width,V.height):i.texImage2D(o.TEXTURE_2D,0,zt,V.width,V.height,0,rt,Lt,null));else if(M.isDataTexture)if(Ht.length>0){F&&Dt&&i.texStorage2D(o.TEXTURE_2D,Nt,zt,Ht[0].width,Ht[0].height);for(let Ct=0,Mt=Ht.length;Ct<Mt;Ct++)wt=Ht[Ct],F?At&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,wt.width,wt.height,rt,Lt,wt.data):i.texImage2D(o.TEXTURE_2D,Ct,zt,wt.width,wt.height,0,rt,Lt,wt.data);M.generateMipmaps=!1}else F?(Dt&&i.texStorage2D(o.TEXTURE_2D,Nt,zt,V.width,V.height),At&&xt(M,V,rt,Lt)):i.texImage2D(o.TEXTURE_2D,0,zt,V.width,V.height,0,rt,Lt,V.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&Dt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Nt,zt,Ht[0].width,Ht[0].height,V.depth);for(let Ct=0,Mt=Ht.length;Ct<Mt;Ct++)if(wt=Ht[Ct],M.format!==Gi)if(rt!==null)if(F){if(At)if(M.layerUpdates.size>0){const Yt=Z_(wt.width,wt.height,M.format,M.type);for(const Qt of M.layerUpdates){const ve=wt.data.subarray(Qt*Yt/wt.data.BYTES_PER_ELEMENT,(Qt+1)*Yt/wt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,Qt,wt.width,wt.height,1,rt,ve)}M.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,wt.width,wt.height,V.depth,rt,wt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ct,zt,wt.width,wt.height,V.depth,0,wt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?At&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ct,0,0,0,wt.width,wt.height,V.depth,rt,Lt,wt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ct,zt,wt.width,wt.height,V.depth,0,rt,Lt,wt.data)}else{F&&Dt&&i.texStorage2D(o.TEXTURE_2D,Nt,zt,Ht[0].width,Ht[0].height);for(let Ct=0,Mt=Ht.length;Ct<Mt;Ct++)wt=Ht[Ct],M.format!==Gi?rt!==null?F?At&&i.compressedTexSubImage2D(o.TEXTURE_2D,Ct,0,0,wt.width,wt.height,rt,wt.data):i.compressedTexImage2D(o.TEXTURE_2D,Ct,zt,wt.width,wt.height,0,wt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?At&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,wt.width,wt.height,rt,Lt,wt.data):i.texImage2D(o.TEXTURE_2D,Ct,zt,wt.width,wt.height,0,rt,Lt,wt.data)}else if(M.isDataArrayTexture)if(F){if(Dt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Nt,zt,V.width,V.height,V.depth),At)if(M.layerUpdates.size>0){const Ct=Z_(V.width,V.height,M.format,M.type);for(const Mt of M.layerUpdates){const Yt=V.data.subarray(Mt*Ct/V.data.BYTES_PER_ELEMENT,(Mt+1)*Ct/V.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Mt,V.width,V.height,1,rt,Lt,Yt)}M.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,rt,Lt,V.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,zt,V.width,V.height,V.depth,0,rt,Lt,V.data);else if(M.isData3DTexture)F?(Dt&&i.texStorage3D(o.TEXTURE_3D,Nt,zt,V.width,V.height,V.depth),At&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,rt,Lt,V.data)):i.texImage3D(o.TEXTURE_3D,0,zt,V.width,V.height,V.depth,0,rt,Lt,V.data);else if(M.isFramebufferTexture){if(Dt)if(F)i.texStorage2D(o.TEXTURE_2D,Nt,zt,V.width,V.height);else{let Ct=V.width,Mt=V.height;for(let Yt=0;Yt<Nt;Yt++)i.texImage2D(o.TEXTURE_2D,Yt,zt,Ct,Mt,0,rt,Lt,null),Ct>>=1,Mt>>=1}}else if(Ht.length>0){if(F&&Dt){const Ct=oe(Ht[0]);i.texStorage2D(o.TEXTURE_2D,Nt,zt,Ct.width,Ct.height)}for(let Ct=0,Mt=Ht.length;Ct<Mt;Ct++)wt=Ht[Ct],F?At&&i.texSubImage2D(o.TEXTURE_2D,Ct,0,0,rt,Lt,wt):i.texImage2D(o.TEXTURE_2D,Ct,zt,rt,Lt,wt);M.generateMipmaps=!1}else if(F){if(Dt){const Ct=oe(V);i.texStorage2D(o.TEXTURE_2D,Nt,zt,Ct.width,Ct.height)}At&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,rt,Lt,V)}else i.texImage2D(o.TEXTURE_2D,0,zt,rt,Lt,V);S(M)&&_(St),Zt.__version=gt.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}function ut(z,M,lt){if(M.image.length!==6)return;const St=be(z,M),Tt=M.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+lt);const gt=r.get(Tt);if(Tt.version!==gt.__version||St===!0){i.activeTexture(o.TEXTURE0+lt);const Zt=ze.getPrimaries(ze.workingColorSpace),D=M.colorSpace===xs?null:ze.getPrimaries(M.colorSpace),$=M.colorSpace===xs||Zt===D?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const Z=M.isCompressedTexture||M.image[0].isCompressedTexture,V=M.image[0]&&M.image[0].isDataTexture,rt=[];for(let Mt=0;Mt<6;Mt++)!Z&&!V?rt[Mt]=R(M.image[Mt],!0,l.maxCubemapSize):rt[Mt]=V?M.image[Mt].image:M.image[Mt],rt[Mt]=Kt(M,rt[Mt]);const Lt=rt[0],zt=f.convert(M.format,M.colorSpace),wt=f.convert(M.type),Ht=L(M.internalFormat,zt,wt,M.colorSpace),F=M.isVideoTexture!==!0,Dt=gt.__version===void 0||St===!0,At=Tt.dataReady;let Nt=I(M,Lt);re(o.TEXTURE_CUBE_MAP,M);let Ct;if(Z){F&&Dt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Nt,Ht,Lt.width,Lt.height);for(let Mt=0;Mt<6;Mt++){Ct=rt[Mt].mipmaps;for(let Yt=0;Yt<Ct.length;Yt++){const Qt=Ct[Yt];M.format!==Gi?zt!==null?F?At&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,0,0,Qt.width,Qt.height,zt,Qt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,Ht,Qt.width,Qt.height,0,Qt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,0,0,Qt.width,Qt.height,zt,wt,Qt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt,Ht,Qt.width,Qt.height,0,zt,wt,Qt.data)}}}else{if(Ct=M.mipmaps,F&&Dt){Ct.length>0&&Nt++;const Mt=oe(rt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Nt,Ht,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(V){F?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,rt[Mt].width,rt[Mt].height,zt,wt,rt[Mt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Ht,rt[Mt].width,rt[Mt].height,0,zt,wt,rt[Mt].data);for(let Yt=0;Yt<Ct.length;Yt++){const ve=Ct[Yt].image[Mt].image;F?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,0,0,ve.width,ve.height,zt,wt,ve.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,Ht,ve.width,ve.height,0,zt,wt,ve.data)}}else{F?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,zt,wt,rt[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Ht,zt,wt,rt[Mt]);for(let Yt=0;Yt<Ct.length;Yt++){const Qt=Ct[Yt];F?At&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,0,0,zt,wt,Qt.image[Mt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Yt+1,Ht,zt,wt,Qt.image[Mt])}}}S(M)&&_(o.TEXTURE_CUBE_MAP),gt.__version=Tt.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}function Rt(z,M,lt,St,Tt,gt){const Zt=f.convert(lt.format,lt.colorSpace),D=f.convert(lt.type),$=L(lt.internalFormat,Zt,D,lt.colorSpace),Z=r.get(M),V=r.get(lt);if(V.__renderTarget=M,!Z.__hasExternalTextures){const rt=Math.max(1,M.width>>gt),Lt=Math.max(1,M.height>>gt);Tt===o.TEXTURE_3D||Tt===o.TEXTURE_2D_ARRAY?i.texImage3D(Tt,gt,$,rt,Lt,M.depth,0,Zt,D,null):i.texImage2D(Tt,gt,$,rt,Lt,0,Zt,D,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),kt(M)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,St,Tt,V.__webglTexture,0,ne(M)):(Tt===o.TEXTURE_2D||Tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,St,Tt,V.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Bt(z,M,lt){if(o.bindRenderbuffer(o.RENDERBUFFER,z),M.depthBuffer){const St=M.depthTexture,Tt=St&&St.isDepthTexture?St.type:null,gt=U(M.stencilBuffer,Tt),Zt=M.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,D=ne(M);kt(M)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,D,gt,M.width,M.height):lt?o.renderbufferStorageMultisample(o.RENDERBUFFER,D,gt,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,gt,M.width,M.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Zt,o.RENDERBUFFER,z)}else{const St=M.textures;for(let Tt=0;Tt<St.length;Tt++){const gt=St[Tt],Zt=f.convert(gt.format,gt.colorSpace),D=f.convert(gt.type),$=L(gt.internalFormat,Zt,D,gt.colorSpace),Z=ne(M);lt&&kt(M)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Z,$,M.width,M.height):kt(M)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Z,$,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,$,M.width,M.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Pt(z,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const St=r.get(M.depthTexture);St.__renderTarget=M,(!St.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),nt(M.depthTexture,0);const Tt=St.__webglTexture,gt=ne(M);if(M.depthTexture.format===El)kt(M)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0);else if(M.depthTexture.format===Ml)kt(M)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function Ut(z){const M=r.get(z),lt=z.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==z.depthTexture){const St=z.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),St){const Tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,St.removeEventListener("dispose",Tt)};St.addEventListener("dispose",Tt),M.__depthDisposeCallback=Tt}M.__boundDepthTexture=St}if(z.depthTexture&&!M.__autoAllocateDepthBuffer){if(lt)throw new Error("target.depthTexture not supported in Cube render targets");const St=z.texture.mipmaps;St&&St.length>0?Pt(M.__webglFramebuffer[0],z):Pt(M.__webglFramebuffer,z)}else if(lt){M.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[St]),M.__webglDepthbuffer[St]===void 0)M.__webglDepthbuffer[St]=o.createRenderbuffer(),Bt(M.__webglDepthbuffer[St],z,!1);else{const Tt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=M.__webglDepthbuffer[St];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,gt)}}else{const St=z.texture.mipmaps;if(St&&St.length>0?i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=o.createRenderbuffer(),Bt(M.__webglDepthbuffer,z,!1);else{const Tt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=M.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,gt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function jt(z,M,lt){const St=r.get(z);M!==void 0&&Rt(St.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),lt!==void 0&&Ut(z)}function ce(z){const M=z.texture,lt=r.get(z),St=r.get(M);z.addEventListener("dispose",N);const Tt=z.textures,gt=z.isWebGLCubeRenderTarget===!0,Zt=Tt.length>1;if(Zt||(St.__webglTexture===void 0&&(St.__webglTexture=o.createTexture()),St.__version=M.version,d.memory.textures++),gt){lt.__webglFramebuffer=[];for(let D=0;D<6;D++)if(M.mipmaps&&M.mipmaps.length>0){lt.__webglFramebuffer[D]=[];for(let $=0;$<M.mipmaps.length;$++)lt.__webglFramebuffer[D][$]=o.createFramebuffer()}else lt.__webglFramebuffer[D]=o.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){lt.__webglFramebuffer=[];for(let D=0;D<M.mipmaps.length;D++)lt.__webglFramebuffer[D]=o.createFramebuffer()}else lt.__webglFramebuffer=o.createFramebuffer();if(Zt)for(let D=0,$=Tt.length;D<$;D++){const Z=r.get(Tt[D]);Z.__webglTexture===void 0&&(Z.__webglTexture=o.createTexture(),d.memory.textures++)}if(z.samples>0&&kt(z)===!1){lt.__webglMultisampledFramebuffer=o.createFramebuffer(),lt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let D=0;D<Tt.length;D++){const $=Tt[D];lt.__webglColorRenderbuffer[D]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,lt.__webglColorRenderbuffer[D]);const Z=f.convert($.format,$.colorSpace),V=f.convert($.type),rt=L($.internalFormat,Z,V,$.colorSpace,z.isXRRenderTarget===!0),Lt=ne(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,rt,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+D,o.RENDERBUFFER,lt.__webglColorRenderbuffer[D])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(lt.__webglDepthRenderbuffer=o.createRenderbuffer(),Bt(lt.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,St.__webglTexture),re(o.TEXTURE_CUBE_MAP,M);for(let D=0;D<6;D++)if(M.mipmaps&&M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Rt(lt.__webglFramebuffer[D][$],z,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+D,$);else Rt(lt.__webglFramebuffer[D],z,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);S(M)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let D=0,$=Tt.length;D<$;D++){const Z=Tt[D],V=r.get(Z);let rt=o.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(rt=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(rt,V.__webglTexture),re(rt,Z),Rt(lt.__webglFramebuffer,z,Z,o.COLOR_ATTACHMENT0+D,rt,0),S(Z)&&_(rt)}i.unbindTexture()}else{let D=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(D=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(D,St.__webglTexture),re(D,M),M.mipmaps&&M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Rt(lt.__webglFramebuffer[$],z,M,o.COLOR_ATTACHMENT0,D,$);else Rt(lt.__webglFramebuffer,z,M,o.COLOR_ATTACHMENT0,D,0);S(M)&&_(D),i.unbindTexture()}z.depthBuffer&&Ut(z)}function Ie(z){const M=z.textures;for(let lt=0,St=M.length;lt<St;lt++){const Tt=M[lt];if(S(Tt)){const gt=P(z),Zt=r.get(Tt).__webglTexture;i.bindTexture(gt,Zt),_(gt),i.unbindTexture()}}}const X=[],ae=[];function te(z){if(z.samples>0){if(kt(z)===!1){const M=z.textures,lt=z.width,St=z.height;let Tt=o.COLOR_BUFFER_BIT;const gt=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Zt=r.get(z),D=M.length>1;if(D)for(let Z=0;Z<M.length;Z++)i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Z,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Z,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);const $=z.texture.mipmaps;$&&$.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Z=0;Z<M.length;Z++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Tt|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Tt|=o.STENCIL_BUFFER_BIT)),D){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Z]);const V=r.get(M[Z]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,V,0)}o.blitFramebuffer(0,0,lt,St,0,0,lt,St,Tt,o.NEAREST),g===!0&&(X.length=0,ae.length=0,X.push(o.COLOR_ATTACHMENT0+Z),z.depthBuffer&&z.resolveDepthBuffer===!1&&(X.push(gt),ae.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ae)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,X))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),D)for(let Z=0;Z<M.length;Z++){i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Z,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[Z]);const V=r.get(M[Z]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Z,o.TEXTURE_2D,V,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&g){const M=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[M])}}}function ne(z){return Math.min(l.maxSamples,z.samples)}function kt(z){const M=r.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(z){const M=d.render.frame;v.get(z)!==M&&(v.set(z,M),z.update())}function Kt(z,M){const lt=z.colorSpace,St=z.format,Tt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||lt!==ho&&lt!==xs&&(ze.getTransfer(lt)===We?(St!==Gi||Tt!==ia)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dn("WebGLTextures: Unsupported texture color space:",lt)),M}function oe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(p.width=z.naturalWidth||z.width,p.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(p.width=z.displayWidth,p.height=z.displayHeight):(p.width=z.width,p.height=z.height),p}this.allocateTextureUnit=ht,this.resetTextureUnits=k,this.setTexture2D=nt,this.setTexture2DArray=j,this.setTexture3D=st,this.setTextureCube=it,this.rebindTextures=jt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=kt}function u2(o,e){function i(r,l=xs){let f;const d=ze.getTransfer(l);if(r===ia)return o.UNSIGNED_BYTE;if(r===qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Yp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===wv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Dv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Rv)return o.BYTE;if(r===Cv)return o.SHORT;if(r===Sl)return o.UNSIGNED_SHORT;if(r===kp)return o.INT;if(r===er)return o.UNSIGNED_INT;if(r===Ua)return o.FLOAT;if(r===mo)return o.HALF_FLOAT;if(r===Uv)return o.ALPHA;if(r===Nv)return o.RGB;if(r===Gi)return o.RGBA;if(r===El)return o.DEPTH_COMPONENT;if(r===Ml)return o.DEPTH_STENCIL;if(r===Lv)return o.RED;if(r===Wp)return o.RED_INTEGER;if(r===jp)return o.RG;if(r===Zp)return o.RG_INTEGER;if(r===Kp)return o.RGBA_INTEGER;if(r===Mu||r===Tu||r===Au||r===Ru)if(d===We)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Mu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ru)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Mu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Au)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ru)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===up||r===fp||r===dp||r===hp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pp||r===mp||r===gp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===pp||r===mp)return d===We?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===gp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xp||r===_p||r===vp||r===yp||r===Sp||r===bp||r===Ep||r===Mp||r===Tp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===xp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_p)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ep)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ap)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return d===We?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Up)return d===We?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Pp||r===zp||r===Ip)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Op)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const f2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new jv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Pa({vertexShader:f2,fragmentShader:d2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oa(new Cl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p2 extends ar{constructor(e,i){super();const r=this;let l=null,f=1,d=null,h="local-floor",g=1,p=null,v=null,m=null,y=null,b=null,T=null;const R=typeof XRWebGLBinding<"u",S=new h2,_={},P=i.getContextAttributes();let L=null,U=null;const I=[],O=[],N=new me;let W=null;const A=new Ci;A.viewport=new on;const C=new Ci;C.viewport=new on;const q=[A,C],k=new UM;let ht=null,yt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ut=I[et];return ut===void 0&&(ut=new Gh,I[et]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(et){let ut=I[et];return ut===void 0&&(ut=new Gh,I[et]=ut),ut.getGripSpace()},this.getHand=function(et){let ut=I[et];return ut===void 0&&(ut=new Gh,I[et]=ut),ut.getHandSpace()};function nt(et){const ut=O.indexOf(et.inputSource);if(ut===-1)return;const Rt=I[ut];Rt!==void 0&&(Rt.update(et.inputSource,et.frame,p||d),Rt.dispatchEvent({type:et.type,data:et.inputSource}))}function j(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",j),l.removeEventListener("inputsourceschange",st);for(let et=0;et<I.length;et++){const ut=O[et];ut!==null&&(O[et]=null,I[et].disconnect(ut))}ht=null,yt=null,S.reset();for(const et in _)delete _[et];e.setRenderTarget(L),b=null,y=null,m=null,l=null,U=null,xt.stop(),r.isPresenting=!1,e.setPixelRatio(W),e.setSize(N.width,N.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){f=et,r.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){h=et,r.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(et){p=et},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return m===null&&R&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(et){if(l=et,l!==null){if(L=e.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",j),l.addEventListener("inputsourceschange",st),P.xrCompatible!==!0&&await i.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(N),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Bt=null,Pt=null;P.depth&&(Pt=P.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Rt=P.stencil?Ml:El,Bt=P.stencil?bl:er);const Ut={colorFormat:i.RGBA8,depthFormat:Pt,scaleFactor:f};m=this.getBinding(),y=m.createProjectionLayer(Ut),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),U=new ir(y.textureWidth,y.textureHeight,{format:Gi,type:ia,depthTexture:new Wv(y.textureWidth,y.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const Rt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(l,i,Rt),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),U=new ir(b.framebufferWidth,b.framebufferHeight,{format:Gi,type:ia,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(g),p=null,d=await l.requestReferenceSpace(h),xt.setContext(l),xt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function st(et){for(let ut=0;ut<et.removed.length;ut++){const Rt=et.removed[ut],Bt=O.indexOf(Rt);Bt>=0&&(O[Bt]=null,I[Bt].disconnect(Rt))}for(let ut=0;ut<et.added.length;ut++){const Rt=et.added[ut];let Bt=O.indexOf(Rt);if(Bt===-1){for(let Ut=0;Ut<I.length;Ut++)if(Ut>=O.length){O.push(Rt),Bt=Ut;break}else if(O[Ut]===null){O[Ut]=Rt,Bt=Ut;break}if(Bt===-1)break}const Pt=I[Bt];Pt&&Pt.connect(Rt)}}const it=new dt,_t=new dt;function vt(et,ut,Rt){it.setFromMatrixPosition(ut.matrixWorld),_t.setFromMatrixPosition(Rt.matrixWorld);const Bt=it.distanceTo(_t),Pt=ut.projectionMatrix.elements,Ut=Rt.projectionMatrix.elements,jt=Pt[14]/(Pt[10]-1),ce=Pt[14]/(Pt[10]+1),Ie=(Pt[9]+1)/Pt[5],X=(Pt[9]-1)/Pt[5],ae=(Pt[8]-1)/Pt[0],te=(Ut[8]+1)/Ut[0],ne=jt*ae,kt=jt*te,Be=Bt/(-ae+te),Kt=Be*-ae;if(ut.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Kt),et.translateZ(Be),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Pt[10]===-1)et.projectionMatrix.copy(ut.projectionMatrix),et.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const oe=jt+Be,z=ce+Be,M=ne-Kt,lt=kt+(Bt-Kt),St=Ie*ce/z*oe,Tt=X*ce/z*oe;et.projectionMatrix.makePerspective(M,lt,St,Tt,oe,z),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Ot(et,ut){ut===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ut.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(l===null)return;let ut=et.near,Rt=et.far;S.texture!==null&&(S.depthNear>0&&(ut=S.depthNear),S.depthFar>0&&(Rt=S.depthFar)),k.near=C.near=A.near=ut,k.far=C.far=A.far=Rt,(ht!==k.near||yt!==k.far)&&(l.updateRenderState({depthNear:k.near,depthFar:k.far}),ht=k.near,yt=k.far),k.layers.mask=et.layers.mask|6,A.layers.mask=k.layers.mask&3,C.layers.mask=k.layers.mask&5;const Bt=et.parent,Pt=k.cameras;Ot(k,Bt);for(let Ut=0;Ut<Pt.length;Ut++)Ot(Pt[Ut],Bt);Pt.length===2?vt(k,A,C):k.projectionMatrix.copy(A.projectionMatrix),re(et,k,Bt)};function re(et,ut,Rt){Rt===null?et.matrix.copy(ut.matrixWorld):(et.matrix.copy(Rt.matrixWorld),et.matrix.invert(),et.matrix.multiply(ut.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ut.projectionMatrix),et.projectionMatrixInverse.copy(ut.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Bp*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(y===null&&b===null))return g},this.setFoveation=function(et){g=et,y!==null&&(y.fixedFoveation=et),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=et)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(k)},this.getCameraTexture=function(et){return _[et]};let be=null;function G(et,ut){if(v=ut.getViewerPose(p||d),T=ut,v!==null){const Rt=v.views;b!==null&&(e.setRenderTargetFramebuffer(U,b.framebuffer),e.setRenderTarget(U));let Bt=!1;Rt.length!==k.cameras.length&&(k.cameras.length=0,Bt=!0);for(let ce=0;ce<Rt.length;ce++){const Ie=Rt[ce];let X=null;if(b!==null)X=b.getViewport(Ie);else{const te=m.getViewSubImage(y,Ie);X=te.viewport,ce===0&&(e.setRenderTargetTextures(U,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(U))}let ae=q[ce];ae===void 0&&(ae=new Ci,ae.layers.enable(ce),ae.viewport=new on,q[ce]=ae),ae.matrix.fromArray(Ie.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ie.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(X.x,X.y,X.width,X.height),ce===0&&(k.matrix.copy(ae.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Bt===!0&&k.cameras.push(ae)}const Pt=l.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){m=r.getBinding();const ce=m.getDepthInformation(Rt[0]);ce&&ce.isValid&&ce.texture&&S.init(ce,l.renderState)}if(Pt&&Pt.includes("camera-access")&&R){e.state.unbindTexture(),m=r.getBinding();for(let ce=0;ce<Rt.length;ce++){const Ie=Rt[ce].camera;if(Ie){let X=_[Ie];X||(X=new jv,_[Ie]=X);const ae=m.getCameraImage(Ie);X.sourceTexture=ae}}}}for(let Rt=0;Rt<I.length;Rt++){const Bt=O[Rt],Pt=I[Rt];Bt!==null&&Pt!==void 0&&Pt.update(Bt,ut,p||d)}be&&be(et,ut),ut.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ut}),T=null}const xt=new Qv;xt.setAnimationLoop(G),this.setAnimationLoop=function(et){be=et},this.dispose=function(){}}}const Ks=new aa,m2=new ln;function g2(o,e){function i(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,Xv(o)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function l(S,_,P,L,U){_.isMeshBasicMaterial||_.isMeshLambertMaterial?f(S,_):_.isMeshToonMaterial?(f(S,_),m(S,_)):_.isMeshPhongMaterial?(f(S,_),v(S,_)):_.isMeshStandardMaterial?(f(S,_),y(S,_),_.isMeshPhysicalMaterial&&b(S,_,U)):_.isMeshMatcapMaterial?(f(S,_),T(S,_)):_.isMeshDepthMaterial?f(S,_):_.isMeshDistanceMaterial?(f(S,_),R(S,_)):_.isMeshNormalMaterial?f(S,_):_.isLineBasicMaterial?(d(S,_),_.isLineDashedMaterial&&h(S,_)):_.isPointsMaterial?g(S,_,P,L):_.isSpriteMaterial?p(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function f(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,i(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===ii&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,i(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===ii&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,i(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,i(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const P=e.get(_),L=P.envMap,U=P.envMapRotation;L&&(S.envMap.value=L,Ks.copy(U),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),S.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(Ks)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,S.aoMapTransform))}function d(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform))}function h(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function g(S,_,P,L){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*P,S.scale.value=L*.5,_.map&&(S.map.value=_.map,i(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function v(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function m(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function y(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function b(S,_,P){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ii&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,_){_.matcap&&(S.matcap.value=_.matcap)}function R(S,_){const P=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function x2(o,e,i,r){let l={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(P,L){const U=L.program;r.uniformBlockBinding(P,U)}function p(P,L){let U=l[P.id];U===void 0&&(T(P),U=v(P),l[P.id]=U,P.addEventListener("dispose",S));const I=L.program;r.updateUBOMapping(P,I);const O=e.render.frame;f[P.id]!==O&&(y(P),f[P.id]=O)}function v(P){const L=m();P.__bindingPointIndex=L;const U=o.createBuffer(),I=P.__size,O=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,I,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,U),U}function m(){for(let P=0;P<h;P++)if(d.indexOf(P)===-1)return d.push(P),P;return dn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(P){const L=l[P.id],U=P.uniforms,I=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let O=0,N=U.length;O<N;O++){const W=Array.isArray(U[O])?U[O]:[U[O]];for(let A=0,C=W.length;A<C;A++){const q=W[A];if(b(q,O,A,I)===!0){const k=q.__offset,ht=Array.isArray(q.value)?q.value:[q.value];let yt=0;for(let nt=0;nt<ht.length;nt++){const j=ht[nt],st=R(j);typeof j=="number"||typeof j=="boolean"?(q.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,k+yt,q.__data)):j.isMatrix3?(q.__data[0]=j.elements[0],q.__data[1]=j.elements[1],q.__data[2]=j.elements[2],q.__data[3]=0,q.__data[4]=j.elements[3],q.__data[5]=j.elements[4],q.__data[6]=j.elements[5],q.__data[7]=0,q.__data[8]=j.elements[6],q.__data[9]=j.elements[7],q.__data[10]=j.elements[8],q.__data[11]=0):(j.toArray(q.__data,yt),yt+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,k,q.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(P,L,U,I){const O=P.value,N=L+"_"+U;if(I[N]===void 0)return typeof O=="number"||typeof O=="boolean"?I[N]=O:I[N]=O.clone(),!0;{const W=I[N];if(typeof O=="number"||typeof O=="boolean"){if(W!==O)return I[N]=O,!0}else if(W.equals(O)===!1)return W.copy(O),!0}return!1}function T(P){const L=P.uniforms;let U=0;const I=16;for(let N=0,W=L.length;N<W;N++){const A=Array.isArray(L[N])?L[N]:[L[N]];for(let C=0,q=A.length;C<q;C++){const k=A[C],ht=Array.isArray(k.value)?k.value:[k.value];for(let yt=0,nt=ht.length;yt<nt;yt++){const j=ht[yt],st=R(j),it=U%I,_t=it%st.boundary,vt=it+_t;U+=_t,vt!==0&&I-vt<st.storage&&(U+=I-vt),k.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=U,U+=st.storage}}}const O=U%I;return O>0&&(U+=I-O),P.__size=U,P.__cache={},this}function R(P){const L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=48,L.storage=48):P.isMatrix4?(L.boundary=64,L.storage=64):P.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):he("WebGLRenderer: Unsupported uniform value type.",P),L}function S(P){const L=P.target;L.removeEventListener("dispose",S);const U=d.indexOf(L.__bindingPointIndex);d.splice(U,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete f[L.id]}function _(){for(const P in l)o.deleteBuffer(l[P]);d=[],l={},f={}}return{bind:g,update:p,dispose:_}}const _2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Aa=null;function v2(){return Aa===null&&(Aa=new _M(_2,32,32,jp,mo),Aa.minFilter=wi,Aa.magFilter=wi,Aa.wrapS=Da,Aa.wrapT=Da,Aa.generateMipmaps=!1,Aa.needsUpdate=!0),Aa}class y2{constructor(e={}){const{canvas:i=XE(),context:r=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=d;const T=new Set([Kp,Zp,Wp]),R=new Set([ia,er,Sl,bl,qp,Yp]),S=new Uint32Array(4),_=new Int32Array(4);let P=null,L=null;const U=[],I=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let N=!1;this._outputColorSpace=Ri;let W=0,A=0,C=null,q=-1,k=null;const ht=new on,yt=new on;let nt=null;const j=new Ue(0);let st=0,it=i.width,_t=i.height,vt=1,Ot=null,re=null;const be=new on(0,0,it,_t),G=new on(0,0,it,_t);let xt=!1;const et=new $p;let ut=!1,Rt=!1;const Bt=new ln,Pt=new dt,Ut=new on,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function Ie(){return C===null?vt:1}let X=r;function ae(w,tt){return i.getContext(w,tt)}try{const w={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Xp}`),i.addEventListener("webglcontextlost",Ct,!1),i.addEventListener("webglcontextrestored",Mt,!1),i.addEventListener("webglcontextcreationerror",Yt,!1),X===null){const tt="webgl2";if(X=ae(tt,w),X===null)throw ae(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let te,ne,kt,Be,Kt,oe,z,M,lt,St,Tt,gt,Zt,D,$,Z,V,rt,Lt,zt,wt,Ht,F,Dt;function At(){te=new CT(X),te.init(),Ht=new u2(X,te),ne=new vT(X,te,e,Ht),kt=new l2(X,te),ne.reversedDepthBuffer&&y&&kt.buffers.depth.setReversed(!0),Be=new UT(X),Kt=new ZA,oe=new c2(X,te,kt,Kt,ne,Ht,Be),z=new ST(O),M=new RT(O),lt=new PM(X),F=new xT(X,lt),St=new wT(X,lt,Be,F),Tt=new LT(X,St,lt,Be),Lt=new NT(X,ne,oe),Z=new yT(Kt),gt=new jA(O,z,M,te,ne,F,Z),Zt=new g2(O,Kt),D=new QA,$=new i2(te),rt=new gT(O,z,M,kt,Tt,b,g),V=new r2(O,Tt,ne),Dt=new x2(X,Be,ne,kt),zt=new _T(X,te,Be),wt=new DT(X,te,Be),Be.programs=gt.programs,O.capabilities=ne,O.extensions=te,O.properties=Kt,O.renderLists=D,O.shadowMap=V,O.state=kt,O.info=Be}At();const Nt=new p2(O,X);this.xr=Nt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(w){w!==void 0&&(vt=w,this.setSize(it,_t,!1))},this.getSize=function(w){return w.set(it,_t)},this.setSize=function(w,tt,pt=!0){if(Nt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}it=w,_t=tt,i.width=Math.floor(w*vt),i.height=Math.floor(tt*vt),pt===!0&&(i.style.width=w+"px",i.style.height=tt+"px"),this.setViewport(0,0,w,tt)},this.getDrawingBufferSize=function(w){return w.set(it*vt,_t*vt).floor()},this.setDrawingBufferSize=function(w,tt,pt){it=w,_t=tt,vt=pt,i.width=Math.floor(w*pt),i.height=Math.floor(tt*pt),this.setViewport(0,0,w,tt)},this.getCurrentViewport=function(w){return w.copy(ht)},this.getViewport=function(w){return w.copy(be)},this.setViewport=function(w,tt,pt,mt){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,tt,pt,mt),kt.viewport(ht.copy(be).multiplyScalar(vt).round())},this.getScissor=function(w){return w.copy(G)},this.setScissor=function(w,tt,pt,mt){w.isVector4?G.set(w.x,w.y,w.z,w.w):G.set(w,tt,pt,mt),kt.scissor(yt.copy(G).multiplyScalar(vt).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(w){kt.setScissorTest(xt=w)},this.setOpaqueSort=function(w){Ot=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(w=!0,tt=!0,pt=!0){let mt=0;if(w){let at=!1;if(C!==null){const It=C.texture.format;at=T.has(It)}if(at){const It=C.texture.type,Ft=R.has(It),Vt=rt.getClearColor(),qt=rt.getClearAlpha(),se=Vt.r,ue=Vt.g,ie=Vt.b;Ft?(S[0]=se,S[1]=ue,S[2]=ie,S[3]=qt,X.clearBufferuiv(X.COLOR,0,S)):(_[0]=se,_[1]=ue,_[2]=ie,_[3]=qt,X.clearBufferiv(X.COLOR,0,_))}else mt|=X.COLOR_BUFFER_BIT}tt&&(mt|=X.DEPTH_BUFFER_BIT),pt&&(mt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ct,!1),i.removeEventListener("webglcontextrestored",Mt,!1),i.removeEventListener("webglcontextcreationerror",Yt,!1),rt.dispose(),D.dispose(),$.dispose(),Kt.dispose(),z.dispose(),M.dispose(),Tt.dispose(),F.dispose(),Dt.dispose(),gt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",wl),Nt.removeEventListener("sessionend",Dl),sa.stop()};function Ct(w){w.preventDefault(),T_("WebGLRenderer: Context Lost."),N=!0}function Mt(){T_("WebGLRenderer: Context Restored."),N=!1;const w=Be.autoReset,tt=V.enabled,pt=V.autoUpdate,mt=V.needsUpdate,at=V.type;At(),Be.autoReset=w,V.enabled=tt,V.autoUpdate=pt,V.needsUpdate=mt,V.type=at}function Yt(w){dn("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qt(w){const tt=w.target;tt.removeEventListener("dispose",Qt),ve(tt)}function ve(w){de(w),Kt.remove(w)}function de(w){const tt=Kt.get(w).programs;tt!==void 0&&(tt.forEach(function(pt){gt.releaseProgram(pt)}),w.isShaderMaterial&&gt.releaseShaderCache(w))}this.renderBufferDirect=function(w,tt,pt,mt,at,It){tt===null&&(tt=jt);const Ft=at.isMesh&&at.matrixWorld.determinant()<0,Vt=Nl(w,tt,pt,mt,at);kt.setMaterial(mt,Ft);let qt=pt.index,se=1;if(mt.wireframe===!0){if(qt=St.getWireframeAttribute(pt),qt===void 0)return;se=2}const ue=pt.drawRange,ie=pt.attributes.position;let Ee=ue.start*se,Le=(ue.start+ue.count)*se;It!==null&&(Ee=Math.max(Ee,It.start*se),Le=Math.min(Le,(It.start+It.count)*se)),qt!==null?(Ee=Math.max(Ee,0),Le=Math.min(Le,qt.count)):ie!=null&&(Ee=Math.max(Ee,0),Le=Math.min(Le,ie.count));const Ze=Le-Ee;if(Ze<0||Ze===1/0)return;F.setup(at,mt,Vt,pt,qt);let Ke,Ne=zt;if(qt!==null&&(Ke=lt.get(qt),Ne=wt,Ne.setIndex(Ke)),at.isMesh)mt.wireframe===!0?(kt.setLineWidth(mt.wireframeLinewidth*Ie()),Ne.setMode(X.LINES)):Ne.setMode(X.TRIANGLES);else if(at.isLine){let $t=mt.linewidth;$t===void 0&&($t=1),kt.setLineWidth($t*Ie()),at.isLineSegments?Ne.setMode(X.LINES):at.isLineLoop?Ne.setMode(X.LINE_LOOP):Ne.setMode(X.LINE_STRIP)}else at.isPoints?Ne.setMode(X.POINTS):at.isSprite&&Ne.setMode(X.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)Tl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Ne.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const $t=at._multiDrawStarts,Ve=at._multiDrawCounts,Me=at._multiDrawCount,Pe=qt?lt.get(qt).bytesPerElement:1,ra=Kt.get(mt).currentProgram.getUniforms();for(let In=0;In<Me;In++)ra.setValue(X,"_gl_DrawID",In),Ne.render($t[In]/Pe,Ve[In])}else if(at.isInstancedMesh)Ne.renderInstances(Ee,Ze,at.count);else if(pt.isInstancedBufferGeometry){const $t=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Ve=Math.min(pt.instanceCount,$t);Ne.renderInstances(Ee,Ze,Ve)}else Ne.render(Ee,Ze)};function tn(w,tt,pt){w.transparent===!0&&w.side===wa&&w.forceSinglePass===!1?(w.side=ii,w.needsUpdate=!0,Vi(w,tt,pt),w.side=ys,w.needsUpdate=!0,Vi(w,tt,pt),w.side=wa):Vi(w,tt,pt)}this.compile=function(w,tt,pt=null){pt===null&&(pt=w),L=$.get(pt),L.init(tt),I.push(L),pt.traverseVisible(function(at){at.isLight&&at.layers.test(tt.layers)&&(L.pushLight(at),at.castShadow&&L.pushShadow(at))}),w!==pt&&w.traverseVisible(function(at){at.isLight&&at.layers.test(tt.layers)&&(L.pushLight(at),at.castShadow&&L.pushShadow(at))}),L.setupLights();const mt=new Set;return w.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const It=at.material;if(It)if(Array.isArray(It))for(let Ft=0;Ft<It.length;Ft++){const Vt=It[Ft];tn(Vt,pt,at),mt.add(Vt)}else tn(It,pt,at),mt.add(It)}),L=I.pop(),mt},this.compileAsync=function(w,tt,pt=null){const mt=this.compile(w,tt,pt);return new Promise(at=>{function It(){if(mt.forEach(function(Ft){Kt.get(Ft).currentProgram.isReady()&&mt.delete(Ft)}),mt.size===0){at(w);return}setTimeout(It,10)}te.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let hn=null;function Gn(w){hn&&hn(w)}function wl(){sa.stop()}function Dl(){sa.start()}const sa=new Qv;sa.setAnimationLoop(Gn),typeof self<"u"&&sa.setContext(self),this.setAnimationLoop=function(w){hn=w,Nt.setAnimationLoop(w),w===null?sa.stop():sa.start()},Nt.addEventListener("sessionstart",wl),Nt.addEventListener("sessionend",Dl),this.render=function(w,tt){if(tt!==void 0&&tt.isCamera!==!0){dn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(tt),tt=Nt.getCamera()),w.isScene===!0&&w.onBeforeRender(O,w,tt,C),L=$.get(w,I.length),L.init(tt),I.push(L),Bt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),et.setFromProjectionMatrix(Bt,ea,tt.reversedDepth),Rt=this.localClippingEnabled,ut=Z.init(this.clippingPlanes,Rt),P=D.get(w,U.length),P.init(),U.push(P),Nt.enabled===!0&&Nt.isPresenting===!0){const It=O.xr.getDepthSensingMesh();It!==null&&za(It,tt,-1/0,O.sortObjects)}za(w,tt,0,O.sortObjects),P.finish(),O.sortObjects===!0&&P.sort(Ot,re),ce=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,ce&&rt.addToRenderList(P,w),this.info.render.frame++,ut===!0&&Z.beginShadows();const pt=L.state.shadowsArray;V.render(pt,w,tt),ut===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();const mt=P.opaque,at=P.transmissive;if(L.setupLights(),tt.isArrayCamera){const It=tt.cameras;if(at.length>0)for(let Ft=0,Vt=It.length;Ft<Vt;Ft++){const qt=It[Ft];bs(mt,at,w,qt)}ce&&rt.render(w);for(let Ft=0,Vt=It.length;Ft<Vt;Ft++){const qt=It[Ft];Ss(P,w,qt,qt.viewport)}}else at.length>0&&bs(mt,at,w,tt),ce&&rt.render(w),Ss(P,w,tt);C!==null&&A===0&&(oe.updateMultisampleRenderTarget(C),oe.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(O,w,tt),F.resetDefaultState(),q=-1,k=null,I.pop(),I.length>0?(L=I[I.length-1],ut===!0&&Z.setGlobalState(O.clippingPlanes,L.state.camera)):L=null,U.pop(),U.length>0?P=U[U.length-1]:P=null};function za(w,tt,pt,mt){if(w.visible===!1)return;if(w.layers.test(tt.layers)){if(w.isGroup)pt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(tt);else if(w.isLight)L.pushLight(w),w.castShadow&&L.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){mt&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Bt);const Ft=Tt.update(w),Vt=w.material;Vt.visible&&P.push(w,Ft,Vt,pt,Ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){const Ft=Tt.update(w),Vt=w.material;if(mt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Ut.copy(Ft.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(Bt)),Array.isArray(Vt)){const qt=Ft.groups;for(let se=0,ue=qt.length;se<ue;se++){const ie=qt[se],Ee=Vt[ie.materialIndex];Ee&&Ee.visible&&P.push(w,Ft,Ee,pt,Ut.z,ie)}}else Vt.visible&&P.push(w,Ft,Vt,pt,Ut.z,null)}}const It=w.children;for(let Ft=0,Vt=It.length;Ft<Vt;Ft++)za(It[Ft],tt,pt,mt)}function Ss(w,tt,pt,mt){const{opaque:at,transmissive:It,transparent:Ft}=w;L.setupLightsView(pt),ut===!0&&Z.setGlobalState(O.clippingPlanes,pt),mt&&kt.viewport(ht.copy(mt)),at.length>0&&gi(at,tt,pt),It.length>0&&gi(It,tt,pt),Ft.length>0&&gi(Ft,tt,pt),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function bs(w,tt,pt,mt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;L.state.transmissionRenderTarget[mt.id]===void 0&&(L.state.transmissionRenderTarget[mt.id]=new ir(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?mo:ia,minFilter:tr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const It=L.state.transmissionRenderTarget[mt.id],Ft=mt.viewport||ht;It.setSize(Ft.z*O.transmissionResolutionScale,Ft.w*O.transmissionResolutionScale);const Vt=O.getRenderTarget(),qt=O.getActiveCubeFace(),se=O.getActiveMipmapLevel();O.setRenderTarget(It),O.getClearColor(j),st=O.getClearAlpha(),st<1&&O.setClearColor(16777215,.5),O.clear(),ce&&rt.render(pt);const ue=O.toneMapping;O.toneMapping=vs;const ie=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),L.setupLightsView(mt),ut===!0&&Z.setGlobalState(O.clippingPlanes,mt),gi(w,pt,mt),oe.updateMultisampleRenderTarget(It),oe.updateRenderTargetMipmap(It),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Le=0,Ze=tt.length;Le<Ze;Le++){const Ke=tt[Le],{object:Ne,geometry:$t,material:Ve,group:Me}=Ke;if(Ve.side===wa&&Ne.layers.test(mt.layers)){const Pe=Ve.side;Ve.side=ii,Ve.needsUpdate=!0,Es(Ne,pt,mt,$t,Ve,Me),Ve.side=Pe,Ve.needsUpdate=!0,Ee=!0}}Ee===!0&&(oe.updateMultisampleRenderTarget(It),oe.updateRenderTargetMipmap(It))}O.setRenderTarget(Vt,qt,se),O.setClearColor(j,st),ie!==void 0&&(mt.viewport=ie),O.toneMapping=ue}function gi(w,tt,pt){const mt=tt.isScene===!0?tt.overrideMaterial:null;for(let at=0,It=w.length;at<It;at++){const Ft=w[at],{object:Vt,geometry:qt,group:se}=Ft;let ue=Ft.material;ue.allowOverride===!0&&mt!==null&&(ue=mt),Vt.layers.test(pt.layers)&&Es(Vt,tt,pt,qt,ue,se)}}function Es(w,tt,pt,mt,at,It){w.onBeforeRender(O,tt,pt,mt,at,It),w.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),at.onBeforeRender(O,tt,pt,mt,w,It),at.transparent===!0&&at.side===wa&&at.forceSinglePass===!1?(at.side=ii,at.needsUpdate=!0,O.renderBufferDirect(pt,tt,mt,at,w,It),at.side=ys,at.needsUpdate=!0,O.renderBufferDirect(pt,tt,mt,at,w,It),at.side=wa):O.renderBufferDirect(pt,tt,mt,at,w,It),w.onAfterRender(O,tt,pt,mt,at,It)}function Vi(w,tt,pt){tt.isScene!==!0&&(tt=jt);const mt=Kt.get(w),at=L.state.lights,It=L.state.shadowsArray,Ft=at.state.version,Vt=gt.getParameters(w,at.state,It,tt,pt),qt=gt.getProgramCacheKey(Vt);let se=mt.programs;mt.environment=w.isMeshStandardMaterial?tt.environment:null,mt.fog=tt.fog,mt.envMap=(w.isMeshStandardMaterial?M:z).get(w.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&w.envMap===null?tt.environmentRotation:w.envMapRotation,se===void 0&&(w.addEventListener("dispose",Qt),se=new Map,mt.programs=se);let ue=se.get(qt);if(ue!==void 0){if(mt.currentProgram===ue&&mt.lightsStateVersion===Ft)return Ul(w,Vt),ue}else Vt.uniforms=gt.getUniforms(w),w.onBeforeCompile(Vt,O),ue=gt.acquireProgram(Vt,qt),se.set(qt,ue),mt.uniforms=Vt.uniforms;const ie=mt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ie.clippingPlanes=Z.uniform),Ul(w,Vt),mt.needsLights=Ms(w),mt.lightsStateVersion=Ft,mt.needsLights&&(ie.ambientLightColor.value=at.state.ambient,ie.lightProbe.value=at.state.probe,ie.directionalLights.value=at.state.directional,ie.directionalLightShadows.value=at.state.directionalShadow,ie.spotLights.value=at.state.spot,ie.spotLightShadows.value=at.state.spotShadow,ie.rectAreaLights.value=at.state.rectArea,ie.ltc_1.value=at.state.rectAreaLTC1,ie.ltc_2.value=at.state.rectAreaLTC2,ie.pointLights.value=at.state.point,ie.pointLightShadows.value=at.state.pointShadow,ie.hemisphereLights.value=at.state.hemi,ie.directionalShadowMap.value=at.state.directionalShadowMap,ie.directionalShadowMatrix.value=at.state.directionalShadowMatrix,ie.spotShadowMap.value=at.state.spotShadowMap,ie.spotLightMatrix.value=at.state.spotLightMatrix,ie.spotLightMap.value=at.state.spotLightMap,ie.pointShadowMap.value=at.state.pointShadowMap,ie.pointShadowMatrix.value=at.state.pointShadowMatrix),mt.currentProgram=ue,mt.uniformsList=null,ue}function vo(w){if(w.uniformsList===null){const tt=w.currentProgram.getUniforms();w.uniformsList=wu.seqWithValue(tt.seq,w.uniforms)}return w.uniformsList}function Ul(w,tt){const pt=Kt.get(w);pt.outputColorSpace=tt.outputColorSpace,pt.batching=tt.batching,pt.batchingColor=tt.batchingColor,pt.instancing=tt.instancing,pt.instancingColor=tt.instancingColor,pt.instancingMorph=tt.instancingMorph,pt.skinning=tt.skinning,pt.morphTargets=tt.morphTargets,pt.morphNormals=tt.morphNormals,pt.morphColors=tt.morphColors,pt.morphTargetsCount=tt.morphTargetsCount,pt.numClippingPlanes=tt.numClippingPlanes,pt.numIntersection=tt.numClipIntersection,pt.vertexAlphas=tt.vertexAlphas,pt.vertexTangents=tt.vertexTangents,pt.toneMapping=tt.toneMapping}function Nl(w,tt,pt,mt,at){tt.isScene!==!0&&(tt=jt),oe.resetTextureUnits();const It=tt.fog,Ft=mt.isMeshStandardMaterial?tt.environment:null,Vt=C===null?O.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ho,qt=(mt.isMeshStandardMaterial?M:z).get(mt.envMap||Ft),se=mt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,ue=!!pt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),ie=!!pt.morphAttributes.position,Ee=!!pt.morphAttributes.normal,Le=!!pt.morphAttributes.color;let Ze=vs;mt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ze=O.toneMapping);const Ke=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Ne=Ke!==void 0?Ke.length:0,$t=Kt.get(mt),Ve=L.state.lights;if(ut===!0&&(Rt===!0||w!==k)){const Mn=w===k&&mt.id===q;Z.setState(mt,w,Mn)}let Me=!1;mt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ve.state.version||$t.outputColorSpace!==Vt||at.isBatchedMesh&&$t.batching===!1||!at.isBatchedMesh&&$t.batching===!0||at.isBatchedMesh&&$t.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&$t.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&$t.instancing===!1||!at.isInstancedMesh&&$t.instancing===!0||at.isSkinnedMesh&&$t.skinning===!1||!at.isSkinnedMesh&&$t.skinning===!0||at.isInstancedMesh&&$t.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&$t.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&$t.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&$t.instancingMorph===!1&&at.morphTexture!==null||$t.envMap!==qt||mt.fog===!0&&$t.fog!==It||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Z.numPlanes||$t.numIntersection!==Z.numIntersection)||$t.vertexAlphas!==se||$t.vertexTangents!==ue||$t.morphTargets!==ie||$t.morphNormals!==Ee||$t.morphColors!==Le||$t.toneMapping!==Ze||$t.morphTargetsCount!==Ne)&&(Me=!0):(Me=!0,$t.__version=mt.version);let Pe=$t.currentProgram;Me===!0&&(Pe=Vi(mt,tt,at));let ra=!1,In=!1,Ia=!1;const Fe=Pe.getUniforms(),cn=$t.uniforms;if(kt.useProgram(Pe.program)&&(ra=!0,In=!0,Ia=!0),mt.id!==q&&(q=mt.id,In=!0),ra||k!==w){kt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Fe.setValue(X,"projectionMatrix",w.projectionMatrix),Fe.setValue(X,"viewMatrix",w.matrixWorldInverse);const Dn=Fe.map.cameraPosition;Dn!==void 0&&Dn.setValue(X,Pt.setFromMatrixPosition(w.matrixWorld)),ne.logarithmicDepthBuffer&&Fe.setValue(X,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&Fe.setValue(X,"isOrthographic",w.isOrthographicCamera===!0),k!==w&&(k=w,In=!0,Ia=!0)}if(at.isSkinnedMesh){Fe.setOptional(X,at,"bindMatrix"),Fe.setOptional(X,at,"bindMatrixInverse");const Mn=at.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Fe.setValue(X,"boneTexture",Mn.boneTexture,oe))}at.isBatchedMesh&&(Fe.setOptional(X,at,"batchingTexture"),Fe.setValue(X,"batchingTexture",at._matricesTexture,oe),Fe.setOptional(X,at,"batchingIdTexture"),Fe.setValue(X,"batchingIdTexture",at._indirectTexture,oe),Fe.setOptional(X,at,"batchingColorTexture"),at._colorsTexture!==null&&Fe.setValue(X,"batchingColorTexture",at._colorsTexture,oe));const Zn=pt.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&Lt.update(at,pt,Pe),(In||$t.receiveShadow!==at.receiveShadow)&&($t.receiveShadow=at.receiveShadow,Fe.setValue(X,"receiveShadow",at.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(cn.envMap.value=qt,cn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&tt.environment!==null&&(cn.envMapIntensity.value=tt.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=v2()),In&&(Fe.setValue(X,"toneMappingExposure",O.toneMappingExposure),$t.needsLights&&yo(cn,Ia),It&&mt.fog===!0&&Zt.refreshFogUniforms(cn,It),Zt.refreshMaterialUniforms(cn,mt,vt,_t,L.state.transmissionRenderTarget[w.id]),wu.upload(X,vo($t),cn,oe)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(wu.upload(X,vo($t),cn,oe),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&Fe.setValue(X,"center",at.center),Fe.setValue(X,"modelViewMatrix",at.modelViewMatrix),Fe.setValue(X,"normalMatrix",at.normalMatrix),Fe.setValue(X,"modelMatrix",at.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){const Mn=mt.uniformsGroups;for(let Dn=0,So=Mn.length;Dn<So;Dn++){const ye=Mn[Dn];Dt.update(ye,Pe),Dt.bind(ye,Pe)}}return Pe}function yo(w,tt){w.ambientLightColor.needsUpdate=tt,w.lightProbe.needsUpdate=tt,w.directionalLights.needsUpdate=tt,w.directionalLightShadows.needsUpdate=tt,w.pointLights.needsUpdate=tt,w.pointLightShadows.needsUpdate=tt,w.spotLights.needsUpdate=tt,w.spotLightShadows.needsUpdate=tt,w.rectAreaLights.needsUpdate=tt,w.hemisphereLights.needsUpdate=tt}function Ms(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,tt,pt){const mt=Kt.get(w);mt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),Kt.get(w.texture).__webglTexture=tt,Kt.get(w.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:pt,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,tt){const pt=Kt.get(w);pt.__webglFramebuffer=tt,pt.__useDefaultFramebuffer=tt===void 0};const Vu=X.createFramebuffer();this.setRenderTarget=function(w,tt=0,pt=0){C=w,W=tt,A=pt;let mt=!0,at=null,It=!1,Ft=!1;if(w){const qt=Kt.get(w);if(qt.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(X.FRAMEBUFFER,null),mt=!1;else if(qt.__webglFramebuffer===void 0)oe.setupRenderTarget(w);else if(qt.__hasExternalTextures)oe.rebindTextures(w,Kt.get(w.texture).__webglTexture,Kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ie=w.depthTexture;if(qt.__boundDepthTexture!==ie){if(ie!==null&&Kt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(w)}}const se=w.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ft=!0);const ue=Kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ue[tt])?at=ue[tt][pt]:at=ue[tt],It=!0):w.samples>0&&oe.useMultisampledRTT(w)===!1?at=Kt.get(w).__webglMultisampledFramebuffer:Array.isArray(ue)?at=ue[pt]:at=ue,ht.copy(w.viewport),yt.copy(w.scissor),nt=w.scissorTest}else ht.copy(be).multiplyScalar(vt).floor(),yt.copy(G).multiplyScalar(vt).floor(),nt=xt;if(pt!==0&&(at=Vu),kt.bindFramebuffer(X.FRAMEBUFFER,at)&&mt&&kt.drawBuffers(w,at),kt.viewport(ht),kt.scissor(yt),kt.setScissorTest(nt),It){const qt=Kt.get(w.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+tt,qt.__webglTexture,pt)}else if(Ft){const qt=tt;for(let se=0;se<w.textures.length;se++){const ue=Kt.get(w.textures[se]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+se,ue.__webglTexture,pt,qt)}}else if(w!==null&&pt!==0){const qt=Kt.get(w.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,qt.__webglTexture,pt)}q=-1},this.readRenderTargetPixels=function(w,tt,pt,mt,at,It,Ft,Vt=0){if(!(w&&w.isWebGLRenderTarget)){dn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt){kt.bindFramebuffer(X.FRAMEBUFFER,qt);try{const se=w.textures[Vt],ue=se.format,ie=se.type;if(!ne.textureFormatReadable(ue)){dn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(ie)){dn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=w.width-mt&&pt>=0&&pt<=w.height-at&&(w.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Vt),X.readPixels(tt,pt,mt,at,Ht.convert(ue),Ht.convert(ie),It))}finally{const se=C!==null?Kt.get(C).__webglFramebuffer:null;kt.bindFramebuffer(X.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(w,tt,pt,mt,at,It,Ft,Vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt)if(tt>=0&&tt<=w.width-mt&&pt>=0&&pt<=w.height-at){kt.bindFramebuffer(X.FRAMEBUFFER,qt);const se=w.textures[Vt],ue=se.format,ie=se.type;if(!ne.textureFormatReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ee),X.bufferData(X.PIXEL_PACK_BUFFER,It.byteLength,X.STREAM_READ),w.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Vt),X.readPixels(tt,pt,mt,at,Ht.convert(ue),Ht.convert(ie),0);const Le=C!==null?Kt.get(C).__webglFramebuffer:null;kt.bindFramebuffer(X.FRAMEBUFFER,Le);const Ze=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await kE(X,Ze,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ee),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,It),X.deleteBuffer(Ee),X.deleteSync(Ze),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,tt=null,pt=0){const mt=Math.pow(2,-pt),at=Math.floor(w.image.width*mt),It=Math.floor(w.image.height*mt),Ft=tt!==null?tt.x:0,Vt=tt!==null?tt.y:0;oe.setTexture2D(w,0),X.copyTexSubImage2D(X.TEXTURE_2D,pt,0,0,Ft,Vt,at,It),kt.unbindTexture()};const Ll=X.createFramebuffer(),Ol=X.createFramebuffer();this.copyTextureToTexture=function(w,tt,pt=null,mt=null,at=0,It=null){It===null&&(at!==0?(Tl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),It=at,at=0):It=0);let Ft,Vt,qt,se,ue,ie,Ee,Le,Ze;const Ke=w.isCompressedTexture?w.mipmaps[It]:w.image;if(pt!==null)Ft=pt.max.x-pt.min.x,Vt=pt.max.y-pt.min.y,qt=pt.isBox3?pt.max.z-pt.min.z:1,se=pt.min.x,ue=pt.min.y,ie=pt.isBox3?pt.min.z:0;else{const Zn=Math.pow(2,-at);Ft=Math.floor(Ke.width*Zn),Vt=Math.floor(Ke.height*Zn),w.isDataArrayTexture?qt=Ke.depth:w.isData3DTexture?qt=Math.floor(Ke.depth*Zn):qt=1,se=0,ue=0,ie=0}mt!==null?(Ee=mt.x,Le=mt.y,Ze=mt.z):(Ee=0,Le=0,Ze=0);const Ne=Ht.convert(tt.format),$t=Ht.convert(tt.type);let Ve;tt.isData3DTexture?(oe.setTexture3D(tt,0),Ve=X.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(oe.setTexture2DArray(tt,0),Ve=X.TEXTURE_2D_ARRAY):(oe.setTexture2D(tt,0),Ve=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,tt.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,tt.unpackAlignment);const Me=X.getParameter(X.UNPACK_ROW_LENGTH),Pe=X.getParameter(X.UNPACK_IMAGE_HEIGHT),ra=X.getParameter(X.UNPACK_SKIP_PIXELS),In=X.getParameter(X.UNPACK_SKIP_ROWS),Ia=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ke.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ke.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,se),X.pixelStorei(X.UNPACK_SKIP_ROWS,ue),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ie);const Fe=w.isDataArrayTexture||w.isData3DTexture,cn=tt.isDataArrayTexture||tt.isData3DTexture;if(w.isDepthTexture){const Zn=Kt.get(w),Mn=Kt.get(tt),Dn=Kt.get(Zn.__renderTarget),So=Kt.get(Mn.__renderTarget);kt.bindFramebuffer(X.READ_FRAMEBUFFER,Dn.__webglFramebuffer),kt.bindFramebuffer(X.DRAW_FRAMEBUFFER,So.__webglFramebuffer);for(let ye=0;ye<qt;ye++)Fe&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Kt.get(w).__webglTexture,at,ie+ye),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Kt.get(tt).__webglTexture,It,Ze+ye)),X.blitFramebuffer(se,ue,Ft,Vt,Ee,Le,Ft,Vt,X.DEPTH_BUFFER_BIT,X.NEAREST);kt.bindFramebuffer(X.READ_FRAMEBUFFER,null),kt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(at!==0||w.isRenderTargetTexture||Kt.has(w)){const Zn=Kt.get(w),Mn=Kt.get(tt);kt.bindFramebuffer(X.READ_FRAMEBUFFER,Ll),kt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ol);for(let Dn=0;Dn<qt;Dn++)Fe?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Zn.__webglTexture,at,ie+Dn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Zn.__webglTexture,at),cn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Mn.__webglTexture,It,Ze+Dn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Mn.__webglTexture,It),at!==0?X.blitFramebuffer(se,ue,Ft,Vt,Ee,Le,Ft,Vt,X.COLOR_BUFFER_BIT,X.NEAREST):cn?X.copyTexSubImage3D(Ve,It,Ee,Le,Ze+Dn,se,ue,Ft,Vt):X.copyTexSubImage2D(Ve,It,Ee,Le,se,ue,Ft,Vt);kt.bindFramebuffer(X.READ_FRAMEBUFFER,null),kt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else cn?w.isDataTexture||w.isData3DTexture?X.texSubImage3D(Ve,It,Ee,Le,Ze,Ft,Vt,qt,Ne,$t,Ke.data):tt.isCompressedArrayTexture?X.compressedTexSubImage3D(Ve,It,Ee,Le,Ze,Ft,Vt,qt,Ne,Ke.data):X.texSubImage3D(Ve,It,Ee,Le,Ze,Ft,Vt,qt,Ne,$t,Ke):w.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,It,Ee,Le,Ft,Vt,Ne,$t,Ke.data):w.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,It,Ee,Le,Ke.width,Ke.height,Ne,Ke.data):X.texSubImage2D(X.TEXTURE_2D,It,Ee,Le,Ft,Vt,Ne,$t,Ke);X.pixelStorei(X.UNPACK_ROW_LENGTH,Me),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pe),X.pixelStorei(X.UNPACK_SKIP_PIXELS,ra),X.pixelStorei(X.UNPACK_SKIP_ROWS,In),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ia),It===0&&tt.generateMipmaps&&X.generateMipmap(Ve),kt.unbindTexture()},this.initRenderTarget=function(w){Kt.get(w).__webglFramebuffer===void 0&&oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?oe.setTextureCube(w,0):w.isData3DTexture?oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?oe.setTexture2DArray(w,0):oe.setTexture2D(w,0),kt.unbindTexture()},this.resetState=function(){W=0,A=0,C=null,kt.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}const vv={type:"change"},em={type:"start"},ny={type:"end"},Eu=new Jp,yv=new gs,S2=Math.cos(70*YE.DEG2RAD),Sn=new dt,ni=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6;class b2 extends LM{constructor(e,i=null){super(e,i),this.state=je.NONE,this.target=new dt,this.cursor=new dt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ro.ROTATE,MIDDLE:ro.DOLLY,RIGHT:ro.PAN},this.touches={ONE:ao.ROTATE,TWO:ao.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new dt,this._lastQuaternion=new nr,this._lastTargetPosition=new dt,this._quat=new nr().setFromUnitVectors(e.up,new dt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new j_,this._sphericalDelta=new j_,this._scale=1,this._panOffset=new dt,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new dt,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M2.bind(this),this._onPointerDown=E2.bind(this),this._onPointerUp=T2.bind(this),this._onContextMenu=N2.bind(this),this._onMouseWheel=C2.bind(this),this._onKeyDown=w2.bind(this),this._onTouchStart=D2.bind(this),this._onTouchMove=U2.bind(this),this._onMouseDown=A2.bind(this),this._onMouseMove=R2.bind(this),this._interceptControlDown=L2.bind(this),this._interceptControlUp=O2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vv),this.update(),this.state=je.NONE}update(e=null){const i=this.object.position;Sn.copy(i).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=ni:r>Math.PI&&(r-=ni),l<-Math.PI?l+=ni:l>Math.PI&&(l-=ni),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=d!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const h=Sn.length();d=this._clampDistance(h*this._scale);const g=h-d;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),f=!!g}else if(this.object.isOrthographicCamera){const h=new dt(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=g!==this.object.zoom;const p=new dt(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(h),this.object.updateMatrixWorld(),d=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Eu.origin.copy(this.object.position),Eu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eu.direction))<S2?this.object.lookAt(this.target):(yv.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eu.intersectPlane(yv,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(vv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ni/60*this.autoRotateSpeed*e:ni/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){Sn.setFromMatrixColumn(i,0),Sn.multiplyScalar(-e),this._panOffset.add(Sn)}_panUp(e,i){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(i,1):(Sn.setFromMatrixColumn(i,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(e),this._panOffset.add(Sn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Sn.copy(l).sub(this.target);let f=Sn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,d=r.width,h=r.height;this._mouse.x=l/d*2-1,this._mouse.y=-(f/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/i.clientHeight),this._rotateUp(ni*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/i.clientHeight),this._rotateUp(ni*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+i.x)*.5,h=(e.pageY+i.y)*.5;this._updateZoomParameters(d,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new me,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function E2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function M2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function T2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ny),this.state=je.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function A2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ro.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=je.DOLLY;break;case ro.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=je.ROTATE}break;case ro.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(em)}function R2(o){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function C2(o){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(o.preventDefault(),this.dispatchEvent(em),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(ny))}function w2(o){this.enabled!==!1&&this._handleKeyDown(o)}function D2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case ao.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=je.TOUCH_ROTATE;break;case ao.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case ao.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=je.TOUCH_DOLLY_PAN;break;case ao.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(em)}function U2(o){switch(this._trackPointer(o),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=je.NONE}}function N2(o){this.enabled!==!1&&o.preventDefault()}function L2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Hp=()=>{};function iy(){Hp(),Hp=()=>{}}function P2(o,e,i){iy();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},l=new xM;l.background=new Ue(3423568);const f=new Ci(42,9/16,.1,100);let d;try{d=new y2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}d.setPixelRatio(Math.min(devicePixelRatio,2)),d.setSize(180,320),o.append(d.domElement);const h=new b2(f,d.domElement);h.target.set(0,1,0),h.enableDamping=!0,l.add(new RM(16777215,6713472,2.1));const g=new DM(16777215,2);g.position.set(4,7,5),l.add(g);const p=(_,P,L,U,I,O=l)=>{const N=new Oa(_,new MM({color:P}));return N.position.set(L,U,I),O.add(N),N};p(new Cl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,l.add(new NM(20,20,8884643,6712957));function v(_){const P=new vl;l.add(P),p(new zu(.25,.65,4,8),_,0,1.03,0,P),p(new tm(.24,16,12),_,0,1.72,0,P);for(const L of[-.14,.14])p(new zu(.095,.48,4,8),_,L,.37,0,P);return p(new xo(.12,.09,.1),2435382,0,1.72,.22,P),P}const m=v(8829413),y=v(14984842);p(new Iu(.65,.65,.1,32),9205348,0,.85,0),p(new Iu(.08,.12,.8,16),7234397,0,.4,0);function b(_=!0){if(m.position.set(r.a,0,r.az),y.position.set(r.b,0,r.bz),m.lookAt(y.position.x,0,y.position.z),y.lookAt(m.position.x,0,m.position.z),_){const P=r.angle*Math.PI/180,L=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(P)*L,r.height,Math.cos(P)*L),h.target.set(0,1,0),h.update()}}b();const T=document.createElement("div");T.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[_,P,L,U,I]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const O=document.createElement("label");O.textContent=P+" ";const N=document.createElement("span");N.textContent=r[_],O.append(N);const W=document.createElement("input");W.type="range",W.min=L,W.max=U,W.step=I,W.value=r[_],W.addEventListener("input",()=>{r[_]=Number(W.value),N.textContent=W.value,b(!["a","az","b","bz"].includes(_)),i()}),O.append(W),T.append(O)}o.parentElement.after(T);let R;function S(){R=requestAnimationFrame(S),h.update(),d.render(l,f)}S(),Hp=()=>{cancelAnimationFrame(R),h.dispose(),l.traverse(_=>{_.geometry?.dispose(),_.material&&_.material.dispose()}),d.dispose(),d.domElement.remove(),T.remove()}}const z2="https://www.googleapis.com/auth/drive.readonly",_l="https://www.googleapis.com/auth/drive",rn="https://www.googleapis.com/drive/v3/files",Ra="jkai020.drive.session.v1",ay="jkai020.drive.workspace.v1";function Du(){try{return JSON.parse(localStorage.getItem(ay)||"{}")}catch{return{}}}function I2(o){try{localStorage.setItem(ay,JSON.stringify({...Du(),...o}))}catch{}}const Fi={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function fn(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function Wn(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",l=await(await fn(o,rn+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(l.files.length!==1||l.nextPageToken)throw new Error("Expected one "+i+" in folder");return l.files[0].id}function Qs({token:o,id:e,video:i=!1}){const[r,l]=pe.useState(""),[f,d]=pe.useState("");return pe.useEffect(()=>{let h=!0,g="";return l(""),d(""),e&&fn(o,rn+"/"+encodeURIComponent(e)+"?alt=media").then(p=>p.blob()).then(p=>{h&&(g=URL.createObjectURL(p),l(g))}).catch(()=>{h&&d("Media access failed")}),()=>{h=!1,g&&URL.revokeObjectURL(g)}},[o,e]),e?f?H.createElement("small",null,f):r?i?H.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):H.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):H.createElement("small",null,"Loading media…"):H.createElement("small",null,"Drive backup pending")}const Sv=["characters","environments","props"];function bv(o){return o.startsWith("ENV")?"environments":o.startsWith("PRP")?"props":"characters"}async function Gp(o,e,i){if(!/^[\w-]+$/.test(e))throw new Error("Invalid folder ID");const r=[];let l="";do{const f="'"+e+"' in parents and trashed = false and mimeType = 'application/vnd.google-apps.folder'",d=new URLSearchParams({q:f,fields:"files(id,name),nextPageToken",pageSize:"100",orderBy:"name_natural"});l&&d.set("pageToken",l);const h=await(await fn(o,rn+"?"+d)).json();r.push(...(h.files||[]).filter(g=>i.test(g.name))),l=h.nextPageToken||""}while(l);if(new Set(r.map(f=>f.name)).size!==r.length)throw new Error("Duplicate production folder names");return r}async function sy(o,e,i=!1){return Promise.all(e.map(async r=>{try{const l=await Wn(o,r.id,"episode.json"),f=await(await fn(o,rn+"/"+l+"?alt=media")).json();if(f.episode_id!==r.name||typeof f.title!="string"||!f.title.trim())throw new Error("Missing title or episode identity mismatch");return{...r,title:i?typeof f.series_title=="string"?f.series_title.trim():f.title.trim():typeof f.subtitle=="string"?f.subtitle.trim():void 0}}catch(l){return{...r,titleError:String(l)}}}))}async function B2(o,e){return Promise.all(e.map(async i=>{try{const r=await(await fn(o,rn+"/"+i.id+"?fields=description")).json();if(typeof r.description=="string"&&r.description.trim())return{...i,title:r.description.trim()};const l=await Wn(o,i.id,"episodes"),f=await Gp(o,l,/^EP\d+$/);if(!f.length)return{...i,titleError:"No episodes"};const h=(await sy(o,f,!0)).find(g=>g.title);return{...i,title:h?.title,titleError:h?void 0:"No readable episode title"}}catch(r){return{...i,titleError:String(r)}}}))}function F2({token:o,onSelect:e,onClose:i}){const[r,l]=pe.useState([{id:"root",name:"My Drive"}]),[f,d]=pe.useState([]),[h,g]=pe.useState(!0),[p,v]=pe.useState(""),[m,y]=pe.useState(""),[b,T]=pe.useState(""),[R,S]=pe.useState(0),_=r[r.length-1];pe.useEffect(()=>{let L=!0;g(!0),v(""),d([]),T(""),y("");async function U(){try{const I="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),O=await(await fn(o,rn+"?"+new URLSearchParams({q:I,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();L&&(d(O.files||[]),T(O.nextPageToken||""))}catch(I){L&&v(String(I))}finally{L&&g(!1)}}return U(),()=>{L=!1}},[o,_.id,R]);async function P(){g(!0);try{const L="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),U=await(await fn(o,rn+"?"+new URLSearchParams({q:L,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",pageToken:b,supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();d(I=>[...I,...U.files]),T(U.nextPageToken||"")}catch(L){v(String(L))}finally{g(!1)}}return H.createElement("section",{style:{...Fi,marginTop:16},"aria-label":"Drive folder explorer"},H.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},H.createElement("h2",null,"Select workspace folder"),H.createElement("button",{disabled:h,onClick:i},"Close")),H.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},H.createElement("button",{disabled:h,onClick:()=>l([{id:"root",name:"My Drive"}])},"My Drive"),H.createElement("button",{disabled:h,onClick:()=>l([{id:"shared",name:"Shared with me"}])},"Shared with me"),H.createElement("button",{disabled:h||r.length===1,onClick:()=>l(L=>L.slice(0,-1))},"↑ Up")),H.createElement("p",{style:{overflowWrap:"anywhere"}},r.map(L=>L.name).join(" / ")),H.createElement("input",{"aria-label":"Filter folders",placeholder:"Filter loaded folders",value:m,onChange:L=>y(L.target.value)}),H.createElement("div",{style:{maxHeight:320,overflowY:"auto",display:"grid",gap:4,margin:"12px 0"}},f.filter(L=>L.name.toLowerCase().includes(m.toLowerCase())).map(L=>H.createElement("button",{key:L.id,disabled:h,style:{textAlign:"left",padding:12},onClick:()=>l(U=>[...U,L])},"📁 ",L.name," ›")),h&&H.createElement("p",null,"Loading folders…"),!h&&!f.length&&!p&&H.createElement("p",null,"No subfolders")),p&&H.createElement("p",{role:"alert"},p," ",H.createElement("button",{disabled:h,onClick:()=>S(L=>L+1)},"Retry")),b&&H.createElement("button",{disabled:h,onClick:P},"Load more"),H.createElement("p",null,"Select the Animation Studio folder, not an episode subfolder."),H.createElement("button",{disabled:h||_.id==="root"||_.id==="shared",onClick:()=>e(_.id)},"Use this folder"))}function H2({onEditor:o}){const[e,i]=pe.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,l]=pe.useState(()=>Du().folder||""),[f,d]=pe.useState(()=>Du().series||"SER001"),[h,g]=pe.useState(()=>Du().episode||"EP001"),[p,v]=pe.useState([]),[m,y]=pe.useState([]),[b,T]=pe.useState([]),[R,S]=pe.useState(""),[_,P]=pe.useState("characters"),[L,U]=pe.useState(!1),[I,O]=pe.useState(!1),[N,W]=pe.useState(""),[A,C]=pe.useState(null),[q,k]=pe.useState(""),[ht,yt]=pe.useState(!1),[nt,j]=pe.useState(!1),[st,it]=pe.useState(!1),[_t,vt]=pe.useState(""),[Ot,re]=pe.useState(null),[be,G]=pe.useState(""),xt=pe.useRef(void 0);pe.useEffect(()=>{const D=document.createElement("script");return D.src="https://accounts.google.com/gsi/client",D.async=!0,D.onload=()=>yt(!0),D.onerror=()=>k("Google Identity Services failed to load"),document.head.appendChild(D),()=>{D.remove(),window.clearTimeout(xt.current)}},[]),pe.useEffect(()=>{try{const D=JSON.parse(sessionStorage.getItem(Ra)||localStorage.getItem(Ra)||"null");if(!D||D.clientId!==e.trim()||typeof D.token!="string"||D.expires<=Date.now()){sessionStorage.removeItem(Ra),localStorage.removeItem(Ra);return}W(D.token),it(D.writable===!0),xt.current=window.setTimeout(()=>{et(),k("Session expired; reconnect Google Drive")},D.expires-Date.now()),r.trim()?Rt(D.token):O(!0)}catch{try{sessionStorage.removeItem(Ra),localStorage.removeItem(Ra)}catch{}}},[]);function et(){try{sessionStorage.removeItem(Ra),localStorage.removeItem(Ra)}catch{}O(!1),window.clearTimeout(xt.current),W(""),C(null),it(!1),re(null),vt("")}function ut(D=!1){k(""),U(!0),D||et();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:D?_l:z2,include_granted_scopes:D,callback:Z=>{if(U(!1),Z.error||!Z.access_token){k(Z.error||"Authorization failed");return}try{!D&&String(Z.scope||"").split(" ").includes(_l)&&G("Google returned write access; session is tab-only. Reconnect with read-only access."),(String(Z.scope||"").split(" ").includes(_l)?sessionStorage:localStorage).setItem(Ra,JSON.stringify({token:Z.access_token,expires:Date.now()+Math.max(0,(Number(Z.expires_in)||3600)-30)*1e3,clientId:e.trim(),writable:String(Z.scope||"").split(" ").includes(_l)}))}catch{}W(Z.access_token),D||(r.trim()?Rt(Z.access_token):O(!0)),it(String(Z.scope||"").split(" ").includes(_l)),window.clearTimeout(xt.current),xt.current=window.setTimeout(()=>{et(),k("Session expired; reconnect Google Drive")},Math.max(0,(Number(Z.expires_in)||3600)-30)*1e3)},error_callback:()=>{U(!1),k("Google authorization cancelled or failed")}}).requestAccessToken({prompt:D?"consent":""})}catch($){U(!1),k(String($))}}async function Rt(D=N,$=r,Z=f,V=h){j(!0),C(null),re(null),vt(""),k(""),v([]),y([]);let rt=!1;try{let Lt=$.trim().match(/\/folders\/([\w-]+)/)?.[1]||$.trim();if(!Lt){O(!0);return}if(!/^[\w-]+$/.test(Lt))throw new Error("Invalid workspace or episode ID");if((await(await fn(D,rn+"/"+encodeURIComponent(Lt)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");rt=!0,l(Lt),O(!1);const wt=await Gp(D,Lt,/^SER\d+$/);v(await B2(D,wt));const Ht=wt.find(ve=>ve.name===Z)||wt[0];if(!Ht)throw d(""),g(""),new Error("No series folders found");d(Ht.name);const F=Ht.id,Dt=await Wn(D,F,"episodes"),At=await Gp(D,Dt,/^EP\d+$/);y(await sy(D,At));const Nt=At.find(ve=>ve.name===V)||At[0];if(!Nt)throw g(""),new Error("No episode folders found");g(Nt.name);const Ct=Nt.id,Mt=await Wn(D,Ct,"episode.json"),Yt=await(await fn(D,rn+"/"+Mt+"?alt=media")).text(),Qt=JSON.parse(Yt);if(!Array.isArray(Qt.scenes)||!Array.isArray(Qt.asset_refs)||typeof Qt.title!="string")throw new Error("Invalid episode manifest");if(Qt.series_id!==Ht.name||Qt.episode_id!==Nt.name)throw new Error("Episode identity mismatch");O(!1),l(Lt),I2({folder:Lt,series:Ht.name,episode:Nt.name}),y(ve=>ve.map(de=>de.id===Ct?{...de,title:typeof Qt.subtitle=="string"?Qt.subtitle.trim():void 0,titleError:void 0}:de)),v(ve=>ve.map(de=>de.id===F&&!de.title?{...de,title:Qt.series_title||Qt.title,titleError:void 0}:de)),C(Qt),re({id:Mt,ep:Ct,series:F,original:Yt}),vt(JSON.stringify(Qt,null,2))}catch(Lt){String(Lt).includes("Drive access failed: 401")?(et(),k("Session expired; reconnect Google Drive")):(k(String(Lt)),rt||O(!0))}finally{j(!1)}}function Bt(D){const $=JSON.parse(D);if(!A||$.series_id!==A.series_id||$.episode_id!==A.episode_id||typeof $.title!="string"||!Array.isArray($.asset_refs)||!Array.isArray($.scenes)||$.asset_refs.some(Z=>!Z||typeof Z.id!="string")||$.scenes.some(Z=>!Z||typeof Z.scene_id!="string"||!Z.generation))throw new Error("Invalid manifest or episode identity mismatch");return $}async function Pt(D,$,Z,V){const rt="'"+D+"' in parents and trashed = false and name = '"+$+"'",Lt=await(await fn(N,rn+"?"+new URLSearchParams({q:rt,fields:"files(id),nextPageToken"}))).json();if(Lt.files.length||Lt.nextPageToken)throw new Error("File already exists: "+$);const zt="jkai_"+crypto.randomUUID(),wt=new Blob(["--"+zt+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify({name:$,parents:[D],description:V}),`\r
--`+zt+`\r
Content-Type: `+(Z.type||"application/octet-stream")+`\r
\r
`,Z,`\r
--`+zt+`--\r
`]),Ht=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",{method:"POST",headers:{Authorization:"Bearer "+N,"Content-Type":"multipart/related; boundary="+zt},body:wt});if(!Ht.ok)throw new Error("Upload failed: "+Ht.status);return await Ht.json()}async function Ut(D,$){const Z=await Wn(D,$,"assets"),V=[];for(const rt of Sv){const Lt=await Wn(D,Z,rt);let zt="";do{const wt="'"+Lt+"' in parents and trashed = false",Ht=new URLSearchParams({q:wt,fields:"files(id,name,description,mimeType),nextPageToken",pageSize:"100"});zt&&Ht.set("pageToken",zt);const F=await(await fn(D,rn+"?"+Ht)).json();for(const Dt of F.files||[]){const At=Dt.name.match(/^((?:CHR|ENV|PRP)\d+)_asset_v(\d+)\.(png|jpe?g|webp)$/i);At&&bv(At[1])===rt&&V.push({id:Dt.id,name:Dt.name,kind:rt,assetId:At[1],version:Number(At[2]),description:Dt.description||""})}zt=F.nextPageToken||""}while(zt)}return V}pe.useEffect(()=>{let D=!0;return T([]),S(""),N&&Ot?.series&&Ut(N,Ot.series).then($=>{D&&T($)}).catch($=>{D&&S(String($))}),()=>{D=!1}},[N,Ot?.series]);function jt(D){try{if(!st||A?.status==="approved")return;const $=Bt(_t),Z=$.asset_refs.find(rt=>rt.id===D.assetId);if(Z&&!window.confirm("Replace episode reference "+D.assetId+"?"))return;const V={id:D.assetId,version:D.version,description:D.description,file_id:D.id,kind:D.kind};$.asset_refs=Z?$.asset_refs.map(rt=>rt.id===D.assetId?V:rt):[...$.asset_refs,V],vt(JSON.stringify($,null,2)),G("Reference staged. Save manifest to apply.")}catch($){k(String($))}}async function ce(D){if(!Ot||!st||nt)return;const $=_==="characters"?"CHR":_==="environments"?"ENV":"PRP",Z=window.prompt("Asset ID",$+"001");if(!Z)return;if(!new RegExp("^"+$+"[0-9]{3,}$").test(Z)){k("Invalid asset ID");return}const V=window.prompt("Version","1");if(!V)return;const rt=Number(V);if(!Number.isSafeInteger(rt)||rt<1){k("Invalid version");return}const Lt=window.prompt("Asset description");if(Lt===null)return;const zt=D.name.split(".").pop()?.toLowerCase()||"";if(!["png","jpg","jpeg","webp"].includes(zt)||D.size>50*1024*1024){k("Image required, maximum 50 MB");return}if(window.confirm("Register "+Z+" v"+rt+" in series library?")){j(!0),k(""),G("");try{const wt=await Wn(N,await Wn(N,Ot.series,"assets"),_),Ht=Z+"_asset_v"+String(rt).padStart(3,"0")+"."+zt;if((await Ut(N,Ot.series)).some(Nt=>Nt.assetId===Z&&Nt.version===rt))throw new Error("Asset version already exists");const Dt=await Pt(wt,Ht,D,Lt),At=await(await fn(N,rn+"/"+Dt.id+"?fields=id,size,parents")).json();if(Number(At.size)!==D.size||!At.parents?.includes(wt))throw new Error("Asset verification failed");T(await Ut(N,Ot.series)),G("Asset registered in series library. Attach it to the episode if needed.")}catch(wt){k(String(wt))}finally{j(!1)}}}async function Ie(D,$,Z){const V="'"+D+"' in parents and trashed = false and name = '"+$+"'",rt=await(await fn(N,rn+"?"+new URLSearchParams({q:V,fields:"files(id,mimeType),nextPageToken"}))).json();if(rt.files.length||rt.nextPageToken)throw new Error("Already exists: "+$);const Lt=await fetch(rn+"?fields=id,name,parents",{method:"POST",headers:{Authorization:"Bearer "+N,"Content-Type":"application/json"},body:JSON.stringify({name:$,parents:[D],description:Z,mimeType:"application/vnd.google-apps.folder"})});if(!Lt.ok)throw new Error("Folder creation failed: "+Lt.status);const zt=await Lt.json();if(!zt.id||!zt.parents?.includes(D))throw new Error("Folder verification failed: "+$);return zt.id}async function X(D){if(!st||nt||!N)return;const $=r.trim().match(/\/folders\/([\w-]+)/)?.[1]||r.trim();if(!/^[\w-]+$/.test($)){k("Select a workspace first");return}if(Ot&&_t!==JSON.stringify(JSON.parse(Ot.original),null,2)&&!window.confirm("Discard unsaved manifest edits?"))return;const Z=D?window.prompt("New series ID (e.g. SER002)","SER002"):f;if(!Z)return;if(!/^SER\d{3,}$/.test(Z)){k("Use SER followed by at least three digits");return}const V=window.prompt("New episode ID (e.g. EP001)",D?"EP001":"EP002");if(!V)return;if(!/^EP\d{3,}$/.test(V)){k("Use EP followed by at least three digits");return}const rt=D?window.prompt("Series title"):null;if(D&&!rt?.trim())return;const Lt=window.prompt("Episode subtitle (optional)","");if(Lt===null)return;const zt=rt?.trim()||p.find(Ht=>Ht.name===Z)?.title||Z;if(!window.confirm("Create "+Z+"/"+V+" in Google Drive?"))return;j(!0),k(""),G("");const wt=[];try{if((await(await fn(N,rn+"/"+$+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Invalid workspace");const F=async(Qt,ve)=>{const de=await Ie(Qt,ve);return wt.push(ve),de};let Dt,At;if(D){Dt=await Ie($,Z,rt?.trim()),wt.push(Z);const Qt=await F(Dt,"assets");for(const ve of["characters","environments","props","voices"])await F(Qt,ve);At=await F(Dt,"episodes"),await Pt(Dt,"world-bible.md",new Blob([`# World bible
`],{type:"text/markdown"})),wt.push("world-bible.md")}else Dt=await Wn(N,$,Z),At=await Wn(N,Dt,"episodes");const Nt=await F(At,V);for(const Qt of["previz","shots","audio","final"])await F(Nt,Qt);await Pt(Nt,"script.md",new Blob(["# "+zt.trim()+`
`],{type:"text/markdown"})),wt.push("script.md");const Ct=JSON.stringify({series_id:Z,episode_id:V,title:zt.trim(),series_title:zt.trim(),subtitle:Lt.trim()||null,version:1,status:"draft",duration_sec:null,aspect_ratio:"9:16",fps:24,updated_at:new Date().toISOString(),drive_folder_id:Nt,asset_refs:[],scenes:[],review_notes:null},null,2),Mt=await Pt(Nt,"episode.json",new Blob([Ct],{type:"application/json"}));if(wt.push("episode.json"),await(await fn(N,rn+"/"+Mt.id+"?alt=media")).text()!==Ct)throw new Error("Manifest readback mismatch");await Rt(N,$,Z,V),G("Created and verified "+Z+"/"+V)}catch(Ht){k(String(Ht)+(wt.length?" — Partial creation retained: "+wt.join(", ")+". Inspect Drive before retrying.":""))}finally{j(!1)}}function ae(D){return D?.previz?.status==="approved"&&!!D.previz.file_id}function te(D,$){try{if(!st||nt||A?.status==="approved")return;const Z=Bt(_t),V=Z.scenes[D];if(!V||V.status==="approved"||V.generation?.status==="approved")return;const rt=V.generation||{};if($.status==="approved"){if(!ae(V)||!rt.output_file_id||rt.previz_file_id!==V.previz.file_id)throw new Error("Approved matching previz and archived video required");if(!window.confirm("Confirm you reviewed and approve this video?"))return}V.generation={...rt,...$},vt(JSON.stringify(Z,null,2))}catch(Z){k(String(Z))}}async function ne(D,$){if(!(!Ot||!st||nt||A?.status==="approved")){j(!0),k(""),G("");try{const Z=Bt(_t),V=Z.scenes[D];if(!V||V.status==="approved"||V.generation?.status==="approved"||!ae(V))throw new Error("Approved previz required; approved video is locked");const rt=JSON.parse(Ot.original).scenes.find(Nt=>Nt.scene_id===V.scene_id&&Nt.shot_id===V.shot_id);if(!ae(rt)||rt.previz.file_id!==V.previz.file_id)throw new Error("Save approved previz first");if(!/\.mp4$/i.test($.name)||$.size>50*1024*1024)throw new Error("MP4 required, maximum 50 MB");const Lt=Z.episode_id+"_"+V.scene_id+"_"+V.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(Lt))throw new Error("Invalid shot ID");const zt=V.generation||{},wt=Number(zt.version||(zt.output_file_id?1:0))+1,Ht=Lt+"_video_v"+String(wt).padStart(3,"0")+".mp4";if(!window.confirm("Archive "+Ht+"?"))return;const F=await Wn(N,Ot.ep,"shots"),Dt=await Pt(F,Ht,$),At=await(await fn(N,rn+"/"+Dt.id+"?fields=id,size,parents")).json();if(Number(At.size)!==$.size||!At.parents?.includes(F))throw new Error("Video upload verification failed");V.generation={...zt,version:wt,status:"review",output_file_id:Dt.id,previz_file_id:V.previz.file_id,history:[...Array.isArray(zt.history)?zt.history:[],...zt.output_file_id?[{...zt,history:void 0}]:[]]},vt(JSON.stringify(Z,null,2)),G("Video archived. Save storyboard to register.")}catch(Z){k(String(Z))}finally{j(!1)}}}function kt(D){try{if(!st||nt||A?.status==="approved")return;const $=Bt(_t),Z=$.scenes[D];if(!Z||Z.status==="approved"||!Z.generation?.output_file_id||!window.confirm("Start new video revision and retain previous output?"))return;const V=Z.generation;Z.generation={...V,version:V.version||1,status:"draft",request_id:null,seed:null,output_file_id:null,previz_file_id:null,review_notes:null,history:[...V.history||[],{...V,history:void 0}]},vt(JSON.stringify($,null,2))}catch($){k(String($))}}async function Be(D,$){if(!(!Ot||!st||nt||A?.status==="approved")){j(!0),k(""),G("");try{const Z=Bt(_t),V=Z.scenes[D];if(!V||V.status==="approved"||V.previz?.status==="approved")throw new Error("Approved scene or previz is locked");if(!/\.mp4$/i.test($.name)||$.size>50*1024*1024)throw new Error("MP4 required, maximum 50 MB");const rt=Z.episode_id+"_"+V.scene_id+"_"+V.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(rt))throw new Error("Invalid shot ID");const Lt=V.previz||{},zt=Number(Lt.version||0)+1,wt=rt+"_previz_v"+String(zt).padStart(3,"0")+".mp4";if(!window.confirm("Archive "+wt+"?"))return;const Ht=await Wn(N,Ot.ep,"previz"),F=await Pt(Ht,wt,$),Dt=await(await fn(N,rn+"/"+F.id+"?fields=id,size,parents")).json();if(Number(Dt.size)!==$.size||!Dt.parents?.includes(Ht))throw new Error("Previz upload verification failed");V.previz={...Lt,version:zt,status:"review",file_id:F.id,review_notes:null,history:[...Array.isArray(Lt.history)?Lt.history:[],...Lt.file_id?[{...Lt,history:void 0}]:[]]},vt(JSON.stringify(Z,null,2)),G("Previz archived. Save storyboard to register.")}catch(Z){k(String(Z))}finally{j(!1)}}}function Kt(D,$){try{if(!st||nt||A?.status==="approved")return;const Z=Bt(_t),V=Z.scenes[D];if(!V||V.status==="approved"||V.previz?.status==="approved")return;const rt=V.previz||{project_id:null,revision_id:null,artifact_id:null,file_id:null,version:0,status:"draft"};if($.status==="approved"&&(!rt.file_id||!rt.project_id||!rt.revision_id||!rt.artifact_id))throw new Error("Archive MP4 and enter Sceneplane project, revision and artifact IDs before approval");if($.status==="approved"&&!window.confirm("Confirm you reviewed the archived previz and approve it?"))return;V.previz={...rt,...$},vt(JSON.stringify(Z,null,2))}catch(Z){k(String(Z))}}function oe(D){try{if(!st||nt||A?.status==="approved")return;const $=Bt(_t),Z=$.scenes[D];if(!Z||Z.status==="approved"||Z.previz?.status!=="approved"||!window.confirm("Start a new previz revision? Approved record will be retained."))return;const V=Z.previz;Z.previz={project_id:null,revision_id:null,artifact_id:null,file_id:null,version:V.version||1,status:"draft",history:[...V.history||[],{...V,history:void 0}]},vt(JSON.stringify($,null,2))}catch($){k(String($))}}function z(D,$){try{if(!st||nt||A?.status==="approved")return;const Z=Bt(_t),V=Z.scenes[D];if(!V||V.status==="approved")return;Object.assign(V,$),Z.duration_sec=Z.scenes.length?Z.scenes.reduce((rt,Lt)=>rt+Number(Lt.duration_sec||0),0):null,vt(JSON.stringify(Z,null,2))}catch(Z){k(String(Z))}}function M(){try{if(!st||nt||A?.status==="approved")return;const D=Bt(_t),$=Math.max(0,...D.scenes.map(V=>Number(String(V.scene_id).match(/^SC(\d+)$/)?.[1]||0)))+1,Z="SC"+String($).padStart(3,"0");D.scenes.push({scene_id:Z,shot_id:"SH001",version:1,status:"draft",duration_sec:5,action:"",emotion:null,camera:null,dialogue:null,continuity:null,asset_refs:[],previz:null,generation:{model:null,endpoint:null,prompt:null,seed:null,request_id:null,input_refs:[],output_file_id:null},review_notes:null}),D.duration_sec=D.scenes.reduce((V,rt)=>V+Number(rt.duration_sec||0),0),vt(JSON.stringify(D,null,2))}catch(D){k(String(D))}}function lt(D,$){try{if(!st||nt||A?.status==="approved")return;const Z=Bt(_t),V=D+$;if(V<0||V>=Z.scenes.length||Z.scenes[D].status==="approved"||Z.scenes[V].status==="approved")return;[Z.scenes[D],Z.scenes[V]]=[Z.scenes[V],Z.scenes[D]],vt(JSON.stringify(Z,null,2))}catch(Z){k(String(Z))}}let St=A?.scenes||[],Tt=!0;try{st&&A&&(St=Bt(_t).scenes)}catch{Tt=!1}async function gt(){if(!(!Ot||!st||nt)){j(!0),k(""),G("");try{const D=Bt(_t),$=await(await fn(N,rn+"/"+Ot.id+"?alt=media")).text();if($!==Ot.original)throw new Error("Manifest changed remotely; reload before saving");if(A?.status==="approved")throw new Error("Approved manifest cannot be overwritten");if(!window.confirm("Create a backup and save this episode manifest?"))return;const Z=new Date().toISOString().replace(/[^0-9]/g,"");if(await Pt(Ot.ep,"episode.backup."+Z+".json",new Blob([$],{type:"application/json"})),await(await fn(N,rn+"/"+Ot.id+"?alt=media")).text()!==$)throw new Error("Concurrent change detected; backup retained");D.version=Math.max(Number(D.version)||0,Number(JSON.parse($).version)||0)+1,D.updated_at=new Date().toISOString();const rt=JSON.stringify(D,null,2),Lt=await fetch("https://www.googleapis.com/upload/drive/v3/files/"+Ot.id+"?uploadType=media",{method:"PATCH",headers:{Authorization:"Bearer "+N,"Content-Type":"application/json"},body:rt});if(!Lt.ok)throw new Error("Save failed: "+Lt.status);const zt=await(await fn(N,rn+"/"+Ot.id+"?alt=media")).text();if(zt!==rt)throw new Error("Save readback mismatch");re({...Ot,original:zt}),C(D),y(wt=>wt.map(Ht=>Ht.id===Ot.ep?{...Ht,title:D.subtitle||void 0}:Ht)),vt(rt),G("Manifest saved and verified")}catch(D){k(String(D))}finally{j(!1)}}}async function Zt(D,$,Z){if(!(!Ot||!st||nt)){j(!0),k(""),G("");try{const V=Bt(_t),rt=D==="asset"?V.asset_refs.find(At=>At.id===A?.asset_refs[$]?.id):V.scenes.find(At=>At.scene_id===A?.scenes[$]?.scene_id&&At.shot_id===A?.scenes[$]?.shot_id);if(!rt)throw new Error("Invalid target");D==="previz"&&rt.previz;const Lt=Z.name.split(".").pop()?.toLowerCase()||"";if(D==="asset"?!["png","jpg","jpeg","webp"].includes(Lt):Lt!=="mp4")throw new Error("Unsupported file extension");const zt=D==="asset"?rt.id:rt.scene_id+"_"+rt.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(zt))throw new Error("Invalid asset ID");if(Z.size>50*1024*1024)throw new Error("Initial upload limit: 50 MB");const wt=D==="asset"?await Wn(N,await Wn(N,Ot.series,"assets"),bv(rt.id)):await Wn(N,Ot.ep,D==="shot"?"shots":"previz"),Ht=zt+"_"+D+"_v"+String(rt.version||1).padStart(3,"0")+"."+Lt;if(!window.confirm("Upload "+Ht+" to Drive?"))return;const F=await Pt(wt,Ht,Z),Dt=await(await fn(N,rn+"/"+F.id+"?fields=id,size,parents")).json();if(Number(Dt.size)!==Z.size||!Dt.parents?.includes(wt))throw new Error("Upload verification failed");D==="asset"&&(rt.file_id=F.id),vt(JSON.stringify(V,null,2)),G("Media uploaded. Save manifest to register the file ID.")}catch(V){k(String(V))}finally{j(!1)}}}return H.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},H.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},H.createElement("strong",null,"JKAI020 · Animation Studio"),H.createElement("button",{disabled:nt,onClick:o},"Local 3D sandbox")),H.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},H.createElement("h1",null,"Google Drive Studio"),H.createElement("small",null,"Workspace Seedance video · v0.13"),H.createElement("div",{style:Fi},N?H.createElement(H.Fragment,null,H.createElement("label",null,"Animation Studio folder URL or ID",H.createElement("input",{disabled:nt,value:r,onChange:D=>{l(D.target.value),C(null),re(null),vt("")}})),H.createElement("button",{disabled:nt||L,onClick:()=>O(!0)},"Browse Drive folders"),H.createElement("div",{style:{display:"flex",gap:12,flexWrap:"wrap"}},H.createElement("label",null,"Series",H.createElement("select",{disabled:nt||!p.length,value:f,onChange:D=>{Ot&&_t!==JSON.stringify(JSON.parse(Ot.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Rt(N,r,D.target.value,"")}},H.createElement("option",{value:"",disabled:!0},"Select series"),p.map(D=>H.createElement("option",{key:D.id,value:D.name},D.name,D.title?" · "+D.title:" · Title unavailable")))),H.createElement("label",null,"Episode",H.createElement("select",{disabled:nt||!m.length,value:h,onChange:D=>{Ot&&_t!==JSON.stringify(JSON.parse(Ot.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Rt(N,r,f,D.target.value)}},H.createElement("option",{value:"",disabled:!0},"Select episode"),m.map(D=>H.createElement("option",{key:D.id,value:D.name},D.name,D.title?" · "+D.title:""))))),H.createElement("button",{disabled:nt||L,onClick:()=>Rt()},nt?"Loading…":"Load / refresh production")," ",H.createElement("button",{disabled:nt,onClick:()=>{window.google.accounts.oauth2.revoke(N,()=>{}),et()}},"Disconnect")):H.createElement(H.Fragment,null,H.createElement("label",null,"Google OAuth client ID",H.createElement("input",{value:e,onChange:D=>i(D.target.value),placeholder:"…apps.googleusercontent.com"})),H.createElement("button",{disabled:L||!ht||!e.trim(),onClick:()=>ut(!1)},L?"Connecting…":"Connect Google Drive")),N&&st&&H.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},H.createElement("button",{disabled:nt||!r.trim(),onClick:()=>X(!0)},"New series + episode"),H.createElement("button",{disabled:nt||!p.some(D=>D.name===f),onClick:()=>X(!1)},"New episode")),N&&!st&&H.createElement("button",{disabled:nt,onClick:()=>ut(!0)},"Enable Drive editing"),N&&[...p,...m].some(D=>D.titleError)&&H.createElement("details",null,H.createElement("summary",null,"Title lookup diagnostics"),[...p,...m].filter(D=>D.titleError).map(D=>H.createElement("p",{key:D.id},D.name,": ",D.titleError))),H.createElement("p",null,st?"Drive editing enabled":"Read-only Drive access",". No production data bundled with this website."),be&&H.createElement("p",{role:"status"},be),q&&H.createElement("p",{role:"alert"},q)),N&&I&&H.createElement(F2,{token:N,onClose:()=>O(!1),onSelect:D=>{l(D),O(!1),Rt(N,D)}}),N&&A&&H.createElement(H.Fragment,null,H.createElement("h1",null,A.title,A.subtitle?" · "+A.subtitle:""),H.createElement("p",null,A.series_id," / ",A.episode_id," · ",A.duration_sec===null?"Duration TBD":A.duration_sec+"s"," · ",A.aspect_ratio," · ",A.status),st&&H.createElement("section",{style:Fi},H.createElement("h2",null,"Manifest Import / Save"),H.createElement("input",{type:"file",accept:".json,application/json,text/plain",disabled:nt,onChange:async D=>{try{const $=D.target.files?.[0];if($){const Z=await $.text();Bt(Z),vt(Z),k("")}}catch($){k(String($))}}}),H.createElement("textarea",{style:{width:"100%",minHeight:220,fontFamily:"monospace"},disabled:nt,value:_t,onChange:D=>vt(D.target.value)}),H.createElement("button",{disabled:nt||!Ot,onClick:gt},"Save manifest to Drive")),H.createElement("section",{style:Fi},H.createElement("h2",null,"Series asset library"),H.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},Sv.map(D=>H.createElement("button",{key:D,disabled:nt,"aria-pressed":_===D,onClick:()=>P(D)},D))),R&&H.createElement("p",{role:"alert"},R),st&&H.createElement("label",null,"Register reference image",H.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:nt,onChange:D=>{const $=D.target.files?.[0];D.target.value="",$&&ce($)}})),H.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}},b.filter(D=>D.kind===_).map(D=>H.createElement("article",{key:D.id,style:Fi},H.createElement("strong",null,D.assetId," · v",D.version),H.createElement(Qs,{token:N,id:D.id}),H.createElement("p",null,D.description),st&&H.createElement("button",{disabled:nt||A.status==="approved",onClick:()=>jt(D)},"Use in episode")))),!b.some(D=>D.kind===_)&&H.createElement("p",null,"No registered reference images in this category.")),H.createElement("h2",null,"Episode asset references"),H.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},A.asset_refs.map((D,$)=>H.createElement("article",{key:D.id,style:Fi},H.createElement("h3",null,D.id),H.createElement(Qs,{token:N,id:D.file_id}),H.createElement("p",null,D.description),st&&H.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:nt,onChange:Z=>{const V=Z.target.files?.[0];V&&Zt("asset",$,V)}})))),H.createElement("section",{style:{...Fi,marginTop:16}},H.createElement("h2",null,"Storyboard / Scene planning"),st&&H.createElement("label",null,"Episode subtitle (optional)",H.createElement("input",{disabled:nt||!Tt||A.status==="approved",value:(()=>{try{return Bt(_t).subtitle||""}catch{return A.subtitle||""}})(),onChange:D=>{try{const $=Bt(_t);$.subtitle=D.target.value||null,vt(JSON.stringify($,null,2))}catch($){k(String($))}}})),H.createElement("p",null,St.length," scenes · ",St.reduce((D,$)=>D+Number($.duration_sec||0),0),"s planned"),!Tt&&H.createElement("p",{role:"alert"},"Fix manifest JSON before editing storyboard."),st&&H.createElement("button",{disabled:nt||!Tt||A.status==="approved",onClick:M},"+ Add scene"),St.map((D,$)=>{const Z=nt||!st||!Tt||A.status==="approved"||D.status==="approved";return H.createElement("article",{key:D.scene_id+"_"+(D.shot_id||$),style:{...Fi,marginTop:12}},H.createElement("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}},H.createElement("strong",null,D.scene_id," / ",D.shot_id||"SH001"),H.createElement("small",null,D.status),st&&H.createElement(H.Fragment,null,H.createElement("button",{disabled:Z||$===0||St[$-1]?.status==="approved",onClick:()=>lt($,-1)},"↑"),H.createElement("button",{disabled:Z||$===St.length-1||St[$+1]?.status==="approved",onClick:()=>lt($,1)},"↓"))),H.createElement("label",null,"Duration (seconds)",H.createElement("input",{type:"number",min:"1",max:"600",step:"1",disabled:Z,value:D.duration_sec??"",onChange:V=>{const rt=Number(V.target.value);Number.isInteger(rt)&&rt>=1&&rt<=600&&z($,{duration_sec:rt})}})),["action","emotion","camera","dialogue","continuity","review_notes"].map(V=>H.createElement("label",{key:V,style:{display:"block",marginTop:8}},V,H.createElement("textarea",{style:{width:"100%",minHeight:48},disabled:Z,value:typeof D[V]=="string"?D[V]:D[V]==null?"":JSON.stringify(D[V]),onChange:rt=>z($,{[V]:rt.target.value})}))),H.createElement("section",{style:{...Fi,marginTop:12}},H.createElement("h3",null,"Sceneplane 3D Previz"),H.createElement("p",null,D.previz?.status||"Not reviewed"," · ",D.previz?.file_id?"MP4 archived":"MP4 required"," · v",D.previz?.version||0),H.createElement(Qs,{token:N,id:D.previz?.file_id||null,video:!0}),["project_id","revision_id","artifact_id","review_notes"].map(V=>H.createElement("label",{key:V,style:{display:"block"}},V,H.createElement("input",{disabled:Z||D.previz?.status==="approved",value:D.previz?.[V]||"",onChange:rt=>Kt($,{[V]:rt.target.value||null})}))),st&&H.createElement(H.Fragment,null,H.createElement("label",null,"Archive Sceneplane MP4",H.createElement("input",{type:"file",accept:"video/mp4",disabled:Z||D.previz?.status==="approved",onChange:V=>{const rt=V.target.files?.[0];V.target.value="",rt&&Be($,rt)}})),H.createElement("button",{disabled:Z||!D.previz?.file_id||D.previz?.status==="approved",onClick:()=>Kt($,{status:"review"})},"Review pending"),H.createElement("button",{disabled:Z||!D.previz?.file_id||D.previz?.status==="approved",onClick:()=>Kt($,{status:"approved"})},"Approve previz"),H.createElement("button",{disabled:Z||D.previz?.status!=="approved",onClick:()=>oe($)},"New revision")),D.previz?.history?.length>0&&H.createElement("details",null,H.createElement("summary",null,"Previous revisions"),D.previz.history.map((V,rt)=>H.createElement("div",{key:rt},H.createElement("p",null,"v",V.version||"?"," · ",V.status||"Unknown"),H.createElement(Qs,{token:N,id:V.file_id||null,video:!0})))),H.createElement("p",null,D.previz?.status==="approved"&&D.previz?.file_id?"Previz approved — save before rendering":"Final generation requires approved previz")),H.createElement("section",{style:{...Fi,marginTop:12}},H.createElement("h3",null,"Seedance AI video"),H.createElement("p",null,D.generation?.status||"Not reviewed"," · v",D.generation?.version||0," · ",ae(D)?"Previz ready":"Approved previz required"),H.createElement(Qs,{token:N,id:D.generation?.output_file_id||null,video:!0}),["model","endpoint","prompt","request_id","seed","review_notes"].map(V=>H.createElement("label",{key:V,style:{display:"block"}},V,H.createElement("textarea",{style:{width:"100%",minHeight:40},disabled:Z||D.generation?.status==="approved",value:D.generation?.[V]??"",onChange:rt=>te($,{[V]:V==="seed"?rt.target.value===""?null:Number(rt.target.value):rt.target.value||null})}))),st&&H.createElement(H.Fragment,null,H.createElement("label",null,"Archive generated MP4",H.createElement("input",{type:"file",accept:"video/mp4",disabled:Z||!ae(D)||D.generation?.status==="approved",onChange:V=>{const rt=V.target.files?.[0];V.target.value="",rt&&ne($,rt)}})),H.createElement("button",{disabled:Z||!ae(D)||!D.generation?.output_file_id||D.generation?.status==="approved",onClick:()=>te($,{status:"approved"})},"Approve video"),H.createElement("button",{disabled:Z||!D.generation?.output_file_id,onClick:()=>kt($)},"New video revision")),D.generation?.history?.length>0&&H.createElement("details",null,H.createElement("summary",null,"Previous video revisions"),D.generation.history.map((V,rt)=>H.createElement("div",{key:rt},H.createElement("p",null,"v",V.version||"?"," · ",V.status||"Unknown"),H.createElement(Qs,{token:N,id:V.output_file_id||null,video:!0}))))))}),st&&H.createElement("button",{disabled:nt||!Tt||A.status==="approved",onClick:gt},"Save storyboard to Drive")),H.createElement("h2",null,"Saved scene media"),H.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},A.scenes.map((D,$)=>H.createElement("article",{key:D.scene_id,style:Fi},H.createElement("h3",null,D.scene_id),H.createElement(Qs,{token:N,id:D.generation?.output_file_id||null,video:!0}),H.createElement("p",null,D.action),H.createElement("p",null,D.duration_sec,"s · ",D.status),H.createElement("p",null,D.previz?"Previz registered":"Previz missing")))))))}const G2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function V2({shot:o,onSave:e,identity:i}){const r=pe.useRef(null),l=pe.useRef({shot:o,onSave:e});return l.current={shot:o,onSave:e},pe.useEffect(()=>{const f=structuredClone(l.current.shot);return P2(r.current,f,()=>{f.blocking&&l.current.onSave({...f.blocking})}),iy},[i,o.camera]),H.createElement("div",{className:"panel"},H.createElement("div",{className:"row"},H.createElement("h2",null,"Previz Monitor"),H.createElement("small",null,"9:16 · ",o.camera)),H.createElement("div",{className:"preview"},H.createElement("div",{ref:r,style:{lineHeight:0}})),H.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function X2(){const{project:o,ei:e,si:i,hi:r,edit:l,select:f}=eE(),[d,h]=pe.useState(!0),[g,p]=pe.useState("Previz"),[v,m]=pe.useState(!0),[y,b]=pe.useState(!0),T=o.episodes[e],R=T.scenes[i],S=R.shots[r],_=U=>l(I=>Object.assign(I.episodes[e].scenes[i].shots[r],U));function P(U){const I=prompt("Name")?.trim();I&&(l(O=>{const N=O.episodes[e],W=N.scenes[i];U==="episode"&&O.episodes.push({name:I,script:"",scenes:[{name:"SC01",shots:[so()]}]}),U==="scene"&&N.scenes.push({name:I,shots:[so()]}),U==="shot"&&W.shots.push(so(I)),U==="asset"&&O.assets.push({name:I,type:"Asset"})}),U==="episode"&&f(o.episodes.length,0,0),U==="scene"&&f(e,T.scenes.length,0),U==="shot"&&f(e,i,R.shots.length))}function L(){const U=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),I=document.createElement("a");I.href=U,I.download="jkai020-project.json",I.click(),setTimeout(()=>URL.revokeObjectURL(U),1e3)}return d?H.createElement(H2,{onEditor:()=>h(!1)}):H.createElement(H.Fragment,null,H.createElement("header",null,H.createElement("div",null,H.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!v)},"☰"),H.createElement("strong",null,"JKAI020"),H.createElement("small",null,"AI Animation Studio")),H.createElement("div",null,H.createElement("button",{onClick:()=>h(!0)},"Production Dashboard"),H.createElement("span",{className:"status"},"REACT PREVIEW")," ",H.createElement("button",{onClick:()=>b(!y)},"Inspector"))),H.createElement("div",{className:"layout "+(v?"":"no-left ")+(y?"":"no-right")},v&&H.createElement("aside",{className:"left"},H.createElement("h2",null,"Production"),H.createElement("label",null,"Series",H.createElement("input",{value:o.series,onChange:U=>l(I=>{I.series=U.target.value})})),H.createElement("div",{className:"tree"},H.createElement("h3",null,"Episodes"),o.episodes.map((U,I)=>H.createElement("button",{key:I,className:e===I?"active":"",onClick:()=>f(I,0,0)},U.name)),H.createElement("button",{onClick:()=>P("episode")},"＋ Episode"),H.createElement("h3",null,"Scenes"),T.scenes.map((U,I)=>H.createElement("button",{key:I,className:"scene "+(i===I?"active":""),onClick:()=>f(e,I,0)},U.name)),H.createElement("button",{onClick:()=>P("scene")},"＋ Scene"),H.createElement("h3",null,"Shots"),R.shots.map((U,I)=>H.createElement("button",{key:I,className:"shot "+(r===I?"active":""),onClick:()=>f(e,i,I)},U.name)),H.createElement("button",{onClick:()=>P("shot")},"＋ Shot"))),H.createElement("main",null,H.createElement("div",{className:"muted"},o.series," / ",T.name," / ",R.name),H.createElement("h1",null,S.name),H.createElement("nav",null,G2.map(U=>H.createElement("button",{key:U,className:g===U?"active":"",onClick:()=>p(U)},U))),g==="Story"?H.createElement("div",{className:"panel"},H.createElement("h2",null,"Episode Script"),H.createElement("textarea",{style:{minHeight:280},value:T.script,onChange:U=>l(I=>{I.episodes[e].script=U.target.value})})):g==="Assets"?H.createElement("div",{className:"panel"},H.createElement("div",{className:"row"},H.createElement("h2",null,"Asset Library"),H.createElement("button",{onClick:()=>P("asset")},"＋ Asset")),H.createElement("div",{className:"cards"},o.assets.map((U,I)=>H.createElement("div",{className:"card",key:I},H.createElement("small",null,U.type),H.createElement("p",null,U.name))))):g==="Previz"?H.createElement(H.Fragment,null,H.createElement(V2,{shot:S,identity:e+"/"+i+"/"+r,onSave:U=>_({blocking:U})}),H.createElement("div",{className:"panel"},H.createElement("div",{className:"row"},H.createElement("h2",null,"Scene Timeline"),H.createElement("small",null,R.shots.reduce((U,I)=>U+I.duration,0)," sec")),H.createElement("div",{className:"timeline"},R.shots.map((U,I)=>H.createElement("button",{key:I,className:r===I?"active":"",onClick:()=>f(e,i,I)},U.name,H.createElement("small",null,U.duration," sec")))))):H.createElement("div",{className:"panel"},H.createElement("h2",null,g," Studio"),H.createElement("p",{className:"notice"},"연동 예정"))),y&&H.createElement("aside",{className:"right"},H.createElement("h2",null,"Shot Inspector"),H.createElement("label",null,"Shot name",H.createElement("input",{value:S.name,onChange:U=>_({name:U.target.value})})),H.createElement("label",null,"Duration (sec)",H.createElement("input",{type:"number",min:1,max:300,value:S.duration,onChange:U=>_({duration:Math.max(1,Math.min(300,Number(U.target.value)||1))})})),H.createElement("label",null,"Camera",H.createElement("select",{value:S.camera,onChange:U=>_({camera:U.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(U=>H.createElement("option",{key:U},U)))),H.createElement("label",null,"Direction",H.createElement("textarea",{value:S.direction,onChange:U=>_({direction:U.target.value})})),H.createElement("label",null,"Status",H.createElement("select",{value:S.status,onChange:U=>_({status:U.target.value})},["Draft","Review","Approved"].map(U=>H.createElement("option",{key:U},U)))),H.createElement("h3",null,"Storage"),H.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),H.createElement("button",{onClick:L},"Export project JSON"))))}jb.createRoot(document.getElementById("root")).render(H.createElement(X2,null));
