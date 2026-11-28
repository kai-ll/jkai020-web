(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();function Hb(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var dd={exports:{}},fe={};var o_;function Gb(){if(o_)return fe;o_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(H){return H===null||typeof H!="object"?null:(H=M&&H[M]||H["@@iterator"],typeof H=="function"?H:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,_={};function P(H,pt,$){this.props=H,this.context=pt,this.refs=_,this.updater=$||C}P.prototype.isReactComponent={},P.prototype.setState=function(H,pt){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,pt,"setState")},P.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function N(){}N.prototype=P.prototype;function U(H,pt,$){this.props=H,this.context=pt,this.refs=_,this.updater=$||C}var z=U.prototype=new N;z.constructor=U,E(z,P.prototype),z.isPureReactComponent=!0;var O=Array.isArray;function L(){}var Y={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function w(H,pt,$){var ot=$.ref;return{$$typeof:o,type:H,key:pt,ref:ot!==void 0?ot:null,props:$}}function X(H,pt){return w(H.type,pt,H.props)}function q(H){return typeof H=="object"&&H!==null&&H.$$typeof===o}function ft(H){var pt={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function($){return pt[$]})}var mt=/\/+/g;function nt(H,pt){return typeof H=="object"&&H!==null&&H.key!=null?ft(""+H.key):pt.toString(36)}function W(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(L,L):(H.status="pending",H.then(function(pt){H.status==="pending"&&(H.status="fulfilled",H.value=pt)},function(pt){H.status==="pending"&&(H.status="rejected",H.reason=pt)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function st(H,pt,$,ot,Et){var Ot=typeof H;(Ot==="undefined"||Ot==="boolean")&&(H=null);var wt=!1;if(H===null)wt=!0;else switch(Ot){case"bigint":case"string":case"number":wt=!0;break;case"object":switch(H.$$typeof){case o:case e:wt=!0;break;case v:return wt=H._init,st(wt(H._payload),pt,$,ot,Et)}}if(wt)return Et=Et(H),wt=ot===""?"."+nt(H,0):ot,O(Et)?($="",wt!=null&&($=wt.replace(mt,"$&/")+"/"),st(Et,pt,$,"",function(le){return le})):Et!=null&&(q(Et)&&(Et=X(Et,$+(Et.key==null||H&&H.key===Et.key?"":(""+Et.key).replace(mt,"$&/")+"/")+wt)),pt.push(Et)),1;wt=0;var Tt=ot===""?".":ot+":";if(O(H))for(var qt=0;qt<H.length;qt++)ot=H[qt],Ot=Tt+nt(ot,qt),wt+=st(ot,pt,$,Ot,Et);else if(qt=A(H),typeof qt=="function")for(H=qt.call(H),qt=0;!(ot=H.next()).done;)ot=ot.value,Ot=Tt+nt(ot,qt++),wt+=st(ot,pt,$,Ot,Et);else if(Ot==="object"){if(typeof H.then=="function")return st(W(H),pt,$,ot,Et);throw pt=String(H),Error("Objects are not valid as a React child (found: "+(pt==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":pt)+"). If you meant to render a collection of children, use an array instead.")}return wt}function tt(H,pt,$){if(H==null)return H;var ot=[],Et=0;return st(H,ot,"","",function(Ot){return pt.call($,Ot,Et++)}),ot}function _t(H){if(H._status===-1){var pt=H._result,$=pt();$.then(function(ot){(H._status===0||H._status===-1)&&(H._status=1,H._result=ot,$.status===void 0&&($.status="fulfilled",$.value=ot))},function(ot){(H._status===0||H._status===-1)&&(H._status=2,H._result=ot,$.status===void 0&&($.status="rejected",$.reason=ot))}),H._status===-1&&(H._status=0,H._result=$)}if(H._status===1)return H._result.default;throw H._result}var vt=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var pt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(pt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function Ut(H){var pt=Y.T,$={};$.types=pt!==null?pt.types:null,Y.T=$;try{var ot=H(),Et=Y.S;Et!==null&&Et($,ot),typeof ot=="object"&&ot!==null&&typeof ot.then=="function"&&ot.then(L,vt)}catch(Ot){vt(Ot)}finally{pt!==null&&$.types!==null&&(pt.types=$.types),Y.T=pt}}function se(H){var pt=Y.T;if(pt!==null){var $=pt.types;$===null?pt.types=[H]:$.indexOf(H)===-1&&$.push(H)}else Ut(se.bind(null,H))}var Se={map:tt,forEach:function(H,pt,$){tt(H,function(){pt.apply(this,arguments)},$)},count:function(H){var pt=0;return tt(H,function(){pt++}),pt},toArray:function(H){return tt(H,function(pt){return pt})||[]},only:function(H){if(!q(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return fe.Activity=m,fe.Children=Se,fe.Component=P,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=U,fe.StrictMode=r,fe.Suspense=g,fe.ViewTransition=S,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Y,fe.__COMPILER_RUNTIME={__proto__:null,c:function(H){return Y.H.useMemoCache(H)}},fe.addTransitionType=se,fe.cache=function(H){return function(){return H.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(H,pt,$){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var ot=E({},H.props),Et=H.key;if(pt!=null)for(Ot in pt.key!==void 0&&(Et=""+pt.key),pt)!R.call(pt,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&pt.ref===void 0||(ot[Ot]=pt[Ot]);var Ot=arguments.length-2;if(Ot===1)ot.children=$;else if(1<Ot){for(var wt=Array(Ot),Tt=0;Tt<Ot;Tt++)wt[Tt]=arguments[Tt+2];ot.children=wt}return w(H.type,Et,ot)},fe.createContext=function(H){return H={$$typeof:h,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:f,_context:H},H},fe.createElement=function(H,pt,$){var ot,Et={},Ot=null;if(pt!=null)for(ot in pt.key!==void 0&&(Ot=""+pt.key),pt)R.call(pt,ot)&&ot!=="key"&&ot!=="__self"&&ot!=="__source"&&(Et[ot]=pt[ot]);var wt=arguments.length-2;if(wt===1)Et.children=$;else if(1<wt){for(var Tt=Array(wt),qt=0;qt<wt;qt++)Tt[qt]=arguments[qt+2];Et.children=Tt}if(H&&H.defaultProps)for(ot in wt=H.defaultProps,wt)Et[ot]===void 0&&(Et[ot]=wt[ot]);return w(H,Ot,Et)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(H){return{$$typeof:d,render:H}},fe.isValidElement=q,fe.lazy=function(H){return{$$typeof:v,_payload:{_status:-1,_result:H},_init:_t}},fe.memo=function(H,pt){return{$$typeof:p,type:H,compare:pt===void 0?null:pt}},fe.startTransition=Ut,fe.unstable_useCacheRefresh=function(){return Y.H.useCacheRefresh()},fe.use=function(H){return Y.H.use(H)},fe.useActionState=function(H,pt,$){return Y.H.useActionState(H,pt,$)},fe.useCallback=function(H,pt){return Y.H.useCallback(H,pt)},fe.useContext=function(H){return Y.H.useContext(H)},fe.useDebugValue=function(){},fe.useDeferredValue=function(H,pt){return Y.H.useDeferredValue(H,pt)},fe.useEffect=function(H,pt){return Y.H.useEffect(H,pt)},fe.useEffectEvent=function(H){return Y.H.useEffectEvent(H)},fe.useId=function(){return Y.H.useId()},fe.useImperativeHandle=function(H,pt,$){return Y.H.useImperativeHandle(H,pt,$)},fe.useInsertionEffect=function(H,pt){return Y.H.useInsertionEffect(H,pt)},fe.useLayoutEffect=function(H,pt){return Y.H.useLayoutEffect(H,pt)},fe.useMemo=function(H,pt){return Y.H.useMemo(H,pt)},fe.useOptimistic=function(H,pt){return Y.H.useOptimistic(H,pt)},fe.useReducer=function(H,pt,$){return Y.H.useReducer(H,pt,$)},fe.useRef=function(H){return Y.H.useRef(H)},fe.useState=function(H){return Y.H.useState(H)},fe.useSyncExternalStore=function(H,pt,$){return Y.H.useSyncExternalStore(H,pt,$)},fe.useTransition=function(){return Y.H.useTransition()},fe.version="19.3.1",fe}var l_;function Vp(){return l_||(l_=1,dd.exports=Gb()),dd.exports}var de=Vp();const V=Hb(de);var pd={exports:{}},cl={},md={exports:{}},gd={};var c_;function Vb(){return c_||(c_=1,(function(o){function e(W,st){var tt=W.length;W.push(st);t:for(;0<tt;){var _t=tt-1>>>1,vt=W[_t];if(0<l(vt,st))W[_t]=st,W[tt]=vt,tt=_t;else break t}}function i(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var st=W[0],tt=W.pop();if(tt!==st){W[0]=tt;t:for(var _t=0,vt=W.length,Ut=vt>>>1;_t<Ut;){var se=2*(_t+1)-1,Se=W[se],H=se+1,pt=W[H];if(0>l(Se,tt))H<vt&&0>l(pt,Se)?(W[_t]=pt,W[H]=tt,_t=H):(W[_t]=Se,W[se]=tt,_t=se);else if(H<vt&&0>l(pt,tt))W[_t]=pt,W[H]=tt,_t=H;else break t}}return st}function l(W,st){var tt=W.sortIndex-st.sortIndex;return tt!==0?tt:W.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],p=[],v=1,m=null,S=3,M=!1,A=!1,C=!1,E=!1,_=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function U(W){for(var st=i(p);st!==null;){if(st.callback===null)r(p);else if(st.startTime<=W)r(p),st.sortIndex=st.expirationTime,e(g,st);else break;st=i(p)}}function z(W){if(C=!1,U(W),!A)if(i(g)!==null)A=!0,O||(O=!0,q());else{var st=i(p);st!==null&&nt(z,st.startTime-W)}}var O=!1,L=-1,Y=5,R=-1;function w(){return E?!0:!(o.unstable_now()-R<Y)}function X(){if(E=!1,O){var W=o.unstable_now();R=W;var st=!0;try{t:{A=!1,C&&(C=!1,P(L),L=-1),M=!0;var tt=S;try{e:{for(U(W),m=i(g);m!==null&&!(m.expirationTime>W&&w());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,S=m.priorityLevel;var vt=_t(m.expirationTime<=W);if(W=o.unstable_now(),typeof vt=="function"){m.callback=vt,U(W),st=!0;break e}m===i(g)&&r(g),U(W)}else r(g);m=i(g)}if(m!==null)st=!0;else{var Ut=i(p);Ut!==null&&nt(z,Ut.startTime-W),st=!1}}break t}finally{m=null,S=tt,M=!1}st=void 0}}finally{st?q():O=!1}}}var q;if(typeof N=="function")q=function(){N(X)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,mt=ft.port2;ft.port1.onmessage=X,q=function(){mt.postMessage(null)}}else q=function(){_(X,0)};function nt(W,st){L=_(function(){W(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(W){switch(S){case 1:case 2:case 3:var st=3;break;default:st=S}var tt=S;S=st;try{return W()}finally{S=tt}},o.unstable_requestPaint=function(){E=!0},o.unstable_runWithPriority=function(W,st){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var tt=S;S=W;try{return st()}finally{S=tt}},o.unstable_scheduleCallback=function(W,st,tt){var _t=o.unstable_now();switch(typeof tt=="object"&&tt!==null?(tt=tt.delay,tt=typeof tt=="number"&&0<tt?_t+tt:_t):tt=_t,W){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=tt+vt,W={id:v++,callback:st,priorityLevel:W,startTime:tt,expirationTime:vt,sortIndex:-1},tt>_t?(W.sortIndex=tt,e(p,W),i(g)===null&&W===i(p)&&(C?(P(L),L=-1):C=!0,nt(z,tt-_t))):(W.sortIndex=vt,e(g,W),A||M||(A=!0,O||(O=!0,q()))),W},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(W){var st=S;return function(){var tt=S;S=st;try{return W.apply(this,arguments)}finally{S=tt}}}})(gd)),gd}var u_;function Xb(){return u_||(u_=1,md.exports=Vb()),md.exports}var xd={exports:{}},zn={};var f_;function kb(){if(f_)return zn;f_=1;var o=Vp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)m+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:S}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,zn.browser=function(v){return{$$typeof:f,_reason:v}},zn.createPortal=function(v,m){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,S)},zn.flushSync=function(v){var m=g.T,S=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=m,r.p=S,r.d.f()}},zn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},zn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},zn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var S=m.as,M=p(S,m.crossOrigin),A=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;S==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:C}):S==="script"&&r.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},zn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var S=p(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},zn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var S=m.as,M=p(S,m.crossOrigin);r.d.L(v,S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},zn.preloadModule=function(v,m){if(typeof v=="string")if(m){var S=p(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},zn.requestFormReset=function(v){r.d.r(v)},zn.unstable_batchedUpdates=function(v,m){return v(m)},zn.useFormState=function(v,m,S){return g.H.useFormState(v,m,S)},zn.useFormStatus=function(){return g.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var h_;function qb(){if(h_)return xd.exports;h_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xd.exports=kb(),xd.exports}var d_;function Yb(){if(d_)return cl;d_=1;var o=Xb(),e=Vp(),i=qb();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(s=c.return,s!==null){a=s;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return g(c),t;if(u===s)return g(c),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=c,s=u;else{for(var x=!1,T=c.child;T;){if(T===a){x=!0,a=c,s=u;break}if(T===s){x=!0,s=c,a=u;break}T=T.sibling}if(!x){for(T=u.child;T;){if(T===a){x=!0,a=u,s=c;break}if(T===s){x=!0,s=u,a=c;break}T=T.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,c,u))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function A(t){var n=[null,null],a=S(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,s))return!0;a=a.sibling}return!1}function E(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var _=null,P=null;function N(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function U(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(_=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var s=0,c=t;c;c=a(c))s++;c=0;for(var u=n;u;u=a(u))c++;for(;0<s-c;)t=a(t),s--;for(;0<c-s;)n=a(n),c--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,Y=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),ft=Symbol.for("react.profiler"),mt=Symbol.for("react.consumer"),nt=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),Ut=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),Se=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),pt=Symbol.for("react.recoverable"),$=Symbol.iterator;function ot(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case X:return"Fragment";case ft:return"Profiler";case q:return"StrictMode";case st:return"Suspense";case tt:return"SuspenseList";case Ut:return"Activity";case H:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case nt:return t.displayName||"Context";case mt:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Ot(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return Ot(t(n))}catch{}}return null}var wt=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},Ie=[],G=-1;function re(t){return{current:t}}function $t(t){0>G||(t.current=Ie[G],Ie[G]=null,G--)}function te(t,n){G++,Ie[G]=t.current,t.current=n}var Bt=re(null),Re=re(null),Wt=re(null),ne=re(null);function y(t,n){switch(te(Wt,n),te(Re,t),te(Bt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?gx(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=gx(n),t=xx(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}$t(Bt),te(Bt,t)}function b(){$t(Bt),$t(Re),$t(Wt)}function I(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,te(ne,t)),n=Bt.current;var a=xx(n,t.type);n!==a&&(te(Re,t),te(Bt,a))}function Q(t){Re.current===t&&($t(Bt),$t(Re)),ne.current===t&&($t(ne),Hr._currentValue=le)}var lt,at;function Dt(t){if(lt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);lt=n&&n[1]||"",at=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+lt+t+at}var Mt=!1;function Pt(t,n){if(!t||Mt)return"";Mt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var xt=function(){throw Error()};if(Object.defineProperty(xt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xt,[])}catch(It){var j=It}Reflect.construct(t,[],xt)}else{try{xt.call()}catch(It){j=It}xt=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xt=!0,new t}finally{xt&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(It){j=It}(xt=t())&&typeof xt.catch=="function"&&xt.catch(function(){})}}catch(It){if(It&&j&&typeof It.stack=="string")return[It.stack,j.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),x=u[0],T=u[1];if(x&&T){var B=x.split(`
`),K=T.split(`
`);for(c=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;c<K.length&&!K[c].includes("DetermineComponentFrameRoot");)c++;if(s===B.length||c===K.length)for(s=B.length-1,c=K.length-1;1<=s&&0<=c&&B[s]!==K[c];)c--;for(;1<=s&&0<=c;s--,c--)if(B[s]!==K[c]){if(s!==1||c!==1)do if(s--,c--,0>c||B[s]!==K[c]){var ct=`
`+B[s].replace(" at new "," at ");return t.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",t.displayName)),ct}while(1<=s&&0<=c);break}}}finally{Mt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Dt(a):""}function Ft(t,n){switch(t.tag){case 26:case 27:case 5:return Dt(t.type);case 16:return Dt("Lazy");case 13:return t.child!==n&&n!==null?Dt("Suspense Fallback"):Dt("Suspense");case 19:return Dt("SuspenseList");case 0:case 15:return Pt(t.type,!1);case 11:return Pt(t.type.render,!1);case 1:return Pt(t.type,!0);case 31:return Dt("Activity");case 30:return Dt("ViewTransition");default:return""}}function St(t){try{var n="",a=null;do n+=Ft(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var bt=Object.prototype.hasOwnProperty,Yt=o.unstable_scheduleCallback,Kt=o.unstable_cancelCallback,Gt=o.unstable_shouldYield,ie=o.unstable_requestPaint,F=o.unstable_now,Nt=o.unstable_getCurrentPriorityLevel,Rt=o.unstable_ImmediatePriority,zt=o.unstable_UserBlockingPriority,At=o.unstable_NormalPriority,yt=o.unstable_LowPriority,jt=o.unstable_IdlePriority,ue=o.log,je=o.unstable_setDisableYieldValue,Ne=null,tn=null;function fn(t){if(typeof ue=="function"&&je(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Ne,t)}catch{}}var Gn=Math.clz32?Math.clz32:aa,Cl=Math.log,wl=Math.LN2;function aa(t){return t>>>=0,t===0?32:31-(Cl(t)/wl|0)|0}var za=256,ys=262144,bs=4194304;function gi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Es(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var c=0,u=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var T=s&134217727;return T!==0?(s=T&~u,s!==0?c=gi(s):(x&=T,x!==0?c=gi(x):a||(a=T&~t,a!==0&&(c=gi(a))))):(T=s&~u,T!==0?c=gi(T):x!==0?c=gi(x):a||(a=s&~t,a!==0&&(c=gi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Gi(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function _o(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Gn(a),c=1<<s;n|=t[s],a&=~c}return n}function Dl(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ul(){var t=bs;return bs<<=1,(bs&62914560)===0&&(bs=4194304),t}function vo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ms(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Gu(t,n,a,s,c,u){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,B=t.expirationTimes,K=t.hiddenUpdates;for(a=x&~a;0<a;){var ct=31-Gn(a),xt=1<<ct;T[ct]=0,B[ct]=-1;var j=K[ct];if(j!==null)for(K[ct]=null,ct=0;ct<j.length;ct++){var rt=j[ct];rt!==null&&(rt.lane&=-536870913)}a&=~xt}s!==0&&Nl(t,s,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(x&~n))}function Nl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Gn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Ll(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Gn(a),c=1<<s;c&n|t[s]&n&&(t[s]|=n),a&=~c}}function D(t,n){var a=n&-n;return a=(a&42)!==0?1:J(a),(a&(t.suspendedLanes|n))!==0?0:a}function J(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ht(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function dt(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:t_(t.type))}function et(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var Ct=Math.random().toString(36).slice(2),Lt="__reactFiber$"+Ct,Ht="__reactProps$"+Ct,Xt="__reactContainer$"+Ct,ae="__reactEvents$"+Ct,ce="__reactListeners$"+Ct,ee="__reactHandles$"+Ct,ye="__reactResources$"+Ct,Le="__reactMarker$"+Ct,Ze="__reactLoad$"+Ct;function Ke(t){delete t[Lt],delete t[Ht],delete t[ce],delete t[ee]}function Ue(t){var n;if(n=t[Lt])return n;for(var a=t.parentNode;a;){if(n=a[Xt]||a[Lt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Ox(t);t!==null;){if(a=t[Lt])return a;t=Ox(t)}return n}t=a,a=t.parentNode}return null}function Qt(t){if(t=t[Lt]||t[Xt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ge(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function be(t){var n=t[ye];return n||(n=t[ye]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pe(t){t[Le]=!0}function sa(t){t[Ze]=void 0}var In=new Set,Ia={};function Be(t,n){ln(t,n),ln(t+"Capture",n)}function ln(t,n){for(Ia[t]=n,t=0;t<n.length;t++)In.add(n[t])}var jn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mn={},Dn={};function So(t){return bt.call(Dn,t)?!0:bt.call(Mn,t)?!1:jn.test(t)?Dn[t]=!0:(Mn[t]=!0,!1)}var _e=!1;function nm(){var t=_e;return _e=!1,t}function Ol(t,n,a){if(So(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Pl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ra(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function im(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function rS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Vu(t){if(!t._valueTracker){var n=im(t)?"checked":"value";t._valueTracker=rS(t,n,""+t[n])}}function am(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=im(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var oS=/[\n"\\]/g;function xi(t){return t.replace(oS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xu(t,n,a,s,c,u,x,T){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ii(n)):t.value!==""+ii(n)&&(t.value=""+ii(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?ku(t,ii(t.value)):ku(t,ii(n)):a!=null?ku(t,ii(a)):s!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ii(T):t.removeAttribute("name")}function sm(t,n,a,s,c,u,x,T){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Vu(t);return}a=a!=null?""+ii(a):"",n=n!=null?""+ii(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}s=s??c,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=T?t.checked:!!s,t.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Vu(t)}function ku(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,s){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ii(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,s&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function rm(t,n,a){if(n!=null&&(n=""+ii(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ii(a):""}function om(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(wt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ii(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Vu(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var lS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function lm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||lS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function cm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",_e=!0);for(var c in n)s=n[c],n.hasOwnProperty(c)&&a[c]!==s&&(lm(t,c,s),_e=!0)}else for(var u in n)n.hasOwnProperty(u)&&lm(t,u,n[u])}function qu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function zl(t){return uS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var Yu=null;function Wu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function um(t){var n=Qt(t);if(n&&(t=n.stateNode)){var a=t[Ht]||null;t:switch(t=n.stateNode,n.type){case"input":if(Xu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var c=s[Ht]||null;if(!c)throw Error(r(90));Xu(s,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&am(s)}break t;case"textarea":rm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var ju=!1;function fm(t,n,a){if(ju)return t(n,a);ju=!0;try{var s=t(n);return s}finally{if(ju=!1,(rr!==null||or!==null)&&(zc(),rr&&(n=rr,t=or,or=rr=null,um(n),t)))for(n=0;n<t.length;n++)um(t[n])}}function yo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ht]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zu=!1;if(oa)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){Zu=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{Zu=!1}var Ba=null,Ku=null,Il=null;function hm(){if(Il)return Il;var t,n=Ku,a=n.length,s,c="value"in Ba?Ba.value:Ba.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(s=1;s<=x&&n[a-s]===c[u-s];s++);return Il=c.slice(t,1<s?1-s:void 0)}function Bl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Fl(){return!0}function dm(){return!1}function Vn(t){function n(a,s,c,u,x){this._reactName=a,this._targetInst=c,this.type=s,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(u):u[T]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Fl:dm,this.isPropagationStopped=dm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fl)},persist:function(){},isPersistent:Fl}),n}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hl=Vn(Fa),Eo=L({},Fa,{view:0,detail:0}),fS=Vn(Eo),Qu,Ju,Mo,Gl=L({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Mo&&(Mo&&t.type==="mousemove"?(Qu=t.screenX-Mo.screenX,Ju=t.screenY-Mo.screenY):Ju=Qu=0,Mo=t),Qu)},movementY:function(t){return"movementY"in t?t.movementY:Ju}}),pm=Vn(Gl),hS=L({},Gl,{dataTransfer:0}),dS=Vn(hS),pS=L({},Eo,{relatedTarget:0}),$u=Vn(pS),mS=L({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),gS=Vn(mS),xS=L({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_S=Vn(xS),vS=L({},Fa,{data:0}),mm=Vn(vS),SS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ES(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=bS[t])?!!n[t]:!1}function tf(){return ES}var MS=L({},Eo,{key:function(t){if(t.key){var n=SS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Bl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?yS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(t){return t.type==="keypress"?Bl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),TS=Vn(MS),AS=L({},Gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gm=Vn(AS),RS=L({},Fa,{submitter:0}),CS=Vn(RS),wS=L({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),DS=Vn(wS),US=L({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),NS=Vn(US),LS=L({},Gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),OS=Vn(LS),PS=L({},Fa,{newState:0,oldState:0,source:0}),zS=Vn(PS),IS=[9,13,27,32],ef=oa&&"CompositionEvent"in window,To=null;oa&&"documentMode"in document&&(To=document.documentMode);var BS=oa&&"TextEvent"in window&&!To,xm=oa&&(!ef||To&&8<To&&11>=To),_m=" ",vm=!1;function Sm(t,n){switch(t){case"keyup":return IS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ym(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function FS(t,n){switch(t){case"compositionend":return ym(n);case"keypress":return n.which!==32?null:(vm=!0,_m);case"textInput":return t=n.data,t===_m&&vm?null:t;default:return null}}function HS(t,n){if(lr)return t==="compositionend"||!ef&&Sm(t,n)?(t=hm(),Il=Ku=Ba=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return xm&&n.locale!=="ko"?null:n.data;default:return null}}var GS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!GS[t.type]:n==="textarea"}function Em(t,n,a,s){rr?or?or.push(s):or=[s]:rr=s,n=Vc(n,"onChange"),0<n.length&&(a=new Hl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Ao=null,Ro=null;function VS(t){ux(t,0)}function Vl(t){var n=Ge(t);if(am(n))return t}function Mm(t,n){if(t==="change")return n}var Tm=!1;if(oa){var nf;if(oa){var af="oninput"in document;if(!af){var Am=document.createElement("div");Am.setAttribute("oninput","return;"),af=typeof Am.oninput=="function"}nf=af}else nf=!1;Tm=nf&&(!document.documentMode||9<document.documentMode)}function Rm(){Ao&&(Ao.detachEvent("onpropertychange",Cm),Ro=Ao=null)}function Cm(t){if(t.propertyName==="value"&&Vl(Ro)){var n=[];Em(n,Ro,t,Wu(t)),fm(VS,n)}}function XS(t,n,a){t==="focusin"?(Rm(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",Cm)):t==="focusout"&&Rm()}function kS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Vl(Ro)}function qS(t,n){if(t==="click")return Vl(n)}function YS(t,n){if(t==="input"||t==="change")return Vl(n)}function WS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:WS;function Co(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var c=a[s];if(!bt.call(n,c)||!ai(t[c],n[c]))return!1}return!0}function sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function wm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dm(t,n){var a=wm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=wm(a)}}function Um(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Um(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Nm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=sf(t.document)}return n}function rf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var jS=oa&&"documentMode"in document&&11>=document.documentMode,cr=null,of=null,wo=null,lf=!1;function Lm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||cr==null||cr!==sf(s)||(s=cr,"selectionStart"in s&&rf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),wo&&Co(wo,s)||(wo=s,s=Vc(of,"onSelect"),0<s.length&&(n=new Hl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=cr)))}function Ts(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ur={animationend:Ts("Animation","AnimationEnd"),animationiteration:Ts("Animation","AnimationIteration"),animationstart:Ts("Animation","AnimationStart"),transitionrun:Ts("Transition","TransitionRun"),transitionstart:Ts("Transition","TransitionStart"),transitioncancel:Ts("Transition","TransitionCancel"),transitionend:Ts("Transition","TransitionEnd")},cf={},Om={};oa&&(Om=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function As(t){if(cf[t])return cf[t];if(!ur[t])return t;var n=ur[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Om)return cf[t]=n[a];return t}var Pm=As("animationend"),zm=As("animationiteration"),Im=As("animationstart"),ZS=As("transitionrun"),KS=As("transitionstart"),QS=As("transitioncancel"),Bm=As("transitionend"),Fm=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function Di(t,n){Fm.set(t,n),Be(n,[t])}var JS=0;function la(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Oi.identifierPrefix;var a=JS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Hm(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var s=0;s<a.length;s++){var c=t[a[s]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ca(t,n){return t=Hm(t),n=Hm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},_i=[],fr=0,ff=0;function kl(){for(var t=fr,n=ff=fr=0;n<t;){var a=_i[n];_i[n++]=null;var s=_i[n];_i[n++]=null;var c=_i[n];_i[n++]=null;var u=_i[n];if(_i[n++]=null,s!==null&&c!==null){var x=s.pending;x===null?c.next=c:(c.next=x.next,x.next=c),s.pending=c}u!==0&&Gm(a,c,u)}}function ql(t,n,a,s){_i[fr++]=t,_i[fr++]=n,_i[fr++]=a,_i[fr++]=s,ff|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function hf(t,n,a,s){return ql(t,n,a,s),Yl(t)}function Rs(t,n){return ql(t,null,null,n),Yl(t)}function Gm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Gn(a),t=u.hiddenUpdates,s=t[c],s===null?t[c]=[n]:s.push(n),n.lane=a|536870912),u):null}function Yl(t){if(50<Qo)throw Qo=0,Pc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function $S(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,s){return new $S(t,n,a,s)}function df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Vm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,s,c,u){var x=0;if(s=t,typeof s=="function")df(s)&&(x=1);else if(typeof s=="string")x=Rb(t,a,Bt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Ut:return t=Zn(31,a,n,c),t.elementType=Ut,t.lanes=u,t;case X:return Cs(a.children,c,u,n);case q:x=8,c|=24;break;case ft:return t=Zn(12,a,n,c|2),t.elementType=ft,t.lanes=u,t;case st:return t=Zn(13,a,n,c),t.elementType=st,t.lanes=u,t;case tt:return t=Zn(19,a,n,c),t.elementType=tt,t.lanes=u,t;case se:case H:return t=c|32,t=Zn(30,a,n,t),t.elementType=H,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case nt:x=10;break t;case mt:x=9;break t;case W:x=11;break t;case _t:x=14;break t;case vt:x=16,s=null;break t}x=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Zn(x,a,n,c),n.elementType=t,n.type=s,n.lanes=u,n}function Cs(t,n,a,s){return t=Zn(7,t,s,n),t.lanes=a,t}function pf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Xm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function mf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var km=new WeakMap;function vi(t,n){if(typeof t=="object"&&t!==null){var a=km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:St(n)},km.set(t,n),n)}return{value:t,source:n,stack:St(n)}}var dr=[],pr=0,jl=null,Do=0,Si=[],yi=0,Ha=null,Xi=1,ki="";function fa(t,n){dr[pr++]=Do,dr[pr++]=jl,jl=t,Do=n}function qm(t,n,a){Si[yi++]=Xi,Si[yi++]=ki,Si[yi++]=Ha,Ha=t;var s=Xi;t=ki;var c=32-Gn(s)-1;s&=~(1<<c),a+=1;var u=32-Gn(n)+c;if(30<u){var x=c-c%5;u=(s&(1<<x)-1).toString(32),s>>=x,c-=x,Xi=1<<32-Gn(n)+c|a<<c|s,ki=u+t}else Xi=1<<u|a<<c|s,ki=t}function Zl(t){t.return!==null&&(fa(t,1),qm(t,1,0))}function gf(t){for(;t===jl;)jl=dr[--pr],dr[pr]=null,Do=dr[--pr],dr[pr]=null;for(;t===Ha;)Ha=Si[--yi],Si[yi]=null,ki=Si[--yi],Si[yi]=null,Xi=Si[--yi],Si[yi]=null}function Ym(t,n){Si[yi++]=Xi,Si[yi++]=ki,Si[yi++]=Ha,Xi=n.id,ki=n.overflow,Ha=t}var Tn=null,Je=null,Ee=!1,Ga=null,bi=!1,xf=Error(r(519));function Va(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(vi(n,t)),xf}function Wm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Lt]=t,n[Ht]=s,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Te($o[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),sm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),om(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||px(n.textContent,a)?(s.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),s.onScroll!=null&&Te("scroll",n),s.onScrollEnd!=null&&Te("scrollend",n),s.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Va(t,!0)}function Kl(t){for(Tn=t.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:Tn=Tn.return}}function mr(t){if(t!==Tn)return!1;if(!Ee)return Kl(t),Ee=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Wh(t.type,t.memoizedProps)),a=!a),a&&Je&&Va(t),Kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Lx(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Lx(t)}else n===27?(n=Je,as(t.type)?(t=nd,nd=null,Je=t):Je=n):Je=Tn?Mi(t.stateNode.nextSibling):null;return!0}function ws(){Je=Tn=null,Ee=!1}function _f(){var t=Ga;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Ga=null),t}function Uo(t){Ga===null?Ga=[t]:Ga.push(t)}var vf=re(null),Ds=null,ha=null;function Xa(t,n,a){te(vf,n._currentValue),n._currentValue=a}function da(t){t._currentValue=vf.current,$t(vf)}function Ql(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Sf(t,n,a,s){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;t:for(;u!==null;){var T=u;u=c;for(var B=0;B<n.length;B++)if(T.context===n[B]){u.lanes|=a,T=u.alternate,T!==null&&(T.lanes|=a),Ql(u.return,a,t),s||(x=null);break t}u=T.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(r(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),Ql(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Ql(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Us(t,n,a,s){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var T=c.type;ai(c.pendingProps.value,x.value)||(t!==null?t.push(T):t=[T])}}else if(c===ne.current){if(x=c.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}c=c.return}return t!==null&&Sf(n,t,a,s),n.flags|=262144,t!==null}function Jl(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ns(t){Ds=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return jm(Ds,t)}function $l(t,n){return Ds===null&&Ns(t),jm(t,n)}function jm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(r(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var ty=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},ey=o.unstable_scheduleCallback,ny=o.unstable_NormalPriority,hn={$$typeof:nt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new ty,data:new Map,refCount:0}}function No(t){t.refCount--,t.refCount===0&&ey(ny,function(){t.controller.abort()})}function Zm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Lo=null;function iy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,bf=0,Ls=0,gr=null;function ay(t,n){if(Oo===null){var a=Oo=[];bf=0,Ls=Bh(),gr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return bf++,n.then(Km,Km),n}function Km(){if(--bf===0&&(Lo=null,Oo!==null)){gr!==null&&(gr.status="fulfilled");var t=Oo;Oo=null,Ls=0,gr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sy(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(s.status="rejected",s.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),s}var Qm=Tt.S;Tt.S=function(t,n){if(Xg=F(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ay(t,n),Lo!==null)for(var a=Or;a!==null;)Zm(a,Lo),a=a.next;if(a=t.types,a!==null){for(var s=Or;s!==null;)Zm(s,a),s=s.next;if(Ls!==0){s=Lo,s===null&&(s=Lo=[]);for(var c=0;c<a.length;c++){var u=a[c];s.indexOf(u)===-1&&s.push(u)}}}Qm!==null&&Qm(t,n)};var Os=re(null);function Ef(){var t=Os.current;return t!==null?t:Qe.pooledCache}function tc(t,n){n===null?te(Os,Os.current):te(Os,n.pool)}function Jm(){var t=Ef();return t===null?null:{parent:hn._currentValue,pool:t}}var xr=Error(r(460)),Mf=Error(r(474)),ec=Error(r(542)),nc={then:function(){}};function $m(t){return t=t.status,t==="fulfilled"||t==="rejected"}function t0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,n0(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=s}},function(s){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,n0(t),t}throw zs=n,xr}}function Ps(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(zs=a,xr):a}}var zs=null;function e0(){if(zs===null)throw Error(r(459));var t=zs;return zs=null,t}function n0(t){if(t===xr||t===ec)throw Error(r(483))}var _r=null,Po=0;function ic(t){var n=Po;return Po+=1,_r===null&&(_r=[]),t0(_r,t,n)}function ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ac(t,n){throw n.$$typeof===Y?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function i0(t){function n(Z,k){if(t){var it=Z.deletions;it===null?(Z.deletions=[k],Z.flags|=16):it.push(k)}}function a(Z,k){if(!t)return null;for(;k!==null;)n(Z,k),k=k.sibling;return null}function s(Z){for(var k=new Map;Z!==null;)Z.key===null?k.set(Z.index,Z):k.set(Z.key,Z),Z=Z.sibling;return k}function c(Z,k){return Z=ua(Z,k),Z.index=0,Z.sibling=null,Z}function u(Z,k,it){return Z.index=it,t?(it=Z.alternate,it!==null?(it=it.index,it<k?(Z.flags|=2,k):it):(Z.flags|=134217730,k)):(Z.flags|=1048576,k)}function x(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function T(Z,k,it,gt){return k===null||k.tag!==6?(k=pf(it,Z.mode,gt),k.return=Z,k):(k=c(k,it),k.return=Z,k)}function B(Z,k,it,gt){var kt=it.type;return kt===X?(Z=ct(Z,k,it.props.children,gt,it.key),ka(Z,it),Z):k!==null&&(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===vt&&Ps(kt)===k.type)?(k=c(k,it.props),ka(k,it),k.return=Z,k):(k=Wl(it.type,it.key,it.props,null,Z.mode,gt),ka(k,it),k.return=Z,k)}function K(Z,k,it,gt){return k===null||k.tag!==4||k.stateNode.containerInfo!==it.containerInfo||k.stateNode.implementation!==it.implementation?(k=mf(it,Z.mode,gt),k.return=Z,k):(k=c(k,it.children||[]),k.return=Z,k)}function ct(Z,k,it,gt,kt){return k===null||k.tag!==7?(k=Cs(it,Z.mode,gt,kt),k.return=Z,k):(k=c(k,it),k.return=Z,k)}function xt(Z,k,it){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=pf(""+k,Z.mode,it),k.return=Z,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case R:return it=Wl(k.type,k.key,k.props,null,Z.mode,it),ka(it,k),it.return=Z,it;case w:return k=mf(k,Z.mode,it),k.return=Z,k;case vt:return k=Ps(k),xt(Z,k,it)}if(wt(k)||ot(k))return k=Cs(k,Z.mode,it,null),k.return=Z,k;if(typeof k.then=="function")return xt(Z,ic(k),it);if(k.$$typeof===nt)return xt(Z,$l(Z,k),it);ac(Z,k)}return null}function j(Z,k,it,gt){var kt=k!==null?k.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return kt!==null?null:T(Z,k,""+it,gt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case R:return it.key===kt?B(Z,k,it,gt):null;case w:return it.key===kt?K(Z,k,it,gt):null;case vt:return it=Ps(it),j(Z,k,it,gt)}if(wt(it)||ot(it))return kt!==null?null:ct(Z,k,it,gt,null);if(typeof it.then=="function")return j(Z,k,ic(it),gt);if(it.$$typeof===nt)return j(Z,k,$l(Z,it),gt);ac(Z,it)}return null}function rt(Z,k,it,gt,kt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return Z=Z.get(it)||null,T(k,Z,""+gt,kt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case R:return Z=Z.get(gt.key===null?it:gt.key)||null,B(k,Z,gt,kt);case w:return Z=Z.get(gt.key===null?it:gt.key)||null,K(k,Z,gt,kt);case vt:return gt=Ps(gt),rt(Z,k,it,gt,kt)}if(wt(gt)||ot(gt))return Z=Z.get(it)||null,ct(k,Z,gt,kt,null);if(typeof gt.then=="function")return rt(Z,k,it,ic(gt),kt);if(gt.$$typeof===nt)return rt(Z,k,it,$l(k,gt),kt);ac(k,gt)}return null}function It(Z,k,it,gt){for(var kt=null,we=null,Jt=k,oe=k=0,mn=null;Jt!==null&&oe<it.length;oe++){Jt.index>oe?(mn=Jt,Jt=null):mn=Jt.sibling;var Oe=j(Z,Jt,it[oe],gt);if(Oe===null){Jt===null&&(Jt=mn);break}t&&Jt&&Oe.alternate===null&&n(Z,Jt),k=u(Oe,k,oe),we===null?kt=Oe:we.sibling=Oe,we=Oe,Jt=mn}if(oe===it.length)return a(Z,Jt),Ee&&fa(Z,oe),kt;if(Jt===null){for(;oe<it.length;oe++)Jt=xt(Z,it[oe],gt),Jt!==null&&(k=u(Jt,k,oe),we===null?kt=Jt:we.sibling=Jt,we=Jt);return Ee&&fa(Z,oe),kt}for(Jt=s(Jt);oe<it.length;oe++)mn=rt(Jt,Z,oe,it[oe],gt),mn!==null&&(t&&(Oe=mn.alternate,Oe!==null&&Jt.delete(Oe.key===null?oe:Oe.key)),k=u(mn,k,oe),we===null?kt=mn:we.sibling=mn,we=mn);return t&&Jt.forEach(function(cs){return n(Z,cs)}),Ee&&fa(Z,oe),kt}function Zt(Z,k,it,gt){if(it==null)throw Error(r(151));for(var kt=null,we=null,Jt=k,oe=k=0,mn=null,Oe=it.next();Jt!==null&&!Oe.done;oe++,Oe=it.next()){Jt.index>oe?(mn=Jt,Jt=null):mn=Jt.sibling;var cs=j(Z,Jt,Oe.value,gt);if(cs===null){Jt===null&&(Jt=mn);break}t&&Jt&&cs.alternate===null&&n(Z,Jt),k=u(cs,k,oe),we===null?kt=cs:we.sibling=cs,we=cs,Jt=mn}if(Oe.done)return a(Z,Jt),Ee&&fa(Z,oe),kt;if(Jt===null){for(;!Oe.done;oe++,Oe=it.next())Oe=xt(Z,Oe.value,gt),Oe!==null&&(k=u(Oe,k,oe),we===null?kt=Oe:we.sibling=Oe,we=Oe);return Ee&&fa(Z,oe),kt}for(Jt=s(Jt);!Oe.done;oe++,Oe=it.next())Oe=rt(Jt,Z,oe,Oe.value,gt),Oe!==null&&(t&&(mn=Oe.alternate,mn!==null&&Jt.delete(mn.key===null?oe:mn.key)),k=u(Oe,k,oe),we===null?kt=Oe:we.sibling=Oe,we=Oe);return t&&Jt.forEach(function(Fb){return n(Z,Fb)}),Ee&&fa(Z,oe),kt}function ge(Z,k,it,gt){if(typeof it=="object"&&it!==null&&it.type===X&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case R:t:{for(var kt=it.key;k!==null;){if(k.key===kt){if(kt=it.type,kt===X){if(k.tag===7){a(Z,k.sibling),gt=c(k,it.props.children),ka(gt,it),gt.return=Z,Z=gt;break t}}else if(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===vt&&Ps(kt)===k.type){a(Z,k.sibling),gt=c(k,it.props),ka(gt,it),gt.return=Z,Z=gt;break t}a(Z,k);break}else n(Z,k);k=k.sibling}it.type===X?(gt=Cs(it.props.children,Z.mode,gt,it.key),ka(gt,it),gt.return=Z,Z=gt):(gt=Wl(it.type,it.key,it.props,null,Z.mode,gt),ka(gt,it),gt.return=Z,Z=gt)}return x(Z);case w:t:{for(kt=it.key;k!==null;){if(k.key===kt)if(k.tag===4&&k.stateNode.containerInfo===it.containerInfo&&k.stateNode.implementation===it.implementation){a(Z,k.sibling),gt=c(k,it.children||[]),gt.return=Z,Z=gt;break t}else{a(Z,k);break}else n(Z,k);k=k.sibling}gt=mf(it,Z.mode,gt),gt.return=Z,Z=gt}return x(Z);case vt:return it=Ps(it),ge(Z,k,it,gt)}if(wt(it))return It(Z,k,it,gt);if(ot(it)){if(kt=ot(it),typeof kt!="function")throw Error(r(150));return it=kt.call(it),Zt(Z,k,it,gt)}if(typeof it.then=="function")return ge(Z,k,ic(it),gt);if(it.$$typeof===nt)return ge(Z,k,$l(Z,it),gt);ac(Z,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,k!==null&&k.tag===6?(a(Z,k.sibling),gt=c(k,it),gt.return=Z,Z=gt):(a(Z,k),gt=pf(it,Z.mode,gt),gt.return=Z,Z=gt),x(Z)):a(Z,k)}return function(Z,k,it,gt){try{Po=0;var kt=ge(Z,k,it,gt);return _r=null,kt}catch(Jt){if(Jt===xr||Jt===ec)throw Jt;var we=Zn(29,Jt,null,Z.mode);return we.lanes=gt,we.return=Z,we}}}var Is=i0(!0),a0=i0(!1),qa=!1;function Tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Fe&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,n=Yl(t),Gm(t,null,a),n}return ql(t,s,n,a),Yl(t)}function zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ll(t,a)}}function Rf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Cf=!1;function Io(){if(Cf){var t=gr;if(t!==null)throw t}}function Bo(t,n,a,s){Cf=!1;var c=t.updateQueue;qa=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,T=c.shared.pending;if(T!==null){c.shared.pending=null;var B=T,K=B.next;B.next=null,x===null?u=K:x.next=K,x=B;var ct=t.alternate;ct!==null&&(ct=ct.updateQueue,T=ct.lastBaseUpdate,T!==x&&(T===null?ct.firstBaseUpdate=K:T.next=K,ct.lastBaseUpdate=B))}if(u!==null){var xt=c.baseState;x=0,ct=K=B=null,T=u;do{var j=T.lane&-536870913,rt=j!==T.lane;if(rt?(Ce&j)===j:(s&j)===j){j!==0&&j===Ls&&(Cf=!0),ct!==null&&(ct=ct.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var It=t,Zt=T;j=n;var ge=a;switch(Zt.tag){case 1:if(It=Zt.payload,typeof It=="function"){xt=It.call(ge,xt,j);break t}xt=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=Zt.payload,j=typeof It=="function"?It.call(ge,xt,j):It,j==null)break t;xt=L({},xt,j);break t;case 2:qa=!0}}j=T.callback,j!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=c.callbacks,rt===null?c.callbacks=[j]:rt.push(j))}else rt={lane:j,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ct===null?(K=ct=rt,B=xt):ct=ct.next=rt,x|=j;if(T=T.next,T===null){if(T=c.shared.pending,T===null)break;rt=T,T=rt.next,rt.next=null,c.lastBaseUpdate=rt,c.shared.pending=null}}while(!0);ct===null&&(B=xt),c.baseState=B,c.firstBaseUpdate=K,c.lastBaseUpdate=ct,u===null&&(c.shared.lanes=0),ts|=x,t.lanes=x,t.memoizedState=xt}}function s0(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function r0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)s0(a[t],n)}var ja=re(null),sc=re(0);function o0(t,n){t=_a,te(sc,t),te(ja,n),_a=t|n.baseLanes}function wf(){te(sc,_a),te(ja,ja.current)}function Df(){_a=sc.current,$t(ja),$t(sc)}var Nn=re(null),Bn=null;function Za(t){var n=t.alternate;te(Ln,Ln.current&1),te(Nn,t),Bn===null&&(n===null||ja.current!==null||n.memoizedState!==null)&&(Bn=t)}function Uf(t){te(Ln,Ln.current),te(Nn,t),Bn===null&&(Bn=t)}function l0(t){t.tag===22?(te(Ln,Ln.current),te(Nn,t),Bn===null&&(Bn=t)):Ka()}function Ka(){te(Ln,Ln.current),te(Nn,Nn.current)}function si(t){$t(Nn),Bn===t&&(Bn=null),$t(Ln)}var Ln=re(0);function Fo(t,n){te(Nn,Nn.current),te(Ln,n)}function Nf(t){$t(Ln),$t(Nn),Bn===t&&(Bn=null)}function rc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=0,me=null,qe=null,dn=null,oc=!1,vr=!1,Bs=!1,lc=0,Ho=0,Sr=null,ry=0;function an(){throw Error(r(321))}function Lf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function Of(t,n,a,s,c,u){return pa=u,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?q0:Y0,Bs=!1,u=a(s,c),Bs=!1,vr&&(u=u0(n,a,s,c)),c0(t),u}function c0(t){Tt.H=mc;var n=qe!==null&&qe.next!==null;if(pa=0,dn=qe=me=null,oc=!1,Ho=0,Sr=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&Jl(t)&&(pn=!0))}function u0(t,n,a,s){me=t;var c=0;do{if(vr&&(Sr=null),Ho=0,vr=!1,25<=c)throw Error(r(301));if(c+=1,dn=qe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Tt.H=py,u=n(a,s)}while(vr);return u}function oy(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?Go(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(me.flags|=1024),n}function Pf(){var t=lc!==0;return lc=0,t}function zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(oc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}oc=!1}pa=0,dn=qe=me=null,vr=!1,Ho=lc=0,Sr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?me.memoizedState=dn=t:dn=dn.next=t,dn}function cn(){if(qe===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=dn===null?me.memoizedState:dn.next;if(n!==null)dn=n,qe=t;else{if(t===null)throw me.alternate===null?Error(r(467)):Error(r(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},dn===null?me.memoizedState=dn=t:dn=dn.next=t}return dn}function cc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var n=Ho;return Ho+=1,Sr===null&&(Sr=[]),t=t0(Sr,t,n),n=me,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?q0:Y0),t}function uc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===pt)return;if(t.$$typeof===nt)return Un(t)}throw Error(r(438,String(t)))}function Bf(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Se;return n.index++,a}function ma(t,n){return typeof n=="function"?n(t):n}function fc(t){var n=cn();return Ff(n,qe,t)}function Ff(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=t.baseQueue,u=s.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,s.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var T=x=null,B=null,K=n,ct=!1;do{var xt=K.lane&-536870913;if(xt!==K.lane?(Ce&xt)===xt:(pa&xt)===xt){var j=K.revertLane;if(j===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),xt===Ls&&(ct=!0);else if((pa&j)===j){K=K.next,j===Ls&&(ct=!0);continue}else xt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},B===null?(T=B=xt,x=u):B=B.next=xt,me.lanes|=j,ts|=j;xt=K.action,Bs&&a(u,xt),u=K.hasEagerState?K.eagerState:a(u,xt)}else j={lane:xt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},B===null?(T=B=j,x=u):B=B.next=j,me.lanes|=xt,ts|=xt;K=K.next}while(K!==null&&K!==n);if(B===null?x=u:B.next=T,!ai(u,t.memoizedState)&&(pn=!0,ct&&(a=gr,a!==null)))throw a;t.memoizedState=u,t.baseState=x,t.baseQueue=B,s.lastRenderedState=u}return c===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Hf(t){var n=cn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=t(u,x.action),x=x.next;while(x!==c);ai(u,n.memoizedState)||(pn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function f0(t,n,a){var s=me,c=cn(),u=Ee;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!ai((qe||c).memoizedState,a);if(x&&(c.memoizedState=a,pn=!0),c=c.queue,Xf(p0.bind(null,s,c,t),[t]),t=c.getSnapshot!==n||x||dn!==null&&(dn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},d0.bind(null,s,c,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));u||(pa&127)!==0||h0(s,n,a)}return a}function h0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=cc(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function d0(t,n,a,s){n.value=a,n.getSnapshot=s,m0(n)&&g0(t)}function p0(t,n,a){return a(function(){m0(n)&&g0(t)})}function m0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function g0(t){var n=Rs(t,2);n!==null&&$n(n,t,2)}function Gf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Bs){fn(!0);try{a()}finally{fn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n}function x0(t,n,a,s){return t.baseState=a,Ff(t,qe,typeof s=="function"?s:ma)}function ly(t,n,a,s,c){if(pc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};Tt.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,_0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function _0(t,n){var a=n.action,s=n.payload,c=t.state;if(n.isTransition){var u=Tt.T,x={};x.types=u!==null?u.types:null,Tt.T=x;try{var T=a(c,s),B=Tt.S;B!==null&&B(x,T),v0(t,n,T)}catch(K){Vf(t,n,K)}finally{u!==null&&x.types!==null&&(u.types=x.types),Tt.T=u}}else try{u=a(c,s),v0(t,n,u)}catch(K){Vf(t,n,K)}}function v0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){S0(t,n,s)},function(s){return Vf(t,n,s)}):S0(t,n,a)}function S0(t,n,a){n.status="fulfilled",n.value=a,y0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,_0(t,a)))}function Vf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,y0(n),n=n.next;while(n!==s)}t.action=null}function y0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function b0(t,n){return n}function E0(t,n){if(Ee){var a=Qe.formState;if(a!==null){t:{var s=me;if(Ee){if(Je){e:{for(var c=Je,u=bi;c.nodeType!==8;){if(!u){c=null;break e}if(c=Mi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){Je=Mi(c.nextSibling),s=c.data==="F!";break t}}Va(s)}s=!1}s&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:b0,lastRenderedState:n},a.queue=s,a=V0.bind(null,me,s),s.dispatch=a,s=Gf(!1),u=jf.bind(null,me,!1,s.queue),s=Xn(),c={state:n,dispatch:null,action:t,pending:null},s.queue=c,a=ly.bind(null,me,c,u,a),c.dispatch=a,s.memoizedState=t,[n,a,!1]}function M0(t){var n=cn();return T0(n,qe,t)}function T0(t,n,a){if(n=Ff(t,n,b0)[0],t=fc(ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Go(n)}catch(x){throw x===xr?ec:x}else s=n;n=cn();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(me.flags|=2048,yr(9,{destroy:void 0},cy.bind(null,c,a),null)),[s,u,t]}function cy(t,n){t.action=n}function A0(t){var n=cn(),a=qe;if(a!==null)return T0(n,a,t);cn(),n=n.memoizedState,a=cn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function yr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=me.updateQueue,n===null&&(n=cc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function R0(){return cn().memoizedState}function hc(t,n,a,s){var c=Xn();me.flags|=t,c.memoizedState=yr(1|n,{destroy:void 0},a,s===void 0?null:s)}function dc(t,n,a,s){var c=cn();s=s===void 0?null:s;var u=c.memoizedState.inst;qe!==null&&s!==null&&Lf(s,qe.memoizedState.deps)?c.memoizedState=yr(n,u,a,s):(me.flags|=t,c.memoizedState=yr(1|n,u,a,s))}function C0(t,n){hc(8390656,8,t,n)}function Xf(t,n){dc(2048,8,t,n)}function uy(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=cc(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function w0(t){var n=cn().memoizedState;return uy({ref:n,nextImpl:t}),function(){if((Fe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function D0(t,n){return dc(4,2,t,n)}function U0(t,n){return dc(4,4,t,n)}function N0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function L0(t,n,a){a=a!=null?a.concat([t]):null,dc(4,4,N0.bind(null,n,t),a)}function kf(){}function O0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Lf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function P0(t,n){var a=cn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Lf(n,s[1]))return s[0];if(s=t(),Bs){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s}function qf(t,n,a){return a===void 0||(pa&1073741824)!==0&&(Ce&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=qg(),me.lanes|=t,ts|=t,a)}function z0(t,n,a,s){return ai(a,n)?a:ja.current!==null?(t=qf(t,a,s),ai(t,n)||(pn=!0),t):(pa&106)===0||(pa&1073741824)!==0&&(Ce&261930)===0?(pn=!0,t.memoizedState=a):(t=qg(),me.lanes|=t,ts|=t,n)}function I0(t,n,a,s,c){var u=qt.p;qt.p=u!==0&&8>u?u:8;var x=Tt.T,T={};T.types=x!==null?x.types:null,Tt.T=T,jf(t,!1,n,a);try{var B=c(),K=Tt.S;if(K!==null&&K(T,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ct=sy(B,s);Vo(t,n,ct,ci(t))}else Vo(t,n,s,ci(t))}catch(xt){Vo(t,n,{then:function(){},status:"rejected",reason:xt},ci())}finally{qt.p=u,x!==null&&T.types!==null&&(x.types=T.types),Tt.T=x}}function fy(){}function Yf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var c=B0(t).queue;I0(t,c,n,le,a===null?fy:function(){return F0(t),a(s)})}function B0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:le},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function F0(t){var n=B0(t);n.next===null&&(n=t.alternate.memoizedState),Vo(t,n.next.queue,{},ci())}function Wf(){return Un(Hr)}function H0(){return cn().memoizedState}function G0(){return cn().memoizedState}function hy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ci();t=Ya(a);var s=Wa(n,t,a);s!==null&&($n(s,n,a),zo(s,n,a)),n={cache:yf()},t.payload=n;return}n=n.return}}function dy(t,n,a){var s=ci();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pc(t)?X0(n,a):(a=hf(t,n,a,s),a!==null&&($n(a,t,s),k0(a,n,s)))}function V0(t,n,a){var s=ci();Vo(t,n,a,s)}function Vo(t,n,a,s){var c={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(pc(t))X0(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,T=u(x,a);if(c.hasEagerState=!0,c.eagerState=T,ai(T,x))return ql(t,n,c,0),Qe===null&&kl(),!1}catch{}if(a=hf(t,n,c,s),a!==null)return $n(a,t,s),k0(a,n,s),!0}return!1}function jf(t,n,a,s){if(s={lane:2,revertLane:Bh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},pc(t)){if(n)throw Error(r(479))}else n=hf(t,a,s,2),n!==null&&$n(n,t,2)}function pc(t){var n=t.alternate;return t===me||n!==null&&n===me}function X0(t,n){vr=oc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function k0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Ll(t,a)}}var mc={readContext:Un,use:uc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},q0={readContext:Un,use:uc,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Un,useEffect:C0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,hc(4194308,4,N0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return hc(4194308,4,t,n)},useInsertionEffect:function(t,n){hc(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var s=t();if(Bs){fn(!0);try{t()}finally{fn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Xn();if(a!==void 0){var c=a(n);if(Bs){fn(!0);try{a(n)}finally{fn(!1)}}}else c=n;return s.memoizedState=s.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},s.queue=t,t=t.dispatch=dy.bind(null,me,t),[s.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=Gf(t);var n=t.queue,a=V0.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(t,n){var a=Xn();return qf(a,t,n)},useTransition:function(){var t=Gf(!1);return t=I0.bind(null,me,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=me,c=Xn();if(Ee){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(Ce&127)!==0||h0(s,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,C0(p0.bind(null,s,u,t),[t]),s.flags|=2048,yr(9,{destroy:void 0},d0.bind(null,s,u,a,n),null),a},useId:function(){var t=Xn(),n=Qe.identifierPrefix;if(Ee){var a=ki,s=Xi;a=(s&~(1<<32-Gn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=lc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ry++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Wf,useFormState:E0,useActionState:E0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=jf.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:Bf,useCacheRefresh:function(){return Xn().memoizedState=hy.bind(null,me)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Y0={readContext:Un,use:uc,useCallback:O0,useContext:Un,useEffect:Xf,useImperativeHandle:L0,useInsertionEffect:D0,useLayoutEffect:U0,useMemo:P0,useReducer:fc,useRef:R0,useState:function(){return fc(ma)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return z0(a,qe.memoizedState,t,n)},useTransition:function(){var t=fc(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:f0,useId:H0,useHostTransitionStatus:Wf,useFormState:M0,useActionState:M0,useOptimistic:function(t,n){var a=cn();return x0(a,qe,t,n)},useMemoCache:Bf,useCacheRefresh:G0,useEffectEvent:w0},py={readContext:Un,use:uc,useCallback:O0,useContext:Un,useEffect:Xf,useImperativeHandle:L0,useInsertionEffect:D0,useLayoutEffect:U0,useMemo:P0,useReducer:Hf,useRef:R0,useState:function(){return Hf(ma)},useDebugValue:kf,useDeferredValue:function(t,n){var a=cn();return qe===null?qf(a,t,n):z0(a,qe.memoizedState,t,n)},useTransition:function(){var t=Hf(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:f0,useId:H0,useHostTransitionStatus:Wf,useFormState:A0,useActionState:A0,useOptimistic:function(t,n){var a=cn();return qe!==null?x0(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:G0,useEffectEvent:w0};function Zf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Kf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ci(),c=Ya(s);c.payload=n,a!=null&&(c.callback=a),n=Wa(t,c,s),n!==null&&($n(n,t,s),zo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ci(),c=Ya(s);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Wa(t,c,s),n!==null&&($n(n,t,s),zo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ci(),s=Ya(a);s.tag=2,n!=null&&(s.callback=n),n=Wa(t,s,a),n!==null&&($n(n,t,a),zo(n,t,a))}};function W0(t,n,a,s,c,u,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,x):n.prototype&&n.prototype.isPureReactComponent?!Co(a,s)||!Co(c,u):!0}function j0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Kf.enqueueReplaceState(n,n.state,null)}function Fs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Z0(t){Xl(t)}function K0(t){console.error(t)}function Q0(t){Xl(t)}function gc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function J0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Qf(t,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){gc(t,n)},a}function $0(t){return t=Ya(t),t.tag=3,t}function tg(t,n,a,s){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=s.value;t.payload=function(){return c(u)},t.callback=function(){J0(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){J0(n,a,s),typeof c!="function"&&(es===null?es=new Set([this]):es.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})})}function my(t,n,a,s,c){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Us(n,a,c,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Ic():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ph(t,s,c)),!1;case 22:return a.flags|=65536,s===nc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ph(t,s,c)),!1}throw Error(r(435,a.tag))}return Ph(t,s,c),Ic(),!1}if(Ee)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,s!==xf&&(t=Error(r(422),{cause:s}),Uo(vi(t,a)))):(s!==xf&&(n=Error(r(423),{cause:s}),Uo(vi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,s=vi(s,a),c=Qf(t.stateNode,s,c),Rf(t,c),sn!==4&&(sn=2)),!1;var u=Error(r(520),{cause:s});if(u=vi(u,a),Ko===null?Ko=[u]:Ko.push(u),sn!==4&&(sn=2),n===null)return!0;s=vi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Qf(a.stateNode,s,t),Rf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(es===null||!es.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=$0(c),tg(c,t,a,s),Rf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(r(461)),pn=!1;function vn(t,n,a,s){n.child=t===null?a0(n,null,a,s):Is(n,t.child,a,s)}function eg(t,n,a,s,c){a=a.render;var u=n.ref;if("ref"in s){var x={};for(var T in s)T!=="ref"&&(x[T]=s[T])}else x=s;return Ns(n),s=Of(t,n,a,x,u,c),T=Pf(),t!==null&&!pn?(zf(t,n,c),ga(t,n,c)):(Ee&&T&&Zl(n),n.flags|=1,vn(t,n,s,c),n.child)}function ng(t,n,a,s,c){if(t===null){var u=a.type;return typeof u=="function"&&!df(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,ig(t,n,u,s,c)):(t=Wl(a.type,null,s,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!rh(t,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(x,s)&&t.ref===n.ref)return ga(t,n,c)}return n.flags|=1,t=ua(u,s),t.ref=n.ref,t.return=n,n.child=t}function ig(t,n,a,s,c){if(t!==null){var u=t.memoizedProps;if(Co(u,s)&&t.ref===n.ref)if(pn=!1,n.pendingProps=s=u,rh(t,c))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,ga(t,n,c)}return $f(t,n,a,s,c)}function ag(t,n,a,s){var c=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,c=0;s!==null;)c=c|s.lanes|s.childLanes,s=s.sibling;s=c&~u}else s=0,n.child=null;return sg(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&tc(n,u!==null?u.cachePool:null),u!==null?o0(n,u):wf(),l0(n);else return s=n.lanes=536870912,sg(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(tc(n,u.cachePool),o0(n,u),Ka(),n.memoizedState=null):(t!==null&&tc(n,null),wf(),Ka());return vn(t,n,c,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function sg(t,n,a,s,c){var u=Ef();return u=u===null?null:{parent:hn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&tc(n,null),wf(),l0(n),t!==null&&Us(t,n,s,!0),n.childLanes=c,null}function xc(t,n){return n=_c({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function rg(t,n,a){return Is(n,t.child,null,a),t=xc(n,n.pendingProps),t.flags|=2,si(n),n.memoizedState=null,t}function gy(t,n,a){var s=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ee){if(s.mode==="hidden")return t=xc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Uf(n),(t=Je)?(t=Nx(t,bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,Tn=n,Je=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return xc(n,s)}var u=t.memoizedState;if(u!==null){var x=u.dehydrated;if(Uf(n),c)if(n.flags&256)n.flags&=-257,n=rg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||Us(t,n,a,!1),c=(a&t.childLanes)!==0,pn||c){if(ja.current===null){if(s=Qe,s!==null&&(x=D(s,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,Rs(t,x),$n(s,t,x),Jf;Ic()}n=rg(t,n,a)}else t=u.treeContext,Je=Mi(x.nextSibling),Tn=n,Ee=!0,Ga=null,bi=!1,t!==null&&Ym(n,t),n=xc(n,s),n.flags|=134221824;return n}return t=ua(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function br(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function $f(t,n,a,s,c){return Ns(n),a=Of(t,n,a,s,void 0,c),s=Pf(),t!==null&&!pn?(zf(t,n,c),ga(t,n,c)):(Ee&&s&&Zl(n),n.flags|=1,vn(t,n,a,c),n.child)}function og(t,n,a,s,c,u){return Ns(n),n.updateQueue=null,a=u0(n,s,a,c),c0(t),s=Pf(),t!==null&&!pn?(zf(t,n,u),ga(t,n,u)):(Ee&&s&&Zl(n),n.flags|=1,vn(t,n,a,u),n.child)}function lg(t,n,a,s,c){if(Ns(n),n.stateNode===null){var u=hr,x=a.contextType;typeof x=="object"&&x!==null&&(u=Un(x)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Kf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Tf(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?Un(x):hr,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Zf(n,a,x,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&Kf.enqueueReplaceState(u,u.state,null),Bo(n,s,u,c),Io(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var T=n.memoizedProps,B=Fs(a,T);u.props=B;var K=u.context,ct=a.contextType;x=hr,typeof ct=="object"&&ct!==null&&(x=Un(ct));var xt=a.getDerivedStateFromProps;ct=typeof xt=="function"||typeof u.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,ct||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(T||K!==x)&&j0(n,u,s,x),qa=!1;var j=n.memoizedState;u.state=j,Bo(n,s,u,c),Io(),K=n.memoizedState,T||j!==K||qa?(typeof xt=="function"&&(Zf(n,a,xt,s),K=n.memoizedState),(B=qa||W0(n,a,B,s,j,K,x))?(ct||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=K),u.props=s,u.state=K,u.context=x,s=B):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Af(t,n),x=n.memoizedProps,ct=Fs(a,x),u.props=ct,xt=n.pendingProps,j=u.context,K=a.contextType,B=hr,typeof K=="object"&&K!==null&&(B=Un(K)),T=a.getDerivedStateFromProps,(K=typeof T=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==xt||j!==B)&&j0(n,u,s,B),qa=!1,j=n.memoizedState,u.state=j,Bo(n,s,u,c),Io();var rt=n.memoizedState;x!==xt||j!==rt||qa||t!==null&&t.dependencies!==null&&Jl(t.dependencies)?(typeof T=="function"&&(Zf(n,a,T,s),rt=n.memoizedState),(ct=qa||W0(n,a,ct,s,j,rt,B)||t!==null&&t.dependencies!==null&&Jl(t.dependencies))?(K||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,rt,B),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,rt,B)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=rt),u.props=s,u.state=rt,u.context=B,s=ct):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,br(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Is(n,t.child,null,c),n.child=Is(n,null,a,c)):vn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=ga(t,n,c),t}function cg(t,n,a,s){return ws(),n.flags|=256,vn(t,n,a,s),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(t){return{baseLanes:t,cachePool:Jm()}}function nh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function ug(t,n,a){var s=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ee){if(c?Za(n):Ka(),(t=Je)?(t=Nx(t,bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Xm(t),a.return=n,n.child=a,Tn=n,Je=null)):t=null,t===null)throw Va(n);return ed(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,c?(Ka(),c=n.mode,u=_c({mode:"hidden",children:u},c),s=Cs(s,c,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=eh(a),s.childLanes=nh(t,x,a),n.memoizedState=th,Xo(null,s)):(Za(n),ih(n,u))}var T=t.memoizedState;if(T!==null){var B=T.dehydrated;if(B!==null)return xy(t,n,u,x,s,B,T,a)}return c?(Ka(),c=s.fallback,u=n.mode,T=t.child,B=T.sibling,s=ua(T,{mode:"hidden",children:s.children}),s.subtreeFlags=T.subtreeFlags&1206910976,B!==null?c=ua(B,c):(c=Cs(c,u,a,null),c.flags|=2),c.return=n,s.return=n,s.sibling=c,n.child=s,Xo(null,s),s=n.child,c=t.child.memoizedState,c===null?c=eh(a):(u=c.cachePool,u!==null?(T=hn._currentValue,u=u.parent!==T?{parent:T,pool:T}:u):u=Jm(),c={baseLanes:c.baseLanes|a,cachePool:u}),s.memoizedState=c,s.childLanes=nh(t,x,a),n.memoizedState=th,Xo(t.child,s)):(Za(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function ih(t,n){return n=_c({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function _c(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function vc(t,n,a){return Is(n,t.child,null,a),t=ih(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function xy(t,n,a,s,c,u,x,T){if(a)return n.flags&256?(Za(n),n.flags&=-257,vc(t,n,T)):n.memoizedState!==null?(Ka(),n.child=t.child,n.flags|=128,null):(Ka(),u=c.fallback,x=n.mode,c=_c({mode:"visible",children:c.children},x),u=Cs(u,x,T,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Is(n,t.child,null,T),c=n.child,c.memoizedState=eh(T),c.childLanes=nh(t,s,T),n.memoizedState=th,Xo(null,c));if(Za(n),ed(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var B=s.dgst;return s=B,s!==""&&(c=Error(r(419)),c.stack="",c.digest=s,Uo({value:c,source:null,stack:null})),vc(t,n,T)}if(pn||Us(t,n,T,!1),s=(T&t.childLanes)!==0,pn||s){if(ja.current!==null)return vc(t,n,T);if(s=Qe,s!==null&&(c=D(s,T),c!==0&&c!==x.retryLane))throw x.retryLane=c,Rs(t,c),$n(s,t,c),Jf;return td(u)||Ic(),vc(t,n,T)}return td(u)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,Je=Mi(u.nextSibling),Tn=n,Ee=!0,Ga=null,bi=!1,t!==null&&Ym(n,t),n=ih(n,c.children),n.flags|=134221824,n)}function fg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Ql(t.return,n,a)}function hg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&rc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,s,c,u){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function ah(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function sh(t,n,a){var s=n.pendingProps,c=s.revealOrder,u=s.tail;s=s.children;var x=Ln.current;if(n.flags&128)return Fo(n,x),null;var T=(x&2)!==0;if(T?(x=x&1|2,n.flags|=128):x&=1,Fo(n,x),c==="backwards"&&t!==null?(ah(t),vn(t,n,s,a),ah(t)):vn(t,n,s,a),s=Ee?Do:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&fg(t,a,n);else if(t.tag===19)fg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=hg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,ah(n)),Sc(n,!0,c,null,u,s);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&rc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,u,s);break;case"together":Sc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=hg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,u,s)}return n.child}function dg(t,n,a){var s=n.pendingProps;return Xa(n,n.type,s.value),vn(t,n,s.children,a),n.child}function ga(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ts|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Us(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Jl(t)))}function _y(t,n,a){switch(n.tag){case 3:y(n,n.stateNode.containerInfo),Xa(n,hn,t.memoizedState.cache),ws();break;case 27:case 5:I(n);break;case 4:y(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Za(n),n.flags|=128,null;s=Us(t,n,a,!1);var c=n.child.childLanes;return s||(a&c)!==0?ug(t,n,a):(Za(n),t=ga(t,n,a),t!==null?t.sibling:null)}Za(n);break;case 19:if(n.flags&128)return sh(t,n,a);if(c=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Us(t,n,a,!1),s=(a&n.childLanes)!==0),c){if(s)return sh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Fo(n,Ln.current),s)break;return null;case 22:return n.lanes=0,ag(t,n,a,n.pendingProps);case 24:Xa(n,hn,t.memoizedState.cache)}return ga(t,n,a)}function pg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!rh(t,a)&&(n.flags&128)===0)return pn=!1,_y(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,Ee&&(n.flags&1048576)!==0&&qm(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Ps(n.elementType),n.type=t,typeof t=="function")df(t)?(s=Fs(t,s),n.tag=1,n=lg(null,n,t,s,a)):(n.tag=0,n=$f(null,n,t,s,a));else{if(t!=null){var c=t.$$typeof;if(c===W){n.tag=11,n=eg(null,n,t,s,a);break t}else if(c===_t){n.tag=14,n=ng(null,n,t,s,a);break t}else if(c===nt){n.tag=10,n.type=t,n=dg(null,n,a);break t}}throw n=Ot(t)||t,Error(r(306,n,""))}}return n;case 0:return $f(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,c=Fs(s,n.pendingProps),lg(t,n,s,c,a);case 3:t:{if(y(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;c=u.element,Af(t,n),Bo(n,s,null,a);var x=n.memoizedState;if(s=x.cache,Xa(n,hn,s),s!==u.cache&&Sf(n,[hn],a,!0),Io(),s=x.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=cg(t,n,s,a);break t}else if(s!==c){c=vi(Error(r(424)),n),Uo(c),n=cg(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Je=Mi(t.firstChild),Tn=n,Ee=!0,Ga=null,bi=!0,a=a0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(ws(),s===c){n=ga(t,n,a);break t}vn(t,n,s,a)}n=n.child}return n;case 26:return br(t,n),t===null?(a=Fx(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ee||(n.stateNode=_x(n.type,n.pendingProps,Wt.current,n)):n.memoizedState=Fx(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return I(n),t===null&&Ee&&(s=n.stateNode=Px(n.type,n.pendingProps,Wt.current),Tn=n,bi=!0,c=Je,as(n.type)?(nd=c,Je=Mi(s.firstChild)):Je=c),vn(t,n,n.pendingProps.children,a),br(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ee&&((c=s=Je)&&(s=hb(s,n.type,n.pendingProps,bi),s!==null?(n.stateNode=s,Tn=n,Je=Mi(s.firstChild),bi=!1,c=!0):c=!1),c||Va(n)),I(n),c=n.type,u=n.pendingProps,x=t!==null?t.memoizedProps:null,s=u.children,Wh(c,u)?s=null:x!==null&&Wh(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=Of(t,n,oy,null,null,a),Hr._currentValue=c),br(t,n),vn(t,n,s,a),n.child;case 6:return t===null&&Ee&&((t=a=Je)&&(a=db(a,n.pendingProps,bi),a!==null?(n.stateNode=a,Tn=n,Je=null,t=!0):t=!1),t||Va(n)),null;case 13:return ug(t,n,a);case 4:return y(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Is(n,null,s,a):vn(t,n,s,a),n.child;case 11:return eg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,br(t,n),vn(t,n,s,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return dg(t,n,a);case 9:return c=n.type._context,s=n.pendingProps.children,Ns(n),c=Un(c),s=s(c),n.flags|=1,vn(t,n,s,a),n.child;case 14:return ng(t,n,n.type,n.pendingProps,a);case 15:return ig(t,n,n.type,n.pendingProps,a);case 19:return sh(t,n,a);case 31:return gy(t,n,a);case 22:return ag(t,n,a,n.pendingProps);case 24:return Ns(n),s=Un(hn),t===null?(c=Ef(),c===null&&(c=Qe,u=yf(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:s,cache:c},Tf(n),Xa(n,hn,c)):((t.lanes&a)!==0&&(Af(t,n),Bo(n,null,null,a),Io()),c=t.memoizedState,u=n.memoizedState,c.parent!==s?(c={parent:s,cache:s},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Xa(n,hn,s)):(s=u.cache,Xa(n,hn,s),s!==c.cache&&Sf(n,[hn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ee&&Zl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:br(t,n),vn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function xa(t){t.flags|=4}function oh(t,n,a,s,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Xx(n,s):Xx(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Zg())t.flags|=8192;else throw zs=nc,Mf}else t.flags&=-16777217}function mg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!kx(n))if(Zg())t.flags|=8192;else throw zs=nc,Mf}function yc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ul():536870912,t.lanes|=n,Rr|=n)}function ko(t,n){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags&1206910976,s|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function vy(t,n,a){var s=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),da(hn),b(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?xa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),$e(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(xa(n),u!==null?($e(n),mg(n,u)):($e(n),oh(n,c,null,s,a))):u?u!==t.memoizedState?(xa(n),$e(n),mg(n,u)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&xa(n),$e(n),oh(n,c,t,s,a)),null;case 27:if(Q(n),a=Wt.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=Bt.current,mr(n)?Wm(n):(t=Px(c,s,a),n.stateNode=t,xa(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(Q(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(u=Bt.current,mr(n))Wm(n);else{var x=el(Wt.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?x.createElement(c,{is:s.is}):x.createElement(c)}}u[Lt]=n,u[Ht]=s;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;t:switch(Pn(u,c,s),c){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&xa(n)}}return $e(n),n.subtreeFlags&=-33554433,oh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Wt.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,c=Tn,c!==null)switch(c.tag){case 27:case 5:s=c.memoizedProps}t[Lt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||px(t.nodeValue,a)),t||Va(n,!0)}else t=el(t).createTextNode(s),t[Lt]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=mr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Lt]=n}else ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(si(n),n):(si(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=mr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[Lt]=n}else ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),c=!1}else c=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(si(n),n):(si(n),null)}return si(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,c=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(c=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==c&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yc(n,n.updateQueue),$e(n),null);case 4:return b(),t===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return da(n.type),$e(n),null;case 19:if(Nf(n),s=n.memoizedState,s===null)return $e(n),null;if(c=(n.flags&128)!==0,u=s.rendering,u===null)if(c)ko(s,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=rc(t),u!==null){for(n.flags|=128,ko(s,!1),t=u.updateQueue,n.updateQueue=t,yc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Vm(a,t),a=a.sibling;return Fo(n,Ln.current&1|2),Ee&&fa(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&F()>Lc&&(n.flags|=128,c=!0,ko(s,!1),n.lanes=4194304)}else{if(!c)if(t=rc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,yc(n,t),ko(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!Ee)return $e(n),null}else 2*F()-s.renderingStartTime>Lc&&a!==536870912&&(n.flags|=128,c=!0,ko(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=F(),t.sibling=null,u=Ln.current,u=c?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ee?Fo(n,u):(a=u,te(Nn,n),te(Ln,a),Bn===null&&(Bn=n)),Ee&&fa(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return si(n),Df(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&yc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&$t(Os),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),da(hn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function Sy(t,n){switch(gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(hn),b(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Q(n),null;case 31:if(n.memoizedState!==null){if(si(n),n.alternate===null)throw Error(r(340));ws()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(si(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));ws()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Nf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return b(),null;case 10:return da(n.type),null;case 22:case 23:return si(n),Df(),t!==null&&$t(Os),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(hn),null;case 25:return null;default:return null}}function gg(t,n){switch(gf(n),n.tag){case 3:da(hn),b();break;case 26:case 27:case 5:Q(n);break;case 4:b();break;case 31:n.memoizedState!==null&&si(n);break;case 13:si(n);break;case 19:Nf(n);break;case 10:da(n.type);break;case 22:case 23:si(n),Df(),t!==null&&$t(Os);break;case 24:da(hn)}}function qo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var c=s.next;a=c;do{if((a.tag&t)===t){s=void 0;var u=a.create,x=a.inst;s=u(),x.destroy=s}a=a.next}while(a!==c)}}catch(T){Xe(n,n.return,T)}}function Qa(t,n,a){try{var s=n.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var u=c.next;s=u;do{if((s.tag&t)===t){var x=s.inst,T=x.destroy;if(T!==void 0){x.destroy=void 0,c=n;var B=a,K=T;try{K()}catch(ct){Xe(c,B,ct)}}}s=s.next}while(s!==u)}}catch(ct){Xe(n,n.return,ct)}}function xg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{r0(n,a)}catch(s){Xe(t,t.return,s)}}}function _g(t,n,a){a.props=Fs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Xe(t,n,s)}}function qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var c=t.stateNode,u=la(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Tx(u)),s=c.ref;break;case 7:if(t.stateNode===null){var x=new ui(t);m(t.child,!1,ub,x,void 0,void 0),t.stateNode=x}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(T){Xe(t,n,T)}}function On(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(c){Xe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Xe(t,n,c)}else a.current=null}function bc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ux(t.stateNode,n[a])}function vg(t){for(var n=t.return;n!==null&&(ch(n)&&Ux(t.stateNode,n.stateNode),!lh(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(ch(n)&&fb(t.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(t){return t.tag===5||t.tag===3||t.tag===27}function ch(t){return t&&t.tag===7&&t.stateNode!==null}function uh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(c){Xe(t,t.return,c)}}function fh(t,n,a){try{var s=t.stateNode;Yy(s,t.type,a,n),s[Ht]=n}catch(c){Xe(t,t.return,c)}}function Sg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&as(t.type)||t.tag===4}function hh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Sg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&as(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dh(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),bc(t,s),_e=!0;else if(c!==4&&(c===27&&(bc(t,s),s=null,as(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(dh(t,n,a,s),t=t.sibling;t!==null;)dh(t,n,a,s),t=t.sibling}function Ec(t,n,a,s){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),bc(t,s),_e=!0;else if(c!==4&&(c===27&&(bc(t,s),s=null,as(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Ec(t,n,a,s),t=t.sibling;t!==null;)Ec(t,n,a,s),t=t.sibling}function yg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Pn(n,s,a),n[Lt]=t,n[Ht]=a}catch(u){Xe(t,t.return,u)}}var Mc=!1,ri=null;function bg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Mc=!0)}var Yi=null;function Eg(){var t=Yi;return Yi=null,t}var Kn=0;function Er(t,n,a,s,c){return Kn=0,Mg(t.child,n,a,s,c)}function Mg(t,n,a,s,c){for(var u=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(s!==null){var T=Kh(x);s.push(T),T.view&&(u=!0)}else u||Kh(x).view&&(u=!0);Mc=!0,Ex(x,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Mg(t.child,n,a,s,c)&&(u=!0));t=t.sibling}return u}function Wi(t,n){for(;t!==null;)t.tag===5?Mx(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Tc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Tc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ca(n.default,n.share),n!=="none"&&(Er(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function ph(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,c=la(s,a),u=ca(s.default,a.paired?s.share:s.enter);u!=="none"?Er(t,c,u,null,!1)?(Tc(t),a.paired||n||Ur(t,s.onEnter)):Wi(t.child,!1):Tc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t,n),t=t.sibling;else Tc(t)}function mh(t){if(ri!==null&&ri.size!==0){var n=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var c=n.get(s);if(c!==void 0){var u=ca(a.default,a.share);if(u!=="none"&&(Er(t,s,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Ur(t,a.onShare)):Wi(t.child,!1)),n.delete(s),n.size===0)break}}}mh(t)}t=t.sibling}}}function gh(t){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode),s=ri!==null?ri.get(a):void 0,c=ca(n.default,s!==void 0?n.share:n.exit);c!=="none"&&(Er(t,a,c,null,!1)?s!==void 0?(c=t.stateNode,s.paired=c,c.paired=s,ri.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):Wi(t.child,!1)),ri!==null&&mh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gh(t),t=t.sibling;else ri!==null&&mh(t)}function Tg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode);n=ca(n.default,n.update),t.flags&=-5,n!=="none"&&Er(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Tg(t);t=t.sibling}}function xh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}xh(t)}t=t.sibling}}function Ac(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),xh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ac(t),t=t.sibling;else xh(t)}function Ag(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ag(t),t=t.sibling}function _h(t,n,a,s,c,u,x){for(var T=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(u!==null&&Kn<u.length){var K=u[Kn],ct=Kh(B);(K.view||ct.view)&&(T=!0);var xt;if(xt=(t.flags&4)===0)if(ct.clip)xt=!0;else{xt=K.rect;var j=ct.rect;xt=xt.y!==j.y||xt.x!==j.x||xt.height!==j.height||xt.width!==j.width}xt&&(t.flags|=4),ct.abs?ct=!K.abs:(K=K.rect,ct=ct.rect,ct=K.height!==ct.height||K.width!==ct.width),ct&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Ex(B,Kn===0?a:a+"_"+Kn,c),T&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(B,Kn===0?s:s+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:_h(t,n.child,a,s,c,u,x)&&(T=!0));n=n.sibling}return T}function Rg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,c=la(a,s),u=ca(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,s=t;var T=t.child;Kn=0,c=_h(s,T,c,c,u,x,!1),(t.flags&4)!==0&&c&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Rg(t);t=t.sibling}}var An=!1,He=!1,ji=!1,vh=!1,Cg=typeof WeakSet=="function"?WeakSet:Set,Rn=null,Zi=!1,Wo=!1,Rc=!1,Sh=!1;function yy(t,n,a){if(t=t.containerInfo,qh=Gr,t=Nm(t),rf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break t}var T=0,B=-1,K=-1,ct=0,xt=0,j=t,rt=null;e:for(;;){for(var It;j!==s||u!==0&&j.nodeType!==3||(B=T+u),j!==x||c!==0&&j.nodeType!==3||(K=T+c),j.nodeType===3&&(T+=j.nodeValue.length),(It=j.firstChild)!==null;)rt=j,j=It;for(;;){if(j===t)break e;if(rt===s&&++ct===u&&(B=T),rt===x&&++xt===c&&(K=T),(It=j.nextSibling)!==null)break;j=rt,rt=j.parentNode}j=It}s=B===-1||K===-1?null:{start:B,end:K}}else s=null}s=s||{start:0,end:0}}else s=null;for(Yh={focusedElem:t,selectionRange:s},Gr=!1,a=(a&335544064)===a,Rn=n,n=a?9270:1024;Rn!==null;){if(t=Rn,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&gh(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&bg(t),Cc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&gh(s),Cc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&bg(t),Cc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Rn=s):(a&&Tg(t),Cc(a))}}ri=null}function Cc(t){for(;Rn!==null;){var n=Rn,a=t,s=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&s!==null){a=void 0,c=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var x=Fs(n.type,c);a=u.getSnapshotBeforeUpdate(x,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(T){Xe(n,n.return,T)}}break;case 3:if((c&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)$h(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":$h(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=la(s.memoizedProps,s.stateNode),c=n.memoizedProps,c=ca(c.default,c.update),c!=="none"&&Er(s,a,c,s.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Rn=s;break}Rn=n.return}}function wg(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),s&4&&qo(5,a);break;case 1:if(Ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Xe(a,a.return,x)}else{var c=Fs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Xe(a,a.return,x)}}s&64&&xg(a),s&512&&qi(a,a.return);break;case 3:if(Ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{r0(t,n)}catch(x){Xe(a,a.return,x)}}break;case 27:n===null&&s&4&&yg(a);case 26:case 5:Ki(t,a),n===null&&s&4&&uh(a),s&512&&qi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),s&4&&Lg(t,a);break;case 13:Ki(t,a),s&4&&Og(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Ly.bind(null,a),pb(t,a))));break;case 22:if(s=a.memoizedState!==null||An,!s){var u=n!==null&&n.memoizedState!==null||He;n=An,c=He,An=s,(He=u)&&!c?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Li(t,a,s)):Ki(t,a),An=n,He=c}break;case 30:Ki(t,a),s&512&&qi(a,a.return);break;case 7:s&512&&qi(a,a.return);default:Ki(t,a)}}function yh(t,n){for(t=t.child;t!==null;)Dg(t,n),t=t.sibling}function Dg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){Xe(t,t.return,B)}bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,_e=!0}catch(B){Xe(t,t.return,B)}break;case 18:try{var T=t.stateNode;n?bx(T,!0):bx(t.stateNode,!1)}catch(B){Xe(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&yh(t,n);break;default:yh(t,n)}}function bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Dg(a,s);break t;case 22:a.memoizedState===null&&bh(a,s);break t;default:bh(a,s)}}t=t.sibling}}function Ug(t){var n=t.alternate;n!==null&&(t.alternate=null,Ug(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ke(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Qn=!1;function Ui(t,n,a){for(a=a.child;a!==null;)Ng(t,n,a),a=a.sibling}function Ng(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Ne,a)}catch{}switch(a.tag){case 26:He||On(a,n),Ui(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||On(a,n),Yo(a);var s=en,c=Qn;as(a.type)&&(en=a.stateNode,Qn=!1),Ui(t,n,a),zx(a.stateNode,a.type,a.memoizedProps),en=s,Qn=c;break;case 5:He||On(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),s=en,c=Qn,en=null,Ui(t,n,a),en=s,Qn=c,en!==null)if(Qn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),_e=!0}catch(u){Xe(a,n,u)}else try{en.removeChild(a.stateNode),_e=!0}catch(u){Xe(a,n,u)}break;case 18:en!==null&&(Qn?(t=en,yx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):yx(en,a.stateNode));break;case 4:s=en,c=Qn,en=a.stateNode.containerInfo,Qn=!0,Ui(t,n,a),en=s,Qn=c;break;case 0:case 11:case 14:case 15:Qa(2,a,n),He||Qa(4,a,n),Ui(t,n,a);break;case 1:He||(On(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&_g(a,n,s)),Ui(t,n,a);break;case 21:Ui(t,n,a);break;case 22:He=(s=He)||a.memoizedState!==null,Ui(t,n,a),He=s;break;case 30:On(a,n),Ui(t,n,a);break;case 7:He||On(a,n),Ui(t,n,a);break;default:Ui(t,n,a)}}function Lg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){Xe(n,n.return,a)}}}function Og(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){Xe(n,n.return,a)}}function by(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Cg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Cg),n;default:throw Error(r(435,t.tag))}}function wc(t,n){var a=by(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var c=Oy.bind(null,t,s);s.then(c,c)}})}function kn(t,n,a){var s=n.deletions;if(s!==null)for(var c=0;c<s.length;c++){var u=s[c],x=t,T=n,B=T;t:for(;B!==null;){switch(B.tag){case 27:if(as(B.type)){en=B.stateNode,Qn=!1;break t}break;case 5:en=B.stateNode,Qn=!1;break t;case 3:case 4:en=B.stateNode.containerInfo,Qn=!0;break t}B=B.return}if(en===null)throw Error(r(160));Ng(x,T,u),en=null,Qn=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Pg(n,t,a),n=n.sibling}var Ni=null;function Pg(t,n,a){var s=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var x=s[u];x.ref.impl=x.nextImpl}kn(n,t,a),qn(t),c&4&&(Qa(3,t,t.return),qo(3,t),Qa(5,t,t.return));break;case 1:kn(n,t,a),qn(t),c&512&&(He||s===null||On(s,s.return)),c&64&&An&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ni,kn(n,t,a),qn(t),c&512&&(He||s===null||On(s,s.return)),c&4)if(c=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(An)t.stateNode=_x(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":s=c.getElementsByTagName("title")[0],(!s||s[Le]||s[Lt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=c.createElement(n),c.head.insertBefore(s,c.querySelector("head > title"))),Pn(s,n,a),s[Lt]=t,Pe(s),n=s;break t;case"link":if(u=Vx("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(s=u[x],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break e}}s=c.createElement(n),Pn(s,n,a),c.head.appendChild(s);break;case"meta":if(u=Vx("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(s=u[x],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break e}}s=c.createElement(n),Pn(s,n,a),c.head.appendChild(s);break;default:throw Error(r(468,n))}s[Lt]=t,Pe(s),n=s}t.stateNode=n}else An||rd(u,t.type,t.stateNode);else t.stateNode=Gx(u,a,t.memoizedProps);else c!==a?(c===null?(n=s.stateNode,n===null||He||n.parentNode.removeChild(n)):c.count--,a===null?An||rd(u,t.type,t.stateNode):Gx(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&fh(t,t.memoizedProps,s.memoizedProps);break;case 27:kn(n,t,a),qn(t),c&512&&(He||s===null||On(s,s.return)),s!==null&&c&4&&fh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=ji,ji=!1,kn(n,t,a),ji=u,qn(t),c&512&&(He||s===null||On(s,s.return)),t.flags&32){n=t.stateNode;try{sr(n,""),_e=!0}catch(ct){Xe(t,t.return,ct)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,fh(t,n,s!==null?s.memoizedProps:n)),c&1024&&(vh=!0);break;case 6:if(kn(n,t,a),qn(t),c&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,_e=!0}catch(ct){Xe(t,t.return,ct)}}break;case 3:if(_e=!1,kc=null,u=Ni,Ni=nl(n.containerInfo),kn(n,t,a),Ni=u,qn(t),c&4&&s!==null&&s.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(ct){Xe(t,t.return,ct)}vh&&(vh=!1,zg(t)),_e=!1;break;case 4:c=ji,ji=An,s=nm(),u=Ni,Ni=nl(t.stateNode.containerInfo),kn(n,t,a),qn(t),Ni=u,_e&&Wo&&(Rc=!0),_e=s,ji=c;break;case 12:kn(n,t,a),qn(t);break;case 31:kn(n,t,a),qn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 13:kn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Nc=F()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 22:u=t.memoizedState!==null,x=s!==null&&s.memoizedState!==null;var T=An,B=He,K=ji;An=T||u,ji=K||u,He=B||x,kn(n,t,a),He=B,ji=K,An=T,qn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||x||An||He||(n=x||He,a=An,s=He,An=u||An,He=n,Ja(t,2),An=a,He=s),!u&&ji||yh(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,wc(t,a))));break;case 19:kn(n,t,a),qn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,wc(t,n)));break;case 30:c&512&&(He||s===null||On(s,s.return)),c=nm(),u=Wo,x=(a&335544064)===a,T=t.memoizedProps,Wo=x&&ca(T.default,T.update)!=="none",kn(n,t,a),qn(t),x&&s!==null&&_e&&(t.flags|=4),Wo=u,_e=c;break;case 21:break;case 7:c&512&&(He||s===null||On(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:kn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(Sg(s)){a=s;break}s=s.return}s=null;for(var c=t.return;c!==null;){if(ch(c)){var u=c.stateNode;s===null?s=[u]:s.push(u)}if(lh(c))break;c=c.return}var x=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var T=a.stateNode,B=hh(t);Ec(t,B,T,x);break;case 5:var K=a.stateNode;a.flags&32&&(sr(K,""),a.flags&=-33);var ct=hh(t);Ec(t,ct,K,x);break;case 3:case 4:var xt=a.stateNode.containerInfo,j=hh(t);dh(t,j,xt,x);break;default:throw Error(r(161))}}catch(rt){Xe(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function zg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;zg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function Mr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ig(n,t),n=n.sibling;else Rg(n)}function Ig(t,n){var a=t.alternate;if(a===null)ph(t,!1);else switch(t.tag){case 3:if(Sh=Zi=!1,Eg(),Mr(n,t),!Zi&&!Rc){if(t=Yi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var c=t[s+1];Mx(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sh=!0}Yi=null;break;case 5:Mr(n,t);break;case 4:s=Zi,Zi=!1,Mr(n,t),Zi&&(Rc=!0),Zi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ph(t,!1):Mr(n,t));break;case 30:s=Zi,c=Eg(),Zi=!1,Mr(n,t),Zi&&(t.flags|=4);var u=t.memoizedProps,x=t.stateNode;n=la(u,x),x=la(a.memoizedProps,x);var T=ca(u.default,u.update);T==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=_h(t,a,n,x,T,u,!0),Kn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),Yi=c):c!==null&&(c.push.apply(c,Yi),Yi=c),Zi=(t.flags&32)!==0?!0:s;break;default:Mr(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)wg(t,n.alternate,n),n=n.sibling}function Ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Qa(4,a,a.return),Ja(a,s);break;case 1:On(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&_g(a,a.return,c),Ja(a,s);break;case 27:(s&2)!==0&&zx(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),Ja(a,s);break;case 6:Yo(a);break;case 26:On(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||He||c.parentNode.removeChild(c),Ja(a,s);break;case 22:a.memoizedState===null&&Ja(a,s);break;case 30:On(a,a.return),Ja(a,s);break;case 7:On(a,a.return);default:Ja(a,s)}t=t.sibling}}function Li(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,c=t,u=n,x=u.flags,T=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Li(c,u,a),qo(4,u);break;case 1:if(Li(c,u,a),s=u,c=s.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ct){Xe(s,s.return,ct)}if(s=u,c=s.updateQueue,c!==null){var B=s.stateNode;try{var K=c.shared.hiddenCallbacks;if(K!==null)for(c.shared.hiddenCallbacks=null,c=0;c<K.length;c++)s0(K[c],B)}catch(ct){Xe(s,s.return,ct)}}T&&x&64&&xg(u),qi(u,u.return);break;case 27:(a&2)!==0&&yg(u);case 5:u.tag!==5&&u.tag!==27||vg(u),Li(c,u,a),T&&s===null&&x&4&&uh(u),qi(u,u.return);break;case 6:vg(u);break;case 26:B=u.stateNode,u.memoizedState!==null||B===null||An||rd(nl(B.ownerDocument),u.type,B),Li(c,u,a),T&&s===null&&x&4&&uh(u),qi(u,u.return);break;case 12:Li(c,u,a);break;case 31:Li(c,u,a),T&&x&4&&Lg(c,u);break;case 13:Li(c,u,a),T&&x&4&&Og(c,u);break;case 22:u.memoizedState===null&&Li(c,u,a),qi(u,u.return);break;case 30:Li(c,u,a),qi(u,u.return);break;case 7:qi(u,u.return);default:Li(c,u,a)}n=n.sibling}}function Eh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&No(a))}function Mh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&No(t))}function Ei(t,n,a,s){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Bg(t,n,a,s),n=n.sibling;else c&&Ag(n)}function Bg(t,n,a,s){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ac(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,s),u&2048&&qo(9,n);break;case 1:Ei(t,n,a,s);break;case 3:Ei(t,n,a,s),c&&Sh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&No(u)));break;case 12:if(u&2048){Ei(t,n,a,s),u=n.stateNode;try{var x=n.memoizedProps,T=x.id,B=x.onPostCommit;typeof B=="function"&&B(T,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(K){Xe(n,n.return,K)}}else Ei(t,n,a,s);break;case 31:Ei(t,n,a,s);break;case 13:Ei(t,n,a,s);break;case 23:break;case 22:x=n.stateNode,T=n.alternate,n.memoizedState!==null?(c&&T!==null&&T.memoizedState===null&&Ac(T),x._visibility&2?Ei(t,n,a,s):jo(t,n)):(c&&T!==null&&T.memoizedState!==null&&Ac(n),x._visibility&2?Ei(t,n,a,s):(x._visibility|=2,Tr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Eh(T,n);break;case 24:Ei(t,n,a,s),u&2048&&Mh(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Wi(u.child,!0),Wi(n.child,!0))),Ei(t,n,a,s);break;default:Ei(t,n,a,s)}}function Tr(t,n,a,s,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,x=n,T=a,B=s,K=x.flags;switch(x.tag){case 0:case 11:case 15:Tr(u,x,T,B,c),qo(8,x);break;case 23:break;case 22:var ct=x.stateNode;x.memoizedState!==null?ct._visibility&2?Tr(u,x,T,B,c):jo(u,x):(ct._visibility|=2,Tr(u,x,T,B,c)),c&&K&2048&&Eh(x.alternate,x);break;case 24:Tr(u,x,T,B,c),c&&K&2048&&Mh(x.alternate,x);break;default:Tr(u,x,T,B,c)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,c=s.flags;switch(s.tag){case 22:jo(a,s),c&2048&&Eh(s.alternate,s);break;case 24:jo(a,s),c&2048&&Mh(s.alternate,s);break;default:jo(a,s)}n=n.sibling}}var Hs=8192;function Gs(t,n,a){if(t.subtreeFlags&Hs)for(t=t.child;t!==null;)Fg(t,n,a),t=t.sibling}function Fg(t,n,a){switch(t.tag){case 26:Gs(t,n,a),t.flags&Hs&&(t.memoizedState!==null?Cb(a,Ni,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Yx(a,t)));break;case 5:Gs(t,n,a),t.flags&Hs&&(t=t.stateNode,(n&335544128)===n&&Yx(a,t));break;case 3:case 4:var s=Ni;Ni=nl(t.stateNode.containerInfo),Gs(t,n,a),Ni=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Hs,Hs=16777216,Gs(t,n,a),Hs=s):Gs(t,n,a));break;case 30:if((t.flags&Hs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var c=t.stateNode;c.paired=null,ri===null&&(ri=new Map),ri.set(s,c)}Gs(t,n,a);break;default:Gs(t,n,a)}}function Hg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Zo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Rn=s,Vg(s,t)}Hg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gg(t),t=t.sibling}function Gg(t){switch(t.tag){case 0:case 11:case 15:Zo(t),t.flags&2048&&Qa(9,t,t.return);break;case 3:Zo(t);break;case 12:Zo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Dc(t)):Zo(t);break;default:Zo(t)}}function Dc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Rn=s,Vg(s,t)}Hg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),Dc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Dc(n));break;default:Dc(n)}t=t.sibling}}function Vg(t,n){for(;Rn!==null;){var a=Rn;switch(a.tag){case 0:case 11:case 15:Qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:No(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Rn=s;else t:for(a=t;Rn!==null;){s=Rn;var c=s.sibling,u=s.return;if(Ug(s),s===a){Rn=null;break t}if(c!==null){c.return=u,Rn=c;break t}Rn=u}}}var Ey={getCacheForType:function(t){var n=Un(hn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Un(hn).controller.signal}},My=typeof WeakMap=="function"?WeakMap:Map,Fe=0,Qe=null,Me=null,Ce=0,Ve=0,oi=null,$a=!1,Ar=!1,Th=!1,_a=0,sn=0,ts=0,Vs=0,Uc=0,li=0,Rr=0,Ko=null,Jn=null,Ah=!1,Nc=0,Xg=0,Lc=1/0,Oc=null,es=null,nn=0,Oi=null,Xs=null,Qi=0,Rh=0,Ch=null,kg=null,Cr=null,wr=null,Dr=null,Qo=0,Pc=null;function ci(){return(Fe&2)!==0&&Ce!==0?Ce&-Ce:Tt.T!==null?Bh():dt()}function qg(){if(li===0)if((Ce&536870912)===0||Ee){var t=ys;ys<<=1,(ys&3932160)===0&&(ys=262144),li=t}else li=536870912;return t=Nn.current,t!==null&&(t.flags|=32),li}function Ur(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Tx(la(t.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,s))}}function $n(t,n,a){(t===Qe&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)&&(Nr(t,0),ns(t,Ce,li,!1)),Ms(t,a),((Fe&2)===0||t!==Qe)&&(t===Qe&&((Fe&2)===0&&(Vs|=a),sn===4&&ns(t,Ce,li,!1)),Ji(t))}function Yg(t,n,a){if((Fe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Gi(t,n),c=s?Ry(t,n):Dh(t,n,!0),u=s;do{if(c===0){Ar&&!s&&ns(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!Ty(a)){c=Dh(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var T=t;c=Ko;var B=T.current.memoizedState.isDehydrated;if(B&&(Nr(T,x).flags|=256),x=Dh(T,x,!1),x!==2&&x!==6){if(Th&&!B){T.errorRecoveryDisabledLanes|=u,Vs|=u,c=4;break t}u=Jn,Jn=c,u!==null&&(Jn===null?Jn=u:Jn.push.apply(Jn,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){Nr(t,0),ns(t,n,0,!0);break}t:{switch(s=t,u=c,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ns(s,n,li,!$a);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Nc+300-F(),10<c)){if(ns(s,n,li,!$a),Es(s,0,!0)!==0)break t;Qi=n,s.timeoutHandle=Zh(Wg.bind(null,s,a,Jn,Oc,Ah,n,li,Vs,Rr,$a,u,"Throttled",-0,0),c);break t}Wg(s,a,Jn,Oc,Ah,n,li,Vs,Rr,$a,u,null,-0,0)}}break}while(!0);Ji(t)}function Wg(t,n,a,s,c,u,x,T,B,K,ct,xt,j,rt){t.timeoutHandle=-1;var It=n.subtreeFlags,Zt=(u&335544064)===u;if(xt=null,(Zt||It&8192||(It&16785408)===16785408)&&(xt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},ri=null,Fg(n,u,xt),Zt&&(It=xt,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(It.count++,It.waitingForViewTransition=!0,It=sl.bind(It),Zt.finished.then(It,It))),It=(u&62914560)===u?Nc-F():(u&4194048)===u?Xg-F():0,It=wb(xt,It),It!==null)){Qi=u,t.cancelPendingCommit=It(ex.bind(null,t,n,u,a,s,c,x,T,B,K,ct,xt,null,j,rt)),ns(t,u,x,!K);return}ex(t,n,u,a,s,c,x,T,B,K,ct,xt)}function Ty(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var c=a[s],u=c.getSnapshot;c=c.value;try{if(!ai(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ns(t,n,a,s){n=_o(t,n),n&=~Uc,n&=~Vs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var c=n;0<c;){var u=31-Gn(c),x=1<<u;s[u]=-1,c&=~x}a!==0&&Nl(t,a,n)}function zc(){return(Fe&6)===0?(Jo(0),!1):!0}function wh(){if(Me!==null){if(Ve===0)var t=Me.return;else t=Me,ha=Ds=null,If(t),_r=null,Po=0,t=Me;for(;t!==null;)gg(t.alternate,t),t=t.return;Me=null}}function Nr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,Zy(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,wh(),Qe=t,Me=a=ua(t.current,null),Ce=n,Ve=0,oi=null,$a=!1,Ar=Gi(t,n),Th=!1,Rr=li=Uc=Vs=ts=sn=0,Jn=Ko=null,Ah=!1,_a=_o(t,n),kl(),a}function jg(t,n){me=null,Tt.H=mc,n===xr||n===ec?(n=e0(),Ve=3):n===Mf?(n=e0(),Ve=4):Ve=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,Me===null&&(sn=1,gc(t,vi(n,t.current)))}function Zg(){var t=Nn.current;return t===null?!0:(Ce&4194048)===Ce?Bn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?t===Bn:!1}function Kg(){var t=Tt.H;return Tt.H=mc,t===null?mc:t}function Qg(){var t=Tt.A;return Tt.A=Ey,t}function Ic(){sn=4,$a||(Ce&4194048)!==Ce&&Nn.current!==null||(Ar=!0),(ts&134217727)===0&&(Vs&134217727)===0||Qe===null||ns(Qe,Ce,li,!1)}function Dh(t,n,a){var s=Fe;Fe|=2;var c=Kg(),u=Qg();(Qe!==t||Ce!==n)&&(Oc=null,Nr(t,n)),n=!1;var x=sn;t:do try{if(Ve!==0&&Me!==null){var T=Me,B=oi;switch(Ve){case 8:wh(),x=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var K=Ve;if(Ve=0,oi=null,Lr(t,T,B,K),a&&Ar){x=0;break t}break;default:K=Ve,Ve=0,oi=null,Lr(t,T,B,K)}}Ay(),x=sn;break}catch(ct){jg(t,ct)}while(!0);return n&&t.shellSuspendCounter++,ha=Ds=null,Fe=s,Tt.H=c,Tt.A=u,Me===null&&(Qe=null,Ce=0,kl()),x}function Ay(){for(;Me!==null;)Jg(Me)}function Ry(t,n){var a=Fe;Fe|=2;var s=Kg(),c=Qg();Qe!==t||Ce!==n?(Oc=null,Lc=F()+500,Nr(t,n)):Ar=Gi(t,n);t:do try{if(Ve!==0&&Me!==null){n=Me;var u=oi;e:switch(Ve){case 1:Ve=0,oi=null,Lr(t,n,u,1);break;case 2:case 9:if($m(u)){Ve=0,oi=null,$g(n);break}n=function(){Ve!==2&&Ve!==9||Qe!==t||(Ve=7),Ji(t)},u.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:$m(u)?(Ve=0,oi=null,$g(n)):(Ve=0,oi=null,Lr(t,n,u,7));break;case 5:var x=null;switch(Me.tag){case 26:x=Me.memoizedState;case 5:case 27:var T=Me;if(x?kx(x):T.stateNode.complete){Ve=0,oi=null;var B=T.sibling;if(B!==null)Me=B;else{var K=T.return;K!==null?(Me=K,Bc(K)):Me=null}break e}}Ve=0,oi=null,Lr(t,n,u,5);break;case 6:Ve=0,oi=null,Lr(t,n,u,6);break;case 8:wh(),sn=6;break t;default:throw Error(r(462))}}Cy();break}catch(ct){jg(t,ct)}while(!0);return ha=Ds=null,Tt.H=s,Tt.A=c,Fe=a,Me!==null?0:(Qe=null,Ce=0,kl(),sn)}function Cy(){for(;Me!==null&&!Gt();)Jg(Me)}function Jg(t){var n=pg(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Bc(t):Me=n}function $g(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=og(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=og(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:If(n);var s=n;s===Tn&&(Ee?(Kl(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(Kl(s),Ee=!0));default:gg(a,n),n=Me=Vm(n,_a),n=pg(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Bc(t):Me=n}function Lr(t,n,a,s){ha=Ds=null,If(n),_r=null,Po=0;var c=n.return;try{if(my(t,c,n,a,Ce)){sn=1,gc(t,vi(a,t.current)),Me=null;return}}catch(u){if(c!==null)throw Me=c,u;sn=1,gc(t,vi(a,t.current)),Me=null;return}n.flags&32768?(Ee||s===1?t=!0:Ar||(Ce&536870912)!==0?t=!1:($a=t=!0,(s===2||s===9||s===3||s===6)&&(s=Nn.current,s!==null&&s.tag===13&&(s.flags|=16384))),tx(n,t)):Bc(n)}function Bc(t){var n=t;do{if((n.flags&32768)!==0){tx(n,$a);return}t=n.return;var a=vy(n.alternate,n,_a);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);sn===0&&(sn=5)}function tx(t,n){do{var a=Sy(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);sn=6,Me=null}function ex(t,n,a,s,c,u,x,T,B,K,ct,xt){t.cancelPendingCommit=null;do Fc();while(nn!==0);if((Fe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(Me=Qe=null,Ce=0),Xs=n,Oi=t,Qi=a,Ch=c,kg=s,wy(t,n,a,x,T,B,xt)}}function wy(t,n,a,s,c,u,x){var T=n.lanes|n.childLanes;if(Rh=T,T|=ff,Gu(t,a,T,s,c,u),wr=null,(a&335544064)===a?(Dr=iy(t),s=10262):(Dr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Py(At,function(){return Oh(),null})):(t.callbackNode=null,t.callbackPriority=0),Mc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null,c=qt.p,qt.p=2,u=Fe,Fe|=4;try{yy(t,n,a)}finally{Fe=u,qt.p=c,Tt.T=s}}nn=1,Mc?Cr=eb(x,t.containerInfo,Dr,Uh,Nh,Uy,Lh,Oh,Dy):(Uh(),Nh(),Lh())}function Dy(t){if(nn!==0){var n=Oi.onRecoverableError;n(t,{componentStack:null})}}function Uy(){nn===3&&(nn=0,Ig(Xs,Oi),nn=4)}function Uh(){if(nn===1){nn=0;var t=Oi,n=Xs,a=Qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Tt.T,Tt.T=null;var c=qt.p;qt.p=2;var u=Fe;Fe|=4;try{Wo=Rc=!1,Pg(n,t,a),a=Yh;var x=Nm(t.containerInfo),T=a.focusedElem,B=a.selectionRange;if(x!==T&&T&&T.ownerDocument&&Um(T.ownerDocument.documentElement,T)){if(B!==null&&rf(T)){var K=B.start,ct=B.end;if(ct===void 0&&(ct=K),"selectionStart"in T)T.selectionStart=K,T.selectionEnd=Math.min(ct,T.value.length);else{var xt=T.ownerDocument||document,j=xt&&xt.defaultView||window;if(j.getSelection){var rt=j.getSelection(),It=T.textContent.length,Zt=Math.min(B.start,It),ge=B.end===void 0?Zt:Math.min(B.end,It);!rt.extend&&Zt>ge&&(x=ge,ge=Zt,Zt=x);var Z=Dm(T,Zt),k=Dm(T,ge);if(Z&&k&&(rt.rangeCount!==1||rt.anchorNode!==Z.node||rt.anchorOffset!==Z.offset||rt.focusNode!==k.node||rt.focusOffset!==k.offset)){var it=xt.createRange();it.setStart(Z.node,Z.offset),rt.removeAllRanges(),Zt>ge?(rt.addRange(it),rt.extend(k.node,k.offset)):(it.setEnd(k.node,k.offset),rt.addRange(it))}}}}for(xt=[],rt=T;rt=rt.parentNode;)rt.nodeType===1&&xt.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<xt.length;T++){var gt=xt[T];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Gr=!!qh,Yh=qh=null}finally{Fe=u,qt.p=c,Tt.T=s}}t.current=n,nn=2}}function Nh(){if(nn===2){nn=0;var t=Oi,n=Xs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var s=qt.p;qt.p=2;var c=Fe;Fe|=4;try{wg(t,n.alternate,n)}finally{Fe=c,qt.p=s,Tt.T=a}}nn=3}}function Lh(){if(nn===4||nn===3){nn=0;var t=Cr;Cr=null,ie();var n=Oi,a=Xs,s=Qi,c=kg,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?nn=5:(nn=0,Xs=Oi=null,nx(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(es=null),ht(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Ne,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Tt.T,u=qt.p,qt.p=2,Tt.T=null;try{for(var x=n.onRecoverableError,T=0;T<c.length;T++){var B=c[T];x(B.value,{componentStack:B.stack})}}finally{Tt.T=a,qt.p=u}}if(c=wr,x=Dr,Dr=null,c!==null&&(wr=null,x===null&&(x=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(x),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&Fc(),Ji(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Pc?Qo++:(Qo=0,Pc=n):(Qo=0,Pc=null),Jo(0)}}function nx(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,No(n)))}function Fc(){return Cr!==null&&(Cr.skipTransition(),Cr=null),Uh(),Nh(),Lh(),Oh()}function Oh(){if(nn!==5)return!1;var t=Oi,n=Rh;Rh=0;var a=ht(Qi),s=Tt.T,c=qt.p;try{qt.p=32>a?32:a,Tt.T=null,a=Ch,Ch=null;var u=Oi,x=Qi;if(nn=0,Xs=Oi=null,Qi=0,(Fe&6)!==0)throw Error(r(331));var T=Fe;if(Fe|=4,Gg(u.current),Bg(u,u.current,x,a),Fe=T,Jo(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Ne,u)}catch{}return!0}finally{qt.p=c,Tt.T=s,nx(t,n)}}function ix(t,n,a){n=vi(a,n),n=Qf(t.stateNode,n,2),t=Wa(t,n,2),t!==null&&(Ms(t,2),Ji(t))}function Xe(t,n,a){if(t.tag===3)ix(t,t,a);else for(;n!==null;){if(n.tag===3){ix(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(es===null||!es.has(s))){t=vi(a,t),a=$0(2),s=Wa(n,a,2),s!==null&&(tg(a,s,n,t),Ms(s,2),Ji(s));break}}n=n.return}}function Ph(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new My;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(a)||(Th=!0,c.add(a),t=Ny.bind(null,t,n,a),n.then(t,t))}function Ny(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(Ce&a)===a&&((sn===4||sn===3&&(Ce&62914560)===Ce&&300>F()-Nc)&&(Fe&2)===0?Nr(t,0):Uc|=a,Rr===Ce&&(Rr=0)),Ji(t)}function ax(t,n){n===0&&(n=Ul()),t=Rs(t,n),t!==null&&(Ms(t,n),Ji(t))}function Ly(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ax(t,a)}function Oy(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),ax(t,a)}function Py(t,n){return Yt(t,n)}var Or=null,Pr=null,zh=!1,Hc=!1,Ih=!1,is=0;function Ji(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Hc=!0,zh||(zh=!0,Iy())}function Jo(t,n){if(!Ih&&Hc){Ih=!0;do for(var a=!1,s=Or;s!==null;){if(t!==0){var c=s.pendingLanes;if(c===0)var u=0;else{var x=s.suspendedLanes,T=s.pingedLanes;u=(1<<31-Gn(42|t)+1)-1,u&=c&~(x&~T),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,lx(s,u))}else u=Ce,u=Es(s,s===Qe?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Gi(s,u)||(a=!0,lx(s,u));s=s.next}while(a);Ih=!1}}function zy(){sx()}function sx(){Hc=zh=!1;var t=0;is!==0&&jy()&&(t=is);for(var n=F(),a=null,s=Or;s!==null;){var c=s.next,u=rx(s,n);u===0?(s.next=null,a===null?Or=c:a.next=c,c===null&&(Pr=a)):(a=s,(t!==0||(u&3)!==0)&&(Hc=!0)),s=c}nn!==0&&nn!==5||Jo(t),is!==0&&(is=0)}function rx(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var x=31-Gn(u),T=1<<x,B=c[x];B===-1?((T&a)===0||(T&s)!==0)&&(c[x]=Dl(T,n)):B<=n&&(t.expiredLanes|=T),u&=~T}if(n=Qe,a=Ce,a=Es(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ve===2||Ve===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Kt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Gi(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&Kt(s),ht(a)){case 2:case 8:a=zt;break;case 32:a=At;break;case 268435456:a=jt;break;default:a=At}return s=ox.bind(null,t),a=Yt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&Kt(s),t.callbackPriority=2,t.callbackNode=null,2}function ox(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Fc()&&t.callbackNode!==a)return null;var s=Ce;return s=Es(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Yg(t,s,n),rx(t,F()),t.callbackNode!=null&&t.callbackNode===a?ox.bind(null,t):null)}function lx(t,n){if(Fc())return null;Yg(t,n,!0)}function Iy(){Ky(function(){(Fe&6)!==0?Yt(Rt,zy):sx()})}function Bh(){if(is===0){var t=Ls;t===0&&(t=za,za<<=1,(za&261888)===0&&(za=256)),is=t}return is}function cx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:zl(t)}function By(t,n,a,s,c){if(n==="submit"&&a&&a.stateNode===c){var u=cx((c[Ht]||null).action),x=s.submitter;x&&(n=(n=x[Ht]||null)?cx(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var T=new Hl("action","action",null,s,c);t.push({event:T,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(is!==0){var B=new FormData(c,x);Yf(a,{pending:!0,data:B,method:c.method,action:u},null,B)}}else typeof u=="function"&&(T.preventDefault(),B=new FormData(c,x),Yf(a,{pending:!0,data:B,method:c.method,action:u},u,B))},currentTarget:c}]})}}for(var Fh=0;Fh<uf.length;Fh++){var Hh=uf[Fh],Fy=Hh.toLowerCase(),Hy=Hh[0].toUpperCase()+Hh.slice(1);Di(Fy,"on"+Hy)}Di(Pm,"onAnimationEnd"),Di(zm,"onAnimationIteration"),Di(Im,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(ZS,"onTransitionRun"),Di(KS,"onTransitionStart"),Di(QS,"onTransitionCancel"),Di(Bm,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Be("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Be("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Be("onBeforeInput",["compositionend","keypress","textInput","paste"]),Be("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Be("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Be("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Gy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function ux(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],c=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var x=s.length-1;0<=x;x--){var T=s[x],B=T.instance,K=T.currentTarget;if(T=T.listener,B!==u&&c.isPropagationStopped())break t;u=T,c.currentTarget=K;try{u(c)}catch(ct){Xl(ct)}c.currentTarget=null,u=B}else for(x=0;x<s.length;x++){if(T=s[x],B=T.instance,K=T.currentTarget,T=T.listener,B!==u&&c.isPropagationStopped())break t;u=T,c.currentTarget=K;try{u(c)}catch(ct){Xl(ct)}c.currentTarget=null,u=B}}}}function Te(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var s=t+"__bubble";a.has(s)||(fx(n,t,2,!1),a.add(s))}function Gh(t,n,a){var s=0;n&&(s|=4),fx(a,t,s,n)}var Gc="_reactListening"+Math.random().toString(36).slice(2);function Vh(t){if(!t[Gc]){t[Gc]=!0,In.forEach(function(a){a!=="selectionchange"&&(Gy.has(a)||Gh(a,!1,t),Gh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Gc]||(n[Gc]=!0,Gh("selectionchange",!1,n))}}function fx(t,n,a,s){switch(t_(n)){case 2:var c=Lb;break;case 8:c=Ob;break;default:c=ld}a=c.bind(null,n,a,t),c=void 0,!Zu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Xh(t,n,a,s,c){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var T=s.stateNode.containerInfo;if(T===c)break;if(x===4)for(x=s.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;T!==null;){if(x=Ue(T),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){s=u=x;continue t}T=T.parentNode}}s=s.return}fm(function(){var K=u,ct=Wu(a),xt=[];t:{var j=Fm.get(t);if(j!==void 0){var rt=Hl,It=t;switch(t){case"keypress":if(Bl(a)===0)break t;case"keydown":case"keyup":rt=TS;break;case"focusin":It="focus",rt=$u;break;case"focusout":It="blur",rt=$u;break;case"beforeblur":case"afterblur":rt=$u;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=dS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=DS;break;case Pm:case zm:case Im:rt=gS;break;case Bm:rt=NS;break;case"scroll":case"scrollend":rt=fS;break;case"wheel":rt=OS;break;case"copy":case"cut":case"paste":rt=_S;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=gm;break;case"submit":rt=CS;break;case"toggle":case"beforetoggle":rt=zS}var Zt=(n&4)!==0,ge=!Zt&&(t==="scroll"||t==="scrollend"),Z=Zt?j!==null?j+"Capture":null:j;Zt=[];for(var k=K,it;k!==null;){var gt=k;if(it=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||it===null||Z===null||(gt=yo(k,Z),gt!=null&&Zt.push(tl(k,gt,it))),ge)break;k=k.return}0<Zt.length&&(j=new rt(j,It,null,a,ct),xt.push({event:j,listeners:Zt}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",rt&&a!==Yu&&(It=a.relatedTarget||a.fromElement)&&(Ue(It)||It[Xt]))break t;(j||rt)&&(It=ct.window===ct?ct:(rt=ct.ownerDocument)?rt.defaultView||rt.parentWindow:window,j?(rt=a.relatedTarget||a.toElement,j=K,rt=rt?Ue(rt):null,rt!==null&&(ge=f(rt),Zt=rt.tag,rt!==ge||Zt!==5&&Zt!==27&&Zt!==6)&&(rt=null)):(j=null,rt=K),j!==rt&&(Zt=pm,gt="onMouseLeave",Z="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=gm,gt="onPointerLeave",Z="onPointerEnter",k="pointer"),ge=j==null?It:Ge(j),it=rt==null?It:Ge(rt),It=new Zt(gt,k+"leave",j,a,ct),It.target=ge,It.relatedTarget=it,gt=null,Ue(ct)===K&&(Zt=new Zt(Z,k+"enter",rt,a,ct),Zt.target=it,Zt.relatedTarget=ge,gt=Zt),ge=gt,Zt=j&&rt?O(j,rt,Vy):null,j!==null&&hx(xt,It,j,Zt,!1),rt!==null&&ge!==null&&hx(xt,ge,rt,Zt,!0)))}t:{if(j=K?Ge(K):window,rt=j.nodeName&&j.nodeName.toLowerCase(),rt==="select"||rt==="input"&&j.type==="file")var kt=Mm;else if(bm(j))if(Tm)kt=YS;else{kt=kS;var we=XS}else rt=j.nodeName,!rt||rt.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?K&&qu(K.elementType)&&(kt=Mm):kt=qS;if(kt&&(kt=kt(t,K))){Em(xt,kt,a,ct);break t}we&&we(t,j,K)}switch(we=K?Ge(K):window,t){case"focusin":(bm(we)||we.contentEditable==="true")&&(cr=we,of=K,wo=null);break;case"focusout":wo=of=cr=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Lm(xt,a,ct);break;case"selectionchange":if(jS)break;case"keydown":case"keyup":Lm(xt,a,ct)}var Jt;if(ef)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else lr?Sm(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(xm&&a.locale!=="ko"&&(lr||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&lr&&(Jt=hm()):(Ba=ct,Ku="value"in Ba?Ba.value:Ba.textContent,lr=!0)),we=Vc(K,oe),0<we.length&&(oe=new mm(oe,t,null,a,ct),xt.push({event:oe,listeners:we}),Jt?oe.data=Jt:(Jt=ym(a),Jt!==null&&(oe.data=Jt)))),(Jt=BS?FS(t,a):HS(t,a))&&(oe=Vc(K,"onBeforeInput"),0<oe.length&&(we=new mm("onBeforeInput","beforeinput",null,a,ct),xt.push({event:we,listeners:oe}),we.data=Jt)),By(xt,t,K,a,ct)}ux(xt,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Vc(t,n){for(var a=n+"Capture",s=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=yo(t,a),c!=null&&s.unshift(tl(t,c,u)),c=yo(t,n),c!=null&&s.push(tl(t,c,u))),t.tag===3)return s;t=t.return}return[]}function Vy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function hx(t,n,a,s,c){for(var u=n._reactName,x=[];a!==null&&a!==s;){var T=a,B=T.alternate,K=T.stateNode;if(T=T.tag,B!==null&&B===s)break;T!==5&&T!==26&&T!==27||K===null||(B=K,c?(K=yo(a,u),K!=null&&x.unshift(tl(a,K,B))):c||(K=yo(a,u),K!=null&&x.push(tl(a,K,B)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var Xy=/\r\n?/g,ky=/\u0000|\uFFFD/g;function dx(t){return(typeof t=="string"?t:""+t).replace(Xy,`
`).replace(ky,"")}function px(t,n){return n=dx(n),dx(t)===n}function ke(t,n,a,s,c,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||sr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&sr(t,""+s);else return;break;case"className":Pl(t,"class",s);break;case"tabIndex":Pl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Pl(t,a,s);break;case"style":cm(t,s,u);return;case"data":if(n!=="object"){Pl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&ke(t,n,"name",c.name,c,null),ke(t,n,"formEncType",c.formEncType,c,null),ke(t,n,"formMethod",c.formMethod,c,null),ke(t,n,"formTarget",c.formTarget,c,null)):(ke(t,n,"encType",c.encType,c,null),ke(t,n,"method",c.method,c,null),ke(t,n,"target",c.target,c,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=zl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Vi);return;case"onScroll":s!=null&&Te("scroll",t);return;case"onScrollEnd":s!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=zl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Ol(t,"popover",s);break;case"xlinkActuate":ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ra(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ra(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ra(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ra(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Ol(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cS.get(a)||a,Ol(t,a,s);else return}_e=!0}function kh(t,n,a,s,c,u){switch(a){case"style":cm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));u?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")sr(t,s);else if(typeof s=="number"||typeof s=="bigint")sr(t,""+s);else return;break;case"onScroll":s!=null&&Te("scroll",t);return;case"onScrollEnd":s!=null&&Te("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ia.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Ht]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,c);break t}_e=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ol(t,a,s)}return}_e=!0}function Pn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var s=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":s=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ke(t,n,u,x,a,null)}}c&&ke(t,n,"srcSet",a.srcSet,a,null),s&&ke(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var T=u=x=c=null,B=null,K=null;for(s in a)if(a.hasOwnProperty(s)){var ct=a[s];if(ct!=null)switch(s){case"name":c=ct;break;case"type":x=ct;break;case"checked":B=ct;break;case"defaultChecked":K=ct;break;case"value":u=ct;break;case"defaultValue":T=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(r(137,n));break;default:ke(t,n,s,ct,a,null)}}sm(t,u,T,B,K,x,c,!1);return;case"select":Te("invalid",t),s=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(T=a[c],T!=null))switch(c){case"value":u=T;break;case"defaultValue":x=T;break;case"multiple":s=T;default:ke(t,n,c,T,a,null)}n=u,a=x,t.multiple=!!s,n!=null?ar(t,!!s,n,!1):a!=null&&ar(t,!!s,a,!0);return;case"textarea":Te("invalid",t),u=c=s=null;for(x in a)if(a.hasOwnProperty(x)&&(T=a[x],T!=null))switch(x){case"value":s=T;break;case"defaultValue":c=T;break;case"children":u=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(91));break;default:ke(t,n,x,T,a,null)}om(t,s,c,u);return;case"option":for(B in a)a.hasOwnProperty(B)&&(s=a[B],s!=null)&&(B==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":ke(t,n,B,s,a,null));return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(s=0;s<$o.length;s++)Te($o[s],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(s=a[K],s!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ke(t,n,K,s,a,null)}return;default:if(qu(n)){for(ct in a)a.hasOwnProperty(ct)&&(s=a[ct],s!==void 0&&kh(t,n,ct,s,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(s=a[T],s!=null&&ke(t,n,T,s,a,null))}var qy={};function Yy(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,T=null,B=null,K=null,ct=null;for(rt in a){var xt=a[rt];if(a.hasOwnProperty(rt)&&xt!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":B=xt;default:s.hasOwnProperty(rt)||ke(t,n,rt,null,s,xt)}}for(var j in s){var rt=s[j];if(xt=a[j],s.hasOwnProperty(j)&&(rt!=null||xt!=null))switch(j){case"type":rt!==xt&&(_e=!0),u=rt;break;case"name":rt!==xt&&(_e=!0),c=rt;break;case"checked":rt!==xt&&(_e=!0),K=rt;break;case"defaultChecked":rt!==xt&&(_e=!0),ct=rt;break;case"value":rt!==xt&&(_e=!0),x=rt;break;case"defaultValue":rt!==xt&&(_e=!0),T=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:rt!==xt&&ke(t,n,j,rt,s,xt)}}Xu(t,x,T,B,K,ct,u,c);return;case"select":rt=x=T=j=null;for(u in a)if(B=a[u],a.hasOwnProperty(u)&&B!=null)switch(u){case"value":break;case"multiple":rt=B;default:s.hasOwnProperty(u)||ke(t,n,u,null,s,B)}for(c in s)if(u=s[c],B=a[c],s.hasOwnProperty(c)&&(u!=null||B!=null))switch(c){case"value":u!==B&&(_e=!0),j=u;break;case"defaultValue":u!==B&&(_e=!0),T=u;break;case"multiple":u!==B&&(_e=!0),x=u;default:u!==B&&ke(t,n,c,u,s,B)}n=T,a=x,s=rt,j!=null?ar(t,!!a,j,!1):!!s!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":rt=j=null;for(T in a)if(c=a[T],a.hasOwnProperty(T)&&c!=null&&!s.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:ke(t,n,T,null,s,c)}for(x in s)if(c=s[x],u=a[x],s.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(_e=!0),j=c;break;case"defaultValue":c!==u&&(_e=!0),rt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==u&&ke(t,n,x,c,s,u)}rm(t,j,rt);return;case"option":for(var It in a)j=a[It],a.hasOwnProperty(It)&&j!=null&&!s.hasOwnProperty(It)&&(It==="selected"?t.selected=!1:ke(t,n,It,null,s,j));for(B in s)j=s[B],rt=a[B],s.hasOwnProperty(B)&&j!==rt&&(j!=null||rt!=null)&&(B==="selected"?(j!==rt&&(_e=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol"):ke(t,n,B,j,s,rt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in a)j=a[Zt],a.hasOwnProperty(Zt)&&j!=null&&!s.hasOwnProperty(Zt)&&ke(t,n,Zt,null,s,j);for(K in s)if(j=s[K],rt=a[K],s.hasOwnProperty(K)&&j!==rt&&(j!=null||rt!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(r(137,n));break;default:ke(t,n,K,j,s,rt)}return;default:if(qu(n)){for(var ge in a)j=a[ge],a.hasOwnProperty(ge)&&j!==void 0&&!s.hasOwnProperty(ge)&&kh(t,n,ge,void 0,s,j);for(ct in s)j=s[ct],rt=a[ct],!s.hasOwnProperty(ct)||j===rt||j===void 0&&rt===void 0||kh(t,n,ct,j,s,rt);return}}for(var Z in a)j=a[Z],a.hasOwnProperty(Z)&&j!=null&&!s.hasOwnProperty(Z)&&ke(t,n,Z,null,s,j);for(xt in s)j=s[xt],rt=a[xt],!s.hasOwnProperty(xt)||j===rt||j==null&&rt==null||ke(t,n,xt,j,s,rt)}function mx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Wy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var c=a[s],u=c.transferSize,x=c.initiatorType,T=c.duration;if(u&&T&&mx(x)){for(x=0,T=c.responseEnd,s+=1;s<a.length;s++){var B=a[s],K=B.startTime;if(K>T)break;var ct=B.transferSize,xt=B.initiatorType;ct&&mx(xt)&&(B=B.responseEnd,x+=ct*(B<T?1:(T-K)/(B-K)))}if(--s,n+=8*(u+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var qh=null,Yh=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function gx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xx(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function _x(t,n,a,s){return a=el(a).createElement(t),a[Lt]=s,a[Ht]=n,Pn(a,t,n),Pe(a),a}function Wh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jh=null;function jy(){var t=window.event;return t&&t.type==="popstate"?t===jh?!1:(jh=t,!0):(jh=null,!1)}var Zh=typeof setTimeout=="function"?setTimeout:void 0,Zy=typeof clearTimeout=="function"?clearTimeout:void 0,vx=typeof Promise=="function"?Promise:void 0,Sx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zh,Ky=typeof queueMicrotask=="function"?queueMicrotask:typeof vx<"u"?function(t){return vx.resolve(null).then(t).catch(Qy)}:Zh;function Qy(t){setTimeout(function(){throw t})}function as(t){return t==="head"}function yx(t,n){var a=n,s=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(c),Vr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")id(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,id(a);for(var u=a.firstChild;u;){var x=u.nextSibling,T=u.nodeName;u[Le]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&id(t.ownerDocument.body);a=c}while(a);Vr(n)}function bx(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Ex(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var c=s=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Mx(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Jy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Kh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return Jy(n,a,t)}function $y(t){return t.documentElement.clientHeight}function tb(t){this.addEventListener("load",t),this.addEventListener("error",t)}function eb(t,n,a,s,c,u,x,T,B){var K=n.nodeType===9?n:n.ownerDocument;try{var ct=K.startViewTransition({update:function(){var j=K.defaultView,rt=j.navigation&&j.navigation.transition,It=K.fonts.status;s();var Zt=[];if(It==="loaded"&&($y(K),K.fonts.status==="loading"&&Zt.push(K.fonts.ready)),It=Zt.length,t!==null)for(var ge=t.suspenseyImages,Z=0,k=0;k<ge.length;k++){var it=ge[k];if(!it.complete){var gt=it.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<j.innerHeight&&gt.left<j.innerWidth){if(Z+=qx(it),Z>qc){Zt.length=It;break}it=new Promise(tb.bind(it)),Zt.push(it)}}}if(0<Zt.length)return j=Promise.race([Promise.all(Zt),new Promise(function(kt){return setTimeout(kt,500)})]).then(c,c),(rt?Promise.allSettled([rt.finished,j]):j).then(u,u);if(c(),rt)return rt.finished.then(u,u);u()},types:a});K.__reactViewTransition=ct;var xt=[];return ct.ready.then(function(){for(var j=K.documentElement.getAnimations({subtree:!0}),rt=0;rt<j.length;rt++){var It=j[rt],Zt=It.effect,ge=Zt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){xt.push(It),It=Zt.getKeyframes();for(var Z=ge=void 0,k=!0,it=0;it<It.length;it++){var gt=It[it],kt=gt.width;if(ge===void 0)ge=kt;else if(ge!==kt){k=!1;break}if(kt=gt.height,Z===void 0)Z=kt;else if(Z!==kt){k=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}k&&ge!==void 0&&Z!==void 0&&(Zt.setKeyframes(It),k=getComputedStyle(Zt.target,Zt.pseudoElement),k.width!==ge||k.height!==Z)&&(k=It[0],k.width=ge,k.height=Z,k=It[It.length-1],k.width=ge,k.height=Z,Zt.setKeyframes(It))}}x()},function(j){K.__reactViewTransition===ct&&(K.__reactViewTransition=null);try{typeof j=="object"&&j!==null&&j.name==="InvalidStateError"&&(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null),j!==null&&B(j)}finally{s(),c(),x()}}),ct.finished.finally(function(){for(var j=0;j<xt.length;j++)xt[j].cancel();K.__reactViewTransition===ct&&(K.__reactViewTransition=null),T()}),ct}catch{return s(),c(),x(),null}}function ks(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}ks.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},ks.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[c])}return s},ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Tx(t){return{name:t,group:new ks("group",t),imagePair:new ks("image-pair",t),old:new ks("old",t),new:new ks("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Rx(u,t,n,a)===-1){var x=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(B){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),s!==null&&(c=x.removeEventListener.bind(x,t,n,a),s.addEventListener("abort",c,{once:!0}),c=s.removeEventListener.bind(s,"abort",c)),s=zr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:c}),m(this._fragmentFiber.child,!1,nb,t,T,s)}this._eventListeners=u}};function nb(t,n,a,s){return E(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Rx(s,t,n,a),n!==-1)){var c=s[n];a=c.attachedListener;var u=c.cleanup;c=zr(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,ib,t,a,c),s.splice(n,1),u!==null&&u()}};function ib(t,n,a,s){return E(t).removeEventListener(n,a,s),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ax(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Rx(t,n,a,s){if(t.length===0)return-1;s=Ax(s);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Ax(u.optionsOrUseCapture)===s)return c}return-1}ui.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=E(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];s.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],s.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Cx,t,void 0,void 0)};function Cx(t,n){return t.tag===6?!1:(t=E(t),mb(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Cx(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=E(t),t=el(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,ab,t,void 0,void 0))};function ab(t,n){return t.tag===6?!1:(t=E(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,sb,t,void 0,void 0)};function sb(t,n){return t.tag===6||(t=E(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,rb,t,void 0,void 0);for(var a=n=0;a<Pi.length;a++){var s=Pi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Pi[n++]=s}Pi.length=n}};function rb(t,n){return t.tag===6||(t=E(t),n.unobserve(t)),!1}var Pi=[],Jh=!1;function ob(t,n,a){Pi.push({fragmentInstance:t,observer:n,instance:a}),Jh||(Jh=!0,gb(function(){Jh=!1;var s=Pi;Pi=[];for(var c=0;c<s.length;c++){var u=s[c];u.observer.unobserve(u.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,lb,t,void 0,void 0),t};function lb(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=E(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:E(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var s=E(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=s=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=A(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=E(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=E(a[0]),c=E(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),T=c.compareDocumentPosition(t),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=s&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&c===t||B||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cb(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cb(t,n,a,s,c){var u=Ue(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=S(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=O(a,u,z),n===null?n=!1:(m(n,!0,N,u,a),u=_,_=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=O(s,u,z),n===null?n=!1:(m(n,!0,U,u,s),u=_,P=_=null,n=u!==null)),n):!1}function wx(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=A(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=E(s),wx(t,a);return}if(s=E(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var c=n[s];c.tag===6?(c=E(c),wx(c,a)):E(c).scrollIntoView(t),s+=a?-1:1}};function ub(t,n){return t=E(t),Dx(t,n),!1}function Dx(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ux(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.addEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,T=0;T<Pi.length;T++){var B=Pi[T];(B.fragmentInstance!==n||B.observer!==u||B.instance!==t)&&(Pi[x++]=B)}Pi.length=x,u.observe(t)}),Dx(t,n))}function fb(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s];t.removeEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?ob(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function $h(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),Ke(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function hb(t,n,a,s){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Le])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Mi(t.nextSibling),t===null)break}return null}function db(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Mi(t.nextSibling),t===null))return null;return t}function Nx(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Mi(t.nextSibling),t===null))return null;return t}function td(t){return t.data==="$?"||t.data==="$~"}function ed(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pb(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var nd=null;function Lx(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Ox(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function mb(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function gb(t){Sx(function(){Sx(function(n){return t(n)})})}function Px(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function zx(t,n,a){for(var s in a){var c=a[s];a.hasOwnProperty(s)&&c!=null&&ke(t,n,s,null,qy,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),Ke(t)}function id(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ke(t)}var Ti=new Map,Ix=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=qt.d;qt.d={f:xb,r:_b,D:vb,C:Sb,L:yb,m:bb,X:Mb,S:Eb,M:Tb};function xb(){var t=va.f(),n=zc();return t||n}function _b(t){var n=Qt(t);n!==null&&n.tag===5&&n.type==="form"?F0(n):va.r(t)}var Ir=typeof document>"u"?null:document;function Bx(t,n,a){var s=Ir;if(s&&typeof n=="string"&&n){var c=xi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Ix.has(c)||(Ix.add(c),t={rel:t,crossOrigin:a,href:n},s.querySelector(c)===null&&(n=s.createElement("link"),Pn(n,"link",t),Pe(n),s.head.appendChild(n)))}}function vb(t){va.D(t),Bx("dns-prefetch",t,null)}function Sb(t,n){va.C(t,n),Bx("preconnect",t,n)}function yb(t,n,a){va.L(t,n,a);var s=Ir;if(s&&t&&n){var c='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+xi(a.imageSizes)+'"]')):c+='[href="'+xi(t)+'"]';var u=c;switch(n){case"style":u=Br(t);break;case"script":u=Fr(t)}if(!(Ti.has(u)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ti.set(u,t),s.querySelector(c)!==null||n==="style"&&s.querySelector(il(u))||n==="script"&&s.querySelector(al(u))))){var x=s.createElement("link");Pn(x,"link",t),n==="style"&&(x[Ze]=!0,x.onload=x.onerror=function(){sa(x)}),Pe(x),s.head.appendChild(x)}}}function bb(t,n){va.m(t,n);var a=Ir;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+xi(s)+'"][href="'+xi(t)+'"]',u=c;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Fr(t)}if(!Ti.has(u)&&(t=L({rel:"modulepreload",href:t},n),Ti.set(u,t),a.querySelector(c)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(u)))return}s=a.createElement("link"),Pn(s,"link",t),Pe(s),a.head.appendChild(s)}}}function Eb(t,n,a){va.S(t,n,a);var s=Ir;if(s&&t){var c=be(s).hoistableStyles,u=Br(t);n=n||"default";var x=c.get(u);if(!x){var T={loading:0,preload:null};if(x=s.querySelector(il(u)))T.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ti.get(u))&&ad(t,a);var B=x=s.createElement("link");Pe(B),Pn(B,"link",t),B._p=new Promise(function(K,ct){B.onload=K,B.onerror=ct}),B.addEventListener("load",function(){T.loading|=1}),B.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Xc(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:T},c.set(u,x)}}}function Mb(t,n){va.X(t,n);var a=Ir;if(a&&t){var s=be(a).hoistableScripts,c=Fr(t),u=s.get(c);u||(u=a.querySelector(al(c)),u||(t=L({src:t,async:!0},n),(n=Ti.get(c))&&sd(t,n),u=a.createElement("script"),Pe(u),Pn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Tb(t,n){va.M(t,n);var a=Ir;if(a&&t){var s=be(a).hoistableScripts,c=Fr(t),u=s.get(c);u||(u=a.querySelector(al(c)),u||(t=L({src:t,async:!0,type:"module"},n),(n=Ti.get(c))&&sd(t,n),u=a.createElement("script"),Pe(u),Pn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(c,u))}}function Fx(t,n,a,s){var c=(c=Wt.current)?nl(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=be(c).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var u=be(c).hoistableStyles,x=u.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,x),(u=c.querySelector(il(t)))?u._p||(x.instance=u,x.state.loading=5):(u=Ti.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(t,u)),Ab(c,t,u,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=be(c).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Br(t){return'href="'+xi(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function Hx(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function Ab(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ze]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ze]=!0,n.onload=n.onerror=sa.bind(null,n),Pn(n,"link",a),Pe(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Fr(t){return'[src="'+xi(t)+'"]'}function al(t){return"script[async]"+t}function Gx(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+xi(a.href)+'"]');if(s)return n.instance=s,Pe(s),s;var c=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Pe(s),Pn(s,"style",c),Xc(s,a.precedence,t),n.instance=s;case"stylesheet":c=Br(a.href);var u=t.querySelector(il(c));if(u)return n.state.loading|=4,n.instance=u,Pe(u),u;s=Hx(a),(c=Ti.get(c))&&ad(s,c),u=(t.ownerDocument||t).createElement("link"),Pe(u);var x=u;return x._p=new Promise(function(T,B){x.onload=T,x.onerror=B}),Pn(u,"link",s),n.state.loading|=4,Xc(u,a.precedence,t),n.instance=u;case"script":return u=Fr(a.src),(c=t.querySelector(al(u)))?(n.instance=c,Pe(c),c):(s=a,(c=Ti.get(u))&&(s=L({},a),sd(s,c)),t=t.ownerDocument||t,c=t.createElement("script"),Pe(c),Pn(c,"link",s),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Xc(s,a.precedence,t));return n.instance}function Xc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=s.length?s[s.length-1]:null,u=c,x=0;x<s.length;x++){var T=s[x];if(T.dataset.precedence===n)u=T;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var kc=null;function Vx(t,n,a){if(kc===null){var s=new Map,c=kc=new Map;c.set(a,s)}else c=kc,s=c.get(a),s||(s=new Map,c.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[Le]||u[Lt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=t+x;var T=s.get(x);T?T.push(u):s.set(x,[u])}}return s}function rd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Rb(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Xx(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function kx(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function qx(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Yx(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=qx(n),t.suspenseyImages.push(n)),t=Db.bind(t),n.decode().then(t,t))}function Cb(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Br(s.href),u=n.querySelector(il(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Pe(u);return}u=n.ownerDocument||n,s=Hx(s),(c=Ti.get(c))&&ad(s,c),u=u.createElement("link"),Pe(u);var x=u;x._p=new Promise(function(T,B){x.onload=T,x.onerror=B}),Pn(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qc=0;function wb(t,n){return t.stylesheets&&t.count===0&&Wc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&qc===0&&(qc=62500*Wy());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>qc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(c)}}:null}function Wx(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,Wx(this)}function Db(){this.imgCount--,Wx(this)}var Yc=null;function Wc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(Ub,t),Yc=null,sl.call(t))}function Ub(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var s=a.get(null);else{a=new Map,Yc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||s,u===s&&a.set(null,c),a.set(x,c),this.count++,s=sl.bind(this),c.addEventListener("load",s),c.addEventListener("error",s),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:nt,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function Nb(t,n,a,s,c,u,x,T,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vo(0),this.hiddenUpdates=vo(null),this.identifierPrefix=s,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function jx(t,n,a,s,c,u,x,T,B,K,ct,xt){return t=new Nb(t,n,a,x,B,K,ct,xt,T),n=1,u===!0&&(n|=24),u=Zn(3,null,null,n),t.current=u,u.stateNode=t,n=yf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Tf(u),t}function Zx(t){return t?(t=hr,t):hr}function Kx(t,n,a,s,c,u){c=Zx(c),s.context===null?s.context=c:s.pendingContext=c,s=Ya(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Wa(t,s,n),a!==null&&($n(a,t,n),zo(a,t,n))}function Qx(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function od(t,n){Qx(t,n),(t=t.alternate)&&Qx(t,n)}function Jx(t){if(t.tag===13||t.tag===31){var n=Rs(t,67108864);n!==null&&$n(n,t,67108864),od(t,67108864)}}function $x(t){if(t.tag===13||t.tag===31){var n=ci();n=J(n);var a=Rs(t,n);a!==null&&$n(a,t,n),od(t,n)}}var Gr=!0;function Lb(t,n,a,s){var c=Tt.T;Tt.T=null;var u=qt.p;try{qt.p=2,ld(t,n,a,s)}finally{qt.p=u,Tt.T=c}}function Ob(t,n,a,s){var c=Tt.T;Tt.T=null;var u=qt.p;try{qt.p=8,ld(t,n,a,s)}finally{qt.p=u,Tt.T=c}}function ld(t,n,a,s){if(Gr){var c=cd(s);if(c===null)Xh(t,n,s,jc,a),e_(t,s);else if(zb(c,t,n,a,s))s.stopPropagation();else if(e_(t,s),n&4&&-1<Pb.indexOf(t)){for(;c!==null;){var u=Qt(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=gi(u.pendingLanes);if(x!==0){var T=u;for(T.pendingLanes|=2,T.entangledLanes|=2;x;){var B=1<<31-Gn(x);T.entanglements[1]|=B,x&=~B}Ji(u),(Fe&6)===0&&(Lc=F()+500,Jo(0))}}break;case 31:case 13:T=Rs(u,2),T!==null&&$n(T,u,2),zc(),od(u,2)}if(u=cd(s),u===null&&Xh(t,n,s,jc,a),u===c)break;c=u}c!==null&&s.stopPropagation()}else Xh(t,n,s,null,a)}}function cd(t){return t=Wu(t),ud(t)}var jc=null;function ud(t){if(jc=null,t=Ue(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return jc=t,null}function t_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Nt()){case Rt:return 2;case zt:return 8;case At:case yt:return 32;case jt:return 268435456;default:return 32}default:return 32}}var fd=!1,ss=null,rs=null,os=null,rl=new Map,ol=new Map,ls=[],Pb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function e_(t,n){switch(t){case"focusin":case"focusout":ss=null;break;case"dragenter":case"dragleave":rs=null;break;case"mouseover":case"mouseout":os=null;break;case"pointerover":case"pointerout":rl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,s,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Qt(n),n!==null&&Jx(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function zb(t,n,a,s,c){switch(n){case"focusin":return ss=ll(ss,t,n,a,s,c),!0;case"dragenter":return rs=ll(rs,t,n,a,s,c),!0;case"mouseover":return os=ll(os,t,n,a,s,c),!0;case"pointerover":var u=c.pointerId;return rl.set(u,ll(rl.get(u)||null,t,n,a,s,c)),!0;case"gotpointercapture":return u=c.pointerId,ol.set(u,ll(ol.get(u)||null,t,n,a,s,c)),!0}return!1}function n_(t){var n=Ue(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,et(t.priority,function(){$x(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,et(t.priority,function(){$x(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Yu=s,a.target.dispatchEvent(s),Yu=null}else return n=Qt(a),n!==null&&Jx(n),t.blockedOn=a,!1;n.shift()}return!0}function i_(t,n,a){Zc(t)&&a.delete(n)}function Ib(){fd=!1,ss!==null&&Zc(ss)&&(ss=null),rs!==null&&Zc(rs)&&(rs=null),os!==null&&Zc(os)&&(os=null),rl.forEach(i_),ol.forEach(i_)}function Kc(t,n){t.blockedOn===n&&(t.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Ib)))}var Qc=null;function a_(t){Qc!==t&&(Qc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qc===t&&(Qc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],c=t[n+2];if(typeof s!="function"){if(ud(s||a)===null)continue;break}var u=Qt(a);u!==null&&(t.splice(n,3),n-=3,Yf(u,{pending:!0,data:c,method:a.method,action:s},s,c))}}))}function Vr(t){function n(B){return Kc(B,t)}ss!==null&&Kc(ss,t),rs!==null&&Kc(rs,t),os!==null&&Kc(os,t),rl.forEach(n),ol.forEach(n);for(var a=0;a<ls.length;a++){var s=ls[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ls.length&&(a=ls[0],a.blockedOn===null);)n_(a),a.blockedOn===null&&ls.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var c=a[s],u=a[s+1],x=c[Ht]||null;if(typeof u=="function")x||a_(a);else if(x){var T=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Ht]||null)T=x.formAction;else if(ud(c)!==null)continue}else T=x.action;typeof T=="function"?a[s+1]=T:(a.splice(s,3),s-=3),a_(a)}}}function s_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function hd(t){this._internalRoot=t}Jc.prototype.render=hd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ci();Kx(a,s,t,n,null,null)},Jc.prototype.unmount=hd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Kx(t.current,2,null,t,null,null),zc(),n[Xt]=null}};function Jc(t){this._internalRoot=t}Jc.prototype.unstable_scheduleHydration=function(t){if(t){var n=dt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ls.length&&n!==0&&n<ls[a].priority;a++);ls.splice(a,0,t),a===0&&n_(t)}};var r_=e.version;if(r_!=="19.3.1")throw Error(r(527,r_,"19.3.1"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Bb={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$c.isDisabled&&$c.supportsFiber)try{Ne=$c.inject(Bb),tn=$c}catch{}}return cl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",c=Z0,u=K0,x=Q0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=jx(t,1,!1,null,null,a,s,null,c,u,x,s_),t[Xt]=n.current,Vh(t),new hd(n)},cl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,c="",u=Z0,x=K0,T=Q0,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=jx(t,1,!0,n,a??null,s,c,B,u,x,T,s_),n.context=Zx(null),a=n.current,s=ci(),s=J(s),c=Ya(s),c.callback=null,Wa(a,c,s),a=s,n.current.lanes=a,Ms(n,a),Ji(n),t[Xt]=n.current,Vh(t),new Jc(n)},cl.version="19.3.1",cl}var p_;function Wb(){if(p_)return pd.exports;p_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),pd.exports=Yb(),pd.exports}var jb=Wb();const m_=o=>{let e;const i=new Set,r=(p,v)=>{const m=typeof p=="function"?p(e):p;if(!Object.is(m,e)){const S=e;e=v??(typeof m!="object"||m===null)?m:Object.assign({},e,m),i.forEach(M=>M(e,S))}},l=()=>e,d={setState:r,getState:l,getInitialState:()=>g,subscribe:p=>(i.add(p),()=>i.delete(p))},g=e=o(r,l,d);return d},Zb=(o=>o?m_(o):m_),Kb=o=>o;function Qb(o,e=Kb){const i=V.useSyncExternalStore(o.subscribe,V.useCallback(()=>e(o.getState()),[o,e]),()=>e(o.getInitialState()));return V.useDebugValue(i),i}const g_=o=>{const e=Zb(o),i=r=>Qb(e,r);return Object.assign(i,e),i},Jb=(o=>o?g_(o):g_),ao=(o="SH01")=>({name:o,duration:5,direction:"",camera:"Wide",status:"Draft"}),$b={series:"The Little Café",episodes:[{name:"EP01 · 첫 만남",script:"카페에서 두 주인공이 처음 만난다.",scenes:[{name:"SC01 · 카페",shots:[{...ao("SH01 · Establishing"),direction:"카페 전체를 보여준다."},{...ao("SH02 · Dialogue"),duration:8,camera:"Medium",direction:"두 인물이 대화한다."},{...ao("SH03 · Reaction"),duration:4,camera:"Close-up"}]}]}],assets:[{name:"Character A",type:"Character"},{name:"Character B",type:"Character"},{name:"Café Interior",type:"Location"},{name:"Coffee Cup",type:"Prop"}]},Ev="jkai020.studio.v1";function tE(){try{const o=JSON.parse(localStorage.getItem(Ev)||"null");if(o?.episodes?.length&&o.episodes.every(e=>e.scenes?.length&&e.scenes.every(i=>i.shots?.length))&&Array.isArray(o.assets))return o}catch{}return structuredClone($b)}const eE=Jb(o=>({project:tE(),ei:0,si:0,hi:0,edit:e=>o(i=>{const r=structuredClone(i.project);e(r);try{localStorage.setItem(Ev,JSON.stringify(r))}catch{}return{project:r}}),select:(e,i,r)=>o({ei:e,si:i,hi:r})}));const Xp="181",so={ROTATE:0,DOLLY:1,PAN:2},io={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nE=0,x_=1,iE=2,Mv=1,aE=2,Ra=3,Ss=0,ni=1,wa=2,Na=0,ro=1,__=2,v_=3,S_=4,sE=5,Qs=100,rE=101,oE=102,lE=103,cE=104,uE=200,fE=201,hE=202,dE=203,Qd=204,Jd=205,pE=206,mE=207,gE=208,xE=209,_E=210,vE=211,SE=212,yE=213,bE=214,$d=0,tp=1,ep=2,lo=3,np=4,ip=5,ap=6,sp=7,Tv=0,EE=1,ME=2,vs=0,TE=1,AE=2,RE=3,CE=4,wE=5,DE=6,UE=7,Av=300,co=301,uo=302,rp=303,op=304,Iu=306,lp=1e3,Da=1001,cp=1002,pi=1003,NE=1004,tu=1005,wi=1006,_d=1007,$s=1008,na=1009,Rv=1010,Cv=1011,Sl=1012,kp=1013,tr=1014,Ua=1015,po=1016,qp=1017,Yp=1018,yl=1020,wv=35902,Dv=35899,Uv=1021,Nv=1022,Hi=1023,bl=1026,El=1027,Lv=1028,Wp=1029,jp=1030,Zp=1031,Kp=1033,Eu=33776,Mu=33777,Tu=33778,Au=33779,up=35840,fp=35841,hp=35842,dp=35843,pp=36196,mp=37492,gp=37496,xp=37808,_p=37809,vp=37810,Sp=37811,yp=37812,bp=37813,Ep=37814,Mp=37815,Tp=37816,Ap=37817,Rp=37818,Cp=37819,wp=37820,Dp=37821,Up=36492,Np=36494,Lp=36495,Op=36283,Pp=36284,zp=36285,Ip=36286,LE=3200,OE=3201,Ov=0,PE=1,xs="",Ri="srgb",fo="srgb-linear",Du="linear",Ye="srgb",Xr=7680,y_=519,zE=512,IE=513,BE=514,Pv=515,FE=516,HE=517,GE=518,VE=519,b_=35044,E_="300 es",ta=2e3,Uu=2001;function zv(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Nu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function XE(){const o=Nu("canvas");return o.style.display="block",o}const M_={};function T_(...o){const e="THREE."+o.shift();console.log(e,...o)}function he(...o){const e="THREE."+o.shift();console.warn(e,...o)}function un(...o){const e="THREE."+o.shift();console.error(e,...o)}function Ml(...o){const e=o.join(" ");e in M_||(M_[e]=!0,he(...o))}function kE(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}class ir{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=Math.PI/180,Bp=180/Math.PI;function Tl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function Ae(o,e,i){return Math.max(e,Math.min(i,o))}function qE(o,e){return(o%e+e)%e}function vd(o,e,i){return(1-i)*o+i*e}function ul(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const YE={DEG2RAD:Ru};class pe{constructor(e=0,i=0){pe.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ae(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ae(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*l+e.x,this.y=f*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class er{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,h,d){let g=r[l+0],p=r[l+1],v=r[l+2],m=r[l+3],S=f[h+0],M=f[h+1],A=f[h+2],C=f[h+3];if(d<=0){e[i+0]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m;return}if(d>=1){e[i+0]=S,e[i+1]=M,e[i+2]=A,e[i+3]=C;return}if(m!==C||g!==S||p!==M||v!==A){let E=g*S+p*M+v*A+m*C;E<0&&(S=-S,M=-M,A=-A,C=-C,E=-E);let _=1-d;if(E<.9995){const P=Math.acos(E),N=Math.sin(P);_=Math.sin(_*P)/N,d=Math.sin(d*P)/N,g=g*_+S*d,p=p*_+M*d,v=v*_+A*d,m=m*_+C*d}else{g=g*_+S*d,p=p*_+M*d,v=v*_+A*d,m=m*_+C*d;const P=1/Math.sqrt(g*g+p*p+v*v+m*m);g*=P,p*=P,v*=P,m*=P}}e[i]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,f,h){const d=r[l],g=r[l+1],p=r[l+2],v=r[l+3],m=f[h],S=f[h+1],M=f[h+2],A=f[h+3];return e[i]=d*A+v*m+g*M-p*S,e[i+1]=g*A+v*S+p*m-d*M,e[i+2]=p*A+v*M+d*S-g*m,e[i+3]=v*A-d*m-g*S-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,g=Math.sin,p=d(r/2),v=d(l/2),m=d(f/2),S=g(r/2),M=g(l/2),A=g(f/2);switch(h){case"XYZ":this._x=S*v*m+p*M*A,this._y=p*M*m-S*v*A,this._z=p*v*A+S*M*m,this._w=p*v*m-S*M*A;break;case"YXZ":this._x=S*v*m+p*M*A,this._y=p*M*m-S*v*A,this._z=p*v*A-S*M*m,this._w=p*v*m+S*M*A;break;case"ZXY":this._x=S*v*m-p*M*A,this._y=p*M*m+S*v*A,this._z=p*v*A+S*M*m,this._w=p*v*m-S*M*A;break;case"ZYX":this._x=S*v*m-p*M*A,this._y=p*M*m+S*v*A,this._z=p*v*A-S*M*m,this._w=p*v*m+S*M*A;break;case"YZX":this._x=S*v*m+p*M*A,this._y=p*M*m+S*v*A,this._z=p*v*A-S*M*m,this._w=p*v*m-S*M*A;break;case"XZY":this._x=S*v*m-p*M*A,this._y=p*M*m-S*v*A,this._z=p*v*A+S*M*m,this._w=p*v*m+S*M*A;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],h=i[1],d=i[5],g=i[9],p=i[2],v=i[6],m=i[10],S=r+d+m;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-g)*M,this._y=(f-p)*M,this._z=(h-l)*M}else if(r>d&&r>m){const M=2*Math.sqrt(1+r-d-m);this._w=(v-g)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+p)/M}else if(d>m){const M=2*Math.sqrt(1+d-r-m);this._w=(f-p)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(g+v)/M}else{const M=2*Math.sqrt(1+m-r-d);this._w=(h-l)/M,this._x=(f+p)/M,this._y=(g+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,h=e._w,d=i._x,g=i._y,p=i._z,v=i._w;return this._x=r*v+h*d+l*p-f*g,this._y=l*v+h*g+f*d-r*p,this._z=f*v+h*p+r*g-l*d,this._w=h*v-r*d-l*g-f*p,this._onChangeCallback(),this}slerp(e,i){if(i<=0)return this;if(i>=1)return this.copy(e);let r=e._x,l=e._y,f=e._z,h=e._w,d=this.dot(e);d<0&&(r=-r,l=-l,f=-f,h=-h,d=-d);let g=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);g=Math.sin(g*p)/v,i=Math.sin(i*p)/v,this._x=this._x*g+r*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+h*i,this._onChangeCallback()}else this._x=this._x*g+r*i,this._y=this._y*g+l*i,this._z=this._z*g+f*i,this._w=this._w*g+h*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(e=0,i=0,r=0){ut.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(A_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(A_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,h=e.y,d=e.z,g=e.w,p=2*(h*l-d*r),v=2*(d*i-f*l),m=2*(f*r-h*i);return this.x=i+g*p+h*m-d*v,this.y=r+g*v+d*p-f*m,this.z=l+g*m+f*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ae(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-f*d,this.y=f*h-r*g,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ae(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sd=new ut,A_=new er;class xe{constructor(e,i,r,l,f,h,d,g,p){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,g,p)}set(e,i,r,l,f,h,d,g,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=g,v[6]=r,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[3],g=r[6],p=r[1],v=r[4],m=r[7],S=r[2],M=r[5],A=r[8],C=l[0],E=l[3],_=l[6],P=l[1],N=l[4],U=l[7],z=l[2],O=l[5],L=l[8];return f[0]=h*C+d*P+g*z,f[3]=h*E+d*N+g*O,f[6]=h*_+d*U+g*L,f[1]=p*C+v*P+m*z,f[4]=p*E+v*N+m*O,f[7]=p*_+v*U+m*L,f[2]=S*C+M*P+A*z,f[5]=S*E+M*N+A*O,f[8]=S*_+M*U+A*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-r*f*v+r*d*g+l*f*p-l*h*g}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],m=v*h-d*p,S=d*g-v*f,M=p*f-h*g,A=i*m+r*S+l*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=m*C,e[1]=(l*p-v*r)*C,e[2]=(d*r-l*h)*C,e[3]=S*C,e[4]=(v*i-l*g)*C,e[5]=(l*f-d*i)*C,e[6]=M*C,e[7]=(r*g-p*i)*C,e[8]=(h*i-r*f)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,h,d){const g=Math.cos(f),p=Math.sin(f);return this.set(r*g,r*p,-r*(g*h+p*d)+h+e,-l*p,l*g,-l*(-p*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(yd.makeScale(e,i)),this}rotate(e){return this.premultiply(yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yd=new xe,R_=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C_=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WE(){const o={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ye&&(l.r=La(l.r),l.g=La(l.g),l.b=La(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(l.r=oo(l.r),l.g=oo(l.g),l.b=oo(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===xs?Du:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,f){return Ml("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,f)},toWorkingColorSpace:function(l,f){return Ml("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[fo]:{primaries:e,whitePoint:r,transfer:Du,toXYZ:R_,fromXYZ:C_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:R_,fromXYZ:C_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),o}const ze=WE();function La(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let kr;class jE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{kr===void 0&&(kr=Nu("canvas")),kr.width=e.width,kr.height=e.height;const l=kr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=kr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Nu("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=La(f[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(La(i[r]/255)*255):i[r]=La(i[r]);return{data:i,width:e.width,height:e.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ZE=0;class Qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZE++}),this.uuid=Tl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(bd(l[h].image)):f.push(bd(l[h]))}else f=bd(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let KE=0;const Ed=new ut;class Wn extends ir{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,r=Da,l=Da,f=wi,h=$s,d=Hi,g=na,p=Wn.DEFAULT_ANISOTROPY,v=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=Tl(),this.name="",this.source=new Qp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=g,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ed).x}get height(){return this.source.getSize(Ed).y}get depth(){return this.source.getSize(Ed).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){he(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){he(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Av)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lp:e.x=e.x-Math.floor(e.x);break;case Da:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lp:e.y=e.y-Math.floor(e.y);break;case Da:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Av;Wn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,i=0,r=0,l=1){rn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const g=e.elements,p=g[0],v=g[4],m=g[8],S=g[1],M=g[5],A=g[9],C=g[2],E=g[6],_=g[10];if(Math.abs(v-S)<.01&&Math.abs(m-C)<.01&&Math.abs(A-E)<.01){if(Math.abs(v+S)<.1&&Math.abs(m+C)<.1&&Math.abs(A+E)<.1&&Math.abs(p+M+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,U=(M+1)/2,z=(_+1)/2,O=(v+S)/4,L=(m+C)/4,Y=(A+E)/4;return N>U&&N>z?N<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(N),l=O/r,f=L/r):U>z?U<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),r=O/l,f=Y/l):z<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),r=L/f,l=Y/f),this.set(r,l,f,i),this}let P=Math.sqrt((E-A)*(E-A)+(m-C)*(m-C)+(S-v)*(S-v));return Math.abs(P)<.001&&(P=1),this.x=(E-A)/P,this.y=(m-C)/P,this.z=(S-v)/P,this.w=Math.acos((p+M+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ae(this.x,e.x,i.x),this.y=Ae(this.y,e.y,i.y),this.z=Ae(this.z,e.z,i.z),this.w=Ae(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ae(this.x,e,i),this.y=Ae(this.y,e,i),this.z=Ae(this.z,e,i),this.w=Ae(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ae(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QE extends ir{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i);const l={width:e,height:i,depth:r.depth},f=new Wn(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Qp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends QE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Iv extends Wn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=Da,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JE extends Wn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=pi,this.minFilter=pi,this.wrapR=Da,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Al{constructor(e=new ut(1/0,1/0,1/0),i=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(zi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(zi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=zi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,zi):zi.fromBufferAttribute(f,h),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),eu.copy(r.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fl),nu.subVectors(this.max,fl),qr.subVectors(e.a,fl),Yr.subVectors(e.b,fl),Wr.subVectors(e.c,fl),us.subVectors(Yr,qr),fs.subVectors(Wr,Yr),qs.subVectors(qr,Wr);let i=[0,-us.z,us.y,0,-fs.z,fs.y,0,-qs.z,qs.y,us.z,0,-us.x,fs.z,0,-fs.x,qs.z,0,-qs.x,-us.y,us.x,0,-fs.y,fs.x,0,-qs.y,qs.x,0];return!Md(i,qr,Yr,Wr,nu)||(i=[1,0,0,0,1,0,0,0,1],!Md(i,qr,Yr,Wr,nu))?!1:(iu.crossVectors(us,fs),i=[iu.x,iu.y,iu.z],Md(i,qr,Yr,Wr,nu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sa=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],zi=new ut,eu=new Al,qr=new ut,Yr=new ut,Wr=new ut,us=new ut,fs=new ut,qs=new ut,fl=new ut,nu=new ut,iu=new ut,Ys=new ut;function Md(o,e,i,r,l){for(let f=0,h=o.length-3;f<=h;f+=3){Ys.fromArray(o,f);const d=l.x*Math.abs(Ys.x)+l.y*Math.abs(Ys.y)+l.z*Math.abs(Ys.z),g=e.dot(Ys),p=i.dot(Ys),v=r.dot(Ys);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>d)return!1}return!0}const $E=new Al,hl=new ut,Td=new ut;class Bu{constructor(e=new ut,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):$E.setFromPoints(e).getCenter(r);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hl.subVectors(e,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(hl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hl.copy(e.center).add(Td)),this.expandByPoint(hl.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ya=new ut,Ad=new ut,au=new ut,hs=new ut,Rd=new ut,su=new ut,Cd=new ut;class Jp{constructor(e=new ut,i=new ut(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Ad.copy(e).add(i).multiplyScalar(.5),au.copy(i).sub(e).normalize(),hs.copy(this.origin).sub(Ad);const f=e.distanceTo(i)*.5,h=-this.direction.dot(au),d=hs.dot(this.direction),g=-hs.dot(au),p=hs.lengthSq(),v=Math.abs(1-h*h);let m,S,M,A;if(v>0)if(m=h*g-d,S=h*d-g,A=f*v,m>=0)if(S>=-A)if(S<=A){const C=1/v;m*=C,S*=C,M=m*(m+h*S+2*d)+S*(h*m+S+2*g)+p}else S=f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*g)+p;else S=-f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*g)+p;else S<=-A?(m=Math.max(0,-(-h*f+d)),S=m>0?-f:Math.min(Math.max(-f,-g),f),M=-m*m+S*(S+2*g)+p):S<=A?(m=0,S=Math.min(Math.max(-f,-g),f),M=S*(S+2*g)+p):(m=Math.max(0,-(h*f+d)),S=m>0?f:Math.min(Math.max(-f,-g),f),M=-m*m+S*(S+2*g)+p);else S=h>0?-f:f,m=Math.max(0,-(h*S+d)),M=-m*m+S*(S+2*g)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Ad).addScaledVector(au,S),M}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const r=ya.dot(this.direction),l=ya.dot(ya)-r*r,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,h,d,g;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,S=this.origin;return p>=0?(r=(e.min.x-S.x)*p,l=(e.max.x-S.x)*p):(r=(e.max.x-S.x)*p,l=(e.min.x-S.x)*p),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),r>h||f>l||((f>r||isNaN(r))&&(r=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-S.z)*m,g=(e.max.z-S.z)*m):(d=(e.max.z-S.z)*m,g=(e.min.z-S.z)*m),r>g||d>l)||((d>r||r!==r)&&(r=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,r,l,f){Rd.subVectors(i,e),su.subVectors(r,e),Cd.crossVectors(Rd,su);let h=this.direction.dot(Cd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;hs.subVectors(this.origin,e);const g=d*this.direction.dot(su.crossVectors(hs,su));if(g<0)return null;const p=d*this.direction.dot(Rd.cross(hs));if(p<0||g+p>h)return null;const v=-d*hs.dot(Cd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on{constructor(e,i,r,l,f,h,d,g,p,v,m,S,M,A,C,E){on.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,g,p,v,m,S,M,A,C,E)}set(e,i,r,l,f,h,d,g,p,v,m,S,M,A,C,E){const _=this.elements;return _[0]=e,_[4]=i,_[8]=r,_[12]=l,_[1]=f,_[5]=h,_[9]=d,_[13]=g,_[2]=p,_[6]=v,_[10]=m,_[14]=S,_[3]=M,_[7]=A,_[11]=C,_[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new on().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/jr.setFromMatrixColumn(e,0).length(),f=1/jr.setFromMatrixColumn(e,1).length(),h=1/jr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(l),p=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*m,A=d*v,C=d*m;i[0]=g*v,i[4]=-g*m,i[8]=p,i[1]=M+A*p,i[5]=S-C*p,i[9]=-d*g,i[2]=C-S*p,i[6]=A+M*p,i[10]=h*g}else if(e.order==="YXZ"){const S=g*v,M=g*m,A=p*v,C=p*m;i[0]=S+C*d,i[4]=A*d-M,i[8]=h*p,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-A,i[6]=C+S*d,i[10]=h*g}else if(e.order==="ZXY"){const S=g*v,M=g*m,A=p*v,C=p*m;i[0]=S-C*d,i[4]=-h*m,i[8]=A+M*d,i[1]=M+A*d,i[5]=h*v,i[9]=C-S*d,i[2]=-h*p,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const S=h*v,M=h*m,A=d*v,C=d*m;i[0]=g*v,i[4]=A*p-M,i[8]=S*p+C,i[1]=g*m,i[5]=C*p+S,i[9]=M*p-A,i[2]=-p,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const S=h*g,M=h*p,A=d*g,C=d*p;i[0]=g*v,i[4]=C-S*m,i[8]=A*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=M*m+A,i[10]=S-C*m}else if(e.order==="XZY"){const S=h*g,M=h*p,A=d*g,C=d*p;i[0]=g*v,i[4]=-m,i[8]=p*v,i[1]=S*m+C,i[5]=h*v,i[9]=M*m-A,i[2]=A*m-M,i[6]=d*v,i[10]=C*m+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tM,e,eM)}lookAt(e,i,r){const l=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),ds.crossVectors(r,fi),ds.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),ds.crossVectors(r,fi)),ds.normalize(),ru.crossVectors(fi,ds),l[0]=ds.x,l[4]=ru.x,l[8]=fi.x,l[1]=ds.y,l[5]=ru.y,l[9]=fi.y,l[2]=ds.z,l[6]=ru.z,l[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[4],g=r[8],p=r[12],v=r[1],m=r[5],S=r[9],M=r[13],A=r[2],C=r[6],E=r[10],_=r[14],P=r[3],N=r[7],U=r[11],z=r[15],O=l[0],L=l[4],Y=l[8],R=l[12],w=l[1],X=l[5],q=l[9],ft=l[13],mt=l[2],nt=l[6],W=l[10],st=l[14],tt=l[3],_t=l[7],vt=l[11],Ut=l[15];return f[0]=h*O+d*w+g*mt+p*tt,f[4]=h*L+d*X+g*nt+p*_t,f[8]=h*Y+d*q+g*W+p*vt,f[12]=h*R+d*ft+g*st+p*Ut,f[1]=v*O+m*w+S*mt+M*tt,f[5]=v*L+m*X+S*nt+M*_t,f[9]=v*Y+m*q+S*W+M*vt,f[13]=v*R+m*ft+S*st+M*Ut,f[2]=A*O+C*w+E*mt+_*tt,f[6]=A*L+C*X+E*nt+_*_t,f[10]=A*Y+C*q+E*W+_*vt,f[14]=A*R+C*ft+E*st+_*Ut,f[3]=P*O+N*w+U*mt+z*tt,f[7]=P*L+N*X+U*nt+z*_t,f[11]=P*Y+N*q+U*W+z*vt,f[15]=P*R+N*ft+U*st+z*Ut,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],h=e[1],d=e[5],g=e[9],p=e[13],v=e[2],m=e[6],S=e[10],M=e[14],A=e[3],C=e[7],E=e[11],_=e[15];return A*(+f*g*m-l*p*m-f*d*S+r*p*S+l*d*M-r*g*M)+C*(+i*g*M-i*p*S+f*h*S-l*h*M+l*p*v-f*g*v)+E*(+i*p*m-i*d*M-f*h*m+r*h*M+f*d*v-r*p*v)+_*(-l*d*v-i*g*m+i*d*S+l*h*m-r*h*S+r*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],m=e[9],S=e[10],M=e[11],A=e[12],C=e[13],E=e[14],_=e[15],P=m*E*p-C*S*p+C*g*M-d*E*M-m*g*_+d*S*_,N=A*S*p-v*E*p-A*g*M+h*E*M+v*g*_-h*S*_,U=v*C*p-A*m*p+A*d*M-h*C*M-v*d*_+h*m*_,z=A*m*g-v*C*g-A*d*S+h*C*S+v*d*E-h*m*E,O=i*P+r*N+l*U+f*z;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/O;return e[0]=P*L,e[1]=(C*S*f-m*E*f-C*l*M+r*E*M+m*l*_-r*S*_)*L,e[2]=(d*E*f-C*g*f+C*l*p-r*E*p-d*l*_+r*g*_)*L,e[3]=(m*g*f-d*S*f-m*l*p+r*S*p+d*l*M-r*g*M)*L,e[4]=N*L,e[5]=(v*E*f-A*S*f+A*l*M-i*E*M-v*l*_+i*S*_)*L,e[6]=(A*g*f-h*E*f-A*l*p+i*E*p+h*l*_-i*g*_)*L,e[7]=(h*S*f-v*g*f+v*l*p-i*S*p-h*l*M+i*g*M)*L,e[8]=U*L,e[9]=(A*m*f-v*C*f-A*r*M+i*C*M+v*r*_-i*m*_)*L,e[10]=(h*C*f-A*d*f+A*r*p-i*C*p-h*r*_+i*d*_)*L,e[11]=(v*d*f-h*m*f-v*r*p+i*m*p+h*r*M-i*d*M)*L,e[12]=z*L,e[13]=(v*C*l-A*m*l+A*r*S-i*C*S-v*r*E+i*m*E)*L,e[14]=(A*d*l-h*C*l-A*r*g+i*C*g+h*r*E-i*d*E)*L,e[15]=(h*m*l-v*d*l+v*r*g-i*m*g-h*r*S+i*d*S)*L,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,h=e.x,d=e.y,g=e.z,p=f*h,v=f*d;return this.set(p*h+r,p*d-l*g,p*g+l*d,0,p*d+l*g,v*d+r,v*g-l*h,0,p*g-l*d,v*g+l*h,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,h){return this.set(1,r,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,h=i._y,d=i._z,g=i._w,p=f+f,v=h+h,m=d+d,S=f*p,M=f*v,A=f*m,C=h*v,E=h*m,_=d*m,P=g*p,N=g*v,U=g*m,z=r.x,O=r.y,L=r.z;return l[0]=(1-(C+_))*z,l[1]=(M+U)*z,l[2]=(A-N)*z,l[3]=0,l[4]=(M-U)*O,l[5]=(1-(S+_))*O,l[6]=(E+P)*O,l[7]=0,l[8]=(A+N)*L,l[9]=(E-P)*L,l[10]=(1-(S+C))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=jr.set(l[0],l[1],l[2]).length();const h=jr.set(l[4],l[5],l[6]).length(),d=jr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Ii.copy(this);const p=1/f,v=1/h,m=1/d;return Ii.elements[0]*=p,Ii.elements[1]*=p,Ii.elements[2]*=p,Ii.elements[4]*=v,Ii.elements[5]*=v,Ii.elements[6]*=v,Ii.elements[8]*=m,Ii.elements[9]*=m,Ii.elements[10]*=m,i.setFromRotationMatrix(Ii),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,l,f,h,d=ta,g=!1){const p=this.elements,v=2*f/(i-e),m=2*f/(r-l),S=(i+e)/(i-e),M=(r+l)/(r-l);let A,C;if(g)A=f/(h-f),C=h*f/(h-f);else if(d===ta)A=-(h+f)/(h-f),C=-2*h*f/(h-f);else if(d===Uu)A=-h/(h-f),C=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=m,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=A,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,f,h,d=ta,g=!1){const p=this.elements,v=2/(i-e),m=2/(r-l),S=-(i+e)/(i-e),M=-(r+l)/(r-l);let A,C;if(g)A=1/(h-f),C=h/(h-f);else if(d===ta)A=-2/(h-f),C=-(h+f)/(h-f);else if(d===Uu)A=-1/(h-f),C=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=S,p[1]=0,p[5]=m,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=A,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const jr=new ut,Ii=new on,tM=new ut(0,0,0),eM=new ut(1,1,1),ds=new ut,ru=new ut,fi=new ut,w_=new on,D_=new er;class ia{constructor(e=0,i=0,r=0,l=ia.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],g=l[1],p=l[5],v=l[9],m=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return w_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return D_.setFromEuler(this),this.setFromQuaternion(D_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ia.DEFAULT_ORDER="XYZ";class Bv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nM=0;const U_=new ut,Zr=new er,ba=new on,ou=new ut,dl=new ut,iM=new ut,aM=new er,N_=new ut(1,0,0),L_=new ut(0,1,0),O_=new ut(0,0,1),P_={type:"added"},sM={type:"removed"},Kr={type:"childadded",child:null},wd={type:"childremoved",child:null};class wn extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const e=new ut,i=new ia,r=new er,l=new ut(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new on},normalMatrix:{value:new xe}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(N_,e)}rotateY(e){return this.rotateOnAxis(L_,e)}rotateZ(e){return this.rotateOnAxis(O_,e)}translateOnAxis(e,i){return U_.copy(e).applyQuaternion(this.quaternion),this.position.add(U_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(N_,e)}translateY(e){return this.translateOnAxis(L_,e)}translateZ(e){return this.translateOnAxis(O_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ba.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ou.copy(e):ou.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ba.lookAt(dl,ou,this.up):ba.lookAt(ou,dl,this.up),this.quaternion.setFromRotationMatrix(ba),l&&(ba.extractRotation(l.matrixWorld),Zr.setFromRotationMatrix(ba),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(un("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P_),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(sM),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ba.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ba.multiply(e.parent.matrixWorld)),e.applyMatrix4(ba),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P_),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,e,iM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,aM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const m=g[p];f(e.shapes,m)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,p=this.material.length;g<p;g++)d.push(f(e.materials,this.material[g]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(f(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),p=h(e.textures),v=h(e.images),m=h(e.shapes),S=h(e.skeletons),M=h(e.animations),A=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),A.length>0&&(r.nodes=A)}return r.object=l,r;function h(d){const g=[];for(const p in d){const v=d[p];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}wn.DEFAULT_UP=new ut(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new ut,Ea=new ut,Dd=new ut,Ma=new ut,Qr=new ut,Jr=new ut,z_=new ut,Ud=new ut,Nd=new ut,Ld=new ut,Od=new rn,Pd=new rn,zd=new rn;class Fi{constructor(e=new ut,i=new ut,r=new ut){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Bi.subVectors(e,i),l.cross(Bi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Bi.subVectors(l,i),Ea.subVectors(r,i),Dd.subVectors(e,i);const h=Bi.dot(Bi),d=Bi.dot(Ea),g=Bi.dot(Dd),p=Ea.dot(Ea),v=Ea.dot(Dd),m=h*p-d*d;if(m===0)return f.set(0,0,0),null;const S=1/m,M=(p*g-d*v)*S,A=(h*v-d*g)*S;return f.set(1-M-A,A,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,r,l,f,h,d,g){return this.getBarycoord(e,i,r,l,Ma)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,Ma.x),g.addScaledVector(h,Ma.y),g.addScaledVector(d,Ma.z),g)}static getInterpolatedAttribute(e,i,r,l,f,h){return Od.setScalar(0),Pd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,r),zd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Od,f.x),h.addScaledVector(Pd,f.y),h.addScaledVector(zd,f.z),h}static isFrontFacing(e,i,r,l){return Bi.subVectors(r,i),Ea.subVectors(e,i),Bi.cross(Ea).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),Bi.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Fi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Fi.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let h,d;Qr.subVectors(l,r),Jr.subVectors(f,r),Ud.subVectors(e,r);const g=Qr.dot(Ud),p=Jr.dot(Ud);if(g<=0&&p<=0)return i.copy(r);Nd.subVectors(e,l);const v=Qr.dot(Nd),m=Jr.dot(Nd);if(v>=0&&m<=v)return i.copy(l);const S=g*m-v*p;if(S<=0&&g>=0&&v<=0)return h=g/(g-v),i.copy(r).addScaledVector(Qr,h);Ld.subVectors(e,f);const M=Qr.dot(Ld),A=Jr.dot(Ld);if(A>=0&&M<=A)return i.copy(f);const C=M*p-g*A;if(C<=0&&p>=0&&A<=0)return d=p/(p-A),i.copy(r).addScaledVector(Jr,d);const E=v*A-M*m;if(E<=0&&m-v>=0&&M-A>=0)return z_.subVectors(f,l),d=(m-v)/(m-v+(M-A)),i.copy(l).addScaledVector(z_,d);const _=1/(E+C+S);return h=C*_,d=S*_,i.copy(r).addScaledVector(Qr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},lu={h:0,s:0,l:0};function Id(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class De{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=r,ze.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=ze.workingColorSpace){if(e=qE(e,1),i=Ae(i,0,1),r=Ae(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Id(h,f,e+1/3),this.g=Id(h,f,e),this.b=Id(h,f,e-1/3)}return ze.colorSpaceToWorking(this,l),this}setStyle(e,i=Ri){function r(f){f!==void 0&&parseFloat(f)<1&&he("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:he("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);he("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ri){const r=Fv[e.toLowerCase()];return r!==void 0?this.setHex(r,i):he("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ri){return ze.workingToColorSpace(Hn.copy(this),e),Math.round(Ae(Hn.r*255,0,255))*65536+Math.round(Ae(Hn.g*255,0,255))*256+Math.round(Ae(Hn.b*255,0,255))}getHexString(e=Ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.workingToColorSpace(Hn.copy(this),i);const r=Hn.r,l=Hn.g,f=Hn.b,h=Math.max(r,l,f),d=Math.min(r,l,f);let g,p;const v=(d+h)/2;if(d===h)g=0,p=0;else{const m=h-d;switch(p=v<=.5?m/(h+d):m/(2-h-d),h){case r:g=(l-f)/m+(l<f?6:0);break;case l:g=(f-r)/m+2;break;case f:g=(r-l)/m+4;break}g/=6}return e.h=g,e.s=p,e.l=v,e}getRGB(e,i=ze.workingColorSpace){return ze.workingToColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Ri){ze.workingToColorSpace(Hn.copy(this),e);const i=Hn.r,r=Hn.g,l=Hn.b;return e!==Ri?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+i,ps.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ps),e.getHSL(lu);const r=vd(ps.h,lu.h,i),l=vd(ps.s,lu.s,i),f=vd(ps.l,lu.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new De;De.NAMES=Fv;let rM=0;class mo extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rM++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=ro,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=Jd,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){he(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){he(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(r.blending=this.blending),this.side!==Ss&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Qd&&(r.blendSrc=this.blendSrc),this.blendDst!==Jd&&(r.blendDst=this.blendDst),this.blendEquation!==Qs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==y_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hv extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=Tv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gn=new ut,cu=new pe;let oM=0;class ea{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oM++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=b_,this.updateRanges=[],this.gpuType=Ua,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)cu.fromBufferAttribute(this,i),cu.applyMatrix3(e),this.setXY(i,cu.x,cu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ul(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=ti(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ul(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ul(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ul(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ul(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),l=ti(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),l=ti(l,this.array),f=ti(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==b_&&(e.usage=this.usage),e}}class Gv extends ea{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Vv extends ea{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class _n extends ea{constructor(e,i,r){super(new Float32Array(e),i,r)}}let lM=0;const Ai=new on,Bd=new wn,$r=new ut,hi=new Al,pl=new Al,Cn=new ut;class mi extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zv(e)?Vv:Gv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new xe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,i,r){return Ai.makeTranslation(e,i,r),this.applyMatrix4(Ai),this}scale(e,i,r){return Ai.makeScale(e,i,r),this.applyMatrix4(Ai),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new _n(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];hi.setFromBufferAttribute(f),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(e){const r=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];pl.setFromBufferAttribute(d),this.morphTargetsRelative?(Cn.addVectors(hi.min,pl.min),hi.expandByPoint(Cn),Cn.addVectors(hi.max,pl.max),hi.expandByPoint(Cn)):(hi.expandByPoint(pl.min),hi.expandByPoint(pl.max))}hi.getCenter(r);let l=0;for(let f=0,h=e.count;f<h;f++)Cn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(Cn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],g=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Cn.fromBufferAttribute(d,p),g&&($r.fromBufferAttribute(e,p),Cn.add($r)),l=Math.max(l,r.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ea(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let Y=0;Y<r.count;Y++)d[Y]=new ut,g[Y]=new ut;const p=new ut,v=new ut,m=new ut,S=new pe,M=new pe,A=new pe,C=new ut,E=new ut;function _(Y,R,w){p.fromBufferAttribute(r,Y),v.fromBufferAttribute(r,R),m.fromBufferAttribute(r,w),S.fromBufferAttribute(f,Y),M.fromBufferAttribute(f,R),A.fromBufferAttribute(f,w),v.sub(p),m.sub(p),M.sub(S),A.sub(S);const X=1/(M.x*A.y-A.x*M.y);isFinite(X)&&(C.copy(v).multiplyScalar(A.y).addScaledVector(m,-M.y).multiplyScalar(X),E.copy(m).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(X),d[Y].add(C),d[R].add(C),d[w].add(C),g[Y].add(E),g[R].add(E),g[w].add(E))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let Y=0,R=P.length;Y<R;++Y){const w=P[Y],X=w.start,q=w.count;for(let ft=X,mt=X+q;ft<mt;ft+=3)_(e.getX(ft+0),e.getX(ft+1),e.getX(ft+2))}const N=new ut,U=new ut,z=new ut,O=new ut;function L(Y){z.fromBufferAttribute(l,Y),O.copy(z);const R=d[Y];N.copy(R),N.sub(z.multiplyScalar(z.dot(R))).normalize(),U.crossVectors(O,R);const X=U.dot(g[Y])<0?-1:1;h.setXYZW(Y,N.x,N.y,N.z,X)}for(let Y=0,R=P.length;Y<R;++Y){const w=P[Y],X=w.start,q=w.count;for(let ft=X,mt=X+q;ft<mt;ft+=3)L(e.getX(ft+0)),L(e.getX(ft+1)),L(e.getX(ft+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ea(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const l=new ut,f=new ut,h=new ut,d=new ut,g=new ut,p=new ut,v=new ut,m=new ut;if(e)for(let S=0,M=e.count;S<M;S+=3){const A=e.getX(S+0),C=e.getX(S+1),E=e.getX(S+2);l.fromBufferAttribute(i,A),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,E),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,C),p.fromBufferAttribute(r,E),d.add(v),g.add(v),p.add(v),r.setXYZ(A,d.x,d.y,d.z),r.setXYZ(C,g.x,g.y,g.z),r.setXYZ(E,p.x,p.y,p.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Cn.fromBufferAttribute(e,i),Cn.normalize(),e.setXYZ(i,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(d,g){const p=d.array,v=d.itemSize,m=d.normalized,S=new p.constructor(g.length*v);let M=0,A=0;for(let C=0,E=g.length;C<E;C++){d.isInterleavedBufferAttribute?M=g[C]*d.data.stride+d.offset:M=g[C]*v;for(let _=0;_<v;_++)S[A++]=p[M++]}return new ea(S,v,m)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new mi,r=this.index.array,l=this.attributes;for(const d in l){const g=l[d],p=e(g,r);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const g=[],p=f[d];for(let v=0,m=p.length;v<m;v++){const S=p[v],M=e(S,r);g.push(M)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const p=r[g];e.data.attributes[g]=p.toJSON(e.data)}const l={};let f=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let m=0,S=p.length;m<S;m++){const M=p[m];v.push(M.toJSON(e.data))}v.length>0&&(l[g]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],m=f[p];for(let S=0,M=m.length;S<M;S++)v.push(m[S].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const I_=new on,Ws=new Jp,uu=new Bu,B_=new ut,fu=new ut,hu=new ut,du=new ut,Fd=new ut,pu=new ut,F_=new ut,mu=new ut;class Oa extends wn{constructor(e=new mi,i=new Hv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){pu.set(0,0,0);for(let g=0,p=f.length;g<p;g++){const v=d[g],m=f[g];v!==0&&(Fd.fromBufferAttribute(m,e),h?pu.addScaledVector(Fd,v):pu.addScaledVector(Fd.sub(i),v))}i.add(pu)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),uu.copy(r.boundingSphere),uu.applyMatrix4(f),Ws.copy(e.ray).recast(e.near),!(uu.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(uu,B_)===null||Ws.origin.distanceToSquared(B_)>(e.far-e.near)**2))&&(I_.copy(f).invert(),Ws.copy(e.ray).applyMatrix4(I_),!(r.boundingBox!==null&&Ws.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Ws)))}_computeIntersections(e,i,r){let l;const f=this.geometry,h=this.material,d=f.index,g=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,C=S.length;A<C;A++){const E=S[A],_=h[E.materialIndex],P=Math.max(E.start,M.start),N=Math.min(d.count,Math.min(E.start+E.count,M.start+M.count));for(let U=P,z=N;U<z;U+=3){const O=d.getX(U),L=d.getX(U+1),Y=d.getX(U+2);l=gu(this,_,e,r,p,v,m,O,L,Y),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=E.materialIndex,i.push(l))}}else{const A=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let E=A,_=C;E<_;E+=3){const P=d.getX(E),N=d.getX(E+1),U=d.getX(E+2);l=gu(this,h,e,r,p,v,m,P,N,U),l&&(l.faceIndex=Math.floor(E/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let A=0,C=S.length;A<C;A++){const E=S[A],_=h[E.materialIndex],P=Math.max(E.start,M.start),N=Math.min(g.count,Math.min(E.start+E.count,M.start+M.count));for(let U=P,z=N;U<z;U+=3){const O=U,L=U+1,Y=U+2;l=gu(this,_,e,r,p,v,m,O,L,Y),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=E.materialIndex,i.push(l))}}else{const A=Math.max(0,M.start),C=Math.min(g.count,M.start+M.count);for(let E=A,_=C;E<_;E+=3){const P=E,N=E+1,U=E+2;l=gu(this,h,e,r,p,v,m,P,N,U),l&&(l.faceIndex=Math.floor(E/3),i.push(l))}}}}function cM(o,e,i,r,l,f,h,d){let g;if(e.side===ni?g=r.intersectTriangle(h,f,l,!0,d):g=r.intersectTriangle(l,f,h,e.side===Ss,d),g===null)return null;mu.copy(d),mu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(mu);return p<i.near||p>i.far?null:{distance:p,point:mu.clone(),object:o}}function gu(o,e,i,r,l,f,h,d,g,p){o.getVertexPosition(d,fu),o.getVertexPosition(g,hu),o.getVertexPosition(p,du);const v=cM(o,e,i,r,fu,hu,du,F_);if(v){const m=new ut;Fi.getBarycoord(F_,fu,hu,du,m),l&&(v.uv=Fi.getInterpolatedAttribute(l,d,g,p,m,new pe)),f&&(v.uv1=Fi.getInterpolatedAttribute(f,d,g,p,m,new pe)),h&&(v.normal=Fi.getInterpolatedAttribute(h,d,g,p,m,new ut),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:g,c:p,normal:new ut,materialIndex:0};Fi.getNormal(fu,hu,du,S.normal),v.face=S,v.barycoord=m}return v}class go extends mi{constructor(e=1,i=1,r=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const g=[],p=[],v=[],m=[];let S=0,M=0;A("z","y","x",-1,-1,r,i,e,h,f,0),A("z","y","x",1,-1,r,i,-e,h,f,1),A("x","z","y",1,1,e,r,i,l,h,2),A("x","z","y",1,-1,e,r,-i,l,h,3),A("x","y","z",1,-1,e,i,r,l,f,4),A("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(g),this.setAttribute("position",new _n(p,3)),this.setAttribute("normal",new _n(v,3)),this.setAttribute("uv",new _n(m,2));function A(C,E,_,P,N,U,z,O,L,Y,R){const w=U/L,X=z/Y,q=U/2,ft=z/2,mt=O/2,nt=L+1,W=Y+1;let st=0,tt=0;const _t=new ut;for(let vt=0;vt<W;vt++){const Ut=vt*X-ft;for(let se=0;se<nt;se++){const Se=se*w-q;_t[C]=Se*P,_t[E]=Ut*N,_t[_]=mt,p.push(_t.x,_t.y,_t.z),_t[C]=0,_t[E]=0,_t[_]=O>0?1:-1,v.push(_t.x,_t.y,_t.z),m.push(se/L),m.push(1-vt/Y),st+=1}}for(let vt=0;vt<Y;vt++)for(let Ut=0;Ut<L;Ut++){const se=S+Ut+nt*vt,Se=S+Ut+nt*(vt+1),H=S+(Ut+1)+nt*(vt+1),pt=S+(Ut+1)+nt*vt;g.push(se,Se,pt),g.push(Se,H,pt),tt+=6}d.addGroup(M,tt,R),M+=tt,S+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ho(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const r=ho(o[i]);for(const l in r)e[l]=r[l]}return e}function uM(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Xv(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const fM={clone:ho,merge:Yn};var hM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pa extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hM,this.fragmentShader=dM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=uM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class kv extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=ta,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ms=new ut,H_=new pe,G_=new pe;class Ci extends kv{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bp*2*Math.atan(Math.tan(Ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,i){return this.getViewBounds(e,H_,G_),i.subVectors(G_,H_)}setViewOffset(e,i,r,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ru*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,p=h.fullHeight;f+=h.offsetX*l/g,i-=h.offsetY*r/p,l*=h.width/g,r*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class pM extends wn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ci(to,eo,e,i);l.layers=this.layers,this.add(l);const f=new Ci(to,eo,e,i);f.layers=this.layers,this.add(f);const h=new Ci(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new Ci(to,eo,e,i);d.layers=this.layers,this.add(d);const g=new Ci(to,eo,e,i);g.layers=this.layers,this.add(g);const p=new Ci(to,eo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,h,d,g]=i;for(const p of i)this.remove(p);if(e===ta)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Uu)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,g,p,v]=this.children,m=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,g),e.setRenderTarget(r,4,l),e.render(i,p),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,S,M),e.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class qv extends Wn{constructor(e=[],i=co,r,l,f,h,d,g,p,v){super(e,i,r,l,f,h,d,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mM extends nr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new qv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new go(5,5,5),f=new Pa({name:"CubemapFromEquirect",uniforms:ho(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ni,blending:Na});f.uniforms.tEquirect.value=i;const h=new Oa(l,f),d=i.minFilter;return i.minFilter===$s&&(i.minFilter=wi),new pM(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(f)}}class _l extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gM={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _l,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _l,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _l,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,h=null;const d=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const C of e.hand.values()){const E=i.getJointPose(C,r),_=this._getHandJoint(p,C);E!==null&&(_.matrix.fromArray(E.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=E.radius),_.visible=E!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],S=v.position.distanceTo(m.position),M=.02,A=.005;p.inputState.pinching&&S>M+A?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&S<=M-A&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(gM)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new _l;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class xM extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ia,this.environmentIntensity=1,this.environmentRotation=new ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class _M extends Wn{constructor(e=null,i=1,r=1,l,f,h,d,g,p=pi,v=pi,m,S){super(null,h,d,g,p,v,l,f,m,S),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gd=new ut,vM=new ut,SM=new xe;class gs{constructor(e=new ut(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=Gd.subVectors(r,i).cross(vM.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Gd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||SM.getNormalMatrix(e),l=this.coplanarPoint(Gd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const js=new Bu,yM=new pe(.5,.5),xu=new ut;class $p{constructor(e=new gs,i=new gs,r=new gs,l=new gs,f=new gs,h=new gs){this.planes=[e,i,r,l,f,h]}set(e,i,r,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ta,r=!1){const l=this.planes,f=e.elements,h=f[0],d=f[1],g=f[2],p=f[3],v=f[4],m=f[5],S=f[6],M=f[7],A=f[8],C=f[9],E=f[10],_=f[11],P=f[12],N=f[13],U=f[14],z=f[15];if(l[0].setComponents(p-h,M-v,_-A,z-P).normalize(),l[1].setComponents(p+h,M+v,_+A,z+P).normalize(),l[2].setComponents(p+d,M+m,_+C,z+N).normalize(),l[3].setComponents(p-d,M-m,_-C,z-N).normalize(),r)l[4].setComponents(g,S,E,U).normalize(),l[5].setComponents(p-g,M-S,_-E,z-U).normalize();else if(l[4].setComponents(p-g,M-S,_-E,z-U).normalize(),i===ta)l[5].setComponents(p+g,M+S,_+E,z+U).normalize();else if(i===Uu)l[5].setComponents(g,S,E,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);const i=yM.distanceTo(e.center);return js.radius=.7071067811865476+i,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(xu.x=l.normal.x>0?e.max.x:e.min.x,xu.y=l.normal.y>0?e.max.y:e.min.y,xu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yv extends mo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lu=new ut,Ou=new ut,V_=new on,ml=new Jp,_u=new Bu,Vd=new ut,X_=new ut;class bM extends wn{constructor(e=new mi,i=new Yv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,f=i.count;l<f;l++)Lu.fromBufferAttribute(i,l-1),Ou.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=Lu.distanceTo(Ou);e.setAttribute("lineDistance",new _n(r,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),_u.copy(r.boundingSphere),_u.applyMatrix4(l),_u.radius+=f,e.ray.intersectsSphere(_u)===!1)return;V_.copy(l).invert(),ml.copy(e.ray).applyMatrix4(V_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=this.isLineSegments?2:1,v=r.index,S=r.attributes.position;if(v!==null){const M=Math.max(0,h.start),A=Math.min(v.count,h.start+h.count);for(let C=M,E=A-1;C<E;C+=p){const _=v.getX(C),P=v.getX(C+1),N=vu(this,e,ml,g,_,P,C);N&&i.push(N)}if(this.isLineLoop){const C=v.getX(A-1),E=v.getX(M),_=vu(this,e,ml,g,C,E,A-1);_&&i.push(_)}}else{const M=Math.max(0,h.start),A=Math.min(S.count,h.start+h.count);for(let C=M,E=A-1;C<E;C+=p){const _=vu(this,e,ml,g,C,C+1,C);_&&i.push(_)}if(this.isLineLoop){const C=vu(this,e,ml,g,A-1,M,A-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function vu(o,e,i,r,l,f,h){const d=o.geometry.attributes.position;if(Lu.fromBufferAttribute(d,l),Ou.fromBufferAttribute(d,f),i.distanceSqToSegment(Lu,Ou,Vd,X_)>r)return;Vd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Vd);if(!(p<e.near||p>e.far))return{distance:p,point:X_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const k_=new ut,q_=new ut;class EM extends bM{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,f=i.count;l<f;l+=2)k_.fromBufferAttribute(i,l),q_.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+k_.distanceTo(q_);e.setAttribute("lineDistance",new _n(r,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wv extends Wn{constructor(e,i,r=tr,l,f,h,d=pi,g=pi,p,v=bl,m=1){if(v!==bl&&v!==El)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:m};super(S,l,f,h,d,g,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class jv extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pu extends mi{constructor(e=1,i=1,r=4,l=8,f=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:l,heightSegments:f},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),l=Math.max(3,Math.floor(l)),f=Math.max(1,Math.floor(f));const h=[],d=[],g=[],p=[],v=i/2,m=Math.PI/2*e,S=i,M=2*m+S,A=r*2+f,C=l+1,E=new ut,_=new ut;for(let P=0;P<=A;P++){let N=0,U=0,z=0,O=0;if(P<=r){const R=P/r,w=R*Math.PI/2;U=-v-e*Math.cos(w),z=e*Math.sin(w),O=-e*Math.cos(w),N=R*m}else if(P<=r+f){const R=(P-r)/f;U=-v+R*i,z=e,O=0,N=m+R*S}else{const R=(P-r-f)/r,w=R*Math.PI/2;U=v+e*Math.sin(w),z=e*Math.cos(w),O=e*Math.sin(w),N=m+S+R*m}const L=Math.max(0,Math.min(1,N/M));let Y=0;P===0?Y=.5/l:P===A&&(Y=-.5/l);for(let R=0;R<=l;R++){const w=R/l,X=w*Math.PI*2,q=Math.sin(X),ft=Math.cos(X);_.x=-z*ft,_.y=U,_.z=z*q,d.push(_.x,_.y,_.z),E.set(-z*ft,O,z*q),E.normalize(),g.push(E.x,E.y,E.z),p.push(w+Y,L)}if(P>0){const R=(P-1)*C;for(let w=0;w<l;w++){const X=R+w,q=R+w+1,ft=P*C+w,mt=P*C+w+1;h.push(X,q,ft),h.push(q,mt,ft)}}}this.setIndex(h),this.setAttribute("position",new _n(d,3)),this.setAttribute("normal",new _n(g,3)),this.setAttribute("uv",new _n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class zu extends mi{constructor(e=1,i=1,r=1,l=32,f=1,h=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:g};const p=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],S=[],M=[];let A=0;const C=[],E=r/2;let _=0;P(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(v),this.setAttribute("position",new _n(m,3)),this.setAttribute("normal",new _n(S,3)),this.setAttribute("uv",new _n(M,2));function P(){const U=new ut,z=new ut;let O=0;const L=(i-e)/r;for(let Y=0;Y<=f;Y++){const R=[],w=Y/f,X=w*(i-e)+e;for(let q=0;q<=l;q++){const ft=q/l,mt=ft*g+d,nt=Math.sin(mt),W=Math.cos(mt);z.x=X*nt,z.y=-w*r+E,z.z=X*W,m.push(z.x,z.y,z.z),U.set(nt,L,W).normalize(),S.push(U.x,U.y,U.z),M.push(ft,1-w),R.push(A++)}C.push(R)}for(let Y=0;Y<l;Y++)for(let R=0;R<f;R++){const w=C[R][Y],X=C[R+1][Y],q=C[R+1][Y+1],ft=C[R][Y+1];(e>0||R!==0)&&(v.push(w,X,ft),O+=3),(i>0||R!==f-1)&&(v.push(X,q,ft),O+=3)}p.addGroup(_,O,0),_+=O}function N(U){const z=A,O=new pe,L=new ut;let Y=0;const R=U===!0?e:i,w=U===!0?1:-1;for(let q=1;q<=l;q++)m.push(0,E*w,0),S.push(0,w,0),M.push(.5,.5),A++;const X=A;for(let q=0;q<=l;q++){const mt=q/l*g+d,nt=Math.cos(mt),W=Math.sin(mt);L.x=R*W,L.y=E*w,L.z=R*nt,m.push(L.x,L.y,L.z),S.push(0,w,0),O.x=nt*.5+.5,O.y=W*.5*w+.5,M.push(O.x,O.y),A++}for(let q=0;q<l;q++){const ft=z+q,mt=X+q;U===!0?v.push(mt,mt+1,ft):v.push(mt+1,mt,ft),Y+=3}p.addGroup(_,Y,U===!0?1:2),_+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rl extends mi{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(r),g=Math.floor(l),p=d+1,v=g+1,m=e/d,S=i/g,M=[],A=[],C=[],E=[];for(let _=0;_<v;_++){const P=_*S-h;for(let N=0;N<p;N++){const U=N*m-f;A.push(U,-P,0),C.push(0,0,1),E.push(N/d),E.push(1-_/g)}}for(let _=0;_<g;_++)for(let P=0;P<d;P++){const N=P+p*_,U=P+p*(_+1),z=P+1+p*(_+1),O=P+1+p*_;M.push(N,U,O),M.push(U,z,O)}this.setIndex(M),this.setAttribute("position",new _n(A,3)),this.setAttribute("normal",new _n(C,3)),this.setAttribute("uv",new _n(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.width,e.height,e.widthSegments,e.heightSegments)}}class tm extends mi{constructor(e=1,i=32,r=16,l=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:f,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const g=Math.min(h+d,Math.PI);let p=0;const v=[],m=new ut,S=new ut,M=[],A=[],C=[],E=[];for(let _=0;_<=r;_++){const P=[],N=_/r;let U=0;_===0&&h===0?U=.5/i:_===r&&g===Math.PI&&(U=-.5/i);for(let z=0;z<=i;z++){const O=z/i;m.x=-e*Math.cos(l+O*f)*Math.sin(h+N*d),m.y=e*Math.cos(h+N*d),m.z=e*Math.sin(l+O*f)*Math.sin(h+N*d),A.push(m.x,m.y,m.z),S.copy(m).normalize(),C.push(S.x,S.y,S.z),E.push(O+U,1-N),P.push(p++)}v.push(P)}for(let _=0;_<r;_++)for(let P=0;P<i;P++){const N=v[_][P+1],U=v[_][P],z=v[_+1][P],O=v[_+1][P+1];(_!==0||h>0)&&M.push(N,U,O),(_!==r-1||g<Math.PI)&&M.push(U,z,O)}this.setIndex(M),this.setAttribute("position",new _n(A,3)),this.setAttribute("normal",new _n(C,3)),this.setAttribute("uv",new _n(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class MM extends mo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ov,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TM extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=LE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class AM extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zv extends wn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class RM extends Zv{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Xd=new on,Y_=new ut,W_=new ut;class CM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=na,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $p,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Y_.setFromMatrixPosition(e.matrixWorld),i.position.copy(Y_),W_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(W_),i.updateMatrixWorld(),Xd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kv extends kv{constructor(e=-1,i=1,r=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class wM extends CM{constructor(){super(new Kv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class DM extends Zv{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new wM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class UM extends Ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class j_{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Ae(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NM extends EM{constructor(e=10,i=10,r=4473924,l=8947848){r=new De(r),l=new De(l);const f=i/2,h=e/i,d=e/2,g=[],p=[];for(let S=0,M=0,A=-d;S<=i;S++,A+=h){g.push(-d,0,A,d,0,A),g.push(A,0,-d,A,0,d);const C=S===f?r:l;C.toArray(p,M),M+=3,C.toArray(p,M),M+=3,C.toArray(p,M),M+=3,C.toArray(p,M),M+=3}const v=new mi;v.setAttribute("position",new _n(g,3)),v.setAttribute("color",new _n(p,3));const m=new Yv({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class LM extends ir{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){he("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Z_(o,e,i,r){const l=OM(r);switch(i){case Uv:return o*e;case Lv:return o*e/l.components*l.byteLength;case Wp:return o*e/l.components*l.byteLength;case jp:return o*e*2/l.components*l.byteLength;case Zp:return o*e*2/l.components*l.byteLength;case Nv:return o*e*3/l.components*l.byteLength;case Hi:return o*e*4/l.components*l.byteLength;case Kp:return o*e*4/l.components*l.byteLength;case Eu:case Mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tu:case Au:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case fp:case dp:return Math.max(o,16)*Math.max(e,8)/4;case up:case hp:return Math.max(o,8)*Math.max(e,8)/2;case pp:case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Up:case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case zp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function OM(o){switch(o){case na:case Rv:return{byteLength:1,components:1};case Sl:case Cv:case po:return{byteLength:2,components:1};case qp:case Yp:return{byteLength:2,components:4};case tr:case kp:case Ua:return{byteLength:4,components:1};case wv:case Dv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xp}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xp);function Qv(){let o=null,e=!1,i=null,r=null;function l(f,h){i(f,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function PM(o){const e=new WeakMap;function i(d,g){const p=d.array,v=d.usage,m=p.byteLength,S=o.createBuffer();o.bindBuffer(g,S),o.bufferData(g,p,v),d.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:S,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,g,p){const v=g.array,m=g.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,v);else{m.sort((M,A)=>M.start-A.start);let S=0;for(let M=1;M<m.length;M++){const A=m[S],C=m[M];C.start<=A.start+A.count+1?A.count=Math.max(A.count,C.start+C.count-A.start):(++S,m[S]=C)}m.length=S+1;for(let M=0,A=m.length;M<A;M++){const C=m[M];o.bufferSubData(p,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,g));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,g),p.version=d.version}}return{get:l,remove:f,update:h}}var zM=`#ifdef USE_ALPHAHASH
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
}`,ve={alphahash_fragment:zM,alphahash_pars_fragment:IM,alphamap_fragment:BM,alphamap_pars_fragment:FM,alphatest_fragment:HM,alphatest_pars_fragment:GM,aomap_fragment:VM,aomap_pars_fragment:XM,batching_pars_vertex:kM,batching_vertex:qM,begin_vertex:YM,beginnormal_vertex:WM,bsdfs:jM,iridescence_fragment:ZM,bumpmap_pars_fragment:KM,clipping_planes_fragment:QM,clipping_planes_pars_fragment:JM,clipping_planes_pars_vertex:$M,clipping_planes_vertex:t3,color_fragment:e3,color_pars_fragment:n3,color_pars_vertex:i3,color_vertex:a3,common:s3,cube_uv_reflection_fragment:r3,defaultnormal_vertex:o3,displacementmap_pars_vertex:l3,displacementmap_vertex:c3,emissivemap_fragment:u3,emissivemap_pars_fragment:f3,colorspace_fragment:h3,colorspace_pars_fragment:d3,envmap_fragment:p3,envmap_common_pars_fragment:m3,envmap_pars_fragment:g3,envmap_pars_vertex:x3,envmap_physical_pars_fragment:C3,envmap_vertex:_3,fog_vertex:v3,fog_pars_vertex:S3,fog_fragment:y3,fog_pars_fragment:b3,gradientmap_pars_fragment:E3,lightmap_pars_fragment:M3,lights_lambert_fragment:T3,lights_lambert_pars_fragment:A3,lights_pars_begin:R3,lights_toon_fragment:w3,lights_toon_pars_fragment:D3,lights_phong_fragment:U3,lights_phong_pars_fragment:N3,lights_physical_fragment:L3,lights_physical_pars_fragment:O3,lights_fragment_begin:P3,lights_fragment_maps:z3,lights_fragment_end:I3,logdepthbuf_fragment:B3,logdepthbuf_pars_fragment:F3,logdepthbuf_pars_vertex:H3,logdepthbuf_vertex:G3,map_fragment:V3,map_pars_fragment:X3,map_particle_fragment:k3,map_particle_pars_fragment:q3,metalnessmap_fragment:Y3,metalnessmap_pars_fragment:W3,morphinstance_vertex:j3,morphcolor_vertex:Z3,morphnormal_vertex:K3,morphtarget_pars_vertex:Q3,morphtarget_vertex:J3,normal_fragment_begin:$3,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:u1,premultiplied_alpha_fragment:f1,project_vertex:h1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:_1,shadowmap_vertex:v1,shadowmask_pars_fragment:S1,skinbase_vertex:y1,skinning_pars_vertex:b1,skinning_vertex:E1,skinnormal_vertex:M1,specularmap_fragment:T1,specularmap_pars_fragment:A1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:w1,transmission_pars_fragment:D1,uv_pars_fragment:U1,uv_pars_vertex:N1,uv_vertex:L1,worldpos_vertex:O1,background_vert:P1,background_frag:z1,backgroundCube_vert:I1,backgroundCube_frag:B1,cube_vert:F1,cube_frag:H1,depth_vert:G1,depth_frag:V1,distanceRGBA_vert:X1,distanceRGBA_frag:k1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:W1,linedashed_frag:j1,meshbasic_vert:Z1,meshbasic_frag:K1,meshlambert_vert:Q1,meshlambert_frag:J1,meshmatcap_vert:$1,meshmatcap_frag:tT,meshnormal_vert:eT,meshnormal_frag:nT,meshphong_vert:iT,meshphong_frag:aT,meshphysical_vert:sT,meshphysical_frag:rT,meshtoon_vert:oT,meshtoon_frag:lT,points_vert:cT,points_frag:uT,shadow_vert:fT,shadow_frag:hT,sprite_vert:dT,sprite_frag:pT},Vt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},$i={basic:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new De(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Yn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Yn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Yn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new De(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Yn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Yn([Vt.points,Vt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Yn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Yn([Vt.common,Vt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Yn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Yn([Vt.sprite,Vt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Yn([Vt.common,Vt.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Yn([Vt.lights,Vt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};$i.physical={uniforms:Yn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Su={r:0,b:0,g:0},Zs=new ia,mT=new on;function gT(o,e,i,r,l,f,h){const d=new De(0);let g=f===!0?0:1,p,v,m=null,S=0,M=null;function A(N){let U=N.isScene===!0?N.background:null;return U&&U.isTexture&&(U=(N.backgroundBlurriness>0?i:e).get(U)),U}function C(N){let U=!1;const z=A(N);z===null?_(d,g):z&&z.isColor&&(_(z,1),U=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,h):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function E(N,U){const z=A(U);z&&(z.isCubeTexture||z.mapping===Iu)?(v===void 0&&(v=new Oa(new go(1,1,1),new Pa({name:"BackgroundCubeMaterial",uniforms:ho($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(O,L,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Zs.copy(U.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),v.material.uniforms.envMap.value=z,v.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(mT.makeRotationFromEuler(Zs)),v.material.toneMapped=ze.getTransfer(z.colorSpace)!==Ye,(m!==z||S!==z.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=z,S=z.version,M=o.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):z&&z.isTexture&&(p===void 0&&(p=new Oa(new Rl(2,2),new Pa({name:"BackgroundMaterial",uniforms:ho($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=z,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.toneMapped=ze.getTransfer(z.colorSpace)!==Ye,z.matrixAutoUpdate===!0&&z.updateMatrix(),p.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||S!==z.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,m=z,S=z.version,M=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function _(N,U){N.getRGB(Su,Xv(o)),r.buffers.color.setClear(Su.r,Su.g,Su.b,U,h)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,U=1){d.set(N),g=U,_(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(N){g=N,_(d,g)},render:C,addToRenderList:E,dispose:P}}function xT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=S(null);let f=l,h=!1;function d(w,X,q,ft,mt){let nt=!1;const W=m(ft,q,X);f!==W&&(f=W,p(f.object)),nt=M(w,ft,q,mt),nt&&A(w,ft,q,mt),mt!==null&&e.update(mt,o.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,U(w,X,q,ft),mt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(mt).buffer))}function g(){return o.createVertexArray()}function p(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function m(w,X,q){const ft=q.wireframe===!0;let mt=r[w.id];mt===void 0&&(mt={},r[w.id]=mt);let nt=mt[X.id];nt===void 0&&(nt={},mt[X.id]=nt);let W=nt[ft];return W===void 0&&(W=S(g()),nt[ft]=W),W}function S(w){const X=[],q=[],ft=[];for(let mt=0;mt<i;mt++)X[mt]=0,q[mt]=0,ft[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:q,attributeDivisors:ft,object:w,attributes:{},index:null}}function M(w,X,q,ft){const mt=f.attributes,nt=X.attributes;let W=0;const st=q.getAttributes();for(const tt in st)if(st[tt].location>=0){const vt=mt[tt];let Ut=nt[tt];if(Ut===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(Ut=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(Ut=w.instanceColor)),vt===void 0||vt.attribute!==Ut||Ut&&vt.data!==Ut.data)return!0;W++}return f.attributesNum!==W||f.index!==ft}function A(w,X,q,ft){const mt={},nt=X.attributes;let W=0;const st=q.getAttributes();for(const tt in st)if(st[tt].location>=0){let vt=nt[tt];vt===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(vt=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(vt=w.instanceColor));const Ut={};Ut.attribute=vt,vt&&vt.data&&(Ut.data=vt.data),mt[tt]=Ut,W++}f.attributes=mt,f.attributesNum=W,f.index=ft}function C(){const w=f.newAttributes;for(let X=0,q=w.length;X<q;X++)w[X]=0}function E(w){_(w,0)}function _(w,X){const q=f.newAttributes,ft=f.enabledAttributes,mt=f.attributeDivisors;q[w]=1,ft[w]===0&&(o.enableVertexAttribArray(w),ft[w]=1),mt[w]!==X&&(o.vertexAttribDivisor(w,X),mt[w]=X)}function P(){const w=f.newAttributes,X=f.enabledAttributes;for(let q=0,ft=X.length;q<ft;q++)X[q]!==w[q]&&(o.disableVertexAttribArray(q),X[q]=0)}function N(w,X,q,ft,mt,nt,W){W===!0?o.vertexAttribIPointer(w,X,q,mt,nt):o.vertexAttribPointer(w,X,q,ft,mt,nt)}function U(w,X,q,ft){C();const mt=ft.attributes,nt=q.getAttributes(),W=X.defaultAttributeValues;for(const st in nt){const tt=nt[st];if(tt.location>=0){let _t=mt[st];if(_t===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const vt=_t.normalized,Ut=_t.itemSize,se=e.get(_t);if(se===void 0)continue;const Se=se.buffer,H=se.type,pt=se.bytesPerElement,$=H===o.INT||H===o.UNSIGNED_INT||_t.gpuType===kp;if(_t.isInterleavedBufferAttribute){const ot=_t.data,Et=ot.stride,Ot=_t.offset;if(ot.isInstancedInterleavedBuffer){for(let wt=0;wt<tt.locationSize;wt++)_(tt.location+wt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&ft._maxInstanceCount===void 0&&(ft._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let wt=0;wt<tt.locationSize;wt++)E(tt.location+wt);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let wt=0;wt<tt.locationSize;wt++)N(tt.location+wt,Ut/tt.locationSize,H,vt,Et*pt,(Ot+Ut/tt.locationSize*wt)*pt,$)}else{if(_t.isInstancedBufferAttribute){for(let ot=0;ot<tt.locationSize;ot++)_(tt.location+ot,_t.meshPerAttribute);w.isInstancedMesh!==!0&&ft._maxInstanceCount===void 0&&(ft._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ot=0;ot<tt.locationSize;ot++)E(tt.location+ot);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let ot=0;ot<tt.locationSize;ot++)N(tt.location+ot,Ut/tt.locationSize,H,vt,Ut*pt,Ut/tt.locationSize*ot*pt,$)}}else if(W!==void 0){const vt=W[st];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(tt.location,vt);break;case 3:o.vertexAttrib3fv(tt.location,vt);break;case 4:o.vertexAttrib4fv(tt.location,vt);break;default:o.vertexAttrib1fv(tt.location,vt)}}}}P()}function z(){Y();for(const w in r){const X=r[w];for(const q in X){const ft=X[q];for(const mt in ft)v(ft[mt].object),delete ft[mt];delete X[q]}delete r[w]}}function O(w){if(r[w.id]===void 0)return;const X=r[w.id];for(const q in X){const ft=X[q];for(const mt in ft)v(ft[mt].object),delete ft[mt];delete X[q]}delete r[w.id]}function L(w){for(const X in r){const q=r[X];if(q[w.id]===void 0)continue;const ft=q[w.id];for(const mt in ft)v(ft[mt].object),delete ft[mt];delete q[w.id]}}function Y(){R(),h=!0,f!==l&&(f=l,p(f.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:R,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfProgram:L,initAttributes:C,enableAttribute:E,disableUnusedAttributes:P}}function _T(o,e,i){let r;function l(p){r=p}function f(p,v){o.drawArrays(r,p,v),i.update(v,r,1)}function h(p,v,m){m!==0&&(o.drawArraysInstanced(r,p,v,m),i.update(v,r,m))}function d(p,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,m);let M=0;for(let A=0;A<m;A++)M+=v[A];i.update(M,r,1)}function g(p,v,m,S){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<p.length;A++)h(p[A],v[A],S[A]);else{M.multiDrawArraysInstancedWEBGL(r,p,0,v,0,S,0,m);let A=0;for(let C=0;C<m;C++)A+=v[C]*S[C];i.update(A,r,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function vT(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Hi&&r.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const Y=L===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==na&&r.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ua&&!Y)}function g(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=g(p);v!==p&&(he("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),E=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=A>0,O=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:A,maxTextureSize:C,maxCubemapSize:E,maxAttributes:_,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:U,vertexTextures:z,maxSamples:O}}function ST(o){const e=this;let i=null,r=0,l=!1,f=!1;const h=new gs,d=new xe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,S){const M=m.length!==0||S||r!==0||l;return l=S,r=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,S){i=v(m,S,0)},this.setState=function(m,S,M){const A=m.clippingPlanes,C=m.clipIntersection,E=m.clipShadows,_=o.get(m);if(!l||A===null||A.length===0||f&&!E)f?v(null):p();else{const P=f?0:r,N=P*4;let U=_.clippingState||null;g.value=U,U=v(A,S,N,M);for(let z=0;z!==N;++z)U[z]=i[z];_.clippingState=U,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,S,M,A){const C=m!==null?m.length:0;let E=null;if(C!==0){if(E=g.value,A!==!0||E===null){const _=M+C*4,P=S.matrixWorldInverse;d.getNormalMatrix(P),(E===null||E.length<_)&&(E=new Float32Array(_));for(let N=0,U=M;N!==C;++N,U+=4)h.copy(m[N]).applyMatrix4(P,d),h.normal.toArray(E,U),E[U+3]=h.constant}g.value=E,g.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,E}}function yT(o){let e=new WeakMap;function i(h,d){return d===rp?h.mapping=co:d===op&&(h.mapping=uo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===rp||d===op)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const p=new mM(g.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const _s=4,K_=[.125,.215,.35,.446,.526,.582],Js=20,bT=256,gl=new Kv,Q_=new De;let kd=null,qd=0,Yd=0,Wd=!1;const ET=new ut;class J_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,f={}){const{size:h=256,position:d=ET}=f;kd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ev(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,qd,Yd),this._renderer.xr.enabled=Wd,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:po,format:Hi,colorSpace:fo,depthBuffer:!1},l=$_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$_(e,i,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=MT(f)),this._blurMaterial=AT(f,e,i),this._ggxMaterial=TT(f,e,i)}return l}_compileMaterial(e){const i=new Oa(new mi,e);this._renderer.compile(i,gl)}_sceneToCubeUV(e,i,r,l,f){const g=new Ci(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,S=m.autoClear,M=m.toneMapping;m.getClearColor(Q_),m.toneMapping=vs,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Oa(new go,new Hv({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,E=C.material;let _=!1;const P=e.background;P?P.isColor&&(E.color.copy(P),e.background=null,_=!0):(E.color.copy(Q_),_=!0);for(let N=0;N<6;N++){const U=N%3;U===0?(g.up.set(0,p[N],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[N],f.y,f.z)):U===1?(g.up.set(0,0,p[N]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[N],f.z)):(g.up.set(0,p[N],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[N]));const z=this._cubeSize;no(l,U*z,N>2?z:0,z,z),m.setRenderTarget(l),_&&m.render(C,g),m.render(e,g)}m.toneMapping=M,m.autoClear=S,e.background=P}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===co||e.mapping===uo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ev()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tv());const f=l?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=e;const g=this._cubeSize;no(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(h,gl)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let f=1;f<l;f++)this._applyGGXFilter(e,f-1,f);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[r];d.material=h;const g=h.uniforms,p=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-v*v),S=.05+p*.95,M=m*S,{_lodMax:A}=this,C=this._sizeLods[r],E=3*C*(r>A-_s?r-A+_s:0),_=4*(this._cubeSize-C);g.envMap.value=e.texture,g.roughness.value=M,g.mipInt.value=A-i,no(f,E,_,3*C,2*C),l.setRenderTarget(f),l.render(d,gl),g.envMap.value=f.texture,g.roughness.value=0,g.mipInt.value=A-r,no(e,E,_,3*C,2*C),l.setRenderTarget(e),l.render(d,gl)}_blur(e,i,r,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",f),this._halfBlur(h,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,h,d){const g=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&un("blur direction must be either latitudinal or longitudinal!");const v=3,m=this._lodMeshes[l];m.material=p;const S=p.uniforms,M=this._sizeLods[r]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Js-1),C=f/A,E=isFinite(f)?1+Math.floor(v*C):Js;E>Js&&he(`sigmaRadians, ${f}, is too large and will clip, as it requested ${E} samples when the maximum is set to ${Js}`);const _=[];let P=0;for(let L=0;L<Js;++L){const Y=L/C,R=Math.exp(-Y*Y/2);_.push(R),L===0?P+=R:L<E&&(P+=2*R)}for(let L=0;L<_.length;L++)_[L]=_[L]/P;S.envMap.value=e.texture,S.samples.value=E,S.weights.value=_,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:N}=this;S.dTheta.value=A,S.mipInt.value=N-r;const U=this._sizeLods[l],z=3*U*(l>N-_s?l-N+_s:0),O=4*(this._cubeSize-U);no(i,z,O,3*U,2*U),g.setRenderTarget(i),g.render(m,gl)}}function MT(o){const e=[],i=[],r=[];let l=o;const f=o-_s+1+K_.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);e.push(d);let g=1/d;h>o-_s?g=K_[h-o+_s-1]:h===0&&(g=0),i.push(g);const p=1/(d-2),v=-p,m=1+p,S=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,A=6,C=3,E=2,_=1,P=new Float32Array(C*A*M),N=new Float32Array(E*A*M),U=new Float32Array(_*A*M);for(let O=0;O<M;O++){const L=O%3*2/3-1,Y=O>2?0:-1,R=[L,Y,0,L+2/3,Y,0,L+2/3,Y+1,0,L,Y,0,L+2/3,Y+1,0,L,Y+1,0];P.set(R,C*A*O),N.set(S,E*A*O);const w=[O,O,O,O,O,O];U.set(w,_*A*O)}const z=new mi;z.setAttribute("position",new ea(P,C)),z.setAttribute("uv",new ea(N,E)),z.setAttribute("faceIndex",new ea(U,_)),r.push(new Oa(z,null)),l>_s&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function $_(o,e,i){const r=new nr(o,e,i);return r.texture.mapping=Iu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function no(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function TT(o,e,i){return new Pa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Na,depthTest:!1,depthWrite:!1})}function AT(o,e,i){const r=new Float32Array(Js),l=new ut(0,1,0);return new Pa({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Na,depthTest:!1,depthWrite:!1})}function tv(){return new Pa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Na,depthTest:!1,depthWrite:!1})}function ev(){return new Pa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Na,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function RT(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const g=d.mapping,p=g===rp||g===op,v=g===co||g===uo;if(p||v){let m=e.get(d);const S=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new J_(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new J_(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let g=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&g++;return g===p}function f(d){const g=d.target;g.removeEventListener("dispose",f);const p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function CT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=o.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Ml("WebGLRenderer: "+r+" extension not supported."),l}}}function wT(o,e,i,r){const l={},f=new WeakMap;function h(m){const S=m.target;S.index!==null&&e.remove(S.index);for(const A in S.attributes)e.remove(S.attributes[A]);S.removeEventListener("dispose",h),delete l[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(m,S){return l[S.id]===!0||(S.addEventListener("dispose",h),l[S.id]=!0,i.memory.geometries++),S}function g(m){const S=m.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function p(m){const S=[],M=m.index,A=m.attributes.position;let C=0;if(M!==null){const P=M.array;C=M.version;for(let N=0,U=P.length;N<U;N+=3){const z=P[N+0],O=P[N+1],L=P[N+2];S.push(z,O,O,L,L,z)}}else if(A!==void 0){const P=A.array;C=A.version;for(let N=0,U=P.length/3-1;N<U;N+=3){const z=N+0,O=N+1,L=N+2;S.push(z,O,O,L,L,z)}}else return;const E=new(zv(S)?Vv:Gv)(S,1);E.version=C;const _=f.get(m);_&&e.remove(_),f.set(m,E)}function v(m){const S=f.get(m);if(S){const M=m.index;M!==null&&S.version<M.version&&p(m)}else p(m);return f.get(m)}return{get:d,update:g,getWireframeAttribute:v}}function DT(o,e,i){let r;function l(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function g(S,M){o.drawElements(r,M,f,S*h),i.update(M,r,1)}function p(S,M,A){A!==0&&(o.drawElementsInstanced(r,M,f,S*h,A),i.update(M,r,A))}function v(S,M,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,S,0,A);let E=0;for(let _=0;_<A;_++)E+=M[_];i.update(E,r,1)}function m(S,M,A,C){if(A===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let _=0;_<S.length;_++)p(S[_]/h,M[_],C[_]);else{E.multiDrawElementsInstancedWEBGL(r,M,0,f,S,0,C,0,A);let _=0;for(let P=0;P<A;P++)_+=M[P]*C[P];i.update(_,r,1)}}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function UT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:un("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function NT(o,e,i){const r=new WeakMap,l=new rn;function f(h,d,g){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let S=r.get(d);if(S===void 0||S.count!==m){let w=function(){Y.dispose(),r.delete(d),d.removeEventListener("dispose",w)};var M=w;S!==void 0&&S.texture.dispose();const A=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,E=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let U=0;A===!0&&(U=1),C===!0&&(U=2),E===!0&&(U=3);let z=d.attributes.position.count*U,O=1;z>e.maxTextureSize&&(O=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const L=new Float32Array(z*O*4*m),Y=new Iv(L,z,O,m);Y.type=Ua,Y.needsUpdate=!0;const R=U*4;for(let X=0;X<m;X++){const q=_[X],ft=P[X],mt=N[X],nt=z*O*4*X;for(let W=0;W<q.count;W++){const st=W*R;A===!0&&(l.fromBufferAttribute(q,W),L[nt+st+0]=l.x,L[nt+st+1]=l.y,L[nt+st+2]=l.z,L[nt+st+3]=0),C===!0&&(l.fromBufferAttribute(ft,W),L[nt+st+4]=l.x,L[nt+st+5]=l.y,L[nt+st+6]=l.z,L[nt+st+7]=0),E===!0&&(l.fromBufferAttribute(mt,W),L[nt+st+8]=l.x,L[nt+st+9]=l.y,L[nt+st+10]=l.z,L[nt+st+11]=mt.itemSize===4?l.w:1)}}S={count:m,texture:Y,size:new pe(z,O)},r.set(d,S),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let A=0;for(let E=0;E<p.length;E++)A+=p[E];const C=d.morphTargetsRelative?1:1-A;g.getUniforms().setValue(o,"morphTargetBaseInfluence",C),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function LT(o,e,i,r){let l=new WeakMap;function f(g){const p=r.render.frame,v=g.geometry,m=e.get(g,v);if(l.get(m)!==p&&(e.update(m),l.set(m,p)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),l.get(g)!==p&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,p))),g.isSkinnedMesh){const S=g.skeleton;l.get(S)!==p&&(S.update(),l.set(S,p))}return m}function h(){l=new WeakMap}function d(g){const p=g.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:h}}const Jv=new Wn,nv=new Wv(1,1),$v=new Iv,tS=new JE,eS=new qv,iv=[],av=[],sv=new Float32Array(16),rv=new Float32Array(9),ov=new Float32Array(4);function xo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=iv[l];if(f===void 0&&(f=new Float32Array(l),iv[l]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function bn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function En(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Hu(o,e){let i=av[e];i===void 0&&(i=new Int32Array(e),av[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function OT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function PT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2fv(this.addr,e),En(i,e)}}function zT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(bn(i,e))return;o.uniform3fv(this.addr,e),En(i,e)}}function IT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4fv(this.addr,e),En(i,e)}}function BT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),En(i,e)}else{if(bn(i,r))return;ov.set(r),o.uniformMatrix2fv(this.addr,!1,ov),En(i,r)}}function FT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),En(i,e)}else{if(bn(i,r))return;rv.set(r),o.uniformMatrix3fv(this.addr,!1,rv),En(i,r)}}function HT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),En(i,e)}else{if(bn(i,r))return;sv.set(r),o.uniformMatrix4fv(this.addr,!1,sv),En(i,r)}}function GT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function VT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2iv(this.addr,e),En(i,e)}}function XT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3iv(this.addr,e),En(i,e)}}function kT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4iv(this.addr,e),En(i,e)}}function qT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function YT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2uiv(this.addr,e),En(i,e)}}function WT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3uiv(this.addr,e),En(i,e)}}function jT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4uiv(this.addr,e),En(i,e)}}function ZT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(nv.compareFunction=Pv,f=nv):f=Jv,i.setTexture2D(e||f,l)}function KT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||tS,l)}function QT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||eS,l)}function JT(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||$v,l)}function $T(o){switch(o){case 5126:return OT;case 35664:return PT;case 35665:return zT;case 35666:return IT;case 35674:return BT;case 35675:return FT;case 35676:return HT;case 5124:case 35670:return GT;case 35667:case 35671:return VT;case 35668:case 35672:return XT;case 35669:case 35673:return kT;case 5125:return qT;case 36294:return YT;case 36295:return WT;case 36296:return jT;case 35678:case 36198:case 36298:case 36306:case 35682:return ZT;case 35679:case 36299:case 36307:return KT;case 35680:case 36300:case 36308:case 36293:return QT;case 36289:case 36303:case 36311:case 36292:return JT}}function tA(o,e){o.uniform1fv(this.addr,e)}function eA(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function nA(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function iA(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function aA(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function sA(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function rA(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function oA(o,e){o.uniform1iv(this.addr,e)}function lA(o,e){o.uniform2iv(this.addr,e)}function cA(o,e){o.uniform3iv(this.addr,e)}function uA(o,e){o.uniform4iv(this.addr,e)}function fA(o,e){o.uniform1uiv(this.addr,e)}function hA(o,e){o.uniform2uiv(this.addr,e)}function dA(o,e){o.uniform3uiv(this.addr,e)}function pA(o,e){o.uniform4uiv(this.addr,e)}function mA(o,e,i){const r=this.cache,l=e.length,f=Hu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Jv,f[h])}function gA(o,e,i){const r=this.cache,l=e.length,f=Hu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||tS,f[h])}function xA(o,e,i){const r=this.cache,l=e.length,f=Hu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||eS,f[h])}function _A(o,e,i){const r=this.cache,l=e.length,f=Hu(i,l);bn(r,f)||(o.uniform1iv(this.addr,f),En(r,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||$v,f[h])}function vA(o){switch(o){case 5126:return tA;case 35664:return eA;case 35665:return nA;case 35666:return iA;case 35674:return aA;case 35675:return sA;case 35676:return rA;case 5124:case 35670:return oA;case 35667:case 35671:return lA;case 35668:case 35672:return cA;case 35669:case 35673:return uA;case 5125:return fA;case 36294:return hA;case 36295:return dA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return _A}}class SA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=$T(i.type)}}class yA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=vA(i.type)}}class bA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],r)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function lv(o,e){o.seq.push(e),o.map[e.id]=e}function EA(o,e,i){const r=o.name,l=r.length;for(jd.lastIndex=0;;){const f=jd.exec(r),h=jd.lastIndex;let d=f[1];const g=f[2]==="]",p=f[3];if(g&&(d=d|0),p===void 0||p==="["&&h+2===l){lv(i,p===void 0?new SA(d,o,e):new yA(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new bA(d),lv(i,m)),i=m}}}class Cu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);EA(f,h,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function cv(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const MA=37297;let TA=0;function AA(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const uv=new xe;function RA(o){ze._getMatrix(uv,ze.workingColorSpace,o);const e=`mat3( ${uv.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(o)){case Du:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function fv(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+AA(o.getShaderSource(e),d)}else return f}function CA(o,e){const i=RA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function wA(o,e){let i;switch(e){case TE:i="Linear";break;case AE:i="Reinhard";break;case RE:i="Cineon";break;case CE:i="ACESFilmic";break;case DE:i="AgX";break;case UE:i="Neutral";break;case wE:i="Custom";break;default:he("WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yu=new ut;function DA(){ze.getLuminanceCoefficients(yu);const o=yu.x.toFixed(4),e=yu.y.toFixed(4),i=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function NA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function LA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function vl(o){return o!==""}function hv(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dv(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const OA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(o){return o.replace(OA,zA)}const PA=new Map;function zA(o,e){let i=ve[e];if(i===void 0){const r=PA.get(e);if(r!==void 0)i=ve[r],he('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Fp(i)}const IA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pv(o){return o.replace(IA,BA)}function BA(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function mv(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function FA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Mv?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===aE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ra&&(e="SHADOWMAP_TYPE_VSM"),e}function HA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case Iu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GA(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===uo&&(e="ENVMAP_MODE_REFRACTION"),e}function VA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Tv:e="ENVMAP_BLENDING_MULTIPLY";break;case EE:e="ENVMAP_BLENDING_MIX";break;case ME:e="ENVMAP_BLENDING_ADD";break}return e}function XA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function kA(o,e,i,r){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=FA(i),p=HA(i),v=GA(i),m=VA(i),S=XA(i),M=UA(i),A=NA(f),C=l.createProgram();let E,_,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(E=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(vl).join(`
`),E.length>0&&(E+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(vl).join(`
`),_.length>0&&(_+=`
`)):(E=[mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),_=[mv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==vs?"#define TONE_MAPPING":"",i.toneMapping!==vs?ve.tonemapping_pars_fragment:"",i.toneMapping!==vs?wA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,CA("linearToOutputTexel",i.outputColorSpace),DA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),h=Fp(h),h=hv(h,i),h=dv(h,i),d=Fp(d),d=hv(d,i),d=dv(d,i),h=pv(h),d=pv(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,E=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,_=["#define varying in",i.glslVersion===E_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===E_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=P+E+h,U=P+_+d,z=cv(l,l.VERTEX_SHADER,N),O=cv(l,l.FRAGMENT_SHADER,U);l.attachShader(C,z),l.attachShader(C,O),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function L(X){if(o.debug.checkShaderErrors){const q=l.getProgramInfoLog(C)||"",ft=l.getShaderInfoLog(z)||"",mt=l.getShaderInfoLog(O)||"",nt=q.trim(),W=ft.trim(),st=mt.trim();let tt=!0,_t=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(tt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,z,O);else{const vt=fv(l,z,"vertex"),Ut=fv(l,O,"fragment");un("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+nt+`
`+vt+`
`+Ut)}else nt!==""?he("WebGLProgram: Program Info Log:",nt):(W===""||st==="")&&(_t=!1);_t&&(X.diagnostics={runnable:tt,programLog:nt,vertexShader:{log:W,prefix:E},fragmentShader:{log:st,prefix:_}})}l.deleteShader(z),l.deleteShader(O),Y=new Cu(l,C),R=LA(l,C)}let Y;this.getUniforms=function(){return Y===void 0&&L(this),Y};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(C,MA)),w},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=z,this.fragmentShader=O,this}let qA=0;class YA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new WA(e),i.set(e,r)),r}}class WA{constructor(e){this.id=qA++,this.code=e,this.usedTimes=0}}function jA(o,e,i,r,l,f,h){const d=new Bv,g=new YA,p=new Set,v=[],m=l.logarithmicDepthBuffer,S=l.vertexTextures;let M=l.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(R){return p.add(R),R===0?"uv":`uv${R}`}function E(R,w,X,q,ft){const mt=q.fog,nt=ft.geometry,W=R.isMeshStandardMaterial?q.environment:null,st=(R.isMeshStandardMaterial?i:e).get(R.envMap||W),tt=st&&st.mapping===Iu?st.image.height:null,_t=A[R.type];R.precision!==null&&(M=l.getMaxPrecision(R.precision),M!==R.precision&&he("WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const vt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ut=vt!==void 0?vt.length:0;let se=0;nt.morphAttributes.position!==void 0&&(se=1),nt.morphAttributes.normal!==void 0&&(se=2),nt.morphAttributes.color!==void 0&&(se=3);let Se,H,pt,$;if(_t){const Ne=$i[_t];Se=Ne.vertexShader,H=Ne.fragmentShader}else Se=R.vertexShader,H=R.fragmentShader,g.update(R),pt=g.getVertexShaderID(R),$=g.getFragmentShaderID(R);const ot=o.getRenderTarget(),Et=o.state.buffers.depth.getReversed(),Ot=ft.isInstancedMesh===!0,wt=ft.isBatchedMesh===!0,Tt=!!R.map,qt=!!R.matcap,le=!!st,Ie=!!R.aoMap,G=!!R.lightMap,re=!!R.bumpMap,$t=!!R.normalMap,te=!!R.displacementMap,Bt=!!R.emissiveMap,Re=!!R.metalnessMap,Wt=!!R.roughnessMap,ne=R.anisotropy>0,y=R.clearcoat>0,b=R.dispersion>0,I=R.iridescence>0,Q=R.sheen>0,lt=R.transmission>0,at=ne&&!!R.anisotropyMap,Dt=y&&!!R.clearcoatMap,Mt=y&&!!R.clearcoatNormalMap,Pt=y&&!!R.clearcoatRoughnessMap,Ft=I&&!!R.iridescenceMap,St=I&&!!R.iridescenceThicknessMap,bt=Q&&!!R.sheenColorMap,Yt=Q&&!!R.sheenRoughnessMap,Kt=!!R.specularMap,Gt=!!R.specularColorMap,ie=!!R.specularIntensityMap,F=lt&&!!R.transmissionMap,Nt=lt&&!!R.thicknessMap,Rt=!!R.gradientMap,zt=!!R.alphaMap,At=R.alphaTest>0,yt=!!R.alphaHash,jt=!!R.extensions;let ue=vs;R.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ue=o.toneMapping);const je={shaderID:_t,shaderType:R.type,shaderName:R.name,vertexShader:Se,fragmentShader:H,defines:R.defines,customVertexShaderID:pt,customFragmentShaderID:$,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:wt,batchingColor:wt&&ft._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&ft.instanceColor!==null,instancingMorph:Ot&&ft.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:ot===null?o.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:fo,alphaToCoverage:!!R.alphaToCoverage,map:Tt,matcap:qt,envMap:le,envMapMode:le&&st.mapping,envMapCubeUVHeight:tt,aoMap:Ie,lightMap:G,bumpMap:re,normalMap:$t,displacementMap:S&&te,emissiveMap:Bt,normalMapObjectSpace:$t&&R.normalMapType===PE,normalMapTangentSpace:$t&&R.normalMapType===Ov,metalnessMap:Re,roughnessMap:Wt,anisotropy:ne,anisotropyMap:at,clearcoat:y,clearcoatMap:Dt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Pt,dispersion:b,iridescence:I,iridescenceMap:Ft,iridescenceThicknessMap:St,sheen:Q,sheenColorMap:bt,sheenRoughnessMap:Yt,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:ie,transmission:lt,transmissionMap:F,thicknessMap:Nt,gradientMap:Rt,opaque:R.transparent===!1&&R.blending===ro&&R.alphaToCoverage===!1,alphaMap:zt,alphaTest:At,alphaHash:yt,combine:R.combine,mapUv:Tt&&C(R.map.channel),aoMapUv:Ie&&C(R.aoMap.channel),lightMapUv:G&&C(R.lightMap.channel),bumpMapUv:re&&C(R.bumpMap.channel),normalMapUv:$t&&C(R.normalMap.channel),displacementMapUv:te&&C(R.displacementMap.channel),emissiveMapUv:Bt&&C(R.emissiveMap.channel),metalnessMapUv:Re&&C(R.metalnessMap.channel),roughnessMapUv:Wt&&C(R.roughnessMap.channel),anisotropyMapUv:at&&C(R.anisotropyMap.channel),clearcoatMapUv:Dt&&C(R.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&C(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&C(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&C(R.iridescenceMap.channel),iridescenceThicknessMapUv:St&&C(R.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&C(R.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&C(R.sheenRoughnessMap.channel),specularMapUv:Kt&&C(R.specularMap.channel),specularColorMapUv:Gt&&C(R.specularColorMap.channel),specularIntensityMapUv:ie&&C(R.specularIntensityMap.channel),transmissionMapUv:F&&C(R.transmissionMap.channel),thicknessMapUv:Nt&&C(R.thicknessMap.channel),alphaMapUv:zt&&C(R.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&($t||ne),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:ft.isPoints===!0&&!!nt.attributes.uv&&(Tt||zt),fog:!!mt,useFog:R.fog===!0,fogExp2:!!mt&&mt.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Et,skinning:ft.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&X.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Tt&&R.map.isVideoTexture===!0&&ze.getTransfer(R.map.colorSpace)===Ye,decodeVideoTextureEmissive:Bt&&R.emissiveMap.isVideoTexture===!0&&ze.getTransfer(R.emissiveMap.colorSpace)===Ye,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===wa,flipSided:R.side===ni,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:jt&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&R.extensions.multiDraw===!0||wt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return je.vertexUv1s=p.has(1),je.vertexUv2s=p.has(2),je.vertexUv3s=p.has(3),p.clear(),je}function _(R){const w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(const X in R.defines)w.push(X),w.push(R.defines[X]);return R.isRawShaderMaterial===!1&&(P(w,R),N(w,R),w.push(o.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function P(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function N(R,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),R.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),R.push(d.mask)}function U(R){const w=A[R.type];let X;if(w){const q=$i[w];X=fM.clone(q.uniforms)}else X=R.uniforms;return X}function z(R,w){let X;for(let q=0,ft=v.length;q<ft;q++){const mt=v[q];if(mt.cacheKey===w){X=mt,++X.usedTimes;break}}return X===void 0&&(X=new kA(o,w,R,f),v.push(X)),X}function O(R){if(--R.usedTimes===0){const w=v.indexOf(R);v[w]=v[v.length-1],v.pop(),R.destroy()}}function L(R){g.remove(R)}function Y(){g.dispose()}return{getParameters:E,getProgramCacheKey:_,getUniforms:U,acquireProgram:z,releaseProgram:O,releaseShaderCache:L,programs:v,dispose:Y}}function ZA(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function KA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function gv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xv(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function h(m,S,M,A,C,E){let _=o[e];return _===void 0?(_={id:m.id,object:m,geometry:S,material:M,groupOrder:A,renderOrder:m.renderOrder,z:C,group:E},o[e]=_):(_.id=m.id,_.object=m,_.geometry=S,_.material=M,_.groupOrder=A,_.renderOrder=m.renderOrder,_.z=C,_.group=E),e++,_}function d(m,S,M,A,C,E){const _=h(m,S,M,A,C,E);M.transmission>0?r.push(_):M.transparent===!0?l.push(_):i.push(_)}function g(m,S,M,A,C,E){const _=h(m,S,M,A,C,E);M.transmission>0?r.unshift(_):M.transparent===!0?l.unshift(_):i.unshift(_)}function p(m,S){i.length>1&&i.sort(m||KA),r.length>1&&r.sort(S||gv),l.length>1&&l.sort(S||gv)}function v(){for(let m=e,S=o.length;m<S;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:d,unshift:g,finish:v,sort:p}}function QA(){let o=new WeakMap;function e(r,l){const f=o.get(r);let h;return f===void 0?(h=new xv,o.set(r,[h])):l>=f.length?(h=new xv,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function JA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ut,color:new De};break;case"SpotLight":i={position:new ut,direction:new ut,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ut,color:new De,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ut,skyColor:new De,groundColor:new De};break;case"RectAreaLight":i={color:new De,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return o[e.id]=i,i}}}function $A(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let t2=0;function e2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function n2(o){const e=new JA,i=$A(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new ut);const l=new ut,f=new on,h=new on;function d(p){let v=0,m=0,S=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let M=0,A=0,C=0,E=0,_=0,P=0,N=0,U=0,z=0,O=0,L=0;p.sort(e2);for(let R=0,w=p.length;R<w;R++){const X=p[R],q=X.color,ft=X.intensity,mt=X.distance,nt=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)v+=q.r*ft,m+=q.g*ft,S+=q.b*ft;else if(X.isLightProbe){for(let W=0;W<9;W++)r.probe[W].addScaledVector(X.sh.coefficients[W],ft);L++}else if(X.isDirectionalLight){const W=e.get(X);if(W.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const st=X.shadow,tt=i.get(X);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,r.directionalShadow[M]=tt,r.directionalShadowMap[M]=nt,r.directionalShadowMatrix[M]=X.shadow.matrix,P++}r.directional[M]=W,M++}else if(X.isSpotLight){const W=e.get(X);W.position.setFromMatrixPosition(X.matrixWorld),W.color.copy(q).multiplyScalar(ft),W.distance=mt,W.coneCos=Math.cos(X.angle),W.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),W.decay=X.decay,r.spot[C]=W;const st=X.shadow;if(X.map&&(r.spotLightMap[z]=X.map,z++,st.updateMatrices(X),X.castShadow&&O++),r.spotLightMatrix[C]=st.matrix,X.castShadow){const tt=i.get(X);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,r.spotShadow[C]=tt,r.spotShadowMap[C]=nt,U++}C++}else if(X.isRectAreaLight){const W=e.get(X);W.color.copy(q).multiplyScalar(ft),W.halfWidth.set(X.width*.5,0,0),W.halfHeight.set(0,X.height*.5,0),r.rectArea[E]=W,E++}else if(X.isPointLight){const W=e.get(X);if(W.color.copy(X.color).multiplyScalar(X.intensity),W.distance=X.distance,W.decay=X.decay,X.castShadow){const st=X.shadow,tt=i.get(X);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,tt.shadowCameraNear=st.camera.near,tt.shadowCameraFar=st.camera.far,r.pointShadow[A]=tt,r.pointShadowMap[A]=nt,r.pointShadowMatrix[A]=X.shadow.matrix,N++}r.point[A]=W,A++}else if(X.isHemisphereLight){const W=e.get(X);W.skyColor.copy(X.color).multiplyScalar(ft),W.groundColor.copy(X.groundColor).multiplyScalar(ft),r.hemi[_]=W,_++}}E>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Vt.LTC_FLOAT_1,r.rectAreaLTC2=Vt.LTC_FLOAT_2):(r.rectAreaLTC1=Vt.LTC_HALF_1,r.rectAreaLTC2=Vt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=S;const Y=r.hash;(Y.directionalLength!==M||Y.pointLength!==A||Y.spotLength!==C||Y.rectAreaLength!==E||Y.hemiLength!==_||Y.numDirectionalShadows!==P||Y.numPointShadows!==N||Y.numSpotShadows!==U||Y.numSpotMaps!==z||Y.numLightProbes!==L)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=E,r.point.length=A,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=U+z-O,r.spotLightMap.length=z,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=L,Y.directionalLength=M,Y.pointLength=A,Y.spotLength=C,Y.rectAreaLength=E,Y.hemiLength=_,Y.numDirectionalShadows=P,Y.numPointShadows=N,Y.numSpotShadows=U,Y.numSpotMaps=z,Y.numLightProbes=L,r.version=t2++)}function g(p,v){let m=0,S=0,M=0,A=0,C=0;const E=v.matrixWorldInverse;for(let _=0,P=p.length;_<P;_++){const N=p[_];if(N.isDirectionalLight){const U=r.directional[m];U.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(E),m++}else if(N.isSpotLight){const U=r.spot[M];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(E),U.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(E),M++}else if(N.isRectAreaLight){const U=r.rectArea[A];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(E),h.identity(),f.copy(N.matrixWorld),f.premultiply(E),h.extractRotation(f),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),A++}else if(N.isPointLight){const U=r.point[S];U.position.setFromMatrixPosition(N.matrixWorld),U.position.applyMatrix4(E),S++}else if(N.isHemisphereLight){const U=r.hemi[C];U.direction.setFromMatrixPosition(N.matrixWorld),U.direction.transformDirection(E),C++}}}return{setup:d,setupView:g,state:r}}function _v(o){const e=new n2(o),i=[],r=[];function l(v){p.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function g(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:g,pushLight:f,pushShadow:h}}function i2(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new _v(o),e.set(l,[d])):f>=h.length?(d=new _v(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const a2=`void main() {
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
}`;function r2(o,e,i){let r=new $p;const l=new pe,f=new pe,h=new rn,d=new TM({depthPacking:OE}),g=new AM,p={},v=i.maxTextureSize,m={[Ss]:ni,[ni]:Ss,[wa]:wa},S=new Pa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:a2,fragmentShader:s2}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const A=new mi;A.setAttribute("position",new ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Oa(A,S),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mv;let _=this.type;this.render=function(O,L,Y){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||O.length===0)return;const R=o.getRenderTarget(),w=o.getActiveCubeFace(),X=o.getActiveMipmapLevel(),q=o.state;q.setBlending(Na),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const ft=_!==Ra&&this.type===Ra,mt=_===Ra&&this.type!==Ra;for(let nt=0,W=O.length;nt<W;nt++){const st=O[nt],tt=st.shadow;if(tt===void 0){he("WebGLShadowMap:",st,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;l.copy(tt.mapSize);const _t=tt.getFrameExtents();if(l.multiply(_t),f.copy(tt.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/_t.x),l.x=f.x*_t.x,tt.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/_t.y),l.y=f.y*_t.y,tt.mapSize.y=f.y)),tt.map===null||ft===!0||mt===!0){const Ut=this.type!==Ra?{minFilter:pi,magFilter:pi}:{};tt.map!==null&&tt.map.dispose(),tt.map=new nr(l.x,l.y,Ut),tt.map.texture.name=st.name+".shadowMap",tt.camera.updateProjectionMatrix()}o.setRenderTarget(tt.map),o.clear();const vt=tt.getViewportCount();for(let Ut=0;Ut<vt;Ut++){const se=tt.getViewport(Ut);h.set(f.x*se.x,f.y*se.y,f.x*se.z,f.y*se.w),q.viewport(h),tt.updateMatrices(st,Ut),r=tt.getFrustum(),U(L,Y,tt.camera,st,this.type)}tt.isPointLightShadow!==!0&&this.type===Ra&&P(tt,Y),tt.needsUpdate=!1}_=this.type,E.needsUpdate=!1,o.setRenderTarget(R,w,X)};function P(O,L){const Y=e.update(C);S.defines.VSM_SAMPLES!==O.blurSamples&&(S.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new nr(l.x,l.y)),S.uniforms.shadow_pass.value=O.map.texture,S.uniforms.resolution.value=O.mapSize,S.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(L,null,Y,S,C,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(L,null,Y,M,C,null)}function N(O,L,Y,R){let w=null;const X=Y.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(X!==void 0)w=X;else if(w=Y.isPointLight===!0?g:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const q=w.uuid,ft=L.uuid;let mt=p[q];mt===void 0&&(mt={},p[q]=mt);let nt=mt[ft];nt===void 0&&(nt=w.clone(),mt[ft]=nt,L.addEventListener("dispose",z)),w=nt}if(w.visible=L.visible,w.wireframe=L.wireframe,R===Ra?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:m[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,Y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const q=o.properties.get(w);q.light=Y}return w}function U(O,L,Y,R,w){if(O.visible===!1)return;if(O.layers.test(L.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&w===Ra)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,O.matrixWorld);const ft=e.update(O),mt=O.material;if(Array.isArray(mt)){const nt=ft.groups;for(let W=0,st=nt.length;W<st;W++){const tt=nt[W],_t=mt[tt.materialIndex];if(_t&&_t.visible){const vt=N(O,_t,R,w);O.onBeforeShadow(o,O,L,Y,ft,vt,tt),o.renderBufferDirect(Y,null,ft,vt,O,tt),O.onAfterShadow(o,O,L,Y,ft,vt,tt)}}}else if(mt.visible){const nt=N(O,mt,R,w);O.onBeforeShadow(o,O,L,Y,ft,nt,null),o.renderBufferDirect(Y,null,ft,nt,O,null),O.onAfterShadow(o,O,L,Y,ft,nt,null)}}const q=O.children;for(let ft=0,mt=q.length;ft<mt;ft++)U(q[ft],L,Y,R,w)}function z(O){O.target.removeEventListener("dispose",z);for(const Y in p){const R=p[Y],w=O.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}const o2={[$d]:tp,[ep]:ap,[np]:sp,[lo]:ip,[tp]:$d,[ap]:ep,[sp]:np,[ip]:lo};function l2(o,e){function i(){let F=!1;const Nt=new rn;let Rt=null;const zt=new rn(0,0,0,0);return{setMask:function(At){Rt!==At&&!F&&(o.colorMask(At,At,At,At),Rt=At)},setLocked:function(At){F=At},setClear:function(At,yt,jt,ue,je){je===!0&&(At*=ue,yt*=ue,jt*=ue),Nt.set(At,yt,jt,ue),zt.equals(Nt)===!1&&(o.clearColor(At,yt,jt,ue),zt.copy(Nt))},reset:function(){F=!1,Rt=null,zt.set(-1,0,0,0)}}}function r(){let F=!1,Nt=!1,Rt=null,zt=null,At=null;return{setReversed:function(yt){if(Nt!==yt){const jt=e.get("EXT_clip_control");yt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Nt=yt;const ue=At;At=null,this.setClear(ue)}},getReversed:function(){return Nt},setTest:function(yt){yt?ot(o.DEPTH_TEST):Et(o.DEPTH_TEST)},setMask:function(yt){Rt!==yt&&!F&&(o.depthMask(yt),Rt=yt)},setFunc:function(yt){if(Nt&&(yt=o2[yt]),zt!==yt){switch(yt){case $d:o.depthFunc(o.NEVER);break;case tp:o.depthFunc(o.ALWAYS);break;case ep:o.depthFunc(o.LESS);break;case lo:o.depthFunc(o.LEQUAL);break;case np:o.depthFunc(o.EQUAL);break;case ip:o.depthFunc(o.GEQUAL);break;case ap:o.depthFunc(o.GREATER);break;case sp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}zt=yt}},setLocked:function(yt){F=yt},setClear:function(yt){At!==yt&&(Nt&&(yt=1-yt),o.clearDepth(yt),At=yt)},reset:function(){F=!1,Rt=null,zt=null,At=null,Nt=!1}}}function l(){let F=!1,Nt=null,Rt=null,zt=null,At=null,yt=null,jt=null,ue=null,je=null;return{setTest:function(Ne){F||(Ne?ot(o.STENCIL_TEST):Et(o.STENCIL_TEST))},setMask:function(Ne){Nt!==Ne&&!F&&(o.stencilMask(Ne),Nt=Ne)},setFunc:function(Ne,tn,fn){(Rt!==Ne||zt!==tn||At!==fn)&&(o.stencilFunc(Ne,tn,fn),Rt=Ne,zt=tn,At=fn)},setOp:function(Ne,tn,fn){(yt!==Ne||jt!==tn||ue!==fn)&&(o.stencilOp(Ne,tn,fn),yt=Ne,jt=tn,ue=fn)},setLocked:function(Ne){F=Ne},setClear:function(Ne){je!==Ne&&(o.clearStencil(Ne),je=Ne)},reset:function(){F=!1,Nt=null,Rt=null,zt=null,At=null,yt=null,jt=null,ue=null,je=null}}}const f=new i,h=new r,d=new l,g=new WeakMap,p=new WeakMap;let v={},m={},S=new WeakMap,M=[],A=null,C=!1,E=null,_=null,P=null,N=null,U=null,z=null,O=null,L=new De(0,0,0),Y=0,R=!1,w=null,X=null,q=null,ft=null,mt=null;const nt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,st=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(tt)[1]),W=st>=1):tt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),W=st>=2);let _t=null,vt={};const Ut=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),Se=new rn().fromArray(Ut),H=new rn().fromArray(se);function pt(F,Nt,Rt,zt){const At=new Uint8Array(4),yt=o.createTexture();o.bindTexture(F,yt),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<Rt;jt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(Nt,0,o.RGBA,1,1,zt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(Nt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return yt}const $={};$[o.TEXTURE_2D]=pt(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=pt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=pt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=pt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ot(o.DEPTH_TEST),h.setFunc(lo),re(!1),$t(x_),ot(o.CULL_FACE),Ie(Na);function ot(F){v[F]!==!0&&(o.enable(F),v[F]=!0)}function Et(F){v[F]!==!1&&(o.disable(F),v[F]=!1)}function Ot(F,Nt){return m[F]!==Nt?(o.bindFramebuffer(F,Nt),m[F]=Nt,F===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Nt),F===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Nt),!0):!1}function wt(F,Nt){let Rt=M,zt=!1;if(F){Rt=S.get(Nt),Rt===void 0&&(Rt=[],S.set(Nt,Rt));const At=F.textures;if(Rt.length!==At.length||Rt[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,jt=At.length;yt<jt;yt++)Rt[yt]=o.COLOR_ATTACHMENT0+yt;Rt.length=At.length,zt=!0}}else Rt[0]!==o.BACK&&(Rt[0]=o.BACK,zt=!0);zt&&o.drawBuffers(Rt)}function Tt(F){return A!==F?(o.useProgram(F),A=F,!0):!1}const qt={[Qs]:o.FUNC_ADD,[rE]:o.FUNC_SUBTRACT,[oE]:o.FUNC_REVERSE_SUBTRACT};qt[lE]=o.MIN,qt[cE]=o.MAX;const le={[uE]:o.ZERO,[fE]:o.ONE,[hE]:o.SRC_COLOR,[Qd]:o.SRC_ALPHA,[_E]:o.SRC_ALPHA_SATURATE,[gE]:o.DST_COLOR,[pE]:o.DST_ALPHA,[dE]:o.ONE_MINUS_SRC_COLOR,[Jd]:o.ONE_MINUS_SRC_ALPHA,[xE]:o.ONE_MINUS_DST_COLOR,[mE]:o.ONE_MINUS_DST_ALPHA,[vE]:o.CONSTANT_COLOR,[SE]:o.ONE_MINUS_CONSTANT_COLOR,[yE]:o.CONSTANT_ALPHA,[bE]:o.ONE_MINUS_CONSTANT_ALPHA};function Ie(F,Nt,Rt,zt,At,yt,jt,ue,je,Ne){if(F===Na){C===!0&&(Et(o.BLEND),C=!1);return}if(C===!1&&(ot(o.BLEND),C=!0),F!==sE){if(F!==E||Ne!==R){if((_!==Qs||U!==Qs)&&(o.blendEquation(o.FUNC_ADD),_=Qs,U=Qs),Ne)switch(F){case ro:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case __:o.blendFunc(o.ONE,o.ONE);break;case v_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case S_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:un("WebGLState: Invalid blending: ",F);break}else switch(F){case ro:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case __:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case v_:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case S_:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",F);break}P=null,N=null,z=null,O=null,L.set(0,0,0),Y=0,E=F,R=Ne}return}At=At||Nt,yt=yt||Rt,jt=jt||zt,(Nt!==_||At!==U)&&(o.blendEquationSeparate(qt[Nt],qt[At]),_=Nt,U=At),(Rt!==P||zt!==N||yt!==z||jt!==O)&&(o.blendFuncSeparate(le[Rt],le[zt],le[yt],le[jt]),P=Rt,N=zt,z=yt,O=jt),(ue.equals(L)===!1||je!==Y)&&(o.blendColor(ue.r,ue.g,ue.b,je),L.copy(ue),Y=je),E=F,R=!1}function G(F,Nt){F.side===wa?Et(o.CULL_FACE):ot(o.CULL_FACE);let Rt=F.side===ni;Nt&&(Rt=!Rt),re(Rt),F.blending===ro&&F.transparent===!1?Ie(Na):Ie(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),h.setFunc(F.depthFunc),h.setTest(F.depthTest),h.setMask(F.depthWrite),f.setMask(F.colorWrite);const zt=F.stencilWrite;d.setTest(zt),zt&&(d.setMask(F.stencilWriteMask),d.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),d.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(o.SAMPLE_ALPHA_TO_COVERAGE):Et(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(F){w!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),w=F)}function $t(F){F!==nE?(ot(o.CULL_FACE),F!==X&&(F===x_?o.cullFace(o.BACK):F===iE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Et(o.CULL_FACE),X=F}function te(F){F!==q&&(W&&o.lineWidth(F),q=F)}function Bt(F,Nt,Rt){F?(ot(o.POLYGON_OFFSET_FILL),(ft!==Nt||mt!==Rt)&&(o.polygonOffset(Nt,Rt),ft=Nt,mt=Rt)):Et(o.POLYGON_OFFSET_FILL)}function Re(F){F?ot(o.SCISSOR_TEST):Et(o.SCISSOR_TEST)}function Wt(F){F===void 0&&(F=o.TEXTURE0+nt-1),_t!==F&&(o.activeTexture(F),_t=F)}function ne(F,Nt,Rt){Rt===void 0&&(_t===null?Rt=o.TEXTURE0+nt-1:Rt=_t);let zt=vt[Rt];zt===void 0&&(zt={type:void 0,texture:void 0},vt[Rt]=zt),(zt.type!==F||zt.texture!==Nt)&&(_t!==Rt&&(o.activeTexture(Rt),_t=Rt),o.bindTexture(F,Nt||$[F]),zt.type=F,zt.texture=Nt)}function y(){const F=vt[_t];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{o.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function I(){try{o.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Q(){try{o.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function lt(){try{o.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function at(){try{o.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Dt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Mt(){try{o.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Pt(){try{o.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ft(){try{o.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function St(){try{o.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function bt(F){Se.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),Se.copy(F))}function Yt(F){H.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),H.copy(F))}function Kt(F,Nt){let Rt=p.get(Nt);Rt===void 0&&(Rt=new WeakMap,p.set(Nt,Rt));let zt=Rt.get(F);zt===void 0&&(zt=o.getUniformBlockIndex(Nt,F.name),Rt.set(F,zt))}function Gt(F,Nt){const zt=p.get(Nt).get(F);g.get(Nt)!==zt&&(o.uniformBlockBinding(Nt,zt,F.__bindingPointIndex),g.set(Nt,zt))}function ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,vt={},m={},S=new WeakMap,M=[],A=null,C=!1,E=null,_=null,P=null,N=null,U=null,z=null,O=null,L=new De(0,0,0),Y=0,R=!1,w=null,X=null,q=null,ft=null,mt=null,Se.set(0,0,o.canvas.width,o.canvas.height),H.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ot,disable:Et,bindFramebuffer:Ot,drawBuffers:wt,useProgram:Tt,setBlending:Ie,setMaterial:G,setFlipSided:re,setCullFace:$t,setLineWidth:te,setPolygonOffset:Bt,setScissorTest:Re,activeTexture:Wt,bindTexture:ne,unbindTexture:y,compressedTexImage2D:b,compressedTexImage3D:I,texImage2D:Ft,texImage3D:St,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:Mt,texStorage3D:Pt,texSubImage2D:Q,texSubImage3D:lt,compressedTexSubImage2D:at,compressedTexSubImage3D:Dt,scissor:bt,viewport:Yt,reset:ie}}function c2(o,e,i,r,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new pe,v=new WeakMap;let m;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(y,b){return M?new OffscreenCanvas(y,b):Nu("canvas")}function C(y,b,I){let Q=1;const lt=ne(y);if((lt.width>I||lt.height>I)&&(Q=I/Math.max(lt.width,lt.height)),Q<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const at=Math.floor(Q*lt.width),Dt=Math.floor(Q*lt.height);m===void 0&&(m=A(at,Dt));const Mt=b?A(at,Dt):m;return Mt.width=at,Mt.height=Dt,Mt.getContext("2d").drawImage(y,0,0,at,Dt),he("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+at+"x"+Dt+")."),Mt}else return"data"in y&&he("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),y;return y}function E(y){return y.generateMipmaps}function _(y){o.generateMipmap(y)}function P(y){return y.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?o.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(y,b,I,Q,lt=!1){if(y!==null){if(o[y]!==void 0)return o[y];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let at=b;if(b===o.RED&&(I===o.FLOAT&&(at=o.R32F),I===o.HALF_FLOAT&&(at=o.R16F),I===o.UNSIGNED_BYTE&&(at=o.R8)),b===o.RED_INTEGER&&(I===o.UNSIGNED_BYTE&&(at=o.R8UI),I===o.UNSIGNED_SHORT&&(at=o.R16UI),I===o.UNSIGNED_INT&&(at=o.R32UI),I===o.BYTE&&(at=o.R8I),I===o.SHORT&&(at=o.R16I),I===o.INT&&(at=o.R32I)),b===o.RG&&(I===o.FLOAT&&(at=o.RG32F),I===o.HALF_FLOAT&&(at=o.RG16F),I===o.UNSIGNED_BYTE&&(at=o.RG8)),b===o.RG_INTEGER&&(I===o.UNSIGNED_BYTE&&(at=o.RG8UI),I===o.UNSIGNED_SHORT&&(at=o.RG16UI),I===o.UNSIGNED_INT&&(at=o.RG32UI),I===o.BYTE&&(at=o.RG8I),I===o.SHORT&&(at=o.RG16I),I===o.INT&&(at=o.RG32I)),b===o.RGB_INTEGER&&(I===o.UNSIGNED_BYTE&&(at=o.RGB8UI),I===o.UNSIGNED_SHORT&&(at=o.RGB16UI),I===o.UNSIGNED_INT&&(at=o.RGB32UI),I===o.BYTE&&(at=o.RGB8I),I===o.SHORT&&(at=o.RGB16I),I===o.INT&&(at=o.RGB32I)),b===o.RGBA_INTEGER&&(I===o.UNSIGNED_BYTE&&(at=o.RGBA8UI),I===o.UNSIGNED_SHORT&&(at=o.RGBA16UI),I===o.UNSIGNED_INT&&(at=o.RGBA32UI),I===o.BYTE&&(at=o.RGBA8I),I===o.SHORT&&(at=o.RGBA16I),I===o.INT&&(at=o.RGBA32I)),b===o.RGB&&(I===o.UNSIGNED_INT_5_9_9_9_REV&&(at=o.RGB9_E5),I===o.UNSIGNED_INT_10F_11F_11F_REV&&(at=o.R11F_G11F_B10F)),b===o.RGBA){const Dt=lt?Du:ze.getTransfer(Q);I===o.FLOAT&&(at=o.RGBA32F),I===o.HALF_FLOAT&&(at=o.RGBA16F),I===o.UNSIGNED_BYTE&&(at=Dt===Ye?o.SRGB8_ALPHA8:o.RGBA8),I===o.UNSIGNED_SHORT_4_4_4_4&&(at=o.RGBA4),I===o.UNSIGNED_SHORT_5_5_5_1&&(at=o.RGB5_A1)}return(at===o.R16F||at===o.R32F||at===o.RG16F||at===o.RG32F||at===o.RGBA16F||at===o.RGBA32F)&&e.get("EXT_color_buffer_float"),at}function U(y,b){let I;return y?b===null||b===tr||b===yl?I=o.DEPTH24_STENCIL8:b===Ua?I=o.DEPTH32F_STENCIL8:b===Sl&&(I=o.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===tr||b===yl?I=o.DEPTH_COMPONENT24:b===Ua?I=o.DEPTH_COMPONENT32F:b===Sl&&(I=o.DEPTH_COMPONENT16),I}function z(y,b){return E(y)===!0||y.isFramebufferTexture&&y.minFilter!==pi&&y.minFilter!==wi?Math.log2(Math.max(b.width,b.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?b.mipmaps.length:1}function O(y){const b=y.target;b.removeEventListener("dispose",O),Y(b),b.isVideoTexture&&v.delete(b)}function L(y){const b=y.target;b.removeEventListener("dispose",L),w(b)}function Y(y){const b=r.get(y);if(b.__webglInit===void 0)return;const I=y.source,Q=S.get(I);if(Q){const lt=Q[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&R(y),Object.keys(Q).length===0&&S.delete(I)}r.remove(y)}function R(y){const b=r.get(y);o.deleteTexture(b.__webglTexture);const I=y.source,Q=S.get(I);delete Q[b.__cacheKey],h.memory.textures--}function w(y){const b=r.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),r.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let lt=0;lt<b.__webglFramebuffer[Q].length;lt++)o.deleteFramebuffer(b.__webglFramebuffer[Q][lt]);else o.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)o.deleteFramebuffer(b.__webglFramebuffer[Q]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const I=y.textures;for(let Q=0,lt=I.length;Q<lt;Q++){const at=r.get(I[Q]);at.__webglTexture&&(o.deleteTexture(at.__webglTexture),h.memory.textures--),r.remove(I[Q])}r.remove(y)}let X=0;function q(){X=0}function ft(){const y=X;return y>=l.maxTextures&&he("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+l.maxTextures),X+=1,y}function mt(y){const b=[];return b.push(y.wrapS),b.push(y.wrapT),b.push(y.wrapR||0),b.push(y.magFilter),b.push(y.minFilter),b.push(y.anisotropy),b.push(y.internalFormat),b.push(y.format),b.push(y.type),b.push(y.generateMipmaps),b.push(y.premultiplyAlpha),b.push(y.flipY),b.push(y.unpackAlignment),b.push(y.colorSpace),b.join()}function nt(y,b){const I=r.get(y);if(y.isVideoTexture&&Re(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&I.__version!==y.version){const Q=y.image;if(Q===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{$(I,y,b);return}}else y.isExternalTexture&&(I.__webglTexture=y.sourceTexture?y.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,I.__webglTexture,o.TEXTURE0+b)}function W(y,b){const I=r.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&I.__version!==y.version){$(I,y,b);return}else y.isExternalTexture&&(I.__webglTexture=y.sourceTexture?y.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,I.__webglTexture,o.TEXTURE0+b)}function st(y,b){const I=r.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&I.__version!==y.version){$(I,y,b);return}i.bindTexture(o.TEXTURE_3D,I.__webglTexture,o.TEXTURE0+b)}function tt(y,b){const I=r.get(y);if(y.version>0&&I.__version!==y.version){ot(I,y,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+b)}const _t={[lp]:o.REPEAT,[Da]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},vt={[pi]:o.NEAREST,[NE]:o.NEAREST_MIPMAP_NEAREST,[tu]:o.NEAREST_MIPMAP_LINEAR,[wi]:o.LINEAR,[_d]:o.LINEAR_MIPMAP_NEAREST,[$s]:o.LINEAR_MIPMAP_LINEAR},Ut={[zE]:o.NEVER,[VE]:o.ALWAYS,[IE]:o.LESS,[Pv]:o.LEQUAL,[BE]:o.EQUAL,[GE]:o.GEQUAL,[FE]:o.GREATER,[HE]:o.NOTEQUAL};function se(y,b){if(b.type===Ua&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===wi||b.magFilter===_d||b.magFilter===tu||b.magFilter===$s||b.minFilter===wi||b.minFilter===_d||b.minFilter===tu||b.minFilter===$s)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(y,o.TEXTURE_WRAP_S,_t[b.wrapS]),o.texParameteri(y,o.TEXTURE_WRAP_T,_t[b.wrapT]),(y===o.TEXTURE_3D||y===o.TEXTURE_2D_ARRAY)&&o.texParameteri(y,o.TEXTURE_WRAP_R,_t[b.wrapR]),o.texParameteri(y,o.TEXTURE_MAG_FILTER,vt[b.magFilter]),o.texParameteri(y,o.TEXTURE_MIN_FILTER,vt[b.minFilter]),b.compareFunction&&(o.texParameteri(y,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(y,o.TEXTURE_COMPARE_FUNC,Ut[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pi||b.minFilter!==tu&&b.minFilter!==$s||b.type===Ua&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");o.texParameterf(y,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Se(y,b){let I=!1;y.__webglInit===void 0&&(y.__webglInit=!0,b.addEventListener("dispose",O));const Q=b.source;let lt=S.get(Q);lt===void 0&&(lt={},S.set(Q,lt));const at=mt(b);if(at!==y.__cacheKey){lt[at]===void 0&&(lt[at]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,I=!0),lt[at].usedTimes++;const Dt=lt[y.__cacheKey];Dt!==void 0&&(lt[y.__cacheKey].usedTimes--,Dt.usedTimes===0&&R(b)),y.__cacheKey=at,y.__webglTexture=lt[at].texture}return I}function H(y,b,I){return Math.floor(Math.floor(y/I)/b)}function pt(y,b,I,Q){const at=y.updateRanges;if(at.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,I,Q,b.data);else{at.sort((St,bt)=>St.start-bt.start);let Dt=0;for(let St=1;St<at.length;St++){const bt=at[Dt],Yt=at[St],Kt=bt.start+bt.count,Gt=H(Yt.start,b.width,4),ie=H(bt.start,b.width,4);Yt.start<=Kt+1&&Gt===ie&&H(Yt.start+Yt.count-1,b.width,4)===Gt?bt.count=Math.max(bt.count,Yt.start+Yt.count-bt.start):(++Dt,at[Dt]=Yt)}at.length=Dt+1;const Mt=o.getParameter(o.UNPACK_ROW_LENGTH),Pt=o.getParameter(o.UNPACK_SKIP_PIXELS),Ft=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let St=0,bt=at.length;St<bt;St++){const Yt=at[St],Kt=Math.floor(Yt.start/4),Gt=Math.ceil(Yt.count/4),ie=Kt%b.width,F=Math.floor(Kt/b.width),Nt=Gt,Rt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ie),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),i.texSubImage2D(o.TEXTURE_2D,0,ie,F,Nt,Rt,I,Q,b.data)}y.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Mt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Pt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Ft)}}function $(y,b,I){let Q=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=o.TEXTURE_3D);const lt=Se(y,b),at=b.source;i.bindTexture(Q,y.__webglTexture,o.TEXTURE0+I);const Dt=r.get(at);if(at.version!==Dt.__version||lt===!0){i.activeTexture(o.TEXTURE0+I);const Mt=ze.getPrimaries(ze.workingColorSpace),Pt=b.colorSpace===xs?null:ze.getPrimaries(b.colorSpace),Ft=b.colorSpace===xs||Mt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let St=C(b.image,!1,l.maxTextureSize);St=Wt(b,St);const bt=f.convert(b.format,b.colorSpace),Yt=f.convert(b.type);let Kt=N(b.internalFormat,bt,Yt,b.colorSpace,b.isVideoTexture);se(Q,b);let Gt;const ie=b.mipmaps,F=b.isVideoTexture!==!0,Nt=Dt.__version===void 0||lt===!0,Rt=at.dataReady,zt=z(b,St);if(b.isDepthTexture)Kt=U(b.format===El,b.type),Nt&&(F?i.texStorage2D(o.TEXTURE_2D,1,Kt,St.width,St.height):i.texImage2D(o.TEXTURE_2D,0,Kt,St.width,St.height,0,bt,Yt,null));else if(b.isDataTexture)if(ie.length>0){F&&Nt&&i.texStorage2D(o.TEXTURE_2D,zt,Kt,ie[0].width,ie[0].height);for(let At=0,yt=ie.length;At<yt;At++)Gt=ie[At],F?Rt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,Gt.width,Gt.height,bt,Yt,Gt.data):i.texImage2D(o.TEXTURE_2D,At,Kt,Gt.width,Gt.height,0,bt,Yt,Gt.data);b.generateMipmaps=!1}else F?(Nt&&i.texStorage2D(o.TEXTURE_2D,zt,Kt,St.width,St.height),Rt&&pt(b,St,bt,Yt)):i.texImage2D(o.TEXTURE_2D,0,Kt,St.width,St.height,0,bt,Yt,St.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&Nt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,Kt,ie[0].width,ie[0].height,St.depth);for(let At=0,yt=ie.length;At<yt;At++)if(Gt=ie[At],b.format!==Hi)if(bt!==null)if(F){if(Rt)if(b.layerUpdates.size>0){const jt=Z_(Gt.width,Gt.height,b.format,b.type);for(const ue of b.layerUpdates){const je=Gt.data.subarray(ue*jt/Gt.data.BYTES_PER_ELEMENT,(ue+1)*jt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,ue,Gt.width,Gt.height,1,bt,je)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,Gt.width,Gt.height,St.depth,bt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,At,Kt,Gt.width,Gt.height,St.depth,0,Gt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Rt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,At,0,0,0,Gt.width,Gt.height,St.depth,bt,Yt,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,At,Kt,Gt.width,Gt.height,St.depth,0,bt,Yt,Gt.data)}else{F&&Nt&&i.texStorage2D(o.TEXTURE_2D,zt,Kt,ie[0].width,ie[0].height);for(let At=0,yt=ie.length;At<yt;At++)Gt=ie[At],b.format!==Hi?bt!==null?F?Rt&&i.compressedTexSubImage2D(o.TEXTURE_2D,At,0,0,Gt.width,Gt.height,bt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,At,Kt,Gt.width,Gt.height,0,Gt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Rt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,Gt.width,Gt.height,bt,Yt,Gt.data):i.texImage2D(o.TEXTURE_2D,At,Kt,Gt.width,Gt.height,0,bt,Yt,Gt.data)}else if(b.isDataArrayTexture)if(F){if(Nt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,Kt,St.width,St.height,St.depth),Rt)if(b.layerUpdates.size>0){const At=Z_(St.width,St.height,b.format,b.type);for(const yt of b.layerUpdates){const jt=St.data.subarray(yt*At/St.data.BYTES_PER_ELEMENT,(yt+1)*At/St.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,St.width,St.height,1,bt,Yt,jt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,bt,Yt,St.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Kt,St.width,St.height,St.depth,0,bt,Yt,St.data);else if(b.isData3DTexture)F?(Nt&&i.texStorage3D(o.TEXTURE_3D,zt,Kt,St.width,St.height,St.depth),Rt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,bt,Yt,St.data)):i.texImage3D(o.TEXTURE_3D,0,Kt,St.width,St.height,St.depth,0,bt,Yt,St.data);else if(b.isFramebufferTexture){if(Nt)if(F)i.texStorage2D(o.TEXTURE_2D,zt,Kt,St.width,St.height);else{let At=St.width,yt=St.height;for(let jt=0;jt<zt;jt++)i.texImage2D(o.TEXTURE_2D,jt,Kt,At,yt,0,bt,Yt,null),At>>=1,yt>>=1}}else if(ie.length>0){if(F&&Nt){const At=ne(ie[0]);i.texStorage2D(o.TEXTURE_2D,zt,Kt,At.width,At.height)}for(let At=0,yt=ie.length;At<yt;At++)Gt=ie[At],F?Rt&&i.texSubImage2D(o.TEXTURE_2D,At,0,0,bt,Yt,Gt):i.texImage2D(o.TEXTURE_2D,At,Kt,bt,Yt,Gt);b.generateMipmaps=!1}else if(F){if(Nt){const At=ne(St);i.texStorage2D(o.TEXTURE_2D,zt,Kt,At.width,At.height)}Rt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt,Yt,St)}else i.texImage2D(o.TEXTURE_2D,0,Kt,bt,Yt,St);E(b)&&_(Q),Dt.__version=at.version,b.onUpdate&&b.onUpdate(b)}y.__version=b.version}function ot(y,b,I){if(b.image.length!==6)return;const Q=Se(y,b),lt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,y.__webglTexture,o.TEXTURE0+I);const at=r.get(lt);if(lt.version!==at.__version||Q===!0){i.activeTexture(o.TEXTURE0+I);const Dt=ze.getPrimaries(ze.workingColorSpace),Mt=b.colorSpace===xs?null:ze.getPrimaries(b.colorSpace),Pt=b.colorSpace===xs||Dt===Mt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Ft=b.isCompressedTexture||b.image[0].isCompressedTexture,St=b.image[0]&&b.image[0].isDataTexture,bt=[];for(let yt=0;yt<6;yt++)!Ft&&!St?bt[yt]=C(b.image[yt],!0,l.maxCubemapSize):bt[yt]=St?b.image[yt].image:b.image[yt],bt[yt]=Wt(b,bt[yt]);const Yt=bt[0],Kt=f.convert(b.format,b.colorSpace),Gt=f.convert(b.type),ie=N(b.internalFormat,Kt,Gt,b.colorSpace),F=b.isVideoTexture!==!0,Nt=at.__version===void 0||Q===!0,Rt=lt.dataReady;let zt=z(b,Yt);se(o.TEXTURE_CUBE_MAP,b);let At;if(Ft){F&&Nt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ie,Yt.width,Yt.height);for(let yt=0;yt<6;yt++){At=bt[yt].mipmaps;for(let jt=0;jt<At.length;jt++){const ue=At[jt];b.format!==Hi?Kt!==null?F?Rt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,ue.width,ue.height,Kt,ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,ie,ue.width,ue.height,0,ue.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,0,0,ue.width,ue.height,Kt,Gt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt,ie,ue.width,ue.height,0,Kt,Gt,ue.data)}}}else{if(At=b.mipmaps,F&&Nt){At.length>0&&zt++;const yt=ne(bt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ie,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(St){F?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,bt[yt].width,bt[yt].height,Kt,Gt,bt[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ie,bt[yt].width,bt[yt].height,0,Kt,Gt,bt[yt].data);for(let jt=0;jt<At.length;jt++){const je=At[jt].image[yt].image;F?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,je.width,je.height,Kt,Gt,je.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,ie,je.width,je.height,0,Kt,Gt,je.data)}}else{F?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Kt,Gt,bt[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ie,Kt,Gt,bt[yt]);for(let jt=0;jt<At.length;jt++){const ue=At[jt];F?Rt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,0,0,Kt,Gt,ue.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,jt+1,ie,Kt,Gt,ue.image[yt])}}}E(b)&&_(o.TEXTURE_CUBE_MAP),at.__version=lt.version,b.onUpdate&&b.onUpdate(b)}y.__version=b.version}function Et(y,b,I,Q,lt,at){const Dt=f.convert(I.format,I.colorSpace),Mt=f.convert(I.type),Pt=N(I.internalFormat,Dt,Mt,I.colorSpace),Ft=r.get(b),St=r.get(I);if(St.__renderTarget=b,!Ft.__hasExternalTextures){const bt=Math.max(1,b.width>>at),Yt=Math.max(1,b.height>>at);lt===o.TEXTURE_3D||lt===o.TEXTURE_2D_ARRAY?i.texImage3D(lt,at,Pt,bt,Yt,b.depth,0,Dt,Mt,null):i.texImage2D(lt,at,Pt,bt,Yt,0,Dt,Mt,null)}i.bindFramebuffer(o.FRAMEBUFFER,y),Bt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Q,lt,St.__webglTexture,0,te(b)):(lt===o.TEXTURE_2D||lt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Q,lt,St.__webglTexture,at),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(y,b,I){if(o.bindRenderbuffer(o.RENDERBUFFER,y),b.depthBuffer){const Q=b.depthTexture,lt=Q&&Q.isDepthTexture?Q.type:null,at=U(b.stencilBuffer,lt),Dt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=te(b);Bt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Mt,at,b.width,b.height):I?o.renderbufferStorageMultisample(o.RENDERBUFFER,Mt,at,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,at,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Dt,o.RENDERBUFFER,y)}else{const Q=b.textures;for(let lt=0;lt<Q.length;lt++){const at=Q[lt],Dt=f.convert(at.format,at.colorSpace),Mt=f.convert(at.type),Pt=N(at.internalFormat,Dt,Mt,at.colorSpace),Ft=te(b);I&&Bt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ft,Pt,b.width,b.height):Bt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ft,Pt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function wt(y,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,y),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=r.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),nt(b.depthTexture,0);const lt=Q.__webglTexture,at=te(b);if(b.depthTexture.format===bl)Bt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,lt,0,at):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,lt,0);else if(b.depthTexture.format===El)Bt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,lt,0,at):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Tt(y){const b=r.get(y),I=y.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==y.depthTexture){const Q=y.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const lt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",lt)};Q.addEventListener("dispose",lt),b.__depthDisposeCallback=lt}b.__boundDepthTexture=Q}if(y.depthTexture&&!b.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");const Q=y.texture.mipmaps;Q&&Q.length>0?wt(b.__webglFramebuffer[0],y):wt(b.__webglFramebuffer,y)}else if(I){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=o.createRenderbuffer(),Ot(b.__webglDepthbuffer[Q],y,!1);else{const lt=y.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[Q];o.bindRenderbuffer(o.RENDERBUFFER,at),o.framebufferRenderbuffer(o.FRAMEBUFFER,lt,o.RENDERBUFFER,at)}}else{const Q=y.texture.mipmaps;if(Q&&Q.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),Ot(b.__webglDepthbuffer,y,!1);else{const lt=y.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,at),o.framebufferRenderbuffer(o.FRAMEBUFFER,lt,o.RENDERBUFFER,at)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function qt(y,b,I){const Q=r.get(y);b!==void 0&&Et(Q.__webglFramebuffer,y,y.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),I!==void 0&&Tt(y)}function le(y){const b=y.texture,I=r.get(y),Q=r.get(b);y.addEventListener("dispose",L);const lt=y.textures,at=y.isWebGLCubeRenderTarget===!0,Dt=lt.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=o.createTexture()),Q.__version=b.version,h.memory.textures++),at){I.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(b.mipmaps&&b.mipmaps.length>0){I.__webglFramebuffer[Mt]=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)I.__webglFramebuffer[Mt][Pt]=o.createFramebuffer()}else I.__webglFramebuffer[Mt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){I.__webglFramebuffer=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)I.__webglFramebuffer[Mt]=o.createFramebuffer()}else I.__webglFramebuffer=o.createFramebuffer();if(Dt)for(let Mt=0,Pt=lt.length;Mt<Pt;Mt++){const Ft=r.get(lt[Mt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=o.createTexture(),h.memory.textures++)}if(y.samples>0&&Bt(y)===!1){I.__webglMultisampledFramebuffer=o.createFramebuffer(),I.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Mt=0;Mt<lt.length;Mt++){const Pt=lt[Mt];I.__webglColorRenderbuffer[Mt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,I.__webglColorRenderbuffer[Mt]);const Ft=f.convert(Pt.format,Pt.colorSpace),St=f.convert(Pt.type),bt=N(Pt.internalFormat,Ft,St,Pt.colorSpace,y.isXRRenderTarget===!0),Yt=te(y);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,bt,y.width,y.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Mt,o.RENDERBUFFER,I.__webglColorRenderbuffer[Mt])}o.bindRenderbuffer(o.RENDERBUFFER,null),y.depthBuffer&&(I.__webglDepthRenderbuffer=o.createRenderbuffer(),Ot(I.__webglDepthRenderbuffer,y,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(at){i.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture),se(o.TEXTURE_CUBE_MAP,b);for(let Mt=0;Mt<6;Mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)Et(I.__webglFramebuffer[Mt][Pt],y,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Pt);else Et(I.__webglFramebuffer[Mt],y,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);E(b)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Dt){for(let Mt=0,Pt=lt.length;Mt<Pt;Mt++){const Ft=lt[Mt],St=r.get(Ft);let bt=o.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(bt=y.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(bt,St.__webglTexture),se(bt,Ft),Et(I.__webglFramebuffer,y,Ft,o.COLOR_ATTACHMENT0+Mt,bt,0),E(Ft)&&_(bt)}i.unbindTexture()}else{let Mt=o.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(Mt=y.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Mt,Q.__webglTexture),se(Mt,b),b.mipmaps&&b.mipmaps.length>0)for(let Pt=0;Pt<b.mipmaps.length;Pt++)Et(I.__webglFramebuffer[Pt],y,b,o.COLOR_ATTACHMENT0,Mt,Pt);else Et(I.__webglFramebuffer,y,b,o.COLOR_ATTACHMENT0,Mt,0);E(b)&&_(Mt),i.unbindTexture()}y.depthBuffer&&Tt(y)}function Ie(y){const b=y.textures;for(let I=0,Q=b.length;I<Q;I++){const lt=b[I];if(E(lt)){const at=P(y),Dt=r.get(lt).__webglTexture;i.bindTexture(at,Dt),_(at),i.unbindTexture()}}}const G=[],re=[];function $t(y){if(y.samples>0){if(Bt(y)===!1){const b=y.textures,I=y.width,Q=y.height;let lt=o.COLOR_BUFFER_BIT;const at=y.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=r.get(y),Mt=b.length>1;if(Mt)for(let Ft=0;Ft<b.length;Ft++)i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Pt=y.texture.mipmaps;Pt&&Pt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(lt|=o.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(lt|=o.STENCIL_BUFFER_BIT)),Mt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ft]);const St=r.get(b[Ft]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,St,0)}o.blitFramebuffer(0,0,I,Q,0,0,I,Q,lt,o.NEAREST),g===!0&&(G.length=0,re.length=0,G.push(o.COLOR_ATTACHMENT0+Ft),y.depthBuffer&&y.resolveDepthBuffer===!1&&(G.push(at),re.push(at),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,re)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,G))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Mt)for(let Ft=0;Ft<b.length;Ft++){i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ft]);const St=r.get(b[Ft]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,St,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&g){const b=y.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function te(y){return Math.min(l.maxSamples,y.samples)}function Bt(y){const b=r.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Re(y){const b=h.render.frame;v.get(y)!==b&&(v.set(y,b),y.update())}function Wt(y,b){const I=y.colorSpace,Q=y.format,lt=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||I!==fo&&I!==xs&&(ze.getTransfer(I)===Ye?(Q!==Hi||lt!==na)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",I)),b}function ne(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(p.width=y.naturalWidth||y.width,p.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(p.width=y.displayWidth,p.height=y.displayHeight):(p.width=y.width,p.height=y.height),p}this.allocateTextureUnit=ft,this.resetTextureUnits=q,this.setTexture2D=nt,this.setTexture2DArray=W,this.setTexture3D=st,this.setTextureCube=tt,this.rebindTextures=qt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Bt}function u2(o,e){function i(r,l=xs){let f;const h=ze.getTransfer(l);if(r===na)return o.UNSIGNED_BYTE;if(r===qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Yp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===wv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Dv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Rv)return o.BYTE;if(r===Cv)return o.SHORT;if(r===Sl)return o.UNSIGNED_SHORT;if(r===kp)return o.INT;if(r===tr)return o.UNSIGNED_INT;if(r===Ua)return o.FLOAT;if(r===po)return o.HALF_FLOAT;if(r===Uv)return o.ALPHA;if(r===Nv)return o.RGB;if(r===Hi)return o.RGBA;if(r===bl)return o.DEPTH_COMPONENT;if(r===El)return o.DEPTH_STENCIL;if(r===Lv)return o.RED;if(r===Wp)return o.RED_INTEGER;if(r===jp)return o.RG;if(r===Zp)return o.RG_INTEGER;if(r===Kp)return o.RGBA_INTEGER;if(r===Eu||r===Mu||r===Tu||r===Au)if(h===Ye)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Eu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Au)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Eu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Au)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===up||r===fp||r===hp||r===dp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===dp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pp||r===mp||r===gp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===pp||r===mp)return h===Ye?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===gp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xp||r===_p||r===vp||r===Sp||r===yp||r===bp||r===Ep||r===Mp||r===Tp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===xp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_p)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ep)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ap)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Rp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===wp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dp)return h===Ye?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Up)return h===Ye?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Np)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Op||r===Pp||r===zp||r===Ip)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Op)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ip)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===yl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const f2=`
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

}`;class d2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new jv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Pa({vertexShader:f2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oa(new Rl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p2 extends ir{constructor(e,i){super();const r=this;let l=null,f=1,h=null,d="local-floor",g=1,p=null,v=null,m=null,S=null,M=null,A=null;const C=typeof XRWebGLBinding<"u",E=new d2,_={},P=i.getContextAttributes();let N=null,U=null;const z=[],O=[],L=new pe;let Y=null;const R=new Ci;R.viewport=new rn;const w=new Ci;w.viewport=new rn;const X=[R,w],q=new UM;let ft=null,mt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=z[$];return ot===void 0&&(ot=new Hd,z[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=z[$];return ot===void 0&&(ot=new Hd,z[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=z[$];return ot===void 0&&(ot=new Hd,z[$]=ot),ot.getHandSpace()};function nt($){const ot=O.indexOf($.inputSource);if(ot===-1)return;const Et=z[ot];Et!==void 0&&(Et.update($.inputSource,$.frame,p||h),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",W),l.removeEventListener("inputsourceschange",st);for(let $=0;$<z.length;$++){const ot=O[$];ot!==null&&(O[$]=null,z[$].disconnect(ot))}ft=null,mt=null,E.reset();for(const $ in _)delete _[$];e.setRenderTarget(N),M=null,S=null,m=null,l=null,U=null,pt.stop(),r.isPresenting=!1,e.setPixelRatio(Y),e.setSize(L.width,L.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,r.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,r.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function($){p=$},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function($){if(l=$,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",W),l.addEventListener("inputsourceschange",st),P.xrCompatible!==!0&&await i.makeXRCompatible(),Y=e.getPixelRatio(),e.getSize(L),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ot=null,wt=null;P.depth&&(wt=P.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Et=P.stencil?El:bl,Ot=P.stencil?yl:tr);const Tt={colorFormat:i.RGBA8,depthFormat:wt,scaleFactor:f};m=this.getBinding(),S=m.createProjectionLayer(Tt),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),U=new nr(S.textureWidth,S.textureHeight,{format:Hi,type:na,depthTexture:new Wv(S.textureWidth,S.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Et={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,Et),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new nr(M.framebufferWidth,M.framebufferHeight,{format:Hi,type:na,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(g),p=null,h=await l.requestReferenceSpace(d),pt.setContext(l),pt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function st($){for(let ot=0;ot<$.removed.length;ot++){const Et=$.removed[ot],Ot=O.indexOf(Et);Ot>=0&&(O[Ot]=null,z[Ot].disconnect(Et))}for(let ot=0;ot<$.added.length;ot++){const Et=$.added[ot];let Ot=O.indexOf(Et);if(Ot===-1){for(let Tt=0;Tt<z.length;Tt++)if(Tt>=O.length){O.push(Et),Ot=Tt;break}else if(O[Tt]===null){O[Tt]=Et,Ot=Tt;break}if(Ot===-1)break}const wt=z[Ot];wt&&wt.connect(Et)}}const tt=new ut,_t=new ut;function vt($,ot,Et){tt.setFromMatrixPosition(ot.matrixWorld),_t.setFromMatrixPosition(Et.matrixWorld);const Ot=tt.distanceTo(_t),wt=ot.projectionMatrix.elements,Tt=Et.projectionMatrix.elements,qt=wt[14]/(wt[10]-1),le=wt[14]/(wt[10]+1),Ie=(wt[9]+1)/wt[5],G=(wt[9]-1)/wt[5],re=(wt[8]-1)/wt[0],$t=(Tt[8]+1)/Tt[0],te=qt*re,Bt=qt*$t,Re=Ot/(-re+$t),Wt=Re*-re;if(ot.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Wt),$.translateZ(Re),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),wt[10]===-1)$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const ne=qt+Re,y=le+Re,b=te-Wt,I=Bt+(Ot-Wt),Q=Ie*le/y*ne,lt=G*le/y*ne;$.projectionMatrix.makePerspective(b,I,Q,lt,ne,y),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ut($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(l===null)return;let ot=$.near,Et=$.far;E.texture!==null&&(E.depthNear>0&&(ot=E.depthNear),E.depthFar>0&&(Et=E.depthFar)),q.near=w.near=R.near=ot,q.far=w.far=R.far=Et,(ft!==q.near||mt!==q.far)&&(l.updateRenderState({depthNear:q.near,depthFar:q.far}),ft=q.near,mt=q.far),q.layers.mask=$.layers.mask|6,R.layers.mask=q.layers.mask&3,w.layers.mask=q.layers.mask&5;const Ot=$.parent,wt=q.cameras;Ut(q,Ot);for(let Tt=0;Tt<wt.length;Tt++)Ut(wt[Tt],Ot);wt.length===2?vt(q,R,w):q.projectionMatrix.copy(R.projectionMatrix),se($,q,Ot)};function se($,ot,Et){Et===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(S===null&&M===null))return g},this.setFoveation=function($){g=$,S!==null&&(S.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(q)},this.getCameraTexture=function($){return _[$]};let Se=null;function H($,ot){if(v=ot.getViewerPose(p||h),A=ot,v!==null){const Et=v.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let Ot=!1;Et.length!==q.cameras.length&&(q.cameras.length=0,Ot=!0);for(let le=0;le<Et.length;le++){const Ie=Et[le];let G=null;if(M!==null)G=M.getViewport(Ie);else{const $t=m.getViewSubImage(S,Ie);G=$t.viewport,le===0&&(e.setRenderTargetTextures(U,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(U))}let re=X[le];re===void 0&&(re=new Ci,re.layers.enable(le),re.viewport=new rn,X[le]=re),re.matrix.fromArray(Ie.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ie.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(G.x,G.y,G.width,G.height),le===0&&(q.matrix.copy(re.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ot===!0&&q.cameras.push(re)}const wt=l.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){m=r.getBinding();const le=m.getDepthInformation(Et[0]);le&&le.isValid&&le.texture&&E.init(le,l.renderState)}if(wt&&wt.includes("camera-access")&&C){e.state.unbindTexture(),m=r.getBinding();for(let le=0;le<Et.length;le++){const Ie=Et[le].camera;if(Ie){let G=_[Ie];G||(G=new jv,_[Ie]=G);const re=m.getCameraImage(Ie);G.sourceTexture=re}}}}for(let Et=0;Et<z.length;Et++){const Ot=O[Et],wt=z[Et];Ot!==null&&wt!==void 0&&wt.update(Ot,ot,p||h)}Se&&Se($,ot),ot.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ot}),A=null}const pt=new Qv;pt.setAnimationLoop(H),this.setAnimationLoop=function($){Se=$},this.dispose=function(){}}}const Ks=new ia,m2=new on;function g2(o,e){function i(E,_){E.matrixAutoUpdate===!0&&E.updateMatrix(),_.value.copy(E.matrix)}function r(E,_){_.color.getRGB(E.fogColor.value,Xv(o)),_.isFog?(E.fogNear.value=_.near,E.fogFar.value=_.far):_.isFogExp2&&(E.fogDensity.value=_.density)}function l(E,_,P,N,U){_.isMeshBasicMaterial||_.isMeshLambertMaterial?f(E,_):_.isMeshToonMaterial?(f(E,_),m(E,_)):_.isMeshPhongMaterial?(f(E,_),v(E,_)):_.isMeshStandardMaterial?(f(E,_),S(E,_),_.isMeshPhysicalMaterial&&M(E,_,U)):_.isMeshMatcapMaterial?(f(E,_),A(E,_)):_.isMeshDepthMaterial?f(E,_):_.isMeshDistanceMaterial?(f(E,_),C(E,_)):_.isMeshNormalMaterial?f(E,_):_.isLineBasicMaterial?(h(E,_),_.isLineDashedMaterial&&d(E,_)):_.isPointsMaterial?g(E,_,P,N):_.isSpriteMaterial?p(E,_):_.isShadowMaterial?(E.color.value.copy(_.color),E.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function f(E,_){E.opacity.value=_.opacity,_.color&&E.diffuse.value.copy(_.color),_.emissive&&E.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(E.map.value=_.map,i(_.map,E.mapTransform)),_.alphaMap&&(E.alphaMap.value=_.alphaMap,i(_.alphaMap,E.alphaMapTransform)),_.bumpMap&&(E.bumpMap.value=_.bumpMap,i(_.bumpMap,E.bumpMapTransform),E.bumpScale.value=_.bumpScale,_.side===ni&&(E.bumpScale.value*=-1)),_.normalMap&&(E.normalMap.value=_.normalMap,i(_.normalMap,E.normalMapTransform),E.normalScale.value.copy(_.normalScale),_.side===ni&&E.normalScale.value.negate()),_.displacementMap&&(E.displacementMap.value=_.displacementMap,i(_.displacementMap,E.displacementMapTransform),E.displacementScale.value=_.displacementScale,E.displacementBias.value=_.displacementBias),_.emissiveMap&&(E.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,E.emissiveMapTransform)),_.specularMap&&(E.specularMap.value=_.specularMap,i(_.specularMap,E.specularMapTransform)),_.alphaTest>0&&(E.alphaTest.value=_.alphaTest);const P=e.get(_),N=P.envMap,U=P.envMapRotation;N&&(E.envMap.value=N,Ks.copy(U),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),E.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(Ks)),E.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=_.reflectivity,E.ior.value=_.ior,E.refractionRatio.value=_.refractionRatio),_.lightMap&&(E.lightMap.value=_.lightMap,E.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,E.lightMapTransform)),_.aoMap&&(E.aoMap.value=_.aoMap,E.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,E.aoMapTransform))}function h(E,_){E.diffuse.value.copy(_.color),E.opacity.value=_.opacity,_.map&&(E.map.value=_.map,i(_.map,E.mapTransform))}function d(E,_){E.dashSize.value=_.dashSize,E.totalSize.value=_.dashSize+_.gapSize,E.scale.value=_.scale}function g(E,_,P,N){E.diffuse.value.copy(_.color),E.opacity.value=_.opacity,E.size.value=_.size*P,E.scale.value=N*.5,_.map&&(E.map.value=_.map,i(_.map,E.uvTransform)),_.alphaMap&&(E.alphaMap.value=_.alphaMap,i(_.alphaMap,E.alphaMapTransform)),_.alphaTest>0&&(E.alphaTest.value=_.alphaTest)}function p(E,_){E.diffuse.value.copy(_.color),E.opacity.value=_.opacity,E.rotation.value=_.rotation,_.map&&(E.map.value=_.map,i(_.map,E.mapTransform)),_.alphaMap&&(E.alphaMap.value=_.alphaMap,i(_.alphaMap,E.alphaMapTransform)),_.alphaTest>0&&(E.alphaTest.value=_.alphaTest)}function v(E,_){E.specular.value.copy(_.specular),E.shininess.value=Math.max(_.shininess,1e-4)}function m(E,_){_.gradientMap&&(E.gradientMap.value=_.gradientMap)}function S(E,_){E.metalness.value=_.metalness,_.metalnessMap&&(E.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,E.metalnessMapTransform)),E.roughness.value=_.roughness,_.roughnessMap&&(E.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,E.roughnessMapTransform)),_.envMap&&(E.envMapIntensity.value=_.envMapIntensity)}function M(E,_,P){E.ior.value=_.ior,_.sheen>0&&(E.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),E.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(E.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,E.sheenColorMapTransform)),_.sheenRoughnessMap&&(E.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,E.sheenRoughnessMapTransform))),_.clearcoat>0&&(E.clearcoat.value=_.clearcoat,E.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(E.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,E.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(E.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ni&&E.clearcoatNormalScale.value.negate())),_.dispersion>0&&(E.dispersion.value=_.dispersion),_.iridescence>0&&(E.iridescence.value=_.iridescence,E.iridescenceIOR.value=_.iridescenceIOR,E.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(E.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,E.iridescenceMapTransform)),_.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),_.transmission>0&&(E.transmission.value=_.transmission,E.transmissionSamplerMap.value=P.texture,E.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(E.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,E.transmissionMapTransform)),E.thickness.value=_.thickness,_.thicknessMap&&(E.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=_.attenuationDistance,E.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(E.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(E.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=_.specularIntensity,E.specularColor.value.copy(_.specularColor),_.specularColorMap&&(E.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,E.specularColorMapTransform)),_.specularIntensityMap&&(E.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,E.specularIntensityMapTransform))}function A(E,_){_.matcap&&(E.matcap.value=_.matcap)}function C(E,_){const P=e.get(_).light;E.referencePosition.value.setFromMatrixPosition(P.matrixWorld),E.nearDistance.value=P.shadow.camera.near,E.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function x2(o,e,i,r){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(P,N){const U=N.program;r.uniformBlockBinding(P,U)}function p(P,N){let U=l[P.id];U===void 0&&(A(P),U=v(P),l[P.id]=U,P.addEventListener("dispose",E));const z=N.program;r.updateUBOMapping(P,z);const O=e.render.frame;f[P.id]!==O&&(S(P),f[P.id]=O)}function v(P){const N=m();P.__bindingPointIndex=N;const U=o.createBuffer(),z=P.__size,O=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,z,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,U),U}function m(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return un("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(P){const N=l[P.id],U=P.uniforms,z=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let O=0,L=U.length;O<L;O++){const Y=Array.isArray(U[O])?U[O]:[U[O]];for(let R=0,w=Y.length;R<w;R++){const X=Y[R];if(M(X,O,R,z)===!0){const q=X.__offset,ft=Array.isArray(X.value)?X.value:[X.value];let mt=0;for(let nt=0;nt<ft.length;nt++){const W=ft[nt],st=C(W);typeof W=="number"||typeof W=="boolean"?(X.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,q+mt,X.__data)):W.isMatrix3?(X.__data[0]=W.elements[0],X.__data[1]=W.elements[1],X.__data[2]=W.elements[2],X.__data[3]=0,X.__data[4]=W.elements[3],X.__data[5]=W.elements[4],X.__data[6]=W.elements[5],X.__data[7]=0,X.__data[8]=W.elements[6],X.__data[9]=W.elements[7],X.__data[10]=W.elements[8],X.__data[11]=0):(W.toArray(X.__data,mt),mt+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,q,X.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(P,N,U,z){const O=P.value,L=N+"_"+U;if(z[L]===void 0)return typeof O=="number"||typeof O=="boolean"?z[L]=O:z[L]=O.clone(),!0;{const Y=z[L];if(typeof O=="number"||typeof O=="boolean"){if(Y!==O)return z[L]=O,!0}else if(Y.equals(O)===!1)return Y.copy(O),!0}return!1}function A(P){const N=P.uniforms;let U=0;const z=16;for(let L=0,Y=N.length;L<Y;L++){const R=Array.isArray(N[L])?N[L]:[N[L]];for(let w=0,X=R.length;w<X;w++){const q=R[w],ft=Array.isArray(q.value)?q.value:[q.value];for(let mt=0,nt=ft.length;mt<nt;mt++){const W=ft[mt],st=C(W),tt=U%z,_t=tt%st.boundary,vt=tt+_t;U+=_t,vt!==0&&z-vt<st.storage&&(U+=z-vt),q.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=U,U+=st.storage}}}const O=U%z;return O>0&&(U+=z-O),P.__size=U,P.__cache={},this}function C(P){const N={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(N.boundary=4,N.storage=4):P.isVector2?(N.boundary=8,N.storage=8):P.isVector3||P.isColor?(N.boundary=16,N.storage=12):P.isVector4?(N.boundary=16,N.storage=16):P.isMatrix3?(N.boundary=48,N.storage=48):P.isMatrix4?(N.boundary=64,N.storage=64):P.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):he("WebGLRenderer: Unsupported uniform value type.",P),N}function E(P){const N=P.target;N.removeEventListener("dispose",E);const U=h.indexOf(N.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete f[N.id]}function _(){for(const P in l)o.deleteBuffer(l[P]);h=[],l={},f={}}return{bind:g,update:p,dispose:_}}const _2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Ta=null;function v2(){return Ta===null&&(Ta=new _M(_2,32,32,jp,po),Ta.minFilter=wi,Ta.magFilter=wi,Ta.wrapS=Da,Ta.wrapT=Da,Ta.generateMipmaps=!1,Ta.needsUpdate=!0),Ta}class S2{constructor(e={}){const{canvas:i=XE(),context:r=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const A=new Set([Kp,Zp,Wp]),C=new Set([na,tr,Sl,yl,qp,Yp]),E=new Uint32Array(4),_=new Int32Array(4);let P=null,N=null;const U=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let L=!1;this._outputColorSpace=Ri;let Y=0,R=0,w=null,X=-1,q=null;const ft=new rn,mt=new rn;let nt=null;const W=new De(0);let st=0,tt=i.width,_t=i.height,vt=1,Ut=null,se=null;const Se=new rn(0,0,tt,_t),H=new rn(0,0,tt,_t);let pt=!1;const $=new $p;let ot=!1,Et=!1;const Ot=new on,wt=new ut,Tt=new rn,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Ie(){return w===null?vt:1}let G=r;function re(D,J){return i.getContext(D,J)}try{const D={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Xp}`),i.addEventListener("webglcontextlost",At,!1),i.addEventListener("webglcontextrestored",yt,!1),i.addEventListener("webglcontextcreationerror",jt,!1),G===null){const J="webgl2";if(G=re(J,D),G===null)throw re(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw D("WebGLRenderer: "+D.message),D}let $t,te,Bt,Re,Wt,ne,y,b,I,Q,lt,at,Dt,Mt,Pt,Ft,St,bt,Yt,Kt,Gt,ie,F,Nt;function Rt(){$t=new CT(G),$t.init(),ie=new u2(G,$t),te=new vT(G,$t,e,ie),Bt=new l2(G,$t),te.reversedDepthBuffer&&S&&Bt.buffers.depth.setReversed(!0),Re=new UT(G),Wt=new ZA,ne=new c2(G,$t,Bt,Wt,te,ie,Re),y=new yT(O),b=new RT(O),I=new PM(G),F=new xT(G,I),Q=new wT(G,I,Re,F),lt=new LT(G,Q,I,Re),Yt=new NT(G,te,ne),Ft=new ST(Wt),at=new jA(O,y,b,$t,te,F,Ft),Dt=new g2(O,Wt),Mt=new QA,Pt=new i2($t),bt=new gT(O,y,b,Bt,lt,M,g),St=new r2(O,lt,te),Nt=new x2(G,Re,te,Bt),Kt=new _T(G,$t,Re),Gt=new DT(G,$t,Re),Re.programs=at.programs,O.capabilities=te,O.extensions=$t,O.properties=Wt,O.renderLists=Mt,O.shadowMap=St,O.state=Bt,O.info=Re}Rt();const zt=new p2(O,G);this.xr=zt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const D=$t.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=$t.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(D){D!==void 0&&(vt=D,this.setSize(tt,_t,!1))},this.getSize=function(D){return D.set(tt,_t)},this.setSize=function(D,J,ht=!0){if(zt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=D,_t=J,i.width=Math.floor(D*vt),i.height=Math.floor(J*vt),ht===!0&&(i.style.width=D+"px",i.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(tt*vt,_t*vt).floor()},this.setDrawingBufferSize=function(D,J,ht){tt=D,_t=J,vt=ht,i.width=Math.floor(D*ht),i.height=Math.floor(J*ht),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(ft)},this.getViewport=function(D){return D.copy(Se)},this.setViewport=function(D,J,ht,dt){D.isVector4?Se.set(D.x,D.y,D.z,D.w):Se.set(D,J,ht,dt),Bt.viewport(ft.copy(Se).multiplyScalar(vt).round())},this.getScissor=function(D){return D.copy(H)},this.setScissor=function(D,J,ht,dt){D.isVector4?H.set(D.x,D.y,D.z,D.w):H.set(D,J,ht,dt),Bt.scissor(mt.copy(H).multiplyScalar(vt).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(D){Bt.setScissorTest(pt=D)},this.setOpaqueSort=function(D){Ut=D},this.setTransparentSort=function(D){se=D},this.getClearColor=function(D){return D.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,ht=!0){let dt=0;if(D){let et=!1;if(w!==null){const Ct=w.texture.format;et=A.has(Ct)}if(et){const Ct=w.texture.type,Lt=C.has(Ct),Ht=bt.getClearColor(),Xt=bt.getClearAlpha(),ae=Ht.r,ce=Ht.g,ee=Ht.b;Lt?(E[0]=ae,E[1]=ce,E[2]=ee,E[3]=Xt,G.clearBufferuiv(G.COLOR,0,E)):(_[0]=ae,_[1]=ce,_[2]=ee,_[3]=Xt,G.clearBufferiv(G.COLOR,0,_))}else dt|=G.COLOR_BUFFER_BIT}J&&(dt|=G.DEPTH_BUFFER_BIT),ht&&(dt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",At,!1),i.removeEventListener("webglcontextrestored",yt,!1),i.removeEventListener("webglcontextcreationerror",jt,!1),bt.dispose(),Mt.dispose(),Pt.dispose(),Wt.dispose(),y.dispose(),b.dispose(),lt.dispose(),F.dispose(),Nt.dispose(),at.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",Cl),zt.removeEventListener("sessionend",wl),aa.stop()};function At(D){D.preventDefault(),T_("WebGLRenderer: Context Lost."),L=!0}function yt(){T_("WebGLRenderer: Context Restored."),L=!1;const D=Re.autoReset,J=St.enabled,ht=St.autoUpdate,dt=St.needsUpdate,et=St.type;Rt(),Re.autoReset=D,St.enabled=J,St.autoUpdate=ht,St.needsUpdate=dt,St.type=et}function jt(D){un("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ue(D){const J=D.target;J.removeEventListener("dispose",ue),je(J)}function je(D){Ne(D),Wt.remove(D)}function Ne(D){const J=Wt.get(D).programs;J!==void 0&&(J.forEach(function(ht){at.releaseProgram(ht)}),D.isShaderMaterial&&at.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,ht,dt,et,Ct){J===null&&(J=qt);const Lt=et.isMesh&&et.matrixWorld.determinant()<0,Ht=Ul(D,J,ht,dt,et);Bt.setMaterial(dt,Lt);let Xt=ht.index,ae=1;if(dt.wireframe===!0){if(Xt=Q.getWireframeAttribute(ht),Xt===void 0)return;ae=2}const ce=ht.drawRange,ee=ht.attributes.position;let ye=ce.start*ae,Le=(ce.start+ce.count)*ae;Ct!==null&&(ye=Math.max(ye,Ct.start*ae),Le=Math.min(Le,(Ct.start+Ct.count)*ae)),Xt!==null?(ye=Math.max(ye,0),Le=Math.min(Le,Xt.count)):ee!=null&&(ye=Math.max(ye,0),Le=Math.min(Le,ee.count));const Ze=Le-ye;if(Ze<0||Ze===1/0)return;F.setup(et,dt,Ht,ht,Xt);let Ke,Ue=Kt;if(Xt!==null&&(Ke=I.get(Xt),Ue=Gt,Ue.setIndex(Ke)),et.isMesh)dt.wireframe===!0?(Bt.setLineWidth(dt.wireframeLinewidth*Ie()),Ue.setMode(G.LINES)):Ue.setMode(G.TRIANGLES);else if(et.isLine){let Qt=dt.linewidth;Qt===void 0&&(Qt=1),Bt.setLineWidth(Qt*Ie()),et.isLineSegments?Ue.setMode(G.LINES):et.isLineLoop?Ue.setMode(G.LINE_LOOP):Ue.setMode(G.LINE_STRIP)}else et.isPoints?Ue.setMode(G.POINTS):et.isSprite&&Ue.setMode(G.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Ml("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))Ue.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Qt=et._multiDrawStarts,Ge=et._multiDrawCounts,be=et._multiDrawCount,Pe=Xt?I.get(Xt).bytesPerElement:1,sa=Wt.get(dt).currentProgram.getUniforms();for(let In=0;In<be;In++)sa.setValue(G,"_gl_DrawID",In),Ue.render(Qt[In]/Pe,Ge[In])}else if(et.isInstancedMesh)Ue.renderInstances(ye,Ze,et.count);else if(ht.isInstancedBufferGeometry){const Qt=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Ge=Math.min(ht.instanceCount,Qt);Ue.renderInstances(ye,Ze,Ge)}else Ue.render(ye,Ze)};function tn(D,J,ht){D.transparent===!0&&D.side===wa&&D.forceSinglePass===!1?(D.side=ni,D.needsUpdate=!0,Gi(D,J,ht),D.side=Ss,D.needsUpdate=!0,Gi(D,J,ht),D.side=wa):Gi(D,J,ht)}this.compile=function(D,J,ht=null){ht===null&&(ht=D),N=Pt.get(ht),N.init(J),z.push(N),ht.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(N.pushLight(et),et.castShadow&&N.pushShadow(et))}),D!==ht&&D.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(N.pushLight(et),et.castShadow&&N.pushShadow(et))}),N.setupLights();const dt=new Set;return D.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Ct=et.material;if(Ct)if(Array.isArray(Ct))for(let Lt=0;Lt<Ct.length;Lt++){const Ht=Ct[Lt];tn(Ht,ht,et),dt.add(Ht)}else tn(Ct,ht,et),dt.add(Ct)}),N=z.pop(),dt},this.compileAsync=function(D,J,ht=null){const dt=this.compile(D,J,ht);return new Promise(et=>{function Ct(){if(dt.forEach(function(Lt){Wt.get(Lt).currentProgram.isReady()&&dt.delete(Lt)}),dt.size===0){et(D);return}setTimeout(Ct,10)}$t.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let fn=null;function Gn(D){fn&&fn(D)}function Cl(){aa.stop()}function wl(){aa.start()}const aa=new Qv;aa.setAnimationLoop(Gn),typeof self<"u"&&aa.setContext(self),this.setAnimationLoop=function(D){fn=D,zt.setAnimationLoop(D),D===null?aa.stop():aa.start()},zt.addEventListener("sessionstart",Cl),zt.addEventListener("sessionend",wl),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(J),J=zt.getCamera()),D.isScene===!0&&D.onBeforeRender(O,D,J,w),N=Pt.get(D,z.length),N.init(J),z.push(N),Ot.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(Ot,ta,J.reversedDepth),Et=this.localClippingEnabled,ot=Ft.init(this.clippingPlanes,Et),P=Mt.get(D,U.length),P.init(),U.push(P),zt.enabled===!0&&zt.isPresenting===!0){const Ct=O.xr.getDepthSensingMesh();Ct!==null&&za(Ct,J,-1/0,O.sortObjects)}za(D,J,0,O.sortObjects),P.finish(),O.sortObjects===!0&&P.sort(Ut,se),le=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,le&&bt.addToRenderList(P,D),this.info.render.frame++,ot===!0&&Ft.beginShadows();const ht=N.state.shadowsArray;St.render(ht,D,J),ot===!0&&Ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=P.opaque,et=P.transmissive;if(N.setupLights(),J.isArrayCamera){const Ct=J.cameras;if(et.length>0)for(let Lt=0,Ht=Ct.length;Lt<Ht;Lt++){const Xt=Ct[Lt];bs(dt,et,D,Xt)}le&&bt.render(D);for(let Lt=0,Ht=Ct.length;Lt<Ht;Lt++){const Xt=Ct[Lt];ys(P,D,Xt,Xt.viewport)}}else et.length>0&&bs(dt,et,D,J),le&&bt.render(D),ys(P,D,J);w!==null&&R===0&&(ne.updateMultisampleRenderTarget(w),ne.updateRenderTargetMipmap(w)),D.isScene===!0&&D.onAfterRender(O,D,J),F.resetDefaultState(),X=-1,q=null,z.pop(),z.length>0?(N=z[z.length-1],ot===!0&&Ft.setGlobalState(O.clippingPlanes,N.state.camera)):N=null,U.pop(),U.length>0?P=U[U.length-1]:P=null};function za(D,J,ht,dt){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)ht=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)N.pushLight(D),D.castShadow&&N.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||$.intersectsSprite(D)){dt&&Tt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Ot);const Lt=lt.update(D),Ht=D.material;Ht.visible&&P.push(D,Lt,Ht,ht,Tt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||$.intersectsObject(D))){const Lt=lt.update(D),Ht=D.material;if(dt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Tt.copy(D.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Tt.copy(Lt.boundingSphere.center)),Tt.applyMatrix4(D.matrixWorld).applyMatrix4(Ot)),Array.isArray(Ht)){const Xt=Lt.groups;for(let ae=0,ce=Xt.length;ae<ce;ae++){const ee=Xt[ae],ye=Ht[ee.materialIndex];ye&&ye.visible&&P.push(D,Lt,ye,ht,Tt.z,ee)}}else Ht.visible&&P.push(D,Lt,Ht,ht,Tt.z,null)}}const Ct=D.children;for(let Lt=0,Ht=Ct.length;Lt<Ht;Lt++)za(Ct[Lt],J,ht,dt)}function ys(D,J,ht,dt){const{opaque:et,transmissive:Ct,transparent:Lt}=D;N.setupLightsView(ht),ot===!0&&Ft.setGlobalState(O.clippingPlanes,ht),dt&&Bt.viewport(ft.copy(dt)),et.length>0&&gi(et,J,ht),Ct.length>0&&gi(Ct,J,ht),Lt.length>0&&gi(Lt,J,ht),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function bs(D,J,ht,dt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;N.state.transmissionRenderTarget[dt.id]===void 0&&(N.state.transmissionRenderTarget[dt.id]=new nr(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?po:na,minFilter:$s,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const Ct=N.state.transmissionRenderTarget[dt.id],Lt=dt.viewport||ft;Ct.setSize(Lt.z*O.transmissionResolutionScale,Lt.w*O.transmissionResolutionScale);const Ht=O.getRenderTarget(),Xt=O.getActiveCubeFace(),ae=O.getActiveMipmapLevel();O.setRenderTarget(Ct),O.getClearColor(W),st=O.getClearAlpha(),st<1&&O.setClearColor(16777215,.5),O.clear(),le&&bt.render(ht);const ce=O.toneMapping;O.toneMapping=vs;const ee=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),N.setupLightsView(dt),ot===!0&&Ft.setGlobalState(O.clippingPlanes,dt),gi(D,ht,dt),ne.updateMultisampleRenderTarget(Ct),ne.updateRenderTargetMipmap(Ct),$t.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Le=0,Ze=J.length;Le<Ze;Le++){const Ke=J[Le],{object:Ue,geometry:Qt,material:Ge,group:be}=Ke;if(Ge.side===wa&&Ue.layers.test(dt.layers)){const Pe=Ge.side;Ge.side=ni,Ge.needsUpdate=!0,Es(Ue,ht,dt,Qt,Ge,be),Ge.side=Pe,Ge.needsUpdate=!0,ye=!0}}ye===!0&&(ne.updateMultisampleRenderTarget(Ct),ne.updateRenderTargetMipmap(Ct))}O.setRenderTarget(Ht,Xt,ae),O.setClearColor(W,st),ee!==void 0&&(dt.viewport=ee),O.toneMapping=ce}function gi(D,J,ht){const dt=J.isScene===!0?J.overrideMaterial:null;for(let et=0,Ct=D.length;et<Ct;et++){const Lt=D[et],{object:Ht,geometry:Xt,group:ae}=Lt;let ce=Lt.material;ce.allowOverride===!0&&dt!==null&&(ce=dt),Ht.layers.test(ht.layers)&&Es(Ht,J,ht,Xt,ce,ae)}}function Es(D,J,ht,dt,et,Ct){D.onBeforeRender(O,J,ht,dt,et,Ct),D.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),et.onBeforeRender(O,J,ht,dt,D,Ct),et.transparent===!0&&et.side===wa&&et.forceSinglePass===!1?(et.side=ni,et.needsUpdate=!0,O.renderBufferDirect(ht,J,dt,et,D,Ct),et.side=Ss,et.needsUpdate=!0,O.renderBufferDirect(ht,J,dt,et,D,Ct),et.side=wa):O.renderBufferDirect(ht,J,dt,et,D,Ct),D.onAfterRender(O,J,ht,dt,et,Ct)}function Gi(D,J,ht){J.isScene!==!0&&(J=qt);const dt=Wt.get(D),et=N.state.lights,Ct=N.state.shadowsArray,Lt=et.state.version,Ht=at.getParameters(D,et.state,Ct,J,ht),Xt=at.getProgramCacheKey(Ht);let ae=dt.programs;dt.environment=D.isMeshStandardMaterial?J.environment:null,dt.fog=J.fog,dt.envMap=(D.isMeshStandardMaterial?b:y).get(D.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,ae===void 0&&(D.addEventListener("dispose",ue),ae=new Map,dt.programs=ae);let ce=ae.get(Xt);if(ce!==void 0){if(dt.currentProgram===ce&&dt.lightsStateVersion===Lt)return Dl(D,Ht),ce}else Ht.uniforms=at.getUniforms(D),D.onBeforeCompile(Ht,O),ce=at.acquireProgram(Ht,Xt),ae.set(Xt,ce),dt.uniforms=Ht.uniforms;const ee=dt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ee.clippingPlanes=Ft.uniform),Dl(D,Ht),dt.needsLights=Ms(D),dt.lightsStateVersion=Lt,dt.needsLights&&(ee.ambientLightColor.value=et.state.ambient,ee.lightProbe.value=et.state.probe,ee.directionalLights.value=et.state.directional,ee.directionalLightShadows.value=et.state.directionalShadow,ee.spotLights.value=et.state.spot,ee.spotLightShadows.value=et.state.spotShadow,ee.rectAreaLights.value=et.state.rectArea,ee.ltc_1.value=et.state.rectAreaLTC1,ee.ltc_2.value=et.state.rectAreaLTC2,ee.pointLights.value=et.state.point,ee.pointLightShadows.value=et.state.pointShadow,ee.hemisphereLights.value=et.state.hemi,ee.directionalShadowMap.value=et.state.directionalShadowMap,ee.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ee.spotShadowMap.value=et.state.spotShadowMap,ee.spotLightMatrix.value=et.state.spotLightMatrix,ee.spotLightMap.value=et.state.spotLightMap,ee.pointShadowMap.value=et.state.pointShadowMap,ee.pointShadowMatrix.value=et.state.pointShadowMatrix),dt.currentProgram=ce,dt.uniformsList=null,ce}function _o(D){if(D.uniformsList===null){const J=D.currentProgram.getUniforms();D.uniformsList=Cu.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Dl(D,J){const ht=Wt.get(D);ht.outputColorSpace=J.outputColorSpace,ht.batching=J.batching,ht.batchingColor=J.batchingColor,ht.instancing=J.instancing,ht.instancingColor=J.instancingColor,ht.instancingMorph=J.instancingMorph,ht.skinning=J.skinning,ht.morphTargets=J.morphTargets,ht.morphNormals=J.morphNormals,ht.morphColors=J.morphColors,ht.morphTargetsCount=J.morphTargetsCount,ht.numClippingPlanes=J.numClippingPlanes,ht.numIntersection=J.numClipIntersection,ht.vertexAlphas=J.vertexAlphas,ht.vertexTangents=J.vertexTangents,ht.toneMapping=J.toneMapping}function Ul(D,J,ht,dt,et){J.isScene!==!0&&(J=qt),ne.resetTextureUnits();const Ct=J.fog,Lt=dt.isMeshStandardMaterial?J.environment:null,Ht=w===null?O.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:fo,Xt=(dt.isMeshStandardMaterial?b:y).get(dt.envMap||Lt),ae=dt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,ce=!!ht.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),ee=!!ht.morphAttributes.position,ye=!!ht.morphAttributes.normal,Le=!!ht.morphAttributes.color;let Ze=vs;dt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ze=O.toneMapping);const Ke=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Ue=Ke!==void 0?Ke.length:0,Qt=Wt.get(dt),Ge=N.state.lights;if(ot===!0&&(Et===!0||D!==q)){const Mn=D===q&&dt.id===X;Ft.setState(dt,D,Mn)}let be=!1;dt.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Ge.state.version||Qt.outputColorSpace!==Ht||et.isBatchedMesh&&Qt.batching===!1||!et.isBatchedMesh&&Qt.batching===!0||et.isBatchedMesh&&Qt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Qt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Qt.instancing===!1||!et.isInstancedMesh&&Qt.instancing===!0||et.isSkinnedMesh&&Qt.skinning===!1||!et.isSkinnedMesh&&Qt.skinning===!0||et.isInstancedMesh&&Qt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Qt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Qt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Qt.instancingMorph===!1&&et.morphTexture!==null||Qt.envMap!==Xt||dt.fog===!0&&Qt.fog!==Ct||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Ft.numPlanes||Qt.numIntersection!==Ft.numIntersection)||Qt.vertexAlphas!==ae||Qt.vertexTangents!==ce||Qt.morphTargets!==ee||Qt.morphNormals!==ye||Qt.morphColors!==Le||Qt.toneMapping!==Ze||Qt.morphTargetsCount!==Ue)&&(be=!0):(be=!0,Qt.__version=dt.version);let Pe=Qt.currentProgram;be===!0&&(Pe=Gi(dt,J,et));let sa=!1,In=!1,Ia=!1;const Be=Pe.getUniforms(),ln=Qt.uniforms;if(Bt.useProgram(Pe.program)&&(sa=!0,In=!0,Ia=!0),dt.id!==X&&(X=dt.id,In=!0),sa||q!==D){Bt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Be.setValue(G,"projectionMatrix",D.projectionMatrix),Be.setValue(G,"viewMatrix",D.matrixWorldInverse);const Dn=Be.map.cameraPosition;Dn!==void 0&&Dn.setValue(G,wt.setFromMatrixPosition(D.matrixWorld)),te.logarithmicDepthBuffer&&Be.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Be.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),q!==D&&(q=D,In=!0,Ia=!0)}if(et.isSkinnedMesh){Be.setOptional(G,et,"bindMatrix"),Be.setOptional(G,et,"bindMatrixInverse");const Mn=et.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Be.setValue(G,"boneTexture",Mn.boneTexture,ne))}et.isBatchedMesh&&(Be.setOptional(G,et,"batchingTexture"),Be.setValue(G,"batchingTexture",et._matricesTexture,ne),Be.setOptional(G,et,"batchingIdTexture"),Be.setValue(G,"batchingIdTexture",et._indirectTexture,ne),Be.setOptional(G,et,"batchingColorTexture"),et._colorsTexture!==null&&Be.setValue(G,"batchingColorTexture",et._colorsTexture,ne));const jn=ht.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&Yt.update(et,ht,Pe),(In||Qt.receiveShadow!==et.receiveShadow)&&(Qt.receiveShadow=et.receiveShadow,Be.setValue(G,"receiveShadow",et.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(ln.envMap.value=Xt,ln.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&J.environment!==null&&(ln.envMapIntensity.value=J.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=v2()),In&&(Be.setValue(G,"toneMappingExposure",O.toneMappingExposure),Qt.needsLights&&vo(ln,Ia),Ct&&dt.fog===!0&&Dt.refreshFogUniforms(ln,Ct),Dt.refreshMaterialUniforms(ln,dt,vt,_t,N.state.transmissionRenderTarget[D.id]),Cu.upload(G,_o(Qt),ln,ne)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Cu.upload(G,_o(Qt),ln,ne),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Be.setValue(G,"center",et.center),Be.setValue(G,"modelViewMatrix",et.modelViewMatrix),Be.setValue(G,"normalMatrix",et.normalMatrix),Be.setValue(G,"modelMatrix",et.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const Mn=dt.uniformsGroups;for(let Dn=0,So=Mn.length;Dn<So;Dn++){const _e=Mn[Dn];Nt.update(_e,Pe),Nt.bind(_e,Pe)}}return Pe}function vo(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Ms(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(D,J,ht){const dt=Wt.get(D);dt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),Wt.get(D.texture).__webglTexture=J,Wt.get(D.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ht,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){const ht=Wt.get(D);ht.__webglFramebuffer=J,ht.__useDefaultFramebuffer=J===void 0};const Gu=G.createFramebuffer();this.setRenderTarget=function(D,J=0,ht=0){w=D,Y=J,R=ht;let dt=!0,et=null,Ct=!1,Lt=!1;if(D){const Xt=Wt.get(D);if(Xt.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(G.FRAMEBUFFER,null),dt=!1;else if(Xt.__webglFramebuffer===void 0)ne.setupRenderTarget(D);else if(Xt.__hasExternalTextures)ne.rebindTextures(D,Wt.get(D.texture).__webglTexture,Wt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ee=D.depthTexture;if(Xt.__boundDepthTexture!==ee){if(ee!==null&&Wt.has(ee)&&(D.width!==ee.image.width||D.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(D)}}const ae=D.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Lt=!0);const ce=Wt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ce[J])?et=ce[J][ht]:et=ce[J],Ct=!0):D.samples>0&&ne.useMultisampledRTT(D)===!1?et=Wt.get(D).__webglMultisampledFramebuffer:Array.isArray(ce)?et=ce[ht]:et=ce,ft.copy(D.viewport),mt.copy(D.scissor),nt=D.scissorTest}else ft.copy(Se).multiplyScalar(vt).floor(),mt.copy(H).multiplyScalar(vt).floor(),nt=pt;if(ht!==0&&(et=Gu),Bt.bindFramebuffer(G.FRAMEBUFFER,et)&&dt&&Bt.drawBuffers(D,et),Bt.viewport(ft),Bt.scissor(mt),Bt.setScissorTest(nt),Ct){const Xt=Wt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,Xt.__webglTexture,ht)}else if(Lt){const Xt=J;for(let ae=0;ae<D.textures.length;ae++){const ce=Wt.get(D.textures[ae]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ae,ce.__webglTexture,ht,Xt)}}else if(D!==null&&ht!==0){const Xt=Wt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xt.__webglTexture,ht)}X=-1},this.readRenderTargetPixels=function(D,J,ht,dt,et,Ct,Lt,Ht=0){if(!(D&&D.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Lt!==void 0&&(Xt=Xt[Lt]),Xt){Bt.bindFramebuffer(G.FRAMEBUFFER,Xt);try{const ae=D.textures[Ht],ce=ae.format,ee=ae.type;if(!te.textureFormatReadable(ce)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ee)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-dt&&ht>=0&&ht<=D.height-et&&(D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ht),G.readPixels(J,ht,dt,et,ie.convert(ce),ie.convert(ee),Ct))}finally{const ae=w!==null?Wt.get(w).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(D,J,ht,dt,et,Ct,Lt,Ht=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Lt!==void 0&&(Xt=Xt[Lt]),Xt)if(J>=0&&J<=D.width-dt&&ht>=0&&ht<=D.height-et){Bt.bindFramebuffer(G.FRAMEBUFFER,Xt);const ae=D.textures[Ht],ce=ae.format,ee=ae.type;if(!te.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.bufferData(G.PIXEL_PACK_BUFFER,Ct.byteLength,G.STREAM_READ),D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ht),G.readPixels(J,ht,dt,et,ie.convert(ce),ie.convert(ee),0);const Le=w!==null?Wt.get(w).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,Le);const Ze=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await kE(G,Ze,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ct),G.deleteBuffer(ye),G.deleteSync(Ze),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,ht=0){const dt=Math.pow(2,-ht),et=Math.floor(D.image.width*dt),Ct=Math.floor(D.image.height*dt),Lt=J!==null?J.x:0,Ht=J!==null?J.y:0;ne.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,ht,0,0,Lt,Ht,et,Ct),Bt.unbindTexture()};const Nl=G.createFramebuffer(),Ll=G.createFramebuffer();this.copyTextureToTexture=function(D,J,ht=null,dt=null,et=0,Ct=null){Ct===null&&(et!==0?(Ml("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=et,et=0):Ct=0);let Lt,Ht,Xt,ae,ce,ee,ye,Le,Ze;const Ke=D.isCompressedTexture?D.mipmaps[Ct]:D.image;if(ht!==null)Lt=ht.max.x-ht.min.x,Ht=ht.max.y-ht.min.y,Xt=ht.isBox3?ht.max.z-ht.min.z:1,ae=ht.min.x,ce=ht.min.y,ee=ht.isBox3?ht.min.z:0;else{const jn=Math.pow(2,-et);Lt=Math.floor(Ke.width*jn),Ht=Math.floor(Ke.height*jn),D.isDataArrayTexture?Xt=Ke.depth:D.isData3DTexture?Xt=Math.floor(Ke.depth*jn):Xt=1,ae=0,ce=0,ee=0}dt!==null?(ye=dt.x,Le=dt.y,Ze=dt.z):(ye=0,Le=0,Ze=0);const Ue=ie.convert(J.format),Qt=ie.convert(J.type);let Ge;J.isData3DTexture?(ne.setTexture3D(J,0),Ge=G.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ne.setTexture2DArray(J,0),Ge=G.TEXTURE_2D_ARRAY):(ne.setTexture2D(J,0),Ge=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);const be=G.getParameter(G.UNPACK_ROW_LENGTH),Pe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),sa=G.getParameter(G.UNPACK_SKIP_PIXELS),In=G.getParameter(G.UNPACK_SKIP_ROWS),Ia=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ke.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ke.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ae),G.pixelStorei(G.UNPACK_SKIP_ROWS,ce),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ee);const Be=D.isDataArrayTexture||D.isData3DTexture,ln=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){const jn=Wt.get(D),Mn=Wt.get(J),Dn=Wt.get(jn.__renderTarget),So=Wt.get(Mn.__renderTarget);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,So.__webglFramebuffer);for(let _e=0;_e<Xt;_e++)Be&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(D).__webglTexture,et,ee+_e),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.get(J).__webglTexture,Ct,Ze+_e)),G.blitFramebuffer(ae,ce,Lt,Ht,ye,Le,Lt,Ht,G.DEPTH_BUFFER_BIT,G.NEAREST);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(et!==0||D.isRenderTargetTexture||Wt.has(D)){const jn=Wt.get(D),Mn=Wt.get(J);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,Nl),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ll);for(let Dn=0;Dn<Xt;Dn++)Be?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jn.__webglTexture,et,ee+Dn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,jn.__webglTexture,et),ln?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mn.__webglTexture,Ct,Ze+Dn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mn.__webglTexture,Ct),et!==0?G.blitFramebuffer(ae,ce,Lt,Ht,ye,Le,Lt,Ht,G.COLOR_BUFFER_BIT,G.NEAREST):ln?G.copyTexSubImage3D(Ge,Ct,ye,Le,Ze+Dn,ae,ce,Lt,Ht):G.copyTexSubImage2D(Ge,Ct,ye,Le,ae,ce,Lt,Ht);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ln?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Ge,Ct,ye,Le,Ze,Lt,Ht,Xt,Ue,Qt,Ke.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(Ge,Ct,ye,Le,Ze,Lt,Ht,Xt,Ue,Ke.data):G.texSubImage3D(Ge,Ct,ye,Le,Ze,Lt,Ht,Xt,Ue,Qt,Ke):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ct,ye,Le,Lt,Ht,Ue,Qt,Ke.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ct,ye,Le,Ke.width,Ke.height,Ue,Ke.data):G.texSubImage2D(G.TEXTURE_2D,Ct,ye,Le,Lt,Ht,Ue,Qt,Ke);G.pixelStorei(G.UNPACK_ROW_LENGTH,be),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,sa),G.pixelStorei(G.UNPACK_SKIP_ROWS,In),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ia),Ct===0&&J.generateMipmaps&&G.generateMipmap(Ge),Bt.unbindTexture()},this.initRenderTarget=function(D){Wt.get(D).__webglFramebuffer===void 0&&ne.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ne.setTextureCube(D,0):D.isData3DTexture?ne.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ne.setTexture2DArray(D,0):ne.setTexture2D(D,0),Bt.unbindTexture()},this.resetState=function(){Y=0,R=0,w=null,Bt.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}const vv={type:"change"},em={type:"start"},nS={type:"end"},bu=new Jp,Sv=new gs,y2=Math.cos(70*YE.DEG2RAD),Sn=new ut,ei=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zd=1e-6;class b2 extends LM{constructor(e,i=null){super(e,i),this.state=We.NONE,this.target=new ut,this.cursor=new ut,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:so.ROTATE,MIDDLE:so.DOLLY,RIGHT:so.PAN},this.touches={ONE:io.ROTATE,TWO:io.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ut,this._lastQuaternion=new er,this._lastTargetPosition=new ut,this._quat=new er().setFromUnitVectors(e.up,new ut(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new j_,this._sphericalDelta=new j_,this._scale=1,this._panOffset=new ut,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new ut,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M2.bind(this),this._onPointerDown=E2.bind(this),this._onPointerUp=T2.bind(this),this._onContextMenu=N2.bind(this),this._onMouseWheel=C2.bind(this),this._onKeyDown=w2.bind(this),this._onTouchStart=D2.bind(this),this._onTouchMove=U2.bind(this),this._onMouseDown=A2.bind(this),this._onMouseMove=R2.bind(this),this._interceptControlDown=L2.bind(this),this._interceptControlUp=O2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vv),this.update(),this.state=We.NONE}update(e=null){const i=this.object.position;Sn.copy(i).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=ei:r>Math.PI&&(r-=ei),l<-Math.PI?l+=ei:l>Math.PI&&(l-=ei),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=Sn.length();h=this._clampDistance(d*this._scale);const g=d-h;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),f=!!g}else if(this.object.isOrthographicCamera){const d=new ut(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=g!==this.object.zoom;const p=new ut(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(bu.origin.copy(this.object.position),bu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bu.direction))<y2?this.object.lookAt(this.target):(Sv.setFromNormalAndCoplanarPoint(this.object.up,this.target),bu.intersectPlane(Sv,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zd||this._lastTargetPosition.distanceToSquared(this.target)>Zd?(this.dispatchEvent(vv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ei/60*this.autoRotateSpeed*e:ei/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){Sn.setFromMatrixColumn(i,0),Sn.multiplyScalar(-e),this._panOffset.add(Sn)}_panUp(e,i){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(i,1):(Sn.setFromMatrixColumn(i,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(e),this._panOffset.add(Sn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Sn.copy(l).sub(this.target);let f=Sn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/i.clientHeight),this._rotateUp(ei*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/i.clientHeight),this._rotateUp(ei*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new pe,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function E2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function M2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function T2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nS),this.state=We.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function A2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case so.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=We.DOLLY;break;case so.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=We.ROTATE}break;case so.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(em)}function R2(o){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function C2(o){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(o.preventDefault(),this.dispatchEvent(em),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(nS))}function w2(o){this.enabled!==!1&&this._handleKeyDown(o)}function D2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case io.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=We.TOUCH_ROTATE;break;case io.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case io.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=We.TOUCH_DOLLY_PAN;break;case io.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(em)}function U2(o){switch(this._trackPointer(o),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=We.NONE}}function N2(o){this.enabled!==!1&&o.preventDefault()}function L2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}let Hp=()=>{};function iS(){Hp(),Hp=()=>{}}function P2(o,e,i){iS();const r=e.blocking??={a:-1.1,b:1.1,az:0,bz:0,angle:0,height:2.2,distance:6},l=new xM;l.background=new De(3423568);const f=new Ci(42,9/16,.1,100);let h;try{h=new S2({antialias:!0})}catch{o.textContent="WebGL unavailable";return}h.setPixelRatio(Math.min(devicePixelRatio,2)),h.setSize(180,320),o.append(h.domElement);const d=new b2(f,h.domElement);d.target.set(0,1,0),d.enableDamping=!0,l.add(new RM(16777215,6713472,2.1));const g=new DM(16777215,2);g.position.set(4,7,5),l.add(g);const p=(_,P,N,U,z,O=l)=>{const L=new Oa(_,new MM({color:P}));return L.position.set(N,U,z),O.add(L),L};p(new Rl(20,20),5594475,0,0,0).rotation.x=-Math.PI/2,l.add(new NM(20,20,8884643,6712957));function v(_){const P=new _l;l.add(P),p(new Pu(.25,.65,4,8),_,0,1.03,0,P),p(new tm(.24,16,12),_,0,1.72,0,P);for(const N of[-.14,.14])p(new Pu(.095,.48,4,8),_,N,.37,0,P);return p(new go(.12,.09,.1),2435382,0,1.72,.22,P),P}const m=v(8829413),S=v(14984842);p(new zu(.65,.65,.1,32),9205348,0,.85,0),p(new zu(.08,.12,.8,16),7234397,0,.4,0);function M(_=!0){if(m.position.set(r.a,0,r.az),S.position.set(r.b,0,r.bz),m.lookAt(S.position.x,0,S.position.z),S.lookAt(m.position.x,0,m.position.z),_){const P=r.angle*Math.PI/180,N=r.distance*(e.camera==="Close-up"?.58:e.camera==="Medium"?.8:1);f.position.set(Math.sin(P)*N,r.height,Math.cos(P)*N),d.target.set(0,1,0),d.update()}}M();const A=document.createElement("div");A.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-top:12px";for(const[_,P,N,U,z]of[["a","Actor A · X",-3,3,.1],["az","Actor A · Z",-3,3,.1],["b","Actor B · X",-3,3,.1],["bz","Actor B · Z",-3,3,.1],["angle","Camera angle",-180,180,5],["height","Camera height",.5,5,.1],["distance","Camera distance",2,10,.1]]){const O=document.createElement("label");O.textContent=P+" ";const L=document.createElement("span");L.textContent=r[_],O.append(L);const Y=document.createElement("input");Y.type="range",Y.min=N,Y.max=U,Y.step=z,Y.value=r[_],Y.addEventListener("input",()=>{r[_]=Number(Y.value),L.textContent=Y.value,M(!["a","az","b","bz"].includes(_)),i()}),O.append(Y),A.append(O)}o.parentElement.after(A);let C;function E(){C=requestAnimationFrame(E),d.update(),h.render(l,f)}E(),Hp=()=>{cancelAnimationFrame(C),d.dispose(),l.traverse(_=>{_.geometry?.dispose(),_.material&&_.material.dispose()}),h.dispose(),h.domElement.remove(),A.remove()}}const z2="https://www.googleapis.com/auth/drive.readonly",xl="https://www.googleapis.com/auth/drive",xn="https://www.googleapis.com/drive/v3/files",Aa="jkai020.drive.session.v1",aS="jkai020.drive.workspace.v1";function wu(){try{return JSON.parse(localStorage.getItem(aS)||"{}")}catch{return{}}}function I2(o){try{localStorage.setItem(aS,JSON.stringify({...wu(),...o}))}catch{}}const Ca={border:"1px solid #394354",borderRadius:12,padding:18,background:"#202733"};async function yn(o,e){const i=await fetch(e,{headers:{Authorization:"Bearer "+o},cache:"no-store"});if(!i.ok)throw new Error("Drive access failed: "+i.status);return i}async function di(o,e,i){if(!/^[a-zA-Z0-9_-]+$/.test(e))throw new Error("Invalid folder ID");const r="'"+e+"' in parents and trashed = false and name = '"+i+"'",l=await(await yn(o,xn+"?"+new URLSearchParams({q:r,fields:"files(id,name,mimeType),nextPageToken",pageSize:"100"}))).json();if(l.files.length!==1||l.nextPageToken)throw new Error("Expected one "+i+" in folder");return l.files[0].id}function Kd({token:o,id:e,video:i=!1}){const[r,l]=de.useState(""),[f,h]=de.useState("");return de.useEffect(()=>{let d=!0,g="";return l(""),h(""),e&&yn(o,xn+"/"+encodeURIComponent(e)+"?alt=media").then(p=>p.blob()).then(p=>{d&&(g=URL.createObjectURL(p),l(g))}).catch(()=>{d&&h("Media access failed")}),()=>{d=!1,g&&URL.revokeObjectURL(g)}},[o,e]),e?f?V.createElement("small",null,f):r?i?V.createElement("video",{controls:!0,playsInline:!0,src:r,style:{width:"100%",maxHeight:420}}):V.createElement("img",{src:r,alt:"Character reference",style:{width:"100%",objectFit:"contain"}}):V.createElement("small",null,"Loading media…"):V.createElement("small",null,"Drive backup pending")}const yv=["characters","environments","props"];function bv(o){return o.startsWith("ENV")?"environments":o.startsWith("PRP")?"props":"characters"}async function Gp(o,e,i){if(!/^[\w-]+$/.test(e))throw new Error("Invalid folder ID");const r=[];let l="";do{const f="'"+e+"' in parents and trashed = false and mimeType = 'application/vnd.google-apps.folder'",h=new URLSearchParams({q:f,fields:"files(id,name),nextPageToken",pageSize:"100",orderBy:"name_natural"});l&&h.set("pageToken",l);const d=await(await yn(o,xn+"?"+h)).json();r.push(...(d.files||[]).filter(g=>i.test(g.name))),l=d.nextPageToken||""}while(l);if(new Set(r.map(f=>f.name)).size!==r.length)throw new Error("Duplicate production folder names");return r}async function sS(o,e,i=!1){return Promise.all(e.map(async r=>{try{const l=await di(o,r.id,"episode.json"),f=await(await yn(o,xn+"/"+l+"?alt=media")).json();if(f.episode_id!==r.name||typeof f.title!="string"||!f.title.trim())throw new Error("Missing title or episode identity mismatch");return{...r,title:i?typeof f.series_title=="string"?f.series_title.trim():f.title.trim():typeof f.subtitle=="string"?f.subtitle.trim():void 0}}catch(l){return{...r,titleError:String(l)}}}))}async function B2(o,e){return Promise.all(e.map(async i=>{try{const r=await(await yn(o,xn+"/"+i.id+"?fields=description")).json();if(typeof r.description=="string"&&r.description.trim())return{...i,title:r.description.trim()};const l=await di(o,i.id,"episodes"),f=await Gp(o,l,/^EP\d+$/);if(!f.length)return{...i,titleError:"No episodes"};const d=(await sS(o,f,!0)).find(g=>g.title);return{...i,title:d?.title,titleError:d?void 0:"No readable episode title"}}catch(r){return{...i,titleError:String(r)}}}))}function F2({token:o,onSelect:e,onClose:i}){const[r,l]=de.useState([{id:"root",name:"My Drive"}]),[f,h]=de.useState([]),[d,g]=de.useState(!0),[p,v]=de.useState(""),[m,S]=de.useState(""),[M,A]=de.useState(""),[C,E]=de.useState(0),_=r[r.length-1];de.useEffect(()=>{let N=!0;g(!0),v(""),h([]),A(""),S("");async function U(){try{const z="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),O=await(await yn(o,xn+"?"+new URLSearchParams({q:z,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();N&&(h(O.files||[]),A(O.nextPageToken||""))}catch(z){N&&v(String(z))}finally{N&&g(!1)}}return U(),()=>{N=!1}},[o,_.id,C]);async function P(){g(!0);try{const N="trashed = false and mimeType = 'application/vnd.google-apps.folder'"+(_.id==="shared"?" and sharedWithMe":" and '"+_.id+"' in parents"),U=await(await yn(o,xn+"?"+new URLSearchParams({q:N,fields:"files(id,name),nextPageToken",orderBy:"name_natural",pageSize:"100",pageToken:M,supportsAllDrives:"true",includeItemsFromAllDrives:"true"}))).json();h(z=>[...z,...U.files]),A(U.nextPageToken||"")}catch(N){v(String(N))}finally{g(!1)}}return V.createElement("section",{style:{...Ca,marginTop:16},"aria-label":"Drive folder explorer"},V.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},V.createElement("h2",null,"Select workspace folder"),V.createElement("button",{disabled:d,onClick:i},"Close")),V.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},V.createElement("button",{disabled:d,onClick:()=>l([{id:"root",name:"My Drive"}])},"My Drive"),V.createElement("button",{disabled:d,onClick:()=>l([{id:"shared",name:"Shared with me"}])},"Shared with me"),V.createElement("button",{disabled:d||r.length===1,onClick:()=>l(N=>N.slice(0,-1))},"↑ Up")),V.createElement("p",{style:{overflowWrap:"anywhere"}},r.map(N=>N.name).join(" / ")),V.createElement("input",{"aria-label":"Filter folders",placeholder:"Filter loaded folders",value:m,onChange:N=>S(N.target.value)}),V.createElement("div",{style:{maxHeight:320,overflowY:"auto",display:"grid",gap:4,margin:"12px 0"}},f.filter(N=>N.name.toLowerCase().includes(m.toLowerCase())).map(N=>V.createElement("button",{key:N.id,disabled:d,style:{textAlign:"left",padding:12},onClick:()=>l(U=>[...U,N])},"📁 ",N.name," ›")),d&&V.createElement("p",null,"Loading folders…"),!d&&!f.length&&!p&&V.createElement("p",null,"No subfolders")),p&&V.createElement("p",{role:"alert"},p," ",V.createElement("button",{disabled:d,onClick:()=>E(N=>N+1)},"Retry")),M&&V.createElement("button",{disabled:d,onClick:P},"Load more"),V.createElement("p",null,"Select the Animation Studio folder, not an episode subfolder."),V.createElement("button",{disabled:d||_.id==="root"||_.id==="shared",onClick:()=>e(_.id)},"Use this folder"))}function H2({onEditor:o}){const[e,i]=de.useState("789285832634-hj3cf47me2t0q02h31ppigiuqvdlcg93.apps.googleusercontent.com"),[r,l]=de.useState(()=>wu().folder||""),[f,h]=de.useState(()=>wu().series||"SER001"),[d,g]=de.useState(()=>wu().episode||"EP001"),[p,v]=de.useState([]),[m,S]=de.useState([]),[M,A]=de.useState([]),[C,E]=de.useState(""),[_,P]=de.useState("characters"),[N,U]=de.useState(!1),[z,O]=de.useState(!1),[L,Y]=de.useState(""),[R,w]=de.useState(null),[X,q]=de.useState(""),[ft,mt]=de.useState(!1),[nt,W]=de.useState(!1),[st,tt]=de.useState(!1),[_t,vt]=de.useState(""),[Ut,se]=de.useState(null),[Se,H]=de.useState(""),pt=de.useRef(void 0);de.useEffect(()=>{const y=document.createElement("script");return y.src="https://accounts.google.com/gsi/client",y.async=!0,y.onload=()=>mt(!0),y.onerror=()=>q("Google Identity Services failed to load"),document.head.appendChild(y),()=>{y.remove(),window.clearTimeout(pt.current)}},[]),de.useEffect(()=>{try{const y=JSON.parse(sessionStorage.getItem(Aa)||localStorage.getItem(Aa)||"null");if(!y||y.clientId!==e.trim()||typeof y.token!="string"||y.expires<=Date.now()){sessionStorage.removeItem(Aa),localStorage.removeItem(Aa);return}Y(y.token),tt(y.writable===!0),pt.current=window.setTimeout(()=>{$(),q("Session expired; reconnect Google Drive")},y.expires-Date.now()),r.trim()?Et(y.token):O(!0)}catch{try{sessionStorage.removeItem(Aa),localStorage.removeItem(Aa)}catch{}}},[]);function $(){try{sessionStorage.removeItem(Aa),localStorage.removeItem(Aa)}catch{}O(!1),window.clearTimeout(pt.current),Y(""),w(null),tt(!1),se(null),vt("")}function ot(y=!1){q(""),U(!0),y||$();try{window.google.accounts.oauth2.initTokenClient({client_id:e.trim(),scope:y?xl:z2,include_granted_scopes:y,callback:I=>{if(U(!1),I.error||!I.access_token){q(I.error||"Authorization failed");return}try{!y&&String(I.scope||"").split(" ").includes(xl)&&H("Google returned write access; session is tab-only. Reconnect with read-only access."),(String(I.scope||"").split(" ").includes(xl)?sessionStorage:localStorage).setItem(Aa,JSON.stringify({token:I.access_token,expires:Date.now()+Math.max(0,(Number(I.expires_in)||3600)-30)*1e3,clientId:e.trim(),writable:String(I.scope||"").split(" ").includes(xl)}))}catch{}Y(I.access_token),y||(r.trim()?Et(I.access_token):O(!0)),tt(String(I.scope||"").split(" ").includes(xl)),window.clearTimeout(pt.current),pt.current=window.setTimeout(()=>{$(),q("Session expired; reconnect Google Drive")},Math.max(0,(Number(I.expires_in)||3600)-30)*1e3)},error_callback:()=>{U(!1),q("Google authorization cancelled or failed")}}).requestAccessToken({prompt:y?"consent":""})}catch(b){U(!1),q(String(b))}}async function Et(y=L,b=r,I=f,Q=d){W(!0),w(null),se(null),vt(""),q(""),v([]),S([]);let lt=!1;try{let at=b.trim().match(/\/folders\/([\w-]+)/)?.[1]||b.trim();if(!at){O(!0);return}if(!/^[\w-]+$/.test(at))throw new Error("Invalid workspace or episode ID");if((await(await yn(y,xn+"/"+encodeURIComponent(at)+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Select a Drive folder");lt=!0,l(at),O(!1);const Mt=await Gp(y,at,/^SER\d+$/);v(await B2(y,Mt));const Pt=Mt.find(Nt=>Nt.name===I)||Mt[0];if(!Pt)throw h(""),g(""),new Error("No series folders found");h(Pt.name);const Ft=Pt.id,St=await di(y,Ft,"episodes"),bt=await Gp(y,St,/^EP\d+$/);S(await sS(y,bt));const Yt=bt.find(Nt=>Nt.name===Q)||bt[0];if(!Yt)throw g(""),new Error("No episode folders found");g(Yt.name);const Kt=Yt.id,Gt=await di(y,Kt,"episode.json"),ie=await(await yn(y,xn+"/"+Gt+"?alt=media")).text(),F=JSON.parse(ie);if(!Array.isArray(F.scenes)||!Array.isArray(F.asset_refs)||typeof F.title!="string")throw new Error("Invalid episode manifest");if(F.series_id!==Pt.name||F.episode_id!==Yt.name)throw new Error("Episode identity mismatch");O(!1),l(at),I2({folder:at,series:Pt.name,episode:Yt.name}),S(Nt=>Nt.map(Rt=>Rt.id===Kt?{...Rt,title:typeof F.subtitle=="string"?F.subtitle.trim():void 0,titleError:void 0}:Rt)),v(Nt=>Nt.map(Rt=>Rt.id===Ft&&!Rt.title?{...Rt,title:F.series_title||F.title,titleError:void 0}:Rt)),w(F),se({id:Gt,ep:Kt,series:Ft,original:ie}),vt(JSON.stringify(F,null,2))}catch(at){String(at).includes("Drive access failed: 401")?($(),q("Session expired; reconnect Google Drive")):(q(String(at)),lt||O(!0))}finally{W(!1)}}function Ot(y){const b=JSON.parse(y);if(!R||b.series_id!==R.series_id||b.episode_id!==R.episode_id||typeof b.title!="string"||!Array.isArray(b.asset_refs)||!Array.isArray(b.scenes)||b.asset_refs.some(I=>!I||typeof I.id!="string")||b.scenes.some(I=>!I||typeof I.scene_id!="string"||!I.generation))throw new Error("Invalid manifest or episode identity mismatch");return b}async function wt(y,b,I,Q){const lt="'"+y+"' in parents and trashed = false and name = '"+b+"'",at=await(await yn(L,xn+"?"+new URLSearchParams({q:lt,fields:"files(id),nextPageToken"}))).json();if(at.files.length||at.nextPageToken)throw new Error("File already exists: "+b);const Dt="jkai_"+crypto.randomUUID(),Mt=new Blob(["--"+Dt+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`,JSON.stringify({name:b,parents:[y],description:Q}),`\r
--`+Dt+`\r
Content-Type: `+(I.type||"application/octet-stream")+`\r
\r
`,I,`\r
--`+Dt+`--\r
`]),Pt=await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",{method:"POST",headers:{Authorization:"Bearer "+L,"Content-Type":"multipart/related; boundary="+Dt},body:Mt});if(!Pt.ok)throw new Error("Upload failed: "+Pt.status);return await Pt.json()}async function Tt(y,b){const I=await di(y,b,"assets"),Q=[];for(const lt of yv){const at=await di(y,I,lt);let Dt="";do{const Mt="'"+at+"' in parents and trashed = false",Pt=new URLSearchParams({q:Mt,fields:"files(id,name,description,mimeType),nextPageToken",pageSize:"100"});Dt&&Pt.set("pageToken",Dt);const Ft=await(await yn(y,xn+"?"+Pt)).json();for(const St of Ft.files||[]){const bt=St.name.match(/^((?:CHR|ENV|PRP)\d+)_asset_v(\d+)\.(png|jpe?g|webp)$/i);bt&&bv(bt[1])===lt&&Q.push({id:St.id,name:St.name,kind:lt,assetId:bt[1],version:Number(bt[2]),description:St.description||""})}Dt=Ft.nextPageToken||""}while(Dt)}return Q}de.useEffect(()=>{let y=!0;return A([]),E(""),L&&Ut?.series&&Tt(L,Ut.series).then(b=>{y&&A(b)}).catch(b=>{y&&E(String(b))}),()=>{y=!1}},[L,Ut?.series]);function qt(y){try{if(!st||R?.status==="approved")return;const b=Ot(_t),I=b.asset_refs.find(lt=>lt.id===y.assetId);if(I&&!window.confirm("Replace episode reference "+y.assetId+"?"))return;const Q={id:y.assetId,version:y.version,description:y.description,file_id:y.id,kind:y.kind};b.asset_refs=I?b.asset_refs.map(lt=>lt.id===y.assetId?Q:lt):[...b.asset_refs,Q],vt(JSON.stringify(b,null,2)),H("Reference staged. Save manifest to apply.")}catch(b){q(String(b))}}async function le(y){if(!Ut||!st||nt)return;const b=_==="characters"?"CHR":_==="environments"?"ENV":"PRP",I=window.prompt("Asset ID",b+"001");if(!I)return;if(!new RegExp("^"+b+"[0-9]{3,}$").test(I)){q("Invalid asset ID");return}const Q=window.prompt("Version","1");if(!Q)return;const lt=Number(Q);if(!Number.isSafeInteger(lt)||lt<1){q("Invalid version");return}const at=window.prompt("Asset description");if(at===null)return;const Dt=y.name.split(".").pop()?.toLowerCase()||"";if(!["png","jpg","jpeg","webp"].includes(Dt)||y.size>50*1024*1024){q("Image required, maximum 50 MB");return}if(window.confirm("Register "+I+" v"+lt+" in series library?")){W(!0),q(""),H("");try{const Mt=await di(L,await di(L,Ut.series,"assets"),_),Pt=I+"_asset_v"+String(lt).padStart(3,"0")+"."+Dt;if((await Tt(L,Ut.series)).some(Yt=>Yt.assetId===I&&Yt.version===lt))throw new Error("Asset version already exists");const St=await wt(Mt,Pt,y,at),bt=await(await yn(L,xn+"/"+St.id+"?fields=id,size,parents")).json();if(Number(bt.size)!==y.size||!bt.parents?.includes(Mt))throw new Error("Asset verification failed");A(await Tt(L,Ut.series)),H("Asset registered in series library. Attach it to the episode if needed.")}catch(Mt){q(String(Mt))}finally{W(!1)}}}async function Ie(y,b,I){const Q="'"+y+"' in parents and trashed = false and name = '"+b+"'",lt=await(await yn(L,xn+"?"+new URLSearchParams({q:Q,fields:"files(id,mimeType),nextPageToken"}))).json();if(lt.files.length||lt.nextPageToken)throw new Error("Already exists: "+b);const at=await fetch(xn+"?fields=id,name,parents",{method:"POST",headers:{Authorization:"Bearer "+L,"Content-Type":"application/json"},body:JSON.stringify({name:b,parents:[y],description:I,mimeType:"application/vnd.google-apps.folder"})});if(!at.ok)throw new Error("Folder creation failed: "+at.status);const Dt=await at.json();if(!Dt.id||!Dt.parents?.includes(y))throw new Error("Folder verification failed: "+b);return Dt.id}async function G(y){if(!st||nt||!L)return;const b=r.trim().match(/\/folders\/([\w-]+)/)?.[1]||r.trim();if(!/^[\w-]+$/.test(b)){q("Select a workspace first");return}if(Ut&&_t!==JSON.stringify(JSON.parse(Ut.original),null,2)&&!window.confirm("Discard unsaved manifest edits?"))return;const I=y?window.prompt("New series ID (e.g. SER002)","SER002"):f;if(!I)return;if(!/^SER\d{3,}$/.test(I)){q("Use SER followed by at least three digits");return}const Q=window.prompt("New episode ID (e.g. EP001)",y?"EP001":"EP002");if(!Q)return;if(!/^EP\d{3,}$/.test(Q)){q("Use EP followed by at least three digits");return}const lt=y?window.prompt("Series title"):null;if(y&&!lt?.trim())return;const at=window.prompt("Episode subtitle (optional)","");if(at===null)return;const Dt=lt?.trim()||p.find(Pt=>Pt.name===I)?.title||I;if(!window.confirm("Create "+I+"/"+Q+" in Google Drive?"))return;W(!0),q(""),H("");const Mt=[];try{if((await(await yn(L,xn+"/"+b+"?fields=id,mimeType")).json()).mimeType!=="application/vnd.google-apps.folder")throw new Error("Invalid workspace");const Ft=async(F,Nt)=>{const Rt=await Ie(F,Nt);return Mt.push(Nt),Rt};let St,bt;if(y){St=await Ie(b,I,lt?.trim()),Mt.push(I);const F=await Ft(St,"assets");for(const Nt of["characters","environments","props","voices"])await Ft(F,Nt);bt=await Ft(St,"episodes"),await wt(St,"world-bible.md",new Blob([`# World bible
`],{type:"text/markdown"})),Mt.push("world-bible.md")}else St=await di(L,b,I),bt=await di(L,St,"episodes");const Yt=await Ft(bt,Q);for(const F of["previz","shots","audio","final"])await Ft(Yt,F);await wt(Yt,"script.md",new Blob(["# "+Dt.trim()+`
`],{type:"text/markdown"})),Mt.push("script.md");const Kt=JSON.stringify({series_id:I,episode_id:Q,title:Dt.trim(),series_title:Dt.trim(),subtitle:at.trim()||null,version:1,status:"draft",duration_sec:null,aspect_ratio:"9:16",fps:24,updated_at:new Date().toISOString(),drive_folder_id:Yt,asset_refs:[],scenes:[],review_notes:null},null,2),Gt=await wt(Yt,"episode.json",new Blob([Kt],{type:"application/json"}));if(Mt.push("episode.json"),await(await yn(L,xn+"/"+Gt.id+"?alt=media")).text()!==Kt)throw new Error("Manifest readback mismatch");await Et(L,b,I,Q),H("Created and verified "+I+"/"+Q)}catch(Pt){q(String(Pt)+(Mt.length?" — Partial creation retained: "+Mt.join(", ")+". Inspect Drive before retrying.":""))}finally{W(!1)}}function re(y,b){try{if(!st||nt||R?.status==="approved")return;const I=Ot(_t),Q=I.scenes[y];if(!Q||Q.status==="approved")return;Object.assign(Q,b),I.duration_sec=I.scenes.length?I.scenes.reduce((lt,at)=>lt+Number(at.duration_sec||0),0):null,vt(JSON.stringify(I,null,2))}catch(I){q(String(I))}}function $t(){try{if(!st||nt||R?.status==="approved")return;const y=Ot(_t),b=Math.max(0,...y.scenes.map(Q=>Number(String(Q.scene_id).match(/^SC(\d+)$/)?.[1]||0)))+1,I="SC"+String(b).padStart(3,"0");y.scenes.push({scene_id:I,shot_id:"SH001",version:1,status:"draft",duration_sec:5,action:"",emotion:null,camera:null,dialogue:null,continuity:null,asset_refs:[],previz:null,generation:{model:null,endpoint:null,prompt:null,seed:null,request_id:null,input_refs:[],output_file_id:null},review_notes:null}),y.duration_sec=y.scenes.reduce((Q,lt)=>Q+Number(lt.duration_sec||0),0),vt(JSON.stringify(y,null,2))}catch(y){q(String(y))}}function te(y,b){try{if(!st||nt||R?.status==="approved")return;const I=Ot(_t),Q=y+b;if(Q<0||Q>=I.scenes.length||I.scenes[y].status==="approved"||I.scenes[Q].status==="approved")return;[I.scenes[y],I.scenes[Q]]=[I.scenes[Q],I.scenes[y]],vt(JSON.stringify(I,null,2))}catch(I){q(String(I))}}let Bt=R?.scenes||[],Re=!0;try{st&&R&&(Bt=Ot(_t).scenes)}catch{Re=!1}async function Wt(){if(!(!Ut||!st||nt)){W(!0),q(""),H("");try{const y=Ot(_t),b=await(await yn(L,xn+"/"+Ut.id+"?alt=media")).text();if(b!==Ut.original)throw new Error("Manifest changed remotely; reload before saving");if(R?.status==="approved")throw new Error("Approved manifest cannot be overwritten");if(!window.confirm("Create a backup and save this episode manifest?"))return;const I=new Date().toISOString().replace(/[^0-9]/g,"");if(await wt(Ut.ep,"episode.backup."+I+".json",new Blob([b],{type:"application/json"})),await(await yn(L,xn+"/"+Ut.id+"?alt=media")).text()!==b)throw new Error("Concurrent change detected; backup retained");y.version=Math.max(Number(y.version)||0,Number(JSON.parse(b).version)||0)+1,y.updated_at=new Date().toISOString();const lt=JSON.stringify(y,null,2),at=await fetch("https://www.googleapis.com/upload/drive/v3/files/"+Ut.id+"?uploadType=media",{method:"PATCH",headers:{Authorization:"Bearer "+L,"Content-Type":"application/json"},body:lt});if(!at.ok)throw new Error("Save failed: "+at.status);const Dt=await(await yn(L,xn+"/"+Ut.id+"?alt=media")).text();if(Dt!==lt)throw new Error("Save readback mismatch");se({...Ut,original:Dt}),w(y),S(Mt=>Mt.map(Pt=>Pt.id===Ut.ep?{...Pt,title:y.subtitle||void 0}:Pt)),vt(lt),H("Manifest saved and verified")}catch(y){q(String(y))}finally{W(!1)}}}async function ne(y,b,I){if(!(!Ut||!st||nt)){W(!0),q(""),H("");try{const Q=Ot(_t),lt=y==="asset"?Q.asset_refs.find(bt=>bt.id===R?.asset_refs[b]?.id):Q.scenes.find(bt=>bt.scene_id===R?.scenes[b]?.scene_id&&bt.shot_id===R?.scenes[b]?.shot_id);if(!lt)throw new Error("Invalid target");if(y==="previz"&&!lt.previz)throw new Error("No previz record");const at=I.name.split(".").pop()?.toLowerCase()||"";if(y==="asset"?!["png","jpg","jpeg","webp"].includes(at):at!=="mp4")throw new Error("Unsupported file extension");const Dt=y==="asset"?lt.id:lt.scene_id+"_"+lt.shot_id;if(!/^[A-Za-z0-9_-]+$/.test(Dt))throw new Error("Invalid asset ID");if(I.size>50*1024*1024)throw new Error("Initial upload limit: 50 MB");const Mt=y==="asset"?await di(L,await di(L,Ut.series,"assets"),bv(lt.id)):await di(L,Ut.ep,y==="shot"?"shots":"previz"),Pt=Dt+"_"+y+"_v"+String(lt.version||1).padStart(3,"0")+"."+at;if(!window.confirm("Upload "+Pt+" to Drive?"))return;const Ft=await wt(Mt,Pt,I),St=await(await yn(L,xn+"/"+Ft.id+"?fields=id,size,parents")).json();if(Number(St.size)!==I.size||!St.parents?.includes(Mt))throw new Error("Upload verification failed");y==="asset"?lt.file_id=Ft.id:y==="shot"?lt.generation.output_file_id=Ft.id:lt.previz.file_id=Ft.id,vt(JSON.stringify(Q,null,2)),H("Media uploaded. Save manifest to register the file ID.")}catch(Q){q(String(Q))}finally{W(!1)}}}return V.createElement("div",{style:{minHeight:"100vh",background:"#141922",color:"#eef2f8",padding:24}},V.createElement("div",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}},V.createElement("strong",null,"JKAI020 · Animation Studio"),V.createElement("button",{disabled:nt,onClick:o},"Local 3D sandbox")),V.createElement("div",{style:{maxWidth:1100,margin:"32px auto"}},V.createElement("h1",null,"Google Drive Studio"),V.createElement("small",null,"Workspace storyboard · v0.11.2"),V.createElement("div",{style:Ca},L?V.createElement(V.Fragment,null,V.createElement("label",null,"Animation Studio folder URL or ID",V.createElement("input",{disabled:nt,value:r,onChange:y=>{l(y.target.value),w(null),se(null),vt("")}})),V.createElement("button",{disabled:nt||N,onClick:()=>O(!0)},"Browse Drive folders"),V.createElement("div",{style:{display:"flex",gap:12,flexWrap:"wrap"}},V.createElement("label",null,"Series",V.createElement("select",{disabled:nt||!p.length,value:f,onChange:y=>{Ut&&_t!==JSON.stringify(JSON.parse(Ut.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Et(L,r,y.target.value,"")}},V.createElement("option",{value:"",disabled:!0},"Select series"),p.map(y=>V.createElement("option",{key:y.id,value:y.name},y.name,y.title?" · "+y.title:" · Title unavailable")))),V.createElement("label",null,"Episode",V.createElement("select",{disabled:nt||!m.length,value:d,onChange:y=>{Ut&&_t!==JSON.stringify(JSON.parse(Ut.original),null,2)&&!window.confirm("Discard unsaved manifest edits?")||Et(L,r,f,y.target.value)}},V.createElement("option",{value:"",disabled:!0},"Select episode"),m.map(y=>V.createElement("option",{key:y.id,value:y.name},y.name,y.title?" · "+y.title:""))))),V.createElement("button",{disabled:nt||N,onClick:()=>Et()},nt?"Loading…":"Load / refresh production")," ",V.createElement("button",{disabled:nt,onClick:()=>{window.google.accounts.oauth2.revoke(L,()=>{}),$()}},"Disconnect")):V.createElement(V.Fragment,null,V.createElement("label",null,"Google OAuth client ID",V.createElement("input",{value:e,onChange:y=>i(y.target.value),placeholder:"…apps.googleusercontent.com"})),V.createElement("button",{disabled:N||!ft||!e.trim(),onClick:()=>ot(!1)},N?"Connecting…":"Connect Google Drive")),L&&st&&V.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},V.createElement("button",{disabled:nt||!r.trim(),onClick:()=>G(!0)},"New series + episode"),V.createElement("button",{disabled:nt||!p.some(y=>y.name===f),onClick:()=>G(!1)},"New episode")),L&&!st&&V.createElement("button",{disabled:nt,onClick:()=>ot(!0)},"Enable Drive editing"),L&&[...p,...m].some(y=>y.titleError)&&V.createElement("details",null,V.createElement("summary",null,"Title lookup diagnostics"),[...p,...m].filter(y=>y.titleError).map(y=>V.createElement("p",{key:y.id},y.name,": ",y.titleError))),V.createElement("p",null,st?"Drive editing enabled":"Read-only Drive access",". No production data bundled with this website."),Se&&V.createElement("p",{role:"status"},Se),X&&V.createElement("p",{role:"alert"},X)),L&&z&&V.createElement(F2,{token:L,onClose:()=>O(!1),onSelect:y=>{l(y),O(!1),Et(L,y)}}),L&&R&&V.createElement(V.Fragment,null,V.createElement("h1",null,R.title,R.subtitle?" · "+R.subtitle:""),V.createElement("p",null,R.series_id," / ",R.episode_id," · ",R.duration_sec===null?"Duration TBD":R.duration_sec+"s"," · ",R.aspect_ratio," · ",R.status),st&&V.createElement("section",{style:Ca},V.createElement("h2",null,"Manifest Import / Save"),V.createElement("input",{type:"file",accept:".json,application/json,text/plain",disabled:nt,onChange:async y=>{try{const b=y.target.files?.[0];if(b){const I=await b.text();Ot(I),vt(I),q("")}}catch(b){q(String(b))}}}),V.createElement("textarea",{style:{width:"100%",minHeight:220,fontFamily:"monospace"},disabled:nt,value:_t,onChange:y=>vt(y.target.value)}),V.createElement("button",{disabled:nt||!Ut,onClick:Wt},"Save manifest to Drive")),V.createElement("section",{style:Ca},V.createElement("h2",null,"Series asset library"),V.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},yv.map(y=>V.createElement("button",{key:y,disabled:nt,"aria-pressed":_===y,onClick:()=>P(y)},y))),C&&V.createElement("p",{role:"alert"},C),st&&V.createElement("label",null,"Register reference image",V.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:nt,onChange:y=>{const b=y.target.files?.[0];y.target.value="",b&&le(b)}})),V.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}},M.filter(y=>y.kind===_).map(y=>V.createElement("article",{key:y.id,style:Ca},V.createElement("strong",null,y.assetId," · v",y.version),V.createElement(Kd,{token:L,id:y.id}),V.createElement("p",null,y.description),st&&V.createElement("button",{disabled:nt||R.status==="approved",onClick:()=>qt(y)},"Use in episode")))),!M.some(y=>y.kind===_)&&V.createElement("p",null,"No registered reference images in this category.")),V.createElement("h2",null,"Episode asset references"),V.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}},R.asset_refs.map((y,b)=>V.createElement("article",{key:y.id,style:Ca},V.createElement("h3",null,y.id),V.createElement(Kd,{token:L,id:y.file_id}),V.createElement("p",null,y.description),st&&V.createElement("input",{type:"file",accept:"image/png,image/jpeg,image/webp",disabled:nt,onChange:I=>{const Q=I.target.files?.[0];Q&&ne("asset",b,Q)}})))),V.createElement("section",{style:{...Ca,marginTop:16}},V.createElement("h2",null,"Storyboard / Scene planning"),st&&V.createElement("label",null,"Episode subtitle (optional)",V.createElement("input",{disabled:nt||!Re||R.status==="approved",value:(()=>{try{return Ot(_t).subtitle||""}catch{return R.subtitle||""}})(),onChange:y=>{try{const b=Ot(_t);b.subtitle=y.target.value||null,vt(JSON.stringify(b,null,2))}catch(b){q(String(b))}}})),V.createElement("p",null,Bt.length," scenes · ",Bt.reduce((y,b)=>y+Number(b.duration_sec||0),0),"s planned"),!Re&&V.createElement("p",{role:"alert"},"Fix manifest JSON before editing storyboard."),st&&V.createElement("button",{disabled:nt||!Re||R.status==="approved",onClick:$t},"+ Add scene"),Bt.map((y,b)=>{const I=nt||!st||!Re||R.status==="approved"||y.status==="approved";return V.createElement("article",{key:y.scene_id+"_"+(y.shot_id||b),style:{...Ca,marginTop:12}},V.createElement("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}},V.createElement("strong",null,y.scene_id," / ",y.shot_id||"SH001"),V.createElement("small",null,y.status),st&&V.createElement(V.Fragment,null,V.createElement("button",{disabled:I||b===0||Bt[b-1]?.status==="approved",onClick:()=>te(b,-1)},"↑"),V.createElement("button",{disabled:I||b===Bt.length-1||Bt[b+1]?.status==="approved",onClick:()=>te(b,1)},"↓"))),V.createElement("label",null,"Duration (seconds)",V.createElement("input",{type:"number",min:"1",max:"600",step:"1",disabled:I,value:y.duration_sec??"",onChange:Q=>{const lt=Number(Q.target.value);Number.isInteger(lt)&&lt>=1&&lt<=600&&re(b,{duration_sec:lt})}})),["action","emotion","camera","dialogue","continuity","review_notes"].map(Q=>V.createElement("label",{key:Q,style:{display:"block",marginTop:8}},Q,V.createElement("textarea",{style:{width:"100%",minHeight:48},disabled:I,value:typeof y[Q]=="string"?y[Q]:y[Q]==null?"":JSON.stringify(y[Q]),onChange:lt=>re(b,{[Q]:lt.target.value})}))),V.createElement("p",null,y.previz?"Previz registered":"Previz required"," · ",y.generation?.output_file_id?"Video archived":"Video not archived"))}),st&&V.createElement("button",{disabled:nt||!Re||R.status==="approved",onClick:Wt},"Save storyboard to Drive")),V.createElement("h2",null,"Saved scene media"),V.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:12}},R.scenes.map((y,b)=>V.createElement("article",{key:y.scene_id,style:Ca},V.createElement("h3",null,y.scene_id),V.createElement(Kd,{token:L,id:y.generation?.output_file_id||null,video:!0}),V.createElement("p",null,y.action),V.createElement("p",null,y.duration_sec,"s · ",y.status),V.createElement("p",null,y.previz?"Previz registered":"Previz missing"),st&&V.createElement(V.Fragment,null,V.createElement("label",null,"Shot MP4",V.createElement("input",{type:"file",accept:"video/mp4",disabled:nt,onChange:I=>{const Q=I.target.files?.[0];Q&&ne("shot",b,Q)}})),y.previz&&V.createElement("label",null,"Previz MP4",V.createElement("input",{type:"file",accept:"video/mp4",disabled:nt,onChange:I=>{const Q=I.target.files?.[0];Q&&ne("previz",b,Q)}})))))))))}const G2=["Story","Assets","Previz","Visual","Audio","Editing","Publishing"];function V2({shot:o,onSave:e,identity:i}){const r=de.useRef(null),l=de.useRef({shot:o,onSave:e});return l.current={shot:o,onSave:e},de.useEffect(()=>{const f=structuredClone(l.current.shot);return P2(r.current,f,()=>{f.blocking&&l.current.onSave({...f.blocking})}),iS},[i,o.camera]),V.createElement("div",{className:"panel"},V.createElement("div",{className:"row"},V.createElement("h2",null,"Previz Monitor"),V.createElement("small",null,"9:16 · ",o.camera)),V.createElement("div",{className:"preview"},V.createElement("div",{ref:r,style:{lineHeight:0}})),V.createElement("p",{className:"notice"},"실시간 3D 블로킹 · 위치 및 카메라 설정 자동 저장. 드래그 시점은 임시 탐색용."))}function X2(){const{project:o,ei:e,si:i,hi:r,edit:l,select:f}=eE(),[h,d]=de.useState(!0),[g,p]=de.useState("Previz"),[v,m]=de.useState(!0),[S,M]=de.useState(!0),A=o.episodes[e],C=A.scenes[i],E=C.shots[r],_=U=>l(z=>Object.assign(z.episodes[e].scenes[i].shots[r],U));function P(U){const z=prompt("Name")?.trim();z&&(l(O=>{const L=O.episodes[e],Y=L.scenes[i];U==="episode"&&O.episodes.push({name:z,script:"",scenes:[{name:"SC01",shots:[ao()]}]}),U==="scene"&&L.scenes.push({name:z,shots:[ao()]}),U==="shot"&&Y.shots.push(ao(z)),U==="asset"&&O.assets.push({name:z,type:"Asset"})}),U==="episode"&&f(o.episodes.length,0,0),U==="scene"&&f(e,A.scenes.length,0),U==="shot"&&f(e,i,C.shots.length))}function N(){const U=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"})),z=document.createElement("a");z.href=U,z.download="jkai020-project.json",z.click(),setTimeout(()=>URL.revokeObjectURL(U),1e3)}return h?V.createElement(H2,{onEditor:()=>d(!1)}):V.createElement(V.Fragment,null,V.createElement("header",null,V.createElement("div",null,V.createElement("button",{"aria-label":"Toggle production panel",onClick:()=>m(!v)},"☰"),V.createElement("strong",null,"JKAI020"),V.createElement("small",null,"AI Animation Studio")),V.createElement("div",null,V.createElement("button",{onClick:()=>d(!0)},"Production Dashboard"),V.createElement("span",{className:"status"},"REACT PREVIEW")," ",V.createElement("button",{onClick:()=>M(!S)},"Inspector"))),V.createElement("div",{className:"layout "+(v?"":"no-left ")+(S?"":"no-right")},v&&V.createElement("aside",{className:"left"},V.createElement("h2",null,"Production"),V.createElement("label",null,"Series",V.createElement("input",{value:o.series,onChange:U=>l(z=>{z.series=U.target.value})})),V.createElement("div",{className:"tree"},V.createElement("h3",null,"Episodes"),o.episodes.map((U,z)=>V.createElement("button",{key:z,className:e===z?"active":"",onClick:()=>f(z,0,0)},U.name)),V.createElement("button",{onClick:()=>P("episode")},"＋ Episode"),V.createElement("h3",null,"Scenes"),A.scenes.map((U,z)=>V.createElement("button",{key:z,className:"scene "+(i===z?"active":""),onClick:()=>f(e,z,0)},U.name)),V.createElement("button",{onClick:()=>P("scene")},"＋ Scene"),V.createElement("h3",null,"Shots"),C.shots.map((U,z)=>V.createElement("button",{key:z,className:"shot "+(r===z?"active":""),onClick:()=>f(e,i,z)},U.name)),V.createElement("button",{onClick:()=>P("shot")},"＋ Shot"))),V.createElement("main",null,V.createElement("div",{className:"muted"},o.series," / ",A.name," / ",C.name),V.createElement("h1",null,E.name),V.createElement("nav",null,G2.map(U=>V.createElement("button",{key:U,className:g===U?"active":"",onClick:()=>p(U)},U))),g==="Story"?V.createElement("div",{className:"panel"},V.createElement("h2",null,"Episode Script"),V.createElement("textarea",{style:{minHeight:280},value:A.script,onChange:U=>l(z=>{z.episodes[e].script=U.target.value})})):g==="Assets"?V.createElement("div",{className:"panel"},V.createElement("div",{className:"row"},V.createElement("h2",null,"Asset Library"),V.createElement("button",{onClick:()=>P("asset")},"＋ Asset")),V.createElement("div",{className:"cards"},o.assets.map((U,z)=>V.createElement("div",{className:"card",key:z},V.createElement("small",null,U.type),V.createElement("p",null,U.name))))):g==="Previz"?V.createElement(V.Fragment,null,V.createElement(V2,{shot:E,identity:e+"/"+i+"/"+r,onSave:U=>_({blocking:U})}),V.createElement("div",{className:"panel"},V.createElement("div",{className:"row"},V.createElement("h2",null,"Scene Timeline"),V.createElement("small",null,C.shots.reduce((U,z)=>U+z.duration,0)," sec")),V.createElement("div",{className:"timeline"},C.shots.map((U,z)=>V.createElement("button",{key:z,className:r===z?"active":"",onClick:()=>f(e,i,z)},U.name,V.createElement("small",null,U.duration," sec")))))):V.createElement("div",{className:"panel"},V.createElement("h2",null,g," Studio"),V.createElement("p",{className:"notice"},"연동 예정"))),S&&V.createElement("aside",{className:"right"},V.createElement("h2",null,"Shot Inspector"),V.createElement("label",null,"Shot name",V.createElement("input",{value:E.name,onChange:U=>_({name:U.target.value})})),V.createElement("label",null,"Duration (sec)",V.createElement("input",{type:"number",min:1,max:300,value:E.duration,onChange:U=>_({duration:Math.max(1,Math.min(300,Number(U.target.value)||1))})})),V.createElement("label",null,"Camera",V.createElement("select",{value:E.camera,onChange:U=>_({camera:U.target.value})},["Wide","Medium","Close-up","Over shoulder"].map(U=>V.createElement("option",{key:U},U)))),V.createElement("label",null,"Direction",V.createElement("textarea",{value:E.direction,onChange:U=>_({direction:U.target.value})})),V.createElement("label",null,"Status",V.createElement("select",{value:E.status,onChange:U=>_({status:U.target.value})},["Draft","Review","Approved"].map(U=>V.createElement("option",{key:U},U)))),V.createElement("h3",null,"Storage"),V.createElement("p",{className:"notice"},"현재 브라우저에 저장. 클라우드 및 AI 미연결."),V.createElement("button",{onClick:N},"Export project JSON"))))}jb.createRoot(document.getElementById("root")).render(V.createElement(X2,null));
