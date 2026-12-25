var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e,t){return E(e.type,t,e.props)}function O(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function k(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var A=/\/+/g;function j(e,t){return typeof e==`object`&&e&&e.key!=null?k(``+e.key):t.toString(36)}function M(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function N(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,N(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+j(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(A,`$&/`)+`/`),N(o,r,i,``,function(e){return e})):o!=null&&(O(o)&&(o=D(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(A,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+j(a,u),c+=N(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+j(a,u++),c+=N(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return N(M(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function P(e,t,n){if(e==null)return e;var r=[],i=0;return N(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function F(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var I=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},L={map:P,forEach:function(e,t,n){P(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return P(e,function(){t++}),t},toArray:function(e){return P(e,function(e){return e})||[]},only:function(e){if(!O(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=L,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=O,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:F}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,I)}catch(e){I(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.8`})),u=o(((e,t)=>{t.exports=l()}));function d(e){return e[e.length-1]}function f(e,t){return typeof e==`function`?e(t):e}var p=Object.prototype.hasOwnProperty;function m(e){for(let t in e)if(p.call(e,t))return!0;return!1}var h=()=>Object.create(null),g=(e,t)=>_(e,t,!0);function _(e,t,n,r=0){if(e===t)return e;if(r++>500)return t;let i=Array.isArray(e)&&Array.isArray(t);if(!i&&!(v(e)&&v(t)))return t;let a=Object.keys(e),o=a.length,s=Object.keys(t),c=s.length;if(i?o!==e.length||c!==t.length||o&&d(a)!==`${o-1}`||c&&d(s)!==`${c-1}`:o!==Object.getOwnPropertyNames(e).length||c!==Object.getOwnPropertyNames(t).length||Object.getOwnPropertySymbols(t).length)return t;let l=0,u,f,m;if(i){for(;l<c&&(m=l,f=e[m],u=t[m],u=f===u?f:typeof f==`object`?_(f,u,n,r):u,u===f);l++);if(l===c&&o===c)return e}else{let i=o===c,d=!0;for(;l<c;l++){m=s[l],f=e[m];let o=t[m];u=f===o?f:typeof f==`object`?_(f,o,n,r):o,i&&=u===f&&(a[l]===m||p.call(e,m)),d&&=Object.is(u,o),a[l]=u}if(i)return Object.getOwnPropertySymbols(e).length?t:e;if(d)return t}let g=i?s.fill(0):n?h():{};for(let o=0;o<c;o++)m=i?o:s[o],i?(f=e[m],o>l&&(u=t[m],u=f===u?f:typeof f==`object`?_(f,u,n,r):u),g[m]=o<l?f:u):g[m]=a[o];return g}function v(e){return!e||typeof e!=`object`?!1:(Object.getPrototypeOf(e)?.constructor??Object)===Object}function y(e,t,n,r){if(e===t)return!0;if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=t[i];if(a!==o&&!y(a,o,n,r))return!1}return!0}if(v(e)&&v(t)){if(n){for(let i in t)if((r||t[i]!==void 0)&&!y(e[i],t[i],n,r))return!1;return!0}let i=0;if(r)i=Object.keys(e).length;else for(let t in e)e[t]!==void 0&&i++;for(let a in t)if((r||t[a]!==void 0)&&(i--===0||!y(e[a],t[a],n,r)))return!1;return i===0}return!1}function b(e){return typeof e?.message==`string`?e.message.startsWith(`Failed to fetch dynamically imported module`)||e.message.startsWith(`error loading dynamically imported module`)||e.message.startsWith(`Importing a module script failed`):!1}var x=/[\x00-\x1f\x7f"<>`{}]/g;function S(e){return e.replace(x,e=>`%`+e.charCodeAt(0).toString(16).toUpperCase().padStart(2,`0`))}function C(e){let t;try{t=decodeURI(e)}catch{t=e.replaceAll(/%[0-9A-F]{2}/gi,e=>{try{return decodeURI(e)}catch{return e}})}return S(t)}var w=[`http:`,`https:`,`mailto:`,`tel:`];function T(e){if(e[0]!==`/`&&e.includes(`:`))return/^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(e)?.[1]?.replace(/[\t\n\r]/g,``).toLowerCase()}var E=/^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;function D(e,t){if(!e)return!1;if(E.test(e))return!0;let n=T(e);return n?!t.has(n):!1}var O={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},k=/[&><\u2028\u2029]/g;function A(e){return e.replace(k,e=>O[e])}function j(e){if(!e)return e;let t=e;if(/[%\\\x00-\x1f\x7f]/.test(e)){let n=/%25|%5C/gi,r=0,i;for(t=``;(i=n.exec(e))!==null;)t+=C(e.slice(r,i.index))+i[0],r=n.lastIndex;t+=C(r?e.slice(r):e)}return t}function M(e){return/[\s\u0080-\uFFFF]/.test(e)?e.replace(/\s|[^\u0000-\u007F]/gu,encodeURIComponent):e}function N(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function P(e){return e.replace(/\/{2,}/g,`/`)}function F(e){return e===`/`?e:e.replace(/^\/+/,``)}function I(e){let t=e.length;return t>1&&e[t-1]===`/`?e.replace(/\/+$/,``):e}function L(e){return I(F(e))}function R(e,t){return e?.endsWith(`/`)&&e!==`/`&&e!==`${t}/`?e.slice(0,-1):e}function z(e,t,n=`never`,r){if(t.includes(`//`)&&(t=P(t)),t.startsWith(`/`))return t.length===1||n===`preserve`?t:n===`always`?t.endsWith(`/`)?t:`${t}/`:t.endsWith(`/`)?t.slice(0,-1):t;let i=t===`.`,a;if(r){a=i?e:e+`\0`+t;let n=r.get(a);if(n)return n}let o;if(i)o=e.split(`/`);else{for(e.includes(`//`)&&(e=P(e)),o=e.split(`/`);o.length>1&&d(o)===``;)o.pop();let n=t.split(`/`);for(let e=0,t=n.length;e<t;e++){let r=n[e];r===``?e?e===t-1&&o.push(r):o=[r]:r===`..`?o.length>1?o.pop():o=[``]:r===`.`||o.push(r)}}o.length>1&&(d(o)===``?n===`never`&&o.pop():n===`always`&&o.push(``));let s=o.join(`/`),c=(i?P(s):s)||`/`;return a&&r&&r.set(a,c),c}function B(e){let t=new Map(e.map(e=>[encodeURIComponent(e),e])),n=new RegExp([...t.keys()].join(`|`).replace(/[.*()]/g,`\\$&`),`g`);return e=>e.replace(n,e=>t.get(e)??e)}function ee(e){return e==null||e===``}function te(e,t,n){if(typeof t!=`string`)return``+(t??void 0);let r=e===`_splat`;if(r&&(!t||/^[a-zA-Z0-9\-._~!/]*$/.test(t)))return t;let i=encodeURIComponent(t);return r&&(i=i.replaceAll(`%2F`,`/`)),n?n(i):i}function V(e,t,n,r,i){let a=e.endsWith(`/`)?`/`:``,o=``;for(let e of t){if(typeof e==`string`){o+=e;continue}let[t,s,c,l]=e,u=t===2,d=u&&l!==void 0?l+a:l,f=n[s];if(t!==3||f!=null){if(i&&(i[s]=f,u&&(i[`*`]=f)),u&&ee(f)){if(c===`/`&&!d)continue;f=``}o+=c+te(s,f,r)+(d||``)}}return o+a||`/`}var ne=`Error preloading route! ☝️`,re=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),ie=o(((e,t)=>{t.exports=re()})),H=c(u(),1),ae=ie(),oe=()=>!0,se=()=>!1;function ce({children:e,fallback:t=null}){return(0,ae.jsx)(H.Fragment,{children:U()?e:t})}function U(e=!0){return H.useSyncExternalStore(le,oe,e?se:oe)}function le(){return()=>{}}var ue=H.createContext(null);function de(e){return H.useContext(ue)}var fe=o((e=>{var t=u();function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useState,a=t.useEffect,o=t.useLayoutEffect,s=t.useDebugValue;function c(e,t){var n=t(),r=i({inst:{value:n,getSnapshot:t}}),c=r[0].inst,u=r[1];return o(function(){c.value=n,c.getSnapshot=t,l(c)&&u({inst:c})},[e,n,t]),a(function(){return l(c)&&u({inst:c}),e(function(){l(c)&&u({inst:c})})},[e]),s(n),n}function l(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!r(e,n)}catch{return!0}}function d(e,t){return t()}var f=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?d:c;e.useSyncExternalStore=t.useSyncExternalStore===void 0?f:t.useSyncExternalStore})),pe=o(((e,t)=>{t.exports=fe()})),me=o((e=>{var t=u(),n=pe();function r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var i=typeof Object.is==`function`?Object.is:r,a=n.useSyncExternalStore,o=t.useRef,s=t.useEffect,c=t.useMemo,l=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,r,u){var d=o(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=c(function(){function e(e){if(!a){if(a=!0,o=e,e=r(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return s=t}return s=e}if(t=s,i(o,e))return t;var n=r(e);return u!==void 0&&u(t,n)?(o=e,t):(o=e,s=n)}var a=!1,o,s,c=n===void 0?null:n;return[function(){return e(t())},c===null?void 0:function(){return e(c())}]},[t,n,r,u]);var p=a(e,d[0],d[1]);return s(function(){f.hasValue=!0,f.value=p},[p]),l(p),p}})),he=o(((e,t)=>{t.exports=me()}))();function ge(e,t){return e===t}function _e(e,t=e=>e,n){let r=n?.compare??ge,i=(0,H.useCallback)(t=>{let{unsubscribe:n}=e.subscribe(t);return n},[e]),a=(0,H.useCallback)(()=>e.get(),[e]);return(0,he.useSyncExternalStoreWithSelector)(i,a,a,t,r)}function ve(...e){let t=H.useRef(e),n=t.current;return e.forEach((e,t)=>{y(n[t],e,!1,!0)||(n[t]=e)}),t.current}function W(e,t){e.preloadRoute(t).catch(e=>{console.warn(e),console.warn(ne)})}var ye={compare:(e,t)=>e[0]===t[0]&&e[1]===t[1]};function be(e,t){let n=typeof e==`string`&&T(e);if(n)return t.has(n)?e:null}function xe(e,t,n,r,i){let a=R(e.pathname,r),o=R(t.pathname,r);return(n?.exact?a!==o:!(a.startsWith(o)&&(a.length===o.length||a[o.length]===`/`)))||(n?.includeSearch??!0)&&!y(e.search,t.search,!n?.exact,n?.explicitUndefined)?!1:!n?.includeHash||i&&e.hash===t.hash}function Se(e,t,n){let r=de(),i=H.useRef(null),a=H.useCallback(e=>{if(i.current=e,typeof t==`function`)return t(e);t&&(t.current=e)},[t]),{activeOptions:o,to:s,preload:c,preloadDelay:l,hashScrollIntoView:u,replace:d,startTransition:f,resetScroll:p,viewTransition:m,ignoreBlocker:h,disabled:g,target:_,onClick:v,onBlur:y,onFocus:b,onMouseEnter:x,onMouseLeave:S,onTouchStart:C}=e,w=U(!!o?.includeHash),[E,D,O]=ve(e.search,e.params,o),[k,A]=H.useMemo(()=>[e,{...e}],[r,e.from,e._fromLocation,e.hash,e.to,E,D,e.state,e.mask,e.unsafeRelative]),j=H.useMemo(()=>{let e=be(s,r.protocolAllowlist);if(e!==void 0){let t=[e??void 0];return()=>t}let t,n;return e=>{k._fromLocation||(A._fromLocation=e);let i=r.buildLocation(A),a=Oe(i,r,g);return(!t||t[0]!==a)&&(t=[a,!(g||a&&!T(a))&&void 0],n=[a,!0]),t[1]!==void 0&&xe(e,i,O,r.basepath,w)?n:t}},[O,g,w,k,A,r,s]),[M,N]=_e(r.stores.location,j,ye),P=N===void 0&&M,F=g||M===void 0,I=H.useRef(!1),L=e.reloadDocument||P||F?!1:c??r.options.defaultPreload,R=l??r.options.defaultPreloadDelay??0,z=H.useCallback(e=>{let t=e?.isIntersecting;if(!(t??L===`intent`)){t===!1&&K(i);return}if(!R){W(r,k);return}G.has(i)||G.set(i,setTimeout(()=>{G.delete(i),W(r,k)},R))},[r,k,i,L,R]);H.useEffect(()=>{if(!L)return;L===`render`&&!I.current&&(I.current=!0,W(r,k));let e=!0,t;return L===`viewport`&&i.current&&typeof IntersectionObserver==`function`&&(t=new IntersectionObserver(t=>{e&&z(t.pop())},{rootMargin:`100px`}),t.observe(i.current)),()=>{e=!1,t?.disconnect(),K(i)}},[r,k,L,z,i]);let B=Ee(e,n);if(B.ref=t?a:i,P)return B.href=P,B;let ee=e=>{let t=_??e.currentTarget.getAttribute(`target`);!F&&!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&(!t||t===`_self`)&&e.button===0&&(e.preventDefault(),r.navigate({...k,replace:d,resetScroll:p,hashScrollIntoView:u,startTransition:f,viewTransition:m,ignoreBlocker:h}))},te=()=>{L===`intent`&&W(r,k)},V=()=>{L===`intent`&&K(i)};return B.onClick=q(v,ee),B.onBlur=q(y,V),B.onFocus=q(b,z),B.onMouseEnter=q(x,z),B.onMouseLeave=q(S,V),B.onTouchStart=q(C,te),De(B,e,N,M,F,n)}var Ce={},we={className:`active`},Te=new Set([`to`,`params`,`search`,`hash`,`state`,`mask`,`from`,`unsafeRelative`,`_fromLocation`,`reloadDocument`,`preload`,`preloadDelay`,`preloadIntentProximity`,`hashScrollIntoView`,`replace`,`startTransition`,`resetScroll`,`viewTransition`,`ignoreBlocker`,`activeProps`,`inactiveProps`,`activeOptions`,`_asChild`]);function Ee(e,t){let n={};for(let r in e)Te.has(r)||r===`type`&&t!==void 0||r===`disabled`&&t===`a`||(n[r]=e[r]);return n}function De(e,t,n,r,i,a){let{activeProps:o,inactiveProps:s,className:c,style:l,target:u}=t,d=f(n?o:s,{})??(n?we:Ce);Object.assign(e,d),e.href=r,a!==`a`&&(e.disabled=i),e.target=u;let p=d.style;(l||p)&&(e.style=l&&p?{...l,...p}:l||p);let m=d.className;return(c||m)&&(e.className=c?m?`${c} ${m}`:c:m),i&&(e.role=`link`,e[`aria-disabled`]=!0),n&&(e[`data-status`]=`active`,e[`aria-current`]=`page`),e}var G=new WeakMap,K=e=>{clearTimeout(G.get(e)),G.delete(e)},q=(e,t)=>e?n=>n.defaultPrevented||(e(n),n.defaultPrevented||t(n)):t;function Oe(e,t,n){if(n)return;let r=e.maskedLocation??e,i=r.external?r.publicHref:t.history.createHref(r.publicHref)||`/`;if(!((r.external||i!==r.publicHref)&&D(i,t.protocolAllowlist)))return i}var ke=H.memo(H.forwardRef((e,t)=>{let n=e._asChild||`a`,r=Se(e,t,n),i=typeof e.children==`function`?e.children({isActive:r[`data-status`]===`active`}):e.children;return H.createElement(n,r,i)}),Ae);function Ae(e,t){let n=0;for(let r in t)if(n++,e[r]!==t[r]&&(!Te.has(r)||!y(e[r],t[r],!1,!0)))return!1;for(let t in e)n--;return n===0}var J={name:`Tony Cantave`,url:`https://tonycantave.com`,email:`tcantave61@gmail.com`,linkedin:`https://www.linkedin.com/in/tonyscantave`,lfa:`https://localflyerads.com`,github:`https://github.com/tonycmoney`,instagram:`https://www.instagram.com/localflyeradsct`,x:`https://x.com/tonyscantave`,medium:`https://medium.com/@tonycantave`,substack:`https://tonycantave.substack.com`,aboutme:`https://about.me/TonyCantave`,devto:`https://dev.to/tonycantave`,hashnode:`https://hashnode.com/@tonycantave`,gravatar:`https://gravatar.com/tonysterlincantave`,wellfound:`https://wellfound.com/u/tonyb-sterlin-cantave`},Y=`${J.url}/#person`;function je(){return{"@context":`https://schema.org`,"@type":`Person`,"@id":Y,name:`Tony Cantave`,alternateName:[`Tony Sterlin Cantave`,`Tony S. Cantave`],url:`${J.url}/`,image:`${J.url}/icon-512.png`,sameAs:[J.linkedin,J.lfa,J.instagram,J.github,J.x,J.medium,J.substack,J.aboutme,J.devto,J.hashnode,J.gravatar,J.wellfound]}}function Me(e){let t=new URL(e.path,J.url).href,n={"@context":`https://schema.org`,"@type":e.type??`WebPage`,"@id":`${t}#webpage`,url:t,name:e.name,about:{"@id":Y},...e.type===`ProfilePage`?{mainEntity:{"@id":Y}}:{}};return[je(),n]}function Ne(e){return{meta:[{title:e.title},{name:`description`,content:e.description},{property:`og:title`,content:e.title},{property:`og:description`,content:e.description},{property:`og:type`,content:e.type??`website`},{property:`og:url`,content:new URL(e.path,J.url).href},{name:`twitter:card`,content:`summary`},{name:`twitter:title`,content:e.title},{name:`twitter:description`,content:e.description}],links:[{rel:`canonical`,href:new URL(e.path,J.url).href}],scripts:(e.jsonLd??[]).map(e=>({type:`application/ld+json`,children:JSON.stringify(e)}))}}var Pe=Object.assign({"../content/posts/atomic-file-writes-python.md":`---
title: How I Save Files in Python Without Corrupting Them
date: 2026-12-16
excerpt: A practical guide to atomic file writes in Python with tempfile, fsync and os.replace, so a crash never leaves an empty file behind. Written by Tony Cantave, a Connecticut software developer.
---
Most of my small Python scripts end the same way: they write a file. A JSON config, a CSV report, a cache of the last good API response. For a long time I wrote those files the obvious way, with \`open(path, "w")\` and \`json.dump\`, and it worked fine until the day it did not. A script got stopped in the middle of a write, and the next morning the file it left behind was empty. Every script that read it broke at once.

The fix is a pattern called an atomic write. It takes about fifteen lines, and I now use it in almost every script that saves something another script depends on.

## Why the obvious way is risky

When you call \`open(path, "w")\`, Python truncates the file to zero bytes right away. Your new data only arrives as you write it. If anything interrupts the process between those two moments (a crash, Ctrl+C, a full disk, a laptop going to sleep, a power cut), the file on disk is empty or half written, and the old good version is already gone.

That gap is small, but a script that runs every few minutes on a schedule will hit a small gap eventually. Years of dispatch work taught me that a status board should show either the old status or the new one, never a blank. Files deserve the same rule.

## The pattern: write somewhere else, then swap

1. Write the new content to a temporary file in the same folder as the target.
2. Flush it and ask the operating system to push it to disk.
3. Swap the temporary file into place with \`os.replace\` in a single call.

\`\`\`python
import json
import os
import tempfile
from pathlib import Path


def atomic_write_text(path, text):
    path = Path(path)
    fd, tmp_name = tempfile.mkstemp(dir=path.parent, prefix=f".{path.name}.", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf8") as tmp:
            tmp.write(text)
            tmp.flush()
            os.fsync(tmp.fileno())
        os.replace(tmp_name, path)
    except BaseException:
        Path(tmp_name).unlink(missing_ok=True)
        raise


def save_json(path, data):
    text = json.dumps(data, indent=2, sort_keys=True)
    atomic_write_text(path, text + "\\n")
\`\`\`

On Linux and macOS, a rename within one filesystem is atomic: any program reading the file sees either the complete old version or the complete new one. On Windows, \`os.replace\` still swaps the file in one call, which is far safer than truncating in place.

## Why each line is there

**Same folder.** \`os.replace\` can only swap files on the same filesystem. If you create the temporary file in \`/tmp\` and the target lives on another drive, the call fails with an \`OSError\`. Passing \`dir=path.parent\` avoids that.

**mkstemp instead of a fixed name.** If two copies of the script run at once, they will not overwrite each other's temporary file, and the name is hard to guess.

**flush and fsync.** \`flush\` moves Python's buffer to the operating system. \`fsync\` asks the operating system to actually write it to the disk. Without it, a power cut right after the swap can still leave an empty file on some filesystems.

**The except block.** If anything fails, the temporary file is deleted so the folder does not fill up with leftovers, then the error is raised again so it is not hidden. I catch \`BaseException\` so that Ctrl+C, which raises \`KeyboardInterrupt\`, also cleans up.

**Serialize first.** In \`save_json\` I build the whole string before touching the disk. If \`json.dumps\` fails on a value it cannot handle, like a \`datetime\`, the error happens before any file is created.

## One more step for really important files

On Linux, the rename itself is recorded in the folder, not the file. For data where losing the last update after a power cut would really hurt, sync the folder too, right after \`os.replace\`:

\`\`\`python
def fsync_dir(folder):
    fd = os.open(folder, os.O_RDONLY)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)
\`\`\`

Opening a folder like this does not work on Windows, so I only call it when \`os.name == "posix"\`. For most of my scripts I skip it. The main pattern already removes the empty file problem.

## What this pattern does not do

* **It does not handle two writers.** If two processes update the same file, the last one wins. When that matters, I use a lock or move the data into SQLite.
* **It changes permissions.** \`mkstemp\` creates the file readable only by its owner, and the target takes on those permissions after the swap. If other users need to read it, call \`os.chmod(tmp_name, 0o644)\` before \`os.replace\`.
* **Open readers keep the old copy.** A program that already has the file open keeps reading the old version until it opens the file again. That is usually what you want.

## How I test it

Two small pytest checks cover the important promises: a failed save keeps the old file, and nothing is left behind.

\`\`\`python
import pytest


def test_failed_save_keeps_old_file(tmp_path):
    target = tmp_path / "report.json"
    save_json(target, {"status": "ok"})
    with pytest.raises(TypeError):
        save_json(target, {"when": object()})
    assert json.loads(target.read_text()) == {"status": "ok"}


def test_cleanup_when_replace_fails(tmp_path, monkeypatch):
    target = tmp_path / "report.json"

    def broken_replace(src, dst):
        raise OSError("disk problem")

    monkeypatch.setattr(os, "replace", broken_replace)
    with pytest.raises(OSError):
        atomic_write_text(target, "hello")
    assert not target.exists()
    assert list(tmp_path.glob("*.tmp")) == []
\`\`\`

## The short version

Never write important data straight over the file people depend on. Write a temporary file next to it, flush and fsync it, then swap it in with \`os.replace\`, and clean up if anything goes wrong. Fifteen lines, and the empty file mornings stop.

I use this pattern in the screen management software I am building and in the small Python tools I write for AI evaluation work. It is one of those habits that costs nothing until the day it saves you.
`,"../content/posts/automate-repetitive-file-tasks-with-python.md":`---
title: How I Automate Repetitive File Tasks With a Small Python Script
date: 2026-10-28
excerpt: A simple, safe Python pattern for sorting, renaming and moving files automatically, with a dry run mode, no silent overwrites, logging and a schedule.
---
Every job I have had came with some version of the same chore: a folder fills up with files, and someone has to sort them, rename them, and move them where they belong. In logistics it was route sheets and delivery manifests. In manufacturing it was production exports from the ERP system. Today it is screenshots, rubric notes, and media files from AI evaluation work. The chore never goes away, but it does not have to be done by hand.

Here is the small Python pattern I use whenever a manual file task starts eating more than a few minutes a day.

## Start by writing the task down in plain words

Before I write any code, I describe the job in one or two sentences. For example: "Every PDF in the Downloads folder that starts with invoice should move into a folder named by year and month, and the file name should start with the date." If I cannot describe it that simply, the script will be messy too. Writing it down also shows me the rules I apply without thinking, like which files to ignore.

## The basic script

Python's standard library already has everything this needs. There is nothing to install.

\`\`\`python
from pathlib import Path
from datetime import datetime
import shutil

SOURCE = Path.home() / "Downloads"
DEST_ROOT = Path.home() / "Documents" / "Invoices"
DRY_RUN = True  # change to False once the output looks right

def target_for(file):
    modified = datetime.fromtimestamp(file.stat().st_mtime)
    folder = DEST_ROOT / modified.strftime("%Y_%m")
    new_name = modified.strftime("%Y_%m_%d") + "_" + file.name
    return folder / new_name

for file in sorted(SOURCE.glob("invoice*.pdf")):
    target = target_for(file)
    if target.exists():
        print(f"SKIP  {file.name} (already exists at {target})")
        continue
    print(f"MOVE  {file.name}  to  {target}")
    if not DRY_RUN:
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(file), str(target))
\`\`\`

## Why the dry run matters

The DRY_RUN flag is the most important line in the script. The first time I run anything that moves or renames files, I want it to print what it would do and touch nothing. I read the output, and only when every line looks right do I flip the flag. This habit came straight from production work: you never run a new process on the real line until you have watched it on a test batch.

## Never overwrite silently

Notice the check for an existing file. If two files would end up with the same name, the script skips and tells me instead of replacing one with the other. Losing a file quietly is the worst outcome for an automation, because you do not find out until you need that file weeks later. A skipped file just shows up in the output, and I deal with it.

## Keep a log

Printing to the screen is fine while I am testing. Once a script runs on its own, I want a record. Python's logging module handles that in a few lines:

\`\`\`python
import logging

logging.basicConfig(
    filename=Path.home() / "file_mover.log",
    level=logging.INFO,
    format="%(asctime)s %(message)s",
)
\`\`\`

Then I swap the print calls for logging.info. When something looks off a week later, I can open the log and see exactly which file went where, and when.

## Run it on a schedule

On Linux or a Mac, cron runs the script automatically. On Windows, Task Scheduler does the same job. I usually start with once a day, early in the morning. A crontab line like this runs it at 6 AM every day:

\`\`\`
0 6 * * * /usr/bin/python3 /home/tony/scripts/file_mover.py
\`\`\`

## Small rules I follow

* One script, one job. If I want to sort invoices and also clean up screenshots, those are two scripts. They are easier to test and easier to turn off.
* Use pathlib instead of string paths. It handles slashes across operating systems and makes the code easier to read.
* Match narrowly. A pattern like invoice*.pdf is safer than *.pdf. The wider the pattern, the more likely the script grabs something it should not.
* Test on a copy first. I make a test folder with a handful of sample files and point SOURCE at it before going near the real folder.

## Where this pays off

The time saved on one task is small, maybe five or ten minutes a day. The real value is consistency. Files land in the same place with the same naming every time, which makes everything downstream easier: searching, backing up, and handing work to someone else. That is the same lesson I learned running routes and production schedules. A process that runs the same way every day beats a heroic effort once in a while.

If you have a folder you clean up by hand every week, try writing the rule down in one sentence and turning it into a dry run script. You will probably be surprised how little code it takes.
`,"../content/posts/building-a-screen-ad-network-in-connecticut.md":`---
title: Building a Local Screen Ad Network in Connecticut From Scratch
date: 2026-10-07
excerpt: Tony Cantave on the hardware, software and simple pricing behind Local Flyer Ads, a digital screen ad network launching in New Haven.
---
When I decided to start Local Flyer Ads, I did not want to just resell someone else's advertising platform. I wanted to understand every piece of it, from the hardware on the wall to the software that decides what plays and when.

The hardware is simple on purpose. Each screen is a 10 inch Android tablet placed in a high traffic local business like a barbershop or laundromat. The host business provides Wi Fi, and the screens are insured. Keeping the hardware affordable means more locations and lower prices for advertisers.

The harder part is the software. I am building my own screen management dashboard so I can schedule ads, see which screens are online, and confirm that each advertiser's spot actually played. That data is what lets us send every new client a photo of their ad running live on day one and track results with a unique code.

On the business side, I kept pricing simple: $199 a month, no setup fee, month to month, and only one business per category per neighborhood. Small business owners have been burned by long contracts and vague results, so the offer had to be easy to say yes to and easy to measure.

We are launching first in New Haven, with Bridgeport next. Alongside the screens, I run a daily CT Business Spotlight on our social pages to highlight well known local businesses and give the community a reason to follow along.

My background is in delivery and logistics, and I spent years working with dispatch systems and ERP integrations. Building this network pulls all of that together: routes became locations, dispatch became scheduling, and the result is a tool that helps the local businesses I used to deliver to get noticed.

If you run a business in Connecticut and want to be seen on our screens, you can reach me at tcantave61@gmail.com.
`,"../content/posts/calling-rest-apis-from-python-safely.md":`---
title: How I Call REST APIs From Python Without Getting Burned
date: 2026-10-31
excerpt: Practical habits for calling REST APIs from Python: timeouts, smart retries, status checks, pagination, secrets and logging, with code you can copy.
---
When I started writing Python scripts that talked to other services, my first versions worked fine on my desk and fell apart the first time a server was slow. A script would hang for minutes, or crash halfway through a batch and leave me guessing which records actually went through. Over time I settled on a small set of habits that make API calls boring in the best way. Here is what I do now, with code you can copy into your own projects.

## Always set a timeout

The requests library will wait forever by default. That surprises a lot of people. If the other side accepts the connection and then goes quiet, your script just sits there. I pass a timeout on every call, as a pair of numbers: how long to wait to connect, and how long to wait for data.

\`\`\`python
response = session.get(url, timeout=(5, 30))
\`\`\`

Five seconds to connect and thirty seconds to read is a sane starting point for most APIs. Tune it once you know how the service behaves.

## Retry the right failures, not all of them

Some failures are temporary: a 429 rate limit, a 502 or 503 from a busy gateway, a dropped connection. Others are permanent: a 400 means my request is wrong, a 401 means my token is bad, a 404 means the thing does not exist. Retrying a permanent failure just wastes time and can get you rate limited. I let urllib3 handle retries with a growing delay between attempts.

\`\`\`python
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

def make_session():
    retry = Retry(
        total=4,
        backoff_factor=1,
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET", "PUT", "DELETE"],
        respect_retry_after_header=True,
    )
    session = requests.Session()
    session.mount("https://", HTTPAdapter(max_retries=retry))
    return session
\`\`\`

Notice that POST is not in the allowed list. A POST usually creates something, and retrying it blindly can create it twice. If an API supports an idempotency key, use it before you retry a POST.

## Check the status before trusting the body

A response coming back does not mean the call worked. I call raise_for_status so an error code becomes an exception I can handle, and I catch the cases I actually expect.

\`\`\`python
import logging
log = logging.getLogger("api")

def get_json(session, url, params=None):
    try:
        response = session.get(url, params=params, timeout=(5, 30))
        response.raise_for_status()
        return response.json()
    except requests.exceptions.HTTPError as err:
        log.error("HTTP %s for %s", err.response.status_code, url)
    except requests.exceptions.Timeout:
        log.error("Timed out calling %s", url)
    except ValueError:
        log.error("Response from %s was not valid JSON", url)
    return None
\`\`\`

Returning None on failure keeps the caller simple. The caller checks one thing and decides whether to skip the record or stop the run.

## Paginate on purpose

Most APIs return results in pages. The bug I see most often is a loop that never ends because the stop condition is wrong. I follow the cursor the API gives me and put a hard cap on pages so a surprise can never turn into an endless loop.

\`\`\`python
def fetch_all(session, url, max_pages=50):
    results = []
    params = {}
    for _ in range(max_pages):
        page = get_json(session, url, params=params)
        if page is None:
            break
        results.extend(page.get("items", []))
        cursor = page.get("next_cursor")
        if not cursor:
            break
        params["cursor"] = cursor
    return results
\`\`\`

Field names like items and next_cursor change from API to API, so check the documentation and adjust.

## Keep secrets out of the code

Tokens do not belong in a script, and they definitely do not belong in a Git repository. I read them from environment variables and attach them to the session once.

\`\`\`python
import os
token = os.environ["API_TOKEN"]
session.headers.update({"Authorization": f"Bearer {token}"})
\`\`\`

If the variable is missing, the script fails right away with a clear KeyError instead of sending requests with no credentials.

## Log enough to answer what happened

When a scheduled job runs at night, the log is the only witness. I log the start and end of each run, every failed call with its status code, and a count of records processed. A single line of setup gets you timestamps:

\`\`\`python
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
\`\`\`

The next morning I can read the log and know in a minute whether the run was clean.

## Why I care about this

I spent more than fifteen years in logistics and manufacturing before moving into software. In route operations, a plan that only works when traffic is perfect is not a plan. Scripts are the same. The network will be slow sometimes, a service will go down, a token will expire. Building for that from the start is cheaper than cleaning up after it.

These habits show up everywhere in my work now, from the Python samples I write and debug for AI model training to the software I am building to manage the screens for Local Flyer Ads. None of it is fancy. It is just the difference between a script that works once and a script you can trust.

If you have a pattern that has saved you from a bad night, I would like to hear it. You can reach me at tcantave61@gmail.com.
`,"../content/posts/checking-python-code-samples-for-ai-training.md":`---
title: How I Check a Python Code Sample Before It Goes Into AI Training Data
date: 2026-12-01
excerpt: A practical routine for testing small Python samples before a model learns from them, covering fresh runs, asserts written from the prompt, messy inputs, predictable output and honest explanations, by a Connecticut software developer and AI evaluator.
---
Part of my work as a freelance AI evaluator is writing and debugging small Python and JavaScript samples that are used for model training. A sample in that setting has a different job than code in a normal project. Nobody will run it in production, but a model may learn from it, so every habit in it gets copied. A sample that almost works teaches a model to almost work.

Over time I settled into a short routine that I run on every Python sample before I call it done. None of it is fancy. It is the same discipline I used for years in logistics and manufacturing: check the thing before it leaves the dock, because fixing it later always costs more.

## 1. Run it exactly as written

The first check is to copy the sample into a fresh file and run it with nothing else around it.

\`\`\`bash
python3 sample.py
\`\`\`

A fresh file catches missing imports, variables defined somewhere I forgot about, and functions that depend on leftovers from an earlier experiment. If the sample only works inside my editor session, it does not work.

## 2. Read the prompt again, then read the code

Before testing anything clever, I reread the task the sample is supposed to solve. A surprising number of problems are not crashes at all. The code runs fine and solves a slightly different problem than the one asked. If the prompt says "return the average of the scores, or None when there are no scores," then a function that raises an error on an empty list is wrong, even if it is perfectly good Python.

## 3. Write the asserts the prompt implies

Say the sample looks like this:

\`\`\`python
def average(scores):
    return sum(scores) / len(scores)
\`\`\`

The prompt asked for None on an empty list, so I write checks straight from the prompt wording:

\`\`\`python
assert average([2, 4, 6]) == 4
assert average([5]) == 5
assert average([]) is None
\`\`\`

The third assert fails with a ZeroDivisionError, which shows exactly where the sample falls short. The fix is small:

\`\`\`python
def average(scores):
    if not scores:
        return None
    return sum(scores) / len(scores)
\`\`\`

I keep these asserts in a scratch file. They are not part of the sample unless the task asks for tests, but they are how I prove the sample does what it claims.

## 4. Try the inputs people actually send

After the happy path I try the inputs real users send: an empty string, a list with one item, very large numbers, text with extra spaces or mixed case, and floats that do not divide cleanly. For float results I compare with math.isclose instead of ==, because a correct answer can still print as 0.30000000000000004.

\`\`\`python
import math

assert math.isclose(average([0.1, 0.2]), 0.15)
\`\`\`

## 5. Make the output predictable

If a sample prints results, the output should be the same on every run. I look for things that quietly change: looping over a set and printing in that order, using the current date, or calling random without a seed. A model that learns from unpredictable output learns that unpredictable output is fine.

## 6. Check that the explanation matches the code

Most samples come with a short explanation. I read it line by line against the code. If the explanation says the function handles empty input, I confirm there is a line that does that. If it mentions how fast the code runs, I look at the loops. Mismatches here are easy to miss because the code and the text each look fine on their own.

## 7. Keep it as simple as the task allows

The last pass is about style. I remove clever one liners that a beginner would trip over, rename variables like x and tmp to names that say what they hold, and drop imports that are no longer used. A training sample should look like code you would want a new developer to copy, because in a sense that is exactly what will happen.

## The checklist I keep next to me

1. Runs in a fresh file with no hidden setup.
2. Solves the task as written, not a nearby task.
3. Asserts written straight from the prompt all pass.
4. Empty, single item, large and messy inputs are tested.
5. Floats are compared with math.isclose.
6. Output is the same on every run.
7. The explanation matches what the code actually does.
8. Names are clear and unused code is gone.

## Why this matters beyond training data

I started this routine for AI evaluation work, but it has made my own scripts better too. The same checks apply to anything I build, including the screen management software I am writing for Local Flyer Ads. Code that has been run fresh, tested against its own promises and explained honestly is code I trust to leave the dock.

If you write samples, tutorials or snippets that other people will copy, try running them through this list once. The first pass usually turns up at least one thing worth fixing.
`,"../content/posts/cleaning-messy-lists-javascript-map-filter-reduce.md":`---
title: Cleaning a Messy List in JavaScript with map, filter and reduce
date: 2026-12-02
excerpt: A practical walkthrough of cleaning real world form data in JavaScript with map, filter, reduce and a Set, plus the checks I run before trusting the result, by a Connecticut software developer and AI evaluator.
---
Some of the JavaScript I write for AI evaluation work is small data cleaning code: take a list that came from a form or a spreadsheet, fix it up, and return something a person can trust. It is also the kind of code I write for my own projects, like the screen management software I am building. The tools are almost always the same: map, filter, reduce and a Set. Here is how I use them on a realistic messy list.

## The starting data

\`\`\`javascript
const signups = [
  { name: "  Maria Lopez ", email: "Maria@Example.com ", town: "new haven" },
  { name: "James Carter", email: "jcarter@example.com", town: "Bridgeport" },
  { name: "", email: "", town: "" },
  { name: "maria lopez", email: "maria@example.com", town: "New Haven" },
  { name: "Ana Silva", email: "ana.silva@example", town: "Hamden " },
];
\`\`\`

Five rows, and almost every one has a problem: extra spaces, mixed case, an empty row, a duplicate that only looks different because of formatting, and an email address with no domain ending.

## Step 1: normalize every row with map

map takes each item and returns a new item. It never changes the original array, which matters when you want to compare before and after.

\`\`\`javascript
const titleCase = (text) =>
  text
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

const normalized = signups.map((row) => ({
  name: titleCase(row.name.trim()),
  email: row.email.trim().toLowerCase(),
  town: titleCase(row.town.trim()),
}));
\`\`\`

The filter(Boolean) inside titleCase quietly removes the empty strings you get when someone types two spaces between words.

I always normalize first and validate second. If you validate first, an address like " Maria@Example.com " can fail a check for reasons that have nothing to do with whether it is real.

## Step 2: drop rows that cannot be used, with filter

\`\`\`javascript
const looksLikeEmail = (email) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);

const usable = normalized.filter(
  (row) => row.name && looksLikeEmail(row.email)
);
\`\`\`

This regular expression is a shape check, not proof that an inbox exists. It catches the empty row and the address with no ending after the domain, which is all I need at this stage.

Just as important, I keep the rows I threw away:

\`\`\`javascript
const rejected = normalized.filter((row) => !usable.includes(row));
console.log(\`Rejected \${rejected.length} rows\`, rejected);
\`\`\`

Silently dropping rows is the bug I see most often in small samples. A script that throws data away without a word looks fine until someone asks where their signup went.

## Step 3: remove duplicates with a Set

\`\`\`javascript
const seen = new Set();
const unique = usable.filter((row) => {
  if (seen.has(row.email)) return false;
  seen.add(row.email);
  return true;
});
\`\`\`

The key here is the cleaned email address. This is the payoff from normalizing first: "Maria@Example.com " and "maria@example.com" are the same person once both are trimmed and lowercased. This version keeps the first row it sees, so if your data has a "most recent wins" rule, sort by date before this step.

## Step 4: summarize with reduce

\`\`\`javascript
const countsByTown = unique.reduce((counts, row) => {
  counts[row.town] = (counts[row.town] || 0) + 1;
  return counts;
}, {});

console.log(countsByTown);
// { "New Haven": 1, Bridgeport: 1 }
\`\`\`

Always pass the starting value, the {} at the end. Without it, reduce uses the first row as the accumulator, and on an empty array it throws a TypeError. That second case will not show up in your test data, but it will show up the first day the form gets no signups.

## Step 5: check the result with plain asserts

Node ships with an assert module, so there is nothing to install.

\`\`\`javascript
const assert = require("node:assert");

assert.strictEqual(unique.length, 2);
assert.strictEqual(rejected.length, 2);
assert.deepStrictEqual(countsByTown, { "New Haven": 1, Bridgeport: 1 });
\`\`\`

Two usable people, two rejected rows, and the counts by town match what I expect from reading the data by hand. If any of those numbers surprise me, I stop and find out why before going further.

## Mistakes I watch for

1. Changing the original object inside map, such as writing row.name = something. Then any before and after comparison lies to you.
2. Using map when nothing is returned. If you only want a side effect like logging, forEach says that more honestly.
3. Chaining so many calls into one expression that nobody can debug it. Named steps like normalized, usable and unique make each stage easy to print.
4. Forgetting the starting value in reduce.
5. Comparing or deduplicating before normalizing.

## Why I work this way

Before software I spent years in manufacturing and logistics operations. The rule on a production line was to fix a problem at the station where it starts, not at final inspection, because by then it has been copied into everything downstream. Data cleaning works the same way. Normalize at the start, keep what you reject, count what you keep, and check the numbers before anything leaves your hands.

If you have a small cleaning script that has been "working fine," try adding a rejected list and three asserts. It is a cheap way to find out whether it really is.
`,"../content/posts/comptia-a-plus-troubleshooting-method-for-software-bugs.md":`---
title: Using the CompTIA A+ Troubleshooting Method on Software Bugs
date: 2026-11-08
excerpt: The six step troubleshooting method from CompTIA A+ was written for hardware, but it works just as well for debugging Python scripts. Here is how I apply each step, with examples.
---
When I studied for CompTIA A+, I memorized the six step troubleshooting method because it was on the exam. I expected to forget it the week after. Instead it became the way I debug code. The method was written for hardware and operating systems, but every step maps cleanly onto a broken Python script, a failing API call or a web page that suddenly renders blank.

Here are the six steps as CompTIA lists them, and how I use each one when software misbehaves.

## 1. Identify the problem

The A+ material tells you to gather information, question the user, identify symptoms and determine what changed. For code, that means collecting facts before touching anything.

I write down three things: the exact error message, the exact input that triggered it, and what changed since the last time it worked. That last question solves more bugs than any tool. A new data file, an updated library, a changed environment variable. Something moved.

To get the exact error instead of a summary, I let the traceback print in full, or log it:

\`\`\`python
import logging
import traceback

logging.basicConfig(filename="run.log", level=logging.INFO)

try:
    process_orders("orders.csv")
except Exception:
    logging.error(traceback.format_exc())
    raise
\`\`\`

The traceback names the file, the line and the type of failure. Reading it slowly, from the bottom up, is the first real step of debugging.

## 2. Establish a theory of probable cause

CompTIA adds a phrase here that I love: question the obvious. Before you suspect a deep logic error, check the boring things. Is the file where the script expects it? Is it the file you think it is? Is the virtual environment active? Is the API key loaded?

I write my theory as one sentence. "The script fails because the new export uses a different date format." Writing it down keeps me from changing five things at once and losing track of which one mattered.

## 3. Test the theory to determine the cause

Now prove or disprove the theory with the smallest possible test. I open a Python shell and feed the suspect value directly to the code that failed:

\`\`\`python
from datetime import datetime

value = "11/08/2026"
datetime.strptime(value, "%Y/%m/%d")
\`\`\`

If that raises the same error I saw in the log, the theory is confirmed. If it parses fine, the theory is wrong, and the A+ method says exactly what to do: go back and establish a new theory. No guessing, no random edits. A disproven theory is progress, because it removes one possibility.

## 4. Establish a plan of action and implement the solution

The A+ wording also mentions considering the impact of the fix. In code, that means asking what else touches this function. If I change how dates are parsed, which other scripts call that parser?

My plan is usually a short list: change the parser to accept both formats, add a test for each format, run the full script on yesterday's file and today's file. Then I make the change on a separate branch so the working version stays untouched until the fix proves itself.

\`\`\`python
FORMATS = ["%Y/%m/%d", "%m/%d/%Y"]

def parse_date(value):
    for fmt in FORMATS:
        try:
            return datetime.strptime(value.strip(), fmt)
        except ValueError:
            continue
    raise ValueError(f"Unrecognized date: {value!r}")
\`\`\`

Notice the function still fails loudly on a format it does not know. Silently skipping bad rows would hide the next problem instead of solving this one.

## 5. Verify full system functionality and implement preventive measures

This is the step people skip. The error is gone, so they stop. But a fix that breaks something else is not a fix. I run the whole job end to end, check that row counts match what I expect, and compare the output against a known good run.

Then comes prevention. The A+ material means things like updating drivers or adding surge protection. For code, prevention is a test that would have caught this bug:

\`\`\`python
def test_parse_date_accepts_both_formats():
    assert parse_date("2026/11/08") == parse_date("11/08/2026")
\`\`\`

That test now runs every time I change the parser, so this particular bug cannot quietly return.

## 6. Document findings, actions and outcomes

In a help desk ticket you record the symptom, the cause and the fix. In a code project, the commit message and a short note in the project README do the same job. I write the commit as "Accept month first dates in order exports" and add one line to my notes: what broke, why and how I confirmed the fix.

It feels like overhead the first time. The second time the same kind of problem shows up, that note saves an hour.

## Why a hardware method works on code

Years in manufacturing and logistics taught me that troubleshooting is a discipline, not a talent. A production line that stops does not get fixed by the person who guesses fastest. It gets fixed by the person who gathers facts, tests one cause at a time and writes down what they found. The A+ method packages that discipline into six steps anyone can follow.

If you are studying for A+ right now, do not treat the troubleshooting method as a list to memorize for one exam question. Practice it on every bug you hit, in any language. It will outlast most of the other material on the test.`,"../content/posts/comptia-cloud-plus-backup-and-recovery-notes.md":`---
title: My CompTIA Cloud+ Notes on Backups, Snapshots and Recovery Objectives
date: 2026-11-09
excerpt: Backups, snapshots, RPO and RTO show up all over the CompTIA Cloud+ material. Here are the notes I kept, plus the small Python check I use to confirm a backup actually exists.
---
When I studied for CompTIA Cloud+, the backup and recovery material looked easy at first. Everyone knows you should back things up. The exam does not ask whether you should. It asks how much data you can afford to lose, how long you can afford to be down, and which type of copy gets you there. These are the notes I kept, rewritten so they make sense outside of a study guide.

## Start with two numbers: RPO and RTO

Recovery point objective (RPO) is how much data, measured in time, you can afford to lose. If your RPO is four hours, a backup that runs once a day is not good enough, because a failure at the wrong moment could cost you almost a full day of work.

Recovery time objective (RTO) is how long a system can be down before the outage becomes unacceptable. An RTO of one hour rules out any plan that depends on someone downloading a large archive over a slow connection and rebuilding a server by hand.

I learned to write these two numbers down before choosing any technology. The numbers decide the design, not the other way around. A small personal project might accept an RPO of a day and an RTO of a weekend. A system that takes orders for a business might need an RPO measured in minutes.

## Full, incremental and differential

Cloud+ expects you to know the three classic backup types and the tradeoff each one makes.

A full backup copies everything. It is the simplest to restore, because one set holds all the data, but it takes the most time and storage.

An incremental backup copies only what changed since the last backup of any kind. Each run is small and fast. The cost shows up at restore time: you need the last full backup plus every incremental after it, in order. Lose one link in that chain and the restore stops there.

A differential backup copies everything that changed since the last full backup. Each differential grows as the week goes on, but a restore needs only two pieces: the full and the most recent differential.

My memory trick: incremental is cheap to make and expensive to restore, full is expensive to make and cheap to restore, and differential sits in the middle.

## Snapshots are not backups

This was the point I got wrong on my first practice test. A snapshot captures the state of a virtual machine or a storage volume at a moment in time. It is fast and very useful before a risky change, like an update or a configuration edit. If the change goes badly, you roll back in minutes.

But a snapshot usually lives on the same storage system as the original. If that storage fails, or the account is compromised, the snapshot can disappear along with the data it was protecting. Snapshots can also slow storage down when they pile up, so they should be short lived. A real backup is a separate copy, stored somewhere that does not share the same point of failure.

## The three two one rule

The guideline that ties it together: keep three copies of your data, on two different types of storage, with one copy offsite. In cloud terms, offsite often means a different region or a different provider. Many guides now add one more idea: keep at least one copy that cannot be changed or deleted for a set period, so a mistake or an attacker cannot wipe out every version at once.

## A backup you never restore is a guess

The Cloud+ material stresses testing restores, and this is the lesson that carried over most into my own work. A backup job that reports success only tells you the job ran. It does not tell you the files are complete, readable or recent.

On my own projects I run a small Python check that answers the simplest questions: does a backup exist, is it recent, and is it a reasonable size?

\`\`\`python
from datetime import datetime, timedelta
from pathlib import Path

BACKUP_DIR = Path("backups")
MAX_AGE = timedelta(hours=26)
MIN_SIZE_BYTES = 1_000_000

def newest_backup(folder):
    files = list(folder.glob("*.tar.gz"))
    return max(files, key=lambda p: p.stat().st_mtime) if files else None

def check_backup():
    latest = newest_backup(BACKUP_DIR)
    if latest is None:
        return "FAIL: no backup files found"
    info = latest.stat()
    modified = datetime.fromtimestamp(info.st_mtime)
    if modified + MAX_AGE < datetime.now():
        return f"FAIL: newest backup {latest.name} is older than {MAX_AGE}"
    if info.st_size < MIN_SIZE_BYTES:
        return f"FAIL: {latest.name} is only {info.st_size} bytes"
    return f"OK: {latest.name}, {info.st_size} bytes, {modified:%Y/%m/%d %H:%M}"

if __name__ == "__main__":
    print(check_backup())
\`\`\`

The 26 hour limit gives a daily job a little slack so a slow night does not trigger a false alarm. The size floor catches the classic failure where a job runs, finds nothing to copy, and writes an empty archive that still counts as a success.

This does not replace a real restore test. On a regular schedule I restore the newest archive into a scratch folder and open a few files to confirm they are what I expect. But the daily check catches the most common problem, a job that quietly stopped running, within a day instead of whenever someone finally needs the data.

## Why these notes stuck

Years of running delivery routes and production schedules taught me that a backup plan only matters if it has been tried before the bad day. A spare truck nobody has started in months is not really a spare. Backups work the same way.

If you are studying for Cloud+, learn RPO and RTO first. Most backup and disaster recovery questions get easier once you ask which of those two numbers the scenario is really about, and then pick the type of copy that meets it.
`,"../content/posts/comptia-cysa-plus-log-analysis-notes.md":`---
title: My CompTIA CySA+ Notes on Reading Logs Without Drowning in Them
date: 2026-11-02
excerpt: Study notes from CompTIA CySA+ on how I approach log analysis, what to look for first, and a small Python script that turns a noisy log into a short list worth reading.
---
When I studied for CompTIA CySA+, the part that changed how I work was not a tool or an acronym. It was learning how to read logs without trying to read everything. A single server can write thousands of lines an hour. If you open that file and start scrolling, you will either give up or miss the one line that mattered. These are the notes I kept, cleaned up so they are useful to anyone studying for the exam or just trying to understand what their own systems are telling them.

## Start with a question, not a file

The biggest lesson: never open a log just to "see what is in there." Start with a question you can answer. Did anyone fail to log in more than a few times today? Was a new user account created? Did a service stop and restart when nobody was working? A question tells you which log to open and which lines to keep. Everything else is background noise for that moment.

On a Linux server, login activity usually lives in an authentication log, such as /var/log/auth.log on Ubuntu systems. On Windows, the Security event log is where logon events are recorded. Knowing where to look is half the job.

## A few events worth memorizing

For the exam and for real life, a handful of Windows Security event IDs come up again and again:

* **4624**: a successful logon
* **4625**: a failed logon
* **4720**: a user account was created
* **4732**: a member was added to a security enabled local group

A burst of 4625 events followed by a 4624 from the same source is a classic pattern to investigate. It can mean someone guessed a password. It can also mean a user simply forgot theirs and finally got it right. The log tells you what happened. Context tells you whether it matters.

## Baseline first, then look for what is different

CySA+ spends a lot of time on the idea of a baseline, and I think it is the most practical concept in the whole exam. You cannot spot unusual activity until you know what normal looks like. How many failed logins does this server see on a typical day? Which accounts log in after midnight as part of their normal work? Which services restart every night because of a scheduled job?

Once you know normal, the interesting lines jump out on their own. A failed login count that is usually five and is suddenly five hundred does not need a fancy tool to notice.

## Reduce before you read

My rule is to shrink the data before I try to understand it. Filter to the event you care about, group by the thing that matters (an account, a source address, an hour of the day), and count. A list of ten addresses with counts is something a person can actually read. Ten thousand raw lines is not.

Here is a small Python script I use to practice this on a Linux authentication log. It counts failed password attempts by source address and prints the top ten:

\`\`\`python
from collections import Counter

counts = Counter()
with open("auth.log") as f:
    for line in f:
        if "Failed password" in line:
            parts = line.split()
            if "from" in parts:
                ip = parts[parts.index("from") + 1]
                counts[ip] += 1

for ip, n in counts.most_common(10):
    print(ip, n)
\`\`\`

Nothing about this is advanced. That is the point. It turns a wall of text into a short answer to one question, and it takes a minute to write. I run it against practice logs from my home lab, where I can create failed logins on purpose and confirm the script catches them.

## Time is your best friend

When something looks off, line it up by time. What happened right before the first failed login? What happened right after the success? Correlating events across sources, such as a firewall log, an authentication log and an application log, is how a single odd line turns into a clear story. Make sure your systems agree on the time, too. If one machine is a few minutes off, your timeline will lie to you.

## Write down what you found

The last habit I picked up from studying is writing short notes as I go: what question I asked, what I filtered on, what I found and what I decided. It feels slow at first. It saves a lot of time later, and it is exactly how real incident reports get written.

## The short version

Start with a question. Know a few key events. Learn what normal looks like. Filter, group and count before you read. Line things up by time. Write it down.

If you are studying for CySA+, practice these steps on logs you generate yourself. Reading about log analysis helps, but nothing beats watching your own test show up in a file and knowing exactly why it is there.
`,"../content/posts/comptia-network-plus-subnetting-notes.md":`---
title: My CompTIA Network+ Notes on Subnetting Without the Headache
date: 2026-10-27
excerpt: The subnetting method I used while studying for CompTIA Network+, with the block size shortcut, worked examples, a small Python checker and the practice habits that made it stick.
---
Of everything I studied for CompTIA Network+, subnetting was the topic that slowed me down the most. The concepts are not hard on paper, but the exam expects you to do the math quickly and without mistakes. What finally worked for me was dropping the long binary conversions for most questions and using one simple pattern: the block size. These are the notes I wish I had on day one.

## The only table you need to memorize

Every subnet mask in the last octet comes from adding bits from left to right. If you memorize this row, you can answer most questions in your head.

| Prefix | Mask (last octet) | Block size | Usable hosts |
|---|---|---|---|
| /25 | 128 | 128 | 126 |
| /26 | 192 | 64 | 62 |
| /27 | 224 | 32 | 30 |
| /28 | 240 | 16 | 14 |
| /29 | 248 | 8 | 6 |
| /30 | 252 | 4 | 2 |

The block size is 256 minus the mask value in the interesting octet. Usable hosts are 2 raised to the number of host bits, minus 2, because the first address is the network address and the last is the broadcast address.

## The block size method

When a question gives you an address and a prefix, I follow the same four steps every time.

1. Find the interesting octet. That is the octet where the mask is not 255 or 0.
2. Work out the block size: 256 minus the mask value in that octet.
3. List the multiples of the block size until you pass the address. The multiple just below or equal to the address is the network address.
4. The next multiple minus one is the broadcast address. Everything in between is usable.

### Example one: 192.168.10.77/26

A /26 mask is 255.255.255.192, so the interesting octet is the fourth one and the block size is 64. The subnets start at 0, 64, 128 and 192. The address 77 sits between 64 and 128.

So the network address is 192.168.10.64, the broadcast address is 192.168.10.127, and the usable range is 192.168.10.65 through 192.168.10.126. That is 62 hosts, which matches the table.

### Example two: 172.16.45.200/20

This one trips people up because the interesting octet is the third one. A /20 mask is 255.255.240.0, so the block size in the third octet is 16. The blocks run 0, 16, 32, 48 and so on, and 45 falls inside the block that starts at 32.

The network address is 172.16.32.0 and the broadcast address is 172.16.47.255. The usable range is 172.16.32.1 through 172.16.47.254. There are 12 host bits, so that is 4,094 usable hosts.

The method is the same. The only change is which octet you are working in.

## Working backward from a host count

Exam questions and real network planning often go the other way: you know how many devices you need and you have to pick the prefix. I find the smallest power of 2 that is at least the host count plus 2.

* 50 hosts: 64 is the first power of 2 that fits 52, so use a /26 with 62 usable addresses.
* 10 hosts: 16 fits 12, so use a /28 with 14 usable addresses.
* A link between two routers: a /30 gives exactly 2 usable addresses.

Always leave some room to grow. A small office that has 28 devices today will not have 28 devices next year, and a /27 with 30 usable addresses leaves almost no space.

## Checking my answers with Python

While studying, I wrote practice problems on paper and then checked them with Python's built in ipaddress module. It removed any doubt about whether my answer was right, and it took only a few lines.

\`\`\`python
import ipaddress

def describe(cidr):
    net = ipaddress.ip_interface(cidr).network
    hosts = list(net.hosts())
    print("Network:  ", net.network_address)
    print("Broadcast:", net.broadcast_address)
    print("Usable:   ", hosts[0], "to", hosts[-1])
    print("Count:    ", len(hosts))

describe("192.168.10.77/26")
describe("172.16.45.200/20")
\`\`\`

Do the problem by hand first, then run the script. If the two answers do not match, go back and find the step where you slipped. That feedback loop taught me more than rereading the chapter.

## Habits that made it stick

**Write the table from memory every session.** Before each study block I wrote the prefix table on a blank sheet. After a few days it takes under a minute, and it gives you a reference you trust for the rest of the session.

**Practice in short daily sets.** A short set of problems every day works better than one long weekend session. Speed comes from repetition, not from cramming.

**Mix the question types.** Find the network address, find the broadcast, count the hosts, choose a prefix for a host count. Real questions blend these, so practice should too.

**Say the steps out loud.** It sounds silly, but talking through "interesting octet, block size, multiples, broadcast" kept me from skipping a step when I was rushing.

## Why it still matters to me

Subnetting is not just an exam topic. I still use it when I set up home lab networking, when I read a router configuration, and when I think about how the 10 inch Android screens for Local Flyer Ads should sit on a shop's network without getting in the way of the owner's own devices. Understanding how addresses are divided makes troubleshooting much faster.

If you are studying for Network+ right now, learn the table, use the block size method, and check your work until the pattern feels automatic. It will.

If you run a small business in Connecticut and want to talk about getting your business in front of local customers on a screen inside a busy neighborhood shop, reach out at tcantave61@gmail.com.
`,"../content/posts/comptia-security-plus-aaa-notes.md":`---
title: My CompTIA Security+ Notes on Authentication, Authorization and Accounting
date: 2026-10-30
excerpt: Plain language study notes on AAA, authentication factors, access control models and logging, with the simple examples I used to keep the Security+ terms straight.
---
When I studied for CompTIA Security+, the section that tripped me up at first was not encryption or attacks. It was the vocabulary around identity. Authentication, authorization and accounting sound similar, and the exam loves to test whether you can tell them apart. Once I tied each term to something I had already done at work, it clicked. These are the notes I wish I had on day one.

## AAA in one sentence each

* Authentication answers "who are you?" It is the step where you prove your identity, usually by signing in.
* Authorization answers "what are you allowed to do?" It happens after you are identified and decides which files, systems or actions you can reach.
* Accounting answers "what did you do?" It is the record of activity: logins, changes, failed attempts and the time each one happened.

A simple way to remember it is a warehouse. Showing your badge at the door is authentication. The badge only opening the shipping dock and not the office is authorization. The door system recording that you entered at 6:02 AM is accounting. I spent years in logistics and production, and every site I worked at ran on some version of this, long before I knew the term.

## The authentication factors

Security+ groups proof of identity into factor types. Knowing which bucket something belongs in is worth easy points.

* Something you know: a password, a PIN, the answer to a security question.
* Something you have: a phone with an authenticator app, a hardware key, a smart card.
* Something you are: a fingerprint, a face scan, other biometrics.
* Somewhere you are: location based checks, such as only allowing sign in from a certain country or network.
* Something you do: behavior patterns, such as typing rhythm.

The key exam detail is that multifactor authentication means factors from different categories. A password plus a PIN is still only "something you know" twice. A password plus a code from an app on your phone combines two categories, so it counts as multifactor.

## Authorization models

Once a person is identified, the system needs a rule for what they can reach. These are the models I made flashcards for.

* Discretionary access control: the owner of a resource decides who gets access. Sharing a folder from your own drive is a good example.
* Mandatory access control: access is set by labels and clearance levels that users cannot change. Think classified documents.
* Role based access control: permissions attach to a job role, and people get the role. A new dispatcher gets the dispatcher role and everything that comes with it.
* Rule based access control: access depends on conditions, such as time of day or the network you are on.
* Attribute based access control: decisions use several attributes together, such as department, device type and location.

Role based control is the one I see most in real business software. When I worked with ERP systems in manufacturing, setting someone up correctly meant picking the right role, not hand picking a hundred permissions.

## Least privilege and separation of duties

Two principles show up again and again.

Least privilege means giving each account only the access it needs to do its job, and nothing more. If a laptop or account is compromised, the damage stays small.

Separation of duties means no single person controls an entire sensitive process. The person who approves a payment should not be the same person who sends it. Manufacturing has the same idea with quality checks: the person who builds the part is not the one who signs off on it.

## Accounting is more than logs

Students often treat accounting as an afterthought. On the exam and in real life it matters. Good accounting means logs are collected, time stamped accurately, stored somewhere an attacker cannot easily edit, and actually reviewed. A log nobody reads does not help anyone. A good habit to practice in a home lab is sending firewall and sign in logs to one place and reviewing failed logins on a regular schedule.

## Single sign on and federation

Single sign on lets you authenticate once and reach several applications. Federation extends that trust across organizations, so you can use one identity provider to sign in to a partner's service. The protocols to recognize by name are SAML, OAuth and OpenID Connect. A quick way to sort them: SAML is common for enterprise web sign in, OAuth is about granting an app permission to act on your behalf, and OpenID Connect adds identity on top of OAuth.

## How I studied this section

I wrote each term on one side of a card and a real example from my own work on the other. Then I quizzed myself by reading the example and naming the term. Turning abstract words into situations I had lived through made the difference. If you are working toward Security+, try building your own examples instead of memorizing someone else's. The definitions stick when they are attached to something you already understand.
`,"../content/posts/comptia-security-plus-least-privilege-notes.md":`---
title: "CompTIA Security+ Notes: Practicing Least Privilege on a Real Linux Box"
date: 2026-12-11
excerpt: Study notes on least privilege, need to know, separation of duties and access reviews for CompTIA Security+, practiced with a few simple Linux commands and a short Python check, by a Connecticut software developer.
---
When I studied for CompTIA Security+, least privilege was one of those ideas that sounded obvious on the page. Give people only the access they need. Fine. It only really stuck once I practiced it on a small Linux server in my home lab and saw how easy it is to drift away from it.

These are my notes, written the way I wish I had them before the exam: the terms first, then what they look like on an actual machine.

## The terms that travel together

* **Least privilege:** every account, person or service gets the minimum rights needed for its job, and nothing extra "just in case."
* **Need to know:** even with the right clearance or role, you only see the data your current task requires.
* **Separation of duties:** no single person can complete a sensitive action alone. The person who requests a change is not the person who approves it.
* **Permission creep:** rights pile up as people change roles and nobody removes the old ones.
* **Access review:** a scheduled check where someone confirms each account still needs what it has.

On the exam, scenario questions often describe permission creep without naming it. A user moved from accounting to sales and can still open payroll files. The fix is an access review and removing rights, not adding monitoring.

## Account types

Security+ expects you to know the difference between user accounts, administrator accounts, service accounts and shared or generic accounts. My rule of thumb:

* Daily work happens in a regular user account.
* Administrator rights are used only for the task that needs them.
* Service accounts run one program and cannot log in interactively.
* Shared accounts are avoided, because when three people use one login, nobody is accountable for what it did.

## What it looks like on Linux

First, find out what an account can actually do. These commands are read only:

\`\`\`bash
id tony
getent group sudo
getent group appadmins
\`\`\`

id shows the groups an account belongs to. getent group lists the members of a group. If a test account I created months ago still shows up in the sudo group, that is permission creep in one line of output.

## Give admin rights for one task, not for everything

Instead of adding a person to the sudo group so they can restart a single service, I give them exactly that one command. Edit sudoers safely with:

\`\`\`bash
sudo visudo
\`\`\`

Then add a line like this:

\`\`\`text
tony ALL=(root) /usr/bin/systemctl restart nginx
\`\`\`

That account can restart the web server as root and nothing else. It cannot open a root shell, read other users' files or install software. This is least privilege in a single line, and it is a good way to remember the concept for the exam.

## File permissions that match the job

A config file holding an API key does not need to be readable by everyone:

\`\`\`bash
sudo chown root:appadmins /etc/myapp/config.ini
sudo chmod 640 /etc/myapp/config.ini
stat /etc/myapp/config.ini
\`\`\`

640 means the owner can read and write, the group can read, and everyone else gets nothing. The application's service account goes in the appadmins group, and regular users stay out. That is need to know applied to a file.

## A small Python check for world writable files

Files that any user can modify are a classic finding in a security review. I wrote a short script to look for them in a folder I care about:

\`\`\`python
import os
import stat
from pathlib import Path

def world_writable(root):
    for path in Path(root).rglob("*"):
        try:
            mode = path.lstat().st_mode
        except OSError:
            continue
        if stat.S_ISLNK(mode):
            continue
        if mode & stat.S_IWOTH:
            yield path

for p in world_writable("/srv/myapp"):
    print("World writable:", p)
\`\`\`

It skips symbolic links, ignores files it cannot read, and only reports. I review the list and fix permissions by hand, because a script that changes permissions on its own can break things quietly.

## Make access reviews a habit

The part people skip is the review. In my lab I keep a short monthly routine:

1. List members of every admin group with getent.
2. Remove accounts that no longer need access.
3. Check that service accounts still have no login shell.
4. Run the world writable check and fix anything it finds.

That routine comes straight from my years in delivery and logistics operations and production management. You count what is on the shelf on a schedule, not only when something goes missing. Access works the same way.

## Exam tips

* If a question asks how to reduce risk from too many rights, the answer usually involves least privilege or an access review.
* If one person can both create and approve a payment, think separation of duties.
* If a former employee's account still works, think offboarding and account disabling.
* MFA protects the login. It does not fix an account that has too much access.

Practicing on a real machine made these ideas stick far better than flashcards alone. If you are studying for Security+, set up a small Linux VM and try every command above. Seeing your own test account sitting in the sudo group teaches the lesson faster than any definition.
`,"../content/posts/december-checklist-ct-small-business.md":`---
title: A Last Two Weeks of December Checklist for Connecticut Small Businesses
date: 2026-12-15
excerpt: Six practical steps for holiday hours, gift cards, slow days, backups and a January goal, written for Connecticut shop owners by Tony Cantave, a Connecticut software developer and founder of Local Flyer Ads.
---
The second half of December is a strange time for a small business. Some days the door never stops opening. Other days, after a snowstorm or right after Christmas, the shop is empty and the owner wonders where everyone went. I spend a lot of time inside barbershops, laundromats and corner stores around New Haven while building Local Flyer Ads, and the owners who come out of the holidays in good shape usually do a handful of small, boring things before the rush instead of during it. Here is the checklist I would hand any Connecticut shop owner this week.

## 1. Put your real holiday hours everywhere, today

The most common complaint I hear from customers this time of year is simple: "I drove over and they were closed." Every place someone might check your hours needs to give the same answer.

* Google Business Profile: use the special hours option for December 24, December 25, December 31 and January 1. Special hours show on Search and Maps without changing your regular schedule, so you do not have to remember to switch anything back.
* Facebook and Instagram: update the hours on your page, then make one post with the full holiday schedule and pin it to the top.
* Your front door and register: a printed sign with large text. People still read the door.
* Your phone greeting, if you have one.

Write the schedule once in a note on your phone, then paste that same text everywhere so the versions never drift apart.

## 2. Make gift cards easy to find and easy to buy

Gift cards are one of the few things a service business like a barbershop or a nail salon can sell to someone shopping for another person. If you already offer them, say so out loud: a sign at the register, a line in your next post, a quick mention when customers pay. If your point of sale system supports digital gift cards that can be sent by text or email, turn that on. The person shopping at the last minute on December 23 will happily buy something they can send from their phone.

Keep your own simple record of what you sold, even if your system tracks it. When someone walks in during February with a card, you want a fast answer, not a search.

## 3. Plan for the slow days, not just the busy ones

Most owners staff and stock for the busy days and get caught off guard by the quiet ones. The week between Christmas and New Year's often brings both. A few ideas that cost almost nothing:

* Pick one slow afternoon for the jobs you never get to: deep cleaning, fixing that wobbly chair, labeling shelves, updating your price list.
* Post on the slow day, not the busy one. A photo of an open chair with "Walk ins welcome right now" gets people moving when they are home and bored.
* If weather closes you, post it right away and update Google the same morning.

## 4. Back up what you would hate to lose

This is the software developer in me talking. Before the new year, take ten minutes to protect your business records.

* Export your customer list, appointment history or sales report from whatever app you use, and save a copy somewhere other than that app.
* Write down every account your business depends on (point of sale, booking app, Google, Facebook, your website) and which email address recovers each one. Keep the passwords in a password manager, not on a sticky note by the register.
* Turn on two step sign in for your Google and Facebook accounts if it is off. Losing access to a business page is a painful way to start January.

## 5. Write down what happened this December

Memory is bad at this. On January 2 you will not remember which Saturday was packed or which promotion did nothing. Keep a short note every day this month: the date, the weather, roughly how busy it was and anything you tried. Three lines a day is plenty. Next November that note will be worth more than any advice I can give you, because it is about your shop and your customers.

## 6. Set one goal for January

January is slow for a lot of Connecticut businesses. Holiday bills arrive, the weather turns and people stay home. Instead of just waiting it out, pick one thing to finish before the month ends: ask your regulars for Google reviews, start a punch card, refresh the photos on your profile or try a new way to be seen in your neighborhood. One goal you actually finish beats five you only plan.

## The short version

Holiday hours everywhere, gift cards visible, slow days planned, records backed up, a daily note and one January goal. None of it needs a big budget, and all of it can be done this week.

I feature Connecticut shops every day in the CT Business Spotlight on Facebook, Instagram and TikTok, and I am building Local Flyer Ads to put local businesses on screens inside the places people already visit, starting in New Haven. If you want to talk about either one, email tcantave61@gmail.com.`,"../content/posts/decimal-money-math-python.md":`---
title: Why I Use Python's decimal Module for Money Math
date: 2026-12-17
excerpt: Floats and money do not mix. A practical guide to Python's decimal module, rounding to cents with quantize, sales tax, and splitting totals so every cent is accounted for. Written by Tony Cantave, a Connecticut software developer.
---
The first time a script of mine printed a total of 0.30000000000000004, I laughed. The second time, it was in a report someone else was going to read, and it was not funny anymore. If your Python code adds up prices, invoices or tax, floats will eventually hand you a number that is off by a fraction of a cent. The fix is already in the standard library: the \`decimal\` module.

## Why floats get money wrong

\`\`\`python
>>> 0.1 + 0.2
0.30000000000000004
>>> sum([0.10] * 3) == 0.30
False
\`\`\`

A float stores numbers in binary, and most decimal fractions like 0.10 have no exact binary form, the same way one third has no exact decimal form. Python stores the closest value it can. One tiny error does not matter. Thousands of them in a monthly total, or a single comparison with \`==\`, do.

Years of production and ERP work taught me that reconciliation is where small errors turn into long afternoons. If two systems disagree by one cent, someone has to find out why.

## Start with strings, not floats

\`\`\`python
from decimal import Decimal

price = Decimal("19.99")
qty = 3
total = price * qty
print(total)  # 59.97
\`\`\`

The rule that matters most: build a Decimal from a string or an integer, never from a float. \`Decimal(0.1)\` faithfully copies the float's error:

\`\`\`python
>>> Decimal(0.1)
Decimal('0.1000000000000000055511151231257827021181583404541015625')
>>> Decimal("0.1")
Decimal('0.1')
\`\`\`

When data comes from a CSV file, it is already text, so pass the string straight in. When it comes from JSON, use \`json.loads(text, parse_float=Decimal)\` so the number never becomes a float at all.

## Round once, on purpose, with quantize

Money needs a fixed number of places. \`quantize\` rounds to the pattern you give it:

\`\`\`python
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")


def to_cents(amount):
    return amount.quantize(CENT, rounding=ROUND_HALF_UP)


print(to_cents(Decimal("2.675")))  # 2.68
print(round(2.675, 2))             # 2.67 with a float
\`\`\`

The default rounding mode in \`decimal\` is \`ROUND_HALF_EVEN\`, often called banker's rounding, which turns 2.665 into 2.66. That is a fine choice for statistics, but most receipts and invoices round halves up, so I always pass the mode explicitly. Being explicit also means anyone reading the code knows the rule without looking it up.

The other half of the rule is when to round. I keep full precision through the math and round only where a number becomes a real amount: a line total, a tax amount, a grand total. Rounding every intermediate step adds drift.

## A sales tax example

Connecticut's general sales tax rate is 6.35 percent, which makes a good test case because it produces fractions of a cent all the time.

\`\`\`python
TAX_RATE = Decimal("0.0635")


def invoice_total(lines):
    subtotal = sum((to_cents(price * qty) for price, qty in lines), Decimal("0"))
    tax = to_cents(subtotal * TAX_RATE)
    return subtotal, tax, subtotal + tax


lines = [(Decimal("4.99"), 3), (Decimal("12.50"), 1)]
print(invoice_total(lines))
# (Decimal('27.47'), Decimal('1.74'), Decimal('29.21'))
\`\`\`

The \`Decimal("0")\` start value for \`sum\` keeps the types obvious. One more thing to check in real work: whether tax is computed per line or on the subtotal can change the result by a cent. Find out which one your point of sale or accounting system uses and match it.

## Splitting a total without losing a cent

Splitting $100.00 three ways gives 33.33 each, which only adds up to 99.99. The fix is to work in whole cents and hand out the leftover cents one at a time.

\`\`\`python
def split_evenly(total, parts):
    cents = int(total * 100)
    base, leftover = divmod(cents, parts)
    shares = [base + 1 if i < leftover else base for i in range(parts)]
    return [Decimal(s) / 100 for s in shares]


print(split_evenly(Decimal("100.00"), 3))
# [Decimal('33.34'), Decimal('33.33'), Decimal('33.33')]
\`\`\`

The function expects a total that is already rounded to cents. Inside it, the arithmetic is on integers, so it is exact, and the shares always add back up to the original total. I use the same idea any time I divide a monthly amount across weeks or locations.

## Comparing and storing

* Compare Decimals to Decimals. \`Decimal("0.30") == Decimal("0.3")\` is True, because they are the same value.
* Adding a Decimal and a float raises a \`TypeError\`. That feels annoying at first, but it is a guard rail: it points to exactly where a float slipped in.
* In SQLite, I store money as integer cents. In a database with a NUMERIC or DECIMAL column, I store Decimals directly.
* When writing JSON, convert with \`str(amount)\` so the value comes back exactly as it went out.

## A quick test

\`\`\`python
def test_tax_and_split():
    result = invoice_total([(Decimal("4.99"), 3), (Decimal("12.50"), 1)])
    assert result == (Decimal("27.47"), Decimal("1.74"), Decimal("29.21"))
    shares = split_evenly(Decimal("100.00"), 3)
    assert sum(shares) == Decimal("100.00")
\`\`\`

## The short version

Use Decimal for money, create it from strings, round with \`quantize\` and an explicit rounding mode, round only where an amount becomes real, and split totals in whole cents. It is a small habit, and it means the totals in my scripts match the totals on the receipt.
`,"../content/posts/design-a-local-ad-people-can-read-in-five-seconds.md":`---
title: How to Design a Local Ad People Can Read in Five Seconds
date: 2026-11-01
excerpt: A practical guide for Connecticut small businesses on writing and designing a short local ad that a busy customer can read and act on in a few seconds.
---
Most local ads fail before anyone reads them. Not because the business is bad or the offer is weak, but because the ad asks for more attention than people are willing to give. Someone waiting for a haircut or watching a dryer spin will glance at a screen or a flyer for a moment, and then their eyes move on. If your message is not clear in that moment, it is gone.

I think about this every day while building Local Flyer Ads, a network of 10 inch screens inside busy local shops here in Connecticut. A small screen on a counter is a great teacher. It forces you to cut everything that does not matter. Here is the approach I use, and it works just as well for a window sign, a social post or a printed flyer.

## Start with one job

Every ad should have exactly one job. Get people to call. Get people to visit this week. Get people to remember your name the next time their car makes a strange noise. When an ad tries to do three things at once, it usually does none of them.

Before you design anything, finish this sentence: after someone sees this ad, I want them to ____. If you cannot fill in the blank with one short phrase, you are not ready to design yet.

## Lead with what you do, and keep it short

People often start with the business name in giant letters. Your name matters, but on its own it does not tell anyone why they should care. A better headline says what you do or what the customer gets.

Picture an auto repair shop and compare these two headlines:

* The shop name, alone, in giant letters
* Same day brake repair. Walk ins welcome.

The second one answers the question a passing customer actually has. I aim for headlines of about six words or fewer. If I have to read a headline twice, it is too long.

## Use three pieces of information, not ten

A good local ad usually needs only three things:

1. What you offer
2. Why it is worth acting on now
3. How to reach you

That last piece should be one way, not four. Pick the one your customers actually use. For many neighborhood businesses that is a short website address or a simple handle. Listing a phone number, an email, a website and four social accounts makes the ad look busy and makes the reader choose, and people who have to choose often choose nothing.

## Make it readable from across the room

Design choices that look fine on your laptop can fall apart in a real shop. A few rules I follow:

* **Big text.** If a line of text is not readable from a few steps away, cut it or make it bigger.
* **Strong contrast.** Dark text on a light background or light text on a dark background. Avoid text sitting on top of a busy photo.
* **One or two fonts.** Fancy script fonts are hard to read at a glance. A clean, bold font wins almost every time.
* **Plenty of empty space.** Space around the words is what makes them stand out. A crowded ad reads as noise.

A quick test I like: put the ad on your phone, hold it at arm's length, and look at it for two seconds. Then look away and say what it was about. If you cannot, your customers will not either.

## Give people a reason to act now

A reason to act now does not have to be a discount. It can be a season, a new service or a simple invitation. Walk ins welcome this Saturday. Now booking holiday orders. New evening hours. These give the reader a small push without turning your ad into a coupon.

Be careful with fine print. If an offer needs a paragraph of conditions, it is probably the wrong offer for a quick glance format. Keep it simple and honest, and handle the details when the customer walks in.

## Show something real

If you use an image, use a real one: your storefront, your team, your actual product. People in a neighborhood recognize places. A real photo of your shop builds more trust than any stock image, and it helps people find you when they are walking down the street.

## Test it and change it

The best part of digital screens is that changing an ad is easy. Run a version for a couple of weeks, ask new customers how they heard about you, and adjust. Try a different headline. Try a different photo. Small changes add up, and you learn what your own customers respond to instead of guessing.

## The short version

One job. A short headline that says what you do. Three pieces of information. Big, high contrast text with room to breathe. A real reason to act now. A real photo. Then test and improve.

None of this requires a design degree. It just requires respecting how little time people have. If your ad respects that, it will get read.

If you run a business in New Haven or Bridgeport and want to talk about getting your message in front of local customers, you can reach me at tcantave61@gmail.com.
`,"../content/posts/five-sql-queries-for-small-business-questions.md":`---
title: Five SQL Queries That Answer Real Small Business Questions
date: 2026-11-03
excerpt: A plain English guide to five SQL queries that turn a pile of sales records into answers a small business owner can act on, with examples you can run on your own data.
---
When people hear SQL, they picture a database team in a big office. In my experience it is one of the most useful tools a small business owner or a solo developer can learn, because most business questions come down to the same few moves: filter, group, count, add up and sort. I spent years as a production manager working with ERP and SAP systems, where reports pulled from data drove daily decisions, and SQL is still one of the skills I use most as a developer. Here are five queries I come back to again and again, written against a simple example table so you can follow along.

## The example table

Imagine a table called sales with one row per sale. It has these columns: sale_id, customer_name, product, category, amount, sale_year and sale_month. You can build this in SQLite in a few minutes, or export a spreadsheet from your point of sale system and load it. The data you practice on can be made up. The queries work the same way on real records.

## 1. How much did we sell this month?

\`\`\`sql
SELECT SUM(amount) AS total_sales
FROM sales
WHERE sale_year = 2026 AND sale_month = 10;
\`\`\`

This is the simplest useful query there is. WHERE picks the rows you care about, and SUM adds up one column. Change the month and you have a quick comparison with last month. I like to run this first whenever I look at new data, because if the total looks wrong, something is off with the data itself and every other answer will be wrong too.

## 2. Which products bring in the most money?

\`\`\`sql
SELECT product, SUM(amount) AS revenue, COUNT(*) AS orders
FROM sales
GROUP BY product
ORDER BY revenue DESC
LIMIT 10;
\`\`\`

GROUP BY is where SQL starts to feel like a superpower. Instead of one total, you get one total per product. Adding COUNT next to SUM tells you whether a product earns its spot through many small sales or a few big ones. Those are very different stories, and they lead to very different decisions about what to promote.

## 3. Who are my repeat customers?

\`\`\`sql
SELECT customer_name, COUNT(*) AS visits, SUM(amount) AS total_spent
FROM sales
GROUP BY customer_name
HAVING COUNT(*) >= 3
ORDER BY total_spent DESC;
\`\`\`

HAVING is like WHERE, but it filters after grouping. Here it keeps only customers with three or more purchases. For a barbershop, a laundromat or a small shop, this list is gold. These are the people worth thanking, the people most likely to tell a friend, and the first people to hear about something new.

## 4. How does each category trend month to month?

\`\`\`sql
SELECT category, sale_month, SUM(amount) AS revenue
FROM sales
WHERE sale_year = 2026
GROUP BY category, sale_month
ORDER BY category, sale_month;
\`\`\`

Grouping by two columns gives you a small table you can paste into a spreadsheet and chart. One line per category, one point per month. Seasonal patterns jump out right away. If one category always dips in the same month, that is when to plan a promotion instead of being surprised by it.

## 5. Are there records that should not be there?

\`\`\`sql
SELECT *
FROM sales
WHERE amount <= 0
   OR customer_name IS NULL
   OR product IS NULL;
\`\`\`

This one is about trust. Before I believe any report, I look for rows that break the rules: zero or negative amounts, missing names, missing products. Sometimes they are refunds that belong somewhere else. Sometimes they are typos. Either way, finding them early saves you from making a decision on bad numbers. Manufacturing taught me that habit, because in a production system one bad record can quietly throw off everything that depends on it.

## A few habits that make SQL easier

Write queries in the same order every time: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY. It makes them easier to read later. Give every calculated column a clear name with AS, so the output explains itself. Start small, check the result, then add one piece at a time. When a query gets long, I build it the same way I debug Python: change one thing, run it, look at the result.

Also, keep a text file of queries that worked. Most business questions repeat. Next month you will want the same answer for a different month, and having the query saved turns a twenty minute job into a twenty second one.

## Why this matters

Most small businesses already have the data to answer these questions sitting in a point of sale export or a spreadsheet. What they usually lack is a fast way to ask. SQL is that way. You do not need to become a database administrator. Learn these five patterns, practice them on a copy of your own data, and you will start seeing your business in numbers instead of guesses.

If you run a Connecticut small business and want to talk about turning your data into decisions, or about getting in front of local customers, you can reach me at tcantave61@gmail.com.
`,"../content/posts/google-business-profile-checklist-connecticut.md":`---
title: A Google Business Profile Checklist for Connecticut Small Businesses
date: 2026-10-25
excerpt: A practical checklist I use to help Connecticut shop owners get more out of their free Google Business Profile, from categories and hours to photos, reviews and posts.
---
When I talk with shop owners about advertising, the conversation usually starts with screens, flyers or social media. Before any of that, I ask one question: when someone searches for your type of business in your town, what do they see? For most local shops in Connecticut, the answer is a Google Business Profile. It is free, it shows up on Google Search and Google Maps, and it is often the first impression a new customer gets.

I have spent a lot of time looking at local listings while building Local Flyer Ads and running our daily CT Business Spotlight. The same small gaps show up again and again. Here is the checklist I walk through, in the order I would do it.

## 1. Claim and verify the profile

If you have never logged in to your profile, start at business.google.com and search for your business name. Many listings already exist because Google created them from public information. Claiming it lets you control what it says. Verification can take a few days depending on the method Google offers you, so do this first and work on the rest while you wait.

## 2. Pick the right primary category

The primary category matters more than almost anything else on the profile. A barbershop should be listed as a barber shop, not a generic beauty business. A laundromat should be a laundromat, not a dry cleaner unless that is really what you do. You can add secondary categories for other services, but choose the main one based on what most customers come in for.

## 3. Get the basics exactly right

Check your business name, hours, website and service area. Use your real business name with no extra keywords added. Google can suspend listings that stuff extra words into the name, and customers notice when it looks off.

Hours deserve special attention. Holiday hours are one of the most common problems I see. Connecticut winters bring snow days and early closings, and nothing frustrates a customer more than driving across town to a locked door. Google lets you set special hours for specific dates. Use them.

## 4. Add real photos, and keep adding them

Profiles with fresh photos simply look more alive. You do not need a professional photographer. A clean shot of the storefront, a few photos of the inside, and some pictures of your work or products are enough to start. Phone photos taken in good daylight work well.

A simple rule I suggest: add a few new photos every month. A new haircut style, a seasonal display, a fresh coat of paint. It shows people the business is active.

## 5. Write a clear description

The description field gives you room to explain what you do in plain language. Say who you serve, what makes you different and which neighborhood you are in. Write it for a person, not for a search engine. One or two short paragraphs is plenty.

## 6. Ask for reviews the right way

Reviews matter, but how you get them matters too. Google does not allow paying for reviews or offering discounts in exchange for them, and fake reviews can get a listing penalized. The honest approach works better anyway: ask happy customers directly. A small card at the register with a QR code that links to your review page makes it easy. Google gives you that link inside the profile dashboard.

Then reply to reviews, both good and bad. A short, polite thank you on a positive review takes ten seconds. A calm, helpful reply to a complaint shows future customers how you treat people.

## 7. Use posts and updates

Google Business Profile lets you publish short updates, offers and events. Most small businesses never use this feature. If you are running a weekly special, hosting an event or changing your hours, post it. Updates give people a reason to choose you today instead of someday.

## 8. Answer the common questions

Think about the questions you hear at the counter every week. Do you take walk ins? Is there parking? Do you accept cards? Put those answers in your description, your attributes and your updates so people find them before they call.

## 9. Check it once a month

Anyone can suggest edits to a public listing, and sometimes those changes go through without the owner noticing. I recommend a quick monthly check: confirm your hours, phone line, website and photos still look right, and read any new reviews.

## Why this matters for local advertising

Every form of local marketing eventually sends people to search for you. Someone sees an ad on a screen at the barbershop, remembers your name, and looks you up later. If your profile is complete and current, that interest turns into a visit. If it is empty or outdated, the moment is lost.

That is why I treat a strong Google Business Profile as the foundation. Screens, flyers and social posts build awareness. Your profile is where that awareness turns into a customer walking through the door.

If you run a shop in Connecticut and want a second set of eyes on your listing, or you want to learn more about putting your business on a screen in a busy local spot, reach out at tcantave61@gmail.com.
`,"../content/posts/how-i-write-prompts-that-give-consistent-results.md":`---
title: How I Write Prompts That Give Consistent Results
date: 2026-10-26
excerpt: A practical approach to prompt design from my work evaluating AI output and writing Python and JavaScript samples, covering role, context, constraints, examples and testing.
---
A lot of people judge an AI model by the first answer it gives them. If the answer is vague or off target, they decide the tool is not very good. In my work as a freelance AI evaluator, scoring model output against rubrics and writing Python and JavaScript samples for model training, I have learned that the prompt often matters as much as the model. A clear prompt gets a useful answer far more often, and it gets that answer again the next time you ask.

Here is the process I use when I need output I can rely on, whether I am drafting copy for Local Flyer Ads or writing a small automation script.

## 1. Start with the outcome, not the topic

"Write about Google Business Profiles" is a topic. "Write a 300 word checklist for a Connecticut barbershop owner who has never logged in to their Google Business Profile" is an outcome. The second version tells the model who the reader is, what they need and how long it should be.

Before I type anything, I ask myself one question: if a person handed this back to me, how would I know it was right? Whatever answers that question goes into the prompt.

## 2. Give the context the model cannot guess

Models do not know your business, your customers or your constraints unless you say so. I include the facts that change the answer. For a marketing piece, that might be the price, the audience and the town. For code, it is the language version, the input format and what the output should look like.

A good habit is to paste a small sample of the real data. If I want a Python function that cleans a CSV export, I include five representative rows, including one messy row. The model writes much better code when it can see the actual problem.

## 3. State the constraints plainly

Constraints are where most prompts fall short. If you need plain language, no jargon, a certain reading level, a word limit or a specific format, say it directly. I write constraints as short, separate sentences near the end of the prompt so they are easy to scan. A typical set looks like this.

Keep it under 400 words. Use short paragraphs. Return valid JSON with the keys name, category and hours. Do not invent statistics.

That last line matters. When a model is not told otherwise, it will sometimes fill gaps with confident sounding numbers. Telling it to avoid made up figures, and to say when it does not know something, cuts down on that.

## 4. Show an example of good output

One example is often worth a paragraph of instructions. If I want product descriptions in a certain voice, I paste one I already like and say "match this tone and length." If I want a function in a certain style, I show a short function written the way I want it.

Be careful with examples, though. Models copy them closely. If every example is about a barbershop, the output may drift toward barbershops even when you ask about a laundromat. Use varied examples when you can.

## 5. Ask for structure you can check

Free form text is hard to verify. Structured output is easy. When I need the result to feed into another step, I ask for a table, a numbered list or JSON. Then I can check it with a few lines of Python instead of reading every word.

This is the same idea behind rubric based evaluation. A rubric breaks a vague question like "is this good?" into specific checks: did it follow the instructions, is the code correct, is the format right, is anything missing. You can write your prompt so the output is easy to grade against those same checks.

## 6. Test the prompt more than once

A prompt that works once is not finished. I run it several times, and I try it with a different input or two. If the answers vary a lot, the prompt is leaving too much open. Usually the fix is adding a missing piece of context or tightening a constraint.

I keep prompts that work in a plain text file, with a note about what each one is for and what input it expects. Over time that file becomes a small library I can reuse instead of starting from scratch every time.

## 7. Review before you use it

Even a great prompt does not remove the need for review. I read every piece of output before it goes anywhere public, and I run every piece of generated code before I trust it. AI is a fast first draft, not a final answer.

## The short version

Say what a good result looks like. Give the context that only you know. List your constraints. Show an example. Ask for output you can check. Test it more than once. Review everything.

None of this requires special tools. It is the same discipline I learned in logistics and manufacturing: define the standard, make the process repeatable, and check the result. Prompts are just another process.

If you run a small business in Connecticut and want to talk about using AI tools practically, or about putting your business on a screen inside a busy local shop, reach out at tcantave61@gmail.com.
`,"../content/posts/javascript-fetch-async-await-timeouts-retries.md":`---
title: Fetching Data in JavaScript with async and await: Timeouts, Errors and Retries
date: 2026-12-04
excerpt: A practical pattern for calling APIs with fetch in JavaScript, covering timeouts with AbortController, checking response.ok, retrying only the errors worth retrying, and loading several sources with Promise.allSettled, by a Connecticut software developer and AI evaluator.
---
Almost every JavaScript project I touch ends up calling an API. The screen management software I am building has to pull its content from a server, and a lot of the JavaScript samples I write and debug for AI model training do the same thing. The first version of that code is usually one line with fetch and await, and it works fine on a good day. The trouble shows up on a bad day: a server that never answers, a 500 error that looks like success, or a brief network drop that kills the whole run. Here is the pattern I now start with, piece by piece.

## Problem one: fetch does not fail on HTTP errors

This surprises people. fetch only rejects when the request cannot be made at all, such as a network failure. A 404 or a 500 still resolves normally. If you go straight to response.json(), you either parse an error page or get a confusing parse error later.

The fix is to check response.ok every time, and to throw an error that carries the status code so later code can make decisions with it:

\`\`\`js
class HttpError extends Error {
  constructor(status, url) {
    super(\`HTTP \${status} for \${url}\`);
    this.name = "HttpError";
    this.status = status;
  }
}
\`\`\`

## Problem two: fetch has no timeout by default

If the server accepts the connection and then goes quiet, an awaited fetch can hang for a very long time. In a script, that looks like a frozen job. On a screen in a shop, that looks like content that never updates.

AbortController lets you cancel a request yourself. Start a timer, abort when it fires, and always clear the timer when you are done:

\`\`\`js
async function fetchJson(url, { timeoutMs = 8000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new HttpError(response.status, url);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
\`\`\`

Two details matter here. The finally block clears the timer whether the request worked or not, so you do not leave stray timers running. And the code uses return await inside the try. Without the await, a rejected promise from response.json() would skip this function's error handling entirely, which is an easy bug to miss in review. Modern browsers and recent Node versions also have AbortSignal.timeout, which does the same job in one line if your runtime supports it.

## Problem three: retrying everything makes things worse

Once errors are visible, the next temptation is to wrap the call in a loop and retry until it works. That is how you end up hammering a server that is already struggling, or retrying a 401 that will never succeed.

I sort errors into two groups. Worth retrying: a timeout, a network failure, a 429 (too many requests) and any 5xx server error. Not worth retrying: other 4xx errors, because the request itself is wrong, and JSON parse errors, because the response will not fix itself.

\`\`\`js
function isRetryable(error) {
  if (error.name === "AbortError") return true; // our timeout fired
  if (error.name === "TypeError") return true;  // network failure
  if (error instanceof HttpError) {
    return error.status === 429 || error.status >= 500;
  }
  return false;
}
\`\`\`

Then the retry wrapper waits a little longer after each failure, so a busy server gets room to recover:

\`\`\`js
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, { attempts = 3, delayMs = 500 } = {}) {
  let delay = delayMs;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fetchJson(url);
    } catch (error) {
      const lastTry = attempt === attempts;
      if (lastTry || !isRetryable(error)) {
        throw error;
      }
      console.warn(\`Attempt \${attempt} failed (\${error.message}), waiting \${delay} ms\`);
      await sleep(delay);
      delay *= 2;
    }
  }
}
\`\`\`

Three attempts with a delay that doubles is plenty for most small jobs. The log line is not optional for me. When something fails at night, the first question is whether it failed once and recovered or failed every time, and that line answers it.

## Problem four: one bad source should not sink the rest

When a page or a job needs data from several endpoints, Promise.all is the usual choice, but it rejects as soon as any single request fails. Often I would rather keep what worked and report what did not. Promise.allSettled does exactly that:

\`\`\`js
const urls = [
  "https://api.example.com/playlist",
  "https://api.example.com/schedule",
  "https://api.example.com/settings",
];

const results = await Promise.allSettled(urls.map((url) => fetchWithRetry(url)));

results.forEach((result, index) => {
  if (result.status === "fulfilled") {
    console.log("OK", urls[index]);
  } else {
    console.error("FAILED", urls[index], result.reason.message);
  }
});
\`\`\`

For screen content specifically, this is the difference between showing slightly old settings and showing nothing at all. The code can fall back to the last good copy for the one source that failed.

## Check the shape before you trust it

A 200 response with valid JSON can still be the wrong data. Before using it, I check the fields the rest of the code depends on:

\`\`\`js
function assertPlaylist(data) {
  if (!Array.isArray(data.items)) {
    throw new Error("Playlist response is missing an items array");
  }
  return data;
}
\`\`\`

It is a few lines, and it turns a strange crash three functions later into a clear message at the point where the data came in.

## What I take from this

Years of running delivery and production operations taught me to plan for the day the truck is late, not the day everything goes right. Network code is the same. Check response.ok, put a timeout on every request, retry only what can actually succeed on a second try, keep partial results when you can, and verify the data before you use it. None of it is complicated, and all of it is cheaper than finding out the hard way.
`,"../content/posts/javascript-form-validation.md":`---
title: How I Validate Form Input in Plain JavaScript Before It Reaches the Server
date: 2026-11-16
excerpt: A web form is the front door for most small sites, and bad input is cheapest to fix while the person is still typing. Here is the small, framework free pattern I use to check fields in the browser, show clear messages, and still keep the server as the final word.
---
In delivery and dispatch work, I learned that a missing detail costs almost nothing to fix at the desk and a lot to fix on the road. Web forms work the same way. If someone types a four digit ZIP code or leaves the email field half finished, the best time to tell them is right then, while the form is still on their screen.

I do not reach for a library for this. Plain JavaScript and a few built in browser features cover nearly everything a small site needs. Here is the pattern I use.

## Start with honest HTML

The browser already knows a lot about forms, so I describe each field properly first.

\`\`\`html
<form id="signup" novalidate>
  <label for="name">Your name</label>
  <input id="name" name="name" required maxlength="80">

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="zip">ZIP code</label>
  <input id="zip" name="zip" inputmode="numeric" required>

  <label for="message">Message</label>
  <textarea id="message" name="message" maxlength="1000"></textarea>

  <p id="errors" role="alert"></p>
  <button type="submit">Send</button>
</form>
\`\`\`

Every input has a real label, which helps screen readers and makes the click target bigger. The inputmode attribute brings up a number pad on phones. I add novalidate to the form so the browser does not show its own popups, because I want one consistent set of messages that I control. The paragraph with role="alert" is where errors appear, and assistive technology reads its changes aloud.

## Keep the rules in one place

Each field gets a small function that returns true when the value is fine, or a message when it is not.

\`\`\`javascript
const rules = {
  name: (value) => value.length >= 2 || "Please enter your name.",
  email: (value) =>
    /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value) || "That email address looks incomplete.",
  zip: (value) => /^\\d{5}$/.test(value) || "ZIP code should be five digits.",
  message: (value) =>
    value.length <= 1000 || "Please keep the message under 1000 characters.",
};
\`\`\`

Having the rules in one object means I can read every requirement for the form in a few lines, and adding a field is one more entry. The email check is deliberately loose. It confirms there is something before and after the @ sign and a dot in the domain. Trying to fully validate email addresses with a regular expression rejects real addresses and still cannot prove the inbox exists.

## One function that checks everything

\`\`\`javascript
function validateForm(form) {
  const data = Object.fromEntries(new FormData(form));
  const errors = {};
  for (const [field, check] of Object.entries(rules)) {
    const value = String(data[field] ?? "").trim();
    data[field] = value;
    const result = check(value);
    if (result !== true) errors[field] = result;
  }
  return { data, errors };
}
\`\`\`

FormData reads every named field, so I never query inputs one at a time. I trim each value before checking it, because a name made of three spaces should not count as filled in, and I store the trimmed value so that is what gets sent. The function returns both the cleaned data and every error at once, which means the person sees all their problems together instead of fixing one, submitting, and finding the next.

## Showing the messages

\`\`\`javascript
const form = document.getElementById("signup");
const errorBox = document.getElementById("errors");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const { data, errors } = validateForm(form);

  for (const field of Object.keys(rules)) {
    form.elements[field].setCustomValidity(errors[field] ?? "");
  }

  const messages = Object.values(errors);
  errorBox.textContent = messages.join(" ");

  if (messages.length === 0) {
    sendForm(data);
  } else {
    form.elements[Object.keys(errors)[0]].focus();
  }
});
\`\`\`

setCustomValidity marks a field as invalid or clears it, so CSS using the :invalid selector can highlight the right boxes. Moving focus to the first broken field saves a scroll on a phone. I use textContent rather than innerHTML for the messages, so nothing a person types can ever be turned into markup on the page.

I also check a single field when someone leaves it, which feels responsive without nagging them while they are still typing.

\`\`\`javascript
form.addEventListener("focusout", (event) => {
  const check = rules[event.target.name];
  if (!check) return;
  const result = check(event.target.value.trim());
  event.target.setCustomValidity(result === true ? "" : result);
});
\`\`\`

## Sending it

\`\`\`javascript
async function sendForm(data) {
  const response = await fetch("/api/contact", {
    method: "POST",
    body: new URLSearchParams(data),
  });
  errorBox.textContent = response.ok
    ? "Thanks, your message was sent."
    : "Something went wrong on our side. Please try again in a minute.";
}
\`\`\`

Passing URLSearchParams as the body lets the browser set the right content type for me.

## The server still decides

Everything above is for the person filling out the form. None of it is security. Anyone can turn off JavaScript or send a request straight to the endpoint, so the server repeats the same checks and rejects anything that fails. What I like about keeping the rules small and plain is that porting them to the backend is easy, whether that is Python or Node.

## What I took away

Good validation is mostly about kindness: catch the mistake early, say exactly what is wrong, and do not make anyone guess. It takes about fifty lines of JavaScript, and it turns a frustrating form into one people actually finish.
`,"../content/posts/javascript-localstorage-cache-last-good-copy.md":`---
title: Caching API Data in the Browser with localStorage: Keep the Last Good Copy
date: 2026-12-05
excerpt: How to cache fetched JSON in localStorage with a timestamp, fall back to the last good copy when the network fails, and avoid the usual traps with storage limits and stale data, by a Connecticut software developer and AI evaluator.
---
A lot of my JavaScript work involves calling APIs, and most of the attention usually goes to the request itself: timeouts, retries, checking response.ok. This post is about the other half of the problem. What should a page show when every retry has failed? For the screen management software I am building, the answer is simple. Show the last content that worked, and keep trying quietly in the background. A blank screen in a shop is worse than a screen that is a few hours behind.

The browser already has a simple tool for this: localStorage.

## Why localStorage, and where it stops

localStorage is built into every modern browser. It stores strings by key, it survives reloads and restarts, and its API is small and synchronous. That makes it a good fit for caching a few small JSON responses like settings, a schedule or a playlist.

It has limits worth knowing before you lean on it. It only stores strings, so everything goes through JSON. Most browsers give each site only a few megabytes. Writes can throw when that space is full, and some privacy settings block storage entirely. And any script running on the same site can read it, so it is never the place for tokens, passwords or personal data. For large files or binary content, IndexedDB or the Cache API is the better tool.

## Save with a timestamp

A cached value is only useful if you know how old it is, so I always store the time alongside the data:

\`\`\`js
const CACHE_PREFIX = "cache:";

function saveToCache(key, data) {
  const entry = { savedAt: Date.now(), data };
  try {
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
    return true;
  } catch (error) {
    console.warn(\`Could not cache \${key}: \${error.message}\`);
    return false;
  }
}
\`\`\`

The try and catch is not decoration. setItem throws a QuotaExceededError when storage is full, and caching is a bonus feature. A failure to cache should never break the page that is trying to use it.

## Read it back defensively

Anything in storage might have been written by an older version of your code, or edited by hand in the browser dev tools. Treat anything unexpected as a cache miss instead of crashing on it:

\`\`\`js
function readFromCache(key) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (raw === null) return null;
    const entry = JSON.parse(raw);
    if (typeof entry.savedAt !== "number" || !("data" in entry)) return null;
    return entry;
  } catch {
    return null;
  }
}
\`\`\`

## Decide what fresh means

I use two ages. A short one where the cached copy is good enough to skip the network entirely, and a long one past which the copy is too old to show at all. Between the two, the page shows the cached copy and tries to refresh.

\`\`\`js
function isFresh(entry, maxAgeMs) {
  return entry.savedAt + maxAgeMs > Date.now();
}
\`\`\`

## Put it together

Here is the loader I start from. fetchWithRetry stands for any function that returns parsed JSON or throws, ideally one with a timeout and a few retries built in:

\`\`\`js
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

async function loadWithFallback(key, url, { freshMs = 5 * MINUTE, maxStaleMs = 2 * DAY } = {}) {
  const cached = readFromCache(key);

  if (cached && isFresh(cached, freshMs)) {
    return { data: cached.data, source: "cache" };
  }

  try {
    const data = await fetchWithRetry(url);
    saveToCache(key, data);
    return { data, source: "network" };
  } catch (error) {
    if (cached && isFresh(cached, maxStaleMs)) {
      console.warn(\`Using cached \${key} after error: \${error.message}\`);
      return { data: cached.data, source: "stale cache" };
    }
    throw error;
  }
}
\`\`\`

Returning the source along with the data is a small habit that pays off. The page can show a quiet "last updated" note when it is running on an older copy, and the logs show how often the fallback is actually being used. If that number climbs, something upstream needs attention.

## Only cache data you have checked

One trap catches almost everyone once. A server returns a 200 with valid JSON in the wrong shape, the code caches it, and now the last good copy has been replaced with a bad one. Validate the response first, then save it:

\`\`\`js
const data = assertPlaylist(await fetchWithRetry(url));
saveToCache("playlist", data);
\`\`\`

The check can be a few lines that confirm the fields the rest of the code depends on. What matters is the order.

## Clean up old entries

The prefix on every key makes housekeeping easy. On startup, remove anything that is past its useful age so old entries do not slowly fill the space:

\`\`\`js
function clearOldCache(maxAgeMs) {
  for (const fullKey of Object.keys(localStorage)) {
    if (!fullKey.startsWith(CACHE_PREFIX)) continue;
    const entry = readFromCache(fullKey.slice(CACHE_PREFIX.length));
    if (!entry || !isFresh(entry, maxAgeMs)) {
      localStorage.removeItem(fullKey);
    }
  }
}
\`\`\`

## What I take from this

Years in delivery and logistics operations taught me that the plan for when a system is down matters as much as the system itself. Pages that depend on a network deserve the same thinking. Decide ahead of time what the user sees when the request fails, keep the last good copy, label it honestly, check data before you trust it, and make sure the cache itself can never become a new way for the page to break.
`,"../content/posts/network-plus-dns-dhcp-troubleshooting.md":`---
title: My CompTIA Network+ Notes on Troubleshooting DNS and DHCP
date: 2026-11-19
excerpt: When a computer "has no internet", the cause is very often DHCP or DNS. These are my Network+ study notes turned into a practical order of checks, with the exact commands I run on Windows and Linux.
---
When someone tells me their computer "has no internet", I have learned not to start with the router or the cable. Most of the time the problem is one of two quiet services that everyone forgets about until they break: DHCP, which hands out addresses, and DNS, which turns names into addresses. Studying for CompTIA Network+ gave me the theory. Running my own home lab gave me the habit of checking them in a fixed order.

These are my notes, written as the order of checks I actually use.

## Quick refresher: what each service does

**DHCP** gives a device its IP address, subnet mask, default gateway and DNS server addresses. It runs over UDP, with the server listening on port 67 and the client on port 68. The exchange has four steps that Network+ calls DORA:

* **Discover**: the client broadcasts "is there a DHCP server out there?"
* **Offer**: a server answers with an available address.
* **Request**: the client asks for that address.
* **Acknowledge**: the server confirms, and the lease starts.

**DNS** resolves names like example.com to IP addresses. Queries normally use UDP port 53, and TCP port 53 is used for larger responses and zone transfers. Answers are cached for the length of their TTL, which matters a lot when you are troubleshooting, because an old wrong answer can stick around after you fix the record.

## Step 1: Look at the address the device actually has

On Windows:

\`\`\`
ipconfig /all
\`\`\`

On Linux:

\`\`\`
ip addr
ip route
cat /etc/resolv.conf
\`\`\`

I look for four things: the IP address, the subnet mask, the default gateway and the DNS servers. The single most useful clue is an address that starts with **169.254**. That is APIPA, an automatic private address Windows assigns itself when it cannot reach a DHCP server. If you see it, DNS is not your problem yet. The device never got a lease.

## Step 2: If there is no lease, work the DHCP side

Common causes I keep in my notes:

* **The client cannot reach the server.** DHCP Discover is a broadcast, and routers do not forward broadcasts by default. If the server lives on another subnet, the router needs a DHCP relay (often called an IP helper) configured.
* **The scope is exhausted.** Every address in the pool is leased. This shows up on guest networks with long lease times and lots of phones passing through. Shorter leases or a bigger scope fix it.
* **A rogue DHCP server.** A consumer router plugged into the wrong port starts handing out its own addresses, often in a different range like 192.168.0.x. If clients get an unexpected gateway, suspect this first. DHCP snooping on managed switches is the real defense.
* **Wrong VLAN.** The port is in a VLAN with no DHCP service at all.

To ask for a fresh lease on Windows:

\`\`\`
ipconfig /release
ipconfig /renew
\`\`\`

If renew hangs and you fall back to 169.254 again, the problem is between the client and the server, not on the client.

## Step 3: If the address looks right, separate connectivity from name resolution

This is the test that saves the most time. Ping a known IP address first, then a name:

\`\`\`
ping 1.1.1.1
ping example.com
\`\`\`

If the IP works but the name fails, routing is fine and you have a DNS problem. If both fail, go back to the gateway and the route before touching DNS.

## Step 4: Work the DNS side

First, ask the configured DNS server directly:

\`\`\`
nslookup example.com
\`\`\`

Then ask a different public resolver to compare:

\`\`\`
nslookup example.com 1.1.1.1
\`\`\`

On Linux, dig example.com gives more detail, including the TTL on the answer.

How I read the results:

* **Configured server times out, public server answers:** the DNS server the device was given is down or unreachable. Check which DNS address DHCP is handing out, since a typo in the DHCP options breaks every client at once.
* **Both answer, but with different addresses:** either a record was changed recently and one resolver still has the old answer cached, or an internal DNS server has its own version of the zone. Wait out the TTL or check the internal record.
* **Everything resolves, but one machine still fails:** clear the local cache with ipconfig /flushdns and check the hosts file for an old manual entry.

## The pattern behind the notes

The exam questions on this topic feel like memorization, but the real lesson is order. Address first, then lease, then raw connectivity, then names. Each step rules out a whole layer, so you never end up changing DNS settings on a machine that never had an address in the first place.

I picked up the same habit years ago working in delivery and logistics operations and in manufacturing: when something stops moving, you check the steps in sequence instead of guessing at the most interesting one. Networks reward that same discipline.

If you are studying for Network+, my suggestion is to break your own home lab on purpose. Turn off the DHCP service, point a client at a DNS server that does not exist, set a lease time of two minutes and fill the scope. Watching each failure happen once makes the exam questions much easier to read, and makes real troubleshooting much faster.
`,"../content/posts/new-haven-neighborhood-business-corridors.md":`---
title: What New Haven's Neighborhood Business Corridors Teach About Local Marketing
date: 2026-11-07
excerpt: New Haven is a city of neighborhoods, and each one has its own small business corridor. Here is what that layout teaches any Connecticut shop owner about getting noticed close to home.
---
When people outside Connecticut think of New Haven, they usually picture the university, the green, and the downtown restaurants. When I think of New Haven, I think of the neighborhood corridors: the blocks in Fair Haven, Westville, East Rock, the Hill, Dixwell, Wooster Square and other parts of the city where barbershops, laundromats, corner stores, salons, tailors and family restaurants sit side by side and serve the people who live a few streets away.

New Haven is the first city where I am launching Local Flyer Ads, and that choice came from paying attention to how these corridors work. You do not need to run a screen network to learn from them, though. Anyone running a small business in Connecticut can take a few lessons from the way neighborhood commerce in New Haven fits together.

## A city of small markets, not one big one

The first thing that stands out is that New Haven does not behave like one market. It behaves like a collection of small ones. A customer in Westville and a customer in Fair Haven may both be "New Haven customers," but they shop on different streets, follow different community pages, and hear about businesses through different people.

For a local shop, that is good news. You are not competing for the attention of an entire metro area. You are competing for the attention of the few thousand people who walk, drive or ride past your door. That is a much smaller, more winnable audience, and it changes how you should spend your marketing time and money.

Practical takeaway: describe your location by neighborhood, not just by city. "Barbershop in Fair Haven" or "laundromat near East Rock" tells a nearby customer that you are close to them. Use the neighborhood name on your business listing, your social posts and your storefront signage where it makes sense.

## Waiting time is part of the neighborhood routine

The businesses that anchor these corridors share something: people spend real time inside them. A haircut takes a while. A wash and dry cycle takes longer. A food order takes a few minutes. That waiting time is a regular part of the week for a lot of residents.

This is the core idea behind Local Flyer Ads. A 10 inch screen inside a busy barbershop or laundromat reaches neighbors while they are sitting and waiting, which is a very different moment than scrolling past an ad on a phone. But the lesson applies even without a screen. If customers wait in your space, think about what they see. A clean sign about a service they might not know you offer, a referral reward, or a weekly special can turn idle minutes into repeat business.

## Neighbors recommend neighbors

Corridor businesses tend to know each other. The barber knows the owner of the corner store. The laundromat owner knows the restaurant next door. That network is one of the most underused marketing tools a small business has.

A simple way to use it is to cross recommend. If you run a salon and a nearby tailor does good work, say so. Put a small card on your counter, mention them in a post, or share their updates. Most owners are happy to return the favor. Customers trust a recommendation from a shop they already visit more than any advertisement.

This is also why our daily CT Business Spotlight on Facebook, Instagram and TikTok focuses on local shops. People like seeing the businesses on their own streets get attention, and they share those posts with friends who live nearby.

## Protecting a spot in the neighborhood

One decision I made early with Local Flyer Ads was to allow only one business per category per neighborhood. A barbershop customer does not need to see three competing pizza shops on the same screen. That rule came straight from watching how corridors work: in a small neighborhood market, being the one name people associate with a category matters more than being one of many.

You can apply the same thinking to your own marketing. Pick the one or two things you want your neighborhood to remember you for and repeat them everywhere. "Fast wash and fold near the park" or "walk in fades until 8" is easier to remember than a long list of services.

## What I plan to keep watching

Next, I will be bringing the network to Bridgeport, which has its own set of neighborhood corridors and its own rhythms. I expect some lessons to carry over and some to be completely different, and that is part of what makes local business interesting.

If there is one thing New Haven's neighborhoods have taught me, it is this: local marketing works best when it respects how close to home people actually live. Know your blocks, use your neighborhood name, make good use of waiting time, and lean on the shops around you.

If you run a shop in New Haven and want to talk about local advertising, you can reach me at tcantave61@gmail.com.`,"../content/posts/python-bisect-sort-values-into-ranges.md":`---
title: How I Use Python's bisect Module to Sort Values Into Ranges
date: 2026-12-21
excerpt: How I replaced long if and elif chains with Python's bisect module to sort scores, distances and totals into ranges, with bisect_left versus bisect_right, JSON config and Counter.
---
Almost every small script I write eventually has to answer the same question: which bucket does this number fall into? A delivery distance needs a zone. A rubric score needs a band like "weak", "okay" or "strong". A monthly total needs a tier. For years I handled that with a long chain of if and elif statements. It worked, but every time the ranges changed I had to touch the logic, and every so often I got a boundary wrong. Python's bisect module fixed that for me, and it ships with the standard library, so there is nothing to install.

## The problem with if chains

Here is the kind of code I used to write when I was scoring AI output against a rubric:

\`\`\`python
def band(score):
    if score < 40:
        return "weak"
    elif score < 70:
        return "okay"
    elif score < 90:
        return "strong"
    else:
        return "excellent"
\`\`\`

Nothing is wrong with it on day one. The trouble starts when someone asks to add a band, move a cutoff, or reuse the same ranges in a report. The cutoffs live inside the control flow, so the data and the logic are tangled together. Once three scripts each carry their own copy, they drift apart.

## Separating the cutoffs from the logic

bisect works on a sorted list. \`bisect_right(breakpoints, value)\` tells you where \`value\` would be inserted to keep the list sorted, placing it after any equal values. That insertion position doubles as a bucket index.

\`\`\`python
from bisect import bisect_right

BREAKPOINTS = [40, 70, 90]
LABELS = ["weak", "okay", "strong", "excellent"]

def band(score):
    return LABELS[bisect_right(BREAKPOINTS, score)]

print(band(12))   # weak
print(band(40))   # okay
print(band(89))   # strong
print(band(90))   # excellent
\`\`\`

The rule I keep in my head: there is always one more label than breakpoint. Three cutoffs make four buckets. If the lengths do not line up, something is wrong, so I check it once at startup:

\`\`\`python
assert len(LABELS) == len(BREAKPOINTS) + 1, "labels and breakpoints do not match"
assert BREAKPOINTS == sorted(BREAKPOINTS), "breakpoints must be sorted"
\`\`\`

## bisect_left versus bisect_right

The only real decision is what happens when a value lands exactly on a cutoff. With \`bisect_right\`, a score of exactly 40 goes into the higher bucket, "okay". With \`bisect_left\`, it stays in the lower bucket, "weak". In plain words:

* \`bisect_right\` means each cutoff is the first value of the next bucket.
* \`bisect_left\` means each cutoff is the last value of the current bucket.

I write that choice down in a comment next to the breakpoints, because it is exactly the kind of detail that causes an argument later. When I worked in delivery and logistics operations, zone limits were written as "up to and including 10 miles", and that wording maps cleanly to \`bisect_left\`.

\`\`\`python
from bisect import bisect_left

# Zone limits in miles, inclusive: up to 10 is zone 1, over 10 up to 25 is zone 2, and so on
ZONE_LIMITS = [10, 25, 50]
ZONES = ["zone 1", "zone 2", "zone 3", "out of area"]

def zone_for(miles):
    return ZONES[bisect_left(ZONE_LIMITS, miles)]

print(zone_for(10))    # zone 1
print(zone_for(10.5))  # zone 2
print(zone_for(60))    # out of area
\`\`\`

## Loading the ranges from a file

Once the cutoffs are data, they can live outside the code. I keep them in a small JSON file so a change does not require editing the script:

\`\`\`json
{
  "breakpoints": [40, 70, 90],
  "labels": ["weak", "okay", "strong", "excellent"]
}
\`\`\`

\`\`\`python
import json
from bisect import bisect_right
from pathlib import Path

config = json.loads(Path("bands.json").read_text())
breakpoints = config["breakpoints"]
labels = config["labels"]

if len(labels) != len(breakpoints) + 1 or breakpoints != sorted(breakpoints):
    raise ValueError("bands.json is not set up correctly")

def band(score):
    return labels[bisect_right(breakpoints, score)]
\`\`\`

The validation sits right next to the load, so a bad edit to the file fails loudly the moment the script starts instead of quietly mislabeling a few hundred rows.

## Counting a whole column at once

The payoff shows up when I bucket a full list. Pairing bisect with Counter gives me a distribution in two lines:

\`\`\`python
from collections import Counter

scores = [35, 72, 91, 66, 40, 88, 95, 15, 70]
counts = Counter(band(s) for s in scores)

for label in labels:
    print(f"{label:10} {counts[label]}")
\`\`\`

Looping over \`labels\` instead of over \`counts\` keeps the output in a fixed order and shows empty buckets as zero, which matters when I compare one batch of results to the next.

## Why it is fast, and when that matters

bisect does a binary search, so each lookup takes about log2(n) comparisons. With four buckets that hardly matters. It starts to matter when the breakpoint list itself is long, for example a few thousand timestamps where I need to know which window each event falls into. The same two lines of code still work, and they stay quick.

## What I took away

The real win was not speed. It was moving the cutoffs out of the logic so they could be read, reviewed and changed in one place. Any time I catch myself writing a third elif that compares the same variable to a bigger number, I stop and reach for bisect instead.
`,"../content/posts/python-clean-messy-text-matching.md":`---
title: How I Clean Messy Text in Python Before Matching Records
date: 2026-11-28
excerpt: A small Python routine for normalizing whitespace, case, Unicode and punctuation before comparing names across spreadsheets, written by a Connecticut software developer who merges messy exports often.
---
When two lists of names refuse to match, the problem is rarely the matching logic. It is the text. One export says "Joe's Barber Shop " with a trailing space, another says "JOE'S BARBER SHOP", and a third has a curly apostrophe copied from a website. Python sees three different strings. A person sees one business.

I run into this constantly, whether I am merging spreadsheets for Local Flyer Ads or checking generated sample data during AI evaluation work. Over time I settled on a small normalization routine that I run before any comparison. Here is how it works and why each step is there.

## Start with the obvious: whitespace and case

\`\`\`python
def basic_clean(text):
    return " ".join(text.split()).casefold()
\`\`\`

Calling split() with no arguments splits on any run of whitespace, including tabs and the non breaking spaces that sneak in from web pages, and it drops leading and trailing space. Joining with a single space collapses everything into one clean line.

I use casefold() instead of lower(). For plain English they behave the same, but casefold() is designed for caseless comparison and handles characters like the German ß correctly. It costs nothing to use the right tool.

## Normalize Unicode so look alike characters really match

Copy and paste brings surprises: accented letters stored two different ways, full width characters, odd spaces. The unicodedata module fixes most of this.

\`\`\`python
import unicodedata

def unicode_clean(text):
    return unicodedata.normalize("NFKC", text)
\`\`\`

NFKC folds compatibility characters into their standard forms, so a full width "Ａ" becomes a normal "A", and composed and decomposed accents end up identical. It does not turn curly quotes into straight ones, so I handle those separately.

## Replace or remove punctuation on purpose

I keep a small translation table for characters I want to swap, then strip whatever punctuation is left.

\`\`\`python
import string

SWAPS = str.maketrans({
    "’": "'",
    "‘": "'",
    "“": '"',
    "”": '"',
    "&": " and ",
})
DROP = str.maketrans("", "", string.punctuation)

def punctuation_clean(text):
    return text.translate(SWAPS).translate(DROP)
\`\`\`

str.translate is fast because it works character by character inside the interpreter. Turning "&" into " and " before dropping punctuation means "Smith & Sons" and "Smith and Sons" land in the same place.

Be deliberate here. Dropping punctuation is right for business names and wrong for email addresses or product codes. I write separate cleaners for those instead of one function that tries to do everything.

## Put it together in the right order

Order matters. Unicode first, so the swaps see standard characters. Punctuation next. Whitespace and case last, because removing punctuation can leave double spaces behind.

\`\`\`python
def normalize(text):
    if text is None:
        return ""
    text = unicode_clean(str(text))
    text = punctuation_clean(text)
    return basic_clean(text)
\`\`\`

Converting with str() protects against numbers sneaking in from a spreadsheet, and returning an empty string for None keeps later code simple.

## Keep the original next to the clean version

The biggest lesson I learned: never overwrite the original value. I store both.

\`\`\`python
records = [{"raw": name, "key": normalize(name)} for name in names]
\`\`\`

The normalized key is for matching. The raw value is for showing people and for debugging when a match looks wrong. If I only keep the cleaned text, I cannot explain to anyone why two rows were treated as the same.

## Check what collapsed together

Normalization can be too aggressive. Two genuinely different names might end up with the same key. A quick check catches that.

\`\`\`python
from collections import defaultdict

groups = defaultdict(set)
for r in records:
    groups[r["key"]].add(r["raw"])

for key, raws in groups.items():
    if len(raws) > 1:
        print(key, sorted(raws))
\`\`\`

I read through that output once before trusting the results. Most groups are exactly what I wanted. Every so often one reveals a rule that went too far, and I adjust the cleaner rather than patching the data by hand.

## Test the cleaner with real examples

Because the cleaner is a plain function, it is easy to test.

\`\`\`python
def test_normalize():
    assert normalize("  Joe’s  Barber Shop ") == "joes barber shop"
    assert normalize("SMITH & SONS") == normalize("Smith and Sons")
    assert normalize("ＡBC") == "abc"
    assert normalize(None) == ""
\`\`\`

Every time a messy value surprises me, it becomes a new test case. The function gets a little smarter, and I never debug the same problem twice.

## What I would tell someone starting out

Most matching problems are cleaning problems in disguise. Before reaching for fuzzy matching libraries or similarity scores, normalize whitespace, case, Unicode and punctuation, keep the original text, and look at what collapsed together. That small routine fixes the majority of mismatches I see, and it keeps the remaining hard cases visible instead of hidden.
`,"../content/posts/python-context-managers-cleanup.md":`---
title: How I Use Python Context Managers So My Scripts Clean Up After Themselves
date: 2026-12-23
excerpt: How I use the with statement, contextlib.contextmanager, closing, suppress and ExitStack so files, database connections and lock files get cleaned up even when a Python script crashes, plus the pytest checks that prove it.
---
Most of my small Python scripts touch something that needs cleaning up afterward: a file, a database connection, a lock file that says a job is running. For a long time I handled that with try and finally blocks scattered everywhere, and every so often I forgot one. A script would crash halfway through and leave a file open or a lock file sitting on disk, and the next run would refuse to start. Context managers fixed that for me. They are the thing behind the \`with\` statement, and once I started writing my own, my scripts got shorter and much harder to leave in a broken state.

## The with statement you already use

Everyone meets context managers through files:

\`\`\`python
with open("report.csv", newline="") as f:
    rows = f.readlines()
\`\`\`

The point is not that it saves a line. The point is that the file is closed when the block ends, no matter how it ends. A normal finish, an exception, an early return: the cleanup still runs. That guarantee is what I wanted everywhere else in my scripts.

## A gotcha with sqlite3

This one surprised me. A sqlite3 connection works with \`with\`, so I assumed it closed the connection. It does not. Using the connection as a context manager wraps a transaction: it commits if the block succeeds and rolls back if it raises. The connection stays open.

\`\`\`python
import sqlite3
from contextlib import closing

with closing(sqlite3.connect("jobs.db")) as conn:
    with conn:
        conn.execute(
            "UPDATE jobs SET status = ? WHERE id = ?",
            ("done", 7),
        )
\`\`\`

The outer \`closing\` closes the connection. The inner \`with conn\` handles commit or rollback. I keep both, and I write them in that order every time so I never have to think about it.

## Writing my own with contextmanager

The easiest way to build a context manager is the \`contextmanager\` decorator from contextlib. Everything before \`yield\` is setup, everything after it is cleanup, and wrapping the \`yield\` in try and finally makes sure the cleanup runs even when the block fails.

Here is one I use for scheduled jobs. It writes a marker file while the job runs and refuses to start if the marker is already there, so two copies of the same job never overlap:

\`\`\`python
from contextlib import contextmanager
from pathlib import Path

@contextmanager
def run_marker(path):
    marker = Path(path)
    if marker.exists():
        raise RuntimeError(f"{marker} exists, another run may be active")
    marker.write_text("running")
    try:
        yield marker
    finally:
        marker.unlink(missing_ok=True)

with run_marker("nightly_export.lock"):
    print("exporting...")
\`\`\`

Before this, my lock logic lived at the top and bottom of every script, and a crash in the middle meant a stale lock that I had to delete by hand. Now the cleanup sits right next to the setup, in one place, and it runs every time.

## Suppressing only the error I expect

Sometimes the right response to an error really is to ignore it, like deleting a temp file that may already be gone. I used to write a try block with a bare \`except: pass\`, which also swallowed real bugs. \`contextlib.suppress\` names the exact exception I expect and nothing else:

\`\`\`python
import os
from contextlib import suppress

with suppress(FileNotFoundError):
    os.remove("old_output.tmp")
\`\`\`

If something else goes wrong, like a permission error, it still raises. That is the behavior I want: quiet about the expected case, loud about everything else.

## Opening a variable number of files with ExitStack

Nesting \`with\` blocks works when I know how many resources I have. When the number comes from a list, \`ExitStack\` collects them and closes all of them at the end, even if opening the third file fails after the first two succeeded:

\`\`\`python
from contextlib import ExitStack

paths = ["jan.csv", "feb.csv", "mar.csv"]

with ExitStack() as stack:
    files = [stack.enter_context(open(p, newline="")) for p in paths]
    for f in files:
        print(f.name, f.readline().strip())
\`\`\`

I use this when merging monthly exports. Without it, I had a loop that opened files and a second loop that closed them, and an error in between leaked whatever was already open.

## Testing that cleanup really happens

A context manager only earns its place if the cleanup works when things go wrong, so that is the case I test. With pytest, the \`tmp_path\` fixture gives me a throwaway folder:

\`\`\`python
import pytest

def test_marker_removed_after_error(tmp_path):
    marker = tmp_path / "job.lock"
    with pytest.raises(ValueError):
        with run_marker(marker):
            raise ValueError("simulated failure")
    assert not marker.exists()

def test_second_run_is_blocked(tmp_path):
    marker = tmp_path / "job.lock"
    with run_marker(marker):
        with pytest.raises(RuntimeError):
            with run_marker(marker):
                pass
\`\`\`

The first test proves the marker is removed even when the job fails. The second proves two runs cannot overlap. Those two behaviors are the whole reason the context manager exists, so they are the two things I check.

## What I took away

The lesson for me was simple: if something needs to be undone, put the undo right next to the do, and let \`with\` guarantee it runs. Files, connections, lock files and temporary changes all fit that pattern. My scripts now have fewer try blocks, fewer leftover files after a crash, and cleanup logic I can test in a few lines.
`,"../content/posts/python-counter-defaultdict.md":`---
title: Counting Things Fast with Python's Counter and defaultdict
date: 2026-11-17
excerpt: Most everyday data questions are counting questions. Here is how I use two small tools from the Python standard library, Counter and defaultdict, to replace hand built pivot tables with short scripts that clean, count, group and sum CSV exports.
---
A lot of the questions I get asked about data are counting questions. How many stops went to each town last week? Which part numbers show up most often on the scrap report? How many rows in this export are missing an email address? In my years running delivery and logistics operations, and later managing production with ERP and SAP exports, I answered those questions in spreadsheets with pivot tables. Today I answer most of them with a few lines of Python, and two tools from the standard library do almost all of the work: Counter and defaultdict.

This post walks through how I use both, with code you can paste into a script and run.

## The problem with counting by hand in a dict

The first version everyone writes looks like this:

\`\`\`python
counts = {}
for town in towns:
    if town in counts:
        counts[town] += 1
    else:
        counts[town] = 1
\`\`\`

It works, but the if and else are noise, and the noise grows once you start grouping things into lists instead of counting them. The collections module removes it.

## Counter: tallies in one line

\`\`\`python
from collections import Counter

towns = ["New Haven", "Bridgeport", "New Haven", "Hamden", "New Haven", "Bridgeport"]
counts = Counter(towns)

print(counts)
# Counter({'New Haven': 3, 'Bridgeport': 2, 'Hamden': 1})

print(counts.most_common(2))
# [('New Haven', 3), ('Bridgeport', 2)]
\`\`\`

most_common is the method I use most. It returns pairs sorted from highest to lowest, which is exactly the shape you want for a quick report.

A few other things Counter does that save time:

* Missing keys return 0 instead of raising KeyError, so counts["Stamford"] is simply 0.
* You can keep adding as you go with counts.update(more_towns).
* Two counters can be added together, which is handy when you process one file per day and want a weekly total: week = monday + tuesday + wednesday.
* counts.total() (Python 3.10 and newer) or sum(counts.values()) gives you the grand total.

## Counting from a CSV file

Most of my real input is a CSV export. Here is the pattern I reach for:

\`\`\`python
import csv
from collections import Counter

def count_column(path, column):
    counts = Counter()
    with open(path, newline="", encoding="utf8") as f:
        for row in csv.DictReader(f):
            value = (row.get(column) or "").strip()
            counts[value or "(blank)"] += 1
    return counts

if __name__ == "__main__":
    result = count_column("stops.csv", "town")
    for town, n in result.most_common():
        print(f"{town:20} {n}")
\`\`\`

Two details matter here. First, I strip whitespace, because "New Haven" and "New Haven " will otherwise be counted as two different towns. Second, I label empty values as "(blank)" so they show up in the report instead of hiding. The count of blanks is often the most useful number in the whole output, because it tells you how much of the data you cannot trust yet.

If capitalization is inconsistent, normalize it too, for example with value.title() for town names or value.upper() for part numbers.

## defaultdict: grouping instead of counting

Sometimes I do not want a number. I want the actual rows grouped by a key. That is where defaultdict comes in.

\`\`\`python
import csv
from collections import defaultdict

def group_rows(path, column):
    groups = defaultdict(list)
    with open(path, newline="", encoding="utf8") as f:
        for row in csv.DictReader(f):
            key = (row.get(column) or "").strip() or "(blank)"
            groups[key].append(row)
    return groups

groups = group_rows("stops.csv", "town")
for town, rows in sorted(groups.items()):
    print(town, len(rows))
\`\`\`

defaultdict(list) creates an empty list the first time you touch a new key, so append always works. Other factories are just as useful:

* defaultdict(int) behaves like a simple counter.
* defaultdict(set) collects unique values, for example every driver who served a given town, or every customer who ordered a given part.
* defaultdict(float) is good for summing amounts, like total weight or total hours per category.

Here is the sum pattern, which replaces a lot of pivot tables:

\`\`\`python
from collections import defaultdict

totals = defaultdict(float)
for row in rows:
    totals[row["category"]] += float(row["hours"] or 0)
\`\`\`

## Picking the right one

My rule of thumb is simple. If the answer to the question is a number per key, use Counter. If the answer is a list, a set, or a sum per key, use defaultdict with the matching factory. If you need both, group first with defaultdict and then count with len(), or build a Counter from one field of each group.

## Mistakes I made early on

* Counting before cleaning. Normalize whitespace and case first, or your top ten list will contain duplicates.
* Forgetting that defaultdict creates keys when you read them. Looking up groups["Stamford"] quietly adds an empty Stamford entry. Use "Stamford" in groups or groups.get("Stamford") when you only want to look.
* Printing a giant dict. Use most_common(10) or sort the items so the output reads like a report, not a dump.
* Converting numbers too late. Turn strings into int or float as you read each row, and decide up front what a blank should mean.

## Why this matters

None of this is fancy, and that is the point. When I moved from logistics and manufacturing into software and AI evaluation work, the skills that paid off first were the small, boring ones: reading a file correctly, cleaning values, and summarizing them in a way someone else can check. Counter and defaultdict are two of the smallest tools in Python, and they answer a surprising share of everyday data questions in under twenty lines.

If you have a spreadsheet you pivot by hand every week, try rewriting that one report as a script. It is a good first automation project, and you will reuse the pattern constantly.
`,"../content/posts/python-dataclasses-for-small-scripts.md":`---
title: How Python Dataclasses Keep My Small Scripts Organized
date: 2026-11-11
excerpt: Plain dictionaries let typos and wrong types slip through until a script is deep into a run. Here is how I use Python dataclasses, __post_init__ checks and frozen settings to catch problems at the door.
---
Most of the Python I write is small. A script that cleans a CSV export, a tool that checks a folder of files, a helper that scores a batch of AI outputs against a rubric. For a long time those scripts passed data around as plain dictionaries. That worked until it did not. A typo in a key name, or a field that was a string in one place and a number in another, and suddenly I was debugging something that should never have been a bug.

Dataclasses fixed most of that for me. They have been in the standard library since Python 3.7, so there is nothing to install, and they turn a loose bag of keys into a small, named, typed record. Here is how I use them and why.

## The problem with dictionaries everywhere

A dictionary accepts anything you put in it, and it only complains when you read a key that is not there.

\`\`\`python
job = {"name": "weekly_report", "retries": "3", "enabled": True}

if job["retires"] > 0:
    print("will retry")
\`\`\`

There are two bugs here. The key is misspelled, so this raises a KeyError, but only when that line finally runs, which might be deep into a long job. And retries is the string "3", not the number 3, so even with the right key the comparison fails. Nothing warned me when the dictionary was created.

## A first dataclass

\`\`\`python
from dataclasses import dataclass

@dataclass
class Job:
    name: str
    retries: int = 3
    enabled: bool = True

job = Job(name="weekly_report")
print(job)
# Job(name='weekly_report', retries=3, enabled=True)
\`\`\`

The decorator writes the __init__, a readable __repr__ and equality comparison for you. My editor now autocompletes job.retries, and if I type job.retires the editor flags it before I run anything. Two records with the same values compare equal, which makes tests simple to write.

## Type hints are not enforcement, so I add __post_init__

One thing surprised me early on. The annotations are documentation, not conversion. Job(name="x", retries="3") happily stores the string. So I validate and convert in __post_init__, which runs right after the generated __init__:

\`\`\`python
from dataclasses import dataclass

@dataclass
class Job:
    name: str
    retries: int = 3
    enabled: bool = True

    def __post_init__(self):
        self.retries = int(self.retries)
        if self.retries < 0:
            raise ValueError(f"retries must be zero or more, got {self.retries}")
        if not self.name.strip():
            raise ValueError("name cannot be blank")
\`\`\`

Now bad data fails at the moment it enters the program, with a message that says exactly what is wrong. Years of production and logistics work taught me the same thing about physical parts: the cheapest place to catch a bad part is at receiving, not after it has been built into ten other things.

## Loading records from a CSV

This is the pattern I reach for most. Each row becomes a record, and rows that do not fit get collected with their line number instead of crashing the whole run.

\`\`\`python
import csv
from dataclasses import dataclass

@dataclass
class Row:
    sku: str
    qty: int
    price: float

    def __post_init__(self):
        self.qty = int(self.qty)
        self.price = float(self.price)

def load_rows(path):
    good, bad = [], []
    with open(path, newline="") as f:
        for line_no, raw in enumerate(csv.DictReader(f), start=2):
            try:
                good.append(Row(**raw))
            except (TypeError, ValueError) as err:
                bad.append((line_no, err))
    return good, bad
\`\`\`

If the file has an extra or missing column, Row(**raw) raises a TypeError. If a quantity says "ten", int() raises a ValueError. Either way the row lands in bad with its line number, and I can print a short report at the end instead of guessing which of thousands of rows broke things.

## Frozen dataclasses for settings

Settings should not change halfway through a run. Passing frozen=True makes any assignment raise an error:

\`\`\`python
from dataclasses import dataclass

@dataclass(frozen=True)
class Settings:
    input_dir: str
    output_dir: str
    dry_run: bool = True
    skip_ext: tuple = (".tmp", ".bak")
\`\`\`

If some function tries settings.dry_run = False, Python raises FrozenInstanceError right there. I like that a dry run stays a dry run unless I change it on purpose where the settings are built.

## Watch out for mutable defaults

Writing items: list = [] inside a dataclass raises a ValueError when the class is defined. That is Python protecting you from every instance sharing one list. Use field instead:

\`\`\`python
from dataclasses import dataclass, field

@dataclass
class Batch:
    label: str
    items: list = field(default_factory=list)
\`\`\`

## Turning records back into plain data

When I need JSON for a log file or an API call, asdict converts a record, including nested dataclasses, back into dictionaries:

\`\`\`python
import json
from dataclasses import asdict

job = Job(name="weekly_report", retries=2)
print(json.dumps(asdict(job), indent=2))
\`\`\`

## When I skip them

For a five line throwaway script, a dictionary is fine. For deeply nested input from an outside API where I want strict validation and detailed error messages, a dedicated validation library can be a better fit. Dataclasses sit in the middle, and most of my everyday scripts live in that middle.

## What I took away

* Give every record a name and a shape, and let the editor catch typos for you.
* Annotations do not convert values, so validate in __post_init__.
* Collect bad rows with line numbers instead of crashing on the first one.
* Freeze settings so they cannot drift during a run.
* Use field(default_factory=list) for list and dict defaults.

Small habits like these are what keep a quick script from turning into a weekend of debugging.
`,"../content/posts/python-deque-recent-history.md":`---
title: How I Use Python's deque to Keep Recent History and Rolling Averages
date: 2026-12-24
excerpt: How I use collections.deque with maxlen to keep the last few readings, spot repeated failures, compute a rolling average, read the end of a log file and run a simple first in, first out work queue in small Python scripts.
---
A lot of my small Python scripts only care about the recent past. The last five checks of a web page. The last twenty lines of a log. The last few values a sensor or an export reported. For a long time I kept that history in a plain list and trimmed it by hand, which meant slicing, off by one mistakes and the occasional list that quietly grew forever. Then I started using \`deque\` from the collections module, and most of that trimming code disappeared.

## Why not just a list

A list is great for adding and removing items at the end. It is slow at the front. Calling \`pop(0)\` on a list moves every remaining item over by one, so a queue built on a list gets slower as it grows. A deque (pronounced "deck") is built for both ends. Adding or removing at either end takes the same small amount of time no matter how long it is.

\`\`\`python
from collections import deque

jobs = deque()
jobs.append("export_orders")
jobs.append("send_summary")
jobs.appendleft("refresh_cache")

print(jobs.popleft())  # refresh_cache
print(jobs.pop())      # send_summary
\`\`\`

## maxlen does the trimming for me

The feature I use most is \`maxlen\`. Give a deque a maximum length and it keeps only that many items. When it is full and I append a new one, the oldest falls off the other end automatically.

\`\`\`python
recent = deque(maxlen=3)
for value in [10, 20, 30, 40, 50]:
    recent.append(value)

print(recent)  # deque([30, 40, 50], maxlen=3)
\`\`\`

No slicing, no length checks, no list that grows without limit because I forgot to trim it in one branch of an if statement.

## Spotting repeated failures

Here is a pattern I use for a script that checks whether a page responds. One failed check is often noise. Three in a row is worth acting on. A deque with \`maxlen=3\` holds exactly the evidence I need:

\`\`\`python
from collections import deque

checks = deque(maxlen=3)

def record_check(ok):
    checks.append(ok)
    full = len(checks) == checks.maxlen
    if full and not any(checks):
        print("three failed checks in a row")

for result in [True, False, False, False, True]:
    record_check(result)
\`\`\`

The rule reads almost like the sentence I would say out loud: the window is full and nothing in it succeeded. When a good check comes in, it pushes the oldest failure out and the alert condition clears on its own.

## A rolling average without bookkeeping

The same idea gives me a rolling average, which smooths out jumpy numbers like daily counts or response times:

\`\`\`python
from collections import deque

class RollingAverage:
    def __init__(self, size):
        self.window = deque(maxlen=size)

    def add(self, value):
        self.window.append(value)
        return sum(self.window) / len(self.window)

avg = RollingAverage(7)
for count in [12, 15, 9, 20, 18, 11, 14, 30]:
    print(round(avg.add(count), 1))
\`\`\`

For windows of a few dozen items, recomputing the sum each time is plenty fast, and it keeps the code obviously correct. If the window were thousands of items long I would keep a running total instead, but I have not needed that in a small script yet.

## Reading the end of a big log file

This one feels like a magic trick the first time. A deque accepts any iterable, and a file is an iterable of lines. Combine that with \`maxlen\` and I get the last lines of a file without loading the whole thing into a list:

\`\`\`python
from collections import deque

with open("app.log", encoding="utf8") as f:
    last_lines = deque(f, maxlen=20)

for line in last_lines:
    print(line.rstrip())
\`\`\`

Python still reads every line, but it only keeps twenty of them in memory at once. When I want the tail of a log from inside a script, this is the two line version.

## A simple work queue

When a script has a list of tasks that can add more tasks, like following links or processing folders that contain folders, I use a deque as a first in, first out queue:

\`\`\`python
from collections import deque
from pathlib import Path

todo = deque([Path("exports")])
while todo:
    folder = todo.popleft()
    for item in folder.iterdir():
        if item.is_dir():
            todo.append(item)
        else:
            print(item)
\`\`\`

Taking from the left and adding on the right means folders are handled in the order they were found. Switching \`popleft\` to \`pop\` turns it into a stack and changes the order to depth first, which is a handy one word change when I want it.

## Testing the behavior I rely on

The behavior that matters is that old items drop off and the alert logic follows the window, so that is what I test with pytest:

\`\`\`python
from collections import deque

def test_maxlen_drops_oldest():
    d = deque([1, 2, 3], maxlen=3)
    d.append(4)
    assert list(d) == [2, 3, 4]

def test_rolling_average():
    avg = RollingAverage(2)
    avg.add(10)
    assert avg.add(20) == 15
    assert avg.add(40) == 30
\`\`\`

## When I reach for something else

A deque is quick at the ends and slow in the middle, so if I need to look up items by position a lot, a list is still the better fit. If several threads share a queue, I use \`queue.Queue\`, which handles the locking. For everything else, recent history, rolling numbers, the end of a file and simple work queues, \`deque\` with \`maxlen\` has replaced a surprising amount of code I used to write by hand.
`,"../content/posts/python-difflib-near-duplicate-names.md":`---
title: How I Use Python's difflib to Catch Near Duplicate Names
date: 2026-12-19
excerpt: A practical guide to finding near duplicate names in messy lists with Python's built in difflib module, using SequenceMatcher, get_close_matches, a sensible threshold and a human review step. Written by Tony Cantave, a Connecticut software developer.
---
Every list that people type by hand ends up with the same business entered three ways. "Joe's Barber Shop", "Joes Barbershop" and "joe's barber shop " look like three customers to a script, but they are one shop. When I build lists of local businesses, or clean data for AI evaluation samples, I want to catch those before they turn into double counts.

Python ships with a module for this called \`difflib\`. No install, no API key, and it is good enough for lists of a few thousand names. Here is how I use it.

## Normalize first, compare second

Fuzzy matching works much better on cleaned text. Before comparing anything, I lowercase, drop punctuation and collapse extra spaces.

\`\`\`python
def normalize(name):
    kept = "".join(ch for ch in name.lower() if ch.isalnum() or ch == " ")
    return " ".join(kept.split())
\`\`\`

After this, "joe's barber shop " becomes "joes barber shop", which now matches "Joe's Barber Shop" exactly. Normalizing catches a surprising share of duplicates on its own, and it is easy to test.

## SequenceMatcher gives a similarity score

For the rest, \`difflib.SequenceMatcher\` compares two strings and returns a ratio between 0 and 1. A ratio of 1.0 means identical.

\`\`\`python
from difflib import SequenceMatcher

def similarity(a, b):
    return SequenceMatcher(None, normalize(a), normalize(b)).ratio()

print(round(similarity("Joes Barbershop", "Joe's Barber Shop"), 2))  # 0.97
\`\`\`

The first argument, \`None\`, is an optional function that marks characters as junk to ignore. I leave it as \`None\` and do my cleaning in \`normalize\` instead, because a separate function is easier to read and test.

## Finding pairs in a whole list

To check a list against itself, I compare every pair once with \`itertools.combinations\` and keep the pairs above a threshold.

\`\`\`python
from itertools import combinations

def near_duplicates(names, threshold=0.85):
    pairs = []
    for a, b in combinations(names, 2):
        score = similarity(a, b)
        if score >= threshold:
            pairs.append((round(score, 2), a, b))
    return sorted(pairs, reverse=True)
\`\`\`

Comparing every pair grows fast: 1,000 names is about 500,000 comparisons. That is still fine for a few thousand names. For bigger lists I split the names into groups first, for example by town, and only compare inside each group.

\`SequenceMatcher\` also has \`quick_ratio()\` and \`real_quick_ratio()\`. They are cheap upper bounds on the real ratio, so if either one is already below the threshold, the full ratio can only be lower and I can skip it.

\`\`\`python
def similarity_fast(a, b, threshold):
    m = SequenceMatcher(None, normalize(a), normalize(b))
    if m.real_quick_ratio() < threshold or m.quick_ratio() < threshold:
        return 0.0
    return m.ratio()
\`\`\`

On a list with mostly unrelated names, this skips most of the expensive work.

## get_close_matches for lookups

When I already have a clean master list and one new messy entry, \`get_close_matches\` is the shortcut.

\`\`\`python
from difflib import get_close_matches

master = ["joes barber shop", "main street laundromat", "elm city deli"]
query = normalize("Main St Laundromat")
print(get_close_matches(query, master, n=3, cutoff=0.6))
# ['main street laundromat']
\`\`\`

It returns up to \`n\` matches, best first, and only those scoring at least \`cutoff\`. It does not normalize anything for you, so I clean the query and the master list the same way before calling it.

## Picking a threshold

There is no universal right number, so I pick it by reading real pairs. I run \`near_duplicates\` with a low threshold like 0.7, print the pairs from highest score to lowest, and read down until the matches stop being real duplicates. That is where the threshold goes. For business names it usually lands around 0.85 or 0.9.

Short strings are the trap. "Deli" and "Dell" score 0.75 even though they are different words, because one changed letter is a big share of a four letter name. For very short names I either require a higher score or only accept exact matches after normalizing.

## Keep a person in the loop

I never let the script merge records on its own. It writes the candidate pairs to a CSV with the score, and I mark each one as the same or different.

\`\`\`python
import csv

def write_review_file(pairs, path):
    with open(path, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["score", "name_a", "name_b", "same"])
        for score, a, b in pairs:
            writer.writerow([score, a, b, ""])
\`\`\`

That habit comes from AI evaluation work. A score is a signal that helps a reviewer decide faster, not the decision itself. Two names can score 0.95 and still be two different businesses on two different streets.

## The short version

Normalize text before comparing it, use \`SequenceMatcher.ratio()\` for pairs, use \`get_close_matches\` to look up one entry against a clean list, pick the threshold by reading real results, and send the matches to a review file instead of merging automatically. All of it comes with Python, and it handles the messy lists most small projects actually have.
`,"../content/posts/python-enumerate-zip-cleaner-loops.md":`---
title: How Python's enumerate and zip Cleaned Up My Loops
date: 2026-11-23
excerpt: Practical Python examples of enumerate and zip for numbering rows, pairing lists, and catching length mismatches with strict=True, from a Connecticut software developer.
---
When I started writing Python for real work, a lot of my loops looked like this:

\`\`\`python
stops = ["Depot", "Main St", "Elm St", "Harbor Rd"]
for i in range(len(stops)):
    print(i, stops[i])
\`\`\`

It works. It is also the kind of code that hides bugs. You are managing an index by hand, and every time you write stops[i] you are trusting that i is valid for that list. Two built in functions, enumerate and zip, removed most of that from my scripts. Here is how I use them now.

## enumerate: when you need the item and its position

enumerate hands you the position and the item together, so you never touch the index directly.

\`\`\`python
for number, stop in enumerate(stops, start=1):
    print(f"Stop {number}: {stop}")
\`\`\`

The start=1 argument matters more than it looks. People count from 1. When I print a report or a validation message, "row 1" should mean the first row a person sees, not row zero.

That is exactly where I use it most: reporting problems in data files.

\`\`\`python
import csv

with open("orders.csv", newline="") as f:
    reader = csv.DictReader(f)
    for line_number, row in enumerate(reader, start=2):
        if not row["order_id"].strip():
            print(f"Line {line_number}: missing order_id")
\`\`\`

I start at 2 because line 1 of the file is the header. Now the message points to the exact line someone will see when they open the file in a spreadsheet. That small detail saves a lot of back and forth.

## zip: walking two lists side by side

zip pairs items from two or more iterables, position by position.

\`\`\`python
names = ["Line A", "Line B", "Line C"]
planned = [120, 95, 140]
actual = [118, 101, 140]

for name, plan, done in zip(names, planned, actual):
    status = "on target" if done >= plan else "short"
    print(f"{name}: planned {plan}, actual {done}, {status}")
\`\`\`

Compare that to the index version, where you write planned[i] and actual[i] and hope the three lists line up. With zip, the pairing is the whole point of the line, so it reads like what it does.

zip also builds dictionaries quickly:

\`\`\`python
headers = ["sku", "qty", "bin"]
values = ["A100", "12", "B4"]
record = dict(zip(headers, values))
# {'sku': 'A100', 'qty': '12', 'bin': 'B4'}
\`\`\`

## The trap: zip stops at the shortest list

This is the one that bit me. If the lists are different lengths, zip quietly stops when the shortest one runs out. No error, no warning. If one export is missing a row, you lose data silently.

Since Python 3.10 there is a fix:

\`\`\`python
for name, plan in zip(names, planned, strict=True):
    print(name, plan)
\`\`\`

With strict=True, a length mismatch raises a ValueError instead of being ignored. I now use it by default whenever the lists are supposed to match. If they do not, I want the script to stop and tell me, not hand me a report that looks complete but is not.

When different lengths are expected and I want to see every item, itertools.zip_longest fills the gaps:

\`\`\`python
from itertools import zip_longest

for a, b in zip_longest(["x", "y", "z"], ["x", "y"], fillvalue="(missing)"):
    print(a, b)
\`\`\`

## Putting them together

The two combine well. Here I compare two columns and report mismatches with human friendly row numbers:

\`\`\`python
expected = ["A100", "A101", "A102", "A103"]
scanned = ["A100", "A101", "A120", "A103"]

pairs = zip(expected, scanned, strict=True)
for row, (want, got) in enumerate(pairs, start=1):
    if want != got:
        print(f"Row {row}: expected {want}, scanned {got}")
\`\`\`

Output:

\`\`\`
Row 3: expected A102, scanned A120
\`\`\`

A few lines of logic, no manual index, and it fails loudly if the lists do not match in length.

## Why this matters to me

I spent years in production and logistics work before moving into software, and in that world the costly mistakes were rarely dramatic. They were quiet: a count that was off by one, a row that got skipped, a label matched to the wrong order. Python loops can have the same kind of quiet mistakes. enumerate keeps the numbering honest, zip keeps the pairing honest, and strict=True makes sure nothing gets dropped without me knowing.

If you still write for i in range(len(items)), try rewriting one loop with these. The code gets shorter, and more importantly, it gets harder to get wrong.
`,"../content/posts/python-error-handling-small-scripts.md":`---
title: How I Handle Errors in Small Python Scripts Without Hiding Bugs
date: 2026-11-27
excerpt: Practical Python error handling patterns for small scripts, from narrow except clauses to logging tracebacks and exit codes, written by a Connecticut software developer who has seen what silent failures cost.
---
When I ran production with ERP and SAP integration, the worst problems were never the ones that stopped the line. A machine that faulted loudly got fixed in minutes. The expensive problems were the quiet ones: a sync job that failed overnight, logged nothing useful, and left inventory counts wrong until someone noticed days later.

I think about that every time I write a try block in Python. Error handling in a small script has one job. When something goes wrong, the script should fail in a way a person can understand and fix quickly. Here are the patterns I actually use.

## Catch the narrowest exception you can

The most common mistake I see, and one I made for years, is the bare except:

\`\`\`python
try:
    stops = int(row["stops"])
except:
    stops = 0
\`\`\`

This catches everything, including a typo in a variable name and even the KeyboardInterrupt you get from pressing Ctrl+C. A missing column and a bad number both quietly become zero, and the report looks fine when it is wrong.

Name the exceptions you expect and handle each one on purpose:

\`\`\`python
def read_stops(row, line_no):
    try:
        return int(row["stops"])
    except KeyError:
        raise SystemExit("Input file has no 'stops' column")
    except ValueError:
        print(f"Line {line_no}: {row['stops']!r} is not a number, using 0")
        return 0
\`\`\`

A missing column now stops the script with a clear message. A bad value is handled, but it is also reported, so nobody is surprised later.

## Keep the try block small

Only wrap the line that can actually raise the error you are catching.

\`\`\`python
# Too broad
try:
    data = load(path)
    cleaned = clean(data)
    write_report(cleaned)
except FileNotFoundError:
    print("Input file not found")
\`\`\`

If write_report fails because a template file is missing, this message blames the input file and sends you looking in the wrong place. Narrow it:

\`\`\`python
try:
    data = load(path)
except FileNotFoundError:
    raise SystemExit(f"Input file not found: {path}")

cleaned = clean(data)
write_report(cleaned)
\`\`\`

Now any other failure surfaces with its own traceback, pointing at the real line.

## Use else and finally for cleanup

Python's try statement has two clauses people often skip:

\`\`\`python
import sqlite3

conn = sqlite3.connect("runs.db")
try:
    conn.execute("INSERT INTO runs (status) VALUES (?)", ("ok",))
except sqlite3.IntegrityError as err:
    conn.rollback()
    print(f"Insert rejected: {err}")
else:
    conn.commit()
finally:
    conn.close()
\`\`\`

The else block runs only when nothing failed, so the commit happens only on success. The finally block always runs, so the connection closes either way. For files, a with block handles the cleanup for you and is usually the cleaner choice.

## Add context when you raise again

Sometimes a low level error needs a higher level explanation. Wrap it, and keep the original attached with from:

\`\`\`python
class ConfigError(Exception):
    pass

def read_port(settings):
    try:
        return int(settings["port"])
    except (KeyError, ValueError) as err:
        raise ConfigError("settings need a whole number 'port' value") from err
\`\`\`

The person reading the traceback sees both the plain English message and the original KeyError or ValueError underneath it.

## Log the traceback, not just the message

For anything that runs unattended, such as a scheduled job, the log is the only witness. A one line message is rarely enough.

\`\`\`python
import logging

logging.basicConfig(filename="sync.log", level=logging.INFO)
log = logging.getLogger(__name__)

try:
    sync_inventory()
except Exception:
    log.exception("Inventory sync failed")
    raise
\`\`\`

The log.exception call records the full traceback. The bare raise afterward matters just as much: the script still exits with a failure status, so cron or whatever scheduler runs it can notice. Catching the broad Exception class is acceptable here only because nothing is swallowed.

## Collect row errors instead of stopping at the first one

When processing a file of records, stopping at the first bad row is frustrating. Fix one line, run it again, hit the next one. I collect the problems and report them together:

\`\`\`python
errors = []
good = []

for line_no, row in enumerate(rows, start=2):
    try:
        good.append(parse_row(row))
    except ValueError as err:
        errors.append(f"Line {line_no}: {err}")

print(f"{len(good)} rows loaded, {len(errors)} rejected")
for message in errors[:20]:
    print(message)
\`\`\`

Starting the count at 2 makes the line numbers match the file when line 1 is a header. Printing only the first twenty keeps a badly broken file from flooding the screen.

## Exit with a meaningful status

A script that prints an error but exits with status 0 tells every other tool that it succeeded.

\`\`\`python
import sys

def main():
    errors = run()
    return 1 if errors else 0

if __name__ == "__main__":
    sys.exit(main())
\`\`\`

Zero means success, anything else means something needs attention. Shell scripts, cron and CI systems all rely on that convention.

## What AI evaluation taught me about this

Part of my work as an AI evaluator is writing and debugging Python samples and reviewing generated code. One pattern shows up again and again: code that wraps everything in a try block with except Exception and pass. It looks robust because it never crashes. In practice it is the opposite, because every failure becomes invisible. When I score that kind of output, swallowed errors count against it. A script that stops with a clear message is more trustworthy than one that always appears to succeed.

## My short checklist

* Catch specific exceptions, never a bare except.
* Keep try blocks around only the lines that can fail.
* Write messages that say what went wrong and where to look.
* Log full tracebacks for anything that runs unattended.
* Raise again or exit with a nonzero status so failures are visible.
* Never write except with pass unless you can explain exactly why in a comment.

None of this takes much code. It just takes deciding, ahead of time, that a failure should be loud and specific. That decision has saved me more hours than any library I have ever installed.
`,"../content/posts/python-even-rotation-no-back-to-back-repeats.md":`---
title: Spreading Repeated Items Evenly in Python Without Back to Back Repeats
date: 2026-12-08
excerpt: How I build a fair rotation in Python that spreads repeated items evenly, avoids back to back repeats, checks itself, and staggers the start point, by a Connecticut software developer and AI evaluator.
---
A problem I keep running into while building screen management software for Local Flyer Ads is a scheduling question that sounds trivial. You have a short list of items, and some of them should appear more often than others. How do you put them in an order that feels fair?

The same problem shows up all over the place: rotating chores, ordering practice questions, cycling through test cases, or deciding which slide comes next on a screen. The obvious answer is wrong in a way that is easy to miss, so here is the approach I use now, with code you can run.

## The obvious version clumps

Say you have three items and you want them to show up three times, twice and once per cycle. I will use made up names for the example:

\`\`\`python
weights = {"bakery": 3, "barbershop": 2, "laundromat": 1}
naive = [name for name, weight in weights.items() for _ in range(weight)]
print(naive)
\`\`\`

\`\`\`text
['bakery', 'bakery', 'bakery', 'barbershop', 'barbershop', 'laundromat']
\`\`\`

The counts are right, but the order is terrible. Anyone watching sees the same thing three times in a row, then the next thing twice in a row. The totals are fair; the experience is not. Shuffling with random.shuffle does not fix it either. Sometimes you get a good order, sometimes you get the same clump, and you cannot predict which.

## A greedy rule that spreads things out

The rule I settled on is simple to say: at each step, pick the item with the most plays left, but never the item you just picked, unless it is the only one left.

\`\`\`python
from collections import Counter

def build_cycle(weights):
    remaining = Counter(weights)
    cycle = []
    last = None
    for _ in range(sum(weights.values())):
        available = sorted(name for name in remaining if remaining[name] > 0)
        choices = [name for name in available if name != last] or available
        pick = max(choices, key=remaining.get)
        cycle.append(pick)
        remaining.subtract([pick])
        last = pick
    return cycle
\`\`\`

A few details are doing real work here.

The available list is sorted by name, and max returns the first item it finds with the highest value. That makes ties break the same way every time, so the same weights always produce the same cycle. Predictable output is much easier to test and to explain to someone else.

The expression with or falls back to the full available list when the only item left is the one just played. Without that fallback the loop would have nothing to pick and crash.

Counter.subtract takes a list and lowers the count of each item in it by one, which keeps the bookkeeping in one readable line.

Running it on the same weights:

\`\`\`python
cycle = build_cycle(weights)
print(cycle)
\`\`\`

\`\`\`text
['bakery', 'barbershop', 'bakery', 'barbershop', 'bakery', 'laundromat']
\`\`\`

Same counts, no repeats in a row.

## Check the wrap around, not just the middle

A rotation loops. When it reaches the end it starts over, so the last item and the first item are neighbors too. I lost time on this once: a cycle looked perfect on paper, but the last and first entries were the same, so every loop produced a repeat at the seam.

So the check compares each item with the one after it, including the jump from the end back to the start:

\`\`\`python
def has_back_to_back(cycle):
    following = cycle[1:] + cycle[:1]
    return any(a == b for a, b in zip(cycle, following))

print(has_back_to_back(naive))
print(has_back_to_back(cycle))
print(Counter(cycle) == Counter(weights))
\`\`\`

\`\`\`text
True
False
True
\`\`\`

The last line is the second check I always run: the cycle must contain exactly the counts I asked for. Comparing two Counter objects does that in one line. Rearranging items is the whole job, so the function should never add or lose one.

## Some weights cannot be spread

If one item needs more than half of the slots, no order can avoid repeats. With four of one item and one of another, there are not enough other items to put between them:

\`\`\`python
lopsided = build_cycle({"bakery": 4, "barbershop": 1})
print(lopsided, has_back_to_back(lopsided))
\`\`\`

\`\`\`text
['bakery', 'barbershop', 'bakery', 'bakery', 'bakery'] True
\`\`\`

The function still returns the right counts, and the check tells you honestly that repeats are unavoidable. That is better than a function that quietly pretends everything is fine. In practice it is a signal to change the mix, not the code.

## Staggering the start point

When the same cycle runs in several places, you often do not want them all showing the same item at the same moment. Rotating the starting point fixes that without touching the order:

\`\`\`python
def start_at(cycle, offset):
    offset = offset % len(cycle)
    return cycle[offset:] + cycle[:offset]

print(start_at(cycle, 2))
\`\`\`

\`\`\`text
['bakery', 'barbershop', 'bakery', 'laundromat', 'bakery', 'barbershop']
\`\`\`

Because the cycle passed the wrap around check, every rotation of it passes too. The neighbors are the same; only the starting point moved. The modulo keeps any offset in range, so a number like a screen index can be passed straight in.

## The short version

Do not build a rotation by repeating each item in place, and do not trust a random shuffle to spread things out. Pick the item with the most plays left that was not just played, break ties the same way every time, and then check two things: the counts match what you asked for, and no item sits next to itself, including across the loop. If one item needs more than half the slots, accept that repeats are unavoidable and let the check say so. It is a small function, but it is the difference between a schedule that is fair on paper and one that feels fair to the people watching it.
`,"../content/posts/python-f-strings-readable-reports.md":`---
title: Python f Strings for Readable Reports: How I Format Small Script Output
date: 2026-11-26
excerpt: Practical Python f string patterns for decimals, percentages, aligned columns, dates and quick debugging, from a Connecticut software developer who writes a lot of small reporting scripts.
---
When I ran regional delivery route operations, the most useful thing a script could do at the end of the day was print a summary a tired person could read in five seconds. Stops completed, stops late, routes still open. The data was never the hard part. The hard part was output that lined up, rounded the right way and did not make anyone squint.

I still write a lot of small Python scripts, now for my own projects and for the code samples I write in my AI evaluation work. Almost all of them end with some kind of report. Python f strings handle nearly all of that formatting for me, and the format spec language that rides along with them is worth learning properly. Here are the patterns I actually use.

## The basics

An f string is a string literal with an f in front of it. Anything inside curly braces is evaluated as a Python expression.

\`\`\`python
route = "North"
stops = 42
print(f"Route {route} finished {stops} stops")
\`\`\`

You can put any expression in the braces, including method calls:

\`\`\`python
name = "  new haven  "
print(f"Town: {name.strip().title()}")
\`\`\`

Keep the expressions short. If the braces start holding logic, compute a variable first and drop that in. The string should read like the sentence it prints.

## Numbers: decimals, commas and percentages

This is where f strings save the most time. After the expression, a colon starts the format spec.

\`\`\`python
total = 1234567.891
print(f"{total:,.2f}")    # 1,234,567.89

rate = 0.8734
print(f"{rate:.1%}")      # 87.3%

count = 7
print(f"{count:03d}")     # 007
\`\`\`

A comma adds thousands separators, .2f rounds to two decimals, and % multiplies by 100 and adds the percent sign. I use .1% for on time rates and pass rates because one decimal is enough to see a trend without pretending the data is more precise than it is.

## Lining up columns

A report is much easier to scan when the columns line up. Width and alignment go in the same spec: < for left, > for right, ^ for center. The rows below are made up sample data.

\`\`\`python
rows = [
    ("North", 42, 0.952),
    ("Shoreline", 37, 0.892),
    ("Valley", 51, 0.98),
]

print(f"{'Route':<12}{'Stops':>8}{'On time':>10}")
for route, stops, rate in rows:
    print(f"{route:<12}{stops:>8}{rate:>10.1%}")
\`\`\`

Output:

\`\`\`
Route          Stops   On time
North             42     95.2%
Shoreline         37     89.2%
Valley            51     98.0%
\`\`\`

Text goes left, numbers go right. That one habit makes most console reports readable. You can also choose a fill character, so f"{'':=<30}" prints a divider of thirty equals signs.

## Widths decided at runtime

Sometimes you do not know the widest value until the script runs. You can nest braces inside the spec:

\`\`\`python
width = max(len(r[0]) for r in rows) + 2
for route, stops, rate in rows:
    print(f"{route:<{width}}{stops:>6}")
\`\`\`

## Dates

Datetime objects accept strftime codes directly inside an f string:

\`\`\`python
from datetime import datetime

now = datetime(2026, 11, 26, 14, 5)
print(f"Report run {now:%b %d, %Y at %I:%M %p}")
# Report run Nov 26, 2026 at 02:05 PM
\`\`\`

That removes a separate strftime call and keeps the whole line readable.

## Debugging with the equals sign

Since Python 3.8, adding = after an expression prints both the expression and its value:

\`\`\`python
late = 3
total = 42
print(f"{late=} {total=} {late / total=:.2%}")
# late=3 total=42 late / total=7.14%
\`\`\`

I use this constantly while writing evaluation samples. It is faster than typing labels by hand, and the label never drifts out of sync with the variable name.

## repr versus str

Adding !r shows the repr of a value, which includes quotes and makes hidden whitespace visible:

\`\`\`python
value = "Valley "
print(f"[{value}] vs {value!r}")
# [Valley ] vs 'Valley '
\`\`\`

When a CSV import fails to match a name that looks identical on screen, !r is usually how I find the trailing space that caused it.

## Things I avoid

* Building SQL or shell commands with f strings. Use parameterized queries for SQL and argument lists for subprocess. f strings are for display, not for anything that gets executed.
* Long expressions inside the braces. If I need a comprehension in there, it belongs on its own line.
* Treating float formatting as money math. Rounding for display is fine, but for totals that matter I use Decimal and format the result.

## A tiny report function

Putting it together, here is the shape most of my end of run summaries take:

\`\`\`python
def summary(rows):
    width = max(len(r[0]) for r in rows) + 2
    lines = [f"{'Route':<{width}}{'Stops':>7}{'On time':>10}"]
    lines.append(f"{'':=<{width + 17}}")
    for name, stops, rate in rows:
        lines.append(f"{name:<{width}}{stops:>7,}{rate:>10.1%}")
    total = sum(r[1] for r in rows)
    lines.append(f"{'Total':<{width}}{total:>7,}")
    return "\\n".join(lines)

print(summary(rows))
\`\`\`

It is a dozen lines, it has no dependencies, and anyone can read the output without opening a spreadsheet.

That is the real point for me. Most small scripts are judged by the last ten lines they print. A few minutes spent on formatting turns a script that technically works into one people actually trust and use.
`,"../content/posts/python-find-duplicate-files-hashlib.md":`---
title: Finding Duplicate Files in Python with hashlib and Chunked Reads
date: 2026-12-09
excerpt: A small Python script that finds duplicate files safely by grouping on size, hashing in chunks with hashlib, and reporting before anything is deleted, by a Connecticut software developer and AI evaluator.
---
Every few months I clean up the folders where I keep design exports, photos, downloaded datasets and old project zips. The same file always ends up in three places under three names: final.png, final (1).png and final_copy.png. Sorting by name does not catch it, and opening files one by one is not a plan.

So I wrote a short Python script that finds true duplicates, meaning files with exactly the same bytes, no matter what they are called or where they live. It uses only the standard library, it handles large files without loading them into memory, and it never deletes anything on its own. Here is how it works.

## Why names and dates are not enough

Two files with the same name can be completely different, and two files with different names can be identical. Modified dates change when you copy things between drives. The only reliable test is the content itself. Comparing every file against every other file byte by byte would be painfully slow, though, so the trick is to rule out most files cheaply before doing any real work.

## Step 1: group by size

Files with different sizes cannot be duplicates. Getting a file size is nearly free because the operating system already knows it, so that is the first filter.

\`\`\`python
import os
from collections import defaultdict

def group_by_size(root):
    by_size = defaultdict(list)
    for folder, _dirs, files in os.walk(root):
        for name in files:
            path = os.path.join(folder, name)
            if os.path.islink(path):
                continue
            try:
                size = os.path.getsize(path)
            except OSError:
                continue
            if size > 0:
                by_size[size].append(path)
    return {size: paths for size, paths in by_size.items() if len(paths) > 1}
\`\`\`

Three small decisions matter here. Symbolic links are skipped, because a link and its target are the same file and would always show up as a false duplicate. Files that cannot be read, such as ones locked by another program or blocked by permissions, are skipped instead of crashing the whole run. Empty files are ignored, because every empty file matches every other empty file and that list is noise.

On my folders this first pass alone throws away the large majority of files, since most sizes are unique.

## Step 2: hash in chunks

For files that share a size, I compute a SHA256 hash of their contents. Identical bytes always produce an identical hash. The important part is reading the file in chunks so that a 4 GB video does not need 4 GB of memory.

\`\`\`python
import hashlib

CHUNK = 1024 * 1024  # read 1 MB at a time

def file_hash(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(CHUNK), b""):
            h.update(block)
    return h.hexdigest()

def first_chunk_hash(path, size=64 * 1024):
    with open(path, "rb") as f:
        return hashlib.sha256(f.read(size)).hexdigest()
\`\`\`

The iter call with a sentinel keeps calling f.read until it returns an empty bytes object, which means the end of the file. The second function hashes only the first 64 KB. Two large files with the same size often differ right at the start, so hashing the beginning first avoids reading entire files that were never going to match.

## Step 3: put it together

The search narrows in three passes: same size, then same first chunk, then same full hash.

\`\`\`python
def find_duplicates(root):
    groups = []
    for size, paths in group_by_size(root).items():
        by_head = defaultdict(list)
        for p in paths:
            try:
                by_head[first_chunk_hash(p)].append(p)
            except OSError:
                pass
        for candidates in by_head.values():
            if len(candidates) < 2:
                continue
            by_full = defaultdict(list)
            for p in candidates:
                try:
                    by_full[file_hash(p)].append(p)
                except OSError:
                    pass
            for same in by_full.values():
                if len(same) > 1:
                    groups.append((size, sorted(same)))
    return sorted(groups, reverse=True)
\`\`\`

Sorting the result in reverse puts the biggest files first, which is where the wasted space usually is.

## Report first, delete by hand

The script prints a report and stops. Deleting is a separate decision I make myself.

\`\`\`python
def report(groups):
    wasted = 0
    for size, paths in groups:
        print(f"{size:,} bytes, {len(paths)} copies")
        for p in paths:
            print("    ", p)
        wasted += size * len(paths[1:])
    print(f"Space you could free: {wasted / 1024 / 1024:.1f} MB")

if __name__ == "__main__":
    import sys
    report(find_duplicates(sys.argv[1] if len(sys.argv) > 1 else "."))
\`\`\`

Run it with python find_dupes.py followed by a folder path. The wasted space line counts every copy beyond the first in each group, which is how much you would get back by keeping one of each.

I keep deletion manual on purpose. Sometimes a duplicate is intentional, like a file that a program expects to find in two specific folders. A script cannot know that, and a wrong delete is much worse than a cluttered folder.

## Things I learned the hard way

Hard links look like duplicates but take no extra space, because two names point at the same data on disk. If os.stat shows the same st_ino and st_dev for two paths, they are the same file and deleting one frees nothing.

Network drives and cloud synced folders can be slow to hash. Run the script on a local copy or narrow it to one subfolder first.

SHA256 is more than enough here. Accidental collisions are not a practical concern, and on a modern machine the disk is almost always the bottleneck, not the hash.

## The short version

Do not compare names or dates. Group files by size, hash the first chunk, then hash the whole file in chunks, and only call files duplicates when the full hashes match. Skip links, empty files and unreadable files, print a clear report, and make the delete decision yourself. It is about sixty lines of standard library Python, and it turns a weekend of manual cleanup into a few minutes of reading a list.
`,"../content/posts/python-generators-large-files.md":`---
title: How I Use Python Generators to Process Big Files Without Running Out of Memory
date: 2026-11-20
excerpt: Reading a whole file into a list works until the file gets big. Here is how I chain small Python generators into a pipeline that streams one record at a time, stays easy to test, and keeps memory flat.
---
When I started writing Python scripts for real work, I did what most beginners do: I read the whole file into memory, turned it into a list, and then looped over the list. That works fine for a 200 row CSV. It stops working when a log export or a data dump grows to a few gigabytes and the script either crawls or crashes. The fix that changed how I write file scripts is the generator.

## What a generator actually is

A generator is a function that uses yield instead of return. Each time you ask it for the next value, it runs until the next yield, hands you one item, and pauses. Nothing else is computed until you ask again. That means memory use stays flat no matter how big the input is.

\`\`\`python
def read_lines(path):
    with open(path, encoding="utf8") as f:
        for line in f:
            yield line.rstrip("\\n")
\`\`\`

A file object in Python is already lazy when you loop over it, so this function is mostly a wrapper. The real power shows up when you chain several small generators together.

## Building a pipeline out of small steps

Here is the pattern I use for cleaning a large export. Each step does one job and passes items along to the next.

\`\`\`python
import csv

def read_rows(path):
    with open(path, newline="", encoding="utf8") as f:
        yield from csv.DictReader(f)

def skip_blank(rows):
    for row in rows:
        if any(value.strip() for value in row.values() if value):
            yield row

def normalize(rows):
    for row in rows:
        row["email"] = (row.get("email") or "").strip().lower()
        yield row

def only_valid(rows):
    for row in rows:
        if "@" in row["email"]:
            yield row
\`\`\`

Then I wire the steps together:

\`\`\`python
rows = read_rows("export.csv")
rows = skip_blank(rows)
rows = normalize(rows)
rows = only_valid(rows)

with open("clean.csv", "w", newline="", encoding="utf8") as out:
    writer = None
    for row in rows:
        if writer is None:
            writer = csv.DictWriter(out, fieldnames=row.keys())
            writer.writeheader()
        writer.writerow(row)
\`\`\`

At no point does the whole file sit in memory. One row travels through all four steps, gets written, and then the next row starts. I can process a file far bigger than my laptop's RAM and the memory use barely moves.

## Why I like this for debugging

Each step is a plain function that takes an iterable and returns an iterable, so I can test any of them alone with a short list:

\`\`\`python
sample = [{"email": "  Someone@Example.com "}, {"email": "not an email"}]
print(list(only_valid(normalize(sample))))
\`\`\`

That prints one row with a clean lowercase email. No fixtures, no temp files. When something breaks in a big run, I can feed the bad rows into one step at a time and see exactly where it goes wrong.

## Counting and summarizing without lists

Generator expressions are the one line version of the same idea. If I only need a total, I never build a list:

\`\`\`python
total = sum(1 for _ in only_valid(normalize(read_rows("export.csv"))))
\`\`\`

The same works for adding up a numeric column:

\`\`\`python
amount = sum(float(r["amount"] or 0) for r in read_rows("orders.csv"))
\`\`\`

Notice the parentheses instead of square brackets. Square brackets build the full list first. Parentheses stream it one value at a time.

## Mistakes I made along the way

**Using a generator twice.** A generator can only be consumed once. If you loop over it and then try to loop again, the second loop gets nothing, and Python does not raise an error to warn you. I lost an afternoon to this. If you need two passes, call the generator function again, or, if the data is small, convert it to a list on purpose.

**Closing the file too early.** If you open a file in one function and return a generator that reads from it after the with block ends, you get "I/O operation on closed file". Keeping the with inside the generator, like read_rows above, keeps the file open exactly as long as it is needed.

**Losing the bad row in a long chain.** When a step fails deep in a pipeline, the traceback points at the right line, but the row that caused it is gone. Now I wrap risky conversions in a small step that reports the row number and the bad value, then skips it:

\`\`\`python
def to_float(rows, field):
    for n, row in enumerate(rows, start=1):
        try:
            row[field] = float(row[field])
        except (TypeError, ValueError):
            print(f"row {n}: bad {field} value {row[field]!r}")
            continue
        yield row
\`\`\`

## Why this pattern stuck with me

A lot of my background is in logistics and manufacturing systems, where exports from dispatch tools and ERP systems were large and messy. In my AI evaluation work I also handle batches of samples and scores. In both places the same rule applies: move one record at a time through small steps you can test on their own. Generators make that the default instead of something you have to fight for.

If you write Python scripts that touch files, try rewriting one of them as a chain of three or four generators. The code usually gets shorter and easier to test, and it keeps working when the file gets ten times bigger.
`,"../content/posts/python-heapq-top-items-priority-queue.md":`---
title: How I Use Python's heapq to Pick Top Items and Run a Simple Priority Queue
date: 2026-12-18
excerpt: A practical guide to Python's heapq module for finding the top or bottom items in a list, merging sorted files, and running a small priority queue that never loses track of order. Written by Tony Cantave, a Connecticut software developer.
---
When I ran dispatch for time sensitive deliveries, the question I answered all day was some version of "what goes next?" The most urgent stop, the oldest open job, the three closest drivers. Years later I write scripts that ask the same question about data, and the tool I reach for is the \`heapq\` module in the Python standard library. It is small, fast, and a lot of people never open it.

## What a heap gives you

A heap is a list arranged so the smallest item is always at index 0. It is not fully sorted, which is the point: keeping it in heap order is cheaper than sorting the whole list every time something changes. Adding an item or removing the smallest one takes time proportional to the log of the list size, so a heap of a million items is still quick.

\`\`\`python
import heapq

waits = [42, 7, 19, 3, 25]
heapq.heapify(waits)      # rearranges the list in place
print(waits[0])           # 3, the smallest
print(heapq.heappop(waits))  # 3, and it is removed
heapq.heappush(waits, 1)
print(waits[0])           # 1
\`\`\`

## Top N without sorting everything

The most common way I use \`heapq\` is not as a queue at all. It is \`nlargest\` and \`nsmallest\`, which return the top or bottom items from any iterable.

\`\`\`python
from heapq import nlargest, nsmallest

stops = [
    {"name": "North", "miles": 12.4, "late_min": 0},
    {"name": "Harbor", "miles": 3.1, "late_min": 18},
    {"name": "Mill", "miles": 7.8, "late_min": 5},
    {"name": "Green", "miles": 1.9, "late_min": 0},
]

closest = nsmallest(2, stops, key=lambda s: s["miles"])
latest = nlargest(1, stops, key=lambda s: s["late_min"])
print([s["name"] for s in closest])  # ['Green', 'Harbor']
print(latest[0]["name"])             # Harbor
\`\`\`

The \`key\` argument works exactly like it does with \`sorted\`. When N is small compared with the data, these functions do less work than sorting everything and slicing. When N is close to the full length, \`sorted(...)[:n]\` is just as good, and the Python docs say so. I use whichever reads more clearly, which for "top five" is almost always \`nlargest\`.

These also work on generators, so I can find the five biggest rows in a large CSV file without loading the whole file into memory:

\`\`\`python
import csv
from heapq import nlargest

with open("orders.csv", newline="") as f:
    rows = csv.DictReader(f)
    biggest = nlargest(5, rows, key=lambda r: float(r["total"]))
\`\`\`

## A priority queue that keeps its order

For a real queue, I push tuples. Python compares tuples item by item, so the first item is the priority. The catch is ties: if two jobs have the same priority, Python moves on to compare the next item, and if that is a dictionary, you get a \`TypeError\`. The fix is a counter in the middle of the tuple.

\`\`\`python
import heapq
from itertools import count


class JobQueue:
    def __init__(self):
        self._heap = []
        self._order = count()

    def push(self, priority, job):
        heapq.heappush(self._heap, (priority, next(self._order), job))

    def pop(self):
        priority, _, job = heapq.heappop(self._heap)
        return priority, job

    def __len__(self):
        return len(self._heap)


q = JobQueue()
q.push(2, {"task": "send weekly report"})
q.push(1, {"task": "restart stuck upload"})
q.push(2, {"task": "clean temp files"})

while q:
    print(q.pop())
# (1, {'task': 'restart stuck upload'})
# (2, {'task': 'send weekly report'})
# (2, {'task': 'clean temp files'})
\`\`\`

The counter does two jobs. It stops Python from ever comparing the job dictionaries, and it makes ties come out in the order they went in, which is usually what people expect. Lower numbers come out first, so I use 1 for urgent and larger numbers for less urgent.

## Scheduling by time

Priority does not have to be a number I pick. It can be a timestamp. Push each job with the time it is due, and the next one to run is always at the front.

\`\`\`python
from datetime import datetime, timedelta

now = datetime(2026, 12, 18, 9, 0)
q = JobQueue()
q.push(now + timedelta(minutes=30), "check screens online")
q.push(now + timedelta(minutes=5), "pull overnight logs")

due, job = q.pop()
print(due.time(), job)  # 09:05:00 pull overnight logs
\`\`\`

This is the same idea I use in the screen management software I am building: a list of timed checks where the only question that matters is which one is due next.

## Merging sorted files

\`heapq.merge\` takes several sorted inputs and yields one sorted stream, without reading everything at once. If I have daily log files that are each already in time order, merging them is one line:

\`\`\`python
from heapq import merge

with open("mon.log") as a, open("tue.log") as b:
    for line in merge(a, b):
        print(line, end="")
\`\`\`

It accepts \`key\` too, so it works on parsed records as well as raw lines.

## Mistakes I made so I do not repeat them

* Forgetting that \`heapq\` only gives you the smallest first. If you want the largest first, use \`nlargest\`, or store a priority where smaller means more important.
* Changing an item's priority while it sits in the heap. The heap does not notice. I push a new entry and mark the old one as cancelled instead.
* Assuming the list is sorted. Only index 0 is guaranteed. Printing the whole heap looks random, and that is normal.

## The short version

Use \`nlargest\` and \`nsmallest\` for top N questions, push \`(priority, counter, item)\` tuples for a queue, use timestamps as priorities for scheduling, and reach for \`merge\` when the inputs are already sorted. It is one of the smallest modules in the standard library, and it answers the question I have been asking since my dispatch days: what goes next?
`,"../content/posts/python-ipaddress-subnet-checks.md":`---
title: How I Check Subnets in Python With the ipaddress Module
date: 2026-12-22
excerpt: How I use Python's built in ipaddress module to check subnet math, split a network into smaller subnets, catch overlapping ranges and test which subnet an address belongs to, with my Network+ notes alongside.
---
When I studied subnetting for CompTIA Network+, I did every problem by hand first: convert to binary, find the network bits, count the hosts. That is the right way to learn it. But once I started planning real networks for my home lab, I wanted a second opinion that never gets tired and never miscounts. Python ships with one in the standard library: the ipaddress module. Nothing to install, and it checks the exact math the exam expects you to do in your head.

## Turning a CIDR block into the numbers that matter

The first thing I do with any subnet is ask for the basics: network address, broadcast address, mask and host count.

\`\`\`python
import ipaddress

net = ipaddress.ip_network("192.168.10.0/24")

print(net.network_address)    # 192.168.10.0
print(net.broadcast_address)  # 192.168.10.255
print(net.netmask)            # 255.255.255.0
print(net.num_addresses)      # 256
print(len(list(net.hosts()))) # 254
\`\`\`

The last two lines are the classic Network+ trap in code form. A /24 has 256 addresses, but only 254 usable hosts, because the network address and the broadcast address are reserved. \`num_addresses\` counts everything. \`hosts()\` gives you only the usable ones. Seeing both numbers side by side helped that rule stick for me.

## Letting Python catch a typo in the block

ipaddress is strict on purpose. If I type a host address where a network address belongs, it refuses:

\`\`\`python
ipaddress.ip_network("192.168.10.5/24")
# ValueError: 192.168.10.5/24 has host bits set
\`\`\`

That error is a feature. It means I wrote down something that is not a real network boundary. When I actually have an address with a prefix, for example from a device config, and I want the network it lives in, I pass \`strict=False\`:

\`\`\`python
print(ipaddress.ip_network("192.168.10.5/24", strict=False))  # 192.168.10.0/24
\`\`\`

If I want to keep the address and the network together, \`ip_interface\` does that:

\`\`\`python
iface = ipaddress.ip_interface("192.168.10.5/24")
print(iface.ip)       # 192.168.10.5
print(iface.network)  # 192.168.10.0/24
\`\`\`

## Splitting a network into smaller subnets

The most common exam question is some version of "split this /24 into four equal subnets". Here is the answer without a single binary conversion:

\`\`\`python
net = ipaddress.ip_network("192.168.10.0/24")

for sub in net.subnets(new_prefix=26):
    hosts = list(sub.hosts())
    print(sub, "usable:", len(hosts), "first:", hosts[0], "broadcast:", sub.broadcast_address)
\`\`\`

Output:

\`\`\`text
192.168.10.0/26 usable: 62 first: 192.168.10.1 broadcast: 192.168.10.63
192.168.10.64/26 usable: 62 first: 192.168.10.65 broadcast: 192.168.10.127
192.168.10.128/26 usable: 62 first: 192.168.10.129 broadcast: 192.168.10.191
192.168.10.192/26 usable: 62 first: 192.168.10.193 broadcast: 192.168.10.255
\`\`\`

Each /26 has 64 addresses and 62 usable hosts, and the block size of 64 shows up right in the network addresses: 0, 64, 128, 192. When I practiced by hand, I would work a problem on paper and then run this to grade myself.

## Which subnet does this address belong to?

When I look at a log line or a lease table, I often want to know which segment an address sits in. Membership is a plain \`in\` check:

\`\`\`python
subnets = {
    "trusted": ipaddress.ip_network("192.168.10.0/26"),
    "iot": ipaddress.ip_network("192.168.10.64/26"),
    "guest": ipaddress.ip_network("192.168.10.128/26"),
}

def which_segment(addr):
    ip = ipaddress.ip_address(addr)
    for name, net in subnets.items():
        if ip in net:
            return name
    return "unknown"

print(which_segment("192.168.10.70"))   # iot
print(which_segment("192.168.10.200"))  # unknown
\`\`\`

The "unknown" case matters as much as the matches. An address that lands outside every planned segment is exactly the thing worth looking at.

## Catching overlapping ranges before they cause trouble

Overlapping subnets are a quiet problem. Everything looks fine until two devices fight over routing. Before I commit a plan, I check every pair:

\`\`\`python
from itertools import combinations

plan = {
    "trusted": ipaddress.ip_network("192.168.10.0/26"),
    "iot": ipaddress.ip_network("192.168.10.64/26"),
    "lab": ipaddress.ip_network("192.168.10.0/25"),
}

for (name_a, a), (name_b, b) in combinations(plan.items(), 2):
    if a.overlaps(b):
        print(f"{name_a} {a} overlaps {name_b} {b}")
\`\`\`

That prints two warnings, because the /25 called "lab" covers both of the /26 networks. Catching it in a script costs nothing. Catching it after the router is configured costs an evening.

## Private or public?

Security+ and Network+ both expect you to know the private ranges: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. ipaddress knows them too:

\`\`\`python
print(ipaddress.ip_address("10.20.30.40").is_private)  # True
print(ipaddress.ip_address("172.20.1.1").is_private)   # True
print(ipaddress.ip_address("8.8.8.8").is_private)      # False
\`\`\`

I use this when reviewing a list of addresses pulled from a log, to separate internal traffic from anything that came from outside.

## Putting small blocks back together

The reverse of splitting is summarizing. If I have two adjacent /25 networks, \`collapse_addresses\` combines them into the smallest list of networks that covers the same space:

\`\`\`python
blocks = [
    ipaddress.ip_network("192.168.20.0/25"),
    ipaddress.ip_network("192.168.20.128/25"),
]
print(list(ipaddress.collapse_addresses(blocks)))  # [IPv4Network('192.168.20.0/24')]
\`\`\`

That is route summarization, another Network+ topic, in one line.

## What I took away

The ipaddress module did not replace learning subnetting. I still think you should be able to do it on paper. What it gave me was a fast, honest checker. I use it to grade my practice problems, to validate a network plan before I touch any equipment, and to sort addresses from logs into the segments they belong to. It is part of the standard library, it handles IPv6 with the same functions, and it turns a page of binary into a few readable lines.
`,"../content/posts/python-itertools-groupby-chain-islice-accumulate.md":`---
title: Summarizing Records in Python with itertools: chain, groupby, islice and accumulate
date: 2026-12-03
excerpt: How I use chain, groupby, islice and accumulate from the Python standard library to total and check small data sets, including the two groupby mistakes that catch almost everyone, by a Connecticut software developer and AI evaluator.
---
A lot of the small Python scripts I write, both for AI evaluation work and for my own projects, end with the same question: what are the totals? Totals by town, by day, by category, plus a running number so I can see where the week went. You can do all of that with plain loops and dictionaries, but the itertools module in the standard library has four tools that make this kind of code shorter and easier to check: chain, groupby, islice and accumulate. Here is how I use each one, and the two groupby mistakes that catch almost everyone the first time.

## The sample data

\`\`\`python
from itertools import accumulate, chain, groupby, islice
from operator import itemgetter

week_one = [
    {"day": "Mon", "town": "New Haven", "amount": 120},
    {"day": "Mon", "town": "Hamden", "amount": 45},
    {"day": "Tue", "town": "New Haven", "amount": 80},
]
week_two = [
    {"day": "Mon", "town": "Bridgeport", "amount": 60},
    {"day": "Wed", "town": "New Haven", "amount": 95},
    {"day": "Wed", "town": "Hamden", "amount": 30},
]
\`\`\`

Two small exports that need to be treated as one list. That is the first job.

## chain: treat several lists as one

\`\`\`python
rows = list(chain(week_one, week_two))
print(len(rows))  # 6
\`\`\`

chain walks through the first iterable, then the second, without building a combined copy until you ask for one. If you have a list of lists, for example one list per file, use chain.from_iterable:

\`\`\`python
all_weeks = [week_one, week_two]
rows = list(chain.from_iterable(all_weeks))
\`\`\`

I like this better than week_one + week_two because it works the same way for generators, file readers and anything else that is not a list.

## groupby: totals per key, after sorting

This is the tool people reach for first and get wrong first. groupby only groups items that are next to each other. It does not look across the whole list. Watch what happens on unsorted data:

\`\`\`python
towns = [town for town, _ in groupby(rows, key=itemgetter("town"))]
print(towns)
# ['New Haven', 'Hamden', 'New Haven', 'Bridgeport', 'New Haven', 'Hamden']
\`\`\`

Six groups instead of three. No error, just wrong totals. The fix is to sort by the same key first:

\`\`\`python
by_town = sorted(rows, key=itemgetter("town"))

totals = {
    town: sum(row["amount"] for row in group)
    for town, group in groupby(by_town, key=itemgetter("town"))
}
print(totals)
# {'Bridgeport': 60, 'Hamden': 75, 'New Haven': 295}
\`\`\`

My rule: the key in sorted and the key in groupby should be the exact same expression. Using itemgetter("town") in both places makes that easy to see in a review.

## The second groupby mistake: groups are used up

Each group that groupby gives you is a one pass iterator tied to the main one. Once groupby moves to the next key, the previous group is gone. This looks reasonable and quietly fails:

\`\`\`python
groups = list(groupby(by_town, key=itemgetter("town")))
print(list(groups[0][1]))  # []
\`\`\`

The list call advanced through every group, so the saved group iterators are empty. If you need the rows again later, turn each group into a list while you are on it:

\`\`\`python
rows_by_town = {
    town: list(group)
    for town, group in groupby(by_town, key=itemgetter("town"))
}
print(len(rows_by_town["New Haven"]))  # 3
\`\`\`

If you only need totals and never the rows, collections.Counter or defaultdict can skip the sorting step entirely. I use groupby when the data is already sorted, such as a log ordered by date, or when I want to process one group at a time without holding everything in memory.

## islice: look at the first few rows of a big file

Before I write any summary code, I look at the real data. With a large CSV, islice lets me preview the first rows without reading the whole file:

\`\`\`python
import csv

with open("sales.csv", newline="") as f:
    for row in islice(csv.DictReader(f), 5):
        print(row)
\`\`\`

islice works on any iterator, so it is also handy for testing a generator pipeline on a small slice before running it on everything.

## accumulate: running totals

\`\`\`python
amounts = [row["amount"] for row in rows]
running = list(accumulate(amounts))
print(running)
# [120, 165, 245, 305, 400, 430]
\`\`\`

accumulate adds as it goes. It also takes a function, so accumulate(amounts, max) gives a running high, and the initial argument (Python 3.8 and later) lets you start from a carried over balance.

## Check the numbers before trusting them

Every summary gets one or two asserts. The cheapest check is that the parts add up to the whole:

\`\`\`python
assert sum(amounts) == sum(totals.values()) == 430
assert max(running) == 430
assert len(totals) == 3
\`\`\`

If the unsorted groupby bug had slipped in, the dictionary would still sum correctly but the per town values would be wrong, which is why I also compare one total by hand, like New Haven at 120 plus 80 plus 95.

## Why this matters to me

I spent years running production and logistics operations before moving into software, and a daily total that is wrong in a way nobody notices is the most expensive kind of wrong. The same is true in code. chain, groupby, islice and accumulate are small tools, but used with a sort, a preview and a couple of asserts, they turn a pile of rows into numbers you can stand behind.
`,"../content/posts/python-json-config-files.md":`---
title: How I Handle JSON Config Files in Python Without Breaking My Scripts
date: 2026-11-15
excerpt: A small script usually needs a few settings that change more often than the code. Here is how I load a JSON config with defaults, validate it before anything runs, and save it so a crash never leaves a half written file.
---
Almost every script I write ends up needing a few settings: a folder to watch, an API base URL, how many retries to allow, whether to run in dry run mode. Hard coding them works for a day. Then I want to change one value without touching the code, and that is when a config file earns its place.

I use JSON for small tools because Python reads it with the standard library, it is easy to look at, and most editors highlight mistakes in it. Here is the pattern I keep coming back to.

## A config file next to the script

\`\`\`json
{
  "input_folder": "incoming",
  "output_folder": "processed",
  "max_retries": 3,
  "dry_run": true
}
\`\`\`

I keep the file beside the script and build the path from the script's own location, so it works no matter which folder I run it from.

\`\`\`python
import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
CONFIG_PATH = BASE_DIR / "config.json"
\`\`\`

## Loading with defaults

A missing key should not crash the script if there is a sensible default. I keep defaults in one dictionary and merge the file on top of it.

\`\`\`python
DEFAULTS = {
    "input_folder": "incoming",
    "output_folder": "processed",
    "max_retries": 3,
    "dry_run": True,
}

def load_config(path=CONFIG_PATH):
    if not path.exists():
        return dict(DEFAULTS)
    with path.open(encoding="utf8") as f:
        data = json.load(f)
    if not isinstance(data, dict):
        raise ValueError(f"{path.name} must contain a JSON object")
    return {**DEFAULTS, **data}
\`\`\`

Two details matter here. I always pass the encoding, because the default differs between Windows and Linux and that difference once turned a café name into garbage characters for me. And I check that the top level is an object, since a file that contains a list is valid JSON but useless as a config.

## Clear errors for broken files

When someone forgets a comma, json.load raises json.JSONDecodeError. The default message is accurate but easy to miss in a long traceback, so I catch it and point at the exact spot.

\`\`\`python
try:
    config = load_config()
except json.JSONDecodeError as err:
    raise SystemExit(
        f"config.json is not valid JSON: line {err.lineno}, column {err.colno}: {err.msg}"
    )
\`\`\`

SystemExit with a message prints one clean line and stops. For a tool someone else runs, that is far kinder than forty lines of stack trace.

## Validating before anything runs

JSON has no idea what my script expects. "max_retries": "three" loads fine and then fails twenty minutes later in the middle of a job. I validate everything up front.

\`\`\`python
def validate(config):
    errors = []
    for key in sorted(set(config).difference(DEFAULTS)):
        errors.append(f"unknown setting: {key}")
    if not isinstance(config["max_retries"], int) or isinstance(config["max_retries"], bool):
        errors.append("max_retries must be a whole number")
    elif not 0 <= config["max_retries"] <= 10:
        errors.append("max_retries must be between 0 and 10")
    if not isinstance(config["dry_run"], bool):
        errors.append("dry_run must be true or false")
    for key in ("input_folder", "output_folder"):
        if not isinstance(config[key], str) or not config[key].strip():
            errors.append(f"{key} must be a folder name")
    if errors:
        raise SystemExit("Config problems:\\n" + "\\n".join(errors))
    return config
\`\`\`

Flagging unknown keys catches typos. If I write "dryrun" instead of "dry_run", the script would otherwise ignore it and quietly use the default, which is exactly the kind of bug that wastes an afternoon. The bool check on max_retries is there because in Python True is also an int, so true would slip through as 1.

I collect every problem and report them together, so fixing a config is one round trip instead of five.

## Saving without corrupting the file

Sometimes a script writes back to its config, for example to remember the last file it processed. If it crashes halfway through writing, the file is left broken and the next run fails. Writing to a temporary file and then swapping it in avoids that.

\`\`\`python
import os
import tempfile

def save_config(config, path=CONFIG_PATH):
    fd, tmp_name = tempfile.mkstemp(dir=path.parent, suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf8") as f:
            json.dump(config, f, indent=2, sort_keys=True)
            f.write("\\n")
        os.replace(tmp_name, path)
    except BaseException:
        os.unlink(tmp_name)
        raise
\`\`\`

os.replace swaps the file in one step on the same drive, so another process sees either the old config or the new one, never half of each. indent and sort_keys keep the file readable and make changes easy to compare in Git.

## Keeping secrets out of it

API keys do not go in config.json. I read them from environment variables with os.environ.get and fail with a clear message when they are missing. The config file can then be committed to the repository safely, and I keep a config.example.json with placeholder values for anyone setting the tool up fresh.

## Putting it together

\`\`\`python
config = validate(load_config())
if config["dry_run"]:
    print("Dry run: nothing will be moved")
\`\`\`

## What I took away

In production management, a machine setup sheet was checked before the first part ran, not after a bad batch came off the line. A config loader works the same way: read it, check it, and refuse to start when something is wrong. It adds about thirty lines to a script, and it has saved me far more time than that in confusing failures I never had to chase.
`,"../content/posts/python-logging-small-scripts.md":`---
title: How I Add Logging to Small Python Scripts Instead of Using print
date: 2026-12-10
excerpt: A simple, practical setup for Python's built in logging module in small scripts, with levels, log files, rotation and tracebacks, by a Connecticut software developer and AI evaluator.
---
For a long time my small Python scripts talked to me through print. A line here to show a count, a line there to show which file was being read, and a few more added in a hurry when something went wrong. That works until the script runs on a schedule, nobody is watching the terminal, and the one message you needed scrolled away hours ago.

Python's built in logging module fixes that without adding much code. Here is the setup I now use in almost every script I write, from file cleanup jobs to the checks I run on code samples.

## The smallest useful setup

\`\`\`python
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)

log = logging.getLogger(__name__)

log.info("Starting run")
\`\`\`

Three things happen here. basicConfig sets up a handler that writes to the console. The level decides which messages are worth showing. The format puts a timestamp and a level on every line, so when I read the output later I know when something happened and how serious it was.

## Pick the right level

Logging has five standard levels, and using them consistently is most of the value:

* DEBUG for details I only want while fixing something, like the exact row being parsed.
* INFO for normal progress: started, read the input, wrote the report.
* WARNING for things that are odd but not fatal, like a row with a blank field that I skipped.
* ERROR for failures that stop one piece of work.
* CRITICAL for failures that stop the whole run.

When I need more detail I change one word, level=logging.DEBUG, instead of hunting for commented out print calls.

## Write to a file as well as the screen

Scheduled scripts need a record. I add a file handler so every run leaves a trail:

\`\`\`python
import logging
from pathlib import Path

LOG_FILE = Path("logs") / "report_job.log"
LOG_FILE.parent.mkdir(exist_ok=True)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    handlers=[
        logging.StreamHandler(),
        logging.FileHandler(LOG_FILE, encoding="utf8"),
    ],
)
\`\`\`

Now the console and the file get the same lines. If a run fails overnight, I open the file and read what happened, in order.

For scripts that run every day, that file would grow forever. The standard library has an answer for that too:

\`\`\`python
from logging.handlers import RotatingFileHandler

handler = RotatingFileHandler(
    LOG_FILE, maxBytes=1_000_000, backupCount=5, encoding="utf8"
)
\`\`\`

Use that handler in place of the plain FileHandler. It keeps the current log under about a megabyte and holds five older copies before the oldest one is dropped.

## Let logging format the message

\`\`\`python
log.info("Read %s rows from %s", row_count, path)
\`\`\`

I pass values as arguments instead of building an f string. The message is only formatted if that level is actually being shown, and tools that collect logs can group identical messages because the template stays the same.

## Log exceptions with the traceback

The most useful line in any of my scripts is this one:

\`\`\`python
try:
    process(path)
except Exception:
    log.exception("Failed to process %s", path)
    raise
\`\`\`

log.exception writes an ERROR line plus the full traceback. Then I raise again, because logging an error is not the same as handling it. If the script can safely skip that one item and keep going, I leave out the raise and make the message say clearly that the item was skipped.

## Name your loggers

getLogger(__name__) gives each module its own logger named after the file. Once a script grows into two or three modules, the %(name)s field tells me which part of the code wrote each line. I can also quiet a chatty library without touching my own messages:

\`\`\`python
logging.getLogger("urllib3").setLevel(logging.WARNING)
\`\`\`

## End every run with a summary line

I like every run to finish with one line that sums it up:

\`\`\`python
log.info("Done: %s processed, %s skipped, %s failed", ok, skipped, failed)
\`\`\`

When I scan a week of log files, those lines tell me at a glance whether anything needs attention. It is the same habit I picked up over years in delivery and logistics operations and production management: at the end of a shift you write down what got done, what did not, and why. A log file is that shift report for a script.

## What I stopped doing

* No more print for status messages. print is still fine for the actual output someone asked for, like a report shown on screen.
* No more bare except blocks that swallow errors silently.
* No more guessing what time something failed.

If you have a folder of small scripts like I do, pick the one that runs most often and add these few lines to it. The next time something breaks, you will have a record instead of a mystery.
`,"../content/posts/python-lru-cache-repeated-lookups.md":`---
title: How I Speed Up Repeated Lookups in Python with functools.lru_cache
date: 2026-12-12
excerpt: A practical guide to caching slow function calls in small Python scripts with functools.lru_cache and cache, including cache_info, maxsize, clearing, and the mistakes to avoid, by a Connecticut software developer and AI evaluator.
---
A lot of my small Python scripts have the same shape. Read a few thousand rows, and for each row look something up: a category from a config file, a normalized name, a result from an API, a parsed date. The lookup is fast once. Run it five thousand times with the same few inputs and the script crawls.

The fix I reach for first is already in the standard library: functools.lru_cache. It remembers the result of a function for each set of arguments, so the second call with the same input returns instantly. Here is how I use it and what I watch out for.

## The basic pattern

\`\`\`python
from functools import lru_cache
import time

@lru_cache(maxsize=256)
def category_for(code):
    time.sleep(0.2)  # stands in for a slow file read or API call
    return CATEGORY_TABLE.get(code, "unknown")
\`\`\`

The first call for a given code pays the full cost. Every later call with the same code is a dictionary lookup. If a report has 5,000 rows but only 40 distinct codes, the slow work happens 40 times instead of 5,000.

## See what the cache is doing

The part I like most is that the cache tells you how well it is working:

\`\`\`python
for row in rows:
    row["category"] = category_for(row["code"])

print(category_for.cache_info())
# CacheInfo(hits=4960, misses=40, maxsize=256, currsize=40)
\`\`\`

hits are calls that came from the cache. misses are calls that ran the real function. If misses are close to the total number of calls, the inputs are not repeating and caching is not helping. That is a useful thing to learn in one line instead of guessing.

## Choosing maxsize

maxsize is how many distinct results to keep. When the cache is full, the least recently used entry is dropped, which is where the name comes from.

* For a small, known set of inputs, like product codes or store categories, a few hundred is plenty.
* If the inputs are naturally limited and memory is not a concern, use functools.cache, which is the same idea with no size limit (Python 3.9 and newer).
* If the inputs are mostly unique, like row ids, do not cache at all. You will only fill memory.

\`\`\`python
from functools import cache

@cache
def parse_store_hours(text):
    ...
\`\`\`

## Arguments must be hashable

The cache uses the arguments as dictionary keys, so they have to be hashable. Strings, numbers and tuples work. Lists and dictionaries do not:

\`\`\`python
@lru_cache(maxsize=128)
def total(values):
    return sum(values)

total((1, 2, 3))   # works
total([1, 2, 3])   # TypeError: unhashable type: 'list'
\`\`\`

When a caller has a list, I convert it at the edge: total(tuple(values)). It also makes the function clearer, because a tuple says the input will not change.

## Never cache something that changes underneath you

This is the mistake that actually bites. A cache assumes the same input always gives the same output. That is true for parsing and pure calculations. It is not true for reading a file that might be edited while the script runs, or for an API that returns live data.

For those cases I either skip caching or clear it on purpose:

\`\`\`python
load_rates.cache_clear()
\`\`\`

In a long running job I call cache_clear at the start of each cycle, so every cycle starts fresh but still avoids repeat calls inside that cycle.

## Do not return mutable objects you plan to edit

The cache hands back the same object every time. If the function returns a list or a dict and the caller changes it, the next caller gets the changed version:

\`\`\`python
@lru_cache(maxsize=32)
def default_settings(name):
    return {"retries": 3, "timeout": 10}

s = default_settings("report")
s["retries"] = 0   # now every later caller sees retries = 0
\`\`\`

The safe options are to return a tuple or a frozen dataclass, or to copy the result before changing it.

## Methods need a little care

Putting lru_cache on an instance method caches self as part of the key, which keeps every instance alive as long as the cache exists. For small scripts that run and exit this rarely matters. For anything long running, I move the cached logic into a plain module level function and call it from the method.

## A quick before and after

On a recent script that tagged rows from a spreadsheet export, the slow part was normalizing business names with several regular expressions. Wrapping that one function in lru_cache took two lines, and cache_info showed most calls were hits because the same names repeated across many rows. The script went from noticeably slow to finishing almost as soon as it started.

That is the pattern I look for now. Before rewriting anything, I ask one question: is this function being called over and over with the same inputs? If the answer is yes and the result does not change, lru_cache is usually the smallest change that makes the biggest difference.
`,"../content/posts/python-overlapping-time-slots.md":`---
title: How I Check for Overlapping Time Slots in Python
date: 2026-12-14
excerpt: How I catch double booked time slots in Python with half open intervals, a sorted sweep per resource and a few pytest cases for the tricky edges, by a Connecticut software developer and AI evaluator.
---
When I ran regional delivery dispatch, one of the most common problems on the board was a driver promised to two places in the same window. Nobody did it on purpose. Two people booked stops from two screens, each one looked fine on its own, and the clash only showed up when the driver called in. Now I write scheduling code, including the screen management software I am building, and the same question keeps coming back: do any of these time slots overlap?

It sounds like a five minute function. It is, but there are three easy ways to get it wrong. Here is how I write it now.

## Decide what a slot means

A slot has a start and an end. The first decision is whether the end is included. I always treat slots as half open: the start is inside the slot, the end is not. That way a slot from 9:00 to 9:30 and a slot from 9:30 to 10:00 sit back to back without counting as a clash, which matches how people actually think about a schedule.

\`\`\`python
from dataclasses import dataclass
from datetime import datetime

@dataclass(frozen=True)
class Slot:
    resource: str
    start: datetime
    end: datetime
    label: str = ""

    def __post_init__(self):
        if not self.start < self.end:
            raise ValueError(f"{self.label}: start must be before end")
\`\`\`

The check in __post_init__ refuses empty or backwards slots the moment they are created. A slot that ends before it starts is almost always a typo in the source data, and I would rather fail at the door than get strange answers later.

## The overlap test is one line

Two half open slots overlap when each one starts before the other one ends:

\`\`\`python
def overlaps(a, b):
    return a.start < b.end and b.start < a.end
\`\`\`

The first mistake I used to make was writing four separate cases: a starts inside b, b starts inside a, a contains b, b contains a. Those all collapse into this single condition. The strict less than is what makes back to back slots safe; change it to less than or equal and every handoff becomes a false alarm.

## Checking a whole schedule

Comparing every slot to every other slot works, but it gets slow fast and it also compares things that can never clash, like two different drivers or two different screens. So I group by resource first, sort each group by start time and sweep through it once.

\`\`\`python
from collections import defaultdict

def find_conflicts(slots):
    by_resource = defaultdict(list)
    for s in slots:
        by_resource[s.resource].append(s)
    conflicts = []
    for items in by_resource.values():
        items.sort(key=lambda s: s.start)
        latest = items[0]
        for current in items[1:]:
            if current.start < latest.end:
                conflicts.append((latest, current))
            if current.end > latest.end:
                latest = current
    return conflicts
\`\`\`

This is where the second mistake hides. The obvious version compares each slot only with the one right before it. Picture a long two hour slot followed by two short ones. The short ones do not touch each other, so a neighbor only check misses that the long slot covers both of them. Keeping track of the slot that ends latest so far fixes it, and it still takes a single pass after the sort.

## Test the edges, not the easy case

The cases that break scheduling code are the edges, so those are the ones I write down:

\`\`\`python
from datetime import datetime, timedelta
import pytest

BASE = datetime(2026, 12, 14, 9, 0)

def slot(label, start_min, length_min, resource="screen_1"):
    start = BASE + timedelta(minutes=start_min)
    return Slot(resource, start, start + timedelta(minutes=length_min), label)

@pytest.mark.parametrize("slots,expected", [
    ([slot("a", 0, 30), slot("b", 30, 30)], 0),
    ([slot("a", 0, 60), slot("b", 15, 10)], 1),
    ([slot("a", 0, 30), slot("b", 0, 30)], 1),
    ([slot("a", 0, 30), slot("b", 10, 30, "screen_2")], 0),
    ([slot("a", 0, 120), slot("b", 10, 10), slot("c", 30, 10)], 2),
])
def test_find_conflicts(slots, expected):
    assert len(find_conflicts(slots)) == expected
\`\`\`

Back to back, fully contained, identical, different resources and the long slot covering two short ones. The last case is the one that would have caught my old neighbor only version.

## Compare like with like

The third mistake is about time itself. If one slot was built from a naive datetime and another from a timezone aware one, Python refuses to compare them and raises a TypeError. That is actually a helpful error, because the alternative is silently comparing times that are hours apart. I store every slot in UTC with timezone aware datetimes and only convert to local time for display. Daylight saving changes in March and November stop being a problem when nothing in the comparison logic knows about them.

## What I took from dispatch

On the board, the fix for double bookings was never a smarter dispatcher. It was one shared view where a clash showed up the moment someone tried to create it. Code works the same way. Define the slot clearly, keep the overlap test to one honest line, check each resource in one sorted pass and test the edges you know will happen. Then let the program refuse the clash before a person has to make a phone call about it.
`,"../content/posts/python-pathlib-for-file-scripts.md":`---
title: How Python pathlib Made My File Scripts Easier to Read
date: 2026-11-12
excerpt: String paths break on a missing slash or a different operating system. Here is how I use pathlib to join paths, find files, create folders safely and sort exports with a dry run.
---
A lot of the scripts I write move files around. Sort a folder of exports by month, find every CSV under a project, rename a batch of screenshots before they go into a report. For years I wrote those with os.path and string concatenation, and I spent too much time on bugs that came from a missing slash or a path built for the wrong operating system.

pathlib fixed that. It has been in the standard library since Python 3.4, and it treats a path as an object with methods instead of a string you have to glue together. Here is how I use it day to day.

## Paths as objects, not strings

\`\`\`python
from pathlib import Path

base = Path("exports")
report = base / "2026" / "november" / "summary.csv"
print(report)          # exports/2026/november/summary.csv
print(report.name)     # summary.csv
print(report.stem)     # summary
print(report.suffix)   # .csv
print(report.parent)   # exports/2026/november
\`\`\`

The slash operator joins parts with the right separator for the system the script runs on. On Windows the same code produces backslashes. I no longer think about it.

Compare the older way: os.path.join(base, "2026", "november", "summary.csv"), then os.path.splitext(os.path.basename(path))[0] just to get the stem. It works, but it reads inside out.

## Finding files

glob and rglob replace most of the os.walk loops I used to write.

\`\`\`python
from pathlib import Path

project = Path("data")

for csv_file in project.glob("*.csv"):
    print("top level:", csv_file)

for csv_file in project.rglob("*.csv"):
    print("anywhere below:", csv_file)
\`\`\`

glob looks only in the folder itself. rglob walks every subfolder. Both return Path objects, so I can call stat(), name or read_text() on the results right away.

One small habit: I wrap the results in sorted(). File system order is not guaranteed, and sorted output makes logs and tests repeatable.

## Reading and writing small files

For small text files I skip the open block entirely.

\`\`\`python
from pathlib import Path

notes = Path("notes.txt")
notes.write_text("first line\\n", encoding="utf8")
content = notes.read_text(encoding="utf8")
print(content.splitlines())
\`\`\`

I always pass encoding. Leaving it out means the default depends on the machine, which is exactly the kind of difference that works on my laptop and fails somewhere else. For large files I still use a with block around path.open() and read line by line.

## Creating folders safely

\`\`\`python
from pathlib import Path

out_dir = Path("output") / "2026" / "11"
out_dir.mkdir(parents=True, exist_ok=True)
\`\`\`

parents=True creates every missing folder in the chain, and exist_ok=True means a second run does not crash because the folder is already there. Scripts that can be run twice without harm are scripts I trust.

## A real example: sort exports by month

This is close to a script I actually use. It takes files named like sales_2026_11_03.csv and moves them into year and month folders. It also supports a dry run, which I consider required for anything that moves files.

\`\`\`python
from pathlib import Path

def sort_exports(src, dest, dry_run=True):
    src, dest = Path(src), Path(dest)
    moved, skipped = 0, []
    for f in sorted(src.glob("*.csv")):
        parts = f.stem.split("_")
        if len(parts) != 4 or not all(p.isdigit() for p in parts[1:]):
            skipped.append(f.name)
            continue
        _, year, month, _ = parts
        target_dir = dest / year / month
        target = target_dir / f.name
        if target.exists():
            skipped.append(f.name)
            continue
        print("WOULD MOVE" if dry_run else "MOVE", f, "to", target)
        if not dry_run:
            target_dir.mkdir(parents=True, exist_ok=True)
            f.rename(target)
        moved += 1
    return moved, skipped
\`\`\`

A few details matter here. The name check skips anything that does not match the pattern instead of guessing. The script refuses to overwrite a file that already exists at the target. And nothing moves unless I pass dry_run=False on purpose. One note: rename works within one drive. To move across drives, use shutil.move, which accepts Path objects too.

## Resolving paths relative to the script

One bug I hit early: a script worked when I ran it from its own folder and failed when a scheduler ran it from somewhere else. Relative paths are relative to the current working directory, not to the script. The fix is one line:

\`\`\`python
from pathlib import Path

HERE = Path(__file__).resolve().parent
config = HERE / "config.json"
\`\`\`

Now config always points next to the script, no matter where it is launched from.

## Checks I lean on

* exists(), is_file() and is_dir() before acting on a path
* with_suffix(".bak") to build a backup file name
* stat().st_size and stat().st_mtime for size and last modified time
* relative_to(base) for short, clean log messages

## What I took away

Years in logistics and production taught me that clear labels prevent most mistakes on a shipping floor. pathlib does the same for files: every path carries its own name, folder and extension, and the code reads in the same order I think about the task. If your scripts still build paths by adding strings together, try converting one small script. It is usually a twenty minute change that removes a whole class of bugs.
`,"../content/posts/python-regex-extract-fields-messy-text.md":`---
title: Pulling Clean Fields Out of Messy Text with Python Regular Expressions
date: 2026-12-06
excerpt: How I use Python's re module with named groups, small separate patterns, real validation and a review list to pull invoice numbers, amounts and dates out of messy text, by a Connecticut software developer and AI evaluator.
---
A lot of the data I work with does not arrive in neat columns. It shows up as a free text note, an email body, a line copied out of a PDF, or a comment field someone typed in a hurry. Years in delivery and logistics operations taught me that the information you need is usually in there somewhere. The hard part is getting it out the same way every time, and noticing when you could not.

Python's built in re module is my first tool for that job. Here is the approach I use in small scripts, along with the habits that keep regular expressions from turning into something nobody wants to touch.

## Start with real samples, not a guess

Before I write a single pattern, I collect ten or twenty real lines and paste them into a list. Patterns written from memory always miss a variation that real people type.

\`\`\`python
samples = [
    "Invoice INV2291 total $1,240.50 due 12/15/2026",
    "inv 2304, amount 89.99, due 1/3/2027",
    "Paid: INV2311 $15 on 11/30/2026",
    "INV2320 $42.00 due 13/45/2026",
    "Note from driver, no invoice on this one",
]
\`\`\`

The last two lines matter as much as the first three. Real data includes lines with impossible values and lines with nothing to extract, and a script has to handle both on purpose instead of by accident.

## Use small patterns with named groups

I write one pattern per field instead of one giant expression for the whole line. Small patterns are easier to test, and when the format changes I only fix the piece that broke. Named groups make the code read like the data it describes.

\`\`\`python
import re
from datetime import date

INVOICE = re.compile(r"\\binv\\s*(?P<number>\\d+)", re.IGNORECASE)
AMOUNT = re.compile(r"(?:\\$|total\\s+|amount\\s+)(?P<amount>\\d[\\d,]*(?:\\.\\d{2})?)", re.IGNORECASE)
DATE = re.compile(r"\\b(?P<month>\\d{1,2})/(?P<day>\\d{1,2})/(?P<year>\\d{4})\\b")
\`\`\`

A few notes on these:

* re.IGNORECASE lets INV, Inv and inv all match without listing every spelling.
* \\s* allows zero or more spaces, so INV2291 and inv 2304 both work.
* \\b is a word boundary. It stops the invoice pattern from matching in the middle of an unrelated word.
* The amount pattern requires a dollar sign or a label in front. Without that anchor it would happily grab the digits from the invoice number or the date.

That last point is the most common regex bug I see. A pattern that matches what you want is only half done. It also has to avoid matching what you do not want.

## Parse into a record and collect problems

The parsing function returns a dictionary with every field present, even when a value is missing, plus a list of problems. Downstream code never has to guess which keys exist.

\`\`\`python
def parse_line(line):
    record = {"raw": line, "invoice": None, "amount": None, "date": None, "problems": []}

    m = INVOICE.search(line)
    if m:
        record["invoice"] = "INV" + m.group("number")

    m = AMOUNT.search(line)
    if m:
        record["amount"] = float(m.group("amount").replace(",", ""))

    m = DATE.search(line)
    if m:
        try:
            record["date"] = date(int(m.group("year")), int(m.group("month")), int(m.group("day")))
        except ValueError:
            record["problems"].append("impossible date " + m.group(0))

    if record["invoice"] is None:
        record["problems"].append("no invoice number")
    return record
\`\`\`

Notice the date step. A regular expression only checks shape. The string 13/45/2026 has the right shape, so the pattern matches it. Passing the pieces to datetime.date is what checks meaning, because it raises ValueError for a month or day that cannot exist. Shape first, meaning second.

## Split good records from the review pile

Silently dropping lines that did not parse is how bad data hides. I keep two lists and print both.

\`\`\`python
good, review = [], []
for line in samples:
    r = parse_line(line)
    (review if r["problems"] else good).append(r)

for r in good:
    print(r["invoice"], r["amount"], f"{r['date']:%b %d, %Y}" if r["date"] else "no date")
for r in review:
    print("REVIEW:", r["raw"], "|", "; ".join(r["problems"]))
\`\`\`

Running it on the samples prints:

\`\`\`text
INV2291 1240.5 Dec 15, 2026
INV2304 89.99 Jan 03, 2027
INV2311 15.0 Nov 30, 2026
REVIEW: INV2320 $42.00 due 13/45/2026 | impossible date 13/45/2026
REVIEW: Note from driver, no invoice on this one | no invoice number
\`\`\`

In a real script the review list goes to its own CSV file. My AI evaluation work reinforces the same lesson: the failures you actually look at teach you more than the successes do.

## search, findall and when to use each

re.search returns the first match or None, which fits a field that appears once per line. re.findall returns every match, which fits a line that can hold several values:

\`\`\`python
re.findall(r"INV\\d+", "Combined: INV2291, INV2304 and INV2311")
# ['INV2291', 'INV2304', 'INV2311']
\`\`\`

Choose based on what the field means, not on which function you remember first.

## Use re.VERBOSE once a pattern grows

When a pattern gets longer than one readable line, re.VERBOSE lets you spread it out and add comments. Whitespace inside the pattern is ignored, and anything after a # is a comment.

\`\`\`python
AMOUNT = re.compile(r"""
    (?:\\$|total\\s+|amount\\s+)   # a dollar sign or a label in front
    (?P<amount>
        \\d[\\d,]*                # whole dollars, commas allowed
        (?:\\.\\d{2})?            # optional cents
    )
""", re.IGNORECASE | re.VERBOSE)
\`\`\`

Six months from now, the comments are what let you change it safely.

## Know when not to reach for regex

If the data is real CSV, use the csv module. If it is JSON, use json. If it is HTML, use a proper parser. Regular expressions are for text that is semi structured: consistent enough to describe, messy enough that nothing else fits.

## The habits that matter

Collect real samples first. Keep one small pattern per field and use named groups. Anchor patterns so they cannot grab the wrong digits. Validate meaning after matching shape. And never let a line disappear quietly. Put it in a review pile where a person will see it.
`,"../content/posts/python-sets-reconcile-exports.md":`---
title: How I Use Python Sets to Reconcile Two Exports in Seconds
date: 2026-11-22
excerpt: When two systems should agree and do not, Python sets find the missing, extra and mismatched records fast. Here is the small reconciliation script I keep coming back to.
---
One of the most common questions I ran into in logistics and manufacturing work was simple to ask and annoying to answer: do these two lists match? The dispatch system says one set of orders went out today. The ERP export says something slightly different. Somebody needs to know which orders are missing, which are extra, and which exist in both but disagree. For years I watched people answer that with two spreadsheets side by side and a lot of scrolling. Now I answer it with a short Python script built around sets.

## Why sets fit this problem

A set is an unordered collection with no duplicates, and it is built for membership questions. Checking whether a value is in a set takes roughly the same time whether the set holds ten items or a million, because Python stores set items in a hash table. Checking whether a value is in a list means walking the list item by item. When you compare two exports with tens of thousands of rows each, that difference is the gap between instant and a coffee break.

Sets also come with the exact operations reconciliation needs, as methods:

\`\`\`python
a = {"A100", "A101", "A102"}
b = {"A101", "A102", "A103"}

print(a.difference(b))            # {'A100'}  in a only
print(b.difference(a))            # {'A103'}  in b only
print(a.intersection(b))          # {'A101', 'A102'}  in both
print(a.symmetric_difference(b))  # {'A100', 'A103'}  in exactly one
\`\`\`

Python also has operator shortcuts for these, but I use the method names in scripts other people will read. They explain themselves.

## Step one: load the keys cleanly

Most reconciliation bugs are not set bugs. They are key bugs. An order number with a trailing space, a lowercase letter, or a leading zero dropped by a spreadsheet will look like a missing record when it is not. So I normalize keys as I load them:

\`\`\`python
import csv

def load(path, key_field):
    records = {}
    with open(path, newline="", encoding="utf8") as f:
        for row in csv.DictReader(f):
            key = (row.get(key_field) or "").strip().upper()
            if key:
                records[key] = row
    return records
\`\`\`

This returns a dictionary keyed by the cleaned ID. Dictionary keys behave like a set, so I get fast lookups and I keep the full row for later comparisons. If the same key shows up twice, the last row wins, which is why I also check for duplicates separately (more on that below).

## Step two: find what is missing and what is extra

\`\`\`python
dispatch = load("dispatch.csv", "order_id")
erp = load("erp.csv", "OrderNumber")

dispatch_keys = set(dispatch)
erp_keys = set(erp)

missing_in_erp = sorted(dispatch_keys.difference(erp_keys))
missing_in_dispatch = sorted(erp_keys.difference(dispatch_keys))
in_both = dispatch_keys.intersection(erp_keys)

print(f"{len(missing_in_erp)} orders in dispatch but not in ERP")
print(f"{len(missing_in_dispatch)} orders in ERP but not in dispatch")
\`\`\`

Sorting the output matters more than it seems. A sorted list of IDs is something a person can scan, paste into a ticket, or compare against tomorrow's run.

## Step three: compare the records that exist in both

Matching keys are only half the answer. A record can exist in both systems and still disagree on quantity or status. For the keys in both, I compare the fields that are supposed to match:

\`\`\`python
FIELDS = [("qty", "Quantity"), ("status", "Status")]

mismatches = []
for key in sorted(in_both):
    left, right = dispatch[key], erp[key]
    for left_field, right_field in FIELDS:
        a = (left.get(left_field) or "").strip().lower()
        b = (right.get(right_field) or "").strip().lower()
        if a != b:
            mismatches.append((key, left_field, a, b))
\`\`\`

The FIELDS list maps column names between the two files, since two systems almost never use the same headers. Adding a new field to check is one line.

## Step four: catch duplicates before they hide problems

Because the loader keeps only one row per key, duplicates disappear silently. I check for them with a set that remembers what it has already seen:

\`\`\`python
def duplicate_keys(path, key_field):
    seen, dupes = set(), set()
    with open(path, newline="", encoding="utf8") as f:
        for row in csv.DictReader(f):
            key = (row.get(key_field) or "").strip().upper()
            if key in seen:
                dupes.add(key)
            seen.add(key)
    return sorted(dupes)
\`\`\`

A duplicate order in one system is often the real reason the totals do not match, so I print this list first.

## Writing the report

I write the results to one CSV with a column that says what kind of problem each row is: missing in ERP, missing in dispatch, duplicate, or field mismatch. A single file with a type column is easier to filter and hand to someone than four separate files.

## What I learned doing this for real

Normalize keys before you compare anything, or you will chase ghosts. Keep the full rows, not just the IDs, because the next question is always "what does the record actually say?" Use method names like difference and intersection so the script reads like the question you are answering. And sort every list you print.

I still use this pattern in my AI evaluation work, where a batch of submitted samples has to line up with a batch of scored ones. The data changes, but the question stays the same: what is in one list, what is in the other, and what disagrees. Sets answer it in a few lines.
`,"../content/posts/python-sorted-key-report-data.md":`---
title: How I Sort Report Data in Python With sorted, key and itemgetter
date: 2026-11-24
excerpt: Practical Python examples of sorted, key functions, itemgetter, multi level sorts and missing values, from a Connecticut software developer who builds small reporting scripts.
---
Most of the small scripts I write end the same way: I have a list of records, and I need to show them in an order that makes sense to a person. Busiest first. Oldest first. Grouped by area, then by time. Python makes sorting look easy, and it is, but there are a few details that decide whether your report is right or just looks right. Here is how I handle them now.

## sorted versus .sort

There are two tools, and they behave differently.

\`\`\`python
counts = [42, 7, 19, 88]

ranked = sorted(counts)   # returns a new list
counts.sort()             # changes the list in place, returns None
\`\`\`

I use sorted almost everywhere. It leaves the original data alone, which matters when the same list feeds more than one report. The classic bug with .sort is writing counts = counts.sort() and ending up with None. If you want a sorted copy, ask for one.

## Sorting records with key

Real data is rarely a list of numbers. It is usually a list of dictionaries, one per row.

\`\`\`python
stops = [
    {"area": "New Haven", "stop": "Elm St", "window": "10:30"},
    {"area": "Bridgeport", "stop": "Main St", "window": "09:15"},
    {"area": "New Haven", "stop": "Chapel St", "window": "08:45"},
]

by_window = sorted(stops, key=lambda row: row["window"])
\`\`\`

The key argument is a function that Python calls once per item. Whatever it returns is what gets compared. The rows themselves are never compared directly, which is good, because Python cannot compare two dictionaries anyway.

Notice the times are stored as "08:45" with a leading zero. String sorting compares character by character, so "9:15" would land after "10:30". When I sort times or IDs stored as text, I either make sure they are zero padded or convert them first.

## itemgetter: the same thing, cleaner

The operator module has a helper that replaces most of those lambdas.

\`\`\`python
from operator import itemgetter

by_window = sorted(stops, key=itemgetter("window"))
\`\`\`

It reads like what it does, and it is a little faster on large lists. For objects instead of dictionaries, attrgetter does the same job with attribute names.

## Sorting by more than one field

This is where itemgetter really earns its place. Give it several keys and it returns a tuple, and tuples compare field by field.

\`\`\`python
by_area_then_window = sorted(stops, key=itemgetter("area", "window"))
for row in by_area_then_window:
    print(row["area"], row["window"], row["stop"])
\`\`\`

Output:

\`\`\`
Bridgeport 09:15 Main St
New Haven 08:45 Chapel St
New Haven 10:30 Elm St
\`\`\`

Area first, and inside each area, earliest window first. In dispatch work this was exactly how a route sheet needed to read, and it is one line of Python.

## Mixed directions: descending one field, ascending another

Sometimes I want the busiest area first but times inside it in normal order. reverse=True flips everything, so it cannot do that alone. The trick is that Python's sort is stable: items that compare equal keep the order they already had. So you sort twice, starting with the least important field.

\`\`\`python
jobs = [
    {"line": "A", "units": 120, "start": "07:00"},
    {"line": "B", "units": 340, "start": "06:30"},
    {"line": "C", "units": 120, "start": "06:00"},
]

step1 = sorted(jobs, key=itemgetter("start"))
result = sorted(step1, key=itemgetter("units"), reverse=True)
\`\`\`

Now the highest unit count comes first, and when two lines tie on units, the earlier start time wins. I used to try to cram this into one clever key function. Two plain sorts are easier to read and easier to check.

## Case and missing values

Two things break sorts in real exports.

Text with mixed capitalization sorts uppercase before lowercase, so "Zeta" lands before "alpha". A key of str.casefold fixes that:

\`\`\`python
names = ["delta", "Alpha", "charlie", "Bravo"]
print(sorted(names, key=str.casefold))
\`\`\`

Missing values are worse. If one row has None where the others have numbers, Python raises a TypeError, because it cannot compare None with an int. I handle it in the key by returning a tuple that pushes blanks to the end:

\`\`\`python
rows = [{"qty": 5}, {"qty": None}, {"qty": 2}]

def qty_key(row):
    value = row["qty"]
    return (value is None, value or 0)

print(sorted(rows, key=qty_key))
\`\`\`

False sorts before True, so every row with a real number comes first, in order, and the blanks collect at the bottom where someone can see them and fix the source.

## Top N without sorting everything

When I only need the top few, heapq is a good fit:

\`\`\`python
import heapq

top_three = heapq.nlargest(3, jobs, key=itemgetter("units"))
\`\`\`

On a short list it makes no real difference. On a big export it skips sorting rows you will never show.

## What I keep in mind

Sorting is the last step before a person reads the data, so mistakes there are the ones people notice. When I ran production and route operations, a list in the wrong order cost time on the floor, even when every number on it was correct. My checklist is short: use sorted so the source stays untouched, use itemgetter for clarity, sort in two passes when directions differ, and decide on purpose where blanks and odd capitalization should go.

If your reports are built from a pile of lambdas, try replacing one with itemgetter and see how much easier it is to read next week.
`,"../content/posts/python-sqlite3-for-small-scripts.md":`---
title: How I Use Python's sqlite3 Module to Keep Small Script Data Organized
date: 2026-11-15
excerpt: When a CSV file stops being enough, SQLite is already built into Python. Here is how I create tables that can run twice, insert rows safely with placeholders, use transactions and query the results.
---
Many of my scripts start by writing results to a CSV file. That works until I need to answer a question like "which runs failed this week" or stop a script from processing the same record twice. At that point I reach for SQLite. It ships with Python as the sqlite3 module, it keeps everything in one file, and there is no server to install or keep running.

Here is the pattern I use for small tools.

## Opening a database

\`\`\`python
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent / "jobs.db"

def connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn
\`\`\`

connect creates the file if it does not exist. Setting row_factory to sqlite3.Row lets me read columns by name, like row["status"], instead of remembering positions. Foreign key checks are off by default in SQLite, so I turn them on for every connection.

## Creating tables that can run twice

\`\`\`python
from contextlib import closing

SCHEMA = """
CREATE TABLE IF NOT EXISTS runs (
    id INTEGER PRIMARY KEY,
    source TEXT NOT NULL,
    started_at TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('ok', 'failed')),
    rows_processed INTEGER NOT NULL DEFAULT 0
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_runs_source_start
    ON runs (source, started_at);
"""

with closing(connect()) as conn:
    conn.executescript(SCHEMA)
\`\`\`

IF NOT EXISTS means the setup can run on every start without errors. The CHECK constraint stops a typo like "sucess" from ever being stored. The unique index keeps duplicates out: the same source cannot be recorded twice for the same start time.

## Inserting rows with placeholders

The most important rule: never build SQL by pasting values into a string. Use placeholders and let the driver handle quoting.

\`\`\`python
from datetime import datetime, timezone

def record_run(conn, source, status, rows):
    started = datetime.now(timezone.utc).isoformat(timespec="seconds")
    conn.execute(
        "INSERT OR IGNORE INTO runs (source, started_at, status, rows_processed) "
        "VALUES (?, ?, ?, ?)",
        (source, started, status, rows),
    )
\`\`\`

The question marks are filled in safely, so a value containing a quote mark cannot break the statement or change what it does. INSERT OR IGNORE works together with the unique index: a duplicate is skipped quietly instead of raising an error. When I want to know about duplicates, I use a plain INSERT and catch sqlite3.IntegrityError instead.

For many rows at once, executemany takes a list of tuples and is much faster than a loop of single inserts.

## Transactions and closing the connection

Using a connection in a with block commits when the block finishes and rolls back if an exception is raised. What it does not do is close the connection. That one bit me: I assumed it did, and ended up with a locked database file on Windows. Now I nest two blocks.

\`\`\`python
from contextlib import closing

with closing(connect()) as conn:
    with conn:
        record_run(conn, "daily_export", "ok", 240)
\`\`\`

The outer block closes the file handle. The inner block wraps the work in a transaction, so if something fails halfway through, nothing partial is saved.

## Querying

\`\`\`python
def failed_runs_since(conn, since_iso):
    cur = conn.execute(
        "SELECT source, started_at, rows_processed FROM runs "
        "WHERE status = 'failed' AND started_at >= ? "
        "ORDER BY started_at DESC",
        (since_iso,),
    )
    return [dict(row) for row in cur]
\`\`\`

ISO 8601 timestamps stored as text sort correctly as plain strings, so date comparisons work without a separate date type, as long as every row uses the same format and time zone. Converting each Row to a dict makes the result easy to print or dump to JSON.

A quick summary is one query:

\`\`\`python
summary = conn.execute(
    "SELECT status, COUNT(*) AS runs, SUM(rows_processed) AS total "
    "FROM runs GROUP BY status"
).fetchall()
for row in summary:
    print(row["status"], row["runs"], row["total"])
\`\`\`

## Looking at the data by hand

When I want to check what a script actually wrote, I open the file in the sqlite3 shell:

\`\`\`text
sqlite3 jobs.db
.tables
.schema runs
SELECT * FROM runs ORDER BY started_at DESC LIMIT 5;
\`\`\`

If the shell is not installed, DB Browser for SQLite gives the same view with a simple interface.

## Backups in three lines

\`\`\`python
with closing(connect()) as src, closing(sqlite3.connect("jobs_backup.db")) as dst:
    src.backup(dst)
\`\`\`

backup copies a consistent snapshot even if another connection is open, which is safer than copying the file while a script might be writing to it.

## When SQLite is the wrong tool

SQLite is built for one machine. If several services need to write at the same time over a network, use a database server like PostgreSQL. I also keep the database file out of folders that a cloud drive syncs while a script is writing, because a sync in the middle of a write can leave a damaged copy.

## What I took away

In delivery and logistics operations, the dispatch board was the single place that showed what went out, what was late and what was still waiting. A small SQLite table does the same job for my scripts. If you have a script that appends to a CSV and you search through it later to find problems, try moving that one log into SQLite. It is usually an hour of work, and the questions you could not easily answer become one query.
`,"../content/posts/python-statistics-module-small-business-numbers.md":`---
title: How I Summarize Small Business Numbers with Python's statistics Module
date: 2026-11-30
excerpt: A practical guide to median, mode, spread, quartiles and correlation using only the Python standard library, plus a checklist for reading weekly numbers without fooling yourself, by a Connecticut software developer.
---
Every week I end up looking at short lists of numbers: how many times a screen loop played, how long a job took to run, how many entries came in from a form. I used to paste them into a spreadsheet just to get an average. Now I reach for the statistics module that ships with Python. It needs no install, the code reads like plain English, and it pushes me toward better questions than "what is the average?"

The examples below use made up sample numbers so the code is easy to follow.

## Start with mean and median together

\`\`\`python
from statistics import mean, median

daily_visits = [42, 38, 45, 40, 41, 39, 160]

print(round(mean(daily_visits), 1))
print(median(daily_visits))
\`\`\`

The mean is 57.9 and the median is 41. One unusual day, say a street fair, pulls the mean far above what a normal day looks like. The median barely notices.

My rule: when I want a "typical day," I use the median. When I need a total for the week, I use the sum. The mean sits in between, and on a short list it is the number most likely to mislead me. If you have a large list of floats and only need speed, fmean does the same job as mean but faster.

## Mode for the most common value

\`\`\`python
from statistics import mode, multimode

busiest_hours = [11, 14, 11, 17, 14, 11, 16]
print(mode(busiest_hours))
print(multimode([1, 1, 2, 2, 3]))
\`\`\`

mode returns 11, the single most common value. When there is a tie, it returns whichever tied value it saw first, which can quietly hide information. multimode returns every value tied for first, here [1, 2], so I use it whenever ties are likely, such as hours of the day or days of the week.

## Spread matters as much as the middle

Two weeks can share the same average and feel completely different.

\`\`\`python
from statistics import mean, stdev

week_a = [40, 41, 39, 40, 40]
week_b = [20, 60, 25, 55, 40]

for week in (week_a, week_b):
    print(mean(week), round(stdev(week), 1))
\`\`\`

Both weeks average 40. Week A has a standard deviation of 0.7 and Week B has 17.7. Week A is steady. Week B swings so much that its average describes almost none of the actual days.

Two details worth knowing. stdev is the sample standard deviation, which is what you want when your list is a slice of a longer history. pstdev is for when the list is the entire population. And stdev needs at least two values, otherwise it raises StatisticsError, so I check the length first in any script that runs on its own.

## Quartiles for a normal range

Averages are bad at answering "is this run unusual?" Quartiles are better.

\`\`\`python
from statistics import quantiles

job_seconds = [2.1, 2.3, 2.2, 2.4, 2.2, 2.5, 2.3, 9.8, 2.2, 2.4]
q1, q2, q3 = quantiles(job_seconds, n=4)
print(q1, q2, q3)
\`\`\`

The three cut points come out to roughly 2.2, 2.3 and 2.4 seconds. The middle half of the runs sits in that narrow band. From there I use the common 1.5 times interquartile range rule to flag anything far outside it:

\`\`\`python
spread = q3 - q1
limit = q3 + 1.5 * spread
slow = [s for s in job_seconds if s > limit]
print(slow)
\`\`\`

That prints [9.8]. In a real log, a run like that is worth investigating, usually a slow network call or a retry, rather than averaging into "how long does this job take." I flag outliers first and decide what to do with them second. I never delete them silently.

## Correlation, carefully

Python 3.10 added correlation to the module, which is handy for a quick look at whether two things move together.

\`\`\`python
from statistics import correlation

hours_open = [8, 9, 10, 8, 11, 12, 9]
visits = [35, 40, 44, 36, 48, 52, 41]
print(round(correlation(hours_open, visits), 2))
\`\`\`

This prints a value very close to 1, meaning longer days and more visits rise together in this sample. It does not prove that staying open longer causes more visits. Busy seasons could drive both. With only seven data points, I treat a strong correlation as a reason to keep collecting data, not as a conclusion.

## A short checklist

Before I trust a weekly summary, I run through these:

1. Report the median for a typical value and the sum for totals.
2. Always show spread (stdev or quartiles) next to the middle.
3. Use multimode when ties are possible.
4. Flag outliers with the quartile rule, then investigate before removing anything.
5. Guard stdev and quantiles against lists that are too short.
6. Treat correlation on a short list as a hint, never a verdict.

None of this needs pandas or a notebook. A few lines from the standard library turn a list of numbers into a summary I can actually make decisions with, and the habit of asking "what is the spread?" has caught more mistakes for me than any single average ever did.
`,"../content/posts/python-time-zones-daylight-saving.md":`---
title: How I Handle Time Zones and Daylight Saving in Python Scripts
date: 2026-11-29
excerpt: A practical guide to zoneinfo, aware datetimes, UTC storage and the three daylight saving traps that break schedules, written by a Connecticut software developer who schedules things by local time.
---
Time looks simple until a script runs at the wrong hour twice a year. I learned this while building the screen management software for Local Flyer Ads, where content has to change at specific local times in Connecticut. The bugs never showed up in testing. They showed up the weekend the clocks changed.

Here is the small set of habits I now follow for any Python script that deals with dates and times.

## Use zoneinfo, not fixed offsets

Since Python 3.9 the standard library includes zoneinfo, which knows the real rules for every time zone, including when daylight saving starts and ends.

\`\`\`python
from datetime import datetime
from zoneinfo import ZoneInfo

NY = ZoneInfo("America/New_York")
start = datetime(2026, 12, 1, 9, 0, tzinfo=NY)
print(start.strftime("%b %d %I:%M %p %Z"))
\`\`\`

Connecticut runs on America/New_York time. The mistake I see most often is hard coding a five hour offset from UTC. That is right for about four months of the year and wrong for the rest, because summer time is only four hours behind UTC. A named zone handles the switch for you.

One note for Windows: the operating system does not ship the time zone database Python expects, so install it with pip install tzdata. On Linux and macOS it usually just works.

## Naive versus aware datetimes

A datetime without tzinfo is called naive. It is just a calendar date and a clock reading with no idea where on Earth it applies. A datetime with tzinfo is aware.

My rule is simple: anything that crosses a boundary (a file, a database, an API, another machine) must be aware. Naive datetimes are fine for a quick calculation inside one function, and nowhere else. Mixing the two raises a TypeError when you compare them, which is actually helpful because it forces you to decide.

To get the current time correctly:

\`\`\`python
from datetime import datetime, timezone

now_utc = datetime.now(timezone.utc)
now_local = now_utc.astimezone(NY)
\`\`\`

I avoid datetime.utcnow(). It returns a naive value that only looks like UTC, and it is deprecated in recent Python versions for exactly that reason.

## Store in UTC, display in local time

Every timestamp I save goes in as UTC. Every timestamp I show a person gets converted to their zone right before display.

\`\`\`python
def to_storage(dt):
    return dt.astimezone(timezone.utc).isoformat()

def for_display(stored, zone=NY):
    return datetime.fromisoformat(stored).astimezone(zone)
\`\`\`

UTC never jumps forward or back, so sorting, comparing and subtracting stored values is always correct. Local time is a presentation concern, like formatting a number with commas.

## Trap one: the hour that does not exist

In 2026, daylight saving starts on Sunday, March 8. At 2:00 AM the clocks jump to 3:00 AM, so 2:30 AM never happens in Connecticut that day. Python will still let you build it without complaint.

\`\`\`python
ghost = datetime(2026, 3, 8, 2, 30, tzinfo=NY)
back = ghost.astimezone(timezone.utc).astimezone(NY)
print(ghost.hour, back.hour)
\`\`\`

The round trip through UTC comes back as 3:30, not 2:30. I use that as a check: if converting to UTC and back changes the wall clock time, the original time did not exist, and the script needs a rule for what to do. For scheduled content I move it to the next valid minute and log that I did.

## Trap two: the hour that happens twice

Daylight saving ends on Sunday, November 1, 2026. Clocks fall from 2:00 AM back to 1:00 AM, so 1:30 AM happens twice. Python uses the fold attribute to tell them apart.

\`\`\`python
first = datetime(2026, 11, 1, 1, 30, tzinfo=NY, fold=0)
second = datetime(2026, 11, 1, 1, 30, tzinfo=NY, fold=1)
print(first.tzname(), second.tzname())
\`\`\`

The first prints EDT and the second prints EST. If a job is supposed to run once at 1:30, decide ahead of time which one you mean. I schedule by UTC under the hood so a job can never fire twice by accident.

## Trap three: adding a day is not adding 24 hours

This one surprised me most. When two aware datetimes share the same tzinfo, Python does arithmetic on the wall clock, not on elapsed time.

\`\`\`python
from datetime import timedelta

sat = datetime(2026, 3, 7, 12, 0, tzinfo=NY)
sun = sat + timedelta(days=1)
print(sun.hour)
wall = (sun - sat).total_seconds() / 3600
real = (sun.astimezone(timezone.utc) - sat.astimezone(timezone.utc)).total_seconds() / 3600
print(wall, real)
\`\`\`

Adding one day gives noon on Sunday, which is usually what a person wants for a daily schedule. But the wall clock difference says 24 hours while only 23 real hours passed. When I need elapsed time, for billing screen uptime or measuring how long a job ran, I convert both values to UTC before subtracting.

## A short checklist

Before I trust any script that touches time, I check these:

1. Every datetime that leaves a function is aware.
2. Storage and comparisons use UTC.
3. Display converts to a named zone, never a fixed offset.
4. Schedules have a rule for the missing hour in March and the repeated hour in November.
5. Elapsed time is measured in UTC.
6. Tests include March 8 and November 1, not just ordinary days.

That last point is the one that would have saved me the most trouble. Date bugs hide on the two weekends a year when the clock moves, so those dates belong in the test suite permanently.
`,"../content/posts/reviewing-ai-generated-ui-screens-rubric.md":`---
title: How I Review AI Generated UI Screens Against a Rubric
date: 2026-12-20
excerpt: Lessons from AI evaluation work on scoring AI generated interface screens: reading the prompt first, checking layout, text, consistency and contrast, writing short justifications, and a small Python contrast check. Written by Tony Cantave, a Connecticut software developer.
---
Part of my freelance AI evaluation work is scoring AI generated user interface screens. A model gets a prompt like "a settings page for a fitness app with a dark theme," it produces a screen, and my job is to score that screen against a rubric and explain the score. It sounds simple. It is not, because a screen can look polished at first glance and still fail the person who asked for it.

Here is the process I use, and the small habits that keep my scores consistent from one task to the next.

## Read the prompt before you look at the image

The first mistake I made early on was looking at the screen first. A good looking screen pulls you in, and you start grading it on how nice it is instead of on what was asked.

Now I read the prompt twice and write down every requirement in plain words before I open the output. For the settings page example, that list might be: settings page, fitness app, dark theme. Then I add the things any screen of that type needs, such as a clear title, grouped options and a way to go back. That list becomes my checklist, and the screen either covers each item or it does not.

## Check the things that break real use

After the requirements, I go through the same short list on every screen, in the same order:

1. **Layout.** Are elements aligned to a grid, or do they float at random? Is there a clear reading order from top to bottom? Does anything overlap or get cut off at the edge?
2. **Text.** Is every word spelled correctly and does it make sense? Image models are much better at text than they used to be, but they still produce labels that are almost words. One garbled button label is enough to make a screen unusable.
3. **Consistency.** Do buttons that do the same kind of thing look the same? Is the same icon style used across the screen? Mixed corner styles or three different shades of the accent color are a sign the model is not holding a design system together.
4. **Fit to the platform.** A mobile screen should have touch targets big enough for a thumb and navigation where a phone user expects it. A desktop dashboard should use its width.
5. **Readability.** Can someone actually read the text against its background?

Doing these in a fixed order matters more than it seems. When I skipped around, I would notice a big problem, lower the score, and forget to check the rest.

## Measure contrast instead of guessing

Readability is the one place where I like to use a number instead of my eyes, because dark themes fool you. Gray text on a dark gray card can look fine on a bright monitor and disappear on a phone outside.

The Web Content Accessibility Guidelines define a contrast ratio between two colors, and recommend at least 4.5 to 1 for normal body text. When a screen looks borderline, I sample the two colors and run a quick check in Python:

\`\`\`python
def channel(value):
    c = value / 255
    if c <= 0.03928:
        return c / 12.92
    return ((c + 0.055) / 1.055) ** 2.4

def luminance(hex_color):
    hex_color = hex_color.lstrip("#")
    r, g, b = (int(hex_color[i:i + 2], 16) for i in (0, 2, 4))
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)

def contrast_ratio(color_a, color_b):
    lighter, darker = sorted((luminance(color_a), luminance(color_b)), reverse=True)
    return (lighter + 0.05) / (darker + 0.05)

print(round(contrast_ratio("#FFFFFF", "#000000"), 1))  # 21.0
print(round(contrast_ratio("#777777", "#333333"), 1))
\`\`\`

White on black gives the maximum of 21. Any pair under 4.5 for regular text goes in my notes as a readability problem, with the two colors and the ratio. That turns "the text is hard to read" into something another reviewer can check and agree with.

## Write the justification for the next reader

A score without a reason is hard to trust and impossible to audit. My justifications follow the same shape every time: what the prompt asked for, what the screen did well, what it got wrong, and which rubric item each problem maps to.

I keep them short and specific. "The save button label is misspelled and the back arrow is missing, so the screen fails the navigation item" is useful. "Looks a bit off" is not. If I cannot point to the exact element that bothers me, I look again before I lower the score.

## Separate taste from failure

The hardest part of this work is not letting personal taste leak into the score. I might not like a color palette, but if it meets the prompt and passes contrast, it is not a defect. I note taste separately, if at all, and score only against the rubric. The same goes for being impressed. A beautiful illustration in the header does not make up for a form with no submit button.

## What carried over into my own projects

These habits changed how I build my own software, including the screen management software I am working on for Local Flyer Ads. I write the requirements list before I open the design tool, I check layout, text, consistency and readability in the same order every time, and I measure contrast instead of trusting my monitor. Reviewing other screens for a living made me a better judge of my own, mostly because it taught me to look for what is missing, not just at what is there.
`,"../content/posts/route-dispatch-status-tracking-python.md":`---
title: What Route Dispatch Taught Me About Tracking Status in Python
date: 2026-12-13
excerpt: How years of delivery dispatch and production management shaped the way I model job status in Python, with an Enum, a table of allowed moves, a history log and a pytest check, by a Connecticut software developer and AI evaluator.
---
For about three years I ran regional delivery route operations and dispatch for time sensitive deliveries. Before that I spent six years as a production manager working with ERP and SAP integration. Now I write software and evaluate AI output, and the most useful habit I carried over from logistics is simple: every job has a status, and that status can only move in certain directions.

On a dispatch board, a stop is assigned, then picked up, then out for delivery, then delivered. Sometimes it comes back as returned. What it never does is jump from assigned straight to delivered with no pickup in between. When that showed up on a real board, it almost always meant someone tapped the wrong button, and it cost a phone call and twenty minutes to untangle.

Software has the same problem. A record with a free text status field will eventually say something impossible. Here is how I guard against that in small Python projects.

## Write the allowed moves down first

Before any code, I list the statuses and the moves between them. For a delivery job it looks like this:

* assigned can go to picked_up or cancelled
* picked_up can go to out_for_delivery or returned
* out_for_delivery can go to delivered or returned
* delivered, returned and cancelled are final

That list is the whole design. If you cannot fit it on an index card, the process is not clear yet, and code will not fix that.

## Turn the list into a table

\`\`\`python
from enum import Enum

class Status(Enum):
    ASSIGNED = "assigned"
    PICKED_UP = "picked_up"
    OUT_FOR_DELIVERY = "out_for_delivery"
    DELIVERED = "delivered"
    RETURNED = "returned"
    CANCELLED = "cancelled"

ALLOWED = {
    Status.ASSIGNED: {Status.PICKED_UP, Status.CANCELLED},
    Status.PICKED_UP: {Status.OUT_FOR_DELIVERY, Status.RETURNED},
    Status.OUT_FOR_DELIVERY: {Status.DELIVERED, Status.RETURNED},
    Status.DELIVERED: set(),
    Status.RETURNED: set(),
    Status.CANCELLED: set(),
}
\`\`\`

Using an Enum instead of plain strings means a typo like "deliverd" fails right away instead of quietly creating a seventh status. Final states map to an empty set, so nothing can leave them.

## One function owns every change

\`\`\`python
from dataclasses import dataclass, field
from datetime import datetime, timezone

class BadMove(ValueError):
    pass

@dataclass
class Job:
    job_id: str
    status: Status = Status.ASSIGNED
    history: list = field(default_factory=list)

    def move_to(self, new_status, note=""):
        if new_status not in ALLOWED[self.status]:
            raise BadMove(
                f"{self.job_id}: cannot go from {self.status.value} to {new_status.value}"
            )
        stamp = datetime.now(timezone.utc).isoformat()
        self.history.append((stamp, self.status.value, new_status.value, note))
        self.status = new_status
\`\`\`

Nothing else in the program is allowed to assign job.status directly. That one rule is what makes the table mean something. If a bug or a bad import tries an impossible move, it fails loudly with a message that names the job and both statuses, which is exactly what a dispatcher would want to see.

## Keep the history, not just the latest value

On the floor, the question was rarely "where is it now?" It was "when did it leave, and what happened along the way?" The history list answers that. Each entry records a UTC timestamp, the old status, the new status and a short note. I store times in UTC and convert only for display, a lesson I learned the hard way with daylight saving.

\`\`\`python
job = Job("R12_0045")
job.move_to(Status.PICKED_UP, "loaded at 7:40")
job.move_to(Status.OUT_FOR_DELIVERY)
try:
    job.move_to(Status.ASSIGNED)
except BadMove as err:
    print(err)
for row in job.history:
    print(row)
\`\`\`

The third move prints "R12_0045: cannot go from out_for_delivery to assigned" and the job stays exactly where it was. The history still shows the two real moves, in order, with their times.

## Test the table, not just the happy path

A short pytest file checks every pair of statuses:

\`\`\`python
import itertools
import pytest

@pytest.mark.parametrize("start,end", itertools.product(Status, Status))
def test_moves_follow_table(start, end):
    job = Job("t", status=start)
    if end in ALLOWED[start]:
        job.move_to(end)
        assert job.status is end
    else:
        with pytest.raises(BadMove):
            job.move_to(end)
\`\`\`

That is thirty six cases, and they run in well under a second. If someone edits the table later, the tests still check every move against it, so a careless change shows up right away.

## Why this carries over

Manufacturing taught me the same thing with work orders: a part is released, in progress, inspected, then closed, and a well set up system refuses to close an order that skipped inspection. Good operations software is opinionated about order. When I build tools now, including the screen management software I am writing for Local Flyer Ads, I start with the list of statuses and allowed moves before I design a single screen.

If you are moving from operations into software, this is one place your experience is a real advantage. You already know which moves are impossible on the floor. Write them down, put them in a table, and let the code refuse everything else.`,"../content/posts/scoring-ai-output-with-rubrics.md":`---
title: How I Turn Gut Feelings About AI Output Into a Scoring Rubric
date: 2026-11-18
excerpt: Saying an AI generated image or interface "looks off" is not useful feedback. Here is how I break a vague quality judgment into rubric criteria with anchored scores, plus a small Python script that checks my own scoring for consistency.
---
Part of my work as a freelance AI evaluator is scoring model output: images, video, audio and user interface designs, each judged against a rubric. The hardest lesson I learned early is that my first reaction to an output is almost never useful on its own. "This looks off" or "this is pretty good" feels like a judgment, but nobody can train a model on it, and I cannot even repeat it reliably the next day.

What works is turning that gut feeling into criteria someone else could apply and get the same answer. This post is the process I use when I write or interpret a rubric, plus a short script I use to check my own consistency.

## Step 1: Name what the reaction is actually about

When an output bothers me, I stop and write down every specific thing I noticed before I score anything. For a generated interface screen that might be:

* the button text is cut off
* two labels say the same thing
* the color contrast on the secondary text is weak
* the layout does not match the prompt, which asked for a sidebar

Each line is a candidate criterion. Usually the list falls into a few groups: did it follow the instructions, is it technically correct, and is it usable or pleasant. Those groups become rubric dimensions.

## Step 2: Separate dimensions that move independently

A common mistake is one score that mixes everything. An image can follow the prompt perfectly and still have obvious artifacts. Another can be beautiful and ignore half the request. If both get a 3 out of 5, the score hides what went wrong.

I keep dimensions separate when they can fail separately. For most visual tasks I end up with something like:

* Instruction following: does it include what was asked, and nothing that contradicts it?
* Technical quality: artifacts, distortions, broken text, audio glitches, layout bugs.
* Usability or clarity: could a real person read it, use it, or understand it quickly?

## Step 3: Anchor every score level

A scale of 1 to 5 means nothing until each number has a description. The anchors are where consistency comes from. Here is an example for instruction following:

* 5: every requested element is present and correct
* 4: all major elements present, one minor detail missed
* 3: one major element missing or wrong
* 2: several major elements missing
* 1: the output does not address the request

The test I use for an anchor: if two careful people read it and look at the same output, would they pick the same number? If the honest answer is "maybe", the anchor needs a concrete example.

## Step 4: Write the reason before the number

I write one or two sentences of justification first and pick the score second. When I do it the other way around, I catch myself writing reasons that defend a number I already chose. Writing the reason first also makes disagreements easy to resolve, because the reviewer can see exactly which observation drove the score.

A good justification names the evidence: "The prompt asked for three pricing cards; only two appear, so instruction following is a 3." A weak one restates the score: "Mostly follows the prompt."

## Step 5: Check your own consistency with a small script

Rubrics drift. After a long session, my 4 can quietly become someone else's 3. One way I catch this is to rescore a few items I already scored earlier, without looking at my first scores, and compare. A tiny Python script makes the comparison quick:

\`\`\`python
import csv
from collections import defaultdict

def load_scores(path):
    scores = {}
    with open(path, newline="", encoding="utf8") as f:
        for row in csv.DictReader(f):
            key = (row["item_id"], row["dimension"])
            scores[key] = int(row["score"])
    return scores

first = load_scores("first_pass.csv")
second = load_scores("second_pass.csv")

gaps = defaultdict(list)
for key, score in second.items():
    if key in first:
        gap = len(range(min(score, first[key]), max(score, first[key])))
        gaps[key[1]].append(gap)

for dimension, values in sorted(gaps.items()):
    exact = sum(1 for v in values if v == 0)
    print(f"{dimension:22} items {len(values):3}  exact match {exact:3}  max gap {max(values)}")
\`\`\`

The output shows, for each dimension, how often my second pass matched my first exactly and the biggest gap. If one dimension keeps showing gaps of two points, the problem is usually the anchors for that dimension, not my attention. That is a signal to rewrite the anchor descriptions with clearer examples.

## What this taught me beyond AI work

Before software, I spent years in delivery and logistics operations and in manufacturing, where quality checks only worked when the standard was written down and specific. A vague instruction like "make sure the parts look good" never holds up across shifts. A rule that names exactly what to reject, and shows an example, does. Scoring AI output is the same problem in a new setting: the value is not in having taste, it is in writing your taste down so clearly that someone else can apply it.

If you evaluate model output, test prompts, or review any kind of generated content, try this on your next batch. List what you noticed, split it into independent dimensions, anchor every level, write the reason first, and rescore a sample later. Your scores will become something a team, or a model, can actually learn from.
`,"../content/posts/security-plus-hashing-encryption-encoding-python.md":`---
title: Hashing, Encryption and Encoding: My Security+ Notes With Python Examples
date: 2026-11-25
excerpt: CompTIA Security+ study notes on the difference between hashing, encryption and encoding, with small Python examples for checksums, password storage and symmetric encryption, from a Connecticut software developer.
---
When I studied for CompTIA Security+, one idea took me longer than it should have to really own: the difference between hashing, encryption and encoding. All three turn readable data into something that looks scrambled, so it is easy to treat them as the same thing. They are not, and mixing them up leads to real mistakes in code, like "protecting" a password with base64 or trying to "decrypt" a hash. These are the notes I wish I had on day one, with small Python examples you can run yourself.

## The one question that separates them

Ask yourself: who is supposed to be able to get the original data back?

* **Encoding:** anyone. It changes the format so data can travel or be stored safely. There is no secret involved.
* **Encryption:** only someone with the key. It protects confidentiality.
* **Hashing:** nobody. It produces a fixed size fingerprint and is designed to work in one direction only. It protects integrity.

Once I framed it that way, most exam questions and most code reviews got easier.

## Encoding: format, not security

Base64 is the example everyone runs into. It turns raw bytes into plain text characters so they survive email, JSON or URLs.

\`\`\`python
import base64

raw = "report ready".encode("utf8")
encoded = base64.b64encode(raw)
print(encoded)                    # b'cmVwb3J0IHJlYWR5'
print(base64.b64decode(encoded))  # b'report ready'
\`\`\`

No key, no secret. If you ever see a password stored as base64 in a config file, treat it as plain text, because anyone can decode it in one line. URL encoding and character encodings like UTF8 belong to the same family. They exist so systems read the data correctly, not to hide it.

## Hashing: a fingerprint you cannot reverse

A hash function takes input of any size and returns a fixed size digest. Change one character and the digest changes completely. You cannot run it backwards to recover the input.

\`\`\`python
import hashlib

print(hashlib.sha256(b"invoice total 120").hexdigest())
print(hashlib.sha256(b"invoice total 121").hexdigest())
\`\`\`

The two outputs share nothing recognizable, even though the inputs differ by a single digit. That property is what makes hashes useful for integrity checks.

The way I use this most often is verifying a download. Many projects publish a SHA256 checksum next to the file. This small function hashes a large file in chunks so it never loads the whole thing into memory:

\`\`\`python
import hashlib
from pathlib import Path

def file_sha256(path, chunk_size=65536):
    digest = hashlib.sha256()
    with Path(path).open("rb") as f:
        for chunk in iter(lambda: f.read(chunk_size), b""):
            digest.update(chunk)
    return digest.hexdigest()

expected = "paste the published checksum here"
actual = file_sha256("installer.iso")
print("match" if actual == expected.strip().lower() else "MISMATCH, do not use this file")
\`\`\`

For the exam, remember the older algorithms: MD5 and SHA1 have known collision weaknesses, so they should not be trusted for security decisions. SHA256 and newer members of the SHA2 and SHA3 families are the safe defaults.

### Passwords need a slow hash with a salt

Plain SHA256 is fast, and fast is bad for passwords, because an attacker can try billions of guesses. Passwords should be stored with a salted, deliberately slow function. Python's standard library includes PBKDF2:

\`\`\`python
import hashlib, hmac, os

def hash_password(password, salt=None, rounds=600_000):
    salt = salt or os.urandom(16)
    key = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, rounds)
    return salt, key

def check_password(password, salt, stored_key, rounds=600_000):
    _, key = hash_password(password, salt, rounds)
    return hmac.compare_digest(key, stored_key)
\`\`\`

The salt is random for each user, so two people with the same password end up with different stored values, which defeats precomputed rainbow tables. hmac.compare_digest compares in constant time, so the check does not leak timing hints. In a production application I would use a maintained library such as bcrypt or Argon2, but this shows all the moving parts.

## Encryption: confidentiality with a key

Encryption is reversible, but only with the right key. Security+ splits it into two kinds:

* **Symmetric:** one shared key encrypts and decrypts. It is fast and good for bulk data. AES is the standard example.
* **Asymmetric:** a public key and a private key. It is slower, but it solves the problem of sharing keys and makes digital signatures possible. RSA and elliptic curve cryptography are the common examples.

Real systems combine them. TLS uses asymmetric cryptography to agree on a session key, then switches to symmetric encryption for the actual traffic.

Here is symmetric encryption in Python using the widely used cryptography package, installed with pip:

\`\`\`python
from cryptography.fernet import Fernet

key = Fernet.generate_key()   # keep this secret
box = Fernet(key)

token = box.encrypt(b"schedule for Monday")
print(box.decrypt(token))     # b'schedule for Monday'
\`\`\`

Lose the key and the data is gone. Leak the key and the encryption no longer protects anything. That is why key management shows up so often on the exam.

## Where digital signatures fit

A digital signature uses both ideas. The sender hashes the message, then signs that hash with their private key. Anyone with the matching public key can verify two things: the message was not changed (integrity), and it came from whoever holds the private key (authenticity and non repudiation). If a question asks how to prove who sent something, think signatures, not plain encryption.

## My quick review list

* Make data safe to transmit or store as text: **encoding** such as base64. Reversible by anyone.
* Keep data secret: **encryption** such as AES or RSA. Reversible only with the key.
* Detect changes: **hashing** such as SHA256. Not reversible.
* Store passwords: **salted slow hashing** such as PBKDF2, bcrypt or Argon2. Not reversible.
* Prove who sent it: **digital signature**. Verified with the public key.

The habit that stuck with me after the exam is simple. Before I write code that touches sensitive data, I name which of the three I actually need. Most of the bad patterns I have seen came from skipping that one question.
`,"../content/posts/simple-home-lab-for-networking-practice.md":`---
title: How to Build a Simple Home Lab for Networking Practice
date: 2026-10-29
excerpt: A practical, low cost home lab plan for learning networking by doing: a router you control, a managed switch, VLANs, firewall rules and a few small projects that make certification topics stick.
---
Reading about networking only gets you so far. Studying for CompTIA Network+ and Security+ taught me that the topics that stick are the ones you can break and fix with your own hands. Subnetting, VLANs, DHCP and firewall rules all make more sense once you watch real traffic move through equipment you control. A home lab does not need a rack in the basement. A small, quiet setup on a shelf covers almost everything an entry level certification asks about.

Here is the plan I recommend to anyone who wants to practice networking at home without spending much.

## Keep the lab separate from the house network

The first rule is simple: do not experiment on the network your family uses for work, school and streaming. Plug the lab into one port on your home router and treat everything behind it as its own world. If you misconfigure something, the lab goes down and nobody else notices. This is the same idea as a test line in manufacturing. You prove a change somewhere safe before it touches production.

## The core gear

You only need three things to start.

* A router you control. A small mini PC with two network ports running open source firewall software such as pfSense or OPNsense works well. A refurbished business desktop with a second network card does the same job. This box becomes your router, firewall, DHCP server and DNS resolver.
* A managed switch. An 8 port managed switch that supports VLANs (look for 802.1Q in the specs) is the piece most beginners skip, and it is the piece that teaches the most.
* One or two endpoints. An old laptop, a Raspberry Pi, or a virtual machine on your main computer is enough to act as clients and servers.

Used or refurbished gear is fine for a lab. Check that the switch still gets firmware updates and that the mini PC has network ports supported by the firewall software you pick.

## Project one: build your own addressing plan

Before plugging anything in, write down an addressing plan. Pick a private range that does not overlap your home network. If your home router hands out 192.168.1.x addresses, give the lab something like 10.10.0.0 and carve it into /24 networks: one for management, one for clients, one for servers. Writing the plan first forces you to practice subnetting on something real, and it gives you a document to check against when something does not work.

## Project two: VLANs and trunk ports

Create two or three VLANs on the switch, one for each network in your plan. Set the port that connects to the router as a trunk carrying all of them, and set the other ports as access ports on a single VLAN. On the router, create a matching interface for each VLAN and turn on DHCP for each one.

Then test it. Plug a laptop into a client port and confirm it gets an address from the right range. Move it to a server port and confirm the address changes. When it works, you understand tagging better than any diagram can show you. When it does not, you get real troubleshooting practice.

## Project three: firewall rules between networks

By default, many firewalls let internal networks talk to each other freely. Change that. Allow the client network to reach the internet and one specific service on the server network, and block everything else between them. Then try to reach something you blocked and check the firewall log to see the dropped traffic. This is least privilege in practice, and it maps directly to topics on Security+.

## Project four: DNS and a small service

Run a small web server or file share on the server network and give it a name in the router's local DNS. Reaching a service by name instead of by IP address shows you how much of daily networking depends on DNS working quietly in the background. Then break it on purpose by removing the record, and notice which errors you get and where.

## Write everything down

The habit I recommend most is keeping a short lab notebook. For every change, write what you changed, why, and how you tested it. Years in logistics and production taught me that a process nobody documented is a process nobody can fix at 2 AM. The same is true for a home network. Your notes also become study material, and they make great examples to talk through in a job interview.

## Keep it small and keep it running

The best lab is one you actually use. Start with the router, the switch and one laptop. Add pieces only when a project needs them. Spend twenty minutes a few evenings a week on one small project rather than one long weekend rebuilding everything. Over a couple of months, the menus, commands and troubleshooting steps become second nature, and the certification questions start to feel like descriptions of things you have already done.
`,"../content/posts/small-business-saturday-plan-connecticut.md":`---
title: A One Week Small Business Saturday Plan for Connecticut Shops
date: 2026-11-21
excerpt: Small Business Saturday lands on November 28 this year. Here is the simple one week plan I would follow as a Connecticut shop owner to get found, give people a reason to come in, and turn one busy day into repeat customers.
---
Small Business Saturday falls on November 28 this year, the Saturday after Thanksgiving. For a lot of Connecticut shops it is one of the few days when shoppers go out of their way to spend money locally. The trouble is that most owners I talk to are too busy running the shop to plan for it, so the day comes and goes like any other Saturday.

I spend a lot of time inside barbershops, laundromats and other busy neighborhood businesses while building Local Flyer Ads, and the owners who do well on days like this are not the ones with the biggest budgets. They are the ones who did a few small things a week ahead. Here is the plan I would follow if I had seven days and a shop to fill.

## Day 1: Decide on one clear reason to come in

Pick one offer or one event and stick with it. Not five discounts, one. A few ideas that work for most shops:

* A small gift with any purchase over a set amount
* A bundle, like a haircut plus a beard trim, or a wash and fold plus a free dryer sheet pack
* A punch card that starts on Saturday, so the visit leads to the next one
* A short window, like the first hour of the day, with something extra

Write it in one sentence. If you cannot say it in one sentence, customers will not remember it.

## Day 2: Fix your Google Business Profile

Before anyone walks in, a lot of them will look you up. Open your Google Business Profile and check three things: your hours for Saturday and for Thanksgiving week, your phone and website, and your newest photos. If your hours are changing for the holiday, set special hours so Google does not send people to a locked door. Then add a post about your Saturday offer. Google posts are free and show right on your listing.

## Day 3: Make one simple graphic

You need one image you can reuse everywhere: in the window, on social media, and on any screen in the shop. Keep it readable from across a room. That means the offer in large type, the date, your shop name, and nothing else. I wrote before about designing an ad people can read in five seconds, and the same rule applies here. If it takes longer than that to read, cut words until it does not.

## Day 4: Tell the people who already know you

Your best customers for Saturday are the ones who already came in this year. Send one short text or email to your list, post on Facebook and Instagram, and put a sign at the register so everyone who comes in this week hears about it. Ask regulars directly: "We are doing something special Saturday, bring a friend." A personal ask works better than any post.

## Day 5: Team up with the shop next door

Small Business Saturday is about the whole block, not just your door. Talk to one or two neighboring businesses and agree to point customers to each other. A barbershop can hand out a card for the coffee shop across the street, and the coffee shop can do the same in return. It costs nothing, and customers like being sent somewhere good. If your town or local business association is promoting the day, ask to be added to their list.

## Day 6: Prepare the shop for a busy day

Think through what slows you down when it gets crowded. Do you have enough change, bags, and supplies? Is your card reader charged and working? Does someone know how to run the register if you are busy with a customer? Clean the window and the entrance. First impressions matter more on a day when new people walk in.

Also plan how you will capture new customers. A simple sign up sheet or a QR code to join your text list is enough. The goal of Saturday is not one sale. It is meeting people who will come back in December and January.

## Day 7: Run the day and follow up

On Saturday, take a few photos of the shop busy and post them during the day. People are more likely to stop by a place that looks lively. Thank every customer, mention your punch card or list, and keep a rough count of how many new faces you saw.

The follow up is where most shops drop the ball. Within a week, send one message to everyone who joined your list on Saturday with a reason to come back. That is what turns one good day into steady business through the slow winter months.

## Keep it simple

None of this needs a big budget or a marketing agency. It needs one offer, one graphic, an updated listing, and a few conversations with customers and neighbors. Start today and you will be ready by next Saturday.

If you run a shop in New Haven or Bridgeport and want to talk about getting in front of more local customers, you can reach me at tcantave61@gmail.com.
`,"../content/posts/sql-left-join-not-exists-find-missing-records.md":`---
title: Finding Records That Do Not Match with SQL LEFT JOIN and NOT EXISTS
date: 2026-12-07
excerpt: How I find rows with no partner in another table using SQL LEFT JOIN with IS NULL and NOT EXISTS, plus the WHERE clause and NOT IN traps that return wrong answers silently, by a Connecticut software developer and AI evaluator.
---
Some version of the same question shows up in almost every data job I touch. Which invoices never got paid? Which customers have no orders this month? Which shipments never got a delivery confirmation? Years of delivery and logistics operations taught me that the records that did not match are usually the ones that cost money.

In SQL, all of these are the same problem: find the rows in one table that have no partner in another table. There are a few ways to write that query, and two of them have traps that return the wrong answer without any error. Here is how I write it now, and the mistakes I learned to avoid.

## The example tables

Two small tables are enough to show everything:

* invoices: id, customer, amount
* payments: id, invoice_id, amount, status

A payment row points at an invoice through invoice_id. Status can be settled or failed. The question is simple: which invoices have no settled payment?

## Approach 1: LEFT JOIN and look for NULL

A LEFT JOIN keeps every row from the left table. When a row on the left has no match on the right, the columns from the right side come back as NULL. So the rows you want are the ones where the right side is NULL.

\`\`\`sql
SELECT i.id, i.customer
FROM invoices AS i
LEFT JOIN payments AS p
  ON p.invoice_id = i.id
 AND p.status = 'settled'
WHERE p.id IS NULL;
\`\`\`

Two details matter here.

First, check a column that can never be NULL in a real match. I use the primary key, p.id. If you check a column like p.amount and some real payments have a NULL amount, those invoices will show up as unpaid when they are not.

Second, the status filter lives in the ON clause, not the WHERE clause. That leads to the first trap.

## Trap 1: filtering the right table in WHERE

This version looks reasonable and returns nothing at all:

\`\`\`sql
SELECT i.id, i.customer
FROM invoices AS i
LEFT JOIN payments AS p ON p.invoice_id = i.id
WHERE p.status = 'settled'
  AND p.id IS NULL;
\`\`\`

The join runs first. For an invoice with no payment, every p column is NULL, including p.status. Then WHERE asks for rows where p.status equals settled and p.id is NULL at the same time. A row with no payment fails the first test, and a row with a payment fails the second. The result is always empty.

The rule I follow: conditions about which right side rows count as a match go in ON. The IS NULL check that finds missing matches goes in WHERE.

## Approach 2: NOT EXISTS

This is the version I reach for most often now, because it reads almost exactly like the question.

\`\`\`sql
SELECT i.id, i.customer
FROM invoices AS i
WHERE NOT EXISTS (
  SELECT 1
  FROM payments AS p
  WHERE p.invoice_id = i.id
    AND p.status = 'settled'
);
\`\`\`

For each invoice, the database checks whether at least one settled payment points at it. If none exists, the invoice is returned. The SELECT 1 inside is a convention: the subquery only has to prove a row exists, so the column you select does not matter.

NOT EXISTS has another advantage. It can never return the same invoice twice, no matter how many payments an invoice has. A join can, and that causes double counting when you later add up amounts.

## Trap 2: NOT IN with a NULL in the list

This one looks like the most natural way to write the query:

\`\`\`sql
SELECT id
FROM invoices
WHERE id NOT IN (SELECT invoice_id FROM payments);
\`\`\`

It works until a single payment row has a NULL invoice_id, which happens with imported data more often than you would think. Then it returns zero rows.

The reason is how SQL handles NULL. A NOT IN check against a list is the same as saying the value is not equal to each item. Comparing anything to NULL gives unknown instead of true or false, so the whole check can never be true. One NULL in the subquery silently empties the result.

If you must use NOT IN, filter the NULLs out of the subquery with WHERE invoice_id IS NOT NULL. Better yet, use NOT EXISTS, which does not have this problem.

## Try it yourself in Python

You do not need a database server to test this. Python ships with sqlite3, and an in memory database is perfect for checking a query before it touches real data.

\`\`\`python
import sqlite3

con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE invoices (id INTEGER PRIMARY KEY, customer TEXT, amount REAL);
CREATE TABLE payments (id INTEGER PRIMARY KEY, invoice_id INTEGER, amount REAL, status TEXT);
INSERT INTO invoices VALUES (1, 'Shop A', 120.0), (2, 'Shop B', 80.0), (3, 'Shop C', 45.5);
INSERT INTO payments VALUES (1, 1, 120.0, 'settled'), (2, 2, 80.0, 'failed'), (3, NULL, 20.0, 'settled');
""")

unpaid = """
SELECT i.id, i.customer
FROM invoices AS i
WHERE NOT EXISTS (
  SELECT 1 FROM payments AS p
  WHERE p.invoice_id = i.id AND p.status = 'settled'
)
ORDER BY i.id
"""
print(con.execute(unpaid).fetchall())

trap = "SELECT id FROM invoices WHERE id NOT IN (SELECT invoice_id FROM payments)"
print(con.execute(trap).fetchall())
\`\`\`

The output:

\`\`\`text
[(2, 'Shop B'), (3, 'Shop C')]
[]
\`\`\`

Shop B had only a failed payment and Shop C had none, so both are correctly listed as unpaid. The NOT IN version returns an empty list because of the one payment with a NULL invoice_id. Same data, same question, completely different answer.

## A habit that catches mistakes

Whenever I write a query that finds missing matches, I also count the matches and check the arithmetic. Rows with a match plus rows without a match should equal the total number of rows in the left table. If the numbers do not add up, either a join is duplicating rows or a NULL is hiding something. It takes thirty seconds and has saved me more than once.

## The short version

Use NOT EXISTS when you can. Use LEFT JOIN with IS NULL on a primary key when you also need columns from both sides. Put match conditions in ON, not WHERE. Avoid NOT IN against any column that might contain NULL. And always check that your counts add up before you trust the result.
`,"../content/posts/sql-window-functions-running-totals.md":`---
title: Running Totals, Rankings and Rolling Averages With SQL Window Functions
date: 2026-12-25
excerpt: How I use SQL window functions in SQLite (SUM OVER, AVG with a frame, RANK, ROW_NUMBER and LAG) to get running totals, rolling averages, rankings, the latest row per group and last week's value without extra queries or Python loops.
---
For a long time, any report question with the word "so far" or "compared to" in it sent me back to Python. Running total so far this month? Load the rows, loop, keep a sum. Best week for each location? Group, sort, pick the first. It worked, but the logic lived in two places: the query pulled raw rows and the script did the real thinking. Window functions moved most of that thinking back into SQL, where the data already is.

A window function calculates something across a set of rows that are related to the current row, but unlike \`GROUP BY\` it does not collapse those rows into one. Every row stays in the result and gets an extra column. That one difference is what makes them so useful for reports.

## The sample data

I will use a tiny table of weekly sales for two locations. The numbers are made up for the example. SQLite has supported window functions since version 3.25, and the copy bundled with current Python versions is far newer than that, so this all runs with nothing to install.

\`\`\`python
import sqlite3

rows = [
    (1, "north", 120), (1, "south", 90),
    (2, "north", 150), (2, "south", 80),
    (3, "north", 110), (3, "south", 130),
    (4, "north", 170), (4, "south", 125),
]

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE sales (week INTEGER, store TEXT, amount INTEGER)")
con.executemany("INSERT INTO sales VALUES (?, ?, ?)", rows)
print(sqlite3.sqlite_version)
\`\`\`

## Running totals with SUM OVER

The \`OVER\` clause is what turns an ordinary aggregate into a window function. \`PARTITION BY\` splits the rows into groups, here one per store, and \`ORDER BY\` inside the window tells SQL which rows count as "so far."

\`\`\`sql
SELECT week, store, amount,
       SUM(amount) OVER (PARTITION BY store ORDER BY week) AS running_total
FROM sales
ORDER BY store, week;
\`\`\`

For the north store that gives 120, 270, 380 and 550. The south store starts its own total at 90 because it is a separate partition. No loop, no dictionary of totals keyed by store, and the query reads close to how I would describe it out loud.

## Rolling averages with a frame

Weekly numbers jump around. A rolling average smooths that out, and window functions let me say exactly how many rows to include with a frame clause:

\`\`\`sql
SELECT week, store, amount,
       ROUND(AVG(amount) OVER (
           PARTITION BY store ORDER BY week
           ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
       ), 1) AS avg_3wk
FROM sales
ORDER BY store, week;
\`\`\`

\`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\` means this row plus the two before it. For north, week 3 averages 120, 150 and 110 to get 126.7. The first two weeks average over fewer rows because there is nothing earlier, which is worth knowing before anyone reads too much into the first values in a report.

## Ranking with RANK

To see which location did better each week, I partition by week instead of store and rank by amount:

\`\`\`sql
SELECT week, store, amount,
       RANK() OVER (PARTITION BY week ORDER BY amount DESC) AS place
FROM sales
ORDER BY week, place;
\`\`\`

North wins weeks 1, 2 and 4, and south takes week 3 with 130. \`RANK\` gives tied rows the same place and then skips the next number. \`DENSE_RANK\` gives ties the same place without skipping. \`ROW_NUMBER\` never ties at all, which matters for the next pattern.

## The latest row per group

This is the query I used to get wrong most often. I want the most recent week for each store, with its amount. \`ROW_NUMBER\` numbers the rows inside each partition, newest first, and an outer query keeps only number one:

\`\`\`sql
SELECT store, week, amount
FROM (
    SELECT store, week, amount,
           ROW_NUMBER() OVER (PARTITION BY store ORDER BY week DESC) AS rn
    FROM sales
)
WHERE rn = 1;
\`\`\`

That returns north week 4 at 170 and south week 4 at 125. I cannot filter on a window function in the same query's \`WHERE\` clause, because windows are calculated after filtering, so the subquery is required. Using \`ROW_NUMBER\` instead of \`RANK\` here guarantees exactly one row per store even if two rows share a week.

## Last week's value with LAG

\`LAG\` reaches back to an earlier row in the partition. I use it to put last week's number right next to this week's so a reader can compare them at a glance:

\`\`\`sql
SELECT store, week, amount,
       LAG(amount) OVER (PARTITION BY store ORDER BY week) AS last_week
FROM sales
ORDER BY store, week;
\`\`\`

The first week of each store shows \`NULL\` because there is no earlier row. \`LEAD\` does the same thing in the other direction. When I need the change itself, I calculate it from these two columns in the report layer, and the \`NULL\` reminds me to handle the first week on purpose instead of by accident.

## Share of the total

An empty \`OVER\` with only a partition gives the whole group's total on every row, which makes percentages easy:

\`\`\`sql
SELECT store, week, amount,
       ROUND(100.0 * amount / SUM(amount) OVER (PARTITION BY store), 1) AS pct_of_store
FROM sales
ORDER BY store, week;
\`\`\`

Week 4 was 30.9 percent of north's four week total. The \`100.0\` matters. With plain integers, SQLite would do integer division and round everything down to zero.

## Running them from Python

The queries go straight into the same connection:

\`\`\`python
query = """
SELECT week, store, amount,
       SUM(amount) OVER (PARTITION BY store ORDER BY week) AS running_total
FROM sales
ORDER BY store, week
"""
for row in con.execute(query):
    print(row)
\`\`\`

## What changed for me

The biggest win is not speed, although letting the database do the work is usually faster than looping in Python. It is that the question and the answer live in one place. When someone asks how a running total was calculated, I can show them one query instead of a query plus forty lines of script. My rule now is simple: if the report needs every row and a number that depends on its neighbors, I reach for a window function before I reach for a loop.
`,"../content/posts/using-git-on-small-solo-projects.md":`---
title: How I Use Git on Small Solo Projects
date: 2026-11-06
excerpt: A simple Git routine for one person projects, covering ignore files, small commits, branches for experiments, undo commands and finding the change that broke something.
---
Most of my code lives in small projects with exactly one contributor: me. A screen scheduling script, a folder of Python helpers, a data cleanup tool. For a while I treated Git on those projects as a backup button. I typed a commit once a day with a message like "updates" and moved on. Then I needed to find the exact change that broke something, and a month of "updates" told me nothing.

Git is not only for teams. On a solo project it is your memory, your undo button and your safety net. Here is the simple routine I use now, with the commands that matter and the habits that make them useful.

## Start every project the same way

The first three minutes of a project decide how clean its history stays. I run this in a new folder:

\`\`\`bash
git init
git status
\`\`\`

Then, before the first commit, I create a .gitignore file. This keeps secrets, virtual environments and generated files out of the history, where they are painful to remove later.

\`\`\`text
.env
venv/
__pycache__/
*.log
output/
\`\`\`

The .env line matters most. API keys and passwords belong in that file, never in code, and the ignore file makes sure Git never picks them up. If a secret does land in a commit, treat it as exposed and rotate it. Deleting the file afterward does not remove it from the history.

## Commit small, and write messages for your future self

The habit that changed the most for me was committing one idea at a time. Not one day at a time. If I fix how a script reads dates and also rename a few variables, those are two commits.

\`\`\`bash
git status
git diff
git add reader.py
git commit
\`\`\`

I always run git status and git diff before committing. Status shows which files changed. Diff shows exactly what changed inside them. More than once that quick look has caught a debug print or a test value I forgot to remove.

Running git commit without a message flag opens your editor, which nudges you to write a real message. My rule is simple: the first line finishes the sentence "This commit will...". So instead of "updates" I write "Skip blank rows when reading order files" or "Retry API calls after a timeout". Six months later, those lines read like a changelog.

## Use a branch for anything you might throw away

Branches feel like overkill when you work alone, but they are the cheapest experiment you can run. When I want to try a different approach, I make a branch first.

\`\`\`bash
git branch retrylogic
git switch retrylogic
\`\`\`

Now I can rewrite as much as I want. If the idea works, I switch back and merge it:

\`\`\`bash
git switch main
git merge retrylogic
\`\`\`

If it does not work, I switch back to main and delete the branch with git branch and the delete option. Either way, main stays in a state I trust. This is the same thinking I used for years in manufacturing: you do not test a new process on the line that ships product. You test it on the side, then move it over once it proves itself.

## Know your undo commands

Most Git anxiety comes from not knowing how to back out. These three cover nearly everything I need on a solo project:

\`\`\`bash
git restore reader.py
git stash
git stash pop
\`\`\`

The first throws away uncommitted changes in a file and returns it to the last commit. Stash sets aside everything you are working on so you can switch tasks, and stash pop brings it back. For anything already committed, git revert creates a new commit that undoes an old one, which is safer than rewriting history.

## Find the commit that broke things

This is where good commit messages pay off. When a script that worked last week fails today, I look at the history first:

\`\`\`bash
git log
git show
\`\`\`

Log lists commits with their messages. Show displays the full change for any commit you name by its ID. With small, clearly described commits, I can usually spot the guilty change by reading the list. For harder cases, git bisect walks through the history with you, checking out commits halfway between a good version and a bad one until it narrows down the exact commit that introduced the problem. On a project with a few hundred commits, that takes only a handful of steps.

## Push somewhere off your machine

A repository that only exists on one laptop is one spilled coffee away from gone. I push every project to GitHub, private if it is not ready to share:

\`\`\`bash
git remote add origin https://github.com/yourname/yourproject.git
git push origin main
\`\`\`

After that first setup, pushing at the end of each work session is a single command, and the project is backed up with its full history.

## The routine in one paragraph

Ignore secrets before the first commit. Check status and diff before every commit. Commit one idea at a time with a message that finishes "This commit will". Use a branch for experiments. Learn restore, stash and revert so undo never feels scary. Push at the end of every session. None of this is advanced Git. It is just enough structure that when something breaks, the history tells you what happened instead of leaving you to guess.
`,"../content/posts/validating-csv-data-with-python.md":`---
title: How I Validate CSV Data With Python Before It Causes Problems
date: 2026-10-23
excerpt: Tony Cantave explains the simple Python checks he runs on CSV files to catch missing fields, bad dates and duplicates before importing them anywhere.
---
Most of the data problems I have dealt with in my career did not start with a broken system. They started with a file. A spreadsheet export with an empty column, a date typed the wrong way, the same record listed twice. When I worked on ERP and SAP integration in manufacturing, one bad row in an import file could mean a long afternoon of cleanup. Today I write Python and JavaScript samples for AI model training and build software for Local Flyer Ads, and the lesson still holds: check the data before you trust it.

Here is the simple approach I use to validate a CSV file with Python before it goes into a database, a report or another program. It uses only the standard library, so there is nothing extra to install.

Step one is deciding what good data looks like, before writing any code. I write the rules in plain language first. For a list of advertisers, the rules might be that every row needs a business name, a town and a start date; that the start date must be a real calendar date in one agreed format; that the monthly price must be a number greater than zero; and that no business appears twice. Writing the rules first keeps the script honest. If I cannot explain a rule in one sentence, I probably do not understand the data well enough yet.

Step two is checking the columns before the rows. I open the file with the csv module and read it with DictReader, which turns each row into a dictionary keyed by the header names. Before looking at a single row, I compare the header list against my list of required columns. If a required column is missing entirely, every row would fail, and a wall of identical errors helps nobody. One clear message that names the missing column is far more useful.

Step three is checking each row on its own. For every required field, I strip the surrounding spaces and flag the row if nothing is left, because a cell that holds only a space looks filled in but is really empty. For the date, I pass the text to datetime.strptime with the exact format I expect. If Python cannot parse it, the row gets flagged with the bad value included in the message, so the person fixing it can see exactly what was typed. For the price, I try to convert the text to a number and flag it if the conversion fails or the result is zero or less.

Step four is catching duplicates. As I loop through the rows, I keep a set of business names I have already seen. Before comparing, I lowercase each name and trim extra spaces, so "Sample Barbers" and "sample barbers " with a trailing space count as the same business. That kind of near duplicate slips past a quick visual check almost every time.

Two design choices make the output useful. First, the script collects every problem instead of stopping at the first one. If a file has twelve issues, I want to see all twelve at once, not fix one, rerun, and discover the next. Second, every message includes the line number. Line 2 is the first data row because line 1 holds the headers, so when someone opens the file in a spreadsheet they can jump straight to the row that needs attention. At the end, the script prints a simple count of problems found.

Day to day, I run the check by hand on any file before importing it. If it reports zero problems, the file moves on. If not, I fix the source rather than patching the data later. For files that arrive on a schedule, the same function can run at the start of an automated job and stop the job when problems are found, so bad data never reaches the next step.

My AI evaluation work taught me something that applies here too: a false alarm is costly. If a validator flags things that are not really wrong, people learn to ignore it. So I keep the rules tight and specific, and I add a new rule only when I have seen a real problem it would have caught.

Data validation is not glamorous, but it is one of the most valuable habits I know. A few dozen lines of Python can save hours of cleanup. If you work with spreadsheets or exports in a small business, start with three or four rules you can explain in a sentence each, and build from there.

Questions or ideas? Reach me at tcantave61@gmail.com.`,"../content/posts/weekly-marketing-routine-for-connecticut-small-businesses.md":`---
title: A One Hour Weekly Marketing Routine for Connecticut Small Businesses
date: 2026-11-04
excerpt: A simple one hour weekly marketing routine any Connecticut shop owner can run from a phone: check listings, take photos, post with purpose, fix the storefront, and track what works.
---
Most small business owners I talk to in Connecticut do not have a marketing problem. They have a time problem. The barber is cutting hair from open to close. The laundromat owner is fixing a machine, covering a shift, and answering the phone at the same time. Marketing becomes the thing that happens when there is a spare minute, which means it barely happens at all.

While building Local Flyer Ads and running our daily CT Business Spotlight on Facebook, Instagram and TikTok, I have settled on a simple idea: a small routine you actually do every week beats a big plan you never start. Here is the one hour weekly routine I recommend to local shop owners. It costs nothing but time, and you can run it from your phone.

## Monday: 10 minutes to check what people see

Start the week by searching for your own business the way a customer would. Search your business name, then search the service plus your town, like "laundromat New Haven" or "barbershop Bridgeport."

Look at three things:

1. Are your hours correct, including any holiday changes coming up?
2. Is the contact information on your listing current?
3. Are there new reviews or questions waiting for a reply?

Answer every new review, good or bad, in one or two calm sentences. Thank people by name when they use one. If someone had a bad experience, say you are sorry it happened and invite them to come talk to you. Future customers read your replies as closely as the reviews themselves.

## Tuesday: 15 minutes to take five photos

Most local pages go stale because nobody has new pictures. Once a week, take five real photos of your shop: a clean station, a finished haircut (with the customer's permission), a new product on the shelf, your team at work, the front window. Natural light near the door usually looks best. Hold the phone steady, wipe the lens, and keep the background tidy.

Five photos a week gives you about twenty a month, which is enough to post several times a week without ever scrambling for content.

## Wednesday: 15 minutes to post with a purpose

Pick two or three of those photos and post them. Every post should answer one question a customer might have: What do you do? When are you open? Why should I come here instead of somewhere else? What is new this week?

Keep captions short and lead with the useful part. "Open until 8 tonight, walk ins welcome" beats a long paragraph that hides the hours at the end. Mention your town naturally, because people search locally and neighbors share local posts.

If you only have the energy for one platform, choose the one your customers already use. For a lot of neighborhood shops in Connecticut that is Facebook or Instagram. Doing one well is better than doing three badly.

## Thursday: 10 minutes to make your shop do the talking

Your physical space is marketing too. Walk outside and look at your storefront the way a stranger would. Can someone driving by tell what you do in five seconds? Is the sign readable? Are your hours posted on the door?

Inside, think about what people see while they wait. Customers in a barber chair or waiting on a dryer have time and attention. A clear message about a weekly special, a referral offer, or a service they may not know you offer can turn that waiting time into extra business. That idea is a big part of why I started Local Flyer Ads, but even a clean printed sign at eye level works better than nothing.

## Friday: 10 minutes to write down what worked

This is the step most people skip, and it is the one that makes the routine better over time. Open a note on your phone and write three lines:

1. Which post got the most comments, shares, or messages?
2. Did any new customer mention how they found you?
3. What will you try differently next week?

Asking new customers "How did you hear about us?" is the cheapest market research there is. After a month of notes you will start to see patterns. Maybe photos of finished work outperform everything else. Maybe new customers keep mentioning a review reply they read. Do more of what works and drop what does not.

## Why a routine beats a campaign

I spent more than fifteen years in logistics and manufacturing before moving into software and AI work. The biggest lesson from running routes and production lines was that consistent small processes beat heroic one time efforts. A delivery route works because the same checks happen every single day. Marketing for a local shop works the same way.

You do not need a big budget, an agency, or a perfect brand. You need accurate information online, fresh real photos, short useful posts, a storefront that explains itself, and a habit of noticing what works. One hour a week is enough to start.

If you run a shop in New Haven or Bridgeport and want to talk about local advertising, you can reach me at tcantave61@gmail.com.
`,"../content/posts/what-i-learned-evaluating-ai-models.md":`---
title: What I Learned Evaluating AI Image, Video and Audio Models
date: 2026-10-14
excerpt: Tony Cantave shares three lessons from freelance AI evaluation work and how they changed the way he builds software.
---
Part of my week is spent as a freelance AI evaluator. I review output from AI models that generate images, video, audio and user interfaces, and score each one against a structured rubric. It is detailed work, and it has changed how I think about building software.

The first lesson: following instructions matters more than looking good. An image can be beautiful, but if the prompt asked for three people and the model drew four, it failed the task. A plainer result that does exactly what was asked is the better answer. That rule applies to almost everything I build now. Do what the user asked first, then make it pretty.

The second lesson: false positives are worse than misses. When you flag a problem that is not really there, you send the people training the model in the wrong direction. I would rather be precise and miss a small issue than be loud and wrong. In my own projects, that means I test carefully before I call something broken or fixed.

The third lesson: short, clear feedback beats long explanations. A tight verdict that names the exact issue is more useful than a paragraph of opinion. I bring the same habit to code reviews and client conversations.

Working on the evaluation side also makes it clear how much human judgment still sits behind these systems. Models improve because people check their work, carefully and consistently. For anyone moving into AI or software, I recommend trying evaluation work. You learn quickly what good output looks like, and you start to see the gap between a demo and something people can rely on.
`,"../content/posts/what-logistics-taught-me-about-building-software.md":`---
title: What Logistics and Manufacturing Taught Me About Building Software
date: 2026-10-24
excerpt: Tony Cantave shares the lessons from 15 years in logistics and manufacturing systems that shape how he builds software and evaluates AI today.
---
People sometimes assume that moving into software and AI means starting over. For me it felt more like changing tools. I spent more than 15 years in logistics and manufacturing systems: running regional delivery routes for time sensitive shipments, managing production with ERP and SAP integration, working as a cleanroom equipment technician, handling fleet operations and shipping. Today I write Python and JavaScript, evaluate AI output for training, and build the screen management software behind Local Flyer Ads. Almost every habit I rely on as a developer started on a loading dock, a production floor or a delivery route.

Here are the lessons that carried over most directly.

## Every system is a flow, and the bottleneck decides the speed

In a production plant you learn quickly that the line moves only as fast as its slowest station. Adding people to a station that is already keeping up changes nothing. Software works the same way. When a script or an app feels slow, the instinct is to optimize whatever code you happen to be looking at. The better move is to measure first and find the one step that is actually holding everything up. Sometimes it is a database query. Sometimes it is a network call that runs once per item when it could run once per batch. Production management trained me to look for the constraint before touching anything else.

## Write the procedure before you trust the process

Cleanroom work runs on written procedures. You do not improvise when you are servicing equipment in a controlled environment, because small mistakes are expensive and hard to undo. That habit made me a better programmer. Before I build something, I write down in plain language what it should do, what inputs it expects and what should happen when something goes wrong. That short document becomes the checklist I test against. It also makes the code easier for someone else to pick up later, including future me.

## The handoff is where things break

On a delivery route, the drive is rarely the problem. The trouble shows up at handoffs: a package that was scanned at one stop but not the next, a label that does not match the manifest, a pickup window that changed without anyone updating the schedule. Software fails at handoffs too. Most bugs I see live at the boundary between two pieces: one function returns a date as text and the next expects a date object, or an API changes a field name and the code downstream keeps running with empty values. Now I put my checks at the boundaries. Validate what comes in, confirm what goes out, and log both.

## Data entry is a design problem

ERP and SAP integration taught me that bad data rarely comes from bad people. It comes from forms that make the wrong thing easy. If a field accepts any text, someone will type a date three different ways. If a dropdown is missing the right option, people will pick the closest wrong one. When I design screens and tools now, including the scheduling side of the Local Flyer Ads software, I try to make the correct input the easiest input. Clear choices, sensible defaults and validation that explains what it wants are worth more than any cleanup script.

## Rubrics beat gut feelings

In logistics, performance is measured: on time rates, accuracy, turnaround. You cannot manage what you only feel. My AI evaluation work through Handshake AI is built on the same idea. I score image, video, audio and interface output against written rubrics rather than personal taste, because a rubric makes judgments consistent and explainable. I bring that into my own projects too. Before I call a feature done, I decide what done means and check it against that list.

## Reliability is the whole job

A time sensitive delivery route does not get partial credit. The shipment arrives on time and intact, or the route failed. That standard stays with you. In software it shows up as caring about the unglamorous parts: error handling, retries, clear logs and alerts that tell you something broke before a customer does. For a screen network running inside local shops, a display that silently stops updating is the equivalent of a missed delivery, so a lot of my effort goes into making failures visible and recoverable.

## If you are making a similar move

If you work in operations, logistics or manufacturing and you are curious about software, you are not starting from zero. You already understand flows, constraints, procedures and accountability. What you need to add is the language to express them in code. Pick one real problem from your own work, something repetitive or error prone, and automate a small piece of it with Python. Certifications helped me build structure around the fundamentals; CompTIA A+, Network+, Security+, Cloud+ and CySA+ each filled in a layer I had only seen from the outside. I am continuing my computer science degree for the same reason.

The tools changed. The way of thinking did not.

Questions or ideas? Reach me at tcantave61@gmail.com.
`,"../content/posts/why-digital-screens-beat-paper-flyers.md":`---
title: Why Digital Screens Beat Paper Flyers for Connecticut Small Businesses
date: 2026-10-20
excerpt: Why Tony Cantave built Local Flyer Ads as a digital screen network instead of a print shop, and why screens beat paper for local businesses.
---
For years, the default marketing move for a local business was a stack of paper flyers. Print a few thousand, pay someone to hand them out or drop them on doors, and hope a few people call. I spent more than 15 years on delivery routes in Connecticut, and I can tell you exactly where most of those flyers end up: in the recycling bin, unread.

That is a big reason I started Local Flyer Ads as a digital screen network instead of a print shop.

A screen inside a busy barbershop or laundromat does something a flyer cannot. It catches people while they are sitting still. Someone waiting 20 minutes for a haircut or a dryer cycle looks up at that screen over and over. A 10 second ad that plays every hour gets seen by the same neighborhood crowd again and again, and repetition is what makes local advertising work.

Screens also fix the biggest problem with print: you cannot change a flyer after it is printed. With a screen, a pizza shop can run a lunch special on Tuesday and a weekend deal on Friday without paying for a new print run. If a promotion is not working, it can be swapped the same day.

The third advantage is proof. When you pay for flyer delivery, you take it on faith that they went out. On our network, every advertiser gets a photo of their ad running live on day one and a tracked code so they can see which customers came from the screen.

Finally, there is fairness. We only take one business per category per neighborhood, so a barbershop advertising on our screens is not sitting right next to its competitor's ad.

Paper still has a place. But for a small business owner with a tight budget who needs local people to actually notice them, a screen in a place where people already wait is one of the most efficient spots to put that money.
`,"../content/posts/writing-small-tests-for-python-scripts.md":`---
title: How I Write Small Tests for Python Scripts
date: 2026-11-05
excerpt: A practical guide to adding a few simple pytest tests to everyday Python scripts, so you can change them later without breaking what already works.
---
Most of the Python I write is not a big application. It is scripts: a file that cleans a CSV, a function that formats data for a report, a helper that checks API responses. For a long time I tested those scripts the way most people do. I ran them, looked at the output, and decided it seemed fine. That works until the day you change one line and something three steps away quietly breaks.

Writing and debugging Python samples as part of my AI evaluation work changed how I think about this. When you review code all day, you learn that the bugs that hurt most are not the dramatic crashes. They are the small wrong answers nobody notices. A few tests catch those early, and they do not take long to write.

## Start by pulling logic into functions

You cannot easily test a script that does everything at the top level. The first step is moving the real work into small functions that take input and return output. Reading files, printing and calling APIs stay at the edges. The decisions live in the middle, where a test can reach them.

Here is a small example. Say a script reads order amounts as text and needs to turn them into numbers, skipping anything invalid. This lives in a file called amounts.py.

\`\`\`python
def parse_amount(text):
    cleaned = text.strip().replace("$", "").replace(",", "")
    if cleaned == "":
        return None
    try:
        value = float(cleaned)
    except ValueError:
        return None
    if value < 0:
        return None
    return round(value, 2)


def sum_file(path):
    total = 0.0
    for line in path.read_text().splitlines():
        value = parse_amount(line)
        if value is not None:
            total += value
    return round(total, 2)
\`\`\`

## Write the first tests

Install pytest with pip install pytest, then create a file whose name starts with test_, such as test_amounts.py. Every function in it whose name starts with test_ is a test.

\`\`\`python
from amounts import parse_amount

def test_plain_number():
    assert parse_amount("42") == 42.0

def test_dollar_sign_and_commas():
    assert parse_amount("$1,250.50") == 1250.5

def test_blank_is_none():
    assert parse_amount("   ") is None

def test_text_is_none():
    assert parse_amount("ten dollars") is None
\`\`\`

Run pytest in that folder and it finds the file, runs every test, and tells you which ones failed and why. Plain assert statements are enough. When one fails, pytest shows the actual value next to the expected one, which is usually all you need to find the problem.

## Test the edges, not just the happy path

The test that proves "42" becomes 42.0 is the least valuable one. The useful tests sit at the edges: blank strings, extra spaces, symbols, values that are far too large, and input in a format you did not expect. When I review code, the edge cases are where most bugs hide, and the same is true for my own scripts.

A good habit is to ask one question before writing tests: what is the strangest input this function will realistically see? Then write a test for exactly that.

## Use parametrize to keep tests short

When you have many similar cases, pytest lets you list them in one place.

\`\`\`python
import pytest
from amounts import parse_amount

@pytest.mark.parametrize("text, expected", [
    ("42", 42.0),
    ("$1,250.50", 1250.5),
    (" 7.1 ", 7.1),
    ("", None),
    ("abc", None),
])
def test_parse_amount(text, expected):
    assert parse_amount(text) == expected
\`\`\`

Each row runs as its own test. Adding a new case becomes a one line change, which means you will actually do it.

## Turn every bug into a test

This is the habit that pays off most. When something breaks, I write a test that reproduces the bug before I fix it. I run it, watch it fail, fix the code, and watch it pass. Now that bug cannot come back without the test catching it. Over time the test file becomes a record of every mistake the script has already survived.

## Keep tests fast and independent

Tests that touch real files, networks or databases get slow and unreliable. For small scripts I avoid that by passing data into functions instead of having them load it themselves. When a function really does need a file, pytest provides a built in tmp_path fixture that gives each test its own empty folder, so tests never step on each other or on your real data.

\`\`\`python
from amounts import sum_file

def test_sum_file_skips_bad_lines(tmp_path):
    sample = tmp_path / "orders.txt"
    sample.write_text("10\\n$20.50\\nnot a number\\n\\n")
    assert sum_file(sample) == 30.5
\`\`\`

That one test checks the file reading, the parsing and the skipping of bad lines together, without touching anything outside a temporary folder.

## What this changed for me

More than fifteen years in logistics and manufacturing taught me that checks built into a process beat inspection at the end. Tests are the same idea applied to code. They are not about perfection. They are about being able to change a script on Monday without worrying about what you broke in the version from Friday. Start with three tests for the function you trust least, run them every time you make a change, and add one more each time something surprises you.
`}),X="```",Z=e=>/^[-*]\s/.test(e.trim()),Q=e=>/^\d+\.\s/.test(e.trim()),$=e=>e.trim().startsWith(`|`),Fe=e=>/^#{2,3}\s/.test(e.trim()),Ie=e=>!!e.trim()&&(e.trim().startsWith(X)||Fe(e)||$(e)||Z(e)||Q(e));function Le(e){let t=e.split(`
`),n=e=>t[e]??``,r=[],i=0;for(;i<t.length;){let e=n(i).trim();if(!e){i++;continue}if(e.startsWith(X)){let e=[];for(i++;i<t.length&&!n(i).trim().startsWith(X);)e.push(n(i++));i++,r.push({type:`code`,text:e.join(`
`)});continue}if(e.startsWith(`### `)){r.push({type:`h3`,text:e.slice(4).trim()}),i++;continue}if(e.startsWith(`## `)){r.push({type:`h2`,text:e.slice(3).trim()}),i++;continue}if($(e)){let e=[];for(;i<t.length&&$(n(i));){let t=n(i).trim().replace(/^\|/,``).replace(/\|$/,``);e.push(t.split(`|`).map(e=>e.trim())),i++}r.push({type:`table`,head:e[0]??[],rows:e.slice(1).filter(e=>!e.every(e=>/^:?-{2,}:?$/.test(e)))});continue}if(Q(e)||Z(e)){let a=Q(e)?Q:Z,o=[];for(;i<t.length&&a(n(i));)o.push(n(i).trim().replace(/^([-*]|\d+\.)\s+/,``)),i++;r.push({type:Q(e)?`ol`:`ul`,items:o});continue}let a=[];for(;i<t.length&&n(i).trim()&&!Ie(n(i));)a.push(n(i).trim()),i++;r.push({type:`p`,text:a.join(` `)})}return r}var Re=e=>e.length>1&&(e.startsWith(`"`)&&e.endsWith(`"`)||e.startsWith(`'`)&&e.endsWith(`'`))?e.slice(1,-1):e;function ze(e,t){let n=e.split(`/`).pop().replace(/\.md$/,``),r=t.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/),i={};(r?.[1]??``).split(`
`).forEach(e=>{let t=e.indexOf(`:`);t>0&&(i[e.slice(0,t).trim()]=Re(e.slice(t+1).trim()))});let a=(r?.[2]??t).trim();return{slug:n,title:i.title??n,date:i.date??``,excerpt:i.excerpt??``,paragraphs:a.split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean),blocks:Le(a)}}var Be=Object.entries(Pe).map(([e,t])=>ze(e,t)).sort((e,t)=>t.date.localeCompare(e.date)),Ve=e=>Be.find(t=>t.slug===e),He=e=>new Date(e+`T12:00:00Z`).toLocaleDateString(`en-US`,{year:`numeric`,month:`long`,day:`numeric`,timeZone:`UTC`});export{T as A,o as B,N as C,M as D,y as E,d as F,g as I,E as L,p as M,D as N,A as O,b as P,_ as R,w as S,j as T,c as V,V as _,J as a,F as b,ke as c,ue as d,ce as f,B as g,P as h,Y as i,m as j,f as k,_e as l,ie as m,Ve as n,Ne as o,U as p,Be as r,Me as s,He as t,de as u,z as v,h as w,I as x,L as y,u as z};