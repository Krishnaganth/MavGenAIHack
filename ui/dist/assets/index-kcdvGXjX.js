var gy=Object.defineProperty;var xy=(t,e,n)=>e in t?gy(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Jn=(t,e,n)=>xy(t,typeof e!="symbol"?e+"":e,n);function Cc(t,e){for(var n=0;n<e.length;n++){const i=e[n];if(typeof i!="string"&&!Array.isArray(i)){for(const r in i)if(r!=="default"&&!(r in t)){const s=Object.getOwnPropertyDescriptor(i,r);s&&Object.defineProperty(t,r,s.get?s:{enumerable:!0,get:()=>i[r]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function rh(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}function T0(t){if(t.__esModule)return t;var e=t.default;if(typeof e=="function"){var n=function i(){return this instanceof i?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};n.prototype=e.prototype}else n={};return Object.defineProperty(n,"__esModule",{value:!0}),Object.keys(t).forEach(function(i){var r=Object.getOwnPropertyDescriptor(t,i);Object.defineProperty(n,i,r.get?r:{enumerable:!0,get:function(){return t[i]}})}),n}var A0={exports:{}},Rc={},C0={exports:{}},tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var co=Symbol.for("react.element"),vy=Symbol.for("react.portal"),_y=Symbol.for("react.fragment"),yy=Symbol.for("react.strict_mode"),Sy=Symbol.for("react.profiler"),My=Symbol.for("react.provider"),Ey=Symbol.for("react.context"),by=Symbol.for("react.forward_ref"),wy=Symbol.for("react.suspense"),Ty=Symbol.for("react.memo"),Ay=Symbol.for("react.lazy"),Bp=Symbol.iterator;function Cy(t){return t===null||typeof t!="object"?null:(t=Bp&&t[Bp]||t["@@iterator"],typeof t=="function"?t:null)}var R0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},N0=Object.assign,P0={};function ea(t,e,n){this.props=t,this.context=e,this.refs=P0,this.updater=n||R0}ea.prototype.isReactComponent={};ea.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ea.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function L0(){}L0.prototype=ea.prototype;function sh(t,e,n){this.props=t,this.context=e,this.refs=P0,this.updater=n||R0}var ah=sh.prototype=new L0;ah.constructor=sh;N0(ah,ea.prototype);ah.isPureReactComponent=!0;var zp=Array.isArray,I0=Object.prototype.hasOwnProperty,oh={current:null},D0={key:!0,ref:!0,__self:!0,__source:!0};function U0(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)I0.call(e,i)&&!D0.hasOwnProperty(i)&&(r[i]=e[i]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];r.children=c}if(t&&t.defaultProps)for(i in l=t.defaultProps,l)r[i]===void 0&&(r[i]=l[i]);return{$$typeof:co,type:t,key:s,ref:o,props:r,_owner:oh.current}}function Ry(t,e){return{$$typeof:co,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function lh(t){return typeof t=="object"&&t!==null&&t.$$typeof===co}function Ny(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var jp=/\/+/g;function ru(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Ny(""+t.key):e.toString(36)}function Ml(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case co:case vy:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+ru(o,0):i,zp(r)?(n="",t!=null&&(n=t.replace(jp,"$&/")+"/"),Ml(r,e,n,"",function(u){return u})):r!=null&&(lh(r)&&(r=Ry(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(jp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",zp(t))for(var l=0;l<t.length;l++){s=t[l];var c=i+ru(s,l);o+=Ml(s,e,n,c,r)}else if(c=Cy(t),typeof c=="function")for(t=c.call(t),l=0;!(s=t.next()).done;)s=s.value,c=i+ru(s,l++),o+=Ml(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Co(t,e,n){if(t==null)return t;var i=[],r=0;return Ml(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Py(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Mn={current:null},El={transition:null},Ly={ReactCurrentDispatcher:Mn,ReactCurrentBatchConfig:El,ReactCurrentOwner:oh};function k0(){throw Error("act(...) is not supported in production builds of React.")}tt.Children={map:Co,forEach:function(t,e,n){Co(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Co(t,function(){e++}),e},toArray:function(t){return Co(t,function(e){return e})||[]},only:function(t){if(!lh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};tt.Component=ea;tt.Fragment=_y;tt.Profiler=Sy;tt.PureComponent=sh;tt.StrictMode=yy;tt.Suspense=wy;tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ly;tt.act=k0;tt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=N0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=oh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)I0.call(e,c)&&!D0.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];i.children=l}return{$$typeof:co,type:t.type,key:r,ref:s,props:i,_owner:o}};tt.createContext=function(t){return t={$$typeof:Ey,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:My,_context:t},t.Consumer=t};tt.createElement=U0;tt.createFactory=function(t){var e=U0.bind(null,t);return e.type=t,e};tt.createRef=function(){return{current:null}};tt.forwardRef=function(t){return{$$typeof:by,render:t}};tt.isValidElement=lh;tt.lazy=function(t){return{$$typeof:Ay,_payload:{_status:-1,_result:t},_init:Py}};tt.memo=function(t,e){return{$$typeof:Ty,type:t,compare:e===void 0?null:e}};tt.startTransition=function(t){var e=El.transition;El.transition={};try{t()}finally{El.transition=e}};tt.unstable_act=k0;tt.useCallback=function(t,e){return Mn.current.useCallback(t,e)};tt.useContext=function(t){return Mn.current.useContext(t)};tt.useDebugValue=function(){};tt.useDeferredValue=function(t){return Mn.current.useDeferredValue(t)};tt.useEffect=function(t,e){return Mn.current.useEffect(t,e)};tt.useId=function(){return Mn.current.useId()};tt.useImperativeHandle=function(t,e,n){return Mn.current.useImperativeHandle(t,e,n)};tt.useInsertionEffect=function(t,e){return Mn.current.useInsertionEffect(t,e)};tt.useLayoutEffect=function(t,e){return Mn.current.useLayoutEffect(t,e)};tt.useMemo=function(t,e){return Mn.current.useMemo(t,e)};tt.useReducer=function(t,e,n){return Mn.current.useReducer(t,e,n)};tt.useRef=function(t){return Mn.current.useRef(t)};tt.useState=function(t){return Mn.current.useState(t)};tt.useSyncExternalStore=function(t,e,n){return Mn.current.useSyncExternalStore(t,e,n)};tt.useTransition=function(){return Mn.current.useTransition()};tt.version="18.3.1";C0.exports=tt;var I=C0.exports;const ne=rh(I),Iy=Cc({__proto__:null,default:ne},[I]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dy=I,Uy=Symbol.for("react.element"),ky=Symbol.for("react.fragment"),Fy=Object.prototype.hasOwnProperty,Oy=Dy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,By={key:!0,ref:!0,__self:!0,__source:!0};function F0(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Fy.call(e,i)&&!By.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Uy,type:t,key:s,ref:o,props:r,_owner:Oy.current}}Rc.Fragment=ky;Rc.jsx=F0;Rc.jsxs=F0;A0.exports=Rc;var a=A0.exports;const zy=rh(a),jy=Cc({__proto__:null,default:zy},[a]);var jr,Hy=(jr=class extends Error{constructor(n){super(new.target.formatMessage(new.target.kind,n.message,n.code,n.docsUrl),{cause:n.cause});Jn(this,"clerkError",!0);Jn(this,"code");Jn(this,"longMessage");Jn(this,"docsUrl");Jn(this,"cause");Object.setPrototypeOf(this,jr.prototype),this.code=n.code,this.docsUrl=n.docsUrl,this.longMessage=n.longMessage,this.cause=n.cause}get name(){return this.constructor.name}toString(){return`[${this.name}]
Message:${this.message}`}static formatMessage(n,i,r,s){const o="Clerk:",l=new RegExp(o.replace(" ","\\s*"),"i");return i=i.replace(l,""),i=`${o} ${i.trim()}

(code="${r}")

`,s&&(i+=`

Docs: ${s}`),i}},Jn(jr,"kind","ClerkError"),jr),Hr,Gy=(Hr=class extends Hy{constructor(n,i){super({...i,message:n});Jn(this,"clerkRuntimeError",!0);Object.setPrototypeOf(this,Hr.prototype)}},Jn(Hr,"kind","ClerkRuntimeError"),Hr);const O0=`To use an existing Clerk app, run:
npx clerk@latest link
npx clerk@latest env pull

For production keys, run:
npx clerk@latest env pull --instance prod`,B0="Or copy keys from https://dashboard.clerk.com/~/api-keys into your .env file.",Hp=`To create a new Clerk app, run:
npx clerk@latest init

'npx clerk@latest init' does not need a Clerk account and writes temporary dev keys.

${O0}

${B0}`,Vy=`${O0}

${B0}`,Wy=Object.freeze({InvalidProxyUrlErrorMessage:"The proxyUrl passed to Clerk is invalid. The expected value for proxyUrl is an absolute URL or a relative path with a leading '/'. (key={{url}})",InvalidPublishableKeyErrorMessage:`The publishableKey passed to Clerk is invalid (key={{key}}, expected format: pk_test_... or pk_live_...).

${Hp}`,MissingPublishableKeyErrorMessage:`Clerk keys are missing from your environment.

${Hp}`,MissingSecretKeyErrorMessage:`Missing secretKey.

${Vy}`,MissingClerkProvider:"{{source}} can only be used within the <ClerkProvider /> component. Learn more: https://clerk.com/docs/components/clerk-provider"});function z0({packageName:t,customMessages:e}){let n=t;function i(s,o){if(!o)return`${n}: ${s}`;let l=s;const c=s.matchAll(/{{([a-zA-Z0-9-_]+)}}/g);for(const u of c){const f=(o[u[1]]||"").toString();l=l.replace(`{{${u[1]}}}`,f)}return`${n}: ${l}`}const r={...Wy,...e};return{setPackageName({packageName:s}){return typeof s=="string"&&(n=s),this},setMessages({customMessages:s}){return Object.assign(r,s||{}),this},throwInvalidPublishableKeyError(s){throw new Error(i(r.InvalidPublishableKeyErrorMessage,s))},throwInvalidProxyUrl(s){throw new Error(i(r.InvalidProxyUrlErrorMessage,s))},throwMissingPublishableKeyError(){throw new Error(i(r.MissingPublishableKeyErrorMessage))},throwMissingSecretKeyError(){throw new Error(i(r.MissingSecretKeyErrorMessage))},throwMissingClerkProviderError(s){throw new Error(i(r.MissingClerkProvider,s))},throw(s){throw new Error(i(s))}}}const Xy={strict_mfa:{afterMinutes:10,level:"multi_factor"},strict:{afterMinutes:10,level:"second_factor"},moderate:{afterMinutes:60,level:"second_factor"},lax:{afterMinutes:1440,level:"second_factor"}},$y=new Set(["first_factor","second_factor","multi_factor"]),qy=new Set(["strict_mfa","strict","moderate","lax"]),Gp=new Set(["o","org","organization"]),Vp=new Set(["u","user"]),Yy=t=>typeof t=="number"&&t>0,Ky=t=>$y.has(t),Zy=t=>qy.has(t),Wp=t=>typeof t=="number"&&Number.isFinite(t)&&(t===-1||t>=0),su=t=>t.replace(/^(org:)*/,"org:"),Jy=(t,e)=>{const{orgId:n,orgRole:i,orgPermissions:r}=e,s=t.role!==void 0,o=t.permission!==void 0;return!s&&!o?"skip":s&&typeof t.role!="string"||o&&typeof t.permission!="string"||!n||s&&(typeof i!="string"||!i||su(i)!==su(t.role))||o&&(!Array.isArray(r)||!r.includes(su(t.permission)))?"fail":"pass"},Xp=(t,e)=>{const{org:n,user:i}=eS(t),[r,s]=e.split(":"),o=s!==void 0,l=r,c=s||r;if(o&&!Gp.has(l)&&!Vp.has(l))throw new Error(`Invalid scope: ${l}`);if(o){if(Gp.has(l))return n.includes(c);if(Vp.has(l))return i.includes(c)}return[...n,...i].includes(c)},Qy=(t,e)=>{const{features:n,plans:i}=e,r=t.feature!==void 0,s=t.plan!==void 0;if(!r&&!s)return"skip";if(r&&typeof t.feature!="string"||s&&typeof t.plan!="string")return"fail";if(r){if(typeof n!="string"||!n)return"fail";try{if(!Xp(n,t.feature))return"fail"}catch{return"fail"}}if(s){if(typeof i!="string"||!i)return"fail";try{if(!Xp(i,t.plan))return"fail"}catch{return"fail"}}return"pass"},eS=t=>{const e=[],n=[];if(!t)return{org:e,user:n};const i=t.split(",");for(let r=0;r<i.length;r++){const s=i[r].trim(),o=s.indexOf(":");if(o===-1)throw new Error(`Invalid claim element (missing colon): ${s}`);const l=s.slice(0,o),c=s.slice(o+1);l==="o"?e.push(c):l==="u"?n.push(c):(l==="ou"||l==="uo")&&(e.push(c),n.push(c))}return{org:e,user:n}},tS=t=>{if(!t)return!1;const e=r=>typeof r=="string"?Xy[r]:r,n=typeof t=="string"&&Zy(t),i=typeof t=="object"&&Ky(t.level)&&Yy(t.afterMinutes);return n||i?e.bind(null,t):!1},nS=(t,{factorVerificationAge:e})=>{if(t.reverification===void 0)return"skip";if(!e||!Array.isArray(e)||e.length!==2||!Wp(e[0])||!Wp(e[1]))return"fail";const n=tS(t.reverification);if(!n)return"fail";const{level:i,afterMinutes:r}=n(),[s,o]=e;if(s===-1&&o===-1)return"fail";const l=s!==-1&&r>s,c=o!==-1&&r>o;switch(i){case"first_factor":return l?"pass":"fail";case"second_factor":return o===-1?l?"pass":"fail":c?"pass":"fail";case"multi_factor":return o===-1?l?"pass":"fail":s===-1?"fail":l&&c?"pass":"fail"}},iS=t=>t.some(e=>e==="pass")&&t.every(e=>e==="pass"||e==="skip"),rS=t=>e=>t.userId?iS([Jy(e,t),Qy(e,t),nS(e,t)]):!1,sS=({authObject:{sessionId:t,sessionStatus:e,userId:n,actor:i,orgId:r,orgRole:s,orgSlug:o,signOut:l,getToken:c,has:u,sessionClaims:f},options:{treatPendingAsSignedOut:h=!0}})=>{if(t===void 0&&n===void 0)return{actor:void 0,getToken:c,has:()=>!1,isLoaded:!1,isSignedIn:void 0,orgId:void 0,orgRole:void 0,orgSlug:void 0,sessionClaims:void 0,sessionId:t,signOut:l,userId:n};if(t===null&&n===null)return{actor:null,getToken:c,has:()=>!1,isLoaded:!0,isSignedIn:!1,orgId:null,orgRole:null,orgSlug:null,sessionClaims:null,sessionId:t,signOut:l,userId:n};if(h&&e==="pending")return{actor:null,getToken:c,has:()=>!1,isLoaded:!0,isSignedIn:!1,orgId:null,orgRole:null,orgSlug:null,sessionClaims:null,sessionId:null,signOut:l,userId:null};if(t&&f&&n&&r&&s)return{actor:i||null,getToken:c,has:u,isLoaded:!0,isSignedIn:!0,orgId:r,orgRole:s,orgSlug:o||null,sessionClaims:f,sessionId:t,signOut:l,userId:n};if(t&&f&&n&&!r)return{actor:i||null,getToken:c,has:u,isLoaded:!0,isSignedIn:!0,orgId:null,orgRole:null,orgSlug:null,sessionClaims:f,sessionId:t,signOut:l,userId:n}},$p=(t,e,n)=>!t&&n?aS(n):oS(e),aS=t=>{const e=t.userId,n=t.user,i=t.sessionId,r=t.sessionStatus,s=t.sessionClaims;return{userId:e,user:n,sessionId:i,session:t.session,sessionStatus:r,sessionClaims:s,organization:t.organization,orgId:t.orgId,orgRole:t.orgRole,orgPermissions:t.orgPermissions,orgSlug:t.orgSlug,actor:t.actor,factorVerificationAge:t.factorVerificationAge}},oS=t=>{var v,M,x,d;const e=t.user?t.user.id:t.user,n=t.user,i=t.session?t.session.id:t.session,r=t.session,s=(v=t.session)==null?void 0:v.status,o=t.session?(x=(M=t.session.lastActiveToken)==null?void 0:M.jwt)==null?void 0:x.claims:null,l=t.session?t.session.factorVerificationAge:null,c=r==null?void 0:r.actor,u=t.organization,f=t.organization?t.organization.id:t.organization,h=u==null?void 0:u.slug,p=u&&((d=n==null?void 0:n.organizationMemberships)==null?void 0:d.find(g=>g.organization.id===f)),m=p&&p.permissions;return{userId:e,user:n,sessionId:i,session:r,sessionStatus:s,sessionClaims:o,organization:u,orgId:f,orgRole:p&&p.role,orgSlug:h,orgPermissions:m,actor:c,factorVerificationAge:l}},lS=()=>{try{return!1}catch{}return!1},cS=()=>{try{return!1}catch{}return!1},uS=()=>{try{return!0}catch{}return!1},dS="METHOD_CALLED",fS=.1;function hS(t,e){return{event:dS,eventSamplingRate:fS,payload:{method:t,...e}}}var qp=Object.prototype.hasOwnProperty;function Yp(t,e,n){for(n of t.keys())if(Na(n,e))return n}function Na(t,e){var n,i,r;if(t===e)return!0;if(t&&e&&(n=t.constructor)===e.constructor){if(n===Date)return t.getTime()===e.getTime();if(n===RegExp)return t.toString()===e.toString();if(n===Array){if((i=t.length)===e.length)for(;i--&&Na(t[i],e[i]););return i===-1}if(n===Set){if(t.size!==e.size)return!1;for(i of t)if(r=i,r&&typeof r=="object"&&(r=Yp(e,r),!r)||!e.has(r))return!1;return!0}if(n===Map){if(t.size!==e.size)return!1;for(i of t)if(r=i[0],r&&typeof r=="object"&&(r=Yp(e,r),!r)||!Na(i[1],e.get(r)))return!1;return!0}if(n===ArrayBuffer)t=new Uint8Array(t),e=new Uint8Array(e);else if(n===DataView){if((i=t.byteLength)===e.byteLength)for(;i--&&t.getInt8(i)===e.getInt8(i););return i===-1}if(ArrayBuffer.isView(t)){if((i=t.byteLength)===e.byteLength)for(;i--&&t[i]===e[i];);return i===-1}if(!n||typeof t=="object"){i=0;for(n in t)if(qp.call(t,n)&&++i&&!qp.call(e,n)||!(n in e)||!Na(t[n],e[n]))return!1;return Object.keys(e).length===i}}return t!==t&&e!==e}function pS(t,e){if(!t)throw typeof e=="string"?new Error(e):new Error(`${e.displayName} not found`)}const ta=(t,e)=>{const{assertCtxFn:n=pS}={},i=ne.createContext(void 0);return i.displayName=t,[i,()=>{const o=ne.useContext(i);return n(o,`${t} not found`),o.value},()=>{const o=ne.useContext(i);return o?o.value:{}}]},[mS,j0]=ta("ClerkInstanceContext"),[HN,gS]=ta("InitialStateContext");function xS(){const t=gS();if(t instanceof Promise){if("use"in ne&&typeof ne.use=="function")return ne.use(t);throw new Error("initialState cannot be a promise if React version is less than 19")}return t}ne.createContext({});ta("CheckoutContext");function vS(t){if(!ne.useContext(mS)){if(typeof t=="function"){t();return}throw new Error(`${t} can only be used within the <ClerkProvider /> component.

Possible fixes:
1. Ensure that the <ClerkProvider /> is correctly wrapping your application where this component is used.
2. Check for multiple versions of the \`@clerk/shared\` package in your project. Use a tool like \`npm ls @clerk/shared\` to identify multiple versions, and update your dependencies to only rely on one.

Learn more: https://clerk.com/docs/components/clerk-provider`.trim())}}function _S(t){const e=function(){};let n;return n=new Proxy(e,{get(i,r){if(r!=="then")return r==="toString"?()=>`[${t}]`:r===Symbol.toPrimitive?()=>0:n},apply(){return n},construct(){return n},has(){return!1},set(){return!1}}),n}_S("ClerkMockQueryClient");typeof window<"u"?ne.useLayoutEffect:ne.useEffect;const Kp=Na,yS=t=>{const e=I.useRef(t);return I.useEffect(()=>{e.current=t},[t]),e.current},Pn=(t,e,n)=>{const i=!!n,r=I.useRef(n);I.useEffect(()=>{r.current=n},[n]),I.useEffect(()=>{if(!i||!t)return()=>{};const s=(...o)=>{r.current&&r.current(...o)};return t.on(e,s),()=>{t.off(e,s)}},[i,e,t,r])},H0=ne.createContext(null);H0.displayName="ElementsContext";const SS=(t,e)=>{if(!t)throw new Error(`Could not find Elements context; You need to wrap the part of your app that ${e} in an <Elements> provider.`);return t},Gl=t=>t!==null&&typeof t=="object",MS=(t,e,n)=>Gl(t)?Object.keys(t).reduce((i,r)=>{const s=!Gl(e)||!G0(t[r],e[r]);return n.includes(r)?(s&&console.warn(`Unsupported prop change: options.${r} is not a mutable property.`),i):s?{...i||{},[r]:t[r]}:i},null):null,Zp="[object Object]",G0=(t,e)=>{if(!Gl(t)||!Gl(e))return t===e;const n=Array.isArray(t);if(n!==Array.isArray(e))return!1;const i=Object.prototype.toString.call(t)===Zp;if(i!==(Object.prototype.toString.call(e)===Zp))return!1;if(!i&&!n)return t===e;const r=Object.keys(t),s=Object.keys(e);if(r.length!==s.length)return!1;const o={};for(let h=0;h<r.length;h+=1)o[r[h]]=!0;for(let h=0;h<s.length;h+=1)o[s[h]]=!0;const l=Object.keys(o);if(l.length!==r.length)return!1;const c=t,u=e,f=h=>G0(c[h],u[h]);return l.every(f)},Jp=t=>SS(ne.useContext(H0),t),ES=t=>t.charAt(0).toUpperCase()+t.slice(1),bS=(t,e)=>{const n=`${ES(t)}Element`,s=e?o=>{Jp(`mounts <${n}>`);const{id:l,className:c}=o;return ne.createElement("div",{id:l,className:c})}:({id:o,className:l,fallback:c,options:u={},onBlur:f,onFocus:h,onReady:p,onChange:m,onEscape:v,onClick:M,onLoadError:x,onLoaderStart:d,onNetworksChange:g,onConfirm:_,onCancel:S,onShippingAddressChange:E,onShippingRateChange:w})=>{const y=Jp(`mounts <${n}>`),b="elements"in y?y.elements:null,[P,C]=ne.useState(null),N=ne.useRef(null),O=ne.useRef(null),[Z,D]=I.useState(!1);Pn(P,"blur",f),Pn(P,"focus",h),Pn(P,"escape",v),Pn(P,"click",M),Pn(P,"loaderror",x),Pn(P,"loaderstart",d),Pn(P,"networkschange",g),Pn(P,"confirm",_),Pn(P,"cancel",S),Pn(P,"shippingaddresschange",E),Pn(P,"shippingratechange",w),Pn(P,"change",m);let $;p&&($=()=>{D(!0),p(P)}),Pn(P,"ready",$),ne.useLayoutEffect(()=>{if(N.current===null&&O.current!==null&&b){let j=null;b&&(j=b.create(t,u)),N.current=j,C(j),j&&j.mount(O.current)}},[b,u]);const G=yS(u);return ne.useEffect(()=>{if(!N.current)return;const j=MS(u,G,["paymentRequest"]);j&&"update"in N.current&&N.current.update(j)},[u,G]),ne.useLayoutEffect(()=>()=>{if(N.current&&typeof N.current.destroy=="function")try{N.current.destroy(),N.current=null}catch{}},[]),ne.createElement(ne.Fragment,null,!Z&&c,ne.createElement("div",{id:o,style:{height:Z?"unset":"0px",visibility:Z?"visible":"hidden"},className:l,ref:O}))};return s.displayName=n,s.__elementType=t,s};bS("payment",typeof window>"u");ta("PaymentElementContext");ta("StripeUtilsContext");const[GN,,wS]=ta("PortalProvider"),TS=()=>{const t=wS();return t&&"getContainer"in t&&t.getContainer?t.getContainer:()=>null},Nc=z0({packageName:"@clerk/react"});function AS(t){Nc.setMessages(t).setPackageName(t)}const V0=j0,ch=t=>{vS(()=>{Nc.throwMissingClerkProviderError({source:t})})};var W0={exports:{}},Bn={},X0={exports:{}},$0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,U){var X=H.length;H.push(U);e:for(;0<X;){var J=X-1>>>1,de=H[J];if(0<r(de,U))H[J]=U,H[X]=de,X=J;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var U=H[0],X=H.pop();if(X!==U){H[0]=X;e:for(var J=0,de=H.length,Q=de>>>1;J<Q;){var z=2*(J+1)-1,ce=H[z],ue=z+1,B=H[ue];if(0>r(ce,X))ue<de&&0>r(B,ce)?(H[J]=B,H[ue]=X,J=ue):(H[J]=ce,H[z]=X,J=z);else if(ue<de&&0>r(B,X))H[J]=B,H[ue]=X,J=ue;else break e}}return U}function r(H,U){var X=H.sortIndex-U.sortIndex;return X!==0?X:H.id-U.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var c=[],u=[],f=1,h=null,p=3,m=!1,v=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(H){for(var U=n(u);U!==null;){if(U.callback===null)i(u);else if(U.startTime<=H)i(u),U.sortIndex=U.expirationTime,e(c,U);else break;U=n(u)}}function S(H){if(M=!1,_(H),!v)if(n(c)!==null)v=!0,G(E);else{var U=n(u);U!==null&&j(S,U.startTime-H)}}function E(H,U){v=!1,M&&(M=!1,d(b),b=-1),m=!0;var X=p;try{for(_(U),h=n(c);h!==null&&(!(h.expirationTime>U)||H&&!N());){var J=h.callback;if(typeof J=="function"){h.callback=null,p=h.priorityLevel;var de=J(h.expirationTime<=U);U=t.unstable_now(),typeof de=="function"?h.callback=de:h===n(c)&&i(c),_(U)}else i(c);h=n(c)}if(h!==null)var Q=!0;else{var z=n(u);z!==null&&j(S,z.startTime-U),Q=!1}return Q}finally{h=null,p=X,m=!1}}var w=!1,y=null,b=-1,P=5,C=-1;function N(){return!(t.unstable_now()-C<P)}function O(){if(y!==null){var H=t.unstable_now();C=H;var U=!0;try{U=y(!0,H)}finally{U?Z():(w=!1,y=null)}}else w=!1}var Z;if(typeof g=="function")Z=function(){g(O)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,$=D.port2;D.port1.onmessage=O,Z=function(){$.postMessage(null)}}else Z=function(){x(O,0)};function G(H){y=H,w||(w=!0,Z())}function j(H,U){b=x(function(){H(t.unstable_now())},U)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){v||m||(v=!0,G(E))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(H){switch(p){case 1:case 2:case 3:var U=3;break;default:U=p}var X=p;p=U;try{return H()}finally{p=X}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,U){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var X=p;p=H;try{return U()}finally{p=X}},t.unstable_scheduleCallback=function(H,U,X){var J=t.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?J+X:J):X=J,H){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=X+de,H={id:f++,callback:U,priorityLevel:H,startTime:X,expirationTime:de,sortIndex:-1},X>J?(H.sortIndex=X,e(u,H),n(c)===null&&H===n(u)&&(M?(d(b),b=-1):M=!0,j(S,X-J))):(H.sortIndex=de,e(c,H),v||m||(v=!0,G(E))),H},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(H){var U=p;return function(){var X=p;p=U;try{return H.apply(this,arguments)}finally{p=X}}}})($0);X0.exports=$0;var CS=X0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var RS=I,Fn=CS;function ge(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var q0=new Set,Ga={};function ns(t,e){Hs(t,e),Hs(t+"Capture",e)}function Hs(t,e){for(Ga[t]=e,t=0;t<e.length;t++)q0.add(e[t])}var Hi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),md=Object.prototype.hasOwnProperty,NS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Qp={},em={};function PS(t){return md.call(em,t)?!0:md.call(Qp,t)?!1:NS.test(t)?em[t]=!0:(Qp[t]=!0,!1)}function LS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function IS(t,e,n,i){if(e===null||typeof e>"u"||LS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function En(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){rn[t]=new En(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];rn[e]=new En(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){rn[t]=new En(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){rn[t]=new En(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){rn[t]=new En(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){rn[t]=new En(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){rn[t]=new En(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){rn[t]=new En(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){rn[t]=new En(t,5,!1,t.toLowerCase(),null,!1,!1)});var uh=/[\-:]([a-z])/g;function dh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(uh,dh);rn[e]=new En(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(uh,dh);rn[e]=new En(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(uh,dh);rn[e]=new En(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){rn[t]=new En(t,1,!1,t.toLowerCase(),null,!1,!1)});rn.xlinkHref=new En("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){rn[t]=new En(t,1,!1,t.toLowerCase(),null,!0,!0)});function fh(t,e,n,i){var r=rn.hasOwnProperty(e)?rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(IS(e,n,r,i)&&(n=null),i||r===null?PS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Xi=RS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ro=Symbol.for("react.element"),ys=Symbol.for("react.portal"),Ss=Symbol.for("react.fragment"),hh=Symbol.for("react.strict_mode"),gd=Symbol.for("react.profiler"),Y0=Symbol.for("react.provider"),K0=Symbol.for("react.context"),ph=Symbol.for("react.forward_ref"),xd=Symbol.for("react.suspense"),vd=Symbol.for("react.suspense_list"),mh=Symbol.for("react.memo"),nr=Symbol.for("react.lazy"),Z0=Symbol.for("react.offscreen"),tm=Symbol.iterator;function ca(t){return t===null||typeof t!="object"?null:(t=tm&&t[tm]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Object.assign,au;function Ea(t){if(au===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);au=e&&e[1]||""}return`
`+au+t}var ou=!1;function lu(t,e){if(!t||ou)return"";ou=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,l=s.length-1;1<=o&&0<=l&&r[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(r[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||r[o]!==s[l]){var c=`
`+r[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=l);break}}}finally{ou=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ea(t):""}function DS(t){switch(t.tag){case 5:return Ea(t.type);case 16:return Ea("Lazy");case 13:return Ea("Suspense");case 19:return Ea("SuspenseList");case 0:case 2:case 15:return t=lu(t.type,!1),t;case 11:return t=lu(t.type.render,!1),t;case 1:return t=lu(t.type,!0),t;default:return""}}function _d(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ss:return"Fragment";case ys:return"Portal";case gd:return"Profiler";case hh:return"StrictMode";case xd:return"Suspense";case vd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case K0:return(t.displayName||"Context")+".Consumer";case Y0:return(t._context.displayName||"Context")+".Provider";case ph:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case mh:return e=t.displayName||null,e!==null?e:_d(t.type)||"Memo";case nr:e=t._payload,t=t._init;try{return _d(t(e))}catch{}}return null}function US(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _d(e);case 8:return e===hh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Sr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function J0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function kS(t){var e=J0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function No(t){t._valueTracker||(t._valueTracker=kS(t))}function Q0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=J0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Vl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function yd(t,e){var n=e.checked;return Rt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function nm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Sr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function ex(t,e){e=e.checked,e!=null&&fh(t,"checked",e,!1)}function Sd(t,e){ex(t,e);var n=Sr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Md(t,e.type,n):e.hasOwnProperty("defaultValue")&&Md(t,e.type,Sr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function im(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Md(t,e,n){(e!=="number"||Vl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ba=Array.isArray;function Ls(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Sr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Ed(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ge(91));return Rt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function rm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ge(92));if(ba(n)){if(1<n.length)throw Error(ge(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Sr(n)}}function tx(t,e){var n=Sr(e.value),i=Sr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function sm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function nx(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?nx(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Po,ix=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Po=Po||document.createElement("div"),Po.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Po.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Va(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Pa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},FS=["Webkit","ms","Moz","O"];Object.keys(Pa).forEach(function(t){FS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Pa[e]=Pa[t]})});function rx(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Pa.hasOwnProperty(t)&&Pa[t]?(""+e).trim():e+"px"}function sx(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=rx(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var OS=Rt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wd(t,e){if(e){if(OS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ge(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ge(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ge(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ge(62))}}function Td(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ad=null;function gh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Cd=null,Is=null,Ds=null;function am(t){if(t=ho(t)){if(typeof Cd!="function")throw Error(ge(280));var e=t.stateNode;e&&(e=Uc(e),Cd(t.stateNode,t.type,e))}}function ax(t){Is?Ds?Ds.push(t):Ds=[t]:Is=t}function ox(){if(Is){var t=Is,e=Ds;if(Ds=Is=null,am(t),e)for(t=0;t<e.length;t++)am(e[t])}}function lx(t,e){return t(e)}function cx(){}var cu=!1;function ux(t,e,n){if(cu)return t(e,n);cu=!0;try{return lx(t,e,n)}finally{cu=!1,(Is!==null||Ds!==null)&&(cx(),ox())}}function Wa(t,e){var n=t.stateNode;if(n===null)return null;var i=Uc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ge(231,e,typeof n));return n}var Rd=!1;if(Hi)try{var ua={};Object.defineProperty(ua,"passive",{get:function(){Rd=!0}}),window.addEventListener("test",ua,ua),window.removeEventListener("test",ua,ua)}catch{Rd=!1}function BS(t,e,n,i,r,s,o,l,c){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(f){this.onError(f)}}var La=!1,Wl=null,Xl=!1,Nd=null,zS={onError:function(t){La=!0,Wl=t}};function jS(t,e,n,i,r,s,o,l,c){La=!1,Wl=null,BS.apply(zS,arguments)}function HS(t,e,n,i,r,s,o,l,c){if(jS.apply(this,arguments),La){if(La){var u=Wl;La=!1,Wl=null}else throw Error(ge(198));Xl||(Xl=!0,Nd=u)}}function is(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function dx(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function om(t){if(is(t)!==t)throw Error(ge(188))}function GS(t){var e=t.alternate;if(!e){if(e=is(t),e===null)throw Error(ge(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return om(r),t;if(s===i)return om(r),e;s=s.sibling}throw Error(ge(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,l=r.child;l;){if(l===n){o=!0,n=r,i=s;break}if(l===i){o=!0,i=r,n=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===n){o=!0,n=s,i=r;break}if(l===i){o=!0,i=s,n=r;break}l=l.sibling}if(!o)throw Error(ge(189))}}if(n.alternate!==i)throw Error(ge(190))}if(n.tag!==3)throw Error(ge(188));return n.stateNode.current===n?t:e}function fx(t){return t=GS(t),t!==null?hx(t):null}function hx(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=hx(t);if(e!==null)return e;t=t.sibling}return null}var px=Fn.unstable_scheduleCallback,lm=Fn.unstable_cancelCallback,VS=Fn.unstable_shouldYield,WS=Fn.unstable_requestPaint,Dt=Fn.unstable_now,XS=Fn.unstable_getCurrentPriorityLevel,xh=Fn.unstable_ImmediatePriority,mx=Fn.unstable_UserBlockingPriority,$l=Fn.unstable_NormalPriority,$S=Fn.unstable_LowPriority,gx=Fn.unstable_IdlePriority,Pc=null,Si=null;function qS(t){if(Si&&typeof Si.onCommitFiberRoot=="function")try{Si.onCommitFiberRoot(Pc,t,void 0,(t.current.flags&128)===128)}catch{}}var ci=Math.clz32?Math.clz32:ZS,YS=Math.log,KS=Math.LN2;function ZS(t){return t>>>=0,t===0?32:31-(YS(t)/KS|0)|0}var Lo=64,Io=4194304;function wa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function ql(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~r;l!==0?i=wa(l):(s&=o,s!==0&&(i=wa(s)))}else o=n&~r,o!==0?i=wa(o):s!==0&&(i=wa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ci(e),r=1<<n,i|=t[n],e&=~r;return i}function JS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function QS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ci(s),l=1<<o,c=r[o];c===-1?(!(l&n)||l&i)&&(r[o]=JS(l,e)):c<=e&&(t.expiredLanes|=l),s&=~l}}function Pd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function xx(){var t=Lo;return Lo<<=1,!(Lo&4194240)&&(Lo=64),t}function uu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function uo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ci(e),t[e]=n}function e1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ci(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function vh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ci(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var mt=0;function vx(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var _x,_h,yx,Sx,Mx,Ld=!1,Do=[],hr=null,pr=null,mr=null,Xa=new Map,$a=new Map,sr=[],t1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cm(t,e){switch(t){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":pr=null;break;case"mouseover":case"mouseout":mr=null;break;case"pointerover":case"pointerout":Xa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$a.delete(e.pointerId)}}function da(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ho(e),e!==null&&_h(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function n1(t,e,n,i,r){switch(e){case"focusin":return hr=da(hr,t,e,n,i,r),!0;case"dragenter":return pr=da(pr,t,e,n,i,r),!0;case"mouseover":return mr=da(mr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Xa.set(s,da(Xa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,$a.set(s,da($a.get(s)||null,t,e,n,i,r)),!0}return!1}function Ex(t){var e=Or(t.target);if(e!==null){var n=is(e);if(n!==null){if(e=n.tag,e===13){if(e=dx(n),e!==null){t.blockedOn=e,Mx(t.priority,function(){yx(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function bl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Id(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ad=i,n.target.dispatchEvent(i),Ad=null}else return e=ho(n),e!==null&&_h(e),t.blockedOn=n,!1;e.shift()}return!0}function um(t,e,n){bl(t)&&n.delete(e)}function i1(){Ld=!1,hr!==null&&bl(hr)&&(hr=null),pr!==null&&bl(pr)&&(pr=null),mr!==null&&bl(mr)&&(mr=null),Xa.forEach(um),$a.forEach(um)}function fa(t,e){t.blockedOn===e&&(t.blockedOn=null,Ld||(Ld=!0,Fn.unstable_scheduleCallback(Fn.unstable_NormalPriority,i1)))}function qa(t){function e(r){return fa(r,t)}if(0<Do.length){fa(Do[0],t);for(var n=1;n<Do.length;n++){var i=Do[n];i.blockedOn===t&&(i.blockedOn=null)}}for(hr!==null&&fa(hr,t),pr!==null&&fa(pr,t),mr!==null&&fa(mr,t),Xa.forEach(e),$a.forEach(e),n=0;n<sr.length;n++)i=sr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<sr.length&&(n=sr[0],n.blockedOn===null);)Ex(n),n.blockedOn===null&&sr.shift()}var Us=Xi.ReactCurrentBatchConfig,Yl=!0;function r1(t,e,n,i){var r=mt,s=Us.transition;Us.transition=null;try{mt=1,yh(t,e,n,i)}finally{mt=r,Us.transition=s}}function s1(t,e,n,i){var r=mt,s=Us.transition;Us.transition=null;try{mt=4,yh(t,e,n,i)}finally{mt=r,Us.transition=s}}function yh(t,e,n,i){if(Yl){var r=Id(t,e,n,i);if(r===null)yu(t,e,i,Kl,n),cm(t,i);else if(n1(r,t,e,n,i))i.stopPropagation();else if(cm(t,i),e&4&&-1<t1.indexOf(t)){for(;r!==null;){var s=ho(r);if(s!==null&&_x(s),s=Id(t,e,n,i),s===null&&yu(t,e,i,Kl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else yu(t,e,i,null,n)}}var Kl=null;function Id(t,e,n,i){if(Kl=null,t=gh(i),t=Or(t),t!==null)if(e=is(t),e===null)t=null;else if(n=e.tag,n===13){if(t=dx(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Kl=t,null}function bx(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(XS()){case xh:return 1;case mx:return 4;case $l:case $S:return 16;case gx:return 536870912;default:return 16}default:return 16}}var cr=null,Sh=null,wl=null;function wx(){if(wl)return wl;var t,e=Sh,n=e.length,i,r="value"in cr?cr.value:cr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return wl=r.slice(t,1<i?1-i:void 0)}function Tl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Uo(){return!0}function dm(){return!1}function zn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Uo:dm,this.isPropagationStopped=dm,this}return Rt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Uo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Uo)},persist:function(){},isPersistent:Uo}),e}var na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mh=zn(na),fo=Rt({},na,{view:0,detail:0}),a1=zn(fo),du,fu,ha,Lc=Rt({},fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Eh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ha&&(ha&&t.type==="mousemove"?(du=t.screenX-ha.screenX,fu=t.screenY-ha.screenY):fu=du=0,ha=t),du)},movementY:function(t){return"movementY"in t?t.movementY:fu}}),fm=zn(Lc),o1=Rt({},Lc,{dataTransfer:0}),l1=zn(o1),c1=Rt({},fo,{relatedTarget:0}),hu=zn(c1),u1=Rt({},na,{animationName:0,elapsedTime:0,pseudoElement:0}),d1=zn(u1),f1=Rt({},na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),h1=zn(f1),p1=Rt({},na,{data:0}),hm=zn(p1),m1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},g1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},x1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function v1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=x1[t])?!!e[t]:!1}function Eh(){return v1}var _1=Rt({},fo,{key:function(t){if(t.key){var e=m1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Tl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?g1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Eh,charCode:function(t){return t.type==="keypress"?Tl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Tl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),y1=zn(_1),S1=Rt({},Lc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pm=zn(S1),M1=Rt({},fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Eh}),E1=zn(M1),b1=Rt({},na,{propertyName:0,elapsedTime:0,pseudoElement:0}),w1=zn(b1),T1=Rt({},Lc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),A1=zn(T1),C1=[9,13,27,32],bh=Hi&&"CompositionEvent"in window,Ia=null;Hi&&"documentMode"in document&&(Ia=document.documentMode);var R1=Hi&&"TextEvent"in window&&!Ia,Tx=Hi&&(!bh||Ia&&8<Ia&&11>=Ia),mm=" ",gm=!1;function Ax(t,e){switch(t){case"keyup":return C1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cx(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ms=!1;function N1(t,e){switch(t){case"compositionend":return Cx(e);case"keypress":return e.which!==32?null:(gm=!0,mm);case"textInput":return t=e.data,t===mm&&gm?null:t;default:return null}}function P1(t,e){if(Ms)return t==="compositionend"||!bh&&Ax(t,e)?(t=wx(),wl=Sh=cr=null,Ms=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Tx&&e.locale!=="ko"?null:e.data;default:return null}}var L1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!L1[t.type]:e==="textarea"}function Rx(t,e,n,i){ax(i),e=Zl(e,"onChange"),0<e.length&&(n=new Mh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Da=null,Ya=null;function I1(t){zx(t,0)}function Ic(t){var e=ws(t);if(Q0(e))return t}function D1(t,e){if(t==="change")return e}var Nx=!1;if(Hi){var pu;if(Hi){var mu="oninput"in document;if(!mu){var vm=document.createElement("div");vm.setAttribute("oninput","return;"),mu=typeof vm.oninput=="function"}pu=mu}else pu=!1;Nx=pu&&(!document.documentMode||9<document.documentMode)}function _m(){Da&&(Da.detachEvent("onpropertychange",Px),Ya=Da=null)}function Px(t){if(t.propertyName==="value"&&Ic(Ya)){var e=[];Rx(e,Ya,t,gh(t)),ux(I1,e)}}function U1(t,e,n){t==="focusin"?(_m(),Da=e,Ya=n,Da.attachEvent("onpropertychange",Px)):t==="focusout"&&_m()}function k1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ic(Ya)}function F1(t,e){if(t==="click")return Ic(e)}function O1(t,e){if(t==="input"||t==="change")return Ic(e)}function B1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var di=typeof Object.is=="function"?Object.is:B1;function Ka(t,e){if(di(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!md.call(e,r)||!di(t[r],e[r]))return!1}return!0}function ym(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Sm(t,e){var n=ym(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ym(n)}}function Lx(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Lx(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ix(){for(var t=window,e=Vl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Vl(t.document)}return e}function wh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function z1(t){var e=Ix(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Lx(n.ownerDocument.documentElement,n)){if(i!==null&&wh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Sm(n,s);var o=Sm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var j1=Hi&&"documentMode"in document&&11>=document.documentMode,Es=null,Dd=null,Ua=null,Ud=!1;function Mm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ud||Es==null||Es!==Vl(i)||(i=Es,"selectionStart"in i&&wh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ua&&Ka(Ua,i)||(Ua=i,i=Zl(Dd,"onSelect"),0<i.length&&(e=new Mh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Es)))}function ko(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var bs={animationend:ko("Animation","AnimationEnd"),animationiteration:ko("Animation","AnimationIteration"),animationstart:ko("Animation","AnimationStart"),transitionend:ko("Transition","TransitionEnd")},gu={},Dx={};Hi&&(Dx=document.createElement("div").style,"AnimationEvent"in window||(delete bs.animationend.animation,delete bs.animationiteration.animation,delete bs.animationstart.animation),"TransitionEvent"in window||delete bs.transitionend.transition);function Dc(t){if(gu[t])return gu[t];if(!bs[t])return t;var e=bs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Dx)return gu[t]=e[n];return t}var Ux=Dc("animationend"),kx=Dc("animationiteration"),Fx=Dc("animationstart"),Ox=Dc("transitionend"),Bx=new Map,Em="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function br(t,e){Bx.set(t,e),ns(e,[t])}for(var xu=0;xu<Em.length;xu++){var vu=Em[xu],H1=vu.toLowerCase(),G1=vu[0].toUpperCase()+vu.slice(1);br(H1,"on"+G1)}br(Ux,"onAnimationEnd");br(kx,"onAnimationIteration");br(Fx,"onAnimationStart");br("dblclick","onDoubleClick");br("focusin","onFocus");br("focusout","onBlur");br(Ox,"onTransitionEnd");Hs("onMouseEnter",["mouseout","mouseover"]);Hs("onMouseLeave",["mouseout","mouseover"]);Hs("onPointerEnter",["pointerout","pointerover"]);Hs("onPointerLeave",["pointerout","pointerover"]);ns("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ns("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ns("onBeforeInput",["compositionend","keypress","textInput","paste"]);ns("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ns("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ns("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),V1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ta));function bm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,HS(i,e,void 0,t),t.currentTarget=null}function zx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var l=i[o],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==s&&r.isPropagationStopped())break e;bm(r,l,u),s=c}else for(o=0;o<i.length;o++){if(l=i[o],c=l.instance,u=l.currentTarget,l=l.listener,c!==s&&r.isPropagationStopped())break e;bm(r,l,u),s=c}}}if(Xl)throw t=Nd,Xl=!1,Nd=null,t}function St(t,e){var n=e[zd];n===void 0&&(n=e[zd]=new Set);var i=t+"__bubble";n.has(i)||(jx(e,t,2,!1),n.add(i))}function _u(t,e,n){var i=0;e&&(i|=4),jx(n,t,i,e)}var Fo="_reactListening"+Math.random().toString(36).slice(2);function Za(t){if(!t[Fo]){t[Fo]=!0,q0.forEach(function(n){n!=="selectionchange"&&(V1.has(n)||_u(n,!1,t),_u(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Fo]||(e[Fo]=!0,_u("selectionchange",!1,e))}}function jx(t,e,n,i){switch(bx(e)){case 1:var r=r1;break;case 4:r=s1;break;default:r=yh}n=r.bind(null,e,n,t),r=void 0,!Rd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function yu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var l=i.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;o=o.return}for(;l!==null;){if(o=Or(l),o===null)return;if(c=o.tag,c===5||c===6){i=s=o;continue e}l=l.parentNode}}i=i.return}ux(function(){var u=s,f=gh(n),h=[];e:{var p=Bx.get(t);if(p!==void 0){var m=Mh,v=t;switch(t){case"keypress":if(Tl(n)===0)break e;case"keydown":case"keyup":m=y1;break;case"focusin":v="focus",m=hu;break;case"focusout":v="blur",m=hu;break;case"beforeblur":case"afterblur":m=hu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=fm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=l1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=E1;break;case Ux:case kx:case Fx:m=d1;break;case Ox:m=w1;break;case"scroll":m=a1;break;case"wheel":m=A1;break;case"copy":case"cut":case"paste":m=h1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=pm}var M=(e&4)!==0,x=!M&&t==="scroll",d=M?p!==null?p+"Capture":null:p;M=[];for(var g=u,_;g!==null;){_=g;var S=_.stateNode;if(_.tag===5&&S!==null&&(_=S,d!==null&&(S=Wa(g,d),S!=null&&M.push(Ja(g,S,_)))),x)break;g=g.return}0<M.length&&(p=new m(p,v,null,n,f),h.push({event:p,listeners:M}))}}if(!(e&7)){e:{if(p=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",p&&n!==Ad&&(v=n.relatedTarget||n.fromElement)&&(Or(v)||v[Gi]))break e;if((m||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,m?(v=n.relatedTarget||n.toElement,m=u,v=v?Or(v):null,v!==null&&(x=is(v),v!==x||v.tag!==5&&v.tag!==6)&&(v=null)):(m=null,v=u),m!==v)){if(M=fm,S="onMouseLeave",d="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(M=pm,S="onPointerLeave",d="onPointerEnter",g="pointer"),x=m==null?p:ws(m),_=v==null?p:ws(v),p=new M(S,g+"leave",m,n,f),p.target=x,p.relatedTarget=_,S=null,Or(f)===u&&(M=new M(d,g+"enter",v,n,f),M.target=_,M.relatedTarget=x,S=M),x=S,m&&v)t:{for(M=m,d=v,g=0,_=M;_;_=ss(_))g++;for(_=0,S=d;S;S=ss(S))_++;for(;0<g-_;)M=ss(M),g--;for(;0<_-g;)d=ss(d),_--;for(;g--;){if(M===d||d!==null&&M===d.alternate)break t;M=ss(M),d=ss(d)}M=null}else M=null;m!==null&&wm(h,p,m,M,!1),v!==null&&x!==null&&wm(h,x,v,M,!0)}}e:{if(p=u?ws(u):window,m=p.nodeName&&p.nodeName.toLowerCase(),m==="select"||m==="input"&&p.type==="file")var E=D1;else if(xm(p))if(Nx)E=O1;else{E=k1;var w=U1}else(m=p.nodeName)&&m.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(E=F1);if(E&&(E=E(t,u))){Rx(h,E,n,f);break e}w&&w(t,p,u),t==="focusout"&&(w=p._wrapperState)&&w.controlled&&p.type==="number"&&Md(p,"number",p.value)}switch(w=u?ws(u):window,t){case"focusin":(xm(w)||w.contentEditable==="true")&&(Es=w,Dd=u,Ua=null);break;case"focusout":Ua=Dd=Es=null;break;case"mousedown":Ud=!0;break;case"contextmenu":case"mouseup":case"dragend":Ud=!1,Mm(h,n,f);break;case"selectionchange":if(j1)break;case"keydown":case"keyup":Mm(h,n,f)}var y;if(bh)e:{switch(t){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else Ms?Ax(t,n)&&(b="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(Tx&&n.locale!=="ko"&&(Ms||b!=="onCompositionStart"?b==="onCompositionEnd"&&Ms&&(y=wx()):(cr=f,Sh="value"in cr?cr.value:cr.textContent,Ms=!0)),w=Zl(u,b),0<w.length&&(b=new hm(b,t,null,n,f),h.push({event:b,listeners:w}),y?b.data=y:(y=Cx(n),y!==null&&(b.data=y)))),(y=R1?N1(t,n):P1(t,n))&&(u=Zl(u,"onBeforeInput"),0<u.length&&(f=new hm("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:u}),f.data=y))}zx(h,e)})}function Ja(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Zl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Wa(t,n),s!=null&&i.unshift(Ja(t,s,r)),s=Wa(t,e),s!=null&&i.push(Ja(t,s,r))),t=t.return}return i}function ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function wm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&u!==null&&(l=u,r?(c=Wa(n,s),c!=null&&o.unshift(Ja(n,c,l))):r||(c=Wa(n,s),c!=null&&o.push(Ja(n,c,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var W1=/\r\n?/g,X1=/\u0000|\uFFFD/g;function Tm(t){return(typeof t=="string"?t:""+t).replace(W1,`
`).replace(X1,"")}function Oo(t,e,n){if(e=Tm(e),Tm(t)!==e&&n)throw Error(ge(425))}function Jl(){}var kd=null,Fd=null;function Od(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Bd=typeof setTimeout=="function"?setTimeout:void 0,$1=typeof clearTimeout=="function"?clearTimeout:void 0,Am=typeof Promise=="function"?Promise:void 0,q1=typeof queueMicrotask=="function"?queueMicrotask:typeof Am<"u"?function(t){return Am.resolve(null).then(t).catch(Y1)}:Bd;function Y1(t){setTimeout(function(){throw t})}function Su(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),qa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);qa(e)}function gr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Cm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ia=Math.random().toString(36).slice(2),xi="__reactFiber$"+ia,Qa="__reactProps$"+ia,Gi="__reactContainer$"+ia,zd="__reactEvents$"+ia,K1="__reactListeners$"+ia,Z1="__reactHandles$"+ia;function Or(t){var e=t[xi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Gi]||n[xi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Cm(t);t!==null;){if(n=t[xi])return n;t=Cm(t)}return e}t=n,n=t.parentNode}return null}function ho(t){return t=t[xi]||t[Gi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ws(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ge(33))}function Uc(t){return t[Qa]||null}var jd=[],Ts=-1;function wr(t){return{current:t}}function Mt(t){0>Ts||(t.current=jd[Ts],jd[Ts]=null,Ts--)}function yt(t,e){Ts++,jd[Ts]=t.current,t.current=e}var Mr={},fn=wr(Mr),An=wr(!1),Xr=Mr;function Gs(t,e){var n=t.type.contextTypes;if(!n)return Mr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Cn(t){return t=t.childContextTypes,t!=null}function Ql(){Mt(An),Mt(fn)}function Rm(t,e,n){if(fn.current!==Mr)throw Error(ge(168));yt(fn,e),yt(An,n)}function Hx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ge(108,US(t)||"Unknown",r));return Rt({},n,i)}function ec(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Mr,Xr=fn.current,yt(fn,t),yt(An,An.current),!0}function Nm(t,e,n){var i=t.stateNode;if(!i)throw Error(ge(169));n?(t=Hx(t,e,Xr),i.__reactInternalMemoizedMergedChildContext=t,Mt(An),Mt(fn),yt(fn,t)):Mt(An),yt(An,n)}var Di=null,kc=!1,Mu=!1;function Gx(t){Di===null?Di=[t]:Di.push(t)}function J1(t){kc=!0,Gx(t)}function Tr(){if(!Mu&&Di!==null){Mu=!0;var t=0,e=mt;try{var n=Di;for(mt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Di=null,kc=!1}catch(r){throw Di!==null&&(Di=Di.slice(t+1)),px(xh,Tr),r}finally{mt=e,Mu=!1}}return null}var As=[],Cs=0,tc=null,nc=0,Gn=[],Vn=0,$r=null,Ui=1,ki="";function Ur(t,e){As[Cs++]=nc,As[Cs++]=tc,tc=t,nc=e}function Vx(t,e,n){Gn[Vn++]=Ui,Gn[Vn++]=ki,Gn[Vn++]=$r,$r=t;var i=Ui;t=ki;var r=32-ci(i)-1;i&=~(1<<r),n+=1;var s=32-ci(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ui=1<<32-ci(e)+r|n<<r|i,ki=s+t}else Ui=1<<s|n<<r|i,ki=t}function Th(t){t.return!==null&&(Ur(t,1),Vx(t,1,0))}function Ah(t){for(;t===tc;)tc=As[--Cs],As[Cs]=null,nc=As[--Cs],As[Cs]=null;for(;t===$r;)$r=Gn[--Vn],Gn[Vn]=null,ki=Gn[--Vn],Gn[Vn]=null,Ui=Gn[--Vn],Gn[Vn]=null}var kn=null,Un=null,Et=!1,si=null;function Wx(t,e){var n=$n(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Pm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,kn=t,Un=gr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,kn=t,Un=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=$r!==null?{id:Ui,overflow:ki}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=$n(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,kn=t,Un=null,!0):!1;default:return!1}}function Hd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Gd(t){if(Et){var e=Un;if(e){var n=e;if(!Pm(t,e)){if(Hd(t))throw Error(ge(418));e=gr(n.nextSibling);var i=kn;e&&Pm(t,e)?Wx(i,n):(t.flags=t.flags&-4097|2,Et=!1,kn=t)}}else{if(Hd(t))throw Error(ge(418));t.flags=t.flags&-4097|2,Et=!1,kn=t}}}function Lm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;kn=t}function Bo(t){if(t!==kn)return!1;if(!Et)return Lm(t),Et=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Od(t.type,t.memoizedProps)),e&&(e=Un)){if(Hd(t))throw Xx(),Error(ge(418));for(;e;)Wx(t,e),e=gr(e.nextSibling)}if(Lm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ge(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Un=gr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Un=null}}else Un=kn?gr(t.stateNode.nextSibling):null;return!0}function Xx(){for(var t=Un;t;)t=gr(t.nextSibling)}function Vs(){Un=kn=null,Et=!1}function Ch(t){si===null?si=[t]:si.push(t)}var Q1=Xi.ReactCurrentBatchConfig;function pa(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ge(309));var i=n.stateNode}if(!i)throw Error(ge(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var l=r.refs;o===null?delete l[s]:l[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ge(284));if(!n._owner)throw Error(ge(290,t))}return t}function zo(t,e){throw t=Object.prototype.toString.call(e),Error(ge(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Im(t){var e=t._init;return e(t._payload)}function $x(t){function e(d,g){if(t){var _=d.deletions;_===null?(d.deletions=[g],d.flags|=16):_.push(g)}}function n(d,g){if(!t)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=yr(d,g),d.index=0,d.sibling=null,d}function s(d,g,_){return d.index=_,t?(_=d.alternate,_!==null?(_=_.index,_<g?(d.flags|=2,g):_):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function l(d,g,_,S){return g===null||g.tag!==6?(g=Ru(_,d.mode,S),g.return=d,g):(g=r(g,_),g.return=d,g)}function c(d,g,_,S){var E=_.type;return E===Ss?f(d,g,_.props.children,S,_.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===nr&&Im(E)===g.type)?(S=r(g,_.props),S.ref=pa(d,g,_),S.return=d,S):(S=Il(_.type,_.key,_.props,null,d.mode,S),S.ref=pa(d,g,_),S.return=d,S)}function u(d,g,_,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=Nu(_,d.mode,S),g.return=d,g):(g=r(g,_.children||[]),g.return=d,g)}function f(d,g,_,S,E){return g===null||g.tag!==7?(g=Vr(_,d.mode,S,E),g.return=d,g):(g=r(g,_),g.return=d,g)}function h(d,g,_){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Ru(""+g,d.mode,_),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ro:return _=Il(g.type,g.key,g.props,null,d.mode,_),_.ref=pa(d,null,g),_.return=d,_;case ys:return g=Nu(g,d.mode,_),g.return=d,g;case nr:var S=g._init;return h(d,S(g._payload),_)}if(ba(g)||ca(g))return g=Vr(g,d.mode,_,null),g.return=d,g;zo(d,g)}return null}function p(d,g,_,S){var E=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return E!==null?null:l(d,g,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Ro:return _.key===E?c(d,g,_,S):null;case ys:return _.key===E?u(d,g,_,S):null;case nr:return E=_._init,p(d,g,E(_._payload),S)}if(ba(_)||ca(_))return E!==null?null:f(d,g,_,S,null);zo(d,_)}return null}function m(d,g,_,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(_)||null,l(g,d,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Ro:return d=d.get(S.key===null?_:S.key)||null,c(g,d,S,E);case ys:return d=d.get(S.key===null?_:S.key)||null,u(g,d,S,E);case nr:var w=S._init;return m(d,g,_,w(S._payload),E)}if(ba(S)||ca(S))return d=d.get(_)||null,f(g,d,S,E,null);zo(g,S)}return null}function v(d,g,_,S){for(var E=null,w=null,y=g,b=g=0,P=null;y!==null&&b<_.length;b++){y.index>b?(P=y,y=null):P=y.sibling;var C=p(d,y,_[b],S);if(C===null){y===null&&(y=P);break}t&&y&&C.alternate===null&&e(d,y),g=s(C,g,b),w===null?E=C:w.sibling=C,w=C,y=P}if(b===_.length)return n(d,y),Et&&Ur(d,b),E;if(y===null){for(;b<_.length;b++)y=h(d,_[b],S),y!==null&&(g=s(y,g,b),w===null?E=y:w.sibling=y,w=y);return Et&&Ur(d,b),E}for(y=i(d,y);b<_.length;b++)P=m(y,d,b,_[b],S),P!==null&&(t&&P.alternate!==null&&y.delete(P.key===null?b:P.key),g=s(P,g,b),w===null?E=P:w.sibling=P,w=P);return t&&y.forEach(function(N){return e(d,N)}),Et&&Ur(d,b),E}function M(d,g,_,S){var E=ca(_);if(typeof E!="function")throw Error(ge(150));if(_=E.call(_),_==null)throw Error(ge(151));for(var w=E=null,y=g,b=g=0,P=null,C=_.next();y!==null&&!C.done;b++,C=_.next()){y.index>b?(P=y,y=null):P=y.sibling;var N=p(d,y,C.value,S);if(N===null){y===null&&(y=P);break}t&&y&&N.alternate===null&&e(d,y),g=s(N,g,b),w===null?E=N:w.sibling=N,w=N,y=P}if(C.done)return n(d,y),Et&&Ur(d,b),E;if(y===null){for(;!C.done;b++,C=_.next())C=h(d,C.value,S),C!==null&&(g=s(C,g,b),w===null?E=C:w.sibling=C,w=C);return Et&&Ur(d,b),E}for(y=i(d,y);!C.done;b++,C=_.next())C=m(y,d,b,C.value,S),C!==null&&(t&&C.alternate!==null&&y.delete(C.key===null?b:C.key),g=s(C,g,b),w===null?E=C:w.sibling=C,w=C);return t&&y.forEach(function(O){return e(d,O)}),Et&&Ur(d,b),E}function x(d,g,_,S){if(typeof _=="object"&&_!==null&&_.type===Ss&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Ro:e:{for(var E=_.key,w=g;w!==null;){if(w.key===E){if(E=_.type,E===Ss){if(w.tag===7){n(d,w.sibling),g=r(w,_.props.children),g.return=d,d=g;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===nr&&Im(E)===w.type){n(d,w.sibling),g=r(w,_.props),g.ref=pa(d,w,_),g.return=d,d=g;break e}n(d,w);break}else e(d,w);w=w.sibling}_.type===Ss?(g=Vr(_.props.children,d.mode,S,_.key),g.return=d,d=g):(S=Il(_.type,_.key,_.props,null,d.mode,S),S.ref=pa(d,g,_),S.return=d,d=S)}return o(d);case ys:e:{for(w=_.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){n(d,g.sibling),g=r(g,_.children||[]),g.return=d,d=g;break e}else{n(d,g);break}else e(d,g);g=g.sibling}g=Nu(_,d.mode,S),g.return=d,d=g}return o(d);case nr:return w=_._init,x(d,g,w(_._payload),S)}if(ba(_))return v(d,g,_,S);if(ca(_))return M(d,g,_,S);zo(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,g!==null&&g.tag===6?(n(d,g.sibling),g=r(g,_),g.return=d,d=g):(n(d,g),g=Ru(_,d.mode,S),g.return=d,d=g),o(d)):n(d,g)}return x}var Ws=$x(!0),qx=$x(!1),ic=wr(null),rc=null,Rs=null,Rh=null;function Nh(){Rh=Rs=rc=null}function Ph(t){var e=ic.current;Mt(ic),t._currentValue=e}function Vd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ks(t,e){rc=t,Rh=Rs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(wn=!0),t.firstContext=null)}function Yn(t){var e=t._currentValue;if(Rh!==t)if(t={context:t,memoizedValue:e,next:null},Rs===null){if(rc===null)throw Error(ge(308));Rs=t,rc.dependencies={lanes:0,firstContext:t}}else Rs=Rs.next=t;return e}var Br=null;function Lh(t){Br===null?Br=[t]:Br.push(t)}function Yx(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Lh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Vi(t,i)}function Vi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var ir=!1;function Ih(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Oi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function xr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ct&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Vi(t,n)}return r=i.interleaved,r===null?(e.next=e,Lh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Vi(t,n)}function Al(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,vh(t,n)}}function Dm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function sc(t,e,n,i){var r=t.updateQueue;ir=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var c=l,u=c.next;c.next=null,o===null?s=u:o.next=u,o=c;var f=t.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==o&&(l===null?f.firstBaseUpdate=u:l.next=u,f.lastBaseUpdate=c))}if(s!==null){var h=r.baseState;o=0,f=u=c=null,l=s;do{var p=l.lane,m=l.eventTime;if((i&p)===p){f!==null&&(f=f.next={eventTime:m,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var v=t,M=l;switch(p=e,m=n,M.tag){case 1:if(v=M.payload,typeof v=="function"){h=v.call(m,h,p);break e}h=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=M.payload,p=typeof v=="function"?v.call(m,h,p):v,p==null)break e;h=Rt({},h,p);break e;case 2:ir=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,p=r.effects,p===null?r.effects=[l]:p.push(l))}else m={eventTime:m,lane:p,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(u=f=m,c=h):f=f.next=m,o|=p;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;p=l,l=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(f===null&&(c=h),r.baseState=c,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Yr|=o,t.lanes=o,t.memoizedState=h}}function Um(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ge(191,r));r.call(i)}}}var po={},Mi=wr(po),eo=wr(po),to=wr(po);function zr(t){if(t===po)throw Error(ge(174));return t}function Dh(t,e){switch(yt(to,e),yt(eo,t),yt(Mi,po),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:bd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=bd(e,t)}Mt(Mi),yt(Mi,e)}function Xs(){Mt(Mi),Mt(eo),Mt(to)}function Zx(t){zr(to.current);var e=zr(Mi.current),n=bd(e,t.type);e!==n&&(yt(eo,t),yt(Mi,n))}function Uh(t){eo.current===t&&(Mt(Mi),Mt(eo))}var At=wr(0);function ac(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Eu=[];function kh(){for(var t=0;t<Eu.length;t++)Eu[t]._workInProgressVersionPrimary=null;Eu.length=0}var Cl=Xi.ReactCurrentDispatcher,bu=Xi.ReactCurrentBatchConfig,qr=0,Ct=null,zt=null,$t=null,oc=!1,ka=!1,no=0,eM=0;function on(){throw Error(ge(321))}function Fh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!di(t[n],e[n]))return!1;return!0}function Oh(t,e,n,i,r,s){if(qr=s,Ct=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Cl.current=t===null||t.memoizedState===null?rM:sM,t=n(i,r),ka){s=0;do{if(ka=!1,no=0,25<=s)throw Error(ge(301));s+=1,$t=zt=null,e.updateQueue=null,Cl.current=aM,t=n(i,r)}while(ka)}if(Cl.current=lc,e=zt!==null&&zt.next!==null,qr=0,$t=zt=Ct=null,oc=!1,e)throw Error(ge(300));return t}function Bh(){var t=no!==0;return no=0,t}function mi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $t===null?Ct.memoizedState=$t=t:$t=$t.next=t,$t}function Kn(){if(zt===null){var t=Ct.alternate;t=t!==null?t.memoizedState:null}else t=zt.next;var e=$t===null?Ct.memoizedState:$t.next;if(e!==null)$t=e,zt=t;else{if(t===null)throw Error(ge(310));zt=t,t={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},$t===null?Ct.memoizedState=$t=t:$t=$t.next=t}return $t}function io(t,e){return typeof e=="function"?e(t):e}function wu(t){var e=Kn(),n=e.queue;if(n===null)throw Error(ge(311));n.lastRenderedReducer=t;var i=zt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var l=o=null,c=null,u=s;do{var f=u.lane;if((qr&f)===f)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=h,o=i):c=c.next=h,Ct.lanes|=f,Yr|=f}u=u.next}while(u!==null&&u!==s);c===null?o=i:c.next=l,di(i,e.memoizedState)||(wn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ct.lanes|=s,Yr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Tu(t){var e=Kn(),n=e.queue;if(n===null)throw Error(ge(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);di(s,e.memoizedState)||(wn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Jx(){}function Qx(t,e){var n=Ct,i=Kn(),r=e(),s=!di(i.memoizedState,r);if(s&&(i.memoizedState=r,wn=!0),i=i.queue,zh(nv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||$t!==null&&$t.memoizedState.tag&1){if(n.flags|=2048,ro(9,tv.bind(null,n,i,r,e),void 0,null),qt===null)throw Error(ge(349));qr&30||ev(n,e,r)}return r}function ev(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function tv(t,e,n,i){e.value=n,e.getSnapshot=i,iv(e)&&rv(t)}function nv(t,e,n){return n(function(){iv(e)&&rv(t)})}function iv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!di(t,n)}catch{return!0}}function rv(t){var e=Vi(t,1);e!==null&&ui(e,t,1,-1)}function km(t){var e=mi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:io,lastRenderedState:t},e.queue=t,t=t.dispatch=iM.bind(null,Ct,t),[e.memoizedState,t]}function ro(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function sv(){return Kn().memoizedState}function Rl(t,e,n,i){var r=mi();Ct.flags|=t,r.memoizedState=ro(1|e,n,void 0,i===void 0?null:i)}function Fc(t,e,n,i){var r=Kn();i=i===void 0?null:i;var s=void 0;if(zt!==null){var o=zt.memoizedState;if(s=o.destroy,i!==null&&Fh(i,o.deps)){r.memoizedState=ro(e,n,s,i);return}}Ct.flags|=t,r.memoizedState=ro(1|e,n,s,i)}function Fm(t,e){return Rl(8390656,8,t,e)}function zh(t,e){return Fc(2048,8,t,e)}function av(t,e){return Fc(4,2,t,e)}function ov(t,e){return Fc(4,4,t,e)}function lv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function cv(t,e,n){return n=n!=null?n.concat([t]):null,Fc(4,4,lv.bind(null,e,t),n)}function jh(){}function uv(t,e){var n=Kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Fh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function dv(t,e){var n=Kn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Fh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function fv(t,e,n){return qr&21?(di(n,e)||(n=xx(),Ct.lanes|=n,Yr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,wn=!0),t.memoizedState=n)}function tM(t,e){var n=mt;mt=n!==0&&4>n?n:4,t(!0);var i=bu.transition;bu.transition={};try{t(!1),e()}finally{mt=n,bu.transition=i}}function hv(){return Kn().memoizedState}function nM(t,e,n){var i=_r(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},pv(t))mv(e,n);else if(n=Yx(t,e,n,i),n!==null){var r=_n();ui(n,t,i,r),gv(n,e,i)}}function iM(t,e,n){var i=_r(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(pv(t))mv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,l=s(o,n);if(r.hasEagerState=!0,r.eagerState=l,di(l,o)){var c=e.interleaved;c===null?(r.next=r,Lh(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=Yx(t,e,r,i),n!==null&&(r=_n(),ui(n,t,i,r),gv(n,e,i))}}function pv(t){var e=t.alternate;return t===Ct||e!==null&&e===Ct}function mv(t,e){ka=oc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function gv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,vh(t,n)}}var lc={readContext:Yn,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},rM={readContext:Yn,useCallback:function(t,e){return mi().memoizedState=[t,e===void 0?null:e],t},useContext:Yn,useEffect:Fm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Rl(4194308,4,lv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Rl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Rl(4,2,t,e)},useMemo:function(t,e){var n=mi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=mi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=nM.bind(null,Ct,t),[i.memoizedState,t]},useRef:function(t){var e=mi();return t={current:t},e.memoizedState=t},useState:km,useDebugValue:jh,useDeferredValue:function(t){return mi().memoizedState=t},useTransition:function(){var t=km(!1),e=t[0];return t=tM.bind(null,t[1]),mi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ct,r=mi();if(Et){if(n===void 0)throw Error(ge(407));n=n()}else{if(n=e(),qt===null)throw Error(ge(349));qr&30||ev(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Fm(nv.bind(null,i,s,t),[t]),i.flags|=2048,ro(9,tv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=mi(),e=qt.identifierPrefix;if(Et){var n=ki,i=Ui;n=(i&~(1<<32-ci(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=no++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=eM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},sM={readContext:Yn,useCallback:uv,useContext:Yn,useEffect:zh,useImperativeHandle:cv,useInsertionEffect:av,useLayoutEffect:ov,useMemo:dv,useReducer:wu,useRef:sv,useState:function(){return wu(io)},useDebugValue:jh,useDeferredValue:function(t){var e=Kn();return fv(e,zt.memoizedState,t)},useTransition:function(){var t=wu(io)[0],e=Kn().memoizedState;return[t,e]},useMutableSource:Jx,useSyncExternalStore:Qx,useId:hv,unstable_isNewReconciler:!1},aM={readContext:Yn,useCallback:uv,useContext:Yn,useEffect:zh,useImperativeHandle:cv,useInsertionEffect:av,useLayoutEffect:ov,useMemo:dv,useReducer:Tu,useRef:sv,useState:function(){return Tu(io)},useDebugValue:jh,useDeferredValue:function(t){var e=Kn();return zt===null?e.memoizedState=t:fv(e,zt.memoizedState,t)},useTransition:function(){var t=Tu(io)[0],e=Kn().memoizedState;return[t,e]},useMutableSource:Jx,useSyncExternalStore:Qx,useId:hv,unstable_isNewReconciler:!1};function ii(t,e){if(t&&t.defaultProps){e=Rt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Wd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Rt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Oc={isMounted:function(t){return(t=t._reactInternals)?is(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=_n(),r=_r(t),s=Oi(i,r);s.payload=e,n!=null&&(s.callback=n),e=xr(t,s,r),e!==null&&(ui(e,t,r,i),Al(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=_n(),r=_r(t),s=Oi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=xr(t,s,r),e!==null&&(ui(e,t,r,i),Al(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=_n(),i=_r(t),r=Oi(n,i);r.tag=2,e!=null&&(r.callback=e),e=xr(t,r,i),e!==null&&(ui(e,t,i,n),Al(e,t,i))}};function Om(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ka(n,i)||!Ka(r,s):!0}function xv(t,e,n){var i=!1,r=Mr,s=e.contextType;return typeof s=="object"&&s!==null?s=Yn(s):(r=Cn(e)?Xr:fn.current,i=e.contextTypes,s=(i=i!=null)?Gs(t,r):Mr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Oc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Bm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Oc.enqueueReplaceState(e,e.state,null)}function Xd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Ih(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Yn(s):(s=Cn(e)?Xr:fn.current,r.context=Gs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Wd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Oc.enqueueReplaceState(r,r.state,null),sc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function $s(t,e){try{var n="",i=e;do n+=DS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Au(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function $d(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var oM=typeof WeakMap=="function"?WeakMap:Map;function vv(t,e,n){n=Oi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){uc||(uc=!0,rf=i),$d(t,e)},n}function _v(t,e,n){n=Oi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){$d(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){$d(t,e),typeof i!="function"&&(vr===null?vr=new Set([this]):vr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function zm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new oM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=SM.bind(null,t,e,n),e.then(t,t))}function jm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Hm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Oi(-1,1),e.tag=2,xr(n,e,1))),n.lanes|=1),t)}var lM=Xi.ReactCurrentOwner,wn=!1;function gn(t,e,n,i){e.child=t===null?qx(e,null,n,i):Ws(e,t.child,n,i)}function Gm(t,e,n,i,r){n=n.render;var s=e.ref;return ks(e,r),i=Oh(t,e,n,i,s,r),n=Bh(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Wi(t,e,r)):(Et&&n&&Th(e),e.flags|=1,gn(t,e,i,r),e.child)}function Vm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Yh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,yv(t,e,s,i,r)):(t=Il(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ka,n(o,i)&&t.ref===e.ref)return Wi(t,e,r)}return e.flags|=1,t=yr(s,i),t.ref=e.ref,t.return=e,e.child=t}function yv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ka(s,i)&&t.ref===e.ref)if(wn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(wn=!0);else return e.lanes=t.lanes,Wi(t,e,r)}return qd(t,e,n,i,r)}function Sv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},yt(Ps,Dn),Dn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,yt(Ps,Dn),Dn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,yt(Ps,Dn),Dn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,yt(Ps,Dn),Dn|=i;return gn(t,e,r,n),e.child}function Mv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function qd(t,e,n,i,r){var s=Cn(n)?Xr:fn.current;return s=Gs(e,s),ks(e,r),n=Oh(t,e,n,i,s,r),i=Bh(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Wi(t,e,r)):(Et&&i&&Th(e),e.flags|=1,gn(t,e,n,r),e.child)}function Wm(t,e,n,i,r){if(Cn(n)){var s=!0;ec(e)}else s=!1;if(ks(e,r),e.stateNode===null)Nl(t,e),xv(e,n,i),Xd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var c=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Yn(u):(u=Cn(n)?Xr:fn.current,u=Gs(e,u));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==i||c!==u)&&Bm(e,o,i,u),ir=!1;var p=e.memoizedState;o.state=p,sc(e,i,o,r),c=e.memoizedState,l!==i||p!==c||An.current||ir?(typeof f=="function"&&(Wd(e,n,f,i),c=e.memoizedState),(l=ir||Om(e,n,l,i,p,c,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),o.props=i,o.state=c,o.context=u,i=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Kx(t,e),l=e.memoizedProps,u=e.type===e.elementType?l:ii(e.type,l),o.props=u,h=e.pendingProps,p=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=Yn(c):(c=Cn(n)?Xr:fn.current,c=Gs(e,c));var m=n.getDerivedStateFromProps;(f=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==h||p!==c)&&Bm(e,o,i,c),ir=!1,p=e.memoizedState,o.state=p,sc(e,i,o,r);var v=e.memoizedState;l!==h||p!==v||An.current||ir?(typeof m=="function"&&(Wd(e,n,m,i),v=e.memoizedState),(u=ir||Om(e,n,u,i,p,v,c)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=c,i=u):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),i=!1)}return Yd(t,e,n,i,s,r)}function Yd(t,e,n,i,r,s){Mv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Nm(e,n,!1),Wi(t,e,s);i=e.stateNode,lM.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Ws(e,t.child,null,s),e.child=Ws(e,null,l,s)):gn(t,e,l,s),e.memoizedState=i.state,r&&Nm(e,n,!0),e.child}function Ev(t){var e=t.stateNode;e.pendingContext?Rm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Rm(t,e.context,!1),Dh(t,e.containerInfo)}function Xm(t,e,n,i,r){return Vs(),Ch(r),e.flags|=256,gn(t,e,n,i),e.child}var Kd={dehydrated:null,treeContext:null,retryLane:0};function Zd(t){return{baseLanes:t,cachePool:null,transitions:null}}function bv(t,e,n){var i=e.pendingProps,r=At.current,s=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(r&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),yt(At,r&1),t===null)return Gd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=jc(o,i,0,null),t=Vr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Zd(n),e.memoizedState=Kd,t):Hh(e,o));if(r=t.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return cM(t,e,o,i,l,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,l=r.sibling;var c={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=yr(r,c),i.subtreeFlags=r.subtreeFlags&14680064),l!==null?s=yr(l,s):(s=Vr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Zd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Kd,i}return s=t.child,t=s.sibling,i=yr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Hh(t,e){return e=jc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function jo(t,e,n,i){return i!==null&&Ch(i),Ws(e,t.child,null,n),t=Hh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function cM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Au(Error(ge(422))),jo(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=jc({mode:"visible",children:i.children},r,0,null),s=Vr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ws(e,t.child,null,o),e.child.memoizedState=Zd(o),e.memoizedState=Kd,s);if(!(e.mode&1))return jo(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var l=i.dgst;return i=l,s=Error(ge(419)),i=Au(s,i,void 0),jo(t,e,o,i)}if(l=(o&t.childLanes)!==0,wn||l){if(i=qt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Vi(t,r),ui(i,t,r,-1))}return qh(),i=Au(Error(ge(421))),jo(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=MM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Un=gr(r.nextSibling),kn=e,Et=!0,si=null,t!==null&&(Gn[Vn++]=Ui,Gn[Vn++]=ki,Gn[Vn++]=$r,Ui=t.id,ki=t.overflow,$r=e),e=Hh(e,i.children),e.flags|=4096,e)}function $m(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Vd(t.return,e,n)}function Cu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function wv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(gn(t,e,i.children,n),i=At.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&$m(t,n,e);else if(t.tag===19)$m(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(yt(At,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&ac(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Cu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&ac(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Cu(e,!0,n,null,s);break;case"together":Cu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Nl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Wi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Yr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ge(153));if(e.child!==null){for(t=e.child,n=yr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=yr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function uM(t,e,n){switch(e.tag){case 3:Ev(e),Vs();break;case 5:Zx(e);break;case 1:Cn(e.type)&&ec(e);break;case 4:Dh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;yt(ic,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(yt(At,At.current&1),e.flags|=128,null):n&e.child.childLanes?bv(t,e,n):(yt(At,At.current&1),t=Wi(t,e,n),t!==null?t.sibling:null);yt(At,At.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return wv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),yt(At,At.current),i)break;return null;case 22:case 23:return e.lanes=0,Sv(t,e,n)}return Wi(t,e,n)}var Tv,Jd,Av,Cv;Tv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Jd=function(){};Av=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,zr(Mi.current);var s=null;switch(n){case"input":r=yd(t,r),i=yd(t,i),s=[];break;case"select":r=Rt({},r,{value:void 0}),i=Rt({},i,{value:void 0}),s=[];break;case"textarea":r=Ed(t,r),i=Ed(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Jl)}wd(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var l=r[u];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ga.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var c=i[u];if(l=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(s||(s=[]),s.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(s=s||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ga.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&St("scroll",t),s||l===c||(s=[])):(s=s||[]).push(u,c))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Cv=function(t,e,n,i){n!==i&&(e.flags|=4)};function ma(t,e){if(!Et)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ln(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function dM(t,e,n){var i=e.pendingProps;switch(Ah(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(e),null;case 1:return Cn(e.type)&&Ql(),ln(e),null;case 3:return i=e.stateNode,Xs(),Mt(An),Mt(fn),kh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Bo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,si!==null&&(of(si),si=null))),Jd(t,e),ln(e),null;case 5:Uh(e);var r=zr(to.current);if(n=e.type,t!==null&&e.stateNode!=null)Av(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ge(166));return ln(e),null}if(t=zr(Mi.current),Bo(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[xi]=e,i[Qa]=s,t=(e.mode&1)!==0,n){case"dialog":St("cancel",i),St("close",i);break;case"iframe":case"object":case"embed":St("load",i);break;case"video":case"audio":for(r=0;r<Ta.length;r++)St(Ta[r],i);break;case"source":St("error",i);break;case"img":case"image":case"link":St("error",i),St("load",i);break;case"details":St("toggle",i);break;case"input":nm(i,s),St("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},St("invalid",i);break;case"textarea":rm(i,s),St("invalid",i)}wd(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?i.textContent!==l&&(s.suppressHydrationWarning!==!0&&Oo(i.textContent,l,t),r=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&Oo(i.textContent,l,t),r=["children",""+l]):Ga.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&St("scroll",i)}switch(n){case"input":No(i),im(i,s,!0);break;case"textarea":No(i),sm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Jl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=nx(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[xi]=e,t[Qa]=i,Tv(t,e,!1,!1),e.stateNode=t;e:{switch(o=Td(n,i),n){case"dialog":St("cancel",t),St("close",t),r=i;break;case"iframe":case"object":case"embed":St("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ta.length;r++)St(Ta[r],t);r=i;break;case"source":St("error",t),r=i;break;case"img":case"image":case"link":St("error",t),St("load",t),r=i;break;case"details":St("toggle",t),r=i;break;case"input":nm(t,i),r=yd(t,i),St("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Rt({},i,{value:void 0}),St("invalid",t);break;case"textarea":rm(t,i),r=Ed(t,i),St("invalid",t);break;default:r=i}wd(n,r),l=r;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];s==="style"?sx(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&ix(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Va(t,c):typeof c=="number"&&Va(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ga.hasOwnProperty(s)?c!=null&&s==="onScroll"&&St("scroll",t):c!=null&&fh(t,s,c,o))}switch(n){case"input":No(t),im(t,i,!1);break;case"textarea":No(t),sm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Sr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ls(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ls(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Jl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ln(e),null;case 6:if(t&&e.stateNode!=null)Cv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ge(166));if(n=zr(to.current),zr(Mi.current),Bo(e)){if(i=e.stateNode,n=e.memoizedProps,i[xi]=e,(s=i.nodeValue!==n)&&(t=kn,t!==null))switch(t.tag){case 3:Oo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Oo(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[xi]=e,e.stateNode=i}return ln(e),null;case 13:if(Mt(At),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Et&&Un!==null&&e.mode&1&&!(e.flags&128))Xx(),Vs(),e.flags|=98560,s=!1;else if(s=Bo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ge(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ge(317));s[xi]=e}else Vs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ln(e),s=!1}else si!==null&&(of(si),si=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||At.current&1?jt===0&&(jt=3):qh())),e.updateQueue!==null&&(e.flags|=4),ln(e),null);case 4:return Xs(),Jd(t,e),t===null&&Za(e.stateNode.containerInfo),ln(e),null;case 10:return Ph(e.type._context),ln(e),null;case 17:return Cn(e.type)&&Ql(),ln(e),null;case 19:if(Mt(At),s=e.memoizedState,s===null)return ln(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ma(s,!1);else{if(jt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=ac(t),o!==null){for(e.flags|=128,ma(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return yt(At,At.current&1|2),e.child}t=t.sibling}s.tail!==null&&Dt()>qs&&(e.flags|=128,i=!0,ma(s,!1),e.lanes=4194304)}else{if(!i)if(t=ac(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ma(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Et)return ln(e),null}else 2*Dt()-s.renderingStartTime>qs&&n!==1073741824&&(e.flags|=128,i=!0,ma(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Dt(),e.sibling=null,n=At.current,yt(At,i?n&1|2:n&1),e):(ln(e),null);case 22:case 23:return $h(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Dn&1073741824&&(ln(e),e.subtreeFlags&6&&(e.flags|=8192)):ln(e),null;case 24:return null;case 25:return null}throw Error(ge(156,e.tag))}function fM(t,e){switch(Ah(e),e.tag){case 1:return Cn(e.type)&&Ql(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Xs(),Mt(An),Mt(fn),kh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Uh(e),null;case 13:if(Mt(At),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ge(340));Vs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Mt(At),null;case 4:return Xs(),null;case 10:return Ph(e.type._context),null;case 22:case 23:return $h(),null;case 24:return null;default:return null}}var Ho=!1,dn=!1,hM=typeof WeakSet=="function"?WeakSet:Set,Le=null;function Ns(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Pt(t,e,i)}else n.current=null}function Qd(t,e,n){try{n()}catch(i){Pt(t,e,i)}}var qm=!1;function pM(t,e){if(kd=Yl,t=Ix(),wh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,c=-1,u=0,f=0,h=t,p=null;t:for(;;){for(var m;h!==n||r!==0&&h.nodeType!==3||(l=o+r),h!==s||i!==0&&h.nodeType!==3||(c=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(m=h.firstChild)!==null;)p=h,h=m;for(;;){if(h===t)break t;if(p===n&&++u===r&&(l=o),p===s&&++f===i&&(c=o),(m=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=m}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fd={focusedElem:t,selectionRange:n},Yl=!1,Le=e;Le!==null;)if(e=Le,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Le=t;else for(;Le!==null;){e=Le;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var M=v.memoizedProps,x=v.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:ii(e.type,M),x);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ge(163))}}catch(S){Pt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Le=t;break}Le=e.return}return v=qm,qm=!1,v}function Fa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Qd(e,n,s)}r=r.next}while(r!==i)}}function Bc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ef(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Rv(t){var e=t.alternate;e!==null&&(t.alternate=null,Rv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[xi],delete e[Qa],delete e[zd],delete e[K1],delete e[Z1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Nv(t){return t.tag===5||t.tag===3||t.tag===4}function Ym(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Nv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function tf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Jl));else if(i!==4&&(t=t.child,t!==null))for(tf(t,e,n),t=t.sibling;t!==null;)tf(t,e,n),t=t.sibling}function nf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(nf(t,e,n),t=t.sibling;t!==null;)nf(t,e,n),t=t.sibling}var Qt=null,ri=!1;function Yi(t,e,n){for(n=n.child;n!==null;)Pv(t,e,n),n=n.sibling}function Pv(t,e,n){if(Si&&typeof Si.onCommitFiberUnmount=="function")try{Si.onCommitFiberUnmount(Pc,n)}catch{}switch(n.tag){case 5:dn||Ns(n,e);case 6:var i=Qt,r=ri;Qt=null,Yi(t,e,n),Qt=i,ri=r,Qt!==null&&(ri?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(ri?(t=Qt,n=n.stateNode,t.nodeType===8?Su(t.parentNode,n):t.nodeType===1&&Su(t,n),qa(t)):Su(Qt,n.stateNode));break;case 4:i=Qt,r=ri,Qt=n.stateNode.containerInfo,ri=!0,Yi(t,e,n),Qt=i,ri=r;break;case 0:case 11:case 14:case 15:if(!dn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Qd(n,e,o),r=r.next}while(r!==i)}Yi(t,e,n);break;case 1:if(!dn&&(Ns(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(l){Pt(n,e,l)}Yi(t,e,n);break;case 21:Yi(t,e,n);break;case 22:n.mode&1?(dn=(i=dn)||n.memoizedState!==null,Yi(t,e,n),dn=i):Yi(t,e,n);break;default:Yi(t,e,n)}}function Km(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new hM),e.forEach(function(i){var r=EM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Qn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:Qt=l.stateNode,ri=!1;break e;case 3:Qt=l.stateNode.containerInfo,ri=!0;break e;case 4:Qt=l.stateNode.containerInfo,ri=!0;break e}l=l.return}if(Qt===null)throw Error(ge(160));Pv(s,o,r),Qt=null,ri=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(u){Pt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Lv(e,t),e=e.sibling}function Lv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Qn(e,t),fi(t),i&4){try{Fa(3,t,t.return),Bc(3,t)}catch(M){Pt(t,t.return,M)}try{Fa(5,t,t.return)}catch(M){Pt(t,t.return,M)}}break;case 1:Qn(e,t),fi(t),i&512&&n!==null&&Ns(n,n.return);break;case 5:if(Qn(e,t),fi(t),i&512&&n!==null&&Ns(n,n.return),t.flags&32){var r=t.stateNode;try{Va(r,"")}catch(M){Pt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&ex(r,s),Td(l,o);var u=Td(l,s);for(o=0;o<c.length;o+=2){var f=c[o],h=c[o+1];f==="style"?sx(r,h):f==="dangerouslySetInnerHTML"?ix(r,h):f==="children"?Va(r,h):fh(r,f,h,u)}switch(l){case"input":Sd(r,s);break;case"textarea":tx(r,s);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Ls(r,!!s.multiple,m,!1):p!==!!s.multiple&&(s.defaultValue!=null?Ls(r,!!s.multiple,s.defaultValue,!0):Ls(r,!!s.multiple,s.multiple?[]:"",!1))}r[Qa]=s}catch(M){Pt(t,t.return,M)}}break;case 6:if(Qn(e,t),fi(t),i&4){if(t.stateNode===null)throw Error(ge(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){Pt(t,t.return,M)}}break;case 3:if(Qn(e,t),fi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{qa(e.containerInfo)}catch(M){Pt(t,t.return,M)}break;case 4:Qn(e,t),fi(t);break;case 13:Qn(e,t),fi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Wh=Dt())),i&4&&Km(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(dn=(u=dn)||f,Qn(e,t),dn=u):Qn(e,t),fi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!f&&t.mode&1)for(Le=t,f=t.child;f!==null;){for(h=Le=f;Le!==null;){switch(p=Le,m=p.child,p.tag){case 0:case 11:case 14:case 15:Fa(4,p,p.return);break;case 1:Ns(p,p.return);var v=p.stateNode;if(typeof v.componentWillUnmount=="function"){i=p,n=p.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(M){Pt(i,n,M)}}break;case 5:Ns(p,p.return);break;case 22:if(p.memoizedState!==null){Jm(h);continue}}m!==null?(m.return=p,Le=m):Jm(h)}f=f.sibling}e:for(f=null,h=t;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=h.stateNode,c=h.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=rx("display",o))}catch(M){Pt(t,t.return,M)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(M){Pt(t,t.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Qn(e,t),fi(t),i&4&&Km(t);break;case 21:break;default:Qn(e,t),fi(t)}}function fi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Nv(n)){var i=n;break e}n=n.return}throw Error(ge(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Va(r,""),i.flags&=-33);var s=Ym(t);nf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,l=Ym(t);tf(t,l,o);break;default:throw Error(ge(161))}}catch(c){Pt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function mM(t,e,n){Le=t,Iv(t)}function Iv(t,e,n){for(var i=(t.mode&1)!==0;Le!==null;){var r=Le,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ho;if(!o){var l=r.alternate,c=l!==null&&l.memoizedState!==null||dn;l=Ho;var u=dn;if(Ho=o,(dn=c)&&!u)for(Le=r;Le!==null;)o=Le,c=o.child,o.tag===22&&o.memoizedState!==null?Qm(r):c!==null?(c.return=o,Le=c):Qm(r);for(;s!==null;)Le=s,Iv(s),s=s.sibling;Le=r,Ho=l,dn=u}Zm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Le=s):Zm(t)}}function Zm(t){for(;Le!==null;){var e=Le;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:dn||Bc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!dn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ii(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Um(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Um(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&qa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ge(163))}dn||e.flags&512&&ef(e)}catch(p){Pt(e,e.return,p)}}if(e===t){Le=null;break}if(n=e.sibling,n!==null){n.return=e.return,Le=n;break}Le=e.return}}function Jm(t){for(;Le!==null;){var e=Le;if(e===t){Le=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Le=n;break}Le=e.return}}function Qm(t){for(;Le!==null;){var e=Le;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Bc(4,e)}catch(c){Pt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Pt(e,r,c)}}var s=e.return;try{ef(e)}catch(c){Pt(e,s,c)}break;case 5:var o=e.return;try{ef(e)}catch(c){Pt(e,o,c)}}}catch(c){Pt(e,e.return,c)}if(e===t){Le=null;break}var l=e.sibling;if(l!==null){l.return=e.return,Le=l;break}Le=e.return}}var gM=Math.ceil,cc=Xi.ReactCurrentDispatcher,Gh=Xi.ReactCurrentOwner,qn=Xi.ReactCurrentBatchConfig,ct=0,qt=null,Ot=null,nn=0,Dn=0,Ps=wr(0),jt=0,so=null,Yr=0,zc=0,Vh=0,Oa=null,bn=null,Wh=0,qs=1/0,Ii=null,uc=!1,rf=null,vr=null,Go=!1,ur=null,dc=0,Ba=0,sf=null,Pl=-1,Ll=0;function _n(){return ct&6?Dt():Pl!==-1?Pl:Pl=Dt()}function _r(t){return t.mode&1?ct&2&&nn!==0?nn&-nn:Q1.transition!==null?(Ll===0&&(Ll=xx()),Ll):(t=mt,t!==0||(t=window.event,t=t===void 0?16:bx(t.type)),t):1}function ui(t,e,n,i){if(50<Ba)throw Ba=0,sf=null,Error(ge(185));uo(t,n,i),(!(ct&2)||t!==qt)&&(t===qt&&(!(ct&2)&&(zc|=n),jt===4&&ar(t,nn)),Rn(t,i),n===1&&ct===0&&!(e.mode&1)&&(qs=Dt()+500,kc&&Tr()))}function Rn(t,e){var n=t.callbackNode;QS(t,e);var i=ql(t,t===qt?nn:0);if(i===0)n!==null&&lm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&lm(n),e===1)t.tag===0?J1(eg.bind(null,t)):Gx(eg.bind(null,t)),q1(function(){!(ct&6)&&Tr()}),n=null;else{switch(vx(i)){case 1:n=xh;break;case 4:n=mx;break;case 16:n=$l;break;case 536870912:n=gx;break;default:n=$l}n=jv(n,Dv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Dv(t,e){if(Pl=-1,Ll=0,ct&6)throw Error(ge(327));var n=t.callbackNode;if(Fs()&&t.callbackNode!==n)return null;var i=ql(t,t===qt?nn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=fc(t,i);else{e=i;var r=ct;ct|=2;var s=kv();(qt!==t||nn!==e)&&(Ii=null,qs=Dt()+500,Gr(t,e));do try{_M();break}catch(l){Uv(t,l)}while(!0);Nh(),cc.current=s,ct=r,Ot!==null?e=0:(qt=null,nn=0,e=jt)}if(e!==0){if(e===2&&(r=Pd(t),r!==0&&(i=r,e=af(t,r))),e===1)throw n=so,Gr(t,0),ar(t,i),Rn(t,Dt()),n;if(e===6)ar(t,i);else{if(r=t.current.alternate,!(i&30)&&!xM(r)&&(e=fc(t,i),e===2&&(s=Pd(t),s!==0&&(i=s,e=af(t,s))),e===1))throw n=so,Gr(t,0),ar(t,i),Rn(t,Dt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ge(345));case 2:kr(t,bn,Ii);break;case 3:if(ar(t,i),(i&130023424)===i&&(e=Wh+500-Dt(),10<e)){if(ql(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){_n(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Bd(kr.bind(null,t,bn,Ii),e);break}kr(t,bn,Ii);break;case 4:if(ar(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ci(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Dt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*gM(i/1960))-i,10<i){t.timeoutHandle=Bd(kr.bind(null,t,bn,Ii),i);break}kr(t,bn,Ii);break;case 5:kr(t,bn,Ii);break;default:throw Error(ge(329))}}}return Rn(t,Dt()),t.callbackNode===n?Dv.bind(null,t):null}function af(t,e){var n=Oa;return t.current.memoizedState.isDehydrated&&(Gr(t,e).flags|=256),t=fc(t,e),t!==2&&(e=bn,bn=n,e!==null&&of(e)),t}function of(t){bn===null?bn=t:bn.push.apply(bn,t)}function xM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!di(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ar(t,e){for(e&=~Vh,e&=~zc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ci(e),i=1<<n;t[n]=-1,e&=~i}}function eg(t){if(ct&6)throw Error(ge(327));Fs();var e=ql(t,0);if(!(e&1))return Rn(t,Dt()),null;var n=fc(t,e);if(t.tag!==0&&n===2){var i=Pd(t);i!==0&&(e=i,n=af(t,i))}if(n===1)throw n=so,Gr(t,0),ar(t,e),Rn(t,Dt()),n;if(n===6)throw Error(ge(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,kr(t,bn,Ii),Rn(t,Dt()),null}function Xh(t,e){var n=ct;ct|=1;try{return t(e)}finally{ct=n,ct===0&&(qs=Dt()+500,kc&&Tr())}}function Kr(t){ur!==null&&ur.tag===0&&!(ct&6)&&Fs();var e=ct;ct|=1;var n=qn.transition,i=mt;try{if(qn.transition=null,mt=1,t)return t()}finally{mt=i,qn.transition=n,ct=e,!(ct&6)&&Tr()}}function $h(){Dn=Ps.current,Mt(Ps)}function Gr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,$1(n)),Ot!==null)for(n=Ot.return;n!==null;){var i=n;switch(Ah(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ql();break;case 3:Xs(),Mt(An),Mt(fn),kh();break;case 5:Uh(i);break;case 4:Xs();break;case 13:Mt(At);break;case 19:Mt(At);break;case 10:Ph(i.type._context);break;case 22:case 23:$h()}n=n.return}if(qt=t,Ot=t=yr(t.current,null),nn=Dn=e,jt=0,so=null,Vh=zc=Yr=0,bn=Oa=null,Br!==null){for(e=0;e<Br.length;e++)if(n=Br[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Br=null}return t}function Uv(t,e){do{var n=Ot;try{if(Nh(),Cl.current=lc,oc){for(var i=Ct.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}oc=!1}if(qr=0,$t=zt=Ct=null,ka=!1,no=0,Gh.current=null,n===null||n.return===null){jt=1,so=e,Ot=null;break}e:{var s=t,o=n.return,l=n,c=e;if(e=nn,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,f=l,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=jm(o);if(m!==null){m.flags&=-257,Hm(m,o,l,s,e),m.mode&1&&zm(s,u,e),e=m,c=u;var v=e.updateQueue;if(v===null){var M=new Set;M.add(c),e.updateQueue=M}else v.add(c);break e}else{if(!(e&1)){zm(s,u,e),qh();break e}c=Error(ge(426))}}else if(Et&&l.mode&1){var x=jm(o);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Hm(x,o,l,s,e),Ch($s(c,l));break e}}s=c=$s(c,l),jt!==4&&(jt=2),Oa===null?Oa=[s]:Oa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=vv(s,c,e);Dm(s,d);break e;case 1:l=c;var g=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(vr===null||!vr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=_v(s,l,e);Dm(s,S);break e}}s=s.return}while(s!==null)}Ov(n)}catch(E){e=E,Ot===n&&n!==null&&(Ot=n=n.return);continue}break}while(!0)}function kv(){var t=cc.current;return cc.current=lc,t===null?lc:t}function qh(){(jt===0||jt===3||jt===2)&&(jt=4),qt===null||!(Yr&268435455)&&!(zc&268435455)||ar(qt,nn)}function fc(t,e){var n=ct;ct|=2;var i=kv();(qt!==t||nn!==e)&&(Ii=null,Gr(t,e));do try{vM();break}catch(r){Uv(t,r)}while(!0);if(Nh(),ct=n,cc.current=i,Ot!==null)throw Error(ge(261));return qt=null,nn=0,jt}function vM(){for(;Ot!==null;)Fv(Ot)}function _M(){for(;Ot!==null&&!VS();)Fv(Ot)}function Fv(t){var e=zv(t.alternate,t,Dn);t.memoizedProps=t.pendingProps,e===null?Ov(t):Ot=e,Gh.current=null}function Ov(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=fM(n,e),n!==null){n.flags&=32767,Ot=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{jt=6,Ot=null;return}}else if(n=dM(n,e,Dn),n!==null){Ot=n;return}if(e=e.sibling,e!==null){Ot=e;return}Ot=e=t}while(e!==null);jt===0&&(jt=5)}function kr(t,e,n){var i=mt,r=qn.transition;try{qn.transition=null,mt=1,yM(t,e,n,i)}finally{qn.transition=r,mt=i}return null}function yM(t,e,n,i){do Fs();while(ur!==null);if(ct&6)throw Error(ge(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ge(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(e1(t,s),t===qt&&(Ot=qt=null,nn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Go||(Go=!0,jv($l,function(){return Fs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=qn.transition,qn.transition=null;var o=mt;mt=1;var l=ct;ct|=4,Gh.current=null,pM(t,n),Lv(n,t),z1(Fd),Yl=!!kd,Fd=kd=null,t.current=n,mM(n),WS(),ct=l,mt=o,qn.transition=s}else t.current=n;if(Go&&(Go=!1,ur=t,dc=r),s=t.pendingLanes,s===0&&(vr=null),qS(n.stateNode),Rn(t,Dt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(uc)throw uc=!1,t=rf,rf=null,t;return dc&1&&t.tag!==0&&Fs(),s=t.pendingLanes,s&1?t===sf?Ba++:(Ba=0,sf=t):Ba=0,Tr(),null}function Fs(){if(ur!==null){var t=vx(dc),e=qn.transition,n=mt;try{if(qn.transition=null,mt=16>t?16:t,ur===null)var i=!1;else{if(t=ur,ur=null,dc=0,ct&6)throw Error(ge(331));var r=ct;for(ct|=4,Le=t.current;Le!==null;){var s=Le,o=s.child;if(Le.flags&16){var l=s.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(Le=u;Le!==null;){var f=Le;switch(f.tag){case 0:case 11:case 15:Fa(8,f,s)}var h=f.child;if(h!==null)h.return=f,Le=h;else for(;Le!==null;){f=Le;var p=f.sibling,m=f.return;if(Rv(f),f===u){Le=null;break}if(p!==null){p.return=m,Le=p;break}Le=m}}}var v=s.alternate;if(v!==null){var M=v.child;if(M!==null){v.child=null;do{var x=M.sibling;M.sibling=null,M=x}while(M!==null)}}Le=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Le=o;else e:for(;Le!==null;){if(s=Le,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Fa(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Le=d;break e}Le=s.return}}var g=t.current;for(Le=g;Le!==null;){o=Le;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Le=_;else e:for(o=g;Le!==null;){if(l=Le,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:Bc(9,l)}}catch(E){Pt(l,l.return,E)}if(l===o){Le=null;break e}var S=l.sibling;if(S!==null){S.return=l.return,Le=S;break e}Le=l.return}}if(ct=r,Tr(),Si&&typeof Si.onPostCommitFiberRoot=="function")try{Si.onPostCommitFiberRoot(Pc,t)}catch{}i=!0}return i}finally{mt=n,qn.transition=e}}return!1}function tg(t,e,n){e=$s(n,e),e=vv(t,e,1),t=xr(t,e,1),e=_n(),t!==null&&(uo(t,1,e),Rn(t,e))}function Pt(t,e,n){if(t.tag===3)tg(t,t,n);else for(;e!==null;){if(e.tag===3){tg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(vr===null||!vr.has(i))){t=$s(n,t),t=_v(e,t,1),e=xr(e,t,1),t=_n(),e!==null&&(uo(e,1,t),Rn(e,t));break}}e=e.return}}function SM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=_n(),t.pingedLanes|=t.suspendedLanes&n,qt===t&&(nn&n)===n&&(jt===4||jt===3&&(nn&130023424)===nn&&500>Dt()-Wh?Gr(t,0):Vh|=n),Rn(t,e)}function Bv(t,e){e===0&&(t.mode&1?(e=Io,Io<<=1,!(Io&130023424)&&(Io=4194304)):e=1);var n=_n();t=Vi(t,e),t!==null&&(uo(t,e,n),Rn(t,n))}function MM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Bv(t,n)}function EM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ge(314))}i!==null&&i.delete(e),Bv(t,n)}var zv;zv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||An.current)wn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return wn=!1,uM(t,e,n);wn=!!(t.flags&131072)}else wn=!1,Et&&e.flags&1048576&&Vx(e,nc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Nl(t,e),t=e.pendingProps;var r=Gs(e,fn.current);ks(e,n),r=Oh(null,e,i,t,r,n);var s=Bh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Cn(i)?(s=!0,ec(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Ih(e),r.updater=Oc,e.stateNode=r,r._reactInternals=e,Xd(e,i,t,n),e=Yd(null,e,i,!0,s,n)):(e.tag=0,Et&&s&&Th(e),gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Nl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=wM(i),t=ii(i,t),r){case 0:e=qd(null,e,i,t,n);break e;case 1:e=Wm(null,e,i,t,n);break e;case 11:e=Gm(null,e,i,t,n);break e;case 14:e=Vm(null,e,i,ii(i.type,t),n);break e}throw Error(ge(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ii(i,r),qd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ii(i,r),Wm(t,e,i,r,n);case 3:e:{if(Ev(e),t===null)throw Error(ge(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Kx(t,e),sc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=$s(Error(ge(423)),e),e=Xm(t,e,i,n,r);break e}else if(i!==r){r=$s(Error(ge(424)),e),e=Xm(t,e,i,n,r);break e}else for(Un=gr(e.stateNode.containerInfo.firstChild),kn=e,Et=!0,si=null,n=qx(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Vs(),i===r){e=Wi(t,e,n);break e}gn(t,e,i,n)}e=e.child}return e;case 5:return Zx(e),t===null&&Gd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Od(i,r)?o=null:s!==null&&Od(i,s)&&(e.flags|=32),Mv(t,e),gn(t,e,o,n),e.child;case 6:return t===null&&Gd(e),null;case 13:return bv(t,e,n);case 4:return Dh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Ws(e,null,i,n):gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ii(i,r),Gm(t,e,i,r,n);case 7:return gn(t,e,e.pendingProps,n),e.child;case 8:return gn(t,e,e.pendingProps.children,n),e.child;case 12:return gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,yt(ic,i._currentValue),i._currentValue=o,s!==null)if(di(s.value,o)){if(s.children===r.children&&!An.current){e=Wi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=Oi(-1,n&-n),c.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?c.next=c:(c.next=f.next,f.next=c),u.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Vd(s.return,n,e),l.lanes|=n;break}c=c.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ge(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Vd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ks(e,n),r=Yn(r),i=i(r),e.flags|=1,gn(t,e,i,n),e.child;case 14:return i=e.type,r=ii(i,e.pendingProps),r=ii(i.type,r),Vm(t,e,i,r,n);case 15:return yv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ii(i,r),Nl(t,e),e.tag=1,Cn(i)?(t=!0,ec(e)):t=!1,ks(e,n),xv(e,i,r),Xd(e,i,r,n),Yd(null,e,i,!0,t,n);case 19:return wv(t,e,n);case 22:return Sv(t,e,n)}throw Error(ge(156,e.tag))};function jv(t,e){return px(t,e)}function bM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(t,e,n,i){return new bM(t,e,n,i)}function Yh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function wM(t){if(typeof t=="function")return Yh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ph)return 11;if(t===mh)return 14}return 2}function yr(t,e){var n=t.alternate;return n===null?(n=$n(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Il(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Yh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Ss:return Vr(n.children,r,s,e);case hh:o=8,r|=8;break;case gd:return t=$n(12,n,e,r|2),t.elementType=gd,t.lanes=s,t;case xd:return t=$n(13,n,e,r),t.elementType=xd,t.lanes=s,t;case vd:return t=$n(19,n,e,r),t.elementType=vd,t.lanes=s,t;case Z0:return jc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Y0:o=10;break e;case K0:o=9;break e;case ph:o=11;break e;case mh:o=14;break e;case nr:o=16,i=null;break e}throw Error(ge(130,t==null?t:typeof t,""))}return e=$n(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Vr(t,e,n,i){return t=$n(7,t,i,e),t.lanes=n,t}function jc(t,e,n,i){return t=$n(22,t,i,e),t.elementType=Z0,t.lanes=n,t.stateNode={isHidden:!1},t}function Ru(t,e,n){return t=$n(6,t,null,e),t.lanes=n,t}function Nu(t,e,n){return e=$n(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function TM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=uu(0),this.expirationTimes=uu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Kh(t,e,n,i,r,s,o,l,c){return t=new TM(t,e,n,l,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=$n(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ih(s),t}function AM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ys,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Hv(t){if(!t)return Mr;t=t._reactInternals;e:{if(is(t)!==t||t.tag!==1)throw Error(ge(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Cn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ge(171))}if(t.tag===1){var n=t.type;if(Cn(n))return Hx(t,n,e)}return e}function Gv(t,e,n,i,r,s,o,l,c){return t=Kh(n,i,!0,t,r,s,o,l,c),t.context=Hv(null),n=t.current,i=_n(),r=_r(n),s=Oi(i,r),s.callback=e??null,xr(n,s,r),t.current.lanes=r,uo(t,r,i),Rn(t,i),t}function Hc(t,e,n,i){var r=e.current,s=_n(),o=_r(r);return n=Hv(n),e.context===null?e.context=n:e.pendingContext=n,e=Oi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=xr(r,e,o),t!==null&&(ui(t,r,o,s),Al(t,r,o)),o}function hc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function ng(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Zh(t,e){ng(t,e),(t=t.alternate)&&ng(t,e)}function CM(){return null}var Vv=typeof reportError=="function"?reportError:function(t){console.error(t)};function Jh(t){this._internalRoot=t}Gc.prototype.render=Jh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ge(409));Hc(t,e,null,null)};Gc.prototype.unmount=Jh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Kr(function(){Hc(null,t,null,null)}),e[Gi]=null}};function Gc(t){this._internalRoot=t}Gc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Sx();t={blockedOn:null,target:t,priority:e};for(var n=0;n<sr.length&&e!==0&&e<sr[n].priority;n++);sr.splice(n,0,t),n===0&&Ex(t)}};function Qh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Vc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ig(){}function RM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=hc(o);s.call(u)}}var o=Gv(e,i,t,0,null,!1,!1,"",ig);return t._reactRootContainer=o,t[Gi]=o.current,Za(t.nodeType===8?t.parentNode:t),Kr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var l=i;i=function(){var u=hc(c);l.call(u)}}var c=Kh(t,0,!1,null,null,!1,!1,"",ig);return t._reactRootContainer=c,t[Gi]=c.current,Za(t.nodeType===8?t.parentNode:t),Kr(function(){Hc(e,c,n,i)}),c}function Wc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var l=r;r=function(){var c=hc(o);l.call(c)}}Hc(e,o,t,r)}else o=RM(n,e,t,r,i);return hc(o)}_x=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=wa(e.pendingLanes);n!==0&&(vh(e,n|1),Rn(e,Dt()),!(ct&6)&&(qs=Dt()+500,Tr()))}break;case 13:Kr(function(){var i=Vi(t,1);if(i!==null){var r=_n();ui(i,t,1,r)}}),Zh(t,1)}};_h=function(t){if(t.tag===13){var e=Vi(t,134217728);if(e!==null){var n=_n();ui(e,t,134217728,n)}Zh(t,134217728)}};yx=function(t){if(t.tag===13){var e=_r(t),n=Vi(t,e);if(n!==null){var i=_n();ui(n,t,e,i)}Zh(t,e)}};Sx=function(){return mt};Mx=function(t,e){var n=mt;try{return mt=t,e()}finally{mt=n}};Cd=function(t,e,n){switch(e){case"input":if(Sd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Uc(i);if(!r)throw Error(ge(90));Q0(i),Sd(i,r)}}}break;case"textarea":tx(t,n);break;case"select":e=n.value,e!=null&&Ls(t,!!n.multiple,e,!1)}};lx=Xh;cx=Kr;var NM={usingClientEntryPoint:!1,Events:[ho,ws,Uc,ax,ox,Xh]},ga={findFiberByHostInstance:Or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},PM={bundleType:ga.bundleType,version:ga.version,rendererPackageName:ga.rendererPackageName,rendererConfig:ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=fx(t),t===null?null:t.stateNode},findFiberByHostInstance:ga.findFiberByHostInstance||CM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vo.isDisabled&&Vo.supportsFiber)try{Pc=Vo.inject(PM),Si=Vo}catch{}}Bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=NM;Bn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qh(e))throw Error(ge(200));return AM(t,e,null,n)};Bn.createRoot=function(t,e){if(!Qh(t))throw Error(ge(299));var n=!1,i="",r=Vv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Kh(t,1,!1,null,null,n,!1,i,r),t[Gi]=e.current,Za(t.nodeType===8?t.parentNode:t),new Jh(e)};Bn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ge(188)):(t=Object.keys(t).join(","),Error(ge(268,t)));return t=fx(e),t=t===null?null:t.stateNode,t};Bn.flushSync=function(t){return Kr(t)};Bn.hydrate=function(t,e,n){if(!Vc(e))throw Error(ge(200));return Wc(null,t,e,!0,n)};Bn.hydrateRoot=function(t,e,n){if(!Qh(t))throw Error(ge(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Vv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Gv(e,null,t,1,n??null,r,!1,s,o),t[Gi]=e.current,Za(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Gc(e)};Bn.render=function(t,e,n){if(!Vc(e))throw Error(ge(200));return Wc(null,t,e,!1,n)};Bn.unmountComponentAtNode=function(t){if(!Vc(t))throw Error(ge(40));return t._reactRootContainer?(Kr(function(){Wc(null,null,t,!1,function(){t._reactRootContainer=null,t[Gi]=null})}),!0):!1};Bn.unstable_batchedUpdates=Xh;Bn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Vc(n))throw Error(ge(200));if(t==null||t._reactInternals===void 0)throw Error(ge(38));return Wc(t,e,n,!1,i)};Bn.version="18.3.1-next-f1338f8080-20240426";function Wv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wv)}catch(t){console.error(t)}}Wv(),W0.exports=Bn;var Xc=W0.exports;const LM=rh(Xc),IM=Cc({__proto__:null,default:LM},[Xc]),vn=t=>{lS()&&console.error(`Clerk: ${t}`)},rg=(t,...e)=>{const n={...t};for(const i of e)delete n[i];return n};function DM(){return typeof window<"u"}const UM=t=>`You've passed multiple children components to <${t}/>. You can only pass a single child component or text.`,kM="Invalid state. Feel free to submit a bug or reach out to support here: https://clerk.com/contact/support",FM="<UserProfile.Page /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",OM="<UserProfile.Link /> component needs to be a direct child of `<UserProfile />` or `<UserButton />`.",BM="<OrganizationProfile.Page /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",zM="<OrganizationProfile.Link /> component needs to be a direct child of `<OrganizationProfile />` or `<OrganizationSwitcher />`.",jM=t=>`<${t} /> can only accept <${t}.Page /> and <${t}.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.`,HM=t=>`Missing props. <${t}.Page /> component requires the following props: url, label, labelIcon, alongside with children to be rendered inside the page.`,GM=t=>`Missing props. <${t}.Link /> component requires the following props: url, label and labelIcon.`,VM="<UserButton /> can only accept <UserButton.UserProfilePage />, <UserButton.UserProfileLink /> and <UserButton.MenuItems /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",WM="<UserButton.MenuItems /> component can only accept <UserButton.Action /> and <UserButton.Link /> as its children. Any other provided component will be ignored. Additionally, please ensure that the component is rendered in a client component.",XM="<UserButton.MenuItems /> component needs to be a direct child of `<UserButton />`.",$M="<UserButton.Action /> component needs to be a direct child of `<UserButton.MenuItems />`.",qM="<UserButton.Link /> component needs to be a direct child of `<UserButton.MenuItems />`.",YM="Missing props. <UserButton.Link /> component requires the following props: href, label and labelIcon.",KM="Missing props. <UserButton.Action /> component requires the following props: label.",mo=t=>e=>{try{return ne.Children.only(t)}catch{const n=ne.Children.toArray(t);return n.length===1&&ne.isValidElement(n[0])?n[0]:Nc.throw(UM(e))}},go=(t,e)=>(t||(t=e),typeof t=="string"&&(t=ne.createElement("button",null,t)),t),xo=t=>(...e)=>{if(t&&typeof t=="function")return t(...e)},za=t=>{const[e,n]=I.useState(new Map),i=I.useRef(e),r=I.useRef(new Map),s=I.useRef(new Map);i.current=e,r.current=new Map(t.map(l=>[l.id,l.component]));const o=new Set(t.map(l=>l.id));return s.current.forEach((l,c)=>{o.has(c)||s.current.delete(c)}),t.map(l=>{const c=l.id,u=s.current.get(c);if(u)return u;const f=()=>{const p=i.current.get(c),m=r.current.get(c);return p?Xc.createPortal(m,p):null},h={id:l.id,mount:p=>n(m=>new Map(m).set(c,p)),unmount:()=>n(p=>{const m=new Map(p);return m.set(c,null),m}),portal:f};return s.current.set(c,h),h})},xn=(t,e)=>!!t&&ne.isValidElement(t)&&(t==null?void 0:t.type)===e,Xv=(t,e)=>Yv({children:t,reorderItemsLabels:["account","security","billing","apiKeys"],LinkComponent:_o,PageComponent:vo,MenuItemsComponent:qc,componentName:"UserProfile"},e),$v=(t,e)=>Yv({children:t,reorderItemsLabels:["general","members","billing","apiKeys"],LinkComponent:Kc,PageComponent:Yc,componentName:"OrganizationProfile"},e),qv=t=>{const e=[],n=[Kc,Yc,qc,vo,_o];return ne.Children.forEach(t,i=>{n.some(r=>xn(i,r))||e.push(i)}),e},Yv=(t,e)=>{const{children:n,LinkComponent:i,PageComponent:r,MenuItemsComponent:s,reorderItemsLabels:o,componentName:l}=t,{allowForAnyChildren:c=!1}=e||{},u=[],f=new Map;ne.Children.forEach(n,_=>{if(!xn(_,r)&&!xn(_,i)&&!xn(_,s)){_&&!c&&vn(jM(l));return}const{props:S}=_,{children:E,label:w,url:y,labelIcon:b}=S,P=_.key;if(xn(_,r))if(ag(S,o))u.push({label:w});else if(Pu(S))u.push({label:w,labelIcon:b,children:E,url:y,portalId:sg("page",S,P,f)});else{vn(HM(l));return}if(xn(_,i))if(Lu(S))u.push({label:w,labelIcon:b,url:y,portalId:sg("link",S,P,f)});else{vn(GM(l));return}});const h=[],p=[],m=[];u.forEach((_,S)=>{if(Pu(_)){h.push({component:_.children,id:_.portalId||S}),p.push({component:_.labelIcon,id:_.portalId||S});return}Lu(_)&&m.push({component:_.labelIcon,id:_.portalId||S})});const v=za(h),M=za(p),x=za(m),d=[],g=[];return u.forEach((_,S)=>{if(ag(_,o)){d.push({label:_.label});return}if(Pu(_)){const{portal:E,mount:w,unmount:y}=v.find(N=>N.id===(_.portalId||S)),{portal:b,mount:P,unmount:C}=M.find(N=>N.id===(_.portalId||S));d.push({label:_.label,url:_.url,mount:w,unmount:y,mountIcon:P,unmountIcon:C}),g.push({key:`content:${_.portalId||S}`,portal:E}),g.push({key:`label:${_.portalId||S}`,portal:b});return}if(Lu(_)){const{portal:E,mount:w,unmount:y}=x.find(b=>b.id===(_.portalId||S));d.push({label:_.label,url:_.url,mountIcon:w,unmountIcon:y}),g.push({key:`label:${_.portalId||S}`,portal:E});return}}),{customPages:d,customPagesPortals:g}},sg=(t,e,n,i)=>{if(n!=null)return`${t}:key:${n}`;const r=`${t}:${e.label}:${e.url}`,s=i.get(r)??0;return i.set(r,s+1),`${r}:${s}`},ag=(t,e)=>{const{children:n,label:i,url:r,labelIcon:s}=t;return!n&&!r&&!s&&e.some(o=>o===i)},Pu=t=>{const{children:e,label:n,url:i,labelIcon:r}=t;return!!e&&!!i&&!!r&&!!n},Lu=t=>{const{children:e,label:n,url:i,labelIcon:r}=t;return!e&&!!i&&!!r&&!!n},ZM=(t,e)=>JM({children:t,reorderItemsLabels:["manageAccount","signOut"],MenuItemsComponent:qc,MenuActionComponent:Zv,MenuLinkComponent:Jv,UserProfileLinkComponent:_o,UserProfilePageComponent:vo,allowForAnyChildren:(e==null?void 0:e.allowForAnyChildren)??!1}),JM=({children:t,MenuItemsComponent:e,MenuActionComponent:n,MenuLinkComponent:i,UserProfileLinkComponent:r,UserProfilePageComponent:s,reorderItemsLabels:o,allowForAnyChildren:l=!1})=>{const c=[],u=[],f=[],h=new Map;ne.Children.forEach(t,x=>{if(!xn(x,e)&&!xn(x,r)&&!xn(x,s)){x&&!l&&vn(VM);return}if(xn(x,r)||xn(x,s))return;const{props:d}=x;ne.Children.forEach(d.children,g=>{if(!xn(g,n)&&!xn(g,i)){g&&vn(WM);return}const{props:_}=g,S=g.key,{label:E,labelIcon:w,href:y,onClick:b,open:P}=_;if(xn(g,n))if(og(_,o))c.push({label:E});else if(Du(_)){const C={label:E,labelIcon:w};if(b!==void 0)c.push({...C,onClick:b,portalId:Iu("action",_,S,h)});else if(P!==void 0)c.push({...C,open:P.startsWith("/")?P:`/${P}`,portalId:Iu("action",_,S,h)});else{vn("Custom menu item must have either onClick or open property");return}}else{vn(KM);return}if(xn(g,i))if(Uu(_))c.push({label:E,labelIcon:w,href:y,portalId:Iu("link",_,S,h)});else{vn(YM);return}})});const p=[],m=[];c.forEach((x,d)=>{Du(x)&&p.push({component:x.labelIcon,id:x.portalId||d}),Uu(x)&&m.push({component:x.labelIcon,id:x.portalId||d})});const v=za(p),M=za(m);return c.forEach((x,d)=>{if(og(x,o)&&u.push({label:x.label}),Du(x)){const{portal:g,mount:_,unmount:S}=v.find(w=>w.id===(x.portalId||d)),E={label:x.label,mountIcon:_,unmountIcon:S};"onClick"in x?E.onClick=x.onClick:"open"in x&&(E.open=x.open),u.push(E),f.push({key:`icon:${x.portalId||d}`,portal:g})}if(Uu(x)){const{portal:g,mount:_,unmount:S}=M.find(E=>E.id===(x.portalId||d));u.push({label:x.label,href:x.href,mountIcon:_,unmountIcon:S}),f.push({key:`icon:${x.portalId||d}`,portal:g})}}),{customMenuItems:u,customMenuItemsPortals:f}},Iu=(t,e,n,i)=>{if(n!=null)return`${t}:key:${n}`;const r=e.href||e.open||"",s=`${t}:${e.label}:${r}`,o=i.get(s)??0;return i.set(s,o+1),`${s}:${o}`},og=(t,e)=>{const{children:n,label:i,onClick:r,labelIcon:s}=t;return!n&&!r&&!s&&e.some(o=>o===i)},Du=t=>{const{label:e,labelIcon:n,onClick:i,open:r}=t;return!!n&&!!e&&(typeof i=="function"||typeof r=="string")},Uu=t=>{const{label:e,href:n,labelIcon:i}=t;return!!n&&!!i&&!!e},QM=t=>{const e=t==null?void 0:t.isReady;return n=>new Promise((i,r)=>{const{root:s=document==null?void 0:document.body,selector:o,timeout:l=0}=n;if(!s){r(new Error("No root element provided"));return}let c=s;if(o&&(c=s==null?void 0:s.querySelector(o)),e(c,o)){i();return}const u=new MutationObserver(f=>{for(const h of f)if(!c&&o&&(c=s==null?void 0:s.querySelector(o)),(t.childList&&h.type==="childList"||t.attributes&&h.type==="attributes")&&e(c,o)){u.disconnect(),i();return}});u.observe(s,t),l>0&&setTimeout(()=>{u.disconnect(),r(new Error(`Timeout waiting for ${o}`))},l)})},eE=QM({childList:!0,subtree:!0,isReady:(t,e)=>{var n;return!!(t!=null&&t.childElementCount)&&((n=t==null?void 0:t.matches)==null?void 0:n.call(t,e))&&t.childElementCount>0}});function Yt(t,e){const n=I.useRef(),[i,r]=I.useState("rendering");return I.useEffect(()=>{if(!t)throw new Error("Clerk: no component name provided, unable to detect mount.");if(typeof window<"u"&&!n.current){const s=`[data-clerk-component="${t}"]`,o=e==null?void 0:e.selector;n.current=eE({selector:o?s+o:s}).then(()=>{r("rendered")}).catch(()=>{r("error")})}},[t,e==null?void 0:e.selector]),i}const Wo=t=>"mount"in t,lg=t=>"open"in t,cg=t=>t==null?void 0:t.map(({mountIcon:e,unmountIcon:n,...i})=>i);var Bt=class extends ne.PureComponent{constructor(...t){super(...t),this.rootRef=ne.createRef()}componentDidUpdate(t){var l,c,u,f,h,p,m,v,M,x;if(!Wo(t)||!Wo(this.props))return;const e=rg(t.props||{},"customPages","customMenuItems","children"),n=rg(this.props.props||{},"customPages","customMenuItems","children"),i=((c=(l=t.props)==null?void 0:l.customPages)==null?void 0:c.length)!==((f=(u=this.props.props)==null?void 0:u.customPages)==null?void 0:f.length),r=((p=(h=t.props)==null?void 0:h.customMenuItems)==null?void 0:p.length)!==((v=(m=this.props.props)==null?void 0:m.customMenuItems)==null?void 0:v.length),s=cg((M=t.props)==null?void 0:M.customMenuItems),o=cg((x=this.props.props)==null?void 0:x.customMenuItems);(!Kp(e,n)||!Kp(s,o)||i||r)&&this.rootRef.current&&this.props.updateProps({node:this.rootRef.current,props:this.props.props})}componentDidMount(){this.rootRef.current&&(Wo(this.props)&&this.props.mount(this.rootRef.current,this.props.props),lg(this.props)&&this.props.open(this.props.props))}componentWillUnmount(){this.rootRef.current&&(Wo(this.props)&&this.props.unmount(this.rootRef.current),lg(this.props)&&this.props.close())}render(){const{hideRootHtmlElement:t=!1}=this.props,e={ref:this.rootRef,...this.props.rootProps,...this.props.component&&{"data-clerk-component":this.props.component}};return ne.createElement(ne.Fragment,null,!t&&ne.createElement("div",e),this.props.children)}};const ft=(t,e)=>{const n=(typeof e=="string"?e:e==null?void 0:e.component)||t.displayName||t.name||"Component";t.displayName=n;const i=typeof e=="string"?void 0:e,r=s=>{ch(n||"withClerk");const o=V0(),l=TS();return!o.loaded&&!(i!=null&&i.renderWhileLoading)?null:ne.createElement(t,{getContainer:l,...s,component:n,clerk:o})};return r.displayName=`withClerk(${n})`,r},$c=t=>{var e,n;return ne.createElement(ne.Fragment,null,(e=t==null?void 0:t.customPagesPortals)==null?void 0:e.map(({key:i,portal:r})=>I.createElement(r,{key:i})),(n=t==null?void 0:t.customMenuItemsPortals)==null?void 0:n.map(({key:i,portal:r})=>I.createElement(r,{key:i})))},tE=ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountSignIn,unmount:t.unmountSignIn,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"SignIn",renderWhileLoading:!0}),nE=ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountSignUp,unmount:t.unmountSignUp,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"SignUp",renderWhileLoading:!0});function vo({children:t}){return vn(FM),ne.createElement(ne.Fragment,null,t)}function _o({children:t}){return vn(OM),ne.createElement(ne.Fragment,null,t)}const iE=ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}},{customPages:o,customPagesPortals:l}=Xv(i.children);return ne.createElement(ne.Fragment,null,r&&n,ne.createElement(Bt,{component:e,mount:t.mountUserProfile,unmount:t.unmountUserProfile,updateProps:t.__internal_updateProps,props:{...i,customPages:o},rootProps:s},ne.createElement($c,{customPagesPortals:l})))},{component:"UserProfile",renderWhileLoading:!0});Object.assign(iE,{Page:vo,Link:_o});const Kv=I.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),rE=ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}},{customPages:o,customPagesPortals:l}=Xv(i.children,{allowForAnyChildren:!!i.__experimental_asProvider}),c={...i.userProfileProps,customPages:o},{customMenuItems:u,customMenuItemsPortals:f}=ZM(i.children,{allowForAnyChildren:!!i.__experimental_asProvider}),h=qv(i.children),p={mount:t.mountUserButton,unmount:t.unmountUserButton,updateProps:t.__internal_updateProps,props:{...i,userProfileProps:c,customMenuItems:u}},m={customPagesPortals:l,customMenuItemsPortals:f};return ne.createElement(Kv.Provider,{value:p},r&&n,t.loaded&&ne.createElement(Bt,{component:e,...p,hideRootHtmlElement:!!i.__experimental_asProvider,rootProps:s},i.__experimental_asProvider?h:null,ne.createElement($c,m)))},{component:"UserButton",renderWhileLoading:!0});function qc({children:t}){return vn(XM),ne.createElement(ne.Fragment,null,t)}function Zv({children:t}){return vn($M),ne.createElement(ne.Fragment,null,t)}function Jv({children:t}){return vn(qM),ne.createElement(ne.Fragment,null,t)}function sE(t){const e=I.useContext(Kv),n={...e,props:{...e.props,...t}};return ne.createElement(Bt,n)}const Qv=Object.assign(rE,{UserProfilePage:vo,UserProfileLink:_o,MenuItems:qc,Action:Zv,Link:Jv,__experimental_Outlet:sE});function Yc({children:t}){return vn(BM),ne.createElement(ne.Fragment,null,t)}function Kc({children:t}){return vn(zM),ne.createElement(ne.Fragment,null,t)}const aE=ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}},{customPages:o,customPagesPortals:l}=$v(i.children);return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountOrganizationProfile,unmount:t.unmountOrganizationProfile,updateProps:t.__internal_updateProps,props:{...i,customPages:o},rootProps:s},ne.createElement($c,{customPagesPortals:l})))},{component:"OrganizationProfile",renderWhileLoading:!0});Object.assign(aE,{Page:Yc,Link:Kc});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountCreateOrganization,unmount:t.unmountCreateOrganization,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"CreateOrganization",renderWhileLoading:!0});const e_=I.createContext({mount:()=>{},unmount:()=>{},updateProps:()=>{}}),oE=ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}},{customPages:o,customPagesPortals:l}=$v(i.children,{allowForAnyChildren:!!i.__experimental_asProvider}),c={...i.organizationProfileProps,customPages:o},u=qv(i.children),f={mount:t.mountOrganizationSwitcher,unmount:t.unmountOrganizationSwitcher,updateProps:t.__internal_updateProps,props:{...i,organizationProfileProps:c},rootProps:s,component:e};return t.__experimental_prefetchOrganizationSwitcher(),ne.createElement(e_.Provider,{value:f},ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{...f,hideRootHtmlElement:!!i.__experimental_asProvider},i.__experimental_asProvider?u:null,ne.createElement($c,{customPagesPortals:l}))))},{component:"OrganizationSwitcher",renderWhileLoading:!0});function lE(t){const e=I.useContext(e_),n={...e,props:{...e.props,...t}};return ne.createElement(Bt,n)}Object.assign(oE,{OrganizationProfilePage:Yc,OrganizationProfileLink:Kc,__experimental_Outlet:lE});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountOrganizationList,unmount:t.unmountOrganizationList,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"OrganizationList",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,open:t.openGoogleOneTap,close:t.closeGoogleOneTap,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"GoogleOneTap",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountWaitlist,unmount:t.unmountWaitlist,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"Waitlist",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e,{selector:'[data-component-status="ready"]'})==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountPricingTable,unmount:t.unmountPricingTable,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"PricingTable",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountAPIKeys,unmount:t.unmountAPIKeys,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"ApiKeys",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.__internal_mountOAuthConsent,unmount:t.__internal_unmountOAuthConsent,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"OAuthConsent",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.__internal_mountOAuthDeviceVerification,unmount:t.__internal_unmountOAuthDeviceVerification,updateProps:o=>void t.__internal_updateProps(o),props:i,rootProps:s}))},{component:"OAuthDeviceVerification",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountUserAvatar,unmount:t.unmountUserAvatar,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"UserAvatar",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountTaskChooseOrganization,unmount:t.unmountTaskChooseOrganization,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"TaskChooseOrganization",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountTaskResetPassword,unmount:t.unmountTaskResetPassword,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"TaskResetPassword",renderWhileLoading:!0});ft(({clerk:t,component:e,fallback:n,...i})=>{const r=Yt(e)==="rendering"||!t.loaded,s={...r&&n&&{style:{display:"none"}}};return ne.createElement(ne.Fragment,null,r&&n,t.loaded&&ne.createElement(Bt,{component:e,mount:t.mountTaskSetupMFA,unmount:t.unmountTaskSetupMFA,updateProps:t.__internal_updateProps,props:i,rootProps:s}))},{component:"TaskSetupMFA",renderWhileLoading:!0});const cE={actor:void 0,factorVerificationAge:null,orgId:void 0,orgPermissions:void 0,orgRole:void 0,orgSlug:void 0,sessionClaims:void 0,sessionId:void 0,sessionStatus:void 0,userId:void 0};function uE(){const t=j0(),e=xS(),n=I.useCallback(()=>e,[e]),i=I.useSyncExternalStore(I.useCallback(r=>t.addListener(r,{skipInitialEmit:!0}),[t]),I.useCallback(()=>!t.loaded||!t.__internal_lastEmittedResources?n():t.__internal_lastEmittedResources,[t,n]),n);return I.useMemo(()=>i?dE(fE(i)?$p(!1,{},i):$p(!0,i,void 0)):cE,[i])}function dE(t){return{sessionId:t.sessionId,sessionStatus:t.sessionStatus,sessionClaims:t.sessionClaims,userId:t.userId,actor:t.actor,orgId:t.orgId,orgRole:t.orgRole,orgSlug:t.orgSlug,orgPermissions:t.orgPermissions,factorVerificationAge:t.factorVerificationAge}}function fE(t){return!("client"in t)}const t_=t=>new Promise(e=>{const n=i=>{["ready","degraded"].includes(i)&&(e(),t.off("status",n))};t.on("status",n,{notify:!0})}),hE=t=>async e=>{if(!DM())throw new Gy("useAuth().getToken() can only be used in browser environments. To access auth data server-side, see the Auth object reference doc: https://clerk.com/docs/reference/backend/types/auth-object",{code:"clerk_runtime_not_browser"});return await t_(t),t.session?t.session.getToken(e):null},pE=t=>async(...e)=>(await t_(t),t.signOut(...e)),n_=(t={})=>{var o;ch("useAuth");const{treatPendingAsSignedOut:e}=t??{},n=uE(),i=V0(),r=I.useMemo(()=>hE(i),[i]),s=I.useMemo(()=>pE(i),[i]);return(o=i.telemetry)==null||o.record(hS("useAuth",{treatPendingAsSignedOut:e})),mE({...n,getToken:r,signOut:s},{treatPendingAsSignedOut:e})};function mE(t,{treatPendingAsSignedOut:e=!0}={}){const{userId:n,orgId:i,orgRole:r,has:s,signOut:o,getToken:l,orgPermissions:c,factorVerificationAge:u,sessionClaims:f}=t??{},h=I.useCallback(m=>s?s(m):rS({userId:n,orgId:i,orgRole:r,orgPermissions:c,factorVerificationAge:u,features:(f==null?void 0:f.fea)||"",plans:(f==null?void 0:f.pla)||""})(m),[s,n,i,r,c,u,f]),p=sS({authObject:{...t,getToken:l,signOut:o,has:h},options:{treatPendingAsSignedOut:e}});return p||Nc.throw(kM)}const gE=z0({packageName:"@clerk/shared"});function xE(t){gE.setPackageName({packageName:t})}const ug=new Set,Zc=(t,e,n)=>{const i=cS()||uS(),r=t;ug.has(r)||i||(ug.add(r),console.warn(`Clerk - DEPRECATION WARNING: "${t}" is deprecated and will be removed in the next major release.
${e}`))};function vE(t){const e=t.match(/^(\d+)\.(\d+)\.(\d+)/);if(!e)return null;const[,n,i,r]=e;return{major:parseInt(n,10),minor:parseInt(i,10),patch:parseInt(r,10)}}function _E(t,e){const{major:n,minor:i,patch:r}=t;return e.some(([s,o,l,c])=>n!==s?!1:l===-1?i>o||i===o&&r>=c:i===l&&r>=c)}function yE(t,e){const n=vE(t);return n?_E(n,e):!1}const SE=({children:t,fallback:e,treatPendingAsSignedOut:n,when:i})=>{ch("Show");const{has:r,isLoaded:s,userId:o}=n_({treatPendingAsSignedOut:n});if(!s)return null;const l=i,c=t,u=e??null;return l==="signed-out"?o?u:c:o&&(l==="signed-in"||ME(l,r))?c:u};function ME(t,e){return typeof t=="function"?t(e):e(t)}ft(({clerk:t,...e})=>{var o;const{client:n,session:i}=t,r=(((o=n.signedInSessions)==null?void 0:o.length)??0)>0,s=ne.useRef(!1);return ne.useEffect(()=>{s.current||(s.current=!0,i===null&&r?t.redirectToAfterSignOut():t.redirectToSignIn(e))},[]),null},"RedirectToSignIn");ft(({clerk:t,...e})=>{const n=ne.useRef(!1);return ne.useEffect(()=>{n.current||(n.current=!0,t.redirectToSignUp(e))},[]),null},"RedirectToSignUp");ft(({clerk:t,...e})=>(ne.useEffect(()=>{t.redirectToTasks(e)},[]),null),"RedirectToTasks");ft(({clerk:t})=>(ne.useEffect(()=>{Zc("RedirectToUserProfile","Use the `redirectToUserProfile()` method instead."),t.redirectToUserProfile()},[]),null),"RedirectToUserProfile");ft(({clerk:t})=>(ne.useEffect(()=>{Zc("RedirectToOrganizationProfile","Use the `redirectToOrganizationProfile()` method instead."),t.redirectToOrganizationProfile()},[]),null),"RedirectToOrganizationProfile");ft(({clerk:t})=>(ne.useEffect(()=>{Zc("RedirectToCreateOrganization","Use the `redirectToCreateOrganization()` method instead."),t.redirectToCreateOrganization()},[]),null),"RedirectToCreateOrganization");ft(({clerk:t,...e})=>(ne.useEffect(()=>{t.handleRedirectCallback(e).catch(()=>{})},[]),null),"AuthenticateWithRedirectCallback");typeof globalThis.__BUILD_DISABLE_RHC__>"u"&&(globalThis.__BUILD_DISABLE_RHC__=!1);function EE(){try{return yE(ne.version,[[18,0,-1,0],[19,0,0,3],[19,1,1,4],[19,2,2,3],[19,3,3,0]])}catch{return!1}}EE();var pc={},i_,ep,dg=Xc;ep=pc.createRoot=dg.createRoot,i_=pc.hydrateRoot=dg.hydrateRoot;const bE=Cc({__proto__:null,get createRoot(){return ep},default:pc,get hydrateRoot(){return i_}},[pc]);typeof window<"u"&&!window.global&&(window.global=typeof global>"u"?window:global);var w0;if(globalThis.__clerkSharedModules){const t=(w0=globalThis.__clerkSharedModules.react)==null?void 0:w0.version;t&&t!==I.version&&console.warn(`[@clerk/ui/register] React version mismatch detected. Already registered: ${t}, current import: ${I.version}. This may cause issues with the shared @clerk/ui variant.`)}else globalThis.__clerkSharedModules={react:Iy,"react-dom":IM,"react-dom/client":bE,"react/jsx-runtime":jy};ft(({clerk:t,children:e,...n})=>{const{appearance:i,getContainer:r,component:s,...o}=n;e=go(e,"Invite members");const l=mo(e)("InviteMembersButton"),c=()=>t.openInviteMembers({appearance:i,getContainer:r}),f={...o,onClick:async h=>(l&&typeof l=="object"&&"props"in l&&await xo(l.props.onClick)(h),c())};return ne.cloneElement(l,f)},{component:"InviteMembersButton",renderWhileLoading:!0});ft(({clerk:t,children:e,...n})=>{const{appearance:i,getContainer:r,component:s,signUpFallbackRedirectUrl:o,forceRedirectUrl:l,fallbackRedirectUrl:c,signUpForceRedirectUrl:u,mode:f,initialValues:h,withSignUp:p,oauthFlow:m,...v}=n;e=go(e,"Sign in");const M=mo(e)("SignInButton"),x=()=>{const _={forceRedirectUrl:l,fallbackRedirectUrl:c,signUpFallbackRedirectUrl:o,signUpForceRedirectUrl:u,initialValues:h,withSignUp:p,oauthFlow:m};return f==="modal"?t.openSignIn({..._,appearance:i,getContainer:r}):t.redirectToSignIn({..._,signInFallbackRedirectUrl:c,signInForceRedirectUrl:l})},g={...v,onClick:async _=>(M&&typeof M=="object"&&"props"in M&&await xo(M.props.onClick)(_),x())};return ne.cloneElement(M,g)},{component:"SignInButton",renderWhileLoading:!0});ft(({clerk:t,children:e,...n})=>{const{redirectUrl:i,getContainer:r,component:s,...o}=n;e=go(e,"Sign in with Metamask");const l=mo(e)("SignInWithMetamaskButton"),c=async()=>{async function h(){await t.authenticateWithMetamask({redirectUrl:i||void 0})}h()},f={...o,onClick:async h=>(await xo(l.props.onClick)(h),c())};return ne.cloneElement(l,f)},{component:"SignInWithMetamask",renderWhileLoading:!0});ft(({clerk:t,children:e,...n})=>{const{redirectUrl:i="/",sessionId:r,signOutOptions:s,getContainer:o,component:l,...c}=n;s&&Zc("SignOutButton `signOutOptions`","Use the `redirectUrl` and `sessionId` props directly instead."),e=go(e,"Sign out");const u=mo(e)("SignOutButton"),f=()=>t.signOut({redirectUrl:i,...r!==void 0&&{sessionId:r},...s}),p={...c,onClick:async m=>(await xo(u.props.onClick)(m),f())};return ne.cloneElement(u,p)},{component:"SignOutButton",renderWhileLoading:!0});ft(({clerk:t,children:e,...n})=>{const{appearance:i,unsafeMetadata:r,getContainer:s,component:o,fallbackRedirectUrl:l,forceRedirectUrl:c,signInFallbackRedirectUrl:u,signInForceRedirectUrl:f,mode:h,initialValues:p,oauthFlow:m,...v}=n;e=go(e,"Sign up");const M=mo(e)("SignUpButton"),x=()=>{const _={fallbackRedirectUrl:l,forceRedirectUrl:c,signInFallbackRedirectUrl:u,signInForceRedirectUrl:f,initialValues:p,oauthFlow:m};return h==="modal"?t.openSignUp({..._,appearance:i,unsafeMetadata:r,getContainer:s}):t.redirectToSignUp({..._,signUpFallbackRedirectUrl:l,signUpForceRedirectUrl:c})},g={...v,onClick:async _=>(M&&typeof M=="object"&&"props"in M&&await xo(M.props.onClick)(_),x())};return ne.cloneElement(M,g)},{component:"SignUpButton",renderWhileLoading:!0});AS({packageName:"@clerk/react"});xE("@clerk/react");var wE={exports:{}};const ra=t=>({...t,__type:"prebuilt_appearance"}),TE=Object.freeze(Object.defineProperty({__proto__:null,experimental_createTheme:ra},Symbol.toStringTag,{value:"Module"})),AE=T0(TE),r_=ra({name:"dark",variables:{colorBackground:"#212126",colorNeutral:"white",colorPrimary:"#ffffff",colorPrimaryForeground:"black",colorForeground:"white",colorInputForeground:"white",colorInput:"#26262B"},elements:{providerIcon__apple:{filter:"invert(1)"},providerIcon__github:{filter:"invert(1)"},providerIcon__okx_wallet:{filter:"invert(1)"},providerIcon__vercel:{filter:"invert(1)"},activeDeviceIcon:{"--cl-chassis-bottom":"#d2d2d2","--cl-chassis-back":"#e6e6e6","--cl-chassis-screen":"#e6e6e6","--cl-screen":"#111111"}}}),CE=ra({name:"shadesOfPurple",baseTheme:r_,variables:{colorBackground:"#3f3c77",colorPrimary:"#f8d80d",colorPrimaryForeground:"#38375f",colorInputForeground:"#a1fdfe",colorShimmer:"rgba(161,253,254,0.36)"}}),Ki={boxShadow:"3px 3px 0px #000",border:"2px solid #000","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:active":{boxShadow:"2px 2px 0px #000",transform:"translate(1px)"}},Nr={boxShadow:"3px 3px 0px #000",border:"2px solid #000"},RE=ra({name:"neobrutalism",simpleStyles:!0,variables:{colorPrimary:"#DF1B1B",colorShimmer:"rgba(255,255,255,0.64)",fontWeight:{normal:500,medium:600,bold:700}},elements:{cardBox:{boxShadow:"7px 7px 0px #000",border:"3px solid #000"},card:{borderRadius:"0"},headerSubtitle:{color:"#212126"},alternativeMethodsBlockButton:Ki,socialButtonsIconButton:{...Ki},selectButton:{...Ki,...Nr,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"}},socialButtonsBlockButton:{...Ki,color:"#212126"},profileSectionPrimaryButton:Ki,profileSectionItem:{color:"#212126"},avatarImageActionsUpload:Ki,menuButton:Nr,menuList:Nr,formButtonPrimary:Ki,navbarButton:Ki,formFieldAction:{fontWeight:"700"},formFieldInput:{...Nr,transition:"all 0.2s ease-in-out","&:focus":{boxShadow:"4px 4px 0px #000",border:"2px solid #000",transform:"scale(1.01)"},"&:hover":{...Nr,transform:"scale(1.01)"}},table:Nr,tableHead:{color:"#212126"},dividerLine:{background:"#000"},dividerText:{fontWeight:"700",color:"#212126"},footer:{background:"#fff","& div":{color:"#212126"}},footerActionText:{color:"#212126"},footerActionLink:{fontWeight:"700",borderBottom:"3px solid","&:focus":{boxShadow:"none"}},actionCard:{...Nr},badge:{border:"1px solid #000",background:"#fff",color:"#212126"}}}),NE=ra({name:"shadcn",cssLayerName:"components",variables:{colorBackground:"var(--card)",colorDanger:"var(--destructive)",colorForeground:"var(--card-foreground)",colorInput:"var(--input)",colorInputForeground:"var(--card-foreground)",colorModalBackdrop:"var(--color-black)",colorMuted:"var(--muted)",colorMutedForeground:"var(--muted-foreground)",colorNeutral:"var(--foreground)",colorPrimary:"var(--primary)",colorPrimaryForeground:"var(--primary-foreground)",colorRing:"var(--ring)",fontWeight:{normal:"var(--font-weight-normal)",medium:"var(--font-weight-medium)",semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-semibold)"}},elements:{input:"bg-transparent dark:bg-input/30",cardBox:"shadow-sm border",popoverBox:"shadow-sm border",button:{'&[data-variant="solid"]::after':{display:"none"}},providerIcon__apple:"dark:invert",providerIcon__github:"dark:invert",providerIcon__okx_wallet:"dark:invert",providerIcon__vercel:"dark:invert"}}),PE=ra({name:"simple",simpleStyles:!0}),LE=Object.freeze(Object.defineProperty({__proto__:null,dark:r_,experimental__simple:PE,neobrutalism:RE,shadcn:NE,shadesOfPurple:CE},Symbol.toStringTag,{value:"Module"})),IE=T0(LE);(function(t){var e=Object.defineProperty,n=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,r=Object.prototype.hasOwnProperty,s=(u,f,h,p)=>{if(f&&typeof f=="object"||typeof f=="function")for(let m of i(f))!r.call(u,m)&&m!==h&&e(u,m,{get:()=>f[m],enumerable:!(p=n(f,m))||p.enumerable});return u},o=(u,f,h)=>(s(u,f,"default"),h&&s(h,f,"default")),l=u=>s(e({},"__esModule",{value:!0}),u),c={};t.exports=l(c),o(c,AE,t.exports),o(c,IE,t.exports)})(wE);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),s_=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var UE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=I.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:o,...l},c)=>I.createElement("svg",{ref:c,...UE,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:s_("lucide",r),...l},[...o.map(([u,f])=>I.createElement(u,f)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze=(t,e)=>{const n=I.forwardRef(({className:i,...r},s)=>I.createElement(kE,{ref:s,iconNode:e,className:s_(`lucide-${DE(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=ze("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FE=ze("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=ze("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OE=ze("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=ze("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BE=ze("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zE=ze("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ku=ze("CircleCheckBig",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=ze("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=ze("CirclePlus",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=ze("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HE=ze("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=ze("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=ze("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=ze("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VE=ze("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=ze("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WE=ze("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XE=ze("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=ze("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=ze("FileWarning",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $E=ze("Filter",[["polygon",{points:"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3",key:"1yg77f"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=ze("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wr=ze("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YE=ze("IndianRupee",[["path",{d:"M6 3h12",key:"ggurg9"}],["path",{d:"M6 8h12",key:"6g4wlu"}],["path",{d:"m6 13 8.5 8",key:"u1kupk"}],["path",{d:"M6 13h3",key:"wdp6ag"}],["path",{d:"M9 13c6.667 0 6.667-10 0-10",key:"1nkvk2"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lf=ze("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=ze("Landmark",[["line",{x1:"3",x2:"21",y1:"22",y2:"22",key:"j8o0r"}],["line",{x1:"6",x2:"6",y1:"18",y2:"11",key:"10tf0k"}],["line",{x1:"10",x2:"10",y1:"18",y2:"11",key:"54lgf6"}],["line",{x1:"14",x2:"14",y1:"18",y2:"11",key:"380y"}],["line",{x1:"18",x2:"18",y1:"18",y2:"11",key:"1kevvc"}],["polygon",{points:"12 2 20 7 4 7",key:"jkujk7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=ze("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=ze("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const On=ze("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cf=ze("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZE=ze("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=ze("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JE=ze("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ei=ze("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=ze("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QE=ze("ScanFace",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["path",{d:"M9 9h.01",key:"1q5me6"}],["path",{d:"M15 9h.01",key:"x1ddxp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=ze("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=ze("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=ze("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=ze("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=ze("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ap=ze("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=ze("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=ze("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=ze("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=ze("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zr=ze("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Os=ze("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=ze("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=ze("VideoOff",[["path",{d:"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196",key:"w8jjjt"}],["path",{d:"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2",key:"1xawa7"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=ze("WandSparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=ze("Webhook",[["path",{d:"M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",key:"q3hayz"}],["path",{d:"m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06",key:"1go1hn"}],["path",{d:"m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8",key:"qlwsc0"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=ze("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=ze("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=ze("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=ze("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);let hn="applicant",uf=null;function mg(t){hn=t}function Fu(t){uf=t}async function Jc(){if(!uf)return{};try{const t=await uf();if(t)return{Authorization:`Bearer ${t}`}}catch{}return{}}class op extends Error{constructor(n,i){super(i);Jn(this,"status");Jn(this,"detail");this.name="ApiError",this.status=n,this.detail=i}}async function h_(t){let e=`Request failed (${t.status})`;try{const n=await t.json();typeof(n==null?void 0:n.detail)=="string"?e=n.detail:Array.isArray(n==null?void 0:n.detail)?e=n.detail.map(i=>i!=null&&i.msg?`${Array.isArray(i.loc)?i.loc.join(".")+": ":""}${i.msg}`:JSON.stringify(i)).join("; "):typeof(n==null?void 0:n.message)=="string"&&(e=n.message)}catch{const n=await t.text().catch(()=>"");n&&(e=n)}return new op(t.status,e)}async function xt(t,e){const n=await Jc(),i=await fetch(t,{...e,headers:{"Content-Type":"application/json","X-User-Role":hn,...n,...(e==null?void 0:e.headers)??{}}});if(!i.ok)throw await h_(i);return await i.json()}function p_(t,e){const n=URL.createObjectURL(t),i=document.createElement("a");i.href=n,i.download=e,document.body.appendChild(i),i.click(),i.remove(),URL.revokeObjectURL(n)}function mb(){return xt("/api/system/status")}function gb(t){return xt(`/api/challenge/next?deterministic=${t?"true":"false"}`)}function m_(t){return xt("/api/sessions",{method:"POST",body:JSON.stringify(t)})}async function xb(t,e){const n=await Jc(),i=await fetch("/api/sessions/upload",{method:"POST",headers:{"X-User-Role":hn,...n},body:t});if(!i.ok)throw await h_(i);return await i.json()}function vb(){return xt("/api/demo/scenarios")}function _b(t){return xt(`/api/demo/run/${encodeURIComponent(t)}`,{method:"POST"})}function yb(t={}){const e=new URLSearchParams;return t.status&&t.status!=="all"&&e.set("status",t.status),t.priority&&t.priority!=="all"&&e.set("priority",t.priority),t.product_type&&t.product_type!=="all"&&e.set("product_type",t.product_type),t.cluster_id&&e.set("cluster_id",t.cluster_id),t.reveal_pii&&e.set("reveal_pii","true"),e.set("limit",String(t.limit??100)),e.set("offset",String(t.offset??0)),xt(`/api/cases?${e.toString()}`,{headers:{"X-User-Role":t.userRole??hn}})}function Sb(t,e=!1,n){const i=e?"?reveal_pii=true":"";return xt(`/api/cases/${encodeURIComponent(t)}${i}`,{headers:{"X-User-Role":n??hn}})}function Mb(t,e,n){return xt(`/api/cases/${encodeURIComponent(t)}/feedback`,{method:"POST",headers:{"X-User-Role":n??hn},body:JSON.stringify(e)})}function Eb(t,e,n){return xt(`/api/cases/${encodeURIComponent(t)}/checker`,{method:"POST",headers:{"X-User-Role":n??hn},body:JSON.stringify(e)})}function bb(t){return`/api/reports/${encodeURIComponent(t)}.json`}function wb(t){return`/api/reports/${encodeURIComponent(t)}.pdf`}async function g_(t,e){const n=await Jc(),i=await fetch(bb(t),{headers:{"X-User-Role":e??hn,...n}});if(!i.ok)throw new op(i.status,`Failed to export audit report JSON (${i.status})`);const r=await i.blob();p_(r,`sentinelkyc_report_${t}.json`)}async function x_(t,e){const n=await Jc(),i=await fetch(wb(t),{headers:{"X-User-Role":e??hn,...n}});if(!i.ok)throw new op(i.status,`Failed to export audit report PDF (${i.status})`);const r=await i.blob();p_(r,`report_${t}.pdf`)}function Tb(t={}){const e=new URLSearchParams;return t.cluster_id&&t.cluster_id!=="all"&&e.set("cluster_id",t.cluster_id),t.suspicious_only&&e.set("suspicious_only","true"),e.set("limit_cases",String(t.limit_cases??120)),xt(`/api/graph?${e.toString()}`)}function Ab(t){return xt(`/api/graph/node/${encodeURIComponent(t)}`)}function Cb(){return xt("/api/learning/metrics")}function Rb(t){return xt("/api/learning/retrain",{method:"POST",headers:{"X-User-Role":t??hn}})}function Nb(){return xt("/api/policies")}function Pb(t,e){return xt("/api/policies",{method:"POST",headers:{"X-User-Role":e??hn},body:JSON.stringify(t)})}function Lb(t,e,n){return xt(`/api/policies/${encodeURIComponent(t)}/approve`,{method:"POST",headers:{"X-User-Role":n??hn},body:JSON.stringify(e)})}function Ib(t){return xt("/api/policies/simulate",{method:"POST",body:JSON.stringify(t)})}function Db(){return xt("/api/business/metrics")}function Ub(t,e){return xt("/api/business/assumptions",{method:"PUT",headers:{"X-User-Role":e??hn},body:JSON.stringify(t)})}function kb(){return xt("/api/governance/model-card")}function gg(t={}){const e=new URLSearchParams;return e.set("limit",String(t.limit??100)),t.entity_id&&t.entity_id.trim()&&e.set("entity_id",t.entity_id.trim()),xt(`/api/governance/audit-log?${e.toString()}`)}function Fb(){return xt("/api/governance/fairness-drift")}function Ob(){return xt("/api/webhooks")}function Bb(t,e){return xt("/api/webhooks",{method:"POST",headers:{"X-User-Role":e??hn},body:JSON.stringify(t)})}function zb(t,e){return xt(`/api/webhooks/${encodeURIComponent(t)}`,{method:"DELETE",headers:{"X-User-Role":e??hn}})}function jb(){return xt("/api/governance/retention")}function Hb(t,e){return xt("/api/governance/retention",{method:"PUT",headers:{"X-User-Role":e??hn},body:JSON.stringify(t)})}function Gb(t){return!t||typeof t!="string"?"***":t.trim().split(/\s+/).map(e=>e.length<=1?"*":e[0]+"*".repeat(Math.min(e.length-1,5))).join(" ")}function Vb(t){if(!t||typeof t!="string")return"****";const e=t.trim();return e.length<=4?"*".repeat(e.length):`${"*".repeat(e.length-4)}${e.slice(-4)}`}function Wb(t){if(!t||typeof t!="string")return"******";const e=t.trim();return e.length<=4?"*".repeat(e.length):`${"*".repeat(Math.max(4,e.length-4))}${e.slice(-4)}`}function Xb(t){if(!t||typeof t!="string")return"***.***.***";const e=t.trim().split(".");return e.length===4?`${e[0]}.${e[1]}.***.***`:t.slice(0,4)+"***"}function $b(t){return!t||typeof t!="string"?"dev-***":t.length<=6?"***"+t.slice(-2):`${t.slice(0,4)}***${t.slice(-3)}`}function qb(t){if(!t||typeof t!="string")return"****-**-**";const e=t.match(/^(\d{4})-\d{2}-\d{2}$/);return e?`${e[1]}-**-**`:"****-**-**"}function It(t,...e){if(t)for(const n of e){const i=t[n];if(typeof i=="string"&&i.trim().length>0)return i}}function Ou(t,e){const n=t.applicant_masked??{},i=t.form_data??{},r=It(i,"applicant_name","full_name","name"),s=It(i,"dob","date_of_birth"),o=It(i,"id_type")??It(n,"id_type")??"ID",l=It(i,"id_number","document_number"),c=It(i,"phone","phone_number"),u=It(i,"ip_address","ip"),f=It(i,"device_id");return e?{name:r??It(n,"applicant_name","name")??"Unknown",dob:s??It(n,"dob")??"N/A",idType:o.toUpperCase(),idNumber:l??It(n,"id_number")??"N/A",phone:c??It(n,"phone")??"N/A",ipAddress:u??It(n,"ip_address")??"N/A",deviceId:f??It(n,"device_id")??"N/A",isRevealed:!0}:{name:It(n,"applicant_name","name")??Gb(r),dob:It(n,"dob")??qb(s),idType:(It(n,"id_type")??o).toUpperCase(),idNumber:It(n,"id_number")??Vb(l),phone:It(n,"phone")??Wb(c),ipAddress:It(n,"ip_address")??Xb(u),deviceId:It(n,"device_id")??$b(f),isRevealed:!1}}function Bs(t){if(!t||typeof t!="string")return null;const e=t.trim();if(!e)return null;if(e.startsWith("data:image/"))return e;let n="image/png";return e.startsWith("/9j/")?n="image/jpeg":e.startsWith("iVBOR")?n="image/png":e.startsWith("UklGR")?n="image/webp":e.startsWith("R0lGOD")&&(n="image/gif"),`data:${n};base64,${e}`}function Ys(t){return t<.35?"low":t<.65?"medium":"high"}function v_(t){switch(t){case"approve":return"low";case"re-capture":case"live_agent_call":case"human_review":return"medium";case"reject":return"high";default:return"medium"}}function Dl(t){switch(t){case"approve":return"Approve";case"re-capture":return"Re-Capture";case"live_agent_call":return"Live Agent Call";case"human_review":return"Human Review";case"reject":return"Reject";default:return t}}function or(t){switch(t){case"savings_account":return"Savings Account";case"loan":return"Personal Loan";case"wallet":return"Digital Wallet";default:return t}}function df(t){switch(t){case"approved":case"resolved":return"low";case"open":case"re_capture":case"pending_checker":return"medium";case"rejected":return"high";default:return"neutral"}}function xg(t){const e=new Date(t).getTime();if(Number.isNaN(e))return{label:"N/A",urgent:!1};const n=e-Date.now();if(n<=0){const o=Math.max(1,Math.round(Math.abs(n)/6e4));return o>=60?{label:`-${Math.round(o/60)}h SLA`,urgent:!0}:{label:`-${o}m SLA`,urgent:!0}}const i=Math.round(n/6e4);if(i<60)return{label:`${i}m`,urgent:i<=30};const r=Math.floor(i/60),s=i%60;return{label:`${r}h ${s}m`,urgent:r<2}}function vg(t){switch(t){case"critical":return 0;case"high":return 1;case"medium":return 2;case"low":return 3;default:return 4}}function __({attributions:t}){if(!t||t.length===0)return a.jsx("div",{className:"empty-state",style:{padding:"14px"},children:"No Shapley signal attributions available for this decision."});const e=Math.max(.05,...t.map(i=>Math.abs(i.shapley_value))),n=[...t].sort((i,r)=>Math.abs(r.shapley_value)-Math.abs(i.shapley_value));return a.jsx("div",{className:"shapley-list","data-testid":"shapley-chart",children:n.map((i,r)=>{const s=i.shapley_value,o=Math.min(50,Math.abs(s)/e*48),l=i.direction==="risk_increasing"||i.direction!=="risk_decreasing"&&s>0,c=i.direction==="risk_decreasing"||i.direction!=="risk_increasing"&&s<0,u=`${s>=0?"+":""}${s.toFixed(3)}`,f=l?"increases_risk":c?"decreases_risk":"neutral";return a.jsxs("div",{className:"shapley-row",children:[a.jsxs("div",{className:"shapley-top",children:[a.jsx("div",{className:"shapley-label",title:`${i.signal_group} (${i.feature_name})`,children:i.signal_group}),a.jsxs("div",{className:"diverging-track","aria-label":`${i.signal_group} contribution ${u}`,children:[a.jsx("div",{className:"diverging-center"}),l&&s!==0&&a.jsx("div",{className:"diverging-bar-pos shapley-bar-fill",style:{width:`${Math.max(2,o)}%`}}),c&&s!==0&&a.jsx("div",{className:"diverging-bar-neg shapley-bar-fill",style:{width:`${Math.max(2,o)}%`}})]}),a.jsx("div",{className:"shapley-val",style:{color:l?"#f87171":c?"#34d399":"#94a3b8"},children:u})]}),a.jsxs("p",{className:"shapley-expl",children:[a.jsxs("strong",{style:{textTransform:"uppercase",fontSize:9.5,marginRight:6,color:l?"#fca5a5":c?"#6ee7b7":"#94a3b8",fontFamily:"var(--font-mono)"},children:["[",f,"]"]}),i.explanation]})]},`${i.signal_group}-${i.feature_name}-${r}`)})})}function Yb({activeRole:t,refreshSignal:e,initialCaseId:n,onQueueMutated:i,onInspectCluster:r}){const[s,o]=I.useState("all"),[l,c]=I.useState("all"),[u,f]=I.useState(""),[h,p]=I.useState(!1),[m,v]=I.useState([]),[M,x]=I.useState(!0),[d,g]=I.useState(null),[_,S]=I.useState(n??null),[E,w]=I.useState(null),[y,b]=I.useState(!1),[P,C]=I.useState("analyst_01"),[N,O]=I.useState("none"),[Z,D]=I.useState(!1),[$,G]=I.useState(""),[j,H]=I.useState("checker_01"),[U,X]=I.useState(""),[J,de]=I.useState(null),[Q,z]=I.useState(null),ce=t==="kyc_analyst",ue=ce&&h;I.useEffect(()=>{!ce&&h&&p(!1)},[ce,h]);const B=I.useCallback(async()=>{x(!0),g(null);try{const ie=await yb({status:s,product_type:l,reveal_pii:ue,userRole:t,limit:100});v(ie.cases)}catch(ie){g(ie instanceof Error?ie.message:"Failed to load analyst queue")}finally{x(!1)}},[s,l,ue,t]);I.useEffect(()=>{B()},[B,e]);const ae=I.useCallback(async(ie,Pe)=>{S(ie),Pe!=null&&Pe.silent||b(!0),Pe!=null&&Pe.preserveBanner||z(null);try{const me=await Sb(ie,ue,t);w(me)}catch(me){z({kind:"error",text:me instanceof Error?me.message:"Failed to load case detail"})}finally{Pe!=null&&Pe.silent||b(!1)}},[ue,t]);I.useEffect(()=>{n&&ae(n)},[n,ae]),I.useEffect(()=>{_&&ae(_)},[ue,_,ae]);const Ne=I.useMemo(()=>{const ie=u.trim().toLowerCase();return[...ie?m.filter(me=>{var Nt;const He=Ou(me,ue),Ye=String(((Nt=me.applicant_masked)==null?void 0:Nt.name)??"").toLowerCase();return[me.case_id,me.cluster_id??"",me.decision.action,Dl(me.decision.action),He.name,Ye].some(vt=>vt.toLowerCase().includes(ie))}):m].sort((me,He)=>{const Ye=vg(me.priority)-vg(He.priority);if(Ye!==0)return Ye;const nt=new Date(me.sla_deadline).getTime(),Nt=new Date(He.sla_deadline).getTime();return(Number.isNaN(nt)?0:nt)-(Number.isNaN(Nt)?0:Nt)})},[m,u,ue]),W=async ie=>{if(!E)return;const Pe=$.trim();if(!Pe){z({kind:"error",text:"Please provide analyst reason notes before recording a decision."});return}de(ie),z(null);try{const me=await Mb(E.case_id,{analyst_id:P.trim()||"analyst_01",action:ie,ground_truth_label:N==="none"?null:Number(N),reason:Pe,override_agent:Z||ie==="escalate"},t),He=me.propagated_case_ids.length>0?` Neighbor risk propagated to ${me.propagated_case_ids.length} linked case(s).`:"",Ye=me.requires_checker?" Pending second-approver confirmation (Maker-Checker).":"";await ae(E.case_id,{preserveBanner:!0,silent:!0}),z({kind:"success",text:`${me.message}${Ye}${He}`}),G(""),await B(),i()}catch(me){z({kind:"error",text:me instanceof Error?me.message:"Failed to submit analyst feedback"})}finally{de(null)}},fe=async ie=>{if(!E)return;const Pe=j.trim();if(!Pe){z({kind:"error",text:"Please provide a Checker ID before submitting confirmation."});return}if(E.maker_by&&Pe===E.maker_by){z({kind:"error",text:`Maker-checker violation: Checker ID must differ from Maker (${E.maker_by}).`});return}const me=U.trim();if(!me){z({kind:"error",text:"Please provide checker review notes before confirming, returning, or overturning."});return}const He=`checker_${ie}`;de(He),z(null);try{const Ye=await Eb(E.case_id,{actor_id:Pe,role:"checker",decision:ie,notes:me},t);await ae(E.case_id,{preserveBanner:!0,silent:!0}),z({kind:"success",text:Ye.message}),X(""),await B(),i()}catch(Ye){z({kind:"error",text:Ye instanceof Error?Ye.message:"Failed to submit checker decision"})}finally{de(null)}},Te=()=>{if(y)return a.jsx("div",{className:"card",children:a.jsxs("div",{className:"empty-state",children:[a.jsx(On,{size:24,className:"spinner",color:"#38bdf8"}),a.jsx("span",{children:"Loading case dossier and forensic artifacts..."})]})});if(!E)return a.jsxs("div",{className:"card","data-testid":"evidence-empty",children:[a.jsx("div",{className:"card-header",children:a.jsx("h2",{className:"card-title",children:"Deep Forensic Evidence Dossier"})}),a.jsxs("div",{className:"empty-state",children:[a.jsx(yo,{size:28,color:"#38bdf8"}),a.jsx("strong",{style:{color:"var(--text-bright)"},children:"Select a case from the queue"}),a.jsx("span",{children:"Click any row in the priority-sorted KYC Analyst Queue to inspect Selfie vs ID vs ELA Heatmap, discrepancies, Shapley attributions, linked cluster applications, and record maker-checker decisions."})]})]});const ie=Ou(E,ue),Pe=E.artifacts??{},me=Array.isArray(Pe.signal_results)?Pe.signal_results:[],He=Pe.selfie_preview_b64??Pe.selfie_b64??Pe.video_frame_b64,Ye=Pe.id_preview_b64??Pe.id_image_b64,nt=Pe.ela_heatmap_b64??me.map(Ue=>{var he;return(he=Ue.artifacts)==null?void 0:he.ela_heatmap_b64}).find(Boolean),Nt=Bs(He),vt=Bs(Ye),Kt=Bs(nt),Zt=xg(E.sla_deadline),Ie=j.trim(),k=!!(E.maker_by&&Ie&&Ie===E.maker_by),Qe=E.status==="pending_checker"||E.status==="rejected",qe=E.status==="rejected";return a.jsxs("div",{className:"card evidence-panel","data-testid":"evidence-panel",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:["Dossier: ",a.jsx("span",{className:"mono",children:E.case_id}),a.jsx("span",{className:`badge badge-${df(E.status)}`,children:E.status})]}),a.jsxs("p",{className:"card-subtitle",children:[or(E.product_type)," • SLA: ",Zt.label," •"," ",ie.isRevealed?"PII Revealed (Analyst View)":"PII Masked by Default"]})]}),a.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"analyst-export-json-btn",onClick:()=>g_(E.case_id,t),children:[a.jsx(l_,{size:12}),"JSON"]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"analyst-export-pdf-btn",onClick:()=>x_(E.case_id,t),children:[a.jsx(rp,{size:12}),"PDF"]})]})]}),Qe&&a.jsxs("div",{className:"maker-checker-stage-track","data-testid":"maker-checker-stage-track","aria-label":"Maker-Checker Dual Control Stage Track",children:[a.jsxs("div",{className:"mc-step mc-done",children:[a.jsx("span",{className:"mc-step-num mono",children:"1"}),a.jsx("span",{className:"mc-step-label",children:"1. Triage"})]}),a.jsx("div",{className:"mc-connector mc-connector-done"}),a.jsxs("div",{className:"mc-step mc-done",children:[a.jsx("span",{className:"mc-step-num mono",children:"2"}),a.jsxs("span",{className:"mc-step-label",children:["2. Maker Decision",E.maker_by?` (${E.maker_by})`:""]})]}),a.jsx("div",{className:`mc-connector ${qe?"mc-connector-done":""}`}),a.jsxs("div",{className:`mc-step ${qe?"mc-done":"mc-active"}`,children:[a.jsx("span",{className:"mc-step-num mono",children:"3"}),a.jsxs("span",{className:"mc-step-label",children:["3. Checker Sign-Off",qe?" (Confirmed)":" (Pending)"]})]})]}),a.jsxs("div",{className:"card-body",children:[Q&&a.jsx("div",{className:`banner-alert ${Q.kind==="success"?"banner-success":"banner-error"}`,role:"status","data-testid":"feedback-banner",children:a.jsx("span",{children:Q.text})}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:8,padding:10,borderRadius:5,background:"var(--bg-elevated)",border:"1px solid var(--border-hairline)",marginBottom:12,fontSize:12},"data-testid":"evidence-pii-summary",children:[a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",children:"Applicant Name"}),a.jsx("strong",{className:"mono",style:{color:"var(--text-bright)"},children:ie.name})]}),a.jsxs("div",{children:[a.jsxs("div",{className:"micro-label",children:[ie.idType," Number"]}),a.jsx("strong",{className:"mono",style:{color:"var(--text-bright)"},children:ie.idNumber})]}),a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",children:"DOB"}),a.jsx("strong",{className:"mono",style:{color:"var(--text-bright)"},children:ie.dob})]}),a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",children:"Phone"}),a.jsx("strong",{className:"mono",children:ie.phone})]}),a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",children:"IP Address"}),a.jsx("strong",{className:"mono",children:ie.ipAddress})]}),a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",children:"Device ID"}),a.jsx("strong",{className:"mono",children:ie.deviceId})]})]}),a.jsx("div",{className:"section-heading",style:{marginTop:0},children:"Side-by-Side Visual Evidence (Selfie vs ID Card vs ELA Heatmap)"}),a.jsxs("div",{className:"evidence-images-grid",children:[a.jsxs("div",{className:"evidence-img-card",children:[a.jsx("div",{className:"micro-label",style:{marginBottom:4},children:"Selfie / Frame"}),Nt?a.jsx("img",{src:Nt,alt:"Applicant Selfie"}):a.jsx("div",{className:"evidence-img-empty",children:"No selfie image stored for this record"})]}),a.jsxs("div",{className:"evidence-img-card",children:[a.jsx("div",{className:"micro-label",style:{marginBottom:4},children:"ID Card"}),vt?a.jsx("img",{src:vt,alt:"Applicant ID Card"}):a.jsx("div",{className:"evidence-img-empty",children:"No ID image stored for this record"})]}),a.jsxs("div",{className:"evidence-img-card",children:[a.jsx("div",{className:"micro-label",style:{marginBottom:4},children:"ELA Tamper Heatmap"}),Kt?a.jsx("img",{src:Kt,alt:"ELA Heatmap"}):a.jsx("div",{className:"evidence-img-empty",children:"No ELA heatmap artifact stored"})]})]}),a.jsxs("div",{className:"score-cards-grid",children:[a.jsxs("div",{className:"score-card",children:[a.jsxs("div",{className:"score-value-row",children:[a.jsx("span",{className:"micro-label",children:"p(fraud)"}),a.jsxs("span",{className:"score-number",style:{fontSize:18},children:[(E.decision.p_fraud*100).toFixed(1),"%"]})]}),a.jsxs("p",{className:"score-explanation",children:["Calibrated probability (",E.decision.p_fraud.toFixed(3),"). Action:"," ",a.jsx("strong",{children:Dl(E.decision.action)}),"."]})]}),a.jsxs("div",{className:"score-card",children:[a.jsxs("div",{className:"score-value-row",children:[a.jsx("span",{className:"micro-label",children:"Uncertainty"}),a.jsxs("span",{className:"score-number",style:{fontSize:18},children:[(E.decision.uncertainty*100).toFixed(1),"%"]})]}),a.jsxs("p",{className:"score-explanation",children:["Epistemic dispersion (",E.decision.uncertainty.toFixed(3),")."," ",E.decision.guardrail_triggered.length>0?`Guardrails: ${E.decision.guardrail_triggered.join(", ")}.`:"No hard guardrails triggered."]})]})]}),a.jsxs("div",{className:"section-heading",children:[a.jsx(c_,{size:13,color:"#f59e0b"}),"Cross-Check Discrepancies (",E.discrepancies.length,")"]}),E.discrepancies.length>0?a.jsx("ul",{style:{margin:"0 0 10px",paddingLeft:18,color:"#fca5a5",fontSize:12},children:E.discrepancies.map((Ue,he)=>a.jsx("li",{children:Ue},he))}):a.jsx("p",{style:{margin:"0 0 10px",fontSize:12,color:"#34d399"},children:"No OCR or form cross-check discrepancies recorded."}),me.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"section-heading",children:"Detector Scores & Explanations"}),a.jsx("div",{className:"signal-list",style:{marginBottom:10},children:me.map((Ue,he)=>a.jsxs("div",{className:"signal-item",children:[a.jsxs("div",{className:"signal-header",children:[a.jsx("strong",{style:{fontSize:12,color:"var(--text-bright)"},children:Ue.detector_name}),a.jsxs("span",{className:`badge badge-${Ys(Ue.score)}`,children:["Score ",(Ue.score*100).toFixed(0),"%"]})]}),a.jsxs("p",{className:"score-explanation",children:["Confidence ",(Ue.confidence*100).toFixed(0),"% (",Ue.detector_mode,"):"," ",Ue.reasons.length>0?Ue.reasons.join("; "):"Within normal threshold."]})]},`${Ue.detector_name}-${he}`))})]}),a.jsx("div",{className:"section-heading",children:"Shapley Signal Attributions"}),a.jsx(__,{attributions:E.decision.attributions}),a.jsxs("div",{className:"section-heading",children:[a.jsx(d_,{size:13,color:"#38bdf8"}),"Linked Applications & Cluster Membership"]}),a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginBottom:12},children:[E.cluster_id?a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"badge badge-high",children:["Cluster: ",E.cluster_id]}),r&&a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>r(E.cluster_id),children:[a.jsx(Wr,{size:11}),"Open in Graph"]})]}):a.jsx("span",{className:"badge badge-neutral",children:"No Fraud Cluster Linked"}),E.linked_case_ids.map(Ue=>a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm mono",onClick:()=>ae(Ue),children:Ue},Ue))]}),a.jsxs("div",{style:{borderTop:"1px solid var(--border-hairline)",paddingTop:12,marginTop:6},"data-testid":"analyst-decision-controls",children:[a.jsx("div",{className:"section-heading",style:{marginTop:0},children:"Analyst Decision & Maker-Checker Dual Control"}),E.status==="pending_checker"&&a.jsxs("div",{style:{marginBottom:12,padding:11,borderRadius:5,background:"var(--amber-bg)",border:"1px solid var(--amber-border)"},"data-testid":"maker-checker-panel",children:[a.jsxs("div",{style:{fontSize:12,fontWeight:700,color:"#fcd34d",marginBottom:8},children:[a.jsx(Zr,{size:13,style:{verticalAlign:"text-bottom",marginRight:5}}),"Maker-Checker Confirmation Required — Maker:"," ",a.jsx("span",{className:"mono",children:E.maker_by??"analyst"})," (",E.maker_action??"reject",")"]}),a.jsxs("div",{className:"form-grid",style:{marginBottom:8},children:[a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"checker-id-input",className:"field-label",children:"Checker ID (Must Differ from Maker)"}),a.jsx("input",{id:"checker-id-input","data-testid":"checker-id-input",className:"input mono",type:"text",autoComplete:"off",value:j,onChange:Ue=>H(Ue.target.value)})]}),a.jsxs("div",{className:"form-field full-span",children:[a.jsx("label",{htmlFor:"checker-notes-input",className:"field-label",children:"Checker Review Notes"}),a.jsx("textarea",{id:"checker-notes-input","data-testid":"checker-notes-input",className:"textarea",autoComplete:"off",placeholder:"Second-approver confirmation, return-to-review, or overturn rationale...",value:U,onChange:Ue=>X(Ue.target.value)})]})]}),k&&a.jsx("div",{className:"banner-alert banner-error",style:{marginBottom:8},"data-testid":"checker-same-maker-warning",children:a.jsxs("span",{children:["Segregation of duties: Checker ID must differ from Maker (",a.jsx("strong",{className:"mono",children:E.maker_by}),")."]})}),a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:7},children:[a.jsxs("button",{type:"button",className:"btn btn-reject btn-sm","data-testid":"checker-confirm-btn",disabled:J!==null||k||!Ie,onClick:()=>fe("confirm"),children:[a.jsx(ku,{size:13}),J==="checker_confirm"?"Confirming...":"Confirm Reject"]}),a.jsxs("button",{type:"button",className:"btn btn-warn btn-sm","data-testid":"checker-return-btn",disabled:J!==null||k||!Ie,onClick:()=>fe("return"),children:[a.jsx(Ei,{size:13}),J==="checker_return"?"Returning...":"Return to Review"]}),a.jsxs("button",{type:"button",className:"btn btn-approve btn-sm","data-testid":"checker-overturn-btn",disabled:J!==null||k||!Ie,onClick:()=>fe("reject"),children:[a.jsx(ku,{size:13}),J==="checker_reject"?"Overturning...":"Overturn (Approve)"]})]})]}),a.jsxs("div",{className:"form-grid",style:{marginBottom:9},children:[a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"analyst-id-input",className:"field-label",children:"Analyst ID"}),a.jsx("input",{id:"analyst-id-input",className:"input mono",type:"text",autoComplete:"off",value:P,onChange:Ue=>C(Ue.target.value)})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"ground-truth-select",className:"field-label",children:"Ground-Truth Label (Learning Loop)"}),a.jsxs("select",{id:"ground-truth-select","data-testid":"ground-truth-select",className:"select",value:N,onChange:Ue=>O(Ue.target.value),children:[a.jsx("option",{value:"none",children:"Unspecified"}),a.jsx("option",{value:"0",children:"0 — Genuine"}),a.jsx("option",{value:"1",children:"1 — Fraud"})]})]}),a.jsxs("div",{className:"form-field full-span",children:[a.jsx("label",{htmlFor:"analyst-reason",className:"field-label",children:"Reason Notes (Required for Audit Trail)"}),a.jsx("textarea",{id:"analyst-reason","data-testid":"analyst-reason-input",className:"textarea",autoComplete:"off",placeholder:"Document forensic findings, discrepancy confirmation, or override rationale...",value:$,onChange:Ue=>G(Ue.target.value)})]})]}),a.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:11.5,marginBottom:10,cursor:"pointer",color:"var(--text-secondary)"},children:[a.jsx("input",{type:"checkbox",checked:Z,onChange:Ue=>D(Ue.target.checked)}),"Mark as Agent Decision Override"]}),a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:7},children:[a.jsxs("button",{type:"button",className:"btn btn-approve","data-testid":"analyst-approve-btn",disabled:J!==null,onClick:()=>W("approve"),children:[a.jsx(ku,{size:14}),J==="approve"?"Submitting...":"Approve"]}),a.jsxs("button",{type:"button",className:"btn btn-reject","data-testid":"analyst-reject-btn",disabled:J!==null,onClick:()=>W("reject"),title:"Rejections enter pending_checker until second-approver confirmation",children:[a.jsx(o_,{size:14}),J==="reject"?"Submitting...":"Reject"]}),a.jsxs("button",{type:"button",className:"btn btn-secondary","data-testid":"analyst-recapture-btn",disabled:J!==null,onClick:()=>W("re_capture"),children:[a.jsx(Ei,{size:14}),J==="re_capture"?"Routing...":"Re-Capture"]}),a.jsxs("button",{type:"button",className:"btn btn-warn","data-testid":"analyst-escalate-btn",disabled:J!==null,onClick:()=>W("escalate"),children:[a.jsx(Zr,{size:14}),J==="escalate"?"Submitting...":"Escalate / Override"]})]})]})]})]})};return a.jsxs("div",{children:[a.jsx("div",{className:"card",style:{marginBottom:14},children:a.jsx("div",{className:"card-body",style:{padding:"10px 14px"},children:a.jsxs("div",{className:"filter-bar",style:{marginBottom:0},children:[a.jsxs("div",{className:"filter-controls",children:[a.jsx("label",{htmlFor:"filter-status",className:"field-label",style:{marginRight:2},children:"STATUS"}),a.jsxs("select",{id:"filter-status","data-testid":"filter-status",className:"select",style:{width:155},value:s,onChange:ie=>o(ie.target.value),children:[a.jsx("option",{value:"all",children:"All Statuses"}),a.jsx("option",{value:"open",children:"Open"}),a.jsx("option",{value:"pending_checker",children:"Pending Checker"}),a.jsx("option",{value:"re_capture",children:"Re-Capture"}),a.jsx("option",{value:"approved",children:"Approved"}),a.jsx("option",{value:"rejected",children:"Rejected"}),a.jsx("option",{value:"resolved",children:"Resolved"})]}),a.jsx("label",{htmlFor:"filter-product",className:"field-label",style:{marginLeft:8,marginRight:2},children:"PRODUCT"}),a.jsxs("select",{id:"filter-product","data-testid":"filter-product",className:"select",style:{width:165},value:l,onChange:ie=>c(ie.target.value),children:[a.jsx("option",{value:"all",children:"All Products"}),a.jsx("option",{value:"savings_account",children:"Savings Account"}),a.jsx("option",{value:"loan",children:"Personal Loan"}),a.jsx("option",{value:"wallet",children:"Digital Wallet"})]}),a.jsxs("div",{className:"queue-search-wrap",children:[a.jsx(eb,{size:13,className:"queue-search-icon","aria-hidden":"true"}),a.jsx("input",{id:"queue-search-input","data-testid":"queue-search-input",type:"search",autoComplete:"off",className:"input mono queue-search-input",placeholder:"Search case ID, cluster, action...","aria-label":"Search case ID, cluster, action, or applicant",value:u,onChange:ie=>f(ie.target.value)})]})]}),a.jsxs("div",{className:"filter-controls",children:[ce?a.jsxs("button",{type:"button","data-testid":"reveal-pii-toggle",className:`toggle-pill ${h?"active-pii":""}`,onClick:()=>p(ie=>!ie),children:[h?a.jsx(WE,{size:13}):a.jsx(hg,{size:13}),"Reveal PII: ",h?"ON":"OFF (Masked)"]}):a.jsxs("span",{className:"pill pill-version",title:"Switch role to KYC Analyst to enable the Reveal PII toggle",children:[a.jsx(hg,{size:12}),"PII Masked (Switch to KYC Analyst to Reveal)"]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:B,disabled:M,children:[a.jsx(Ei,{size:12,className:M?"spinner":""}),"Refresh"]})]})]})})}),d&&a.jsx("div",{className:"banner-alert banner-error",role:"alert",children:a.jsx("span",{children:d})}),a.jsxs("div",{className:"analyst-workspace",children:[a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsxs("div",{children:[a.jsx("h2",{className:"card-title",children:"Priority SLA Triage Queue"}),a.jsxs("p",{className:"card-subtitle",children:["Sorted by Priority (Critical → Low) & earliest SLA • ",Ne.length," records"]})]})}),a.jsx("div",{className:"table-scroll",children:M&&m.length===0?a.jsxs("div",{className:"empty-state",children:[a.jsx(On,{size:22,className:"spinner",color:"#38bdf8"}),a.jsx("span",{children:"Loading analyst queue..."})]}):Ne.length===0?a.jsxs("div",{className:"empty-state",children:[a.jsx("strong",{children:"No cases match current filters"}),a.jsx("span",{children:"Adjust Status or Product filters, or submit a new onboarding session."})]}):a.jsxs("table",{className:"queue-table","data-testid":"analyst-queue-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Case ID"}),a.jsx("th",{children:"Applicant"}),a.jsx("th",{children:"Product"}),a.jsx("th",{children:"p(fraud)"}),a.jsx("th",{children:"Action"}),a.jsx("th",{children:"SLA"}),a.jsx("th",{children:"Cluster"}),a.jsx("th",{children:"Status"})]})}),a.jsx("tbody",{children:Ne.map(ie=>{const Pe=Ou(ie,ue),me=xg(ie.sla_deadline),He=_===ie.case_id,Ye=Ys(ie.decision.p_fraud),nt=v_(ie.decision.action);return a.jsxs("tr",{"data-testid":`queue-row-${ie.case_id}`,className:`queue-row ${He?"selected":""}`,onClick:()=>ae(ie.case_id),children:[a.jsxs("td",{className:"mono",style:{fontWeight:600},children:[a.jsx("div",{children:ie.case_id}),a.jsx("div",{style:{fontSize:9.5,color:"var(--text-muted)"},children:ie.priority.toUpperCase()})]}),a.jsx("td",{className:"mono",children:Pe.name}),a.jsx("td",{children:or(ie.product_type)}),a.jsx("td",{children:a.jsxs("span",{className:`badge badge-${Ye}`,children:[(ie.decision.p_fraud*100).toFixed(0),"%"]})}),a.jsx("td",{children:a.jsx("span",{className:`badge badge-${nt}`,children:Dl(ie.decision.action)})}),a.jsx("td",{children:a.jsx("span",{className:`badge ${me.urgent?"badge-high":"badge-neutral"}`,children:me.label})}),a.jsx("td",{className:"mono",style:{fontSize:11},children:ie.cluster_id?a.jsx("span",{className:"badge badge-high",children:ie.cluster_id}):a.jsx("span",{style:{color:"var(--text-muted)"},children:"—"})}),a.jsx("td",{children:a.jsx("span",{className:`badge badge-${df(ie.status)}`,children:ie.status})})]},ie.case_id)})})]})})]}),Te()]})]})}function Kb({activeRole:t,onGovernanceMutated:e}){const[n,i]=I.useState("roi"),[r,s]=I.useState(null),[o,l]=I.useState(null),[c,u]=I.useState(null),[f,h]=I.useState(null),[p,m]=I.useState(!1),[v,M]=I.useState(null),[x,d]=I.useState([]),[g,_]=I.useState(""),[S,E]=I.useState([]),[w,y]=I.useState("https://siem.example.internal/sentinel-events"),[b,P]=I.useState("case.rejected,cluster.detected"),[C,N]=I.useState(null),[O,Z]=I.useState(!1),[D,$]=I.useState(!0),G=I.useCallback(async()=>{$(!0),s(null);try{const[Q,z,ce,ue,B]=await Promise.all([Db(),kb(),gg({limit:100}),Ob(),jb()]);u(Q),h(Q.assumptions),M(z),d(ce),E(ue),N(B)}catch(Q){s(Q instanceof Error?Q.message:"Unable to load governance telemetry")}finally{$(!1)}},[]);I.useEffect(()=>{G()},[G]);const j=async()=>{if(f){m(!0),l(null),s(null);try{const Q=await Ub(f,t);u(Q),h(Q.assumptions),l("Business ROI assumptions recomputed.")}catch(Q){s(Q instanceof Error?Q.message:"Failed to update business assumptions")}finally{m(!1)}}},H=async()=>{s(null);try{const Q=await gg({limit:100,entity_id:g});d(Q)}catch(Q){s(Q instanceof Error?Q.message:"Failed to query audit log")}},U=async()=>{if(w.trim()){s(null),l(null);try{const Q=await Bb({webhook_id:`wh_${Date.now().toString(36)}`,url:w.trim(),events:b.split(",").map(z=>z.trim()).filter(Boolean),enabled:!0,created_at:new Date().toISOString()},t);E(z=>[Q,...z]),l(`Webhook ${Q.webhook_id} registered.`)}catch(Q){s(Q instanceof Error?Q.message:"Failed to create webhook")}}},X=async Q=>{s(null);try{await zb(Q,t),E(z=>z.filter(ce=>ce.webhook_id!==Q))}catch(z){s(z instanceof Error?z.message:"Failed to delete webhook")}},J=async()=>{if(C){Z(!0),s(null),l(null);try{const Q=await Hb({...C,updated_by:t},t);N(Q),l("Privacy retention policy updated."),e()}catch(Q){s(Q instanceof Error?Q.message:"Failed to update retention policy")}finally{Z(!1)}}},de=Q=>typeof Q=="number"?`₹${Math.round(Q).toLocaleString("en-IN")}`:"—";return a.jsxs("div",{"data-testid":"governance-workspace",children:[a.jsxs("div",{className:"subtabs-bar",children:[a.jsxs("button",{type:"button",className:`toggle-pill ${n==="roi"?"active-cyan":""}`,onClick:()=>i("roi"),children:[a.jsx(YE,{size:13}),"Business ROI Simulator"]}),a.jsxs("button",{type:"button",className:`toggle-pill ${n==="model_card"?"active-cyan":""}`,onClick:()=>i("model_card"),children:[a.jsx(rp,{size:13}),"Model Card & Regulatory"]}),a.jsxs("button",{type:"button",className:`toggle-pill ${n==="audit"?"active-cyan":""}`,onClick:()=>i("audit"),children:[a.jsx(lf,{size:13}),"Hash-Chained Audit Log (",x.length,")"]}),a.jsxs("button",{type:"button",className:`toggle-pill ${n==="webhooks_privacy"?"active-cyan":""}`,onClick:()=>i("webhooks_privacy"),children:[a.jsx(cf,{size:13}),"Webhooks & DPDP Retention"]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",style:{marginLeft:"auto"},onClick:G,disabled:D,children:[a.jsx(Ei,{size:12,className:D?"spinner":""}),"Refresh"]})]}),r&&a.jsx("div",{className:"banner-alert banner-error",role:"alert",children:a.jsx("span",{children:r})}),o&&a.jsx("div",{className:"banner-alert banner-success",role:"status",children:a.jsx("span",{children:o})}),n==="roi"&&a.jsxs("div",{children:[a.jsxs("div",{className:"kpi-grid",children:[a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Net Monthly Savings"}),a.jsx("span",{className:"kpi-value",style:{color:"#34d399"},children:de((c==null?void 0:c.delta.monthly_net_savings_inr)??(c==null?void 0:c.delta.net_monthly_savings_inr)??(c==null?void 0:c.delta.total_savings_inr))}),a.jsx("span",{className:"kpi-delta",children:"Projected monthly ROI delta"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Fraud Loss Prevented"}),a.jsx("span",{className:"kpi-value",style:{color:"#38bdf8"},children:de((c==null?void 0:c.delta.fraud_loss_saved_inr)??(c?Math.max(0,(c.baseline.monthly_fraud_loss_inr??0)-(c.sentinel_system.monthly_fraud_loss_inr??0)):void 0))}),a.jsx("span",{className:"kpi-delta",children:"Monthly fraud reduction"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Analyst Hours Saved"}),a.jsx("span",{className:"kpi-value",children:typeof(c==null?void 0:c.delta.analyst_hours_saved)=="number"?`${c.delta.analyst_hours_saved.toFixed(0)} hrs`:c?`${Math.max(0,(c.delta.manual_review_rate_reduction??0)*(c.assumptions.monthly_applications??0)*((c.assumptions.baseline_avg_decision_sec??420)/3600)).toFixed(0)} hrs`:"—"}),a.jsx("span",{className:"kpi-delta",children:"Automated STP triage"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Avg Decision Latency"}),a.jsx("span",{className:"kpi-value",children:typeof(c==null?void 0:c.sentinel_system.avg_decision_sec)=="number"?`${c.sentinel_system.avg_decision_sec.toFixed(2)}s`:"—"}),a.jsxs("span",{className:"kpi-delta",children:["Baseline:"," ",f?`${f.baseline_avg_decision_sec}s`:"—"]})]})]}),a.jsxs("div",{className:"split-workspace",children:[a.jsxs("section",{className:"card",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsx("h2",{className:"card-title",children:"ROI Simulation Parameters"}),a.jsx("p",{className:"card-subtitle",children:(c==null?void 0:c.note)??"Update parameters and recompute via PUT /api/business/assumptions"})]}),a.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:j,disabled:p||!f,children:[p?a.jsx(On,{size:12,className:"spinner"}):a.jsx(pg,{size:12}),"Recompute ROI"]})]}),a.jsx("div",{className:"card-body",children:f?a.jsx("div",{className:"form-grid",children:[["monthly_applications","Monthly Applications",1e3],["avg_fraud_loss_inr","Avg Fraud Loss (INR)",500],["manual_review_cost_inr","Manual Review Cost (INR)",10],["false_reject_lost_ltv_inr","False Reject Lost LTV (INR)",100],["baseline_manual_review_rate","Baseline Review Rate (0-1)",.01],["baseline_fraud_catch_rate","Baseline Catch Rate (0-1)",.01],["baseline_false_reject_rate","Baseline FRR (0-1)",.005],["baseline_avg_decision_sec","Baseline Decision Sec",10]].map(([Q,z,ce])=>a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:z}),a.jsx("input",{type:"number",step:ce,className:"input mono",value:Number(f[Q]),onChange:ue=>h(B=>B&&{...B,[Q]:Number(ue.target.value)||0})})]},Q))}):a.jsx("div",{className:"empty-state",children:"Loading assumptions..."})})]}),a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsx("h2",{className:"card-title",children:"Baseline vs SentinelKYC Operational Comparison"})}),a.jsx("div",{className:"card-body",children:c?a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"KPI Metric"}),a.jsx("th",{children:"Baseline"}),a.jsx("th",{children:"SentinelKYC"}),a.jsx("th",{children:"Delta"})]})}),a.jsx("tbody",{children:Object.keys(c.baseline).map(Q=>{const z=c.baseline[Q]??0,ce=c.sentinel_system[Q]??0,ue=ce-z;return a.jsxs("tr",{children:[a.jsx("td",{className:"mono",children:Q}),a.jsx("td",{className:"mono",children:z.toLocaleString("en-IN",{maximumFractionDigits:3})}),a.jsx("td",{className:"mono",style:{color:"var(--text-bright)"},children:ce.toLocaleString("en-IN",{maximumFractionDigits:3})}),a.jsxs("td",{className:"mono",style:{color:"#38bdf8"},children:[ue>=0?"+":"",ue.toLocaleString("en-IN",{maximumFractionDigits:3})]})]},Q)})})]}):a.jsx("div",{className:"empty-state",children:"Loading business comparison..."})})]})]})]}),n==="model_card"&&a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(u_,{size:15,color:"#38bdf8"}),(v==null?void 0:v.model_name)??"SentinelKYC Risk Fusion Model Card"]}),a.jsxs("p",{className:"card-subtitle",children:["Version ",(v==null?void 0:v.model_version)??"—"," • Detector Mode: ",(v==null?void 0:v.detector_mode)??"—"]})]})}),a.jsx("div",{className:"card-body",children:v?a.jsxs("div",{className:"split-workspace",children:[a.jsxs("div",{children:[a.jsx("div",{className:"section-heading",style:{marginTop:0},children:"Purpose & Architecture"}),a.jsx("p",{style:{fontSize:12.5,color:"var(--text-primary)"},children:v.purpose}),a.jsxs("p",{style:{fontSize:12,color:"var(--text-secondary)"},children:[a.jsx("strong",{children:"Architecture:"})," ",v.architecture]}),a.jsxs("p",{style:{fontSize:12,color:"var(--text-secondary)"},children:[a.jsx("strong",{children:"Training Data:"})," ",v.training_data_summary]}),a.jsx("div",{className:"banner-alert banner-info",style:{marginTop:12},children:a.jsxs("span",{children:[a.jsx("strong",{children:"Regulatory Context (RBI V-CIP / DPDP):"})," ",v.regulatory_context_note]})})]}),a.jsxs("div",{children:[a.jsx("div",{className:"section-heading",style:{marginTop:0},children:"Known Limits"}),a.jsx("ul",{style:{paddingLeft:18,fontSize:12,color:"var(--text-secondary)"},children:v.known_limits.map((Q,z)=>a.jsx("li",{children:Q},z))}),a.jsx("div",{className:"section-heading",children:"Documented Failure Modes"}),a.jsx("ul",{style:{paddingLeft:18,fontSize:12,color:"#fca5a5"},children:v.failure_modes.map((Q,z)=>a.jsx("li",{children:Q},z))}),a.jsx("div",{className:"section-heading",children:"Ethical & Privacy Controls"}),a.jsx("ul",{style:{paddingLeft:18,fontSize:12,color:"#6ee7b7"},children:v.ethical_and_privacy_notes.map((Q,z)=>a.jsx("li",{children:Q},z))})]})]}):a.jsx("div",{className:"empty-state",children:"Loading model card..."})})]}),n==="audit"&&a.jsxs("section",{className:"card",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(lf,{size:15,color:"#38bdf8"}),"Immutable Hash-Chained Audit Trail"]}),a.jsx("p",{className:"card-subtitle",children:"Cryptographic payload hashes for every screening, feedback, maker-checker, policy, and retrain event"})]}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("input",{className:"input mono",style:{width:200},placeholder:"Filter by entity_id...",value:g,onChange:Q=>_(Q.target.value)}),a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:H,children:"Filter"})]})]}),a.jsx("div",{className:"table-scroll",style:{maxHeight:540},children:a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Timestamp"}),a.jsx("th",{children:"Event"}),a.jsx("th",{children:"Actor / Role"}),a.jsx("th",{children:"Entity"}),a.jsx("th",{children:"Payload Hash"}),a.jsx("th",{children:"Summary"})]})}),a.jsx("tbody",{children:x.map(Q=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",style:{fontSize:11},children:new Date(Q.timestamp).toLocaleString()}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-cyan",children:Q.event_type})}),a.jsxs("td",{className:"mono",style:{fontSize:11},children:[Q.actor_id," (",Q.actor_role,")"]}),a.jsxs("td",{className:"mono",style:{fontSize:11},children:[Q.entity_type,":",Q.entity_id]}),a.jsxs("td",{className:"mono",style:{fontSize:10.5,color:"var(--text-muted)"},children:[Q.payload_hash.slice(0,14),"..."]}),a.jsx("td",{style:{fontSize:12},children:Q.summary})]},Q.log_id))})]})})]}),n==="webhooks_privacy"&&a.jsxs("div",{className:"split-workspace",children:[a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(ub,{size:15,color:"#38bdf8"}),"Outbound Risk Event Webhooks"]}),a.jsx("p",{className:"card-subtitle",children:"Dispatch signed alerts on rejection, cluster detection & drift alerts"})]})}),a.jsxs("div",{className:"card-body",children:[a.jsxs("div",{className:"form-grid",style:{marginBottom:10},children:[a.jsxs("div",{className:"form-field full-span",children:[a.jsx("label",{className:"field-label",children:"Endpoint URL"}),a.jsx("input",{className:"input mono",value:w,onChange:Q=>y(Q.target.value)})]}),a.jsxs("div",{className:"form-field full-span",children:[a.jsx("label",{className:"field-label",children:"Subscribed Events (comma-separated)"}),a.jsx("input",{className:"input mono",value:b,onChange:Q=>P(Q.target.value)})]})]}),a.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",style:{marginBottom:12},onClick:U,children:[a.jsx(JE,{size:12}),"Register Webhook"]}),a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"ID"}),a.jsx("th",{children:"URL"}),a.jsx("th",{children:"Events"}),a.jsx("th",{children:"Action"})]})}),a.jsxs("tbody",{children:[S.map(Q=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",children:Q.webhook_id}),a.jsx("td",{className:"mono",style:{fontSize:11},children:Q.url}),a.jsx("td",{className:"mono",style:{fontSize:11},children:Q.events.join(", ")}),a.jsx("td",{children:a.jsx("button",{type:"button",className:"btn btn-reject btn-sm",onClick:()=>X(Q.webhook_id),children:a.jsx(sb,{size:11})})})]},Q.webhook_id)),S.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:4,style:{textAlign:"center",color:"var(--text-muted)"},children:"No webhooks configured."})})]})]})]})]}),a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(cf,{size:15,color:"#10b981"}),"Privacy & Data Retention Policy (DPDP Aligned)"]}),a.jsx("p",{className:"card-subtitle",children:"Controls raw PII TTL, audit log retention & default masking"})]})}),a.jsx("div",{className:"card-body",children:C?a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"form-grid",style:{marginBottom:12},children:[a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Raw PII Retention (Days)"}),a.jsx("input",{type:"number",min:1,className:"input mono",value:C.raw_pii_retention_days,onChange:Q=>N(z=>z&&{...z,raw_pii_retention_days:Math.max(1,Number(Q.target.value)||1)})})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Audit Log Retention (Days)"}),a.jsx("input",{type:"number",min:1,className:"input mono",value:C.audit_log_retention_days,onChange:Q=>N(z=>z&&{...z,audit_log_retention_days:Math.max(1,Number(Q.target.value)||1)})})]})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8,marginBottom:14},children:[a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:C.mask_pii_in_ui,onChange:Q=>N(z=>z&&{...z,mask_pii_in_ui:Q.target.checked})}),"Mask PII in UI responses by default"]}),a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:C.mask_pii_in_logs,onChange:Q=>N(z=>z&&{...z,mask_pii_in_logs:Q.target.checked})}),"Redact PII in server logs & audit exports"]})]}),a.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:J,disabled:O,children:[O?a.jsx(On,{size:12,className:"spinner"}):a.jsx(pg,{size:12}),"Save Retention Config"]})]}):a.jsx("div",{className:"empty-state",children:"Loading retention settings..."})})]})]})]})}const ff={case:"#38bdf8",device:"#f59e0b",ip:"#06b6d4",phone:"#10b981",face_cluster:"#f43f5e",doc_template:"#eab308"},Xo={case:"Case",device:"Device",ip:"IP Address",phone:"Phone",face_cluster:"Face Cluster",doc_template:"Doc Template"};function Zb(t,e,n=860,i=560){if(t.length===0)return[];const r=n/2,s=i/2,o=Array.from(new Set(t.map(m=>m.cluster_id??"__solo__"))).sort(),l=new Map,c=o.filter(m=>m!=="__solo__");c.forEach((m,v)=>{const M=v/Math.max(1,c.length)*Math.PI*2-Math.PI/2,x=c.length===1?0:Math.min(n,i)*.36;l.set(m,{x:r+Math.cos(M)*x,y:s+Math.sin(M)*x})}),l.set("__solo__",{x:r,y:s});const u=new Map,f=new Map;t.forEach((m,v)=>{const M=m.cluster_id??"__solo__",x=f.get(M)??0;f.set(M,x+1);const d=l.get(M)??{x:r,y:s},g=(x*2.39996+v*.37)%(Math.PI*2),_=M==="__solo__"?Math.min(n,i)*(.34+x%4*.04):36+x%5*22;u.set(m.node_id,{x:Math.max(46,Math.min(n-46,d.x+Math.cos(g)*_)),y:Math.max(46,Math.min(i-46,d.y+Math.sin(g)*_))})});const h=t.slice(0,140),p=h.length>80?22:40;for(let m=0;m<p;m+=1){const v=new Map;h.forEach(M=>v.set(M.node_id,{dx:0,dy:0}));for(let M=0;M<h.length;M+=1){const x=h[M],d=u.get(x.node_id);for(let g=M+1;g<h.length;g+=1){const _=h[g],S=u.get(_.node_id),E=d.x-S.x,w=d.y-S.y,y=Math.max(25,E*E+w*w),b=Math.sqrt(y),P=620/y,C=E/b*P,N=w/b*P;v.get(x.node_id).dx+=C,v.get(x.node_id).dy+=N,v.get(_.node_id).dx-=C,v.get(_.node_id).dy-=N}}for(const M of e){const x=u.get(M.source),d=u.get(M.target),g=v.get(M.source),_=v.get(M.target);if(!x||!d||!g||!_)continue;const S=d.x-x.x,E=d.y-x.y,w=Math.max(1,Math.sqrt(S*S+E*E)),b=(w-78)*.045,P=S/w*b,C=E/w*b;g.dx+=P,g.dy+=C,_.dx-=P,_.dy-=C}for(const M of h){const x=u.get(M.node_id),d=v.get(M.node_id),g=l.get(M.cluster_id??"__solo__")??{x:r,y:s},_=.03,S=x.x+Math.max(-14,Math.min(14,d.dx))+(g.x-x.x)*_,E=x.y+Math.max(-14,Math.min(14,d.dy))+(g.y-x.y)*_;x.x=Math.max(38,Math.min(n-38,S)),x.y=Math.max(38,Math.min(i-38,E))}}return t.map(m=>{const v=u.get(m.node_id)??{x:r,y:s};return{...m,x:v.x,y:v.y}})}function Jb(t,e){const n=ff[t.node_type]??"#38bdf8",i=t.suspicious?"#ef4444":n,r=e?"#f8fafc":t.suspicious?"#fca5a5":"#0b111b",s=e?2.4:1.4;switch(t.node_type){case"case":{const o=t.suspicious?11:9.5,l=Array.from({length:6},(c,u)=>{const f=Math.PI/3*u-Math.PI/6;return`${(t.x+o*Math.cos(f)).toFixed(1)},${(t.y+o*Math.sin(f)).toFixed(1)}`}).join(" ");return a.jsx("polygon",{points:l,fill:i,stroke:r,strokeWidth:s})}case"device":return a.jsx("rect",{x:t.x-8,y:t.y-8,width:16,height:16,rx:2,fill:i,stroke:r,strokeWidth:s});case"ip":{const l=`${t.x},${t.y-9.5} ${t.x+9.5},${t.y} ${t.x},${t.y+9.5} ${t.x-9.5},${t.y}`;return a.jsx("polygon",{points:l,fill:i,stroke:r,strokeWidth:s})}case"doc_template":{const l=`${t.x},${t.y-9.5} ${t.x+8.55},${t.y+7.125} ${t.x-8.55},${t.y+7.125}`;return a.jsx("polygon",{points:l,fill:i,stroke:r,strokeWidth:s})}case"face_cluster":return a.jsxs("g",{children:[a.jsx("circle",{cx:t.x,cy:t.y,r:11,fill:"none",stroke:i,strokeWidth:1.6}),a.jsx("circle",{cx:t.x,cy:t.y,r:6.5,fill:i,stroke:r,strokeWidth:s})]});case"phone":default:return a.jsx("circle",{cx:t.x,cy:t.y,r:8,fill:i,stroke:r,strokeWidth:s})}}function Qb({initialClusterId:t,onOpenCaseInQueue:e}){var z,ce,ue;const[n,i]=I.useState(t??"all"),[r,s]=I.useState(!0),[o,l]=I.useState({case:!0,device:!0,ip:!0,phone:!0,face_cluster:!0,doc_template:!0}),[c,u]=I.useState(null),[f,h]=I.useState(!0),[p,m]=I.useState(null),[v,M]=I.useState(null),[x,d]=I.useState(null),[g,_]=I.useState(!1),[S,E]=I.useState(null),[w,y]=I.useState(1),[b,P]=I.useState({x:0,y:0}),[C,N]=I.useState(null);I.useEffect(()=>{t&&i(t)},[t]);const O=I.useCallback(async()=>{h(!0),m(null);try{const B=await Tb({cluster_id:n,suspicious_only:r,limit_cases:120});u(B)}catch(B){m(B instanceof Error?B.message:"Unable to load Entity Link Graph")}finally{h(!1)}},[n,r]);I.useEffect(()=>{O()},[O]);const Z=I.useCallback(async B=>{M(B),_(!0),E(null);try{const ae=await Ab(B);d(ae)}catch(ae){E(ae instanceof Error?ae.message:"Unable to inspect node"),d(null)}finally{_(!1)}},[]),D=I.useMemo(()=>c?c.nodes.filter(B=>o[B.node_type]!==!1):[],[c,o]),$=I.useMemo(()=>new Set(D.map(B=>B.node_id)),[D]),G=I.useMemo(()=>c?c.edges.filter(B=>$.has(B.source)&&$.has(B.target)):[],[c,$]),j=I.useMemo(()=>Zb(D,G,860,560),[D,G]),H=I.useMemo(()=>{const B=new Map;return j.forEach(ae=>B.set(ae.node_id,ae)),B},[j]),U=I.useMemo(()=>{const B=new Set;return v&&(B.add(v),G.forEach(ae=>{ae.source===v&&B.add(ae.target),ae.target===v&&B.add(ae.source)})),B},[v,G]),X=B=>{B.target.tagName.toLowerCase()==="svg"&&N({x:B.clientX-b.x,y:B.clientY-b.y})},J=B=>{C&&P({x:B.clientX-C.x,y:B.clientY-C.y})},de=()=>{N(null)},Q=B=>{l(ae=>({...ae,[B]:!ae[B]}))};return a.jsxs("div",{"data-testid":"graph-workspace-root",children:[a.jsxs("div",{className:"kpi-grid",children:[a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Graph Cases"}),a.jsx("span",{className:"kpi-value",children:(c==null?void 0:c.total_cases)??0}),a.jsx("span",{className:"kpi-delta",children:"Active onboarding entities"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Link Clusters"}),a.jsx("span",{className:"kpi-value",children:(c==null?void 0:c.total_clusters)??0}),a.jsx("span",{className:"kpi-delta",children:"Connected identity rings"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Suspicious Rings"}),a.jsx("span",{className:"kpi-value",style:{color:"#f87171"},children:(c==null?void 0:c.suspicious_clusters.length)??0}),a.jsx("span",{className:"kpi-delta",children:"Mule / shared-device rings"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Visible Topology"}),a.jsxs("span",{className:"kpi-value",style:{color:"#38bdf8"},children:[D.length," / ",G.length]}),a.jsx("span",{className:"kpi-delta",children:"Nodes / Entity edges"})]})]}),p&&a.jsx("div",{className:"banner-alert banner-error",role:"alert",children:a.jsx("span",{children:p})}),a.jsxs("div",{className:"graph-workspace",children:[a.jsxs("section",{className:"card",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(Wr,{size:15,color:"#38bdf8"}),"Entity-Link Mule-Ring Intelligence Graph"]}),a.jsx("p",{className:"card-subtitle",children:"Click any node to inspect neighbor risk propagation via GET /api/graph/node/{node_id}. Drag background to pan."})]}),a.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>y(B=>Math.min(2.4,+(B+.2).toFixed(2))),title:"Zoom In",children:a.jsx(hb,{size:13})}),a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>y(B=>Math.max(.5,+(B-.2).toFixed(2))),title:"Zoom Out",children:a.jsx(pb,{size:13})}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{y(1),P({x:0,y:0})},title:"Reset View",children:[a.jsx(ZE,{size:13}),"Reset"]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:O,disabled:f,children:[a.jsx(Ei,{size:12,className:f?"spinner":""}),"Refresh"]})]})]}),a.jsxs("div",{className:"card-body",children:[a.jsxs("div",{className:"graph-toolbar",children:[a.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"},children:[a.jsxs("label",{htmlFor:"graph-cluster-select",className:"field-label",children:[a.jsx($E,{size:11})," CLUSTER"]}),a.jsxs("select",{id:"graph-cluster-select","data-testid":"graph-cluster-select",className:"select",style:{width:200},value:n,onChange:B=>i(B.target.value),children:[a.jsx("option",{value:"all",children:"All Clusters"}),((c==null?void 0:c.suspicious_clusters)??[]).map(B=>a.jsxs("option",{value:B.cluster_id,children:[B.cluster_id," (",B.case_count??B.size??"?"," cases)"]},B.cluster_id))]}),a.jsxs("button",{type:"button","data-testid":"graph-suspicious-toggle",className:`toggle-pill ${r?"active-pii":""}`,onClick:()=>s(B=>!B),children:[a.jsx(Zr,{size:12}),"Suspicious Only: ",r?"ON":"OFF"]}),a.jsxs("button",{type:"button","data-testid":"focus-top-mule-ring-btn",className:`btn btn-sm ${(z=c==null?void 0:c.suspicious_clusters)!=null&&z[0]&&n===c.suspicious_clusters[0].cluster_id?"btn-primary":"btn-secondary"}`,disabled:!((ce=c==null?void 0:c.suspicious_clusters)!=null&&ce.length),onClick:()=>{var ae;const B=(ae=c==null?void 0:c.suspicious_clusters)==null?void 0:ae[0];B&&(i(B.cluster_id),y(1),P({x:0,y:0}))},title:(ue=c==null?void 0:c.suspicious_clusters)!=null&&ue[0]?`Isolate ${c.suspicious_clusters[0].cluster_id}`:"No suspicious clusters available",children:[a.jsx(ip,{size:12}),"Focus Top Mule Ring"]})]}),a.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:Object.keys(Xo).map(B=>a.jsxs("button",{type:"button",className:`toggle-pill ${o[B]?"active-cyan":""}`,style:{padding:"3px 7px",fontSize:10.5},onClick:()=>Q(B),children:[a.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:ff[B],display:"inline-block"}}),Xo[B]]},B))})]}),f&&!c?a.jsxs("div",{className:"graph-svg-container empty-state",style:{justifyContent:"center"},children:[a.jsx(On,{size:24,className:"spinner",color:"#38bdf8"}),a.jsx("span",{children:"Building entity-link topology..."})]}):j.length===0?a.jsxs("div",{className:"graph-svg-container empty-state",style:{justifyContent:"center"},children:[a.jsx(Wr,{size:26}),a.jsx("strong",{children:"No graph nodes match current filters"}),a.jsx("span",{children:"Disable Suspicious Only or select All Clusters to view full graph."})]}):a.jsx("div",{className:"graph-svg-container",children:a.jsx("svg",{width:"100%",height:"100%",viewBox:"0 0 860 560",onMouseDown:X,onMouseMove:J,onMouseUp:de,onMouseLeave:de,style:{cursor:C?"grabbing":"grab"},children:a.jsxs("g",{transform:`translate(${430+b.x}, ${280+b.y}) scale(${w}) translate(-430, -280)`,children:[G.map((B,ae)=>{const Ne=H.get(B.source),W=H.get(B.target);if(!Ne||!W)return null;const fe=Ne.suspicious||W.suspicious,Te=v!==null&&(B.source===v||B.target===v),ie=v!==null&&!Te;return a.jsx("line",{x1:Ne.x,y1:Ne.y,x2:W.x,y2:W.y,stroke:Te?"#38bdf8":fe?"rgba(239, 68, 68, 0.55)":"rgba(100, 116, 139, 0.35)",strokeWidth:Te?2.2:fe?1.5:1,strokeDasharray:fe&&!Te?"4 2":void 0,opacity:ie?.16:1},`${B.source}-${B.target}-${ae}`)}),j.map(B=>{const ae=B.node_id===v,Ne=U.has(B.node_id),W=v!==null&&!Ne,fe=B.suspicious&&(B.node_type!=="case"||B.risk_score>=.7);return a.jsxs("g",{style:{cursor:"pointer"},opacity:W?.25:1,onClick:Te=>{Te.stopPropagation(),Z(B.node_id)},children:[fe&&a.jsx("circle",{cx:B.x,cy:B.y,r:17,fill:"none",stroke:"rgba(239, 68, 68, 0.7)",strokeWidth:1.3,className:"graph-pulse-ring graph-pulse-threat"}),ae&&a.jsx("circle",{cx:B.x,cy:B.y,r:18,fill:"rgba(56, 189, 248, 0.1)",stroke:"#38bdf8",strokeWidth:1.6,className:"graph-pulse-ring graph-pulse-selected"}),B.suspicious&&a.jsx("circle",{cx:B.x,cy:B.y,r:16,fill:"rgba(239, 68, 68, 0.14)",stroke:"rgba(239, 68, 68, 0.55)",strokeWidth:1,strokeDasharray:"3 2"}),Jb(B,ae),(j.length<=48||ae||Ne||B.node_type==="case")&&a.jsx("text",{x:B.x,y:B.y+20,textAnchor:"middle",fill:ae?"#f8fafc":"#cbd5e1",fontSize:"8.5",fontFamily:"JetBrains Mono, monospace",children:B.node_type==="case"?B.node_id:B.label.length>16?`${B.label.slice(0,14)}..`:B.label})]},B.node_id)})]})})}),a.jsxs("div",{className:"graph-legend",children:[Object.keys(Xo).map(B=>a.jsxs("span",{className:"legend-item",children:[a.jsx("span",{style:{width:9,height:9,borderRadius:B==="phone"||B==="face_cluster"?"50%":2,background:ff[B]}}),Xo[B]]},B)),a.jsxs("span",{className:"legend-item",children:[a.jsx("span",{style:{width:10,height:10,borderRadius:"50%",border:"1px dashed #ef4444",background:"rgba(239, 68, 68, 0.2)"}}),"Suspicious / Ring Halo"]})]})]})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("section",{className:"card","data-testid":"graph-node-inspector",children:[a.jsx("div",{className:"card-header",children:a.jsxs("div",{children:[a.jsx("h2",{className:"card-title",children:"Node Intelligence Inspector"}),a.jsx("p",{className:"card-subtitle",children:"Neighbor risk propagation & linked entity drilldown"})]})}),a.jsx("div",{className:"card-body",children:g?a.jsxs("div",{className:"empty-state",style:{padding:20},children:[a.jsx(On,{size:20,className:"spinner",color:"#38bdf8"}),a.jsx("span",{children:"Querying node neighbors..."})]}):S?a.jsx("div",{className:"banner-alert banner-error",style:{marginBottom:0},children:a.jsx("span",{children:S})}):x?a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,paddingBottom:10,borderBottom:"1px solid var(--border-hairline)",marginBottom:10},children:[a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",children:x.node.node_type}),a.jsx("div",{className:"mono",style:{fontSize:13.5,fontWeight:700,color:"var(--text-bright)"},children:x.node.label}),a.jsx("div",{className:"mono",style:{fontSize:10.5,color:"var(--text-muted)"},children:x.node.node_id})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsxs("span",{className:`badge badge-${Ys(x.node.risk_score)}`,children:["RISK ",(x.node.risk_score*100).toFixed(0),"%"]}),x.node.cluster_id&&a.jsx("div",{style:{marginTop:4},children:a.jsx("span",{className:"badge badge-high",children:x.node.cluster_id})})]})]}),x.cluster_summary&&a.jsxs("div",{style:{padding:9,background:"var(--bg-elevated)",border:"1px solid var(--border-hairline)",borderRadius:4,marginBottom:10,fontSize:11.5},children:[a.jsx("div",{className:"micro-label",style:{marginBottom:4},children:"Cluster Summary"}),a.jsx("div",{className:"mono",style:{color:"var(--text-secondary)"},children:Object.entries(x.cluster_summary).slice(0,5).map(([B,ae])=>`${B}: ${String(ae)}`).join(" • ")})]}),a.jsxs("div",{className:"section-heading",style:{marginTop:4},children:["Connected Neighbors (",x.neighbors.length,")"]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:5,maxHeight:180,overflowY:"auto"},children:[x.neighbors.map(B=>a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",style:{justifyContent:"space-between",width:"100%"},onClick:()=>Z(B.node_id),children:[a.jsxs("span",{className:"mono",children:["[",B.node_type,"] ",B.label]}),a.jsxs("span",{className:`badge badge-${Ys(B.risk_score)}`,children:[(B.risk_score*100).toFixed(0),"%"]})]},B.node_id)),x.neighbors.length===0&&a.jsx("span",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"No adjacent entities recorded."})]}),a.jsxs("div",{className:"section-heading",children:["Linked Cases (",x.linked_cases.length,")"]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:5},children:[x.linked_cases.map((B,ae)=>{const Ne=String(B.case_id??B.id??`case_${ae}`);return a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 8px",background:"var(--bg-elevated)",border:"1px solid var(--border-hairline)",borderRadius:4,fontSize:11.5},children:[a.jsxs("div",{children:[a.jsx("span",{className:"mono",style:{fontWeight:600},children:Ne}),typeof B.status=="string"&&a.jsx("span",{className:"tag-chip",style:{marginLeft:6},children:B.status})]}),e&&a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>e(Ne),children:[a.jsx(VE,{size:11}),"Triage"]})]},Ne)}),x.linked_cases.length===0&&a.jsx("span",{style:{fontSize:11.5,color:"var(--text-muted)"},children:"No linked case records on this node."})]})]}):a.jsxs("div",{className:"empty-state",style:{padding:20},children:[a.jsx(Wr,{size:24,color:"#38bdf8"}),a.jsx("strong",{children:"Select a graph node"}),a.jsx("span",{children:"Click any Case, Device, IP, Phone, or Face Cluster node on the canvas to inspect its ring topology."})]})})]}),a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsx("h2",{className:"card-title",children:"Detected Mule-Ring Clusters"})}),a.jsx("div",{className:"table-scroll",style:{maxHeight:220},children:c&&c.suspicious_clusters.length>0?a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Cluster ID"}),a.jsx("th",{children:"Cases"}),a.jsx("th",{children:"Max Risk"}),a.jsx("th",{children:"Action"})]})}),a.jsx("tbody",{children:c.suspicious_clusters.map(B=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",children:B.cluster_id}),a.jsx("td",{className:"mono",children:B.case_count??B.size??"—"}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-high",children:typeof B.max_risk=="number"?`${(B.max_risk*100).toFixed(0)}%`:typeof B.avg_risk=="number"?`${(B.avg_risk*100).toFixed(0)}%`:"HIGH"})}),a.jsx("td",{children:a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>i(B.cluster_id),children:"Isolate"})})]},B.cluster_id))})]}):a.jsx("div",{className:"empty-state",style:{padding:14},children:a.jsx("span",{children:"No suspicious clusters detected yet."})})})]})]})]})]})}function mc({size:t=34,variant:e="header",className:n=""}){const r=I.useId().replace(/[^a-zA-Z0-9_-]/g,""),s=`shield-stroke-${r}`,o=`shield-fill-${r}`,l=`shield-scan-${r}`,c=`shield-core-${r}`,u=`shield-clip-${r}`,f=e==="hero";return a.jsx("span",{className:`sentinel-shield sentinel-shield-${e} ${n}`.trim(),style:{width:t,height:t},"aria-hidden":"true",children:a.jsxs("svg",{width:t,height:t,viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"sentinel-shield-svg",children:[a.jsxs("defs",{children:[a.jsxs("linearGradient",{id:s,x1:"10",y1:"6",x2:"54",y2:"58",gradientUnits:"userSpaceOnUse",children:[a.jsx("stop",{offset:"0%",stopColor:"#38BDF8"}),a.jsx("stop",{offset:"52%",stopColor:"#0EA5E9"}),a.jsx("stop",{offset:"100%",stopColor:"#06B6D4"})]}),a.jsxs("linearGradient",{id:o,x1:"32",y1:"8",x2:"32",y2:"57",gradientUnits:"userSpaceOnUse",children:[a.jsx("stop",{offset:"0%",stopColor:"#111D30"}),a.jsx("stop",{offset:"55%",stopColor:"#09101D"}),a.jsx("stop",{offset:"100%",stopColor:"#04070E"})]}),a.jsxs("linearGradient",{id:l,x1:"0",y1:"0",x2:"0",y2:"1",children:[a.jsx("stop",{offset:"0%",stopColor:"#38BDF8",stopOpacity:"0"}),a.jsx("stop",{offset:"50%",stopColor:"#38BDF8",stopOpacity:f?"0.45":"0.36"}),a.jsx("stop",{offset:"85%",stopColor:"#06B6D4",stopOpacity:"0.65"}),a.jsx("stop",{offset:"100%",stopColor:"#38BDF8",stopOpacity:"0"})]}),a.jsxs("radialGradient",{id:c,cx:"50%",cy:"50%",r:"50%",children:[a.jsx("stop",{offset:"0%",stopColor:"#38BDF8",stopOpacity:f?"0.42":"0.32"}),a.jsx("stop",{offset:"65%",stopColor:"#0EA5E9",stopOpacity:"0.1"}),a.jsx("stop",{offset:"100%",stopColor:"#06B6D4",stopOpacity:"0"})]}),a.jsx("clipPath",{id:u,children:a.jsx("path",{d:"M32 9.5L50.5 16.5V30.8C50.5 42.1 42.5 51.2 32 55.2C21.5 51.2 13.5 42.1 13.5 30.8V16.5L32 9.5Z"})})]}),a.jsx("circle",{cx:"32",cy:"32",r:f?26:23,fill:`url(#${c})`}),a.jsxs("g",{className:"sentinel-shield-orbit",children:[a.jsx("circle",{cx:"32",cy:"32",r:"28.5",stroke:"#38BDF8",strokeOpacity:f?"0.38":"0.28",strokeWidth:"1",strokeDasharray:"16 8 4 8",strokeLinecap:"round"}),a.jsx("circle",{cx:"32",cy:"3.5",r:"1.4",fill:"#38BDF8",fillOpacity:f?"0.95":"0.75"}),a.jsx("circle",{cx:"32",cy:"60.5",r:"1.1",fill:"#06B6D4",fillOpacity:"0.7"})]}),a.jsx("path",{d:"M32 7.5L52.5 15.2V30.8C52.5 43.2 43.7 53.2 32 57.5C20.3 53.2 11.5 43.2 11.5 30.8V15.2L32 7.5Z",fill:`url(#${o})`,stroke:`url(#${s})`,strokeWidth:f?"1.85":"1.7",strokeLinejoin:"round"}),a.jsx("path",{d:"M32 10.6L49.4 17.1V30.6C49.4 41.2 41.9 49.7 32 53.6C22.1 49.7 14.6 41.2 14.6 30.6V17.1L32 10.6Z",stroke:"#38BDF8",strokeOpacity:"0.24",strokeWidth:"0.9",strokeLinejoin:"round"}),a.jsxs("g",{clipPath:`url(#${u})`,children:[a.jsx("path",{d:"M15.5 23.5H21.5L24.5 26.5M48.5 23.5H42.5L39.5 26.5M17 37.5H22.5L25.5 34.5M47 37.5H41.5L38.5 34.5M32 12V20.5M32 41.5V52.5",stroke:"#0EA5E9",strokeOpacity:"0.45",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round"}),a.jsx("circle",{cx:"15.5",cy:"23.5",r:"1.1",fill:"#38BDF8",fillOpacity:"0.7"}),a.jsx("circle",{cx:"48.5",cy:"23.5",r:"1.1",fill:"#38BDF8",fillOpacity:"0.7"}),a.jsx("circle",{cx:"17",cy:"37.5",r:"1.1",fill:"#06B6D4",fillOpacity:"0.7"}),a.jsx("circle",{cx:"47",cy:"37.5",r:"1.1",fill:"#06B6D4",fillOpacity:"0.7"}),a.jsxs("g",{className:"sentinel-shield-scan",children:[a.jsx("rect",{x:"12",y:"10",width:"40",height:"10",fill:`url(#${l})`}),a.jsx("line",{x1:"13",y1:"17",x2:"51",y2:"17",stroke:"#7DD3FC",strokeOpacity:"0.85",strokeWidth:"1.1"})]})]}),a.jsx("polygon",{points:"32,21.5 40,26.1 40,35.4 32,40 24,35.4 24,26.1",fill:"#071120",stroke:`url(#${s})`,strokeWidth:"1.45",strokeLinejoin:"round"}),a.jsx("polygon",{points:"32,24.8 37.2,27.8 37.2,33.7 32,36.7 26.8,33.7 26.8,27.8",stroke:"#38BDF8",strokeOpacity:"0.35",strokeWidth:"0.85",strokeLinejoin:"round"}),a.jsx("circle",{cx:"32",cy:"30.8",r:"2.6",fill:"#38BDF8",className:"sentinel-shield-core-dot"}),a.jsx("circle",{cx:"32",cy:"30.8",r:"1.1",fill:"#F8FAFC"})]})})}const ew=[{id:"applicant",label:"Applicant"},{id:"kyc_analyst",label:"KYC Analyst"},{id:"fraud_risk_manager",label:"Fraud Risk Manager"},{id:"compliance_auditor",label:"Compliance Auditor"},{id:"model_risk",label:"Model Risk"}];function tw({systemStatus:t,statusError:e,activeRole:n,onRoleChange:i,activeTab:r,onTabChange:s,onBackToLanding:o,clerkEnabled:l}){const c=(t==null?void 0:t.heuristic_mode)===!0||(t==null?void 0:t.detector_mode)==="heuristic_only",u=t!=null&&t.active_policies?Object.entries(t.active_policies).map(([f,h])=>`${f.replace("_account","")}:${h}`).join(" | "):"policy:sync";return a.jsxs("header",{className:"top-header",children:[a.jsxs("div",{className:"header-inner",children:[a.jsxs("div",{className:"brand-group",children:[a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"back-to-landing-btn",onClick:o,title:"Return to 3D Telemetry Overview",children:[a.jsx(FE,{size:12}),"3D Overview"]}),a.jsx(mc,{size:34,variant:"header"}),a.jsxs("div",{children:[a.jsxs("h1",{className:"brand-title",children:["SentinelKYC",a.jsx("span",{className:"pill pill-synthetic","data-testid":"synthetic-badge",children:"ENTERPRISE IDENTITY DEFENSE"})]}),a.jsx("div",{className:"brand-subtitle",children:"Real-Time Deepfake, Synthetic Identity & Mule-Ring Telemetry Command"})]})]}),a.jsxs("div",{className:"header-badges",children:[t?a.jsxs(a.Fragment,{children:[c?a.jsxs("span",{className:"pill pill-heuristic-warn","data-testid":"heuristic-mode-badge",title:"Pretrained ONNX models unavailable; local heuristic fallback active",children:[a.jsx(Zr,{size:12}),"Heuristic Mode"]}):a.jsxs("span",{className:"pill pill-pretrained-ok","data-testid":"detector-mode-badge",title:"Pretrained ONNX models + local heuristic fusion active",children:[a.jsx(np,{size:12}),t.detector_mode]}),a.jsxs("span",{className:"pill pill-version",title:"Active Fusion Model Version",children:["MODEL ",t.active_model_version]}),a.jsx("span",{className:"pill pill-version",title:"Active Product Policies",children:u}),t.shadow_mode_enabled&&a.jsx("span",{className:"pill pill-heuristic-warn",title:"Policy Shadow Mode Enabled",children:"SHADOW"})]}):a.jsx("span",{className:"pill pill-version",children:e?"BACKEND OFFLINE":"INITIALIZING..."}),a.jsxs("div",{className:"role-switcher-box",children:[a.jsx("label",{htmlFor:"role-switcher",className:"role-note",children:"ROLE"}),a.jsx("select",{id:"role-switcher","data-testid":"role-switcher",className:"role-select",value:n,onChange:f=>i(f.target.value),children:ew.map(f=>a.jsx("option",{value:f.id,children:f.label},f.id))}),a.jsx("span",{className:"role-note",title:"Active RBAC workspace persona",children:"Workspace Role"})]}),l?a.jsx(SE,{when:"signed-in",children:a.jsx("div",{className:"header-user-btn","data-testid":"clerk-user-button",children:a.jsx(Qv,{})})}):a.jsxs("span",{className:"pill pill-sso-ready","data-testid":"clerk-sso-ready-pill",title:"Configure VITE_CLERK_PUBLISHABLE_KEY to enforce Clerk SSO sign-in",children:[a.jsx(lf,{size:11}),"Clerk SSO Ready"]})]})]}),a.jsx("nav",{className:"nav-bar","aria-label":"Primary Workspace Navigation",children:a.jsxs("div",{className:"nav-inner",children:[a.jsxs("div",{className:"nav-tabs",role:"tablist",children:[a.jsxs("button",{type:"button",role:"tab","aria-selected":r==="onboarding","data-testid":"tab-onboarding",className:`nav-tab ${r==="onboarding"?"active":""}`,onClick:()=>s("onboarding"),children:[a.jsx(ob,{size:14}),"Onboarding & Live Screening"]}),a.jsxs("button",{type:"button",role:"tab","aria-selected":r==="analyst_queue","data-testid":"tab-analyst-queue",className:`nav-tab ${r==="analyst_queue"?"active":""}`,onClick:()=>s("analyst_queue"),children:[a.jsx(HE,{size:14}),"Analyst Triage",t&&a.jsx("span",{className:"badge badge-cyan",style:{marginLeft:2},children:t.pending_cases})]}),a.jsxs("button",{type:"button",role:"tab","aria-selected":r==="graph","data-testid":"tab-graph",className:`nav-tab ${r==="graph"?"active":""}`,onClick:()=>s("graph"),children:[a.jsx(Wr,{size:14}),"Entity Link Graph"]}),a.jsxs("button",{type:"button",role:"tab","aria-selected":r==="redteam","data-testid":"tab-redteam",className:`nav-tab ${r==="redteam"?"active":""}`,onClick:()=>s("redteam"),children:[a.jsx(ip,{size:14}),"Red-Team Lab"]}),a.jsxs("button",{type:"button",role:"tab","aria-selected":r==="policy","data-testid":"tab-policy",className:`nav-tab ${r==="policy"?"active":""}`,onClick:()=>s("policy"),children:[a.jsx(ap,{size:14}),"Policy Simulator"]}),a.jsxs("button",{type:"button",role:"tab","aria-selected":r==="learning","data-testid":"tab-learning",className:`nav-tab ${r==="learning"?"active":""}`,onClick:()=>s("learning"),children:[a.jsx(tp,{size:14}),"Learning & Drift"]}),a.jsxs("button",{type:"button",role:"tab","aria-selected":r==="governance","data-testid":"tab-governance",className:`nav-tab ${r==="governance"?"active":""}`,onClick:()=>s("governance"),children:[a.jsx(u_,{size:14}),"Governance & ROI"]})]}),a.jsx("div",{className:"telemetry-mini",children:t&&a.jsxs(a.Fragment,{children:[a.jsxs("span",{children:[a.jsx(yo,{size:12,style:{verticalAlign:"text-bottom",marginRight:4}}),"CASES ",a.jsx("strong",{children:t.total_cases})]}),a.jsxs("span",{children:["AVG LATENCY ",a.jsxs("strong",{children:[t.avg_latency_ms.toFixed(0),"ms"]})]}),a.jsxs("span",{children:["PII"," ",a.jsx("strong",{children:t.pii_masking_enabled?"MASKED":"OPEN"})]})]})})]})})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lp="187",nw=0,_g=1,iw=2,Ul=1,rw=2,Aa=3,Jr=0,Nn=1,vi=2,zs=0,ja=1,yg=2,Sg=3,Mg=4,sw=5,vs=100,aw=101,ow=102,lw=103,cw=104,uw=200,dw=201,fw=202,hw=203,y_=204,S_=205,pw=206,mw=207,gw=208,xw=209,vw=210,_w=211,yw=212,Sw=213,Mw=214,hf=0,pf=1,mf=2,ao=3,gf=4,xf=5,vf=6,_f=7,M_=0,Ew=1,bw=2,Bi=0,E_=1,b_=2,w_=3,T_=4,A_=5,C_=6,R_=7,N_=300,Ks=301,oo=302,Bu=303,zu=304,yf=1e3,Fi=1001,Sf=1002,en=1003,ww=1004,$o=1005,Tn=1006,ju=1007,dr=1008,Wn=1009,P_=1010,L_=1011,lo=1012,cp=1013,wi=1014,_i=1015,Ti=1016,up=1017,dp=1018,Zs=1020,I_=35902,D_=35899,U_=1021,k_=1022,yi=1023,Er=1026,fr=1027,F_=1028,fp=1029,Qr=1030,hp=1031,pp=1033,kl=33776,Fl=33777,Ol=33778,Bl=33779,Mf=35840,Ef=35841,bf=35842,wf=35843,Tf=36196,Af=37492,Cf=37496,Rf=37488,Nf=37489,gc=37490,Pf=37491,Lf=37808,If=37809,Df=37810,Uf=37811,kf=37812,Ff=37813,Of=37814,Bf=37815,zf=37816,jf=37817,Hf=37818,Gf=37819,Vf=37820,Wf=37821,Xf=36492,$f=36494,qf=36495,Yf=36283,Kf=36284,xc=36285,Zf=36286,Tw=3200,Eg=0,Aw=1,lr="",Hn="srgb",vc="srgb-linear",_c="linear",pt="srgb",Hu=7680,Cw=519,Rw=512,Nw=513,Pw=514,O_=515,Lw=516,Iw=517,B_=518,z_=519,Dw=35044,bg="300 es",oi=2e3,yc=2001;function Uw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Sc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function kw(){const t=Sc("canvas");return t.style.display="block",t}const wg={};function Tg(...t){const e="THREE."+t.shift();console.log(e,...t)}function j_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function We(...t){t=j_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function dt(...t){t=j_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function zl(...t){const e=t.join(" ");e in wg||(wg[e]=!0,We(...t))}function Fw(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Ow={[hf]:hf,[mf]:vf,[gf]:gf,[ao]:xf,[pf]:pf,[vf]:mf,[_f]:_f,[xf]:ao};class rs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jl=Math.PI/180,Jf=180/Math.PI;function So(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[t&255]+cn[t>>8&255]+cn[t>>16&255]+cn[t>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function et(t,e,n){return Math.max(e,Math.min(n,t))}function Bw(t,e){return(t%e+e)%e}function Gu(t,e,n){return(1-n)*t+n*e}function zw(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function mp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jw(t,e){if(e.constructor===Float32Array)return t;const n=mp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Hw(t,e){if(e.constructor===Float32Array)return t;const n=mp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const bp=class bp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bp.prototype.isVector2=!0;let st=bp;class sa{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,l){let c=i[r+0],u=i[r+1],f=i[r+2],h=i[r+3],p=s[o+0],m=s[o+1],v=s[o+2],M=s[o+3];if(h!==M||c!==p||u!==m||f!==v){let x=c*p+u*m+f*v+h*M;x<0&&(p=-p,m=-m,v=-v,M=-M,x=-x);let d=1-l;if(x<.9995){const g=Math.acos(x),_=Math.sin(g);d=Math.sin(d*g)/_,l=Math.sin(l*g)/_,c=c*d+p*l,u=u*d+m*l,f=f*d+v*l,h=h*d+M*l}else{c=c*d+p*l,u=u*d+m*l,f=f*d+v*l,h=h*d+M*l;const g=1/Math.sqrt(c*c+u*u+f*f+h*h);c*=g,u*=g,f*=g,h*=g}}e[n]=c,e[n+1]=u,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const l=i[r],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o],p=s[o+1],m=s[o+2],v=s[o+3];return e[n]=l*v+f*h+c*m-u*p,e[n+1]=c*v+f*p+u*h-l*m,e[n+2]=u*v+f*m+l*p-c*h,e[n+3]=f*v-l*h-c*p-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,u=l(i/2),f=l(r/2),h=l(s/2),p=c(i/2),m=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=p*f*h+u*m*v,this._y=u*m*h-p*f*v,this._z=u*f*v+p*m*h,this._w=u*f*h-p*m*v;break;case"YXZ":this._x=p*f*h+u*m*v,this._y=u*m*h-p*f*v,this._z=u*f*v-p*m*h,this._w=u*f*h+p*m*v;break;case"ZXY":this._x=p*f*h-u*m*v,this._y=u*m*h+p*f*v,this._z=u*f*v+p*m*h,this._w=u*f*h-p*m*v;break;case"ZYX":this._x=p*f*h-u*m*v,this._y=u*m*h+p*f*v,this._z=u*f*v-p*m*h,this._w=u*f*h+p*m*v;break;case"YZX":this._x=p*f*h+u*m*v,this._y=u*m*h+p*f*v,this._z=u*f*v-p*m*h,this._w=u*f*h-p*m*v;break;case"XZY":this._x=p*f*h-u*m*v,this._y=u*m*h-p*f*v,this._z=u*f*v+p*m*h,this._w=u*f*h+p*m*v;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],l=n[5],c=n[9],u=n[2],f=n[6],h=n[10],p=i+l+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(f-c)*m,this._y=(s-u)*m,this._z=(o-r)*m}else if(i>l&&i>h){const m=2*Math.sqrt(1+i-l-h);this._w=(f-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+u)/m}else if(l>h){const m=2*Math.sqrt(1+l-i-h);this._w=(s-u)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+f)/m}else{const m=2*Math.sqrt(1+h-i-l);this._w=(o-r)/m,this._x=(s+u)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,l=n._x,c=n._y,u=n._z,f=n._w;return this._x=i*f+o*l+r*u-s*c,this._y=r*f+o*c+s*l-i*u,this._z=s*f+o*u+i*c-r*l,this._w=o*f-i*l-r*c-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,o=-o,l=-l);let c=1-n;if(l<.9995){const u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,n=Math.sin(n*u)/f,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const wp=class wp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Ag.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Ag.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,u=2*(o*r-l*i),f=2*(l*n-s*r),h=2*(s*i-o*n);return this.x=n+c*u+o*h-l*f,this.y=i+c*f+l*u-s*h,this.z=r+c*h+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,l=n.y,c=n.z;return this.x=r*c-s*l,this.y=s*o-i*c,this.z=i*l-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vu.copy(this).projectOnVector(e),this.sub(Vu)}reflect(e){return this.sub(Vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wp.prototype.isVector3=!0;let V=wp;const Vu=new V,Ag=new sa,Tp=class Tp{constructor(e,n,i,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,l,c,u)}set(e,n,i,r,s,o,l,c,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=l,f[3]=n,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],l=i[3],c=i[6],u=i[1],f=i[4],h=i[7],p=i[2],m=i[5],v=i[8],M=r[0],x=r[3],d=r[6],g=r[1],_=r[4],S=r[7],E=r[2],w=r[5],y=r[8];return s[0]=o*M+l*g+c*E,s[3]=o*x+l*_+c*w,s[6]=o*d+l*S+c*y,s[1]=u*M+f*g+h*E,s[4]=u*x+f*_+h*w,s[7]=u*d+f*S+h*y,s[2]=p*M+m*g+v*E,s[5]=p*x+m*_+v*w,s[8]=p*d+m*S+v*y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8];return n*o*f-n*l*u-i*s*f+i*l*c+r*s*u-r*o*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8],h=f*o-l*u,p=l*c-f*s,m=u*s-o*c,v=n*h+i*p+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/v;return e[0]=h*M,e[1]=(r*u-f*i)*M,e[2]=(l*i-r*o)*M,e[3]=p*M,e[4]=(f*n-r*c)*M,e[5]=(r*s-l*n)*M,e[6]=m*M,e[7]=(i*c-u*n)*M,e[8]=(o*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,l){const c=Math.cos(s),u=Math.sin(s);return this.set(i*c,i*u,-i*(c*o+u*l)+o+e,-r*u,r*c,-r*(-u*o+c*l)+l+n,0,0,1),this}scale(e,n){return zl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wu.makeScale(e,n)),this}rotate(e){return zl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wu.makeRotation(-e)),this}translate(e,n){return zl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tp.prototype.isMatrix3=!0;let Xe=Tp;const Wu=new Xe,Cg=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rg=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gw(){const t={enabled:!0,workingColorSpace:vc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=zi(r.r),r.g=zi(r.g),r.b=zi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=js(r.r),r.g=js(r.g),r.b=js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===lr?_c:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[vc]:{primaries:e,whitePoint:i,transfer:_c,toXYZ:Cg,fromXYZ:Rg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Cg,fromXYZ:Rg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),t}const at=Gw();function zi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function js(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let as;class Vw{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{as===void 0&&(as=Sc("canvas")),as.width=e.width,as.height=e.height;const r=as.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=as}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Sc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=zi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(zi(n[i]/255)*255):n[i]=zi(n[i]);return{data:n,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ww=0;class gp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ww++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Xu(r[o].image)):s.push(Xu(r[o]))}else s=Xu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Xu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Vw.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Xw=0;const $u=new V;class yn extends rs{constructor(e=yn.DEFAULT_IMAGE,n=yn.DEFAULT_MAPPING,i=Fi,r=Fi,s=Tn,o=dr,l=yi,c=Wn,u=yn.DEFAULT_ANISOTROPY,f=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xw++}),this.uuid=So(),this.name="",this.source=new gp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){We(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){We(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==N_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yf:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Sf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yf:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Sf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=N_;yn.DEFAULT_ANISOTROPY=1;const Ap=class Ap{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,u=c[0],f=c[4],h=c[8],p=c[1],m=c[5],v=c[9],M=c[2],x=c[6],d=c[10];if(Math.abs(f-p)<.01&&Math.abs(h-M)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+p)<.1&&Math.abs(h+M)<.1&&Math.abs(v+x)<.1&&Math.abs(u+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(u+1)/2,S=(m+1)/2,E=(d+1)/2,w=(f+p)/4,y=(h+M)/4,b=(v+x)/4;return _>S&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=y/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=b/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=y/s,r=b/s),this.set(i,r,s,n),this}let g=Math.sqrt((x-v)*(x-v)+(h-M)*(h-M)+(p-f)*(p-f));return Math.abs(g)<.001&&(g=1),this.x=(x-v)/g,this.y=(h-M)/g,this.z=(p-f)/g,this.w=Math.acos((u+m+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this.w=et(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this.w=et(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ap.prototype.isVector4=!0;let Lt=Ap;class $w extends rs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Lt(0,0,e,n),this.scissorTest=!1,this.viewport=new Lt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new yn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new gp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends $w{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class H_ extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qw extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ac=class Ac{constructor(e,n,i,r,s,o,l,c,u,f,h,p,m,v,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,l,c,u,f,h,p,m,v,M,x)}set(e,n,i,r,s,o,l,c,u,f,h,p,m,v,M,x){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=l,d[13]=c,d[2]=u,d[6]=f,d[10]=h,d[14]=p,d[3]=m,d[7]=v,d[11]=M,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ac().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/os.setFromMatrixColumn(e,0).length(),s=1/os.setFromMatrixColumn(e,1).length(),o=1/os.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=o*f,m=o*h,v=l*f,M=l*h;n[0]=c*f,n[4]=-c*h,n[8]=u,n[1]=m+v*u,n[5]=p-M*u,n[9]=-l*c,n[2]=M-p*u,n[6]=v+m*u,n[10]=o*c}else if(e.order==="YXZ"){const p=c*f,m=c*h,v=u*f,M=u*h;n[0]=p+M*l,n[4]=v*l-m,n[8]=o*u,n[1]=o*h,n[5]=o*f,n[9]=-l,n[2]=m*l-v,n[6]=M+p*l,n[10]=o*c}else if(e.order==="ZXY"){const p=c*f,m=c*h,v=u*f,M=u*h;n[0]=p-M*l,n[4]=-o*h,n[8]=v+m*l,n[1]=m+v*l,n[5]=o*f,n[9]=M-p*l,n[2]=-o*u,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){const p=o*f,m=o*h,v=l*f,M=l*h;n[0]=c*f,n[4]=v*u-m,n[8]=p*u+M,n[1]=c*h,n[5]=M*u+p,n[9]=m*u-v,n[2]=-u,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){const p=o*c,m=o*u,v=l*c,M=l*u;n[0]=c*f,n[4]=M-p*h,n[8]=v*h+m,n[1]=h,n[5]=o*f,n[9]=-l*f,n[2]=-u*f,n[6]=m*h+v,n[10]=p-M*h}else if(e.order==="XZY"){const p=o*c,m=o*u,v=l*c,M=l*u;n[0]=c*f,n[4]=-h,n[8]=u*f,n[1]=p*h+M,n[5]=o*f,n[9]=m*h-v,n[2]=v*h-m,n[6]=l*f,n[10]=M*h+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yw,e,Kw)}lookAt(e,n,i){const r=this.elements;return Ln.subVectors(e,n),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Zi.crossVectors(i,Ln),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Zi.crossVectors(i,Ln)),Zi.normalize(),qo.crossVectors(Ln,Zi),r[0]=Zi.x,r[4]=qo.x,r[8]=Ln.x,r[1]=Zi.y,r[5]=qo.y,r[9]=Ln.y,r[2]=Zi.z,r[6]=qo.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],l=i[4],c=i[8],u=i[12],f=i[1],h=i[5],p=i[9],m=i[13],v=i[2],M=i[6],x=i[10],d=i[14],g=i[3],_=i[7],S=i[11],E=i[15],w=r[0],y=r[4],b=r[8],P=r[12],C=r[1],N=r[5],O=r[9],Z=r[13],D=r[2],$=r[6],G=r[10],j=r[14],H=r[3],U=r[7],X=r[11],J=r[15];return s[0]=o*w+l*C+c*D+u*H,s[4]=o*y+l*N+c*$+u*U,s[8]=o*b+l*O+c*G+u*X,s[12]=o*P+l*Z+c*j+u*J,s[1]=f*w+h*C+p*D+m*H,s[5]=f*y+h*N+p*$+m*U,s[9]=f*b+h*O+p*G+m*X,s[13]=f*P+h*Z+p*j+m*J,s[2]=v*w+M*C+x*D+d*H,s[6]=v*y+M*N+x*$+d*U,s[10]=v*b+M*O+x*G+d*X,s[14]=v*P+M*Z+x*j+d*J,s[3]=g*w+_*C+S*D+E*H,s[7]=g*y+_*N+S*$+E*U,s[11]=g*b+_*O+S*G+E*X,s[15]=g*P+_*Z+S*j+E*J,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],u=e[13],f=e[2],h=e[6],p=e[10],m=e[14],v=e[3],M=e[7],x=e[11],d=e[15],g=c*m-u*p,_=l*m-u*h,S=l*p-c*h,E=o*m-u*f,w=o*p-c*f,y=o*h-l*f;return n*(M*g-x*_+d*S)-i*(v*g-x*E+d*w)+r*(v*_-M*E+d*y)-s*(v*S-M*w+x*y)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10];return n*(o*f-l*u)-i*(s*f-l*c)+r*(s*u-o*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8],h=e[9],p=e[10],m=e[11],v=e[12],M=e[13],x=e[14],d=e[15],g=n*l-i*o,_=n*c-r*o,S=n*u-s*o,E=i*c-r*l,w=i*u-s*l,y=r*u-s*c,b=f*M-h*v,P=f*x-p*v,C=f*d-m*v,N=h*x-p*M,O=h*d-m*M,Z=p*d-m*x,D=g*Z-_*O+S*N+E*C-w*P+y*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/D;return e[0]=(l*Z-c*O+u*N)*$,e[1]=(r*O-i*Z-s*N)*$,e[2]=(M*y-x*w+d*E)*$,e[3]=(p*w-h*y-m*E)*$,e[4]=(c*C-o*Z-u*P)*$,e[5]=(n*Z-r*C+s*P)*$,e[6]=(x*S-v*y-d*_)*$,e[7]=(f*y-p*S+m*_)*$,e[8]=(o*O-l*C+u*b)*$,e[9]=(i*C-n*O-s*b)*$,e[10]=(v*w-M*S+d*g)*$,e[11]=(h*S-f*w-m*g)*$,e[12]=(l*P-o*N-c*b)*$,e[13]=(n*N-i*P+r*b)*$,e[14]=(M*_-v*E-x*g)*$,e[15]=(f*E-h*_+p*g)*$,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,l=e.y,c=e.z,u=s*o,f=s*l;return this.set(u*o+i,u*l-r*c,u*c+r*l,0,u*l+r*c,f*l+i,f*c-r*o,0,u*c-r*l,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,l=n._z,c=n._w,u=s+s,f=o+o,h=l+l,p=s*u,m=s*f,v=s*h,M=o*f,x=o*h,d=l*h,g=c*u,_=c*f,S=c*h,E=i.x,w=i.y,y=i.z;return r[0]=(1-(M+d))*E,r[1]=(m+S)*E,r[2]=(v-_)*E,r[3]=0,r[4]=(m-S)*w,r[5]=(1-(p+d))*w,r[6]=(x+g)*w,r[7]=0,r[8]=(v+_)*y,r[9]=(x-g)*y,r[10]=(1-(p+M))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=os.set(r[0],r[1],r[2]).length();const l=os.set(r[4],r[5],r[6]).length(),c=os.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ei.copy(this);const u=1/o,f=1/l,h=1/c;return ei.elements[0]*=u,ei.elements[1]*=u,ei.elements[2]*=u,ei.elements[4]*=f,ei.elements[5]*=f,ei.elements[6]*=f,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,n.setFromRotationMatrix(ei),i.x=o,i.y=l,i.z=c,this}makePerspective(e,n,i,r,s,o,l=oi,c=!1){const u=this.elements,f=2*s/(n-e),h=2*s/(i-r),p=(n+e)/(n-e),m=(i+r)/(i-r);let v,M;if(c)v=s/(o-s),M=o*s/(o-s);else if(l===oi)v=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(l===yc)v=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=h,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,l=oi,c=!1){const u=this.elements,f=2/(n-e),h=2/(i-r),p=-(n+e)/(n-e),m=-(i+r)/(i-r);let v,M;if(c)v=1/(o-s),M=o/(o-s);else if(l===oi)v=-2/(o-s),M=-(o+s)/(o-s);else if(l===yc)v=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=h,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=v,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Ac.prototype.isMatrix4=!0;let bt=Ac;const os=new V,ei=new bt,Yw=new V(0,0,0),Kw=new V(1,1,1),Zi=new V,qo=new V,Ln=new V,Ng=new bt,Pg=new sa;class es{constructor(e=0,n=0,i=0,r=es.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],f=r[9],h=r[2],p=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Ng.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ng,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Pg.setFromEuler(this),this.setFromQuaternion(Pg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}es.DEFAULT_ORDER="XYZ";class G_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zw=0;const Lg=new V,ls=new sa,Ci=new bt,Yo=new V,xa=new V,Jw=new V,Qw=new sa,Ig=new V(1,0,0),Dg=new V(0,1,0),Ug=new V(0,0,1),kg={type:"added"},eT={type:"removed"},cs={type:"childadded",child:null},qu={type:"childremoved",child:null};class Sn extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zw++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new V,n=new es,i=new sa,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new Xe}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new G_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ls.setFromAxisAngle(e,n),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,n){return ls.setFromAxisAngle(e,n),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Ig,e)}rotateY(e){return this.rotateOnAxis(Dg,e)}rotateZ(e){return this.rotateOnAxis(Ug,e)}translateOnAxis(e,n){return Lg.copy(e).applyQuaternion(this.quaternion),this.position.add(Lg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ig,e)}translateY(e){return this.translateOnAxis(Dg,e)}translateZ(e){return this.translateOnAxis(Ug,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Yo.copy(e):Yo.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(xa,Yo,this.up):Ci.lookAt(Yo,xa,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),ls.setFromRotationMatrix(Ci),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kg),cs.child=e,this.dispatchEvent(cs),cs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(eT),qu.child=e,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kg),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Jw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Qw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const h=c[u];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(n){const l=o(e.geometries),c=o(e.materials),u=o(e.textures),f=o(e.images),h=o(e.shapes),p=o(e.skeletons),m=o(e.animations),v=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(l){const c=[];for(const u in l){const f=l[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Sn.DEFAULT_UP=new V(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ca extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tT={type:"move"};class Yu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ca,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ca,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ca,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const x=n.getJointPose(M,i),d=this._getHandJoint(u,M);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],p=f.position.distanceTo(h.position),m=.02,v=.005;u.inputState.pinching&&p>m+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=m-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(tT)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ca;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const V_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Ku(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class lt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=at.workingColorSpace){return this.r=e,this.g=n,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=at.workingColorSpace){if(e=Bw(e,1),n=et(n,0,1),i=et(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Ku(o,s,e+1/3),this.g=Ku(o,s,e),this.b=Ku(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,n=Hn){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Hn){const i=V_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return at.workingToColorSpace(un.copy(this),e),Math.round(et(un.r*255,0,255))*65536+Math.round(et(un.g*255,0,255))*256+Math.round(et(un.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=at.workingColorSpace){at.workingToColorSpace(un.copy(this),n);const i=un.r,r=un.g,s=un.b,o=Math.max(i,r,s),l=Math.min(i,r,s);let c,u;const f=(l+o)/2;if(l===o)c=0,u=0;else{const h=o-l;switch(u=f<=.5?h/(o+l):h/(2-o-l),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,n=at.workingColorSpace){return at.workingToColorSpace(un.copy(this),n),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Hn){at.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,r=un.b;return e!==Hn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+n,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ji),e.getHSL(Ko);const i=Gu(Ji.h,Ko.h,n),r=Gu(Ji.s,Ko.s,n),s=Gu(Ji.l,Ko.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new lt;lt.NAMES=V_;class xp{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(e),this.density=n}clone(){return new xp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nT extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ti=new V,Ri=new V,Zu=new V,Ni=new V,us=new V,ds=new V,Fg=new V,Ju=new V,Qu=new V,ed=new V,td=new Lt,nd=new Lt,id=new Lt;class Xn{constructor(e=new V,n=new V,i=new V){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ti.subVectors(e,n),r.cross(ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ti.subVectors(r,n),Ri.subVectors(i,n),Zu.subVectors(e,n);const o=ti.dot(ti),l=ti.dot(Ri),c=ti.dot(Zu),u=Ri.dot(Ri),f=Ri.dot(Zu),h=o*u-l*l;if(h===0)return s.set(0,0,0),null;const p=1/h,m=(u*c-l*f)*p,v=(o*f-l*c)*p;return s.set(1-m-v,v,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,n,i,r,s,o,l,c){return this.getBarycoord(e,n,i,r,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(l,Ni.z),c)}static getInterpolatedAttribute(e,n,i,r,s,o){return td.setScalar(0),nd.setScalar(0),id.setScalar(0),td.fromBufferAttribute(e,n),nd.fromBufferAttribute(e,i),id.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(td,s.x),o.addScaledVector(nd,s.y),o.addScaledVector(id,s.z),o}static isFrontFacing(e,n,i,r){return ti.subVectors(i,n),Ri.subVectors(e,n),ti.cross(Ri).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ti.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Xn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Xn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,l;us.subVectors(r,i),ds.subVectors(s,i),Ju.subVectors(e,i);const c=us.dot(Ju),u=ds.dot(Ju);if(c<=0&&u<=0)return n.copy(i);Qu.subVectors(e,r);const f=us.dot(Qu),h=ds.dot(Qu);if(f>=0&&h<=f)return n.copy(r);const p=c*h-f*u;if(p<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),n.copy(i).addScaledVector(us,o);ed.subVectors(e,s);const m=us.dot(ed),v=ds.dot(ed);if(v>=0&&m<=v)return n.copy(s);const M=m*u-c*v;if(M<=0&&u>=0&&v<=0)return l=u/(u-v),n.copy(i).addScaledVector(ds,l);const x=f*v-m*h;if(x<=0&&h-f>=0&&m-v>=0)return Fg.subVectors(s,r),l=(h-f)/(h-f+(m-v)),n.copy(r).addScaledVector(Fg,l);const d=1/(x+M+p);return o=M*d,l=p*d,n.copy(i).addScaledVector(us,o).addScaledVector(ds,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Mo{constructor(e=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ni.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ni.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ni.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(s,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),Jo.subVectors(this.max,va),fs.subVectors(e.a,va),hs.subVectors(e.b,va),ps.subVectors(e.c,va),Qi.subVectors(hs,fs),er.subVectors(ps,hs),Pr.subVectors(fs,ps);let n=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Pr.z,Pr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Pr.z,0,-Pr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Pr.y,Pr.x,0];return!rd(n,fs,hs,ps,Jo)||(n=[1,0,0,0,1,0,0,0,1],!rd(n,fs,hs,ps,Jo))?!1:(Qo.crossVectors(Qi,er),n=[Qo.x,Qo.y,Qo.z],rd(n,fs,hs,ps,Jo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Pi=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,Zo=new Mo,fs=new V,hs=new V,ps=new V,Qi=new V,er=new V,Pr=new V,va=new V,Jo=new V,Qo=new V,Lr=new V;function rd(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Lr.fromArray(t,s);const l=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),c=e.dot(Lr),u=n.dot(Lr),f=i.dot(Lr);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}const Ft=new V,el=new st;let iT=0;class ji extends rs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iT++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Dw,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?mp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)el.fromBufferAttribute(this,n),el.applyMatrix3(e),this.setXY(n,el.x,el.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyMatrix3(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyMatrix4(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.applyNormalMatrix(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ft.fromBufferAttribute(this,n),Ft.transformDirection(e),this.setXYZ(n,Ft.x,Ft.y,Ft.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):jw(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Hw(e,this.array)}}class W_ extends ji{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class X_ extends ji{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ut extends ji{constructor(e,n,i){super(new Float32Array(e),n,i)}}const rT=new Mo,_a=new V,sd=new V;class Eo{constructor(e=new V,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):rT.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);const n=_a.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(_a,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(sd)),this.expandByPoint(_a.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sT=0;const jn=new bt,ad=new Sn,ms=new V,In=new Mo,ya=new Mo,Xt=new V;class tn extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sT++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uw(e)?X_:W_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,n,i){return jn.makeTranslation(e,n,i),this.applyMatrix4(jn),this}scale(e,n,i){return jn.makeScale(e,n,i),this.applyMatrix4(jn),this}lookAt(e){return ad.lookAt(e),ad.updateMatrix(),this.applyMatrix4(ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const l=n[s];ya.setFromBufferAttribute(l),this.morphTargetsRelative?(Xt.addVectors(In.min,ya.min),In.expandByPoint(Xt),Xt.addVectors(In.max,ya.max),In.expandByPoint(Xt)):(In.expandByPoint(ya.min),In.expandByPoint(ya.max))}In.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(n)for(let s=0,o=n.length;s<o;s++){const l=n[s],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)Xt.fromBufferAttribute(l,u),c&&(ms.fromBufferAttribute(e,u),Xt.add(ms)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ji(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const l=[],c=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)l[P]=new V,c[P]=new V;const f=new V,h=new V,p=new V,m=new st,v=new st,M=new st,x=new V,d=new V;function g(P,C,N){u[P]=u[C]=u[N]=1,f.fromBufferAttribute(i,P),h.fromBufferAttribute(i,C),p.fromBufferAttribute(i,N),m.fromBufferAttribute(s,P),v.fromBufferAttribute(s,C),M.fromBufferAttribute(s,N),h.sub(f),p.sub(f),v.sub(m),M.sub(m);const O=1/(v.x*M.y-M.x*v.y);isFinite(O)&&(x.copy(h).multiplyScalar(M.y).addScaledVector(p,-v.y).multiplyScalar(O),d.copy(p).multiplyScalar(v.x).addScaledVector(h,-M.x).multiplyScalar(O),l[P].add(x),l[C].add(x),l[N].add(x),c[P].add(d),c[C].add(d),c[N].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,C=_.length;P<C;++P){const N=_[P],O=N.start,Z=N.count;for(let D=O,$=O+Z;D<$;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new V,E=new V,w=new V,y=new V;function b(P){w.fromBufferAttribute(r,P),y.copy(w);const C=l[P];S.copy(C),S.sub(w.multiplyScalar(w.dot(C))).normalize(),E.crossVectors(y,C);const O=E.dot(c[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,O)}for(let P=0,C=i.count;P<C;++P)u[P]&&b(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ji(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const r=new V,s=new V,o=new V,l=new V,c=new V,u=new V,f=new V,h=new V;if(e)for(let p=0,m=e.count;p<m;p+=3){const v=e.getX(p+0),M=e.getX(p+1),x=e.getX(p+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,M),o.fromBufferAttribute(n,x),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,x),l.add(f),c.add(f),u.add(f),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,m=n.count;p<m;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),o.fromBufferAttribute(n,p+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Xt.fromBufferAttribute(e,n),Xt.normalize(),e.setXYZ(n,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(l,c){const u=l.array,f=l.itemSize,h=l.normalized,p=new u.constructor(c.length*f);let m=0,v=0;for(let M=0,x=c.length;M<x;M++){l.isInterleavedBufferAttribute?m=c[M]*l.data.stride+l.offset:m=c[M]*f;for(let d=0;d<f;d++)p[v++]=u[m++]}return new ji(p,f,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new tn,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],u=e(c,i);n.setAttribute(l,u)}const s=this.morphAttributes;for(const l in s){const c=[],u=s[l];for(let f=0,h=u.length;f<h;f++){const p=u[f],m=e(p,i);c.push(m)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const u=o[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let h=0,p=u.length;h<p;h++){const m=u[h];f.push(m.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(n))}const s=e.morphAttributes;for(const u in s){const f=[],h=s[u];for(let p=0,m=h.length;p<m;p++)f.push(h[p].clone(n));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const od=new V,aT=new V,oT=new Xe;class rr{constructor(e=new V(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=od.subVectors(i,n).cross(aT.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(od),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||oT.getNormalMatrix(e),r=this.coplanarPoint(od).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let lT=0;class aa extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=So(),this.name="",this.type="Material",this.blending=ja,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=y_,this.blendDst=S_,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hu,this.stencilZFail=Hu,this.stencilZPass=Hu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){We(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){We(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Li=new V,ld=new V,tl=new V,nl=new V;class vp{constructor(e=new V,n=new V(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Li.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,n),Li.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ld.copy(e).add(n).multiplyScalar(.5),tl.copy(n).sub(e).normalize(),nl.copy(this.origin).sub(ld);const s=e.distanceTo(n)*.5,o=-this.direction.dot(tl),l=nl.dot(this.direction),c=-nl.dot(tl),u=nl.lengthSq(),f=Math.abs(1-o*o);let h,p,m,v;if(f>0)if(h=o*c-l,p=o*l-c,v=s*f,h>=0)if(p>=-v)if(p<=v){const M=1/f;h*=M,p*=M,m=h*(h+o*p+2*l)+p*(o*h+p+2*c)+u}else p=s,h=Math.max(0,-(o*p+l)),m=-h*h+p*(p+2*c)+u;else p=-s,h=Math.max(0,-(o*p+l)),m=-h*h+p*(p+2*c)+u;else p<=-v?(h=Math.max(0,-(-o*s+l)),p=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+p*(p+2*c)+u):p<=v?(h=0,p=Math.min(Math.max(-s,-c),s),m=p*(p+2*c)+u):(h=Math.max(0,-(o*s+l)),p=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+p*(p+2*c)+u);else p=o>0?-s:s,h=Math.max(0,-(o*p+l)),m=-h*h+p*(p+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ld).addScaledVector(tl,p),m}intersectSphere(e,n){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);const i=Li.dot(this.direction),r=Li.dot(Li)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,l,c;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,p=this.origin;return u>=0?(i=(e.min.x-p.x)*u,r=(e.max.x-p.x)*u):(i=(e.max.x-p.x)*u,r=(e.min.x-p.x)*u),f>=0?(s=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(s=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(l=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(l=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,l=this.direction,c=l.x,u=l.y,f=l.z,h=e.x-o.x,p=e.y-o.y,m=e.z-o.z,v=n.x-o.x,M=n.y-o.y,x=n.z-o.z,d=i.x-o.x,g=i.y-o.y,_=i.z-o.z,S=Math.abs(c),E=Math.abs(u),w=Math.abs(f);let y,b,P,C,N,O,Z,D,$,G,j,H;if(S>=E&&S>=w?(P=c,O=h,$=v,H=d,c>=0?(y=u,b=f,C=p,N=m,Z=M,D=x,G=g,j=_):(y=f,b=u,C=m,N=p,Z=x,D=M,G=_,j=g)):E>=w?(P=u,O=p,$=M,H=g,u>=0?(y=f,b=c,C=m,N=h,Z=x,D=v,G=_,j=d):(y=c,b=f,C=h,N=m,Z=v,D=x,G=d,j=_)):(P=f,O=m,$=x,H=_,f>=0?(y=c,b=u,C=h,N=p,Z=v,D=M,G=d,j=g):(y=u,b=c,C=p,N=h,Z=M,D=v,G=g,j=d)),P===0)return null;const U=y/P,X=b/P,J=1/P,de=C-U*O,Q=N-X*O,z=Z-U*$,ce=D-X*$,ue=G-U*H,B=j-X*H,ae=ue*ce-B*z,Ne=de*B-Q*ue,W=z*Q-ce*de;if(r){if(ae<0||Ne<0||W<0)return null}else if((ae<0||Ne<0||W<0)&&(ae>0||Ne>0||W>0))return null;const fe=ae+Ne+W;if(fe===0)return null;const Te=J*(ae*O+Ne*$+W*H);return(fe>0?Te<0:Te>0)?null:this.at(Te/fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _s extends aa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=M_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Og=new bt,Ir=new vp,il=new Eo,Bg=new V,rl=new V,sl=new V,al=new V,cd=new V,ol=new V,zg=new V,ll=new V;class li extends Sn{constructor(e=new tn,n=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){ol.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const f=l[c],h=s[c];f!==0&&(cd.fromBufferAttribute(h,e),o?ol.addScaledVector(cd,f):ol.addScaledVector(cd.sub(n),f))}n.add(ol)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!(il.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(il,Bg)===null||Ir.origin.distanceToSquared(Bg)>(e.far-e.near)**2))&&(Og.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Og),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ir)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,p=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,M=p.length;v<M;v++){const x=p[v],d=o[x.materialIndex],g=Math.max(x.start,m.start),_=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let S=g,E=_;S<E;S+=3){const w=l.getX(S),y=l.getX(S+1),b=l.getX(S+2);r=cl(this,d,e,i,u,f,h,w,y,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const v=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let x=v,d=M;x<d;x+=3){const g=l.getX(x),_=l.getX(x+1),S=l.getX(x+2);r=cl(this,o,e,i,u,f,h,g,_,S),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,M=p.length;v<M;v++){const x=p[v],d=o[x.materialIndex],g=Math.max(x.start,m.start),_=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let S=g,E=_;S<E;S+=3){const w=S,y=S+1,b=S+2;r=cl(this,d,e,i,u,f,h,w,y,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const v=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let x=v,d=M;x<d;x+=3){const g=x,_=x+1,S=x+2;r=cl(this,o,e,i,u,f,h,g,_,S),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}}}function cT(t,e,n,i,r,s,o,l){let c;if(e.side===Nn?c=i.intersectTriangle(o,s,r,!0,l):c=i.intersectTriangle(r,s,o,e.side===Jr,l),c===null)return null;ll.copy(l),ll.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(ll);return u<n.near||u>n.far?null:{distance:u,point:ll.clone(),object:t}}function cl(t,e,n,i,r,s,o,l,c,u){t.getVertexPosition(l,rl),t.getVertexPosition(c,sl),t.getVertexPosition(u,al);const f=cT(t,e,n,i,rl,sl,al,zg);if(f){const h=new V;Xn.getBarycoord(zg,rl,sl,al,h),r&&(f.uv=Xn.getInterpolatedAttribute(r,l,c,u,h,new st)),s&&(f.uv1=Xn.getInterpolatedAttribute(s,l,c,u,h,new st)),o&&(f.normal=Xn.getInterpolatedAttribute(o,l,c,u,h,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const p={a:l,b:c,c:u,normal:new V,materialIndex:0};Xn.getNormal(rl,sl,al,p.normal),f.face=p,f.barycoord=h}return f}class uT extends yn{constructor(e=null,n=1,i=1,r,s,o,l,c,u=en,f=en,h,p){super(null,o,l,c,u,f,r,s,h,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Dr=new Eo,dT=new st(.5,.5),ul=new V;class Mc{constructor(e=new rr,n=new rr,i=new rr,r=new rr,s=new rr,o=new rr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=oi,i=!1){const r=this.planes,s=e.elements,o=s[0],l=s[1],c=s[2],u=s[3],f=s[4],h=s[5],p=s[6],m=s[7],v=s[8],M=s[9],x=s[10],d=s[11],g=s[12],_=s[13],S=s[14],E=s[15];if(r[0].setComponents(u-o,m-f,d-v,E-g).normalize(),r[1].setComponents(u+o,m+f,d+v,E+g).normalize(),r[2].setComponents(u+l,m+h,d+M,E+_).normalize(),r[3].setComponents(u-l,m-h,d-M,E-_).normalize(),i)r[4].setComponents(c,p,x,S).normalize(),r[5].setComponents(u-c,m-p,d-x,E-S).normalize();else if(r[4].setComponents(u-c,m-p,d-x,E-S).normalize(),n===oi)r[5].setComponents(u+c,m+p,d+x,E+S).normalize();else if(n===yc)r[5].setComponents(c,p,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);const n=dT.distanceTo(e.center);return Dr.radius=.7071067811865476+n,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(ul.x=r.normal.x>0?e.max.x:e.min.x,ul.y=r.normal.y>0?e.max.y:e.min.y,ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const jg=new bt;class _p{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];jg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Mc),i[r].setFromProjectionMatrix(jg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Mc),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new _p().copy(this)}}class Fr extends aa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ec=new V,bc=new V,Hg=new bt,Sa=new vp,dl=new Eo,ud=new V,Gg=new V;class yp extends Sn{constructor(e=new tn,n=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Ec.fromBufferAttribute(n,r-1),bc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Ec.distanceTo(bc);e.setAttribute("lineDistance",new Ut(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(r),dl.radius+=s,e.ray.intersectsSphere(dl)===!1)return;Hg.copy(r).invert(),Sa.copy(e.ray).applyMatrix4(Hg);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=this.isLineSegments?2:1,f=i.index,p=i.attributes.position;if(f!==null){const m=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let M=m,x=v-1;M<x;M+=u){const d=f.getX(M),g=f.getX(M+1),_=fl(this,e,Sa,c,d,g,M);_&&n.push(_)}if(this.isLineLoop){const M=f.getX(v-1),x=f.getX(m),d=fl(this,e,Sa,c,M,x,v-1);d&&n.push(d)}}else{const m=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let M=m,x=v-1;M<x;M+=u){const d=fl(this,e,Sa,c,M,M+1,M);d&&n.push(d)}if(this.isLineLoop){const M=fl(this,e,Sa,c,v-1,m,v-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function fl(t,e,n,i,r,s,o){const l=t.geometry.attributes.position;if(Ec.fromBufferAttribute(l,r),bc.fromBufferAttribute(l,s),n.distanceSqToSegment(Ec,bc,ud,Gg)>i)return;ud.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(ud);if(!(u<e.near||u>e.far))return{distance:u,point:Gg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const Vg=new V,Wg=new V;class Xg extends yp{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)Vg.fromBufferAttribute(n,r),Wg.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Vg.distanceTo(Wg);e.setAttribute("lineDistance",new Ut(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fT extends yp{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}}class Qf extends aa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $g=new bt,eh=new vp,hl=new Eo,pl=new V;class qg extends Sn{constructor(e=new tn,n=new Qf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(r),hl.radius+=s,e.ray.intersectsSphere(hl)===!1)return;$g.copy(r).invert(),eh.copy(e.ray).applyMatrix4($g);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=p,M=m;v<M;v++){const x=u.getX(v);pl.fromBufferAttribute(h,x),Yg(pl,x,c,r,e,n,this)}}else{const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=p,M=m;v<M;v++)pl.fromBufferAttribute(h,v),Yg(pl,v,c,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Yg(t,e,n,i,r,s,o){const l=eh.distanceSqToPoint(t);if(l<n){const c=new V;eh.closestPointToPoint(t,c),c.applyMatrix4(i);const u=r.ray.origin.distanceTo(c);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class $_ extends yn{constructor(e=[],n=Ks,i,r,s,o,l,c,u,f){super(e,n,i,r,s,o,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Js extends yn{constructor(e,n,i=wi,r,s,o,l=en,c=en,u,f=Er,h=1){if(f!==Er&&f!==fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:n,depth:h};super(p,r,s,o,l,c,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class q_ extends Js{constructor(e,n=wi,i=Ks,r,s,o=en,l=en,c,u=Er){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,l,c,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Y_ extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bo extends tn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],u=[],f=[],h=[];let p=0,m=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(h,2));function v(M,x,d,g,_,S,E,w,y,b,P){const C=S/y,N=E/b,O=S/2,Z=E/2,D=w/2,$=y+1,G=b+1;let j=0,H=0;const U=new V;for(let X=0;X<G;X++){const J=X*N-Z;for(let de=0;de<$;de++){const Q=de*C-O;U[M]=Q*g,U[x]=J*_,U[d]=D,u.push(U.x,U.y,U.z),U[M]=0,U[x]=0,U[d]=w>0?1:-1,f.push(U.x,U.y,U.z),h.push(de/y),h.push(1-X/b),j+=1}}for(let X=0;X<b;X++)for(let J=0;J<y;J++){const de=p+J+$*X,Q=p+J+$*(X+1),z=p+(J+1)+$*(X+1),ce=p+(J+1)+$*X;c.push(de,Q,ce),c.push(Q,z,ce),H+=6}l.addGroup(m,H,P),m+=H,p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sp extends tn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];l(r),u(i),f(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(g){const _=new V,S=new V,E=new V;for(let w=0;w<n.length;w+=3)m(n[w+0],_),m(n[w+1],S),m(n[w+2],E),c(_,S,E,g)}function c(g,_,S,E){const w=E+1,y=[];for(let b=0;b<=w;b++){y[b]=[];const P=g.clone().lerp(S,b/w),C=_.clone().lerp(S,b/w),N=w-b;for(let O=0;O<=N;O++)O===0&&b===w?y[b][O]=P:y[b][O]=P.clone().lerp(C,O/N)}for(let b=0;b<w;b++)for(let P=0;P<2*(w-b)-1;P++){const C=Math.floor(P/2);P%2===0?(p(y[b][C+1]),p(y[b+1][C]),p(y[b][C])):(p(y[b][C+1]),p(y[b+1][C+1]),p(y[b+1][C]))}}function u(g){const _=new V;for(let S=0;S<s.length;S+=3)_.x=s[S+0],_.y=s[S+1],_.z=s[S+2],_.normalize().multiplyScalar(g),s[S+0]=_.x,s[S+1]=_.y,s[S+2]=_.z}function f(){const g=new V;for(let _=0;_<s.length;_+=3){g.x=s[_+0],g.y=s[_+1],g.z=s[_+2];const S=x(g)/2/Math.PI+.5,E=d(g)/Math.PI+.5;o.push(S,1-E)}v(),h()}function h(){for(let g=0;g<o.length;g+=6){const _=o[g+0],S=o[g+2],E=o[g+4],w=Math.max(_,S,E),y=Math.min(_,S,E);w>.9&&y<.1&&(_<.2&&(o[g+0]+=1),S<.2&&(o[g+2]+=1),E<.2&&(o[g+4]+=1))}}function p(g){s.push(g.x,g.y,g.z)}function m(g,_){const S=g*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function v(){const g=new V,_=new V,S=new V,E=new V,w=new st,y=new st,b=new st;for(let P=0,C=0;P<s.length;P+=9,C+=6){g.set(s[P+0],s[P+1],s[P+2]),_.set(s[P+3],s[P+4],s[P+5]),S.set(s[P+6],s[P+7],s[P+8]),w.set(o[C+0],o[C+1]),y.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),E.copy(g).add(_).add(S).divideScalar(3);const N=x(E);M(w,C+0,g,N),M(y,C+2,_,N),M(b,C+4,S,N)}}function M(g,_,S,E){E<0&&g.x===1&&(o[_]=g.x-1),S.x===0&&S.z===0&&(o[_]=E/2/Math.PI+.5)}function x(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sp(e.vertices,e.indices,e.radius,e.detail)}}const ml=new V,gl=new V,dd=new V,xl=new Xn;class Kg extends tn{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),s=Math.cos(jl*n),o=e.getIndex(),l=e.getAttribute("position"),c=o?o.count:l.count,u=[0,0,0],f=["a","b","c"],h=new Array(3),p=new Map,m=[];for(let v=0;v<c;v+=3){o?(u[0]=o.getX(v),u[1]=o.getX(v+1),u[2]=o.getX(v+2)):(u[0]=v,u[1]=v+1,u[2]=v+2);const{a:M,b:x,c:d}=xl;if(M.fromBufferAttribute(l,u[0]),x.fromBufferAttribute(l,u[1]),d.fromBufferAttribute(l,u[2]),xl.getNormal(dd),h[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,h[1]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,h[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let g=0;g<3;g++){const _=(g+1)%3,S=h[g],E=h[_],w=xl[f[g]],y=xl[f[_]],b=`${S}_${E}`,P=`${E}_${S}`,C=p.get(P);C?(dd.dot(C.normal)<=s&&(m.push(w.x,w.y,w.z),m.push(y.x,y.y,y.z)),p.set(P,null)):p.has(b)||p.set(b,{index0:u[g],index1:u[_],normal:dd.clone()})}}for(const v of p.values())if(v){const{index0:M,index1:x}=v;ml.fromBufferAttribute(l,M),gl.fromBufferAttribute(l,x),m.push(ml.x,ml.y,ml.z),m.push(gl.x,gl.y,gl.z)}this.setAttribute("position",new Ut(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class hT{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let l=0,c=s-1,u;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),u=i[r]-o,u<0)l=r+1;else if(u>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const f=i[r],p=i[r+1]-f,m=(o-f)/p;return(r+m)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),l=this.getPoint(s),c=n||(o.isVector2?new st:new V);return c.copy(l).sub(o).normalize(),c}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new V,r=[],s=[],o=[],l=new V,c=new bt;for(let m=0;m<=e;m++){const v=m/e;r[m]=this.getTangentAt(v,new V)}s[0]=new V,o[0]=new V;let u=Number.MAX_VALUE;const f=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);f<=u&&(u=f,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),p<=u&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],l),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),l.crossVectors(r[m-1],r[m]),l.length()>Number.EPSILON){l.normalize();const v=Math.acos(et(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(l,v))}o[m].crossVectors(r[m],s[m])}if(n===!0){let m=Math.acos(et(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(l.crossVectors(s[0],s[e]))>0&&(m=-m);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],m*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function pT(t,e){const n=1-t;return n*n*e}function mT(t,e){return 2*(1-t)*t*e}function gT(t,e){return t*t*e}function fd(t,e,n,i){return pT(t,e)+mT(t,n)+gT(t,i)}class xT extends hT{constructor(e=new V,n=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new V){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(fd(e,r.x,s.x,o.x),fd(e,r.y,s.y,o.y),fd(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wc extends Sp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new wc(e.radius,e.detail)}}class Qc extends tn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,l=Math.floor(i),c=Math.floor(r),u=l+1,f=c+1,h=e/l,p=n/c,m=[],v=[],M=[],x=[];for(let d=0;d<f;d++){const g=d*p-o;for(let _=0;_<u;_++){const S=_*h-s;v.push(S,-g,0),M.push(0,0,1),x.push(_/l),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let g=0;g<l;g++){const _=g+u*d,S=g+u*(d+1),E=g+1+u*(d+1),w=g+1+u*d;m.push(_,S,w),m.push(S,E,w)}this.setIndex(m),this.setAttribute("position",new Ut(v,3)),this.setAttribute("normal",new Ut(M,3)),this.setAttribute("uv",new Ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mp extends tn{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const l=[],c=[],u=[],f=[];let h=e;const p=(n-e)/r,m=new V,v=new st;for(let M=0;M<=r;M++){for(let x=0;x<=i;x++){const d=s+x/i*o;m.x=h*Math.cos(d),m.y=h*Math.sin(d),c.push(m.x,m.y,m.z),u.push(0,0,1),v.x=(m.x/n+1)/2,v.y=(m.y/n+1)/2,f.push(v.x,v.y)}h+=p}for(let M=0;M<r;M++){const x=M*(i+1);for(let d=0;d<i;d++){const g=d+x,_=g,S=g+i+1,E=g+i+2,w=g+1;l.push(_,S,w),l.push(S,E,w)}}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ha extends tn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let u=0;const f=[],h=new V,p=new V,m=[],v=[],M=[],x=[];for(let d=0;d<=i;d++){const g=[],_=d/i,S=o+_*l,E=e*Math.cos(S),w=Math.sqrt(e*e-E*E);let y=0;d===0&&o===0?y=.5/n:d===i&&c===Math.PI&&(y=-.5/n);for(let b=0;b<=n;b++){const P=b/n,C=r+P*s;h.x=-w*Math.cos(C),h.y=E,h.z=w*Math.sin(C),v.push(h.x,h.y,h.z),p.copy(h).normalize(),M.push(p.x,p.y,p.z),x.push(P+y,1-_),g.push(u++)}f.push(g)}for(let d=0;d<i;d++)for(let g=0;g<n;g++){const _=f[d][g+1],S=f[d][g],E=f[d+1][g],w=f[d+1][g+1];(d!==0||o>0)&&m.push(_,S,w),(d!==i-1||c<Math.PI)&&m.push(S,E,w)}this.setIndex(m),this.setAttribute("position",new Ut(v,3)),this.setAttribute("normal",new Ut(M,3)),this.setAttribute("uv",new Ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Qs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Zg(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Zg(r[0])){const s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function mn(t){const e={};for(let n=0;n<t.length;n++){const i=Qs(t[n]);for(const r in i)e[r]=i[r]}return e}function Zg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function vT(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function K_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const _T={clone:Qs,merge:mn};var yT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ST=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends aa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yT,this.fragmentShader=ST,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=vT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new lt().setHex(r.value);break;case"v2":this.uniforms[i].value=new st().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class MT extends ts{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ET extends aa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bT extends aa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vl=new V,_l=new sa,hi=new V;class Z_ extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vl,_l,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,_l,hi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(vl,_l,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,_l,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const tr=new V,Jg=new st,Qg=new st;class ai extends Z_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Jf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jf*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,n){return this.getViewBounds(e,Jg,Qg),n.subVectors(Qg,Jg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(jl*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,n-=o.offsetY*i/u,r*=o.width/c,i*=o.height/u}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class wT extends Z_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const gs=-90,xs=1;class th extends Sn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ai(gs,xs,e,n);r.layers=this.layers,this.add(r);const s=new ai(gs,xs,e,n);s.layers=this.layers,this.add(s);const o=new ai(gs,xs,e,n);o.layers=this.layers,this.add(o);const l=new ai(gs,xs,e,n);l.layers=this.layers,this.add(l);const c=new ai(gs,xs,e,n);c.layers=this.layers,this.add(c);const u=new ai(gs,xs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,l,c]=n;for(const u of n)this.remove(u);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,u,f]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(h,p,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class TT extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function e0(t,e,n,i){const r=AT(i);switch(n){case U_:return t*e;case F_:return t*e/r.components*r.byteLength;case fp:return t*e/r.components*r.byteLength;case Qr:return t*e*2/r.components*r.byteLength;case hp:return t*e*2/r.components*r.byteLength;case k_:return t*e*3/r.components*r.byteLength;case yi:return t*e*4/r.components*r.byteLength;case pp:return t*e*4/r.components*r.byteLength;case kl:case Fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Bl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ef:case wf:return Math.max(t,16)*Math.max(e,8)/4;case Mf:case bf:return Math.max(t,8)*Math.max(e,8)/2;case Tf:case Af:case Rf:case Nf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Cf:case gc:case Pf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Lf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case If:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Df:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case kf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ff:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Of:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Bf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case zf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case jf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Hf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Gf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Vf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Wf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Xf:case $f:case qf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Yf:case Kf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case xc:case Zf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function AT(t){switch(t){case Wn:case P_:return{byteLength:1,components:1};case lo:case L_:case Ti:return{byteLength:2,components:1};case up:case dp:return{byteLength:2,components:4};case wi:case cp:case _i:return{byteLength:4,components:1};case I_:case D_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lp}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function J_(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function CT(t){const e=new WeakMap;function n(l,c){const u=l.array,f=l.usage,h=u.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const f=c.array,h=c.updateRanges;if(t.bindBuffer(u,l),h.length===0)t.bufferSubData(u,0,f);else{h.sort((m,v)=>m.start-v.start);let p=0;for(let m=1;m<h.length;m++){const v=h[p],M=h[m];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++p,h[p]=M)}h.length=p+1;for(let m=0,v=h.length;m<v;m++){const M=h[m];t.bufferSubData(u,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:s,update:o}}var RT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NT=`#ifdef USE_ALPHAHASH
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
#endif`,PT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,UT=`#ifdef USE_AOMAP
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
#endif`,kT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FT=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,OT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,HT=`#ifdef USE_IRIDESCENCE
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
#endif`,GT=`#ifdef USE_BUMPMAP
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
#endif`,VT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,YT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,KT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ZT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,JT=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,QT=`vec3 transformedNormal = objectNormal;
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
#endif`,eA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rA="gl_FragColor = linearToOutputTexel( gl_FragColor );",sA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,oA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lA=`#ifdef USE_ENVMAP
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
#endif`,cA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mA=`#ifdef USE_GRADIENTMAP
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
}`,gA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_A=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,yA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,SA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,TA=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,AA=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,CA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,RA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,PA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,OA=`#if defined( USE_POINTS_UV )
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
#endif`,BA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VA=`#ifdef USE_MORPHTARGETS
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
#endif`,WA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$A=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ZA=`#ifdef USE_NORMALMAP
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
#endif`,JA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iC=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uC=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dC=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,fC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,hC=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,pC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mC=`#ifdef USE_SKINNING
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
#endif`,gC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xC=`#ifdef USE_SKINNING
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
#endif`,vC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_C=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SC=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MC=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,EC=`#ifdef USE_TRANSMISSION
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
#endif`,bC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,wC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,TC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,AC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RC=`uniform sampler2D t2D;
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
}`,NC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PC=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DC=`#include <common>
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
}`,UC=`#if DEPTH_PACKING == 3200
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
}`,kC=`#define DISTANCE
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
}`,FC=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,OC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zC=`uniform float scale;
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
}`,jC=`uniform vec3 diffuse;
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
}`,HC=`#include <common>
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
}`,GC=`uniform vec3 diffuse;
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
}`,VC=`#define LAMBERT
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
}`,WC=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,XC=`#define MATCAP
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
}`,$C=`#define MATCAP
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
}`,qC=`#define NORMAL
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
}`,YC=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,KC=`#define PHONG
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
}`,ZC=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,JC=`#define STANDARD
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
}`,QC=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,e2=`#define TOON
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
}`,t2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,n2=`uniform float size;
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
}`,i2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,s2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,a2=`uniform float rotation;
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
}`,o2=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:RT,alphahash_pars_fragment:NT,alphamap_fragment:PT,alphamap_pars_fragment:LT,alphatest_fragment:IT,alphatest_pars_fragment:DT,aomap_fragment:UT,aomap_pars_fragment:kT,batching_pars_vertex:FT,batching_vertex:OT,begin_vertex:BT,beginnormal_vertex:zT,bsdfs:jT,iridescence_fragment:HT,bumpmap_pars_fragment:GT,clipping_planes_fragment:VT,clipping_planes_pars_fragment:WT,clipping_planes_pars_vertex:XT,clipping_planes_vertex:$T,color_fragment:qT,color_pars_fragment:YT,color_pars_vertex:KT,color_vertex:ZT,common:JT,defaultnormal_vertex:QT,displacementmap_pars_vertex:eA,displacementmap_vertex:tA,emissivemap_fragment:nA,emissivemap_pars_fragment:iA,colorspace_fragment:rA,colorspace_pars_fragment:sA,envmap_fragment:aA,envmap_common_pars_fragment:oA,envmap_pars_fragment:lA,envmap_pars_vertex:cA,envmap_physical_pars_fragment:yA,envmap_vertex:uA,fog_vertex:dA,fog_pars_vertex:fA,fog_fragment:hA,fog_pars_fragment:pA,gradientmap_pars_fragment:mA,lightmap_pars_fragment:gA,lights_lambert_fragment:xA,lights_lambert_pars_fragment:vA,lights_pars_begin:_A,lights_toon_fragment:SA,lights_toon_pars_fragment:MA,lights_phong_fragment:EA,lights_phong_pars_fragment:bA,lights_physical_fragment:wA,lights_physical_pars_fragment:TA,lights_fragment_begin:AA,lights_fragment_maps:CA,lights_fragment_end:RA,lightprobes_pars_fragment:NA,logdepthbuf_fragment:PA,logdepthbuf_pars_fragment:LA,logdepthbuf_pars_vertex:IA,logdepthbuf_vertex:DA,map_fragment:UA,map_pars_fragment:kA,map_particle_fragment:FA,map_particle_pars_fragment:OA,metalnessmap_fragment:BA,metalnessmap_pars_fragment:zA,morphinstance_vertex:jA,morphcolor_vertex:HA,morphnormal_vertex:GA,morphtarget_pars_vertex:VA,morphtarget_vertex:WA,normal_fragment_begin:XA,normal_fragment_maps:$A,normal_pars_fragment:qA,normal_pars_vertex:YA,normal_vertex:KA,normalmap_pars_fragment:ZA,clearcoat_normal_fragment_begin:JA,clearcoat_normal_fragment_maps:QA,clearcoat_pars_fragment:eC,iridescence_pars_fragment:tC,opaque_fragment:nC,packing:iC,premultiplied_alpha_fragment:rC,project_vertex:sC,dithering_fragment:aC,dithering_pars_fragment:oC,roughnessmap_fragment:lC,roughnessmap_pars_fragment:cC,shadowmap_pars_fragment:uC,shadowmap_pars_vertex:dC,shadowmap_vertex:fC,shadowmask_pars_fragment:hC,skinbase_vertex:pC,skinning_pars_vertex:mC,skinning_vertex:gC,skinnormal_vertex:xC,specularmap_fragment:vC,specularmap_pars_fragment:_C,tonemapping_fragment:yC,tonemapping_pars_fragment:SC,transmission_fragment:MC,transmission_pars_fragment:EC,uv_pars_fragment:bC,uv_pars_vertex:wC,uv_vertex:TC,worldpos_vertex:AC,background_vert:CC,background_frag:RC,backgroundCube_vert:NC,backgroundCube_frag:PC,cube_vert:LC,cube_frag:IC,depth_vert:DC,depth_frag:UC,distance_vert:kC,distance_frag:FC,equirect_vert:OC,equirect_frag:BC,linedashed_vert:zC,linedashed_frag:jC,meshbasic_vert:HC,meshbasic_frag:GC,meshlambert_vert:VC,meshlambert_frag:WC,meshmatcap_vert:XC,meshmatcap_frag:$C,meshnormal_vert:qC,meshnormal_frag:YC,meshphong_vert:KC,meshphong_frag:ZC,meshphysical_vert:JC,meshphysical_frag:QC,meshtoon_vert:e2,meshtoon_frag:t2,points_vert:n2,points_frag:i2,shadow_vert:r2,shadow_frag:s2,sprite_vert:a2,sprite_frag:o2},Ce={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},gi={basic:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:mn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:mn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new lt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:mn([Ce.points,Ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:mn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:mn([Ce.common,Ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:mn([Ce.sprite,Ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:mn([Ce.common,Ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:mn([Ce.lights,Ce.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};gi.physical={uniforms:mn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const yl={r:0,b:0,g:0},l2=new bt,Q_=new Xe;Q_.set(-1,0,0,0,1,0,0,0,1);function c2(t,e,n,i,r,s){const o=new lt(0);let l=r===!0?0:1,c,u,f=null,h=0,p=null;function m(g){let _=g.isScene===!0?g.background:null;if(_&&_.isTexture){const S=g.backgroundBlurriness>0;_=e.get(_,S)}return _}function v(g){let _=!1;const S=m(g);S===null?x(o,l):S&&S.isColor&&(x(S,1),_=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(g,_){const S=m(_);S&&S.isCubeTexture?(u===void 0&&(u=new li(new bo(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:Qs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(_.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Q_),u.material.toneMapped=at.getTransfer(S.colorSpace)!==pt,(f!==S||h!==S.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,f=S,h=S.version,p=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new li(new Qc(2,2),new ts({name:"BackgroundMaterial",uniforms:Qs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=at.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||h!==S.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=S,h=S.version,p=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,_){g.getRGB(yl,K_(t)),n.buffers.color.setClear(yl.r,yl.g,yl.b,_,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,_=1){o.set(g),l=_,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:v,addToRenderList:M,dispose:d}}function u2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,o=!1;function l(N,O,Z,D,$){let G=!1;const j=h(N,D,Z,O);s!==j&&(s=j,u(s.object)),G=m(N,D,Z,$),G&&v(N,D,Z,$),$!==null&&e.update($,t.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(N,O,Z,D),$!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return t.createVertexArray()}function u(N){return t.bindVertexArray(N)}function f(N){return t.deleteVertexArray(N)}function h(N,O,Z,D){const $=D.wireframe===!0;let G=i[O.id];G===void 0&&(G={},i[O.id]=G);const j=N.isInstancedMesh===!0?N.id:0;let H=G[j];H===void 0&&(H={},G[j]=H);let U=H[Z.id];U===void 0&&(U={},H[Z.id]=U);let X=U[$];return X===void 0&&(X=p(c()),U[$]=X),X}function p(N){const O=[],Z=[],D=[];for(let $=0;$<n;$++)O[$]=0,Z[$]=0,D[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:D,object:N,attributes:{},index:null}}function m(N,O,Z,D){const $=s.attributes,G=O.attributes;let j=0;const H=Z.getAttributes();for(const U in H)if(H[U].location>=0){const J=$[U];let de=G[U];if(de===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(de=N.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;j++}return s.attributesNum!==j||s.index!==D}function v(N,O,Z,D){const $={},G=O.attributes;let j=0;const H=Z.getAttributes();for(const U in H)if(H[U].location>=0){let J=G[U];J===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));const de={};de.attribute=J,J&&J.data&&(de.data=J.data),$[U]=de,j++}s.attributes=$,s.attributesNum=j,s.index=D}function M(){const N=s.newAttributes;for(let O=0,Z=N.length;O<Z;O++)N[O]=0}function x(N){d(N,0)}function d(N,O){const Z=s.newAttributes,D=s.enabledAttributes,$=s.attributeDivisors;Z[N]=1,D[N]===0&&(t.enableVertexAttribArray(N),D[N]=1),$[N]!==O&&(t.vertexAttribDivisor(N,O),$[N]=O)}function g(){const N=s.newAttributes,O=s.enabledAttributes;for(let Z=0,D=O.length;Z<D;Z++)O[Z]!==N[Z]&&(t.disableVertexAttribArray(Z),O[Z]=0)}function _(N,O,Z,D,$,G,j){j===!0?t.vertexAttribIPointer(N,O,Z,$,G):t.vertexAttribPointer(N,O,Z,D,$,G)}function S(N,O,Z,D){M();const $=D.attributes,G=Z.getAttributes(),j=O.defaultAttributeValues;for(const H in G){const U=G[H];if(U.location>=0){let X=$[H];if(X===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){const J=X.normalized,de=X.itemSize,Q=e.get(X);if(Q===void 0)continue;const z=Q.buffer,ce=Q.type,ue=Q.bytesPerElement,B=ce===t.INT||ce===t.UNSIGNED_INT||X.gpuType===cp;if(X.isInterleavedBufferAttribute){const ae=X.data,Ne=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,W=X.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let fe=0;fe<U.locationSize;fe++)d(U.location+fe,ae.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let fe=0;fe<U.locationSize;fe++)x(U.location+fe);t.bindBuffer(t.ARRAY_BUFFER,z);for(let fe=0;fe<U.locationSize;fe++)_(U.location+fe,de/U.locationSize,ce,J,Ne*ue,(W+de/U.locationSize*fe)*ue,B)}else{if(X.isInstancedBufferAttribute){for(let ae=0;ae<U.locationSize;ae++)d(U.location+ae,X.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ae=0;ae<U.locationSize;ae++)x(U.location+ae);t.bindBuffer(t.ARRAY_BUFFER,z);for(let ae=0;ae<U.locationSize;ae++)_(U.location+ae,de/U.locationSize,ce,J,de*ue,de/U.locationSize*ae*ue,B)}}else if(j!==void 0){const J=j[H];if(J!==void 0)switch(J.length){case 2:t.vertexAttrib2fv(U.location,J);break;case 3:t.vertexAttrib3fv(U.location,J);break;case 4:t.vertexAttrib4fv(U.location,J);break;default:t.vertexAttrib1fv(U.location,J)}}}}g()}function E(){P();for(const N in i){const O=i[N];for(const Z in O){const D=O[Z];for(const $ in D){const G=D[$];for(const j in G)f(G[j].object),delete G[j];delete D[$]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;const O=i[N.id];for(const Z in O){const D=O[Z];for(const $ in D){const G=D[$];for(const j in G)f(G[j].object),delete G[j];delete D[$]}}delete i[N.id]}function y(N){for(const O in i){const Z=i[O];for(const D in Z){const $=Z[D];if($[N.id]===void 0)continue;const G=$[N.id];for(const j in G)f(G[j].object),delete G[j];delete $[N.id]}}}function b(N){for(const O in i){const Z=i[O],D=N.isInstancedMesh===!0?N.id:0,$=Z[D];if($!==void 0){for(const G in $){const j=$[G];for(const H in j)f(j[H].object),delete j[H];delete $[G]}delete Z[D],Object.keys(Z).length===0&&delete i[O]}}}function P(){C(),o=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:x,disableUnusedAttributes:g}}function d2(t,e,n){let i;function r(c){i=c}function s(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,f){f!==0&&(t.drawArraysInstanced(i,c,u,f),n.update(u,i,f))}function l(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let m=0;m<f;m++)p+=u[m];n.update(p,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function f2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==yi&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){const b=y===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Wn&&y!==_i&&!b&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const f=c(u);f!==u&&(We("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:S,maxSamples:E,samples:w}}function h2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new rr,l=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||i!==0||r;return r=p,i=h.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){n=f(h,p,0)},this.setState=function(h,p,m){const v=h.clippingPlanes,M=h.clipIntersection,x=h.clipShadows,d=t.get(h);if(!r||v===null||v.length===0||s&&!x)s?f(null):u();else{const g=s?0:i,_=g*4;let S=d.clippingState||null;c.value=S,S=f(v,p,_,m);for(let E=0;E!==_;++E)S[E]=n[E];d.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,p,m,v){const M=h!==null?h.length:0;let x=null;if(M!==0){if(x=c.value,v!==!0||x===null){const d=m+M*4,g=p.matrixWorldInverse;l.getNormalMatrix(g),(x===null||x.length<d)&&(x=new Float32Array(d));for(let _=0,S=m;_!==M;++_,S+=4)o.copy(h[_]).applyMatrix4(g,l),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}class Ep extends bi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bo(5,5,5),s=new ts({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:zs});s.uniforms.tEquirect.value=n;const o=new li(r,s),l=n.minFilter;return n.minFilter===dr&&(n.minFilter=Tn),new th(1,10,this).update(e,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const t0=256,p2=3,m2=20,ey=256,ty=16,g2=3,x2=new V,v2=new lt;class Tc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new th(1,10,null),this._boxMesh=new li(new bo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:l=x2}=s,c=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,p=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(v2));const x=new th(i,r,f);return x.position.copy(l),x.update(c,e),c.autoClear=h,c.autoClearColor=p,c.autoClearDepth=m,c.autoClearStencil=v,e.background=M,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(t0,zw(e))}_fromTexture(e,n){e.mapping===Ks||e.mapping===oo?this._setSize(e.image.length===0?t0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=n0(e,!1,!1),i=Math.log2(e)-p2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=n0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Ks||e.mapping===oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_2(),this._integrationMaterial=y2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/ty);for(let o=0;o<=i;o++){const l=Tc.lodToRoughness(o,i);if(o>i-g2)s.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{const c=l>0?Math.log2(n)+.5*Math.log2(6/(ey*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=S2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function n0(t,e,n){return new Ep(t,{minFilter:dr,generateMipmaps:e,type:Ti,colorSpace:vc,depthBuffer:n})}function wo(t,e,n){return new ts({name:t,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:n,side:Nn,blending:zs,depthTest:!1,depthWrite:!1})}function _2(){return wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ey}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y2(){return wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ty}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function S2(){return wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function i0(){return wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function r0(){return wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function M2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(p,m=!1){return p==null?null:m?o(p):s(p)}function s(p){if(p&&p.isTexture){const m=p.mapping;if(m===Bu||m===zu)if(e.has(p)){const v=e.get(p).texture;return l(v,p.mapping)}else{const v=p.image;if(v&&v.height>0){const M=new Ep(v.height);return M.fromEquirectangularTexture(t,p),e.set(p,M),p.addEventListener("dispose",u),l(M.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const m=p.mapping,v=m===Bu||m===zu,M=m===Ks||m===oo;if(v||M){let x=n.get(p);const d=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return i===null&&(i=new Tc(t)),x=v?i.fromEquirectangular(p,x):i.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,n.set(p,x),x.texture;if(x!==void 0)return x.texture;{const g=p.image;return v&&g&&g.height>0||M&&g&&c(g)?(i===null&&(i=new Tc(t)),x=v?i.fromEquirectangular(p):i.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,n.set(p,x),p.addEventListener("dispose",f),x.texture):null}}}return p}function l(p,m){return m===Bu?p.mapping=Ks:m===zu&&(p.mapping=oo),p}function c(p){let m=0;const v=6;for(let M=0;M<v;M++)p[M]!==void 0&&m++;return m===v}function u(p){const m=p.target;m.removeEventListener("dispose",u);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(p){const m=p.target;m.removeEventListener("dispose",f);const v=n.get(m);v!==void 0&&(n.delete(m),v.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function E2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&zl("WebGLRenderer: "+i+" extension not supported."),r}}}function b2(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function l(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(const x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",l),delete r[v.id],o.unregister(v);const M=s.get(v);M&&(e.remove(M),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function u(v,M){return r[M.id]!==void 0||(M.addEventListener("dispose",l),r[M.id]=new WeakRef(M),o.register(M,M.id,M),n.memory.geometries++),M}function f(v){const M=v.attributes;for(const x in M)e.update(M[x],t.ARRAY_BUFFER)}function h(v){const M=v.index,x=v.attributes.position;let d=0;if(x===void 0)return;const g=M!==null?M.array.length:x.array.length/3-1,_=x.count>=65535?X_:W_,S=new _(Math.ceil(g/3)*6,1),E=S.array;if(M!==null){const y=M.array;d=M.version;for(let b=0,P=0;b<g;b+=3){const C=y[b+0],N=y[b+1],O=y[b+2];E[P++]=C,E[P++]=N,E[P++]=N,E[P++]=O,E[P++]=O,E[P++]=C}}else{d=x.version;for(let y=0,b=0;y<g;y+=3){const P=y+0,C=y+1,N=y+2;E[b++]=P,E[b++]=C,E[b++]=C,E[b++]=N,E[b++]=N,E[b++]=P}}S.version=d;const w=s.get(v);w&&e.remove(w),s.set(v,S)}function p(v){const M=s.get(v);if(M){const x=v.index;x!==null&&M.version<x.version&&h(v)}else h(v);return s.get(v)}function m(){for(const v in r){const M=r[v].deref();M!==void 0&&c(M)}}return{get:u,update:f,getWireframeAttribute:p,dispose:m}}function w2(t,e,n){let i;function r(h){i=h}let s,o;function l(h){s=h.type,o=h.bytesPerElement}function c(h,p){t.drawElements(i,p,s,h*o),n.update(p,i,1)}function u(h,p,m){m!==0&&(t.drawElementsInstanced(i,p,s,h*o,m),n.update(p,i,m))}function f(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,m);let M=0;for(let x=0;x<m;x++)M+=p[x];n.update(M,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function T2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function A2(t,e,n){const i=new WeakMap,r=new Lt;function s(o,l,c){const u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=f!==void 0?f.length:0;let p=i.get(l);if(p===void 0||p.count!==h){let C=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",C)};var m=C;p!==void 0&&p.texture.dispose();const v=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],_=l.morphAttributes.color||[];let S=0;v===!0&&(S=1),M===!0&&(S=2),x===!0&&(S=3);let E=l.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*w*4*h),b=new H_(y,E,w,h);b.type=_i,b.needsUpdate=!0;const P=S*4;for(let N=0;N<h;N++){const O=d[N],Z=g[N],D=_[N],$=E*w*4*N;for(let G=0;G<O.count;G++){const j=G*P;v===!0&&(r.fromBufferAttribute(O,G),y[$+j+0]=r.x,y[$+j+1]=r.y,y[$+j+2]=r.z,y[$+j+3]=0),M===!0&&(r.fromBufferAttribute(Z,G),y[$+j+4]=r.x,y[$+j+5]=r.y,y[$+j+6]=r.z,y[$+j+7]=0),x===!0&&(r.fromBufferAttribute(D,G),y[$+j+8]=r.x,y[$+j+9]=r.y,y[$+j+10]=r.z,y[$+j+11]=D.itemSize===4?r.w:1)}}p={count:h,texture:b,size:new st(E,w)},i.set(l,p),l.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let x=0;x<u.length;x++)v+=u[x];const M=l.morphTargetsRelative?1:1-v;c.getUniforms().setValue(t,"morphTargetBaseInfluence",M),c.getUniforms().setValue(t,"morphTargetInfluences",u)}c.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function C2(t,e,n,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,h=u.geometry,p=e.get(u,h);if(s.get(p)!==f&&(e.update(p),s.set(p,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==f&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return p}function l(){s=new WeakMap}function c(u){const f=u.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:l}}const R2={[E_]:"LINEAR_TONE_MAPPING",[b_]:"REINHARD_TONE_MAPPING",[w_]:"CINEON_TONE_MAPPING",[T_]:"ACES_FILMIC_TONE_MAPPING",[C_]:"AGX_TONE_MAPPING",[R_]:"NEUTRAL_TONE_MAPPING",[A_]:"CUSTOM_TONE_MAPPING"};function N2(t,e,n,i,r,s){const o=new bi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,u=null;const f=new tn;f.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ut([0,2,0,0,2,0],2));const h=new MT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new li(f,h),m=new wT(-1,1,1,-1,0,1);let v=null,M=null,x=!1,d,g=null,_=[],S=!1;this.setSize=function(E,w){o.setSize(E,w),l!==null&&l.setSize(E,w),c!==null&&c.setSize(E,w);for(let y=0;y<_.length;y++){const b=_[y];b.setSize&&b.setSize(E,w)}},this.setEffects=function(E){_=E,S=_.length>0&&_[0].isRenderPass===!0;const w=o.width,y=o.height;_.length>0&&l===null&&(l=new bi(w,y,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),c=new bi(w,y,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));const b=r===!0&&_.some(P=>P.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&u===null&&(u=new Js(w,y),s===!0&&(u.format=fr,u.type=Zs)),o.dispose(),o.depthTexture=b?u:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let P=0;P<_.length;P++){const C=_[P];C.setSize&&C.setSize(w,y),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(E,w){if(x||E.toneMapping===Bi&&_.length===0)return!1;if(g=w,w!==null){const y=w.width,b=w.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return S===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=Bi,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=d,x=!0;let y=o,b=l;for(let P=0;P<_.length;P++){const C=_[P];C.enabled!==!1&&(C.render(E,b,y,w),C.needsSwap!==!1&&(y=b,b=b===l?c:l))}if(v!==E.outputColorSpace||M!==E.toneMapping){v=E.outputColorSpace,M=E.toneMapping,h.defines={},at.getTransfer(v)===pt&&(h.defines.SRGB_TRANSFER="");const P=R2[M];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(g),E.render(p,m),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}const ny=new yn,iy=new Js(1,1),ry=new q_(1),sy=new H_,ay=new qw,oy=new $_,s0=[],a0=[],o0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function oa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=s0[r];if(s===void 0&&(s=new Float32Array(r),s0[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=n,t[o].toArray(s,l)}return s}function Ht(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Gt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function eu(t,e){let n=a0[e];n===void 0&&(n=new Int32Array(e),a0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function P2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function L2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2fv(this.addr,e),Gt(n,e)}}function I2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ht(n,e))return;t.uniform3fv(this.addr,e),Gt(n,e)}}function D2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4fv(this.addr,e),Gt(n,e)}}function U2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;c0.set(i),t.uniformMatrix2fv(this.addr,!1,c0),Gt(n,i)}}function k2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;l0.set(i),t.uniformMatrix3fv(this.addr,!1,l0),Gt(n,i)}}function F2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;o0.set(i),t.uniformMatrix4fv(this.addr,!1,o0),Gt(n,i)}}function O2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function B2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2iv(this.addr,e),Gt(n,e)}}function z2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3iv(this.addr,e),Gt(n,e)}}function j2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4iv(this.addr,e),Gt(n,e)}}function H2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function G2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2uiv(this.addr,e),Gt(n,e)}}function V2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3uiv(this.addr,e),Gt(n,e)}}function W2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4uiv(this.addr,e),Gt(n,e)}}function tu(t){return t.version===0&&(t.compareFunction=z_,t.needsUpdate=!0),t}function X2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=tu(iy):s=ny,n.setTexture2D(e||s,r)}function $2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ay,r)}function q2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=tu(ry):s=oy,n.setTextureCube(e||s,r)}function Y2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||sy,r)}function K2(t){switch(t){case 5126:return P2;case 35664:return L2;case 35665:return I2;case 35666:return D2;case 35674:return U2;case 35675:return k2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return B2;case 35668:case 35672:return z2;case 35669:case 35673:return j2;case 5125:return H2;case 36294:return G2;case 36295:return V2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return Y2}}function Z2(t,e){t.uniform1fv(this.addr,e)}function J2(t,e){const n=oa(e,this.size,2);t.uniform2fv(this.addr,n)}function Q2(t,e){const n=oa(e,this.size,3);t.uniform3fv(this.addr,n)}function eR(t,e){const n=oa(e,this.size,4);t.uniform4fv(this.addr,n)}function tR(t,e){const n=oa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function nR(t,e){const n=oa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function iR(t,e){const n=oa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function rR(t,e){t.uniform1iv(this.addr,e)}function sR(t,e){t.uniform2iv(this.addr,e)}function aR(t,e){t.uniform3iv(this.addr,e)}function oR(t,e){t.uniform4iv(this.addr,e)}function lR(t,e){t.uniform1uiv(this.addr,e)}function cR(t,e){t.uniform2uiv(this.addr,e)}function uR(t,e){t.uniform3uiv(this.addr,e)}function dR(t,e){t.uniform4uiv(this.addr,e)}function fR(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=tu(iy):o=ny;for(let l=0;l!==r;++l)n.setTexture2D(e[l]||o,s[l])}function hR(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||ay,s[o])}function pR(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=tu(ry):o=oy;for(let l=0;l!==r;++l)n.setTextureCube(e[l]||o,s[l])}function mR(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||sy,s[o])}function gR(t){switch(t){case 5126:return Z2;case 35664:return J2;case 35665:return Q2;case 35666:return eR;case 35674:return tR;case 35675:return nR;case 35676:return iR;case 5124:case 35670:return rR;case 35667:case 35671:return sR;case 35668:case 35672:return aR;case 35669:case 35673:return oR;case 5125:return lR;case 36294:return cR;case 36295:return uR;case 36296:return dR;case 35678:case 36198:case 36298:case 36306:case 35682:return fR;case 35679:case 36299:case 36307:return hR;case 35680:case 36300:case 36308:case 36293:return pR;case 36289:case 36303:case 36311:case 36292:return mR}}class xR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=K2(n.type)}}class vR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=gR(n.type)}}class _R{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,n[l.id],i)}}}const hd=/(\w+)(\])?(\[|\.)?/g;function u0(t,e){t.seq.push(e),t.map[e.id]=e}function yR(t,e,n){const i=t.name,r=i.length;for(hd.lastIndex=0;;){const s=hd.exec(i),o=hd.lastIndex;let l=s[1];const c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){u0(n,u===void 0?new xR(l,t,e):new vR(l,t,e));break}else{let h=n.map[l];h===void 0&&(h=new _R(l),u0(n,h)),n=h}}}class Hl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(n,o),c=e.getUniformLocation(n,l.name);yR(l,c,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const l=n[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function d0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const SR=37297;let MR=0;function ER(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${n[o]}`)}return i.join(`
`)}const f0=new Xe;function bR(t){at._getMatrix(f0,at.workingColorSpace,t);const e=`mat3( ${f0.elements.map(n=>n.toFixed(4))} )`;switch(at.getTransfer(t)){case _c:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function h0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const l=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+ER(t.getShaderSource(e),l)}else return s}function wR(t,e){const n=bR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const TR={[E_]:"Linear",[b_]:"Reinhard",[w_]:"Cineon",[T_]:"ACESFilmic",[C_]:"AgX",[R_]:"Neutral",[A_]:"Custom"};function AR(t,e){const n=TR[e];return n===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Sl=new V;function CR(){at.getLuminanceCoefficients(Sl);const t=Sl.x.toFixed(4),e=Sl.y.toFixed(4),n=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function NR(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function PR(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:l}}return n}function Ra(t){return t!==""}function p0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function m0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const LR=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(t){return t.replace(LR,IR)}function IR(t,e){const n=Je[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(n)}const DR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(t){return t.replace(DR,UR)}function UR(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function x0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const kR={[Ul]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function FR(t){return kR[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const OR={[oo]:"ENVMAP_MODE_REFRACTION"};function BR(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":OR[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const zR={[M_]:"ENVMAP_BLENDING_MULTIPLY",[Ew]:"ENVMAP_BLENDING_MIX",[bw]:"ENVMAP_BLENDING_ADD"};function jR(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":zR[t.combine]||"ENVMAP_BLENDING_NONE"}function HR(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,l=n.fragmentShader;const c=FR(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=BR(n),h=jR(n),p=RR(n),m=NR(s),v=r.createProgram();let M,x,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ra).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ra).join(`
`),x.length>0&&(x+=`
`)):(M=[x0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),x=[x0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Bi?"#define TONE_MAPPING":"",n.toneMapping!==Bi?Je.tonemapping_pars_fragment:"",n.toneMapping!==Bi?AR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,wR("linearToOutputTexel",n.outputColorSpace),CR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ra).join(`
`)),o=nh(o),o=p0(o,n),o=m0(o,n),l=nh(l),l=p0(l,n),l=m0(l,n),o=g0(o),l=g0(l),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",n.glslVersion===bg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const g=d+M+o,_=d+x+l,S=d0(r,r.VERTEX_SHADER,g),E=d0(r,r.FRAGMENT_SHADER,_);r.attachShader(v,S),r.attachShader(v,E),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(C){if(t.debug.checkShaderErrors){const N=r.getProgramInfoLog(v)||"",O=r.getShaderInfoLog(S)||"",Z=r.getShaderInfoLog(E)||"",D=N.trim(),$=O.trim(),G=Z.trim();let j=!0,H=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(j=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,S,E);else{const U=h0(r,S,"vertex"),X=h0(r,E,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+U+`
`+X)}else D!==""?We("WebGLProgram: Program Info Log:",D):($===""||G==="")&&(H=!1);H&&(C.diagnostics={runnable:j,programLog:D,vertexShader:{log:$,prefix:M},fragmentShader:{log:G,prefix:x}})}r.deleteShader(S),r.deleteShader(E),y=new Hl(r,v),b=PR(r,v)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(v,SR)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=MR++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}let GR=0;class VR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new WR(e),n.set(e,i)),i}}class WR{constructor(e){this.id=GR++,this.code=e,this.usedTimes=0}}function XR(t){return t===Qr||t===gc||t===xc}function $R(t,e,n,i,r,s){const o=new G_,l=new VR,c=new Set,u=[],f=new Map,h=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function v(y,b,P,C,N,O){const Z=C.fog,D=N.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=e.get(y.envMap||$,G),H=p[y.type];let U=i.precision;y.precision!==null&&(U=i.getMaxPrecision(y.precision),U!==y.precision&&We("WebGLProgram.getParameters:",y.precision,"not supported, using",U,"instead."));const X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=X!==void 0?X.length:0;let de=0;D.morphAttributes.position!==void 0&&(de=1),D.morphAttributes.normal!==void 0&&(de=2),D.morphAttributes.color!==void 0&&(de=3);let Q,z,ce,ue;if(H){const Ae=gi[H];Q=Ae.vertexShader,z=Ae.fragmentShader}else{Q=y.vertexShader,z=y.fragmentShader;const Ae=l.getVertexShaderStage(y),ht=l.getFragmentShaderStage(y);l.update(y,Ae,ht),ce=Ae.id,ue=ht.id}const B=t.getRenderTarget(),ae=t.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,W=N.isBatchedMesh===!0,fe=!!y.map,Te=!!y.matcap,ie=!!j,Pe=ie&&j.isPMREMTexture===!0,me=!!y.aoMap,He=!!y.lightMap,Ye=!!y.bumpMap&&y.wireframe===!1,nt=!!y.normalMap,Nt=!!y.displacementMap,vt=!!y.emissiveMap,Kt=!!y.metalnessMap,Zt=!!y.roughnessMap,Ie=y.anisotropy>0,k=y.clearcoat>0,Qe=y.diffuseRoughness>0,qe=y.dispersion>0,Ue=y.retroreflectivity>0,he=y.iridescence>0,wt=y.sheen>0,je=y.transmission>0,Ve=Ie&&!!y.anisotropyMap,R=k&&!!y.clearcoatMap,T=k&&!!y.clearcoatNormalMap,q=k&&!!y.clearcoatRoughnessMap,pe=Qe&&!!y.diffuseRoughnessMap,le=he&&!!y.iridescenceMap,_e=he&&!!y.iridescenceThicknessMap,be=wt&&!!y.sheenColorMap,re=wt&&!!y.sheenRoughnessMap,se=!!y.specularMap,Se=!!y.specularColorMap,L=!!y.specularIntensityMap,oe=je&&!!y.transmissionMap,te=je&&!!y.thicknessMap,Me=!!y.gradientMap,ve=!!y.alphaMap,ye=y.alphaTest>0,Be=!!y.alphaHash,Ze=!!y.extensions;let xe=Bi;y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(xe=t.toneMapping);const Ge=Pe?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Ke={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:z,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:U,batching:W,batchingColor:W&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,outputColorSpace:B===null?t.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:fe,matcap:Te,envMap:ie,envMapMode:ie&&j.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?Ge.length-1:null,envMapSize:Pe?Ge[0].width:null,aoMap:me,lightMap:He,bumpMap:Ye,normalMap:nt,displacementMap:Nt,emissiveMap:vt,normalMapObjectSpace:nt&&y.normalMapType===Aw,normalMapTangentSpace:nt&&y.normalMapType===Eg,packedNormalMap:nt&&y.normalMapType===Eg&&XR(y.normalMap.format),metalnessMap:Kt,roughnessMap:Zt,anisotropy:Ie,anisotropyMap:Ve,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Qe,diffuseRoughnessMap:pe,dispersion:qe,retroreflection:Ue,iridescence:he,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:wt,sheenColorMap:be,sheenRoughnessMap:re,specularMap:se,specularColorMap:Se,specularIntensityMap:L,transmission:je,transmissionMap:oe,thicknessMap:te,gradientMap:Me,opaque:y.transparent===!1&&y.blending===ja&&y.alphaToCoverage===!1,alphaMap:ve,alphaTest:ye,alphaHash:Be,combine:y.combine,mapUv:fe&&m(y.map.channel),aoMapUv:me&&m(y.aoMap.channel),lightMapUv:He&&m(y.lightMap.channel),bumpMapUv:Ye&&m(y.bumpMap.channel),normalMapUv:nt&&m(y.normalMap.channel),displacementMapUv:Nt&&m(y.displacementMap.channel),emissiveMapUv:vt&&m(y.emissiveMap.channel),metalnessMapUv:Kt&&m(y.metalnessMap.channel),roughnessMapUv:Zt&&m(y.roughnessMap.channel),anisotropyMapUv:Ve&&m(y.anisotropyMap.channel),clearcoatMapUv:R&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:le&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(y.sheenRoughnessMap.channel),specularMapUv:se&&m(y.specularMap.channel),specularColorMapUv:Se&&m(y.specularColorMap.channel),specularIntensityMapUv:L&&m(y.specularIntensityMap.channel),transmissionMapUv:oe&&m(y.transmissionMap.channel),thicknessMapUv:te&&m(y.thicknessMap.channel),alphaMapUv:ve&&m(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(nt||Ie),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(fe||ve),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&nt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:de,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:xe,decodeVideoTexture:fe&&y.map.isVideoTexture===!0&&at.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&at.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vi,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ze&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&y.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function M(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(x(b,y),d(b,y),b.push(t.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function d(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function g(y){const b=p[y.type];let P;if(b){const C=gi[b];P=_T.clone(C.uniforms)}else P=y.uniforms;return P}function _(y,b){let P=f.get(b);return P!==void 0?++P.usedTimes:(P=new HR(t,b,y,r),u.push(P),f.set(b,P)),P}function S(y){if(--y.usedTimes===0){const b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),f.delete(y.cacheKey),y.destroy()}}function E(y){l.remove(y)}function w(){l.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:g,acquireProgram:_,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:w}}function qR(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let l=t.get(o);return l===void 0&&(l={},t.set(o,l)),l}function i(o){t.delete(o)}function r(o,l,c){t.get(o)[l]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function YR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function v0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function _0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function l(p,m,v,M,x,d){let g=t[e];return g===void 0?(g={id:p.id,object:p,geometry:m,material:v,materialVariant:o(p),groupOrder:M,renderOrder:p.renderOrder,z:x,group:d},t[e]=g):(g.id=p.id,g.object=p,g.geometry=m,g.material=v,g.materialVariant=o(p),g.groupOrder=M,g.renderOrder=p.renderOrder,g.z=x,g.group=d),e++,g}function c(p,m,v,M,x,d,g){g.reversedDepth===!0&&(x=-x);const _=l(p,m,v,M,x,d);v.transmission>0?i.push(_):v.transparent===!0?r.push(_):n.push(_)}function u(p,m,v,M,x,d){const g=l(p,m,v,M,x,d);v.transmission>0?i.unshift(g):v.transparent===!0?r.unshift(g):n.unshift(g)}function f(p,m){n.length>1&&n.sort(p||YR),i.length>1&&i.sort(m||v0),r.length>1&&r.sort(m||v0)}function h(){for(let p=e,m=t.length;p<m;p++){const v=t[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:c,unshift:u,finish:h,sort:f}}function KR(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new _0,t.set(i,[o])):r>=s.length?(o=new _0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function ZR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new lt};break;case"SpotLight":n={position:new V,direction:new V,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":n={color:new lt,position:new V,halfWidth:new V,halfHeight:new V};break}return t[e.id]=n,n}}}function JR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let QR=0;function eN(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function tN(t){const e=new ZR,n=JR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new V);const r=new V,s=new bt,o=new bt;function l(u){let f=0,h=0,p=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let m=0,v=0,M=0,x=0,d=0,g=0,_=0,S=0,E=0,w=0,y=0,b=0,P=0,C=0;u.sort(eN);for(let O=0,Z=u.length;O<Z;O++){const D=u[O],$=D.color,G=D.intensity,j=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Qr?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=$.r*G,h+=$.g*G,p+=$.b*G;else if(D.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(D.sh.coefficients[U],G);C++}else if(D.isSunLight){const U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,J=n.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[v]=J,i.sunShadowMap[v]=H;const de=X.getViewportCount();for(let Q=0;Q<de;Q++)i.sunShadowMatrix[M+Q]=X.getMatrix(Q),i.sunShadowCascade[M+Q]=X._cascadeData[Q];M+=de,v++}i.sun[m]=U,m++}else if(D.isDirectionalLight){const U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,J=n.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.directionalShadow[x]=J,i.directionalShadowMap[x]=H,i.directionalShadowMatrix[x]=D.shadow.matrix,E++}i.directional[x]=U,x++}else if(D.isSpotLight){const U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy($).multiplyScalar(G),U.distance=j,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,i.spot[g]=U;const X=D.shadow;if(D.map&&(i.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[g]=X.matrix,D.castShadow){const J=n.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.spotShadow[g]=J,i.spotShadowMap[g]=H,y++}g++}else if(D.isRectAreaLight){const U=e.get(D);U.color.copy($).multiplyScalar(G),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=U,_++}else if(D.isPointLight){const U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){const X=D.shadow,J=n.get(D);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,i.pointShadow[d]=J,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=D.shadow.matrix,w++}i.point[d]=U,d++}else if(D.isHemisphereLight){const U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(G),U.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[S]=U,S++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=p;const N=i.hash;(N.sunLength!==m||N.directionalLength!==x||N.pointLength!==d||N.spotLength!==g||N.rectAreaLength!==_||N.hemiLength!==S||N.numSunShadows!==v||N.numDirectionalShadows!==E||N.numPointShadows!==w||N.numSpotShadows!==y||N.numSpotMaps!==b||N.numLightProbes!==C)&&(i.sun.length=m,i.directional.length=x,i.spot.length=g,i.rectArea.length=_,i.point.length=d,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,N.sunLength=m,N.directionalLength=x,N.pointLength=d,N.spotLength=g,N.rectAreaLength=_,N.hemiLength=S,N.numSunShadows=v,N.numDirectionalShadows=E,N.numPointShadows=w,N.numSpotShadows=y,N.numSpotMaps=b,N.numLightProbes=C,i.version=QR++)}function c(u,f){let h=0,p=0,m=0,v=0,M=0,x=0;const d=f.matrixWorldInverse;for(let g=0,_=u.length;g<_;g++){const S=u[g];if(S.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(d),h++}else if(S.isDirectionalLight){const E=i.directional[p];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),p++}else if(S.isSpotLight){const E=i.spot[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),v++}else if(S.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(S.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),M++}else if(S.isPointLight){const E=i.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){const E=i.hemi[x];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(d),x++}}}return{setup:l,setupView:c,state:i}}function y0(t){const e=new tN(t),n=[],i=[],r=[];function s(h){f.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function l(h){i.push(h)}function c(){e.setup(n),r.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function u(h){e.setupView(n,h)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function nN(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new y0(t),e.set(r,[l])):s>=o.length?(l=new y0(t),o.push(l)):l=o[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const iN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rN=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sN=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],aN=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],S0=new bt,Ma=new V,pd=new V;function oN(t,e,n){let i=new Mc;const r=new st,s=new st,o=new Lt,l=new ET,c=new bT,u={},f=n.maxTextureSize,h={[Jr]:Nn,[Nn]:Jr,[vi]:vi},p=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:iN,fragmentShader:rN}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const v=new tn;v.setAttribute("position",new ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new li(v,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let d=this.type;this.render=function(w,y,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===rw&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ul);const P=t.getRenderTarget(),C=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),O=t.state;O.setBlending(zs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const Z=d!==this.type;Z&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach($=>$.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,$=w.length;D<$;D++){const G=w[D],j=G.shadow;if(j===void 0){We("WebGLShadowMap:",G,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const H=j.getFrameExtents();r.multiply(H),s.copy(j.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/H.x),r.x=s.x*H.x,j.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/H.y),r.y=s.y*H.y,j.mapSize.y=s.y));const U=t.state.buffers.depth.getReversed();if(j.camera._reversedDepth=U,j.map===null||Z===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Aa){if(G.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new bi(r.x,r.y,{format:Qr,type:Ti,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),j.map.texture.name=G.name+".shadowMap",j.map.depthTexture=new Js(r.x,r.y,_i),j.map.depthTexture.name=G.name+".shadowMapDepth",j.map.depthTexture.format=Er,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=en,j.map.depthTexture.magFilter=en}else G.isPointLight?(j.map=new Ep(r.x),j.map.depthTexture=new q_(r.x,wi)):(j.map=new bi(r.x,r.y),j.map.depthTexture=new Js(r.x,r.y,wi)),j.map.depthTexture.name=G.name+".shadowMap",j.map.depthTexture.format=Er,this.type===Ul?(j.map.depthTexture.compareFunction=U?B_:O_,j.map.depthTexture.minFilter=Tn,j.map.depthTexture.magFilter=Tn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=en,j.map.depthTexture.magFilter=en);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==r.x||j.map.height!==r.y)&&j.map.setSize(r.x,r.y);const X=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();G.isPointLight!==!0&&j.updateMatrices(G,b);const J=j.camera.layers.mask&4294967294?j.camera.layers:b.layers;for(let de=0;de<X;de++){const Q=j.getCamera(de);if(G.isPointLight){const z=j.camera,ce=j.matrix,ue=G.distance||z.far;ue!==z.far&&(z.far=ue,z.updateProjectionMatrix()),Ma.setFromMatrixPosition(G.matrixWorld),z.position.copy(Ma),pd.copy(z.position),pd.add(sN[de]),z.up.copy(aN[de]),z.lookAt(pd),z.updateMatrixWorld(),ce.makeTranslation(-Ma.x,-Ma.y,-Ma.z),S0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j._frustum.setFromProjectionMatrix(S0,z.coordinateSystem,z.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)t.setRenderTarget(j.map,de),t.clear();else{de===0&&(t.setRenderTarget(j.map),t.clear());const z=j.getViewport(de);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),O.viewport(o)}i=j.getFrustum(de),S(y,b,Q,G,J,this.type)}j.isPointLightShadow!==!0&&this.type===Aa&&g(j,b),j.needsUpdate=!1}d=this.type,x.needsUpdate=!1,t.setRenderTarget(P,C,N)};function g(w,y){const b=e.update(M);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new bi(r.x,r.y,{format:Qr,type:Ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(y,null,b,p,M,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(y,null,b,m,M,null)}function _(w,y,b,P){let C=null;const N=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?c:l,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const O=C.uuid,Z=y.uuid;let D=u[O];D===void 0&&(D={},u[O]=D);let $=D[Z];$===void 0&&($=C.clone(),D[Z]=$,y.addEventListener("dispose",E)),C=$}if(C.visible=y.visible,C.wireframe=y.wireframe,P===Aa?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:h[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const O=t.properties.get(C);O.light=b}return C}function S(w,y,b,P,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Aa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const D=e.update(w),$=w.material;if(Array.isArray($)){const G=D.groups;for(let j=0,H=G.length;j<H;j++){const U=G[j],X=$[U.materialIndex];if(X&&X.visible){const J=_(w,X,P,N);w.onBeforeShadow(t,w,y,b,D,J,U),t.renderBufferDirect(b,null,D,J,w,U),w.onAfterShadow(t,w,y,b,D,J,U)}}}else if($.visible){const G=_(w,$,P,N);w.onBeforeShadow(t,w,y,b,D,G,null),t.renderBufferDirect(b,null,D,G,w,null),w.onAfterShadow(t,w,y,b,D,G,null)}}const Z=w.children;for(let D=0,$=Z.length;D<$;D++)S(Z[D],y,b,P,C,N)}function E(w){w.target.removeEventListener("dispose",E);for(const b in u){const P=u[b],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function lN(t,e){function n(){let L=!1;const oe=new Lt;let te=null;const Me=new Lt(0,0,0,0);return{setMask:function(ve){te!==ve&&!L&&(t.colorMask(ve,ve,ve,ve),te=ve)},setLocked:function(ve){L=ve},setClear:function(ve,ye,Be,Ze,xe){xe===!0&&(ve*=Ze,ye*=Ze,Be*=Ze),oe.set(ve,ye,Be,Ze),Me.equals(oe)===!1&&(t.clearColor(ve,ye,Be,Ze),Me.copy(oe))},reset:function(){L=!1,te=null,Me.set(-1,0,0,0)}}}function i(){let L=!1,oe=!1,te=null,Me=null,ve=null;return{setReversed:function(ye){if(oe!==ye){const Be=e.get("EXT_clip_control");ye?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),oe=ye;const Ze=ve;ve=null,this.setClear(Ze)}},getReversed:function(){return oe},setTest:function(ye){ye?ae(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(ye){te!==ye&&!L&&(t.depthMask(ye),te=ye)},setFunc:function(ye){if(oe&&(ye=Ow[ye]),Me!==ye){switch(ye){case hf:t.depthFunc(t.NEVER);break;case pf:t.depthFunc(t.ALWAYS);break;case mf:t.depthFunc(t.LESS);break;case ao:t.depthFunc(t.LEQUAL);break;case gf:t.depthFunc(t.EQUAL);break;case xf:t.depthFunc(t.GEQUAL);break;case vf:t.depthFunc(t.GREATER);break;case _f:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Me=ye}},setLocked:function(ye){L=ye},setClear:function(ye){ve!==ye&&(ve=ye,oe&&(ye=1-ye),t.clearDepth(ye))},reset:function(){L=!1,te=null,Me=null,ve=null,oe=!1}}}function r(){let L=!1,oe=null,te=null,Me=null,ve=null,ye=null,Be=null,Ze=null,xe=null;return{setTest:function(Ge){L||(Ge?ae(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(Ge){oe!==Ge&&!L&&(t.stencilMask(Ge),oe=Ge)},setFunc:function(Ge,Ke,Ae){(te!==Ge||Me!==Ke||ve!==Ae)&&(t.stencilFunc(Ge,Ke,Ae),te=Ge,Me=Ke,ve=Ae)},setOp:function(Ge,Ke,Ae){(ye!==Ge||Be!==Ke||Ze!==Ae)&&(t.stencilOp(Ge,Ke,Ae),ye=Ge,Be=Ke,Ze=Ae)},setLocked:function(Ge){L=Ge},setClear:function(Ge){xe!==Ge&&(t.clearStencil(Ge),xe=Ge)},reset:function(){L=!1,oe=null,te=null,Me=null,ve=null,ye=null,Be=null,Ze=null,xe=null}}}const s=new n,o=new i,l=new r;let c={};const u=new WeakMap;let f={},h={},p={},m=new WeakMap,v=[],M=null,x=!1,d=null,g=null,_=null,S=null,E=null,w=null,y=null,b=new lt(0,0,0),P=0,C=!1,N=null,O=null,Z=null,D=null,$=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,H=0;const U=t.getParameter(t.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),j=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),j=H>=2);let X=null,J={};const de=t.getParameter(t.SCISSOR_BOX),Q=t.getParameter(t.VIEWPORT),z=new Lt().fromArray(de),ce=new Lt().fromArray(Q);function ue(L,oe,te,Me){const ve=new Uint8Array(4),ye=t.createTexture();t.bindTexture(L,ye),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Be=0;Be<te;Be++)L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?t.texImage3D(oe,0,t.RGBA,1,1,Me,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(oe+Be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return ye}const B={};B[t.TEXTURE_2D]=ue(t.TEXTURE_2D,t.TEXTURE_2D,1),B[t.TEXTURE_CUBE_MAP]=ue(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[t.TEXTURE_2D_ARRAY]=ue(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),B[t.TEXTURE_3D]=ue(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ae(t.DEPTH_TEST),o.setFunc(ao),Ye(!1),nt(_g),ae(t.CULL_FACE),me(zs);function ae(L){f[L]!==!0&&(t.enable(L),f[L]=!0)}function Ne(L){f[L]!==!1&&(t.disable(L),f[L]=!1)}function W(L,oe){return p[L]!==oe?(t.bindFramebuffer(L,oe),p[L]=oe,L===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=oe),L===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=oe),!0):!1}function fe(L,oe){let te=v,Me=!1;if(L){te=m.get(oe),te===void 0&&(te=[],m.set(oe,te));const ve=L.textures;if(te.length!==ve.length||te[0]!==t.COLOR_ATTACHMENT0){for(let ye=0,Be=ve.length;ye<Be;ye++)te[ye]=t.COLOR_ATTACHMENT0+ye;te.length=ve.length,Me=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Me=!0);Me&&t.drawBuffers(te)}function Te(L){return M!==L?(t.useProgram(L),M=L,!0):!1}const ie={[vs]:t.FUNC_ADD,[aw]:t.FUNC_SUBTRACT,[ow]:t.FUNC_REVERSE_SUBTRACT};ie[lw]=t.MIN,ie[cw]=t.MAX;const Pe={[uw]:t.ZERO,[dw]:t.ONE,[fw]:t.SRC_COLOR,[y_]:t.SRC_ALPHA,[vw]:t.SRC_ALPHA_SATURATE,[gw]:t.DST_COLOR,[pw]:t.DST_ALPHA,[hw]:t.ONE_MINUS_SRC_COLOR,[S_]:t.ONE_MINUS_SRC_ALPHA,[xw]:t.ONE_MINUS_DST_COLOR,[mw]:t.ONE_MINUS_DST_ALPHA,[_w]:t.CONSTANT_COLOR,[yw]:t.ONE_MINUS_CONSTANT_COLOR,[Sw]:t.CONSTANT_ALPHA,[Mw]:t.ONE_MINUS_CONSTANT_ALPHA};function me(L,oe,te,Me,ve,ye,Be,Ze,xe,Ge){if(L===zs){x===!0&&(Ne(t.BLEND),x=!1);return}if(x===!1&&(ae(t.BLEND),x=!0),L!==sw){if(L!==d||Ge!==C){if((g!==vs||E!==vs)&&(t.blendEquation(t.FUNC_ADD),g=vs,E=vs),Ge)switch(L){case ja:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case yg:t.blendFunc(t.ONE,t.ONE);break;case Sg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Mg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:dt("WebGLState: Invalid blending: ",L);break}else switch(L){case ja:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case yg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Sg:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mg:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",L);break}_=null,S=null,w=null,y=null,b.set(0,0,0),P=0,d=L,C=Ge}return}ve=ve||oe,ye=ye||te,Be=Be||Me,(oe!==g||ve!==E)&&(t.blendEquationSeparate(ie[oe],ie[ve]),g=oe,E=ve),(te!==_||Me!==S||ye!==w||Be!==y)&&(t.blendFuncSeparate(Pe[te],Pe[Me],Pe[ye],Pe[Be]),_=te,S=Me,w=ye,y=Be),(Ze.equals(b)===!1||xe!==P)&&(t.blendColor(Ze.r,Ze.g,Ze.b,xe),b.copy(Ze),P=xe),d=L,C=!1}function He(L,oe){L.side===vi?Ne(t.CULL_FACE):ae(t.CULL_FACE);let te=L.side===Nn;oe&&(te=!te),Ye(te),L.blending===ja&&L.transparent===!1?me(zs):me(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const Me=L.stencilWrite;l.setTest(Me),Me&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),vt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){N!==L&&(L?t.frontFace(t.CW):t.frontFace(t.CCW),N=L)}function nt(L){L!==nw?(ae(t.CULL_FACE),L!==O&&(L===_g?t.cullFace(t.BACK):L===iw?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),O=L}function Nt(L){L!==Z&&(j&&t.lineWidth(L),Z=L)}function vt(L,oe,te){L?(ae(t.POLYGON_OFFSET_FILL),(D!==oe||$!==te)&&(D=oe,$=te,o.getReversed()&&(oe=-oe,te=-te),t.polygonOffset(oe,te))):Ne(t.POLYGON_OFFSET_FILL)}function Kt(L){L?ae(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function Zt(L){L===void 0&&(L=t.TEXTURE0+G-1),X!==L&&(t.activeTexture(L),X=L)}function Ie(L,oe,te){te===void 0&&(X===null?te=t.TEXTURE0+G-1:te=X);let Me=J[te];Me===void 0&&(Me={type:void 0,texture:void 0},J[te]=Me),(Me.type!==L||Me.texture!==oe)&&(X!==te&&(t.activeTexture(te),X=te),t.bindTexture(L,oe||B[L]),Me.type=L,Me.texture=oe)}function k(){const L=J[X];L!==void 0&&L.type!==void 0&&(t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Qe(){try{t.compressedTexImage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function qe(){try{t.compressedTexImage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function Ue(){try{t.texSubImage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function he(){try{t.texSubImage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function wt(){try{t.compressedTexSubImage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function je(){try{t.compressedTexSubImage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function Ve(){try{t.texStorage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function R(){try{t.texStorage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function T(){try{t.texImage2D(...arguments)}catch(L){dt("WebGLState:",L)}}function q(){try{t.texImage3D(...arguments)}catch(L){dt("WebGLState:",L)}}function pe(L){return h[L]!==void 0?h[L]:t.getParameter(L)}function le(L,oe){h[L]!==oe&&(t.pixelStorei(L,oe),h[L]=oe)}function _e(L){z.equals(L)===!1&&(t.scissor(L.x,L.y,L.z,L.w),z.copy(L))}function be(L){ce.equals(L)===!1&&(t.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function re(L,oe){let te=u.get(oe);te===void 0&&(te=new WeakMap,u.set(oe,te));let Me=te.get(L);Me===void 0&&(Me=t.getUniformBlockIndex(oe,L.name),t.uniformBlockBinding(oe,Me,Me),te.set(L,Me))}function se(L,oe,te){const ve=u.get(oe).get(L);c[ve]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,te),c[ve]=te)}function Se(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},h={},X=null,J={},p={},c={},m=new WeakMap,v=[],M=null,x=!1,d=null,g=null,_=null,S=null,E=null,w=null,y=null,b=new lt(0,0,0),P=0,C=!1,N=null,O=null,Z=null,D=null,$=null,z.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:ae,disable:Ne,bindFramebuffer:W,drawBuffers:fe,useProgram:Te,setBlending:me,setMaterial:He,setFlipSided:Ye,setCullFace:nt,setLineWidth:Nt,setPolygonOffset:vt,setScissorTest:Kt,activeTexture:Zt,bindTexture:Ie,unbindTexture:k,compressedTexImage2D:Qe,compressedTexImage3D:qe,texImage2D:T,texImage3D:q,pixelStorei:le,getParameter:pe,updateUBOMapping:re,uniformBlockBinding:se,texStorage2D:Ve,texStorage3D:R,texSubImage2D:Ue,texSubImage3D:he,compressedTexSubImage2D:wt,compressedTexSubImage3D:je,scissor:_e,viewport:be,reset:Se}}function cN(t,e,n,i,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new st,f=new WeakMap,h=new Set;let p;const m=new WeakMap,v=new Set,M=new FinalizationRegistry(R=>v.delete(R));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,T){return x?new OffscreenCanvas(R,T):Sc("canvas")}function g(R,T,q){let pe=1;const le=Ve(R);if((le.width>q||le.height>q)&&(pe=q/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const _e=Math.floor(pe*le.width),be=Math.floor(pe*le.height);p===void 0&&(p=d(_e,be));const re=T?d(_e,be):p;return re.width=_e,re.height=be,re.getContext("2d").drawImage(R,0,0,_e,be),We("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+be+")."),re}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),R;return R}function _(R){return R.generateMipmaps}function S(R){t.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(R,T,q,pe,le,_e=!1){if(R!==null){if(t[R]!==void 0)return t[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;pe&&(be=e.get("EXT_texture_norm16"),be||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===t.RED&&(q===t.FLOAT&&(re=t.R32F),q===t.HALF_FLOAT&&(re=t.R16F),q===t.UNSIGNED_BYTE&&(re=t.R8),q===t.UNSIGNED_SHORT&&be&&(re=be.R16_EXT),q===t.SHORT&&be&&(re=be.R16_SNORM_EXT)),T===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(re=t.R8UI),q===t.UNSIGNED_SHORT&&(re=t.R16UI),q===t.UNSIGNED_INT&&(re=t.R32UI),q===t.BYTE&&(re=t.R8I),q===t.SHORT&&(re=t.R16I),q===t.INT&&(re=t.R32I)),T===t.RG&&(q===t.FLOAT&&(re=t.RG32F),q===t.HALF_FLOAT&&(re=t.RG16F),q===t.UNSIGNED_BYTE&&(re=t.RG8),q===t.UNSIGNED_SHORT&&be&&(re=be.RG16_EXT),q===t.SHORT&&be&&(re=be.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(re=t.RG8UI),q===t.UNSIGNED_SHORT&&(re=t.RG16UI),q===t.UNSIGNED_INT&&(re=t.RG32UI),q===t.BYTE&&(re=t.RG8I),q===t.SHORT&&(re=t.RG16I),q===t.INT&&(re=t.RG32I)),T===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(re=t.RGB8UI),q===t.UNSIGNED_SHORT&&(re=t.RGB16UI),q===t.UNSIGNED_INT&&(re=t.RGB32UI),q===t.BYTE&&(re=t.RGB8I),q===t.SHORT&&(re=t.RGB16I),q===t.INT&&(re=t.RGB32I)),T===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(re=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(re=t.RGBA16UI),q===t.UNSIGNED_INT&&(re=t.RGBA32UI),q===t.BYTE&&(re=t.RGBA8I),q===t.SHORT&&(re=t.RGBA16I),q===t.INT&&(re=t.RGBA32I)),T===t.RGB&&(q===t.UNSIGNED_SHORT&&be&&(re=be.RGB16_EXT),q===t.SHORT&&be&&(re=be.RGB16_SNORM_EXT),q===t.UNSIGNED_INT_5_9_9_9_REV&&(re=t.RGB9_E5),q===t.UNSIGNED_INT_10F_11F_11F_REV&&(re=t.R11F_G11F_B10F)),T===t.RGBA){const se=_e?_c:at.getTransfer(le);q===t.FLOAT&&(re=t.RGBA32F),q===t.HALF_FLOAT&&(re=t.RGBA16F),q===t.UNSIGNED_BYTE&&(re=se===pt?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT&&be&&(re=be.RGBA16_EXT),q===t.SHORT&&be&&(re=be.RGBA16_SNORM_EXT),q===t.UNSIGNED_SHORT_4_4_4_4&&(re=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(re=t.RGB5_A1)}return(re===t.R16F||re===t.R32F||re===t.RG16F||re===t.RG32F||re===t.RGBA16F||re===t.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(R,T){let q;return R?T===null||T===wi||T===Zs?q=t.DEPTH24_STENCIL8:T===_i?q=t.DEPTH32F_STENCIL8:T===lo&&(q=t.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===Zs?q=t.DEPTH_COMPONENT24:T===_i?q=t.DEPTH_COMPONENT32F:T===lo&&(q=t.DEPTH_COMPONENT16),q}function b(R,T){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==Tn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function P(R){const T=new WeakRef(R);i.get(R).__ref=T,v.add(T),M.register(R,T,T)}function C(R){const T=i.get(R).__ref;T!==void 0&&(v.delete(T),M.unregister(T))}function N(R){Z(R.target)}function O(R){D(R.target)}function Z(R){R.removeEventListener("dispose",N),C(R),G(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&h.delete(R)}function D(R){R.removeEventListener("dispose",O),C(R),H(R)}function $(){for(const R of v){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):Z(T))}v.clear(),h.clear()}function G(R){const T=i.get(R);if(T.__webglInit===void 0)return;const q=R.source,pe=m.get(q);if(pe){const le=pe[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&j(R),Object.keys(pe).length===0&&m.delete(q)}i.remove(R)}function j(R){const T=i.get(R);t.deleteTexture(T.__webglTexture);const q=R.source,pe=m.get(q);delete pe[T.__cacheKey],o.memory.textures--}function H(R){const T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const q=R.depthTexture;if(q&&q.renderTarget===R&&Z(q),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let _e=0;_e<T.__webglFramebuffer[le].length;_e++)t.deleteFramebuffer(T.__webglFramebuffer[le][_e]);else t.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)t.deleteFramebuffer(T.__webglFramebuffer[le]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const pe=R.textures;for(let le=0,_e=pe.length;le<_e;le++){const be=i.get(pe[le]);be.__webglTexture&&(t.deleteTexture(be.__webglTexture),o.memory.textures--),i.remove(pe[le])}i.remove(R)}let U=0;function X(){U=0}function J(){return U}function de(R){U=R}function Q(){const R=U;return R>=r.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),U+=1,R}function z(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ce(R,T){const q=i.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){const pe=R.image;if(pe===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{He(q,R,T);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+T)}function ue(R,T){const q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){He(q,R,T);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+T)}function B(R,T){const q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){He(q,R,T);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+T)}function ae(R,T){const q=i.get(R);if(R.version>0&&q.__version!==R.version){Ye(q,R,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+T)}const Ne={[yf]:t.REPEAT,[Fi]:t.CLAMP_TO_EDGE,[Sf]:t.MIRRORED_REPEAT},W={[en]:t.NEAREST,[ww]:t.NEAREST_MIPMAP_NEAREST,[$o]:t.NEAREST_MIPMAP_LINEAR,[Tn]:t.LINEAR,[ju]:t.LINEAR_MIPMAP_NEAREST,[dr]:t.LINEAR_MIPMAP_LINEAR},fe={[Rw]:t.NEVER,[z_]:t.ALWAYS,[Nw]:t.LESS,[O_]:t.LEQUAL,[Pw]:t.EQUAL,[B_]:t.GEQUAL,[Lw]:t.GREATER,[Iw]:t.NOTEQUAL};function Te(R,T){if(T.type===_i&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Tn||T.magFilter===ju||T.magFilter===$o||T.magFilter===dr||T.minFilter===Tn||T.minFilter===ju||T.minFilter===$o||T.minFilter===dr)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,Ne[T.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,Ne[T.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,Ne[T.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,W[T.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,W[T.minFilter]),T.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,fe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==$o&&T.minFilter!==dr||T.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ie(R,T){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",N),P(T));const pe=T.source;let le=m.get(pe);le===void 0&&(le={},m.set(pe,le));const _e=z(T);if(_e!==R.__cacheKey){le[_e]===void 0&&(le[_e]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,q=!0),le[_e].usedTimes++;const be=le[R.__cacheKey];be!==void 0&&(le[R.__cacheKey].usedTimes--,be.usedTimes===0&&j(T)),R.__cacheKey=_e,R.__webglTexture=le[_e].texture}return q}function Pe(R,T,q){return Math.floor(Math.floor(R/q)/T)}function me(R,T,q,pe){const _e=R.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,q,pe,T.data);else{_e.sort((L,oe)=>L.start-oe.start);let be=0;for(let L=1;L<_e.length;L++){const oe=_e[be],te=_e[L],Me=oe.start+oe.count,ve=Pe(te.start,T.width,4),ye=Pe(oe.start,T.width,4);te.start<=Me+1&&ve===ye&&Pe(te.start+te.count-1,T.width,4)===ve?oe.count=Math.max(oe.count,te.start+te.count-oe.start):(++be,_e[be]=te)}_e.length=be+1;const re=n.getParameter(t.UNPACK_ROW_LENGTH),se=n.getParameter(t.UNPACK_SKIP_PIXELS),Se=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let L=0,oe=_e.length;L<oe;L++){const te=_e[L],Me=Math.floor(te.start/4),ve=Math.ceil(te.count/4),ye=Me%T.width,Be=Math.floor(Me/T.width),Ze=ve,xe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(t.UNPACK_SKIP_ROWS,Be),n.texSubImage2D(t.TEXTURE_2D,0,ye,Be,Ze,xe,q,pe,T.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,re),n.pixelStorei(t.UNPACK_SKIP_PIXELS,se),n.pixelStorei(t.UNPACK_SKIP_ROWS,Se)}}function He(R,T,q){let pe=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=t.TEXTURE_3D);const le=ie(R,T),_e=T.source;n.bindTexture(pe,R.__webglTexture,t.TEXTURE0+q);const be=i.get(_e);if(_e.version!==be.__version||le===!0){if(n.activeTexture(t.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const xe=at.getPrimaries(at.workingColorSpace),Ge=T.colorSpace===lr?null:at.getPrimaries(T.colorSpace),Ke=T.colorSpace===lr||xe===Ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let se=g(T.image,!1,r.maxTextureSize);se=je(T,se);const Se=s.convert(T.format,T.colorSpace),L=s.convert(T.type);let oe=w(T.internalFormat,Se,L,T.normalized,T.colorSpace,T.isVideoTexture);Te(pe,T);let te;const Me=T.mipmaps,ve=T.isVideoTexture!==!0,ye=be.__version===void 0||le===!0,Be=_e.dataReady,Ze=b(T,se);if(T.isDepthTexture)oe=y(T.format===fr,T.type),ye&&(ve?n.texStorage2D(t.TEXTURE_2D,1,oe,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,oe,se.width,se.height,0,Se,L,null));else if(T.isDataTexture)if(Me.length>0){ve&&ye&&n.texStorage2D(t.TEXTURE_2D,Ze,oe,Me[0].width,Me[0].height);for(let xe=0,Ge=Me.length;xe<Ge;xe++)te=Me[xe],ve?Be&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,te.width,te.height,Se,L,te.data):n.texImage2D(t.TEXTURE_2D,xe,oe,te.width,te.height,0,Se,L,te.data);T.generateMipmaps=!1}else ve?(ye&&n.texStorage2D(t.TEXTURE_2D,Ze,oe,se.width,se.height),Be&&me(T,se,Se,L)):n.texImage2D(t.TEXTURE_2D,0,oe,se.width,se.height,0,Se,L,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ze,oe,Me[0].width,Me[0].height,se.depth);for(let xe=0,Ge=Me.length;xe<Ge;xe++)if(te=Me[xe],T.format!==yi)if(Se!==null)if(ve){if(Be)if(T.layerUpdates.size>0){const Ke=e0(te.width,te.height,T.format,T.type);for(const Ae of T.layerUpdates){const ht=te.data.subarray(Ae*Ke/te.data.BYTES_PER_ELEMENT,(Ae+1)*Ke/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,Ae,te.width,te.height,1,Se,ht)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,te.width,te.height,se.depth,Se,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xe,oe,te.width,te.height,se.depth,0,te.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Be&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,xe,0,0,0,te.width,te.height,se.depth,Se,L,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,xe,oe,te.width,te.height,se.depth,0,Se,L,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&ye&&n.texStorage2D(t.TEXTURE_2D,Ze,oe,Me[0].width,Me[0].height);for(let xe=0,Ge=Me.length;xe<Ge;xe++)te=Me[xe],T.format!==yi?Se!==null?ve?Be&&n.compressedTexSubImage2D(t.TEXTURE_2D,xe,0,0,te.width,te.height,Se,te.data):n.compressedTexImage2D(t.TEXTURE_2D,xe,oe,te.width,te.height,0,te.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Be&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,te.width,te.height,Se,L,te.data):n.texImage2D(t.TEXTURE_2D,xe,oe,te.width,te.height,0,Se,L,te.data)}else if(T.isDataArrayTexture)if(ve){if(ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ze,oe,se.width,se.height,se.depth),Be)if(T.layerUpdates.size>0){const xe=e0(se.width,se.height,T.format,T.type);for(const Ge of T.layerUpdates){const Ke=se.data.subarray(Ge*xe/se.data.BYTES_PER_ELEMENT,(Ge+1)*xe/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ge,se.width,se.height,1,Se,L,Ke)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Se,L,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,oe,se.width,se.height,se.depth,0,Se,L,se.data);else if(T.isData3DTexture)ve?(ye&&n.texStorage3D(t.TEXTURE_3D,Ze,oe,se.width,se.height,se.depth),Be&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Se,L,se.data)):n.texImage3D(t.TEXTURE_3D,0,oe,se.width,se.height,se.depth,0,Se,L,se.data);else if(T.isFramebufferTexture){if(ye)if(ve)n.texStorage2D(t.TEXTURE_2D,Ze,oe,se.width,se.height);else{let xe=se.width,Ge=se.height;for(let Ke=0;Ke<Ze;Ke++)n.texImage2D(t.TEXTURE_2D,Ke,oe,xe,Ge,0,Se,L,null),xe>>=1,Ge>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const xe=t.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),se.parentNode!==xe){xe.appendChild(se),h.add(T),xe.onpaint=Ge=>{const Ke=Ge.changedElements;for(const Ae of h)Ke.includes(Ae.image)&&(Ae.needsUpdate=!0)},xe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,se);else{const Ke=t.RGBA,Ae=t.RGBA,ht=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ke,Ae,ht,se)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Me.length>0){if(ve&&ye){const xe=Ve(Me[0]);n.texStorage2D(t.TEXTURE_2D,Ze,oe,xe.width,xe.height)}for(let xe=0,Ge=Me.length;xe<Ge;xe++)te=Me[xe],ve?Be&&n.texSubImage2D(t.TEXTURE_2D,xe,0,0,Se,L,te):n.texImage2D(t.TEXTURE_2D,xe,oe,Se,L,te);T.generateMipmaps=!1}else if(ve){if(ye){const xe=Ve(se);n.texStorage2D(t.TEXTURE_2D,Ze,oe,xe.width,xe.height)}Be&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Se,L,se)}else n.texImage2D(t.TEXTURE_2D,0,oe,Se,L,se);_(T)&&T.mipmapsAutoUpdate===!0&&S(pe),be.__version=_e.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ye(R,T,q){if(T.image.length!==6)return;const pe=ie(R,T),le=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+q);const _e=i.get(le);if(le.version!==_e.__version||pe===!0){n.activeTexture(t.TEXTURE0+q);const be=at.getPrimaries(at.workingColorSpace),re=T.colorSpace===lr?null:at.getPrimaries(T.colorSpace),se=T.colorSpace===lr||be===re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const Se=T.isCompressedTexture||T.image[0].isCompressedTexture,L=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let Ae=0;Ae<6;Ae++)!Se&&!L?oe[Ae]=g(T.image[Ae],!0,r.maxCubemapSize):oe[Ae]=L?T.image[Ae].image:T.image[Ae],oe[Ae]=je(T,oe[Ae]);const te=oe[0],Me=s.convert(T.format,T.colorSpace),ve=s.convert(T.type);let ye=w(T.internalFormat,Me,ve,T.normalized,T.colorSpace);const Be=T.isVideoTexture!==!0,Ze=_e.__version===void 0||pe===!0,xe=le.dataReady;let Ge=b(T,te);Te(t.TEXTURE_CUBE_MAP,T);let Ke;if(T.isDepthTexture){if(ye=y(T.format===fr,T.type),Ze)if(Be)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ye,te.width,te.height);else for(let Ae=0;Ae<6;Ae++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,te.width,te.height,0,Me,ve,null)}else if(Se){Be&&Ze&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ge,ye,te.width,te.height);for(let Ae=0;Ae<6;Ae++){Ke=oe[Ae].mipmaps;for(let ht=0;ht<Ke.length;ht++){const Vt=Ke[ht];T.format!==yi?Me!==null?Be?xe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Vt.width,Vt.height,Me,Vt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,ye,Vt.width,Vt.height,0,Vt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Vt.width,Vt.height,Me,ve,Vt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,ye,Vt.width,Vt.height,0,Me,ve,Vt.data)}}}else{if(Ke=T.mipmaps,Be&&Ze){Ke.length>0&&Ge++;const Ae=Ve(oe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ge,ye,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(L){Be?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,oe[Ae].width,oe[Ae].height,Me,ve,oe[Ae].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,oe[Ae].width,oe[Ae].height,0,Me,ve,oe[Ae].data);for(let ht=0;ht<Ke.length;ht++){const $i=Ke[ht].image[Ae].image;Be?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,$i.width,$i.height,Me,ve,$i.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,ye,$i.width,$i.height,0,Me,ve,$i.data)}}else{Be?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Me,ve,oe[Ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ye,Me,ve,oe[Ae]);for(let ht=0;ht<Ke.length;ht++){const Vt=Ke[ht];Be?xe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,Me,ve,Vt.image[Ae]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,ye,Me,ve,Vt.image[Ae])}}}_(T)&&T.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),_e.__version=le.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function nt(R,T,q,pe,le,_e){const be=s.convert(q.format,q.colorSpace),re=s.convert(q.type),se=w(q.internalFormat,be,re,q.normalized,q.colorSpace),Se=i.get(T),L=i.get(q);if(L.__renderTarget=T,!Se.__hasExternalTextures){const oe=Math.max(1,T.width>>_e),te=Math.max(1,T.height>>_e);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,_e,se,oe,te,T.depth,0,be,re,null):n.texImage2D(le,_e,se,oe,te,0,be,re,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),he(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,le,L.__webglTexture,0,Ue(T)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,pe,le,L.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Nt(R,T,q){if(t.bindRenderbuffer(t.RENDERBUFFER,R),T.depthBuffer){const pe=T.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,_e=y(T.stencilBuffer,le),be=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;he(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ue(T),_e,T.width,T.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ue(T),_e,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,_e,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,be,t.RENDERBUFFER,R)}else{const pe=T.textures;for(let le=0;le<pe.length;le++){const _e=pe[le],be=s.convert(_e.format,_e.colorSpace),re=s.convert(_e.type),se=w(_e.internalFormat,be,re,_e.normalized,_e.colorSpace);he(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ue(T),se,T.width,T.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ue(T),se,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,se,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function vt(R,T,q){const pe=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(T.depthTexture);le.__renderTarget=T;const _e=pe?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),pe?ae(T.depthTexture,0):ce(T.depthTexture,0);const be=le.__webglTexture,re=Ue(T),se=pe?t.TEXTURE_CUBE_MAP_POSITIVE_X+q:t.TEXTURE_2D,Se=T.depthTexture.format===fr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Er)he(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Se,se,be,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,Se,se,be,0);else if(T.depthTexture.format===fr)he(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Se,se,be,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,Se,se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(R){const T=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const pe=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=pe}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let pe=0;pe<6;pe++)vt(T.__webglFramebuffer[pe],R,pe);else R.texture.mipmaps.length>0?vt(T.__webglFramebuffer[0],R,0):vt(T.__webglFramebuffer,R,0);else if(q){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=t.createRenderbuffer(),Nt(T.__webglDepthbuffer[pe],R,!1);else{const le=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[pe];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Nt(T.__webglDepthbuffer,R,!1);else{const le=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Zt(R,T,q){const pe=i.get(R);T!==void 0&&nt(pe.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&Kt(R)}function Ie(R){const T=R.texture,q=i.get(R),pe=i.get(T);R.addEventListener("dispose",O),P(R);const le=R.textures,_e=R.isWebGLCubeRenderTarget===!0,be=le.length>1;if(be||(pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture()),pe.__version=T.version,o.memory.textures++),_e){q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){q.__webglFramebuffer[re]=[];for(let se=0;se<T.mipmaps.length;se++)q.__webglFramebuffer[re][se]=t.createFramebuffer()}else q.__webglFramebuffer[re]=t.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)q.__webglFramebuffer[re]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(be)for(let re=0,se=le.length;re<se;re++){const Se=i.get(le[re]);Se.__webglTexture===void 0&&(Se.__webglTexture=t.createTexture(),o.memory.textures++)}if(R.samples>0&&he(R)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let re=0;re<le.length;re++){const se=le[re];q.__webglColorRenderbuffer[re]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[re]);const Se=s.convert(se.format,se.colorSpace),L=s.convert(se.type),oe=w(se.internalFormat,Se,L,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),te=Ue(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,oe,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,q.__webglColorRenderbuffer[re])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),Nt(q.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,pe.__webglTexture),Te(t.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)nt(q.__webglFramebuffer[re][se],R,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else nt(q.__webglFramebuffer[re],R,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(T)?S(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(be){for(let re=0,se=le.length;re<se;re++){const Se=le[re],L=i.get(Se);let oe=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,L.__webglTexture),Te(oe,Se),nt(q.__webglFramebuffer,R,Se,t.COLOR_ATTACHMENT0+re,oe,0),_(Se)&&S(oe)}n.unbindTexture()}else{let re=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,pe.__webglTexture),Te(re,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)nt(q.__webglFramebuffer[se],R,T,t.COLOR_ATTACHMENT0,re,se);else nt(q.__webglFramebuffer,R,T,t.COLOR_ATTACHMENT0,re,0);_(T)?S(re):T.mipmaps.length>0&&t.texParameteri(re,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Kt(R)}function k(R){const T=R.textures;for(let q=0,pe=T.length;q<pe;q++){const le=T[q];if(_(le)&&le.mipmapsAutoUpdate===!0){const _e=E(R),be=i.get(le).__webglTexture;n.bindTexture(_e,be),S(_e),n.unbindTexture()}}}const Qe=[];function qe(R){if(R.samples>0){if(he(R)===!1){const T=R.textures,q=R.width,pe=R.height;let le=t.COLOR_BUFFER_BIT;const _e=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,be=i.get(R),re=T.length>1;if(re)for(let Se=0;Se<T.length;Se++)n.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),re){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);const L=i.get(T[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,L,0)}t.blitFramebuffer(0,0,q,pe,0,0,q,pe,le,t.NEAREST),c===!0&&(Qe.length=0,Qe.push(t.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qe.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Qe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),re)for(let Se=0;Se<T.length;Se++){n.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);const L=i.get(T[Se]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,L,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const T=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Ue(R){return Math.min(r.maxSamples,R.samples)}function he(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(R){const T=o.render.frame;f.get(R)!==T&&(f.set(R,T),R.update())}function je(R,T){const q=R.colorSpace,pe=R.format,le=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==vc&&q!==lr&&(at.getTransfer(q)===pt?(pe!==yi||le!==Wn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",q)),T}function Ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Q,this.resetTextureUnits=X,this.getTextureUnits=J,this.setTextureUnits=de,this.setTexture2D=ce,this.setTexture2DArray=ue,this.setTexture3D=B,this.setTextureCube=ae,this.rebindTextures=Zt,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=he,this.dispose=$}function uN(t,e){function n(i,r=lr){let s;const o=at.getTransfer(r);if(i===Wn)return t.UNSIGNED_BYTE;if(i===up)return t.UNSIGNED_SHORT_4_4_4_4;if(i===dp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===I_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===D_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===P_)return t.BYTE;if(i===L_)return t.SHORT;if(i===lo)return t.UNSIGNED_SHORT;if(i===cp)return t.INT;if(i===wi)return t.UNSIGNED_INT;if(i===_i)return t.FLOAT;if(i===Ti)return t.HALF_FLOAT;if(i===U_)return t.ALPHA;if(i===k_)return t.RGB;if(i===yi)return t.RGBA;if(i===Er)return t.DEPTH_COMPONENT;if(i===fr)return t.DEPTH_STENCIL;if(i===F_)return t.RED;if(i===fp)return t.RED_INTEGER;if(i===Qr)return t.RG;if(i===hp)return t.RG_INTEGER;if(i===pp)return t.RGBA_INTEGER;if(i===kl||i===Fl||i===Ol||i===Bl)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===kl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===kl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mf||i===Ef||i===bf||i===wf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ef)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tf||i===Af||i===Cf||i===Rf||i===Nf||i===gc||i===Pf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tf||i===Af)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rf)return s.COMPRESSED_R11_EAC;if(i===Nf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===gc)return s.COMPRESSED_RG11_EAC;if(i===Pf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lf||i===If||i===Df||i===Uf||i===kf||i===Ff||i===Of||i===Bf||i===zf||i===jf||i===Hf||i===Gf||i===Vf||i===Wf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===If)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Df)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ff)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Of)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wf)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xf||i===$f||i===qf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xf)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$f)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yf||i===Kf||i===xc||i===Zf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Kf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const dN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fN=`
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

}`;class hN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Y_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ts({vertexShader:dN,fragmentShader:fN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new li(new Qc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pN extends rs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,l="local-floor",c=1,u=null,f=null,h=null,p=null,m=null,v=null;const M=typeof XRWebGLBinding<"u",x=new hN,d={},g=n.getContextAttributes();let _=null,S=null;const E=[],w=[],y=new st;let b=null,P=null;const C=new ai;C.viewport=new Lt;const N=new ai;N.viewport=new Lt;const O=[C,N],Z=new TT;let D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ce=E[z];return ce===void 0&&(ce=new Yu,E[z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(z){let ce=E[z];return ce===void 0&&(ce=new Yu,E[z]=ce),ce.getGripSpace()},this.getHand=function(z){let ce=E[z];return ce===void 0&&(ce=new Yu,E[z]=ce),ce.getHandSpace()};function G(z){const ce=w.indexOf(z.inputSource);if(ce===-1)return;const ue=E[ce];ue!==void 0&&(ue.update(z.inputSource,z.frame,u||o),ue.dispatchEvent({type:z.type,data:z.inputSource}))}function j(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",H);for(let z=0;z<E.length;z++){const ce=w[z];ce!==null&&(w[z]=null,E[z].disconnect(ce))}D=null,$=null,x.reset();for(const z in d)delete d[z];if(e.setRenderTarget(_),m=null,p=null,h=null,r=null,S=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),P!==null){const z=P.camera;z.fov=P.fov,z.zoom=P.zoom,z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(z){u=z},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",j),r.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,B=null,ae=null;g.depth&&(ae=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ue=g.stencil?fr:Er,B=g.stencil?Zs:wi);const Ne={colorFormat:n.RGBA8,depthFormat:ae,scaleFactor:s};h=this.getBinding(),p=h.createProjectionLayer(Ne),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new bi(p.textureWidth,p.textureHeight,{format:yi,type:Wn,depthTexture:new Js(p.textureWidth,p.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,ue),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new bi(m.framebufferWidth,m.framebufferHeight,{format:yi,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),Q.setContext(r),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(z){for(let ce=0;ce<z.removed.length;ce++){const ue=z.removed[ce],B=w.indexOf(ue);B>=0&&(w[B]=null,E[B].disconnect(ue))}for(let ce=0;ce<z.added.length;ce++){const ue=z.added[ce];let B=w.indexOf(ue);if(B===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=w.length){w.push(ue),B=Ne;break}else if(w[Ne]===null){w[Ne]=ue,B=Ne;break}if(B===-1)break}const ae=E[B];ae&&ae.connect(ue)}}function U(z,ce){ce===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ce.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let ce=z.near,ue=z.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),Z.near=N.near=C.near=ce,Z.far=N.far=C.far=ue,(D!==Z.near||$!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),D=Z.near,$=Z.far),Z.layers.mask=z.layers.mask|6,C.layers.mask=Z.layers.mask&-5,N.layers.mask=Z.layers.mask&-3;const B=z.parent,ae=Z.cameras;U(Z,B);for(let Ne=0;Ne<ae.length;Ne++)U(ae[Ne],B);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&z.isPerspectiveCamera&&(P={camera:z,fov:z.fov,zoom:z.zoom}),X(z,Z,B)};function X(z,ce,ue){ue===null?z.matrix.copy(ce.matrixWorld):(z.matrix.copy(ue.matrixWorld),z.matrix.invert(),z.matrix.multiply(ce.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ce.projectionMatrix),z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Jf*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(z){c=z,p!==null&&(p.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(z){return d[z]};let J=null;function de(z,ce){if(f=ce.getViewerPose(u||o),v=ce,f!==null){const ue=f.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let B=!1;ue.length!==Z.cameras.length&&(Z.cameras.length=0,B=!0);for(let fe=0;fe<ue.length;fe++){const Te=ue[fe];let ie=null;if(m!==null)ie=m.getViewport(Te);else{const me=h.getViewSubImage(p,Te);ie=me.viewport,fe===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let Pe=O[fe];Pe===void 0&&(Pe=new ai,Pe.layers.enable(fe),Pe.viewport=new Lt,O[fe]=Pe),Pe.matrix.fromArray(Te.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Te.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ie.x,ie.y,ie.width,ie.height),fe===0&&(Z.matrix.copy(Pe.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),B===!0&&Z.cameras.push(Pe)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const fe=h.getDepthInformation(ue[0]);fe&&fe.isValid&&fe.texture&&x.init(fe,r.renderState)}if(ae&&ae.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<ue.length;fe++){const Te=ue[fe].camera;if(Te){let ie=d[Te];ie||(ie=new Y_,d[Te]=ie);const Pe=h.getCameraImage(Te);ie.sourceTexture=Pe}}}}for(let ue=0;ue<E.length;ue++){const B=w[ue],ae=E[ue];B!==null&&ae!==void 0&&ae.update(B,ce,u||o)}J&&J(z,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),v=null}const Q=new J_;Q.setAnimationLoop(de),this.setAnimationLoop=function(z){J=z},this.dispose=function(){}}}const mN=new bt,ly=new Xe;ly.set(-1,0,0,0,1,0,0,0,1);function gN(t,e){function n(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function i(x,d){d.color.getRGB(x.fogColor.value,K_(t)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function r(x,d,g,_,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(x,d):d.isMeshLambertMaterial?(s(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(x,d),h(x,d)):d.isMeshPhongMaterial?(s(x,d),f(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(x,d),p(x,d),d.isMeshPhysicalMaterial&&m(x,d,S)):d.isMeshMatcapMaterial?(s(x,d),v(x,d)):d.isMeshDepthMaterial?s(x,d):d.isMeshDistanceMaterial?(s(x,d),M(x,d)):d.isMeshNormalMaterial?s(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&l(x,d)):d.isPointsMaterial?c(x,d,g,_):d.isSpriteMaterial?u(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,n(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,n(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,n(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Nn&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,n(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Nn&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,n(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,n(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);const g=e.get(d),_=g.envMap,S=g.envMapRotation;_&&(x.envMap.value=_,x.envMapRotation.value.setFromMatrix4(mN.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ly),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,n(d.map,x.mapTransform))}function l(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,g,_){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*g,x.scale.value=_*.5,d.map&&(x.map.value=d.map,n(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,n(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,n(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,n(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function f(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function h(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function p(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function m(x,d,g){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=g.texture,x.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,d){d.matcap&&(x.matcap.value=d.matcap)}function M(x,d){const g=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(g.matrixWorld),x.nearDistance.value=g.shadow.camera.near,x.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function xN(t,e,n,i){let r={},s={};function o(g,_){const S=_.program;i.uniformBlockBinding(g,S,r[g.id])}function l(g,_){let S=r[g.id];S===void 0&&(v(g),S=c(g),r[g.id]=S,g.addEventListener("dispose",x));const E=_.program;i.updateUBOMapping(g,E);const w=e.render.frame;s[g.id]!==w&&(u(g),s[g.id]=w)}function c(g){const _=t.createBuffer(),S=g.__size,E=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,S,E),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function u(g){const _=r[g.id],S=g.uniforms,E=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let w=0,y=S.length;w<y;w++){const b=S[w];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)f(b[P],w,P,E);else f(b,w,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(g,_,S,E){if(p(g,_,S,E)===!0){const w=g.__offset,y=g.value;if(Array.isArray(y)){let b=0;for(let P=0;P<y.length;P++){const C=y[P],N=M(C,!0);h(C,g.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,g.__data)}}function h(g,_,S){typeof g=="number"||typeof g=="boolean"?_[S]=g:g.isMatrix3?(_[S]=g.elements[0],_[S+1]=g.elements[1],_[S+2]=g.elements[2],_[S+3]=0,_[S+4]=g.elements[3],_[S+5]=g.elements[4],_[S+6]=g.elements[5],_[S+7]=0,_[S+8]=g.elements[6],_[S+9]=g.elements[7],_[S+10]=g.elements[8],_[S+11]=0):ArrayBuffer.isView(g)?_.set(g.subarray(0,_.length-S),S):g.toArray(_,S)}function p(g,_,S,E){const w=g.value,y=_+"_"+S;if(Array.isArray(w)){E[y]===void 0&&(E[y]=[]);const b=E[y];let P=!1;for(let C=0;C<w.length;C++)m(w[C],b,C)===!0&&(P=!0);return P}return m(w,E,y)}function m(g,_,S){if(_[S]===void 0)return typeof g=="number"||typeof g=="boolean"?_[S]=g:ArrayBuffer.isView(g)?_[S]=g.slice():_[S]=g.clone(),!0;{const E=_[S];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return _[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function v(g){const _=g.uniforms;let S=0;const E=16;for(let y=0,b=_.length;y<b;y++){const P=Array.isArray(_[y])?_[y]:[_[y]];for(let C=0,N=P.length;C<N;C++){const O=P[C],Z=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(_[y])||Array.isArray(O.value);let $=S;for(let j=0,H=Z.length;j<H;j++){const U=Z[j],X=M(U,D),J=S%E,de=J%X.boundary,Q=J+de;S+=de,Q!==0&&E-Q<X.storage&&(S+=E-Q),j===0&&($=S),S+=X.storage}const G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((S-$)/Float32Array.BYTES_PER_ELEMENT),O.__offset=$}}const w=S%E;return w>0&&(S+=E-w),g.__size=S,g.__cache={},this}function M(g,_){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):We("WebGLRenderer: Unsupported uniform value type.",g),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(g){const _=g.target;_.removeEventListener("dispose",x),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:l,dispose:d}}const vN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let pi=null;function _N(){return pi===null&&(pi=new uT(vN,16,16,Qr,Ti),pi.name="DFG_LUT",pi.minFilter=Tn,pi.magFilter=Tn,pi.wrapS=Fi,pi.wrapT=Fi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}class yN{constructor(e={}){const{canvas:n=kw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Wn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const M=m,x=new Set([pp,hp,fp]),d=new Set([Wn,wi,lo,Zs,up,dp]),g=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const y=[],b=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,O=null,Z=null,D=null,$=null;this._outputColorSpace=Hn;let G=0,j=0,H=null,U=-1,X=null;const J=new Lt,de=new Lt;let Q=null;const z=new lt(0);let ce=0,ue=n.width,B=n.height,ae=1,Ne=null,W=null;const fe=new Lt(0,0,ue,B),Te=new Lt(0,0,ue,B);let ie=!1;const Pe=new Mc,me=new _p;let He=!1,Ye=!1;const nt=new bt,Nt=new V,vt=new Lt,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Ie(){return H===null?ae:1}let k=i;function Qe(A,F){return n.getContext(A,F)}let qe,Ue,he,wt,je,Ve,R,T,q,pe,le,_e,be,re,se,Se,L,oe,te,Me,ve,ye,Be;try{const A={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${lp}`),n.addEventListener("webglcontextlost",Ge,!1),n.addEventListener("webglcontextrestored",Ke,!1),n.addEventListener("webglcontextcreationerror",Ae,!1),k===null){const F="webgl2";if(k=Qe(F,A),k===null)throw Qe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(A){throw n.removeEventListener("webglcontextlost",Ge,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),dt("WebGLRenderer: "+A.message),A}function Ze(){qe=new E2(k),qe.init(),ve=new uN(k,qe),Ue=new f2(k,qe,e,ve),he=new lN(k,qe),Ue.reversedDepthBuffer&&p&&he.buffers.depth.setReversed(!0),Z=k.createFramebuffer(),D=k.createFramebuffer(),$=k.createFramebuffer(),wt=new T2(k),je=new qR,Ve=new cN(k,qe,he,je,Ue,ve,wt),R=new M2(C),T=new CT(k),ye=new u2(k,T),q=new b2(k,T,wt,ye),pe=new C2(k,q,T,ye,wt),oe=new A2(k,Ue,Ve),se=new h2(je),le=new $R(C,R,qe,Ue,ye,se),_e=new gN(C,je),be=new KR,re=new nN(qe),L=new c2(C,R,he,pe,v,c),Se=new oN(C,pe,Ue),Be=new xN(k,wt,Ue,he),te=new d2(k,qe,wt),Me=new w2(k,qe,wt),wt.programs=le.programs,C.capabilities=Ue,C.extensions=qe,C.properties=je,C.renderLists=be,C.shadowMap=Se,C.state=he,C.info=wt}M!==Wn&&(P=new N2(M,n.width,n.height,l,r,s));const xe=new pN(C,k);this.xr=xe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(A){A!==void 0&&(ae=A,this.setSize(ue,B,!1))},this.getSize=function(A){return A.set(ue,B)},this.setSize=function(A,F,ee=!0){if(xe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,B=F,n.width=Math.floor(A*ae),n.height=Math.floor(F*ae),ee===!0&&(n.style.width=A+"px",n.style.height=F+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(ue*ae,B*ae).floor()},this.setDrawingBufferSize=function(A,F,ee){ue=A,B=F,ae=ee,n.width=Math.floor(A*ee),n.height=Math.floor(F*ee),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(M===Wn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(fe)},this.setViewport=function(A,F,ee,Y){A.isVector4?fe.set(A.x,A.y,A.z,A.w):fe.set(A,F,ee,Y),he.viewport(J.copy(fe).multiplyScalar(Ie()).round())},this.getScissor=function(A){return A.copy(Te)},this.setScissor=function(A,F,ee,Y){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,F,ee,Y),he.scissor(de.copy(Te).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){he.setScissorTest(ie=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){W=A},this.getClearColor=function(A){return A.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,ee=!0){let Y=0;if(A){let K=!1;if(H!==null){const we=H.texture.format;K=x.has(we)}if(K){const we=H.texture.type,De=d.has(we),Ee=L.getClearColor(),Re=L.getClearAlpha(),Oe=Ee.r,$e=Ee.g,it=Ee.b;De?(g[0]=Oe,g[1]=$e,g[2]=it,g[3]=Re,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=Oe,_[1]=$e,_[2]=it,_[3]=Re,k.clearBufferiv(k.COLOR,0,_))}else Y|=k.COLOR_BUFFER_BIT}F&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Ge,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),L.dispose(),be.dispose(),re.dispose(),Ve.dispose(),je.dispose(),R.dispose(),pe.dispose(),q.dispose(),ye.dispose(),Be.dispose(),le.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Rp),xe.removeEventListener("sessionend",Np),Ar.stop()};function Ge(A){A.preventDefault(),Tg("WebGLRenderer: Context Lost."),N=!0}function Ke(){Tg("WebGLRenderer: Context Restored."),N=!1;const A=wt.autoReset,F=Se.enabled,ee=Se.autoUpdate,Y=Se.needsUpdate,K=Se.type;Ze(),wt.autoReset=A,Se.enabled=F,Se.autoUpdate=ee,Se.needsUpdate=Y,Se.type=K}function Ae(A){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ht(A){const F=A.target;F.removeEventListener("dispose",ht),Vt(F)}function Vt(A){$i(A),je.remove(A)}function $i(A){const F=je.get(A).programs;F!==void 0&&(F.forEach(function(ee){le.releaseProgram(ee)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,ee,Y,K,we){F===null&&(F=Kt);const De=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ee=hy(A,F,ee,Y,K);he.setMaterial(Y,De);let Re=ee.index,Oe=1;if(Y.wireframe===!0){if(Re=q.getWireframeAttribute(ee),Re===void 0)return;Oe=2}const $e=ee.drawRange,it=ee.attributes.position;let ke=$e.start*Oe,rt=($e.start+$e.count)*Oe;we!==null&&(ke=Math.max(ke,we.start*Oe),rt=Math.min(rt,(we.start+we.count)*Oe)),Re!==null?(ke=Math.max(ke,0),rt=Math.min(rt,Re.count)):it!=null&&(ke=Math.max(ke,0),rt=Math.min(rt,it.count));const kt=rt-ke;if(kt<0||kt===1/0)return;ye.setup(K,Y,Ee,ee,Re);let _t,gt=te;if(Re!==null&&(_t=T.get(Re),gt=Me,gt.setIndex(_t)),K.isMesh)Y.wireframe===!0?(he.setLineWidth(Y.wireframeLinewidth*Ie()),gt.setMode(k.LINES)):gt.setMode(k.TRIANGLES);else if(K.isLine){let sn=Y.linewidth;sn===void 0&&(sn=1),he.setLineWidth(sn*Ie()),K.isLineSegments?gt.setMode(k.LINES):K.isLineLoop?gt.setMode(k.LINE_LOOP):gt.setMode(k.LINE_STRIP)}else K.isPoints?gt.setMode(k.POINTS):K.isSprite&&gt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))gt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const sn=K._multiDrawStarts,Fe=K._multiDrawCounts,pn=K._multiDrawCount,ut=Re?T.get(Re).bytesPerElement:1,Cr=je.get(Y).currentProgram.getUniforms();for(let an=0;an<pn;an++)Cr.setValue(k,"_gl_DrawID",an),gt.render(sn[an]/ut,Fe[an])}else if(K.isInstancedMesh)gt.renderInstances(ke,kt,K.count);else if(ee.isInstancedBufferGeometry){const sn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Fe=Math.min(ee.instanceCount,sn);gt.renderInstances(ke,kt,Fe)}else gt.render(ke,kt)};function Cp(A,F,ee,Y){O!==null&&A.isNodeMaterial&&O.setObject(Y,A),He===!0&&se.setState(A,ee,!1),A.transparent===!0&&A.side===vi&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,la(A,F,Y),A.side=Jr,A.needsUpdate=!0,la(A,F,Y),A.side=vi):la(A,F,Y)}this.compile=function(A,F,ee=null){ee===null&&(ee=A),O!==null&&O.renderStart(A,F,ee),w=re.get(ee),w.init(F),b.push(w),ee.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),A!==ee&&A.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Ye=this.localClippingEnabled,He=se.init(this.clippingPlanes,Ye),He===!0&&se.setGlobalState(this.clippingPlanes,F),O!==null&&Se.render(w.state.shadowsArray,ee,F);const Y=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const we=K.material;if(we)if(Array.isArray(we))for(let De=0;De<we.length;De++){const Ee=we[De];Cp(Ee,ee,F,K),Y.add(Ee)}else Cp(we,ee,F,K),Y.add(we)}),w=b.pop(),O!==null&&O.renderEnd(),Y},this.compileAsync=function(A,F,ee=null){const Y=this.compile(A,F,ee);return new Promise(K=>{function we(){if(Y.forEach(function(De){const Re=je.get(De).currentProgram;(Re===void 0||Re.isReady())&&Y.delete(De)}),Y.size===0){K(A);return}setTimeout(we,10)}qe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let nu=null;function dy(A){nu&&nu(A)}function Rp(){Ar.stop()}function Np(){Ar.start()}const Ar=new J_;Ar.setAnimationLoop(dy),typeof self<"u"&&Ar.setContext(self),this.setAnimationLoop=function(A){nu=A,xe.setAnimationLoop(A),A===null?Ar.stop():Ar.start()},xe.addEventListener("sessionstart",Rp),xe.addEventListener("sessionend",Np),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(A,F);const ee=xe.enabled===!0&&xe.isPresenting===!0,Y=P!==null&&(H===null||ee)&&P.begin(C,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(F),F=xe.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,F,H),w=re.get(A,b.length),w.init(F),w.state.textureUnits=Ve.getTextureUnits(),b.push(w),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?me.setFromArrayCamera(F):Pe.setFromProjectionMatrix(nt,oi,F.reversedDepth),Ye=this.localClippingEnabled,He=se.init(this.clippingPlanes,Ye),E=be.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){const De=C.xr.getDepthSensingMesh();De!==null&&iu(De,F,-1/0,C.sortObjects)}iu(A,F,0,C.sortObjects),E.finish(),O!==null&&O.updateLights(w.state.lightsArray),C.sortObjects===!0&&E.sort(Ne,W),Zt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Zt&&L.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),He===!0&&se.beginShadows();const K=w.state.shadowsArray;if(Se.render(K,A,F),He===!0&&se.endShadows(),(Y&&P.hasRenderPass())===!1){const De=E.opaque,Ee=E.transmissive;if(w.setupLights(),F.isArrayCamera){const Re=F.cameras;if(Ee.length>0)for(let Oe=0,$e=Re.length;Oe<$e;Oe++){const it=Re[Oe];Lp(De,Ee,A,it)}Zt&&L.render(A);for(let Oe=0,$e=Re.length;Oe<$e;Oe++){const it=Re[Oe];Pp(E,A,it,it.viewport)}}else Ee.length>0&&Lp(De,Ee,A,F),Zt&&L.render(A),Pp(E,A,F)}H!==null&&j===0&&(Ve.updateMultisampleRenderTarget(H),Ve.updateRenderTargetMipmap(H)),Y&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,F),ye.resetDefaultState(),U=-1,X=null,b.pop(),b.length>0?(w=b[b.length-1],Ve.setTextureUnits(w.state.textureUnits),He===!0&&se.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,O!==null&&O.renderEnd()};function iu(A,F,ee,Y){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const De=F.isArrayCamera?me:Pe;if(!A.frustumCulled||A.intersectsFrustum(De)){Y&&vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);const Ee=pe.update(A),Re=A.material;Re.visible&&E.push(A,Ee,Re,ee,vt.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){const De=F.isArrayCamera?me:Pe;if(!A.frustumCulled||A.intersectsFrustum(De)){const Ee=pe.update(A),Re=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),vt.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),vt.copy(Ee.boundingSphere.center)),vt.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(Re)){const Oe=Ee.groups;for(let $e=0,it=Oe.length;$e<it;$e++){const ke=Oe[$e],rt=Re[ke.materialIndex];rt&&rt.visible&&E.push(A,Ee,rt,ee,vt.z,ke,F)}}else Re.visible&&E.push(A,Ee,Re,ee,vt.z,null,F)}}}const we=A.children;for(let De=0,Ee=we.length;De<Ee;De++)iu(we[De],F,ee,Y)}function Pp(A,F,ee,Y){const{opaque:K,transmissive:we,transparent:De}=A;w.setupLightsView(ee),He===!0&&se.setGlobalState(C.clippingPlanes,ee),Y&&he.viewport(J.copy(Y)),K.length>0&&To(K,F,ee),we.length>0&&To(we,F,ee),De.length>0&&To(De,F,ee),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Lp(A,F,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){const ke=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new bi(1,1,{generateMipmaps:!0,type:ke?Ti:Wn,minFilter:dr,samples:Math.max(4,Ue.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const we=w.state.transmissionRenderTarget[Y.id],De=Y.viewport||J;we.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);const Ee=C.getRenderTarget(),Re=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(we),C.getClearColor(z),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),Zt&&L.render(ee);const $e=C.toneMapping;C.toneMapping=Bi;const it=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),He===!0&&se.setGlobalState(C.clippingPlanes,Y),To(A,ee,Y),Ve.updateMultisampleRenderTarget(we),Ve.updateRenderTargetMipmap(we),qe.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let rt=0,kt=F.length;rt<kt;rt++){const _t=F[rt],{object:gt,geometry:sn,material:Fe,group:pn}=_t;if(Fe.side===vi&&gt.layers.test(Y.layers)){const ut=Fe.side;Fe.side=Nn,Fe.needsUpdate=!0,Ip(gt,ee,Y,sn,Fe,pn),Fe.side=ut,Fe.needsUpdate=!0,ke=!0}}ke===!0&&(Ve.updateMultisampleRenderTarget(we),Ve.updateRenderTargetMipmap(we))}C.setRenderTarget(Ee,Re,Oe),C.setClearColor(z,ce),it!==void 0&&(Y.viewport=it),C.toneMapping=$e}function To(A,F,ee){const Y=F.isScene===!0?F.overrideMaterial:null;for(let K=0,we=A.length;K<we;K++){const De=A[K],{object:Ee,geometry:Re,group:Oe}=De;let $e=De.material;$e.allowOverride===!0&&Y!==null&&($e=Y),Ee.layers.test(ee.layers)&&Ip(Ee,F,ee,Re,$e,Oe)}}function Ip(A,F,ee,Y,K,we){O!==null&&K.isNodeMaterial&&O.setObject(A,K),A.onBeforeRender(C,F,ee,Y,K,we),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(C,F,ee,Y,A,we),K.transparent===!0&&K.side===vi&&K.forceSinglePass===!1?(K.side=Nn,K.needsUpdate=!0,C.renderBufferDirect(ee,F,Y,K,A,we),K.side=Jr,K.needsUpdate=!0,C.renderBufferDirect(ee,F,Y,K,A,we),K.side=vi):C.renderBufferDirect(ee,F,Y,K,A,we),A.onAfterRender(C,F,ee,Y,K,we)}function Dp(A){let F=0;for(const ee of A)ee.texture!==null&&F++;return F}function la(A,F,ee){F.isScene!==!0&&(F=Kt);const Y=je.get(A),K=w.state.lights,we=w.state.shadowsArray,De=K.state.version,Ee=le.getParameters(A,K.state,we,F,ee,w.state.lightProbeGridArray),Re=le.getProgramCacheKey(Ee);let Oe=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,Y.fog=F.fog;const $e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=R.get(A.envMap||Y.environment,$e),Y.envMapRotation=Y.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",ht),Oe=new Map,Y.programs=Oe,Y.programVariants=new Map);let it=Oe.get(Re);if(it!==void 0){if(Y.currentProgram===it&&Y.lightsStateVersion===De)return kp(A,Ee),it}else Ee.uniforms=le.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,ee,Ee),A.onBeforeCompile(Ee,C),it=le.acquireProgram(Ee,Re),Oe.set(Re,it),Y.uniforms=Ee.uniforms;const ke=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=se.uniform),kp(A,Ee),Y.needsLights=my(A),Y.lightsStateVersion=De,Y.needsLights&&(ke.ambientLightColor.value=K.state.ambient,ke.lightProbe.value=K.state.probe,ke.sunLights.value=K.state.sun,ke.sunLightShadows.value=K.state.sunShadow,ke.directionalLights.value=K.state.directional,ke.directionalLightShadows.value=K.state.directionalShadow,ke.spotLights.value=K.state.spot,ke.spotLightShadows.value=K.state.spotShadow,ke.rectAreaLights.value=K.state.rectArea,ke.ltc_1.value=K.state.rectAreaLTC1,ke.ltc_2.value=K.state.rectAreaLTC2,ke.pointLights.value=K.state.point,ke.pointLightShadows.value=K.state.pointShadow,ke.hemisphereLights.value=K.state.hemi,ke.sunShadowMatrix.value=K.state.sunShadowMatrix,ke.sunShadowCascade.value=K.state.sunShadowCascade,ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ke.spotLightMatrix.value=K.state.spotLightMatrix,ke.spotLightMap.value=K.state.spotLightMap,ke.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=Dp(w.state.lightProbeGridArray),Y.currentProgram=it,Y.uniformsList=null,it}function fy(A,F,ee,Y,K){const we=je.get(A),De=we.currentProgram.id+","+Y+","+K;let Ee=we.programVariants.get(De);return Ee===void 0?(Ee=la(A,F,ee),we.programVariants.set(De,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=Y,we.toneMapping=K),Ee}function Up(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Hl.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function kp(A,F){const ee=je.get(A);ee.outputColorSpace=F.outputColorSpace,ee.batching=F.batching,ee.batchingColor=F.batchingColor,ee.instancing=F.instancing,ee.instancingColor=F.instancingColor,ee.instancingMorph=F.instancingMorph,ee.skinning=F.skinning,ee.morphTargets=F.morphTargets,ee.morphNormals=F.morphNormals,ee.morphColors=F.morphColors,ee.morphTargetsCount=F.morphTargetsCount,ee.numClippingPlanes=F.numClippingPlanes,ee.numIntersection=F.numClipIntersection,ee.vertexAlphas=F.vertexAlphas,ee.vertexTangents=F.vertexTangents,ee.toneMapping=F.toneMapping}function hy(A,F,ee,Y,K){F.isScene!==!0&&(F=Kt),Ve.resetTextureUnits();const we=F.fog,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?F.environment:null,Ee=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:at.workingColorSpace,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Oe=R.get(Y.envMap||De,Re),$e=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,it=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ke=!!ee.morphAttributes.position,rt=!!ee.morphAttributes.normal,kt=!!ee.morphAttributes.color;let _t=Bi;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(_t=C.toneMapping);const gt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,sn=gt!==void 0?gt.length:0,Fe=je.get(Y),pn=w.state.lights;if(He===!0&&(Ye===!0||A!==X)){const Tt=A===X&&Y.id===U;se.setState(Y,A,Tt)}let ut=!1,Cr=!1;Y.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==pn.state.version||K.isBatchedMesh&&Fe.batching===!1||!K.isBatchedMesh&&Fe.batching===!0||K.isBatchedMesh&&Fe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Fe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Fe.instancing===!1||!K.isInstancedMesh&&Fe.instancing===!0||K.isSkinnedMesh&&Fe.skinning===!1||!K.isSkinnedMesh&&Fe.skinning===!0||K.isInstancedMesh&&Fe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Fe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Fe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Fe.instancingMorph===!1&&K.morphTexture!==null||Fe.envMap!==Oe||Y.fog===!0&&Fe.fog!==we||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==se.numPlanes||Fe.numIntersection!==se.numIntersection)||Fe.vertexAlphas!==$e||Fe.vertexTangents!==it||Fe.morphTargets!==ke||Fe.morphNormals!==rt||Fe.morphColors!==kt||Fe.morphTargetsCount!==sn||Fe.numLightProbeGrids!==Dp(w.state.lightProbeGridArray)?ut=!0:(Fe.outputColorSpace!==Ee||Fe.toneMapping!==_t)&&(Cr=!0):(ut=!0,Fe.__version=Y.version);let an=Fe.currentProgram;(ut===!0||Cr===!0)&&(an=Cr===!0?fy(Y,F,K,Ee,_t):la(Y,F,K),O&&Y.isNodeMaterial&&O.onUpdateProgram(Y,an,Fe));let Ao=!1,qi=!1,Rr=!1;const ot=an.getUniforms(),Jt=Fe.uniforms;if(he.useProgram(an.program)&&(Ao=!0,qi=!0,Rr=!0),Y.id!==U&&(U=Y.id,qi=!0),Ao||X!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(k,"projectionMatrix",A.projectionMatrix),ot.setValue(k,"viewMatrix",A.matrixWorldInverse);const Wt=ot.map.cameraPosition;Wt!==void 0&&Wt.setValue(k,Nt.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&ot.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ot.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,qi=!0,Rr=!0)}if(Fe.needsLights&&(pn.state.sunShadowMap.length>0&&ot.setValue(k,"sunShadowMap",pn.state.sunShadowMap,Ve),pn.state.directionalShadowMap.length>0&&ot.setValue(k,"directionalShadowMap",pn.state.directionalShadowMap,Ve),pn.state.spotShadowMap.length>0&&ot.setValue(k,"spotShadowMap",pn.state.spotShadowMap,Ve),pn.state.pointShadowMap.length>0&&ot.setValue(k,"pointShadowMap",pn.state.pointShadowMap,Ve)),K.isSkinnedMesh){ot.setOptional(k,K,"bindMatrix"),ot.setOptional(k,K,"bindMatrixInverse");const Tt=K.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ot.setValue(k,"boneTexture",Tt.boneTexture,Ve))}K.isBatchedMesh&&(ot.setOptional(k,K,"batchingTexture"),ot.setValue(k,"batchingTexture",K._matricesTexture,Ve),ot.setOptional(k,K,"batchingIdTexture"),ot.setValue(k,"batchingIdTexture",K._indirectTexture,Ve),ot.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&ot.setValue(k,"batchingColorTexture",K._colorsTexture,Ve));const Zn=ee.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&oe.update(K,ee,an),(qi||Fe.receiveShadow!==K.receiveShadow)&&(Fe.receiveShadow=K.receiveShadow,ot.setValue(k,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&F.environment!==null&&(Jt.envMapIntensity.value=F.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=_N()),qi){if(ot.setValue(k,"toneMappingExposure",C.toneMappingExposure),Fe.needsLights&&py(Jt,Rr),we&&Y.fog===!0&&_e.refreshFogUniforms(Jt,we),_e.refreshMaterialUniforms(Jt,Y,ae,B,w.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Tt=S;let Wt=0;for(const Ai of w.state.lightProbeGridArray)Ai.texture!==null&&(Tt.textures[Wt]=Ai.texture,Tt.min[Wt]=Ai.boundingBox.min,Tt.max[Wt]=Ai.boundingBox.max,Tt.resolution[Wt]=Ai.resolution,Wt++);for(const Ai in Tt)Tt[Ai].length=Wt;Jt.probesSH.value=Tt.textures,Jt.probesMin.value=Tt.min,Jt.probesMax.value=Tt.max,Jt.probesResolution.value=Tt.resolution}Hl.upload(k,Up(Fe),Jt,Ve)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Hl.upload(k,Up(Fe),Jt,Ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ot.setValue(k,"center",K.center),ot.setValue(k,"modelViewMatrix",K.modelViewMatrix),ot.setValue(k,"normalMatrix",K.normalMatrix),ot.setValue(k,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){const Tt=Y.uniformsGroups;for(let Wt=0,Ai=Tt.length;Wt<Ai;Wt++){const Op=Tt[Wt];Be.update(Op,an),Be.bind(Op,an)}}return an}function py(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function my(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,F,ee){const Y=je.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),je.get(A.texture).__webglTexture=F,je.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const ee=je.get(A);ee.__webglFramebuffer=F,ee.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,ee=0){H=A,G=F,j=ee;let Y=null,K=!1,we=!1;if(A){const Ee=je.get(A);if(Ee.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(k.FRAMEBUFFER,Ee.__webglFramebuffer),J.copy(A.viewport),de.copy(A.scissor),Q=A.scissorTest,he.viewport(J),he.scissor(de),he.setScissorTest(Q),U=-1;return}else if(Ee.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Ve.rebindTextures(A,je.get(A.texture).__webglTexture,je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $e=A.depthTexture;if(Ee.__boundDepthTexture!==$e){if($e!==null&&je.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}const Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(we=!0);const Oe=je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Oe[F])?Y=Oe[F][ee]:Y=Oe[F],K=!0):A.samples>0&&Ve.useMultisampledRTT(A)===!1?Y=je.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?Y=Oe[ee]:Y=Oe,J.copy(A.viewport),de.copy(A.scissor),Q=A.scissorTest}else J.copy(fe).multiplyScalar(ae).floor(),de.copy(Te).multiplyScalar(ae).floor(),Q=ie;if(ee!==0&&(Y=Z),he.bindFramebuffer(k.FRAMEBUFFER,Y)&&he.drawBuffers(A,Y),he.viewport(J),he.scissor(de),he.setScissorTest(Q),K){const Ee=je.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,ee)}else if(we){const Ee=F;for(let Re=0;Re<A.textures.length;Re++){const Oe=je.get(A.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,Oe.__webglTexture,ee,Ee)}}else if(A!==null&&ee!==0){const Ee=je.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,ee)}U=-1};function Fp(A){const F=je.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ue.textureFormatReadable(A.format),F.__typeReadable=Ue.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,ee,Y,K,we,De,Ee=0){if(!(A&&A.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De],Array.isArray(Re)&&(Re=Re[0])),Re){he.bindFramebuffer(k.FRAMEBUFFER,Re);try{const Oe=A.textures[Ee],$e=Oe.format,it=Oe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);const ke=Fp(Oe);if(ke.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Y&&ee>=0&&ee<=A.height-K&&k.readPixels(F,ee,Y,K,ve.convert($e),ve.convert(it),we)}finally{const Oe=H!==null?je.get(H).__webglFramebuffer:null;he.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,F,ee,Y,K,we,De,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De],Array.isArray(Re)&&(Re=Re[0])),Re)if(F>=0&&F<=A.width-Y&&ee>=0&&ee<=A.height-K){he.bindFramebuffer(k.FRAMEBUFFER,Re);const Oe=A.textures[Ee],$e=Oe.format,it=Oe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);const ke=Fp(Oe);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,rt),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),k.readPixels(F,ee,Y,K,ve.convert($e),ve.convert(it),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const kt=H!==null?je.get(H).__webglFramebuffer:null;he.bindFramebuffer(k.FRAMEBUFFER,kt);const _t=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fw(k,_t,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(rt),k.deleteSync(_t),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,ee=0){const Y=Math.pow(2,-ee),K=Math.floor(A.image.width*Y),we=Math.floor(A.image.height*Y),De=F!==null?F.x:0,Ee=F!==null?F.y:0;Ve.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,ee,0,0,De,Ee,K,we),he.unbindTexture()},this.copyTextureToTexture=function(A,F,ee=null,Y=null,K=0,we=0){let De,Ee,Re,Oe,$e,it,ke,rt,kt;const _t=A.isCompressedTexture?A.mipmaps[we]:A.image;if(ee!==null)De=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,Re=ee.isBox3?ee.max.z-ee.min.z:1,Oe=ee.min.x,$e=ee.min.y,it=ee.isBox3?ee.min.z:0;else{const ot=Math.pow(2,-K);De=Math.floor(_t.width*ot),Ee=Math.floor(_t.height*ot),A.isDataArrayTexture?Re=_t.depth:A.isData3DTexture?Re=Math.floor(_t.depth*ot):Re=1,Oe=0,$e=0,it=0}Y!==null?(ke=Y.x,rt=Y.y,kt=Y.z):(ke=0,rt=0,kt=0);const gt=ve.convert(F.format),sn=ve.convert(F.type);let Fe;F.isData3DTexture?(Ve.setTexture3D(F,0),Fe=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ve.setTexture2DArray(F,0),Fe=k.TEXTURE_2D_ARRAY):(Ve.setTexture2D(F,0),Fe=k.TEXTURE_2D),he.activeTexture(k.TEXTURE0),he.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),he.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),he.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const pn=he.getParameter(k.UNPACK_ROW_LENGTH),ut=he.getParameter(k.UNPACK_IMAGE_HEIGHT),Cr=he.getParameter(k.UNPACK_SKIP_PIXELS),an=he.getParameter(k.UNPACK_SKIP_ROWS),Ao=he.getParameter(k.UNPACK_SKIP_IMAGES);he.pixelStorei(k.UNPACK_ROW_LENGTH,_t.width),he.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_t.height),he.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),he.pixelStorei(k.UNPACK_SKIP_ROWS,$e),he.pixelStorei(k.UNPACK_SKIP_IMAGES,it);const qi=A.isDataArrayTexture||A.isData3DTexture,Rr=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const ot=je.get(A),Jt=je.get(F),Zn=je.get(ot.__renderTarget),Tt=je.get(Jt.__renderTarget);he.bindFramebuffer(k.READ_FRAMEBUFFER,Zn.__webglFramebuffer),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Wt=0;Wt<Re;Wt++)qi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(A).__webglTexture,K,it+Wt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.get(F).__webglTexture,we,kt+Wt)),k.blitFramebuffer(Oe,$e,Oe+De,$e+Ee,ke,rt,ke+De,rt+Ee,k.DEPTH_BUFFER_BIT,k.NEAREST);he.bindFramebuffer(k.READ_FRAMEBUFFER,null),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||je.has(A)){const ot=je.get(A),Jt=je.get(F);he.bindFramebuffer(k.READ_FRAMEBUFFER,D),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,$);for(let Zn=0;Zn<Re;Zn++)qi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.__webglTexture,K,it+Zn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ot.__webglTexture,K),Rr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,we,kt+Zn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,we),K!==0?k.blitFramebuffer(Oe,$e,Oe+De,$e+Ee,ke,rt,ke+De,rt+Ee,k.COLOR_BUFFER_BIT,k.NEAREST):Rr?k.copyTexSubImage3D(Fe,we,ke,rt,kt+Zn,Oe,$e,De,Ee):k.copyTexSubImage2D(Fe,we,ke,rt,Oe,$e,De,Ee);he.bindFramebuffer(k.READ_FRAMEBUFFER,null),he.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Rr?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Fe,we,ke,rt,kt,De,Ee,Re,gt,sn,_t.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Fe,we,ke,rt,kt,De,Ee,Re,gt,_t.data):k.texSubImage3D(Fe,we,ke,rt,kt,De,Ee,Re,gt,sn,_t):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,ke,rt,De,Ee,gt,sn,_t.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,ke,rt,_t.width,_t.height,gt,_t.data):k.texSubImage2D(k.TEXTURE_2D,we,ke,rt,De,Ee,gt,sn,_t);he.pixelStorei(k.UNPACK_ROW_LENGTH,pn),he.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ut),he.pixelStorei(k.UNPACK_SKIP_PIXELS,Cr),he.pixelStorei(k.UNPACK_SKIP_ROWS,an),he.pixelStorei(k.UNPACK_SKIP_IMAGES,Ao),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Fe),he.unbindTexture()},this.initRenderTarget=function(A){je.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){G=0,j=0,H=null,he.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),n.unpackColorSpace=at._getUnpackColorSpace()}}const ih=[{lat:19.07,lon:72.87,kind:"verified",label:"IN-MH // STP-01"},{lat:12.97,lon:77.59,kind:"verified",label:"IN-KA // EDGE-04"},{lat:28.61,lon:77.21,kind:"threat",label:"RING-ALPHA // N1"},{lat:29.5,lon:79.4,kind:"threat",label:"RING-ALPHA // N2"},{lat:27.1,lon:75.8,kind:"amber",label:"RING-ALPHA // SUB"},{lat:51.51,lon:-.13,kind:"verified",label:"EU-LON // GATE"},{lat:40.71,lon:-74.01,kind:"verified",label:"US-NYC // CORE"},{lat:1.35,lon:103.82,kind:"verified",label:"AP-SIN // MESH"},{lat:25.2,lon:55.27,kind:"amber",label:"ME-DXB // RELAY"},{lat:35.68,lon:139.65,kind:"verified",label:"AP-TYO // NODE"},{lat:-23.55,lon:-46.63,kind:"verified",label:"SA-GRU // NODE"},{lat:50.11,lon:8.68,kind:"threat",label:"BOT-NET // E4"}],cy=[[0,1,"cyan"],[0,5,"cyan"],[1,7,"cyan"],[5,6,"cyan"],[7,9,"cyan"],[6,10,"cyan"],[2,3,"crimson"],[2,4,"amber"],[3,4,"crimson"],[2,11,"crimson"],[8,2,"amber"],[0,8,"cyan"]];function SN(t,e,n){const i=(90-t)*Math.PI/180,r=(e+180)*Math.PI/180;return new V(-n*Math.sin(i)*Math.cos(r),n*Math.cos(i),n*Math.sin(i)*Math.sin(r))}function MN(){try{const t=document.createElement("canvas");return!!(t.getContext("webgl2",{failIfMajorPerformanceCaveat:!1})||t.getContext("webgl",{failIfMajorPerformanceCaveat:!1}))}catch{return!1}}function EN(){const t=I.useRef(null);return I.useEffect(()=>{const e=t.current;if(!e)return;const n=e.getContext("2d");if(!n)return;let i=0,r=0;const s=()=>{const c=Math.min(window.devicePixelRatio||1,2);e.width=Math.floor(window.innerWidth*c),e.height=Math.floor(window.innerHeight*c),n.setTransform(c,0,0,c,0,0)};s();const o=new ResizeObserver(s);o.observe(document.documentElement);const l=()=>{const c=window.innerWidth,u=window.innerHeight;n.clearRect(0,0,c,u);const f=c*.68,h=u*.48,p=Math.min(c,u)*.31,m=n.createRadialGradient(f,h,p*.1,f,h,p*1.4);m.addColorStop(0,"rgba(56, 189, 248, 0.12)"),m.addColorStop(.55,"rgba(6, 182, 212, 0.04)"),m.addColorStop(1,"rgba(3, 6, 12, 0)"),n.fillStyle=m,n.fillRect(0,0,c,u),n.strokeStyle="rgba(30, 41, 59, 0.8)",n.lineWidth=1;for(let M=-3;M<=3;M++){const x=Math.cos(M*Math.PI/8)*p,d=Math.sin(M*Math.PI/8)*p;n.beginPath(),n.ellipse(f,h+d,x,x*.24,0,0,Math.PI*2),n.stroke()}for(let M=0;M<8;M++){const x=r+M*Math.PI/8;n.strokeStyle=M%2===0?"rgba(56, 189, 248, 0.18)":"rgba(30, 41, 59, 0.65)",n.beginPath(),n.ellipse(f,h,Math.abs(Math.cos(x))*p+4,p,0,0,Math.PI*2),n.stroke()}const v=ih.map((M,x)=>{const d=(M.lon+r*45)*Math.PI/180,g=M.lat*Math.PI/180,_=f+Math.cos(g)*Math.sin(d)*p,S=h-Math.sin(g)*p*.85,E=Math.cos(g)*Math.cos(d);return{x:_,y:S,z:E,kind:M.kind,idx:x}});cy.forEach(([M,x,d],g)=>{const _=v[M],S=v[x];if(!_||!S)return;n.strokeStyle=d==="crimson"?"rgba(239, 68, 68, 0.48)":d==="amber"?"rgba(245, 158, 11, 0.42)":"rgba(56, 189, 248, 0.36)",n.lineWidth=d==="crimson"?1.5:1,n.beginPath(),n.moveTo(_.x,_.y),n.quadraticCurveTo((_.x+S.x)/2,(_.y+S.y)/2-42,S.x,S.y),n.stroke();const E=(r*.8+g*.17)%1,w=(1-E)*(1-E)*_.x+2*(1-E)*E*((_.x+S.x)/2)+E*E*S.x,y=(1-E)*(1-E)*_.y+2*(1-E)*E*((_.y+S.y)/2-42)+E*E*S.y;n.fillStyle=d==="crimson"?"#ef4444":"#38bdf8",n.beginPath(),n.arc(w,y,2.2,0,Math.PI*2),n.fill()}),v.forEach(M=>{n.globalAlpha=M.z>-.2?.95:.35,n.fillStyle=M.kind==="threat"?"#ef4444":M.kind==="amber"?"#f59e0b":"#38bdf8",n.beginPath(),n.arc(M.x,M.y,M.kind==="threat"?4:3,0,Math.PI*2),n.fill()}),n.globalAlpha=1,r+=.004,i=requestAnimationFrame(l)};return i=requestAnimationFrame(l),()=>{cancelAnimationFrame(i),o.disconnect()}},[]),a.jsx("canvas",{ref:t,className:"landing-webgl-canvas","aria-hidden":"true"})}function bN({clerkEnabled:t,isSignedIn:e,onEnterConsole:n,onOpenAuth:i}){const r=I.useRef(null),[s,o]=I.useState(()=>!MN());I.useEffect(()=>{if(s)return;const c=r.current;if(!c)return;let u=null,f=0;const h=[];try{const p=c.clientWidth||window.innerWidth,m=c.clientHeight||window.innerHeight,v=new nT;v.fog=new xp(198156,.085);const M=new ai(42,p/m,.1,100);M.position.set(-1.35,.35,7.6),u=new yN({antialias:!0,alpha:!0,powerPreference:"high-performance"}),u.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),u.setSize(p,m),u.setClearColor(198156,1),u.domElement.className="landing-webgl-canvas",u.domElement.setAttribute("aria-hidden","true"),c.innerHTML="",c.appendChild(u.domElement);const x=Ie=>{Ie.preventDefault(),o(!0)};u.domElement.addEventListener("webglcontextlost",x,!1);const d=new Ca;d.position.set(1.25,-.05,0),v.add(d);const g=2.35,_=new Ha(g*.965,36,36),S=new _s({color:198156,transparent:!0,opacity:.84});h.push(_,S),d.add(new li(_,S));const E=new wc(g*.985,3),w=new Kg(E),y=new Fr({color:1976635,transparent:!0,opacity:.65});h.push(E,w,y),d.add(new Xg(w,y));const b=new wc(g,2),P=new Kg(b),C=new Fr({color:3718648,transparent:!0,opacity:.18});h.push(b,P,C),d.add(new Xg(P,C));const N=E.getAttribute("position"),O=new Float32Array(N.count*3);for(let Ie=0;Ie<N.count;Ie++){const k=N.getX(Ie)*1.018,Qe=N.getY(Ie)*1.018,qe=N.getZ(Ie)*1.018;O[Ie*3]=k,O[Ie*3+1]=Qe,O[Ie*3+2]=qe}const Z=new tn;Z.setAttribute("position",new ji(O,3));const D=new Qf({color:3718648,size:.032,transparent:!0,opacity:.55});h.push(Z,D),d.add(new qg(Z,D));const $=220,G=new Float32Array($*3);for(let Ie=0;Ie<$;Ie++){const k=3.2+Ie%7*.42,Qe=Ie*2.3999632,qe=Math.acos(1-2*(Ie+.5)/$);G[Ie*3]=k*Math.sin(qe)*Math.cos(Qe),G[Ie*3+1]=k*Math.cos(qe),G[Ie*3+2]=k*Math.sin(qe)*Math.sin(Qe)}const j=new tn;j.setAttribute("position",new ji(G,3));const H=new Qf({color:6583435,size:.028,transparent:!0,opacity:.48});h.push(j,H),v.add(new qg(j,H));const U=(Ie,k,Qe,qe,Ue)=>{const he=[];for(let T=0;T<96;T++){const q=T/96*Math.PI*2;he.push(new V(Math.cos(q)*Ie,0,Math.sin(q)*Ie))}const je=new tn().setFromPoints(he),Ve=new Fr({color:k,transparent:!0,opacity:Qe}),R=new fT(je,Ve);return R.rotation.x=qe,R.rotation.z=Ue,h.push(je,Ve),d.add(R),R},X=U(2.85,3718648,.24,.42,-.28),J=U(3.15,16096779,.16,-.58,.35),de=ih.map(Ie=>SN(Ie.lat,Ie.lon,g*1.015)),Q=new Ha(.055,14,14),z=new Mp(.085,.125,24),ce=new _s({color:3718648}),ue=new _s({color:15680580}),B=new _s({color:16096779}),ae=new _s({color:15680580,side:vi,transparent:!0,opacity:.65});h.push(Q,z,ce,ue,B,ae);const Ne=[];ih.forEach((Ie,k)=>{const Qe=de[k],qe=Ie.kind==="threat"?ue:Ie.kind==="amber"?B:ce,Ue=new li(Q,qe);if(Ue.position.copy(Qe),d.add(Ue),Ie.kind==="threat"){const he=new li(z,ae);he.position.copy(Qe.clone().multiplyScalar(1.01)),he.lookAt(Qe.clone().multiplyScalar(2)),d.add(he),Ne.push(he)}});const W=new Ha(.036,10,10),fe=new Fr({color:3718648,transparent:!0,opacity:.38}),Te=new Fr({color:15680580,transparent:!0,opacity:.62}),ie=new Fr({color:16096779,transparent:!0,opacity:.52});h.push(W,fe,Te,ie);const Pe=[];cy.forEach(([Ie,k,Qe],qe)=>{const Ue=de[Ie],he=de[k];if(!Ue||!he)return;const wt=Ue.clone().add(he).multiplyScalar(.5),je=Ue.distanceTo(he)*.42;wt.normalize().multiplyScalar(g+je);const Ve=new xT(Ue,wt,he),R=Ve.getPoints(36),T=new tn().setFromPoints(R),q=Qe==="crimson"?Te:Qe==="amber"?ie:fe;h.push(T),d.add(new yp(T,q));const pe=Qe==="crimson"?ue:Qe==="amber"?B:ce,le=new li(W,pe);d.add(le),Pe.push({curve:Ve,mesh:le,speed:Qe==="crimson"?.34:.22,offset:qe*.19%1})});let me=0,He=0,Ye=0,nt=0;const Nt=Ie=>{me=(Ie.clientX/window.innerWidth-.5)*2,He=(Ie.clientY/window.innerHeight-.5)*2};window.addEventListener("mousemove",Nt,{passive:!0});const vt=new ResizeObserver(()=>{if(!u||!c)return;const Ie=c.clientWidth||window.innerWidth,k=c.clientHeight||window.innerHeight;Ie<=0||k<=0||(M.aspect=Ie/k,M.updateProjectionMatrix(),u.setSize(Ie,k))});vt.observe(c);const Kt=performance.now(),Zt=()=>{const Ie=(performance.now()-Kt)/1e3;Ye+=(me-Ye)*.045,nt+=(He-nt)*.045,d.rotation.y=Ie*.14+Ye*.35,d.rotation.x=.22+nt*.18,X.rotation.z=-.28+Ie*.08,J.rotation.z=.35-Ie*.06;const k=1+.28*Math.sin(Ie*3.4);Ne.forEach(Qe=>Qe.scale.setScalar(k)),Pe.forEach(Qe=>{const qe=(Ie*Qe.speed+Qe.offset)%1;Qe.curve.getPoint(qe,Qe.mesh.position)}),M.position.x=-1.35+Ye*.35,M.position.y=.35-nt*.25,M.lookAt(.45,0,0),u==null||u.render(v,M),f=requestAnimationFrame(Zt)};return f=requestAnimationFrame(Zt),()=>{cancelAnimationFrame(f),window.removeEventListener("mousemove",Nt),vt.disconnect(),u&&(u.domElement.removeEventListener("webglcontextlost",x),u.dispose()),h.forEach(Ie=>Ie.dispose())}}catch{o(!0),u&&u.dispose();return}},[s]);const l=()=>{if(t&&!e){i("sign_in");return}n()};return a.jsxs("div",{className:"landing-root","data-testid":"landing-page",children:[a.jsx("div",{className:"landing-canvas-layer",ref:r,children:s&&a.jsx(EN,{})}),a.jsx("div",{className:"landing-vignette","aria-hidden":"true"}),a.jsx("header",{className:"landing-topbar",children:a.jsxs("div",{className:"landing-topbar-inner",children:[a.jsxs("div",{className:"landing-brand",children:[a.jsx(mc,{size:32,variant:"header"}),a.jsxs("div",{className:"landing-brand-text",children:[a.jsx("span",{className:"landing-brand-name",children:"SentinelKYC"}),a.jsx("span",{className:"landing-brand-divider","aria-hidden":"true",children:"/"}),a.jsx("span",{className:"landing-brand-sub",children:"AUTONOMOUS IDENTITY TELEMETRY"})]})]}),a.jsxs("nav",{className:"landing-nav","aria-label":"Landing Navigation",children:[a.jsx("a",{href:"#architecture",className:"landing-nav-link",children:"Architecture"}),a.jsx("a",{href:"#capabilities",className:"landing-nav-link",children:"Capabilities"}),t&&!e&&a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"landing-signin-btn",onClick:()=>i("sign_in"),children:"Sign In"}),t&&e&&a.jsx("div",{className:"landing-user-chip",children:a.jsx(Qv,{})}),a.jsxs("button",{type:"button",className:"btn btn-primary btn-sm","data-testid":"topbar-enter-console-btn",onClick:l,children:["Launch Command Console",a.jsx(BE,{size:13})]})]})]})}),a.jsxs("main",{className:"landing-main",children:[a.jsxs("section",{className:"landing-hero",children:[a.jsxs("div",{className:"landing-hero-copy",children:[a.jsxs("div",{className:"landing-eyebrow",children:[a.jsx("span",{className:"landing-status-dot","aria-hidden":"true"}),"MULTIMODAL BIOMETRIC & GRAPH DEFENSE PLATFORM"]}),a.jsx("h1",{className:"landing-headline",children:"Defeat Deepfakes and Synthetic Mule Rings Before Account Origination"}),a.jsx("p",{className:"landing-subheadline",children:"Real-time liveness forensics, document tampering analysis, multi-entity link graphs, and calibrated risk routing with exact Coalition Shapley explainability."}),a.jsxs("div",{className:"landing-cta-row",children:[a.jsxs("button",{type:"button",className:"landing-cta-primary btn-cta-hero","data-testid":"enter-console-btn",onClick:l,children:[a.jsx("span",{children:"Launch Command Console"}),a.jsx(a_,{size:15})]}),a.jsx("a",{href:"#architecture",className:"landing-cta-secondary",children:"Explore 4-Layer Architecture"})]}),a.jsxs("div",{className:"landing-telemetry-strip",children:[a.jsxs("div",{className:"landing-metric-tile",children:[a.jsx("span",{className:"landing-metric-value",children:"R1–R4"}),a.jsx("span",{className:"landing-metric-label",children:"Signal Fusion"})]}),a.jsxs("div",{className:"landing-metric-tile",children:[a.jsx("span",{className:"landing-metric-value",children:"2^7"}),a.jsx("span",{className:"landing-metric-label",children:"Exact Shapley Attribution"})]}),a.jsxs("div",{className:"landing-metric-tile",children:[a.jsx("span",{className:"landing-metric-value",children:"5-Tier"}),a.jsx("span",{className:"landing-metric-label",children:"Adaptive Policy Routing"})]}),a.jsxs("div",{className:"landing-metric-tile",children:[a.jsx("span",{className:"landing-metric-value",children:"HMAC / SHA-256"}),a.jsx("span",{className:"landing-metric-label",children:"Hash-Chained Audit Log"})]})]})]}),a.jsx("aside",{className:"landing-telemetry-hud","aria-label":"Live Network Threat Readout",children:a.jsxs("div",{className:"hud-panel",children:[a.jsxs("div",{className:"hud-emblem-bar",children:[a.jsx(mc,{size:44,variant:"hero"}),a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",style:{color:"var(--accent-sky)"},children:"AUTONOMOUS CORE"}),a.jsx("div",{className:"mono",style:{fontSize:12,fontWeight:700,color:"var(--text-bright)"},children:"SENTINEL ENGINE v4.2"})]}),a.jsx("span",{className:"badge badge-cyan",style:{marginLeft:"auto"},children:"LIVE"})]}),a.jsxs("div",{className:"hud-panel-header",children:[a.jsx("span",{className:"mono",children:"MESH // RING-TOPOLOGY MONITOR"}),a.jsx("span",{className:"mono",style:{fontSize:10,color:"#34d399"},children:"SYNCED"})]}),a.jsxs("div",{className:"hud-row",children:[a.jsx("span",{className:"hud-key",children:"ACTIVE GEODESIC NODES"}),a.jsx("span",{className:"hud-val mono",children:"12 CORRIDORS"})]}),a.jsxs("div",{className:"hud-row",children:[a.jsx("span",{className:"hud-key",children:"MULE-RING CLUSTER ISOLATION"}),a.jsx("span",{className:"hud-val mono",style:{color:"#f87171"},children:"RING-ALPHA (3 LINKED)"})]}),a.jsxs("div",{className:"hud-row",children:[a.jsx("span",{className:"hud-key",children:"CALIBRATION ENGINE"}),a.jsx("span",{className:"hud-val mono",children:"SIGMOID + 5-BOOT"})]}),a.jsxs("div",{className:"hud-row",children:[a.jsx("span",{className:"hud-key",children:"ATTESTATION CHAIN"}),a.jsx("span",{className:"hud-val mono",style:{color:"#34d399"},children:"VERIFIED SHA-256"})]})]})})]}),a.jsxs("section",{id:"architecture",className:"landing-section",children:[a.jsxs("div",{className:"landing-section-head",children:[a.jsx("span",{className:"micro-label",style:{color:"var(--accent-sky)"},children:"SYSTEM ARCHITECTURE"}),a.jsx("h2",{className:"landing-section-title",children:"4-Layer Autonomous Defense Matrix"})]}),a.jsxs("div",{className:"landing-matrix-grid",children:[a.jsxs("article",{className:"landing-matrix-card",children:[a.jsxs("div",{className:"matrix-card-top",children:[a.jsx("span",{className:"matrix-index mono",children:"01 / Biometric Liveness & Replay"}),a.jsx(QE,{size:16,color:"#38bdf8"})]}),a.jsx("p",{className:"matrix-card-desc",children:"Dynamic challenge-response verification combined with spatial moiré scanline detection, boundary chroma-bleed analysis, and frame-level spoofing telemetry."}),a.jsxs("div",{className:"matrix-card-tags",children:[a.jsx("span",{className:"tag-chip",children:"R1 LIVENESS"}),a.jsx("span",{className:"tag-chip",children:"REPLAY GUARD"})]})]}),a.jsxs("article",{className:"landing-matrix-card",children:[a.jsxs("div",{className:"matrix-card-top",children:[a.jsx("span",{className:"matrix-index mono",children:"02 / Document Forensics & Cross-Check"}),a.jsx(KE,{size:16,color:"#38bdf8"})]}),a.jsx("p",{className:"matrix-card-desc",children:"Error Level Analysis (ELA) tamper heatmaps, Verhoeff & PAN structural checksum validation, and deterministic form-to-document identity reconciliation."}),a.jsxs("div",{className:"matrix-card-tags",children:[a.jsx("span",{className:"tag-chip",children:"R2 FORENSICS"}),a.jsx("span",{className:"tag-chip",children:"ELA HEATMAP"})]})]}),a.jsxs("article",{className:"landing-matrix-card",children:[a.jsxs("div",{className:"matrix-card-top",children:[a.jsx("span",{className:"matrix-index mono",children:"03 / Entity-Link Ring Topology"}),a.jsx(Wr,{size:16,color:"#f59e0b"})]}),a.jsx("p",{className:"matrix-card-desc",children:"Multi-entity bipartite graph analysis correlating shared devices, IP subnets, telephony, and identity tokens to propagate Bayesian log-odds ring contagion."}),a.jsxs("div",{className:"matrix-card-tags",children:[a.jsx("span",{className:"tag-chip",children:"R3 LINK GRAPH"}),a.jsx("span",{className:"tag-chip",children:"MULE CLUSTERS"})]})]}),a.jsxs("article",{className:"landing-matrix-card",children:[a.jsxs("div",{className:"matrix-card-top",children:[a.jsx("span",{className:"matrix-index mono",children:"04 / Calibrated Policy & Active Learning"}),a.jsx(ap,{size:16,color:"#10b981"})]}),a.jsx("p",{className:"matrix-card-desc",children:"Epistemic uncertainty escalation, product-specific expected-cost optimization, analyst feedback ingestion, and Champion/Challenger model promotion gates."}),a.jsxs("div",{className:"matrix-card-tags",children:[a.jsx("span",{className:"tag-chip",children:"R4 POLICY"}),a.jsx("span",{className:"tag-chip",children:"2^7 SHAPLEY"})]})]})]})]}),a.jsxs("section",{id:"capabilities",className:"landing-compliance-strip",children:[a.jsxs("div",{className:"compliance-item",children:[a.jsx(sp,{size:16,color:"#38bdf8"}),a.jsxs("div",{children:[a.jsx("div",{className:"compliance-title",children:"Maker-Checker Dual Control"}),a.jsx("div",{className:"compliance-sub",children:"Two-person sign-off on hard rejections & policy promotions"})]})]}),a.jsxs("div",{className:"compliance-item",children:[a.jsx(cf,{size:16,color:"#10b981"}),a.jsxs("div",{children:[a.jsx("div",{className:"compliance-title",children:"PII Redaction by Default"}),a.jsx("div",{className:"compliance-sub",children:"Tokenized views across queues, exports & audit streams"})]})]}),a.jsxs("div",{className:"compliance-item",children:[a.jsx(tp,{size:16,color:"#f59e0b"}),a.jsxs("div",{children:[a.jsx("div",{className:"compliance-title",children:"Champion / Challenger Model Gating"}),a.jsx("div",{className:"compliance-sub",children:"Automated ROC-AUC, ECE & fairness parity regression checks"})]})]}),a.jsxs("div",{className:"compliance-item",children:[a.jsx(nb,{size:16,color:"#38bdf8"}),a.jsxs("div",{children:[a.jsx("div",{className:"compliance-title",children:"RBI V-CIP & DPDP Aligned Controls"}),a.jsx("div",{className:"compliance-sub",children:"Human-in-the-loop escalation & configurable retention TTL"})]})]})]})]})]})}function wN({activeRole:t,onModelPromoted:e}){const[n,i]=I.useState(null),[r,s]=I.useState(null),[o,l]=I.useState(null),[c,u]=I.useState(!0),[f,h]=I.useState(!1),[p,m]=I.useState(null),[v,M]=I.useState("all"),x=I.useCallback(async()=>{u(!0),m(null);try{const[S,E]=await Promise.all([Cb(),Fb()]);i(S),s(E)}catch(S){m(S instanceof Error?S.message:"Unable to load learning & fairness telemetry")}finally{u(!1)}},[]);I.useEffect(()=>{x()},[x]);const d=async()=>{h(!0),m(null);try{const S=await Rb(t);l(S),await x(),S.promoted&&e()}catch(S){m(S instanceof Error?S.message:"Retraining pipeline failed")}finally{h(!1)}},g=((r==null?void 0:r.segments)??[]).filter(S=>v==="all"||S.segment_axis===v),_=n?n.after_metrics.auc-n.before_metrics.auc:0;return a.jsxs("div",{"data-testid":"learning-workspace",children:[p&&a.jsx("div",{className:"banner-alert banner-error",role:"alert",children:a.jsx("span",{children:p})}),a.jsxs("div",{className:"kpi-grid",children:[a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Active Champion Version"}),a.jsx("span",{className:"kpi-value",style:{color:"#38bdf8"},children:(n==null?void 0:n.current_model_version)??"—"}),a.jsx("span",{className:"kpi-delta",children:n!=null&&n.champion_promoted?"Challenger promoted":"Baseline active"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Champion ROC-AUC"}),a.jsx("span",{className:"kpi-value",style:{color:"#34d399"},children:n?n.champion_auc.toFixed(4):"—"}),a.jsxs("span",{className:"kpi-delta",children:["Delta vs Before: ",_>=0?"+":"",_.toFixed(4)]})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Analyst Feedback / Overrides"}),a.jsx("span",{className:"kpi-value",children:n?`${n.total_feedback_count} / ${n.override_count}`:"—"}),a.jsx("span",{className:"kpi-delta",children:"Labeled cases / Agent overrides"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Score Drift (Mean p_fraud)"}),a.jsx("span",{className:"kpi-value",children:r?`${(r.current_mean_p_fraud*100).toFixed(1)}%`:"—"}),a.jsxs("span",{className:"kpi-delta",children:["Baseline:"," ",r?`${(r.baseline_mean_p_fraud*100).toFixed(1)}%`:"—"]})]})]}),a.jsxs("div",{className:"split-workspace",children:[a.jsxs("section",{className:"card",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(ab,{size:15,color:"#38bdf8"}),"Champion / Challenger Feedback Learning Loop"]}),a.jsx("p",{className:"card-subtitle",children:"Retrains fusion + calibration on analyst ground truth & promotes only if challenger AUC improves"})]}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:x,disabled:c,children:a.jsx(Ei,{size:12,className:c?"spinner":""})}),a.jsx("button",{type:"button",className:"btn btn-primary btn-sm","data-testid":"retrain-btn",onClick:d,disabled:f,children:f?a.jsxs(a.Fragment,{children:[a.jsx(On,{size:12,className:"spinner"}),"Retraining..."]}):a.jsxs(a.Fragment,{children:[a.jsx(OE,{size:12}),"Retrain & Evaluate Challenger"]})})]})]}),a.jsxs("div",{className:"card-body",children:[o&&a.jsx("div",{className:`banner-alert ${o.promoted?"banner-success":"banner-info"}`,style:{marginBottom:12},children:a.jsxs("span",{children:[a.jsxs("strong",{children:[o.promoted?`Promoted ${o.candidate_version}`:`Retained ${o.champion_version}`,":"]})," ",o.reason]})}),n?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"section-heading",style:{marginTop:0},children:"Before vs After Champion Evaluation Matrix"}),a.jsxs("table",{className:"data-table",style:{marginBottom:14},children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Metric"}),a.jsxs("th",{children:["Before (",n.before_metrics.model_version,")"]}),a.jsxs("th",{children:["After (",n.after_metrics.model_version,")"]}),a.jsx("th",{children:"Delta"})]})}),a.jsx("tbody",{children:[["ROC-AUC",n.before_metrics.auc,n.after_metrics.auc],["Precision",n.before_metrics.precision,n.after_metrics.precision],["Recall",n.before_metrics.recall,n.after_metrics.recall],["False Reject Rate",n.before_metrics.false_reject_rate,n.after_metrics.false_reject_rate],["Accuracy",n.before_metrics.accuracy,n.after_metrics.accuracy]].map(([S,E,w])=>{const y=w-E,P=S==="False Reject Rate"?y<=0:y>=0;return a.jsxs("tr",{children:[a.jsx("td",{style:{fontWeight:600},children:S}),a.jsxs("td",{className:"mono",children:[(E*100).toFixed(2),"%"]}),a.jsxs("td",{className:"mono",style:{color:"var(--text-bright)"},children:[(w*100).toFixed(2),"%"]}),a.jsxs("td",{className:"mono",style:{color:P?"#34d399":"#f87171"},children:[y>=0?"+":"",(y*100).toFixed(2),"%"]})]},S)})})]}),n.example_shifted_case&&a.jsxs("div",{className:"card-elevated",style:{padding:11,marginBottom:14},children:[a.jsx("div",{className:"micro-label",style:{marginBottom:5},children:"Shifted Mule-Ring Case Proof (Feedback + Retrain Impact)"}),a.jsxs("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:10,fontSize:12},children:[a.jsx("span",{className:"mono",style:{fontWeight:700,color:"var(--accent-sky)"},children:String(n.example_shifted_case.case_id??"case_ring_peer")}),typeof n.example_shifted_case.before_p_fraud=="number"&&a.jsxs("span",{className:"badge badge-medium",children:["Before: ",(n.example_shifted_case.before_p_fraud*100).toFixed(1),"%"]}),a.jsx(a_,{size:13,color:"#94a3b8"}),typeof n.example_shifted_case.after_p_fraud=="number"&&a.jsxs("span",{className:"badge badge-high",children:["After: ",(n.example_shifted_case.after_p_fraud*100).toFixed(1),"%"]}),n.example_shifted_case.before_action&&n.example_shifted_case.after_action&&a.jsxs("span",{className:"mono",style:{fontSize:11,color:"var(--text-secondary)"},children:[String(n.example_shifted_case.before_action)," →"," ",String(n.example_shifted_case.after_action)]})]}),n.example_shifted_case.reason&&a.jsx("div",{style:{fontSize:11.5,color:"var(--text-secondary)",marginTop:5},children:String(n.example_shifted_case.reason)})]}),a.jsx("div",{className:"section-heading",children:"Model Evaluation History"}),a.jsx("div",{className:"table-scroll",style:{maxHeight:200},children:a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Version"}),a.jsx("th",{children:"AUC"}),a.jsx("th",{children:"Recall"}),a.jsx("th",{children:"FRR"}),a.jsx("th",{children:"Samples"})]})}),a.jsx("tbody",{children:n.history.map((S,E)=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",children:S.model_version}),a.jsx("td",{className:"mono",children:S.auc.toFixed(4)}),a.jsxs("td",{className:"mono",children:[(S.recall*100).toFixed(1),"%"]}),a.jsxs("td",{className:"mono",children:[(S.false_reject_rate*100).toFixed(2),"%"]}),a.jsx("td",{className:"mono",children:S.eval_sample_count})]},`${S.model_version}-${E}`))})]})})]}):a.jsxs("div",{className:"empty-state",children:[a.jsx(On,{size:22,className:"spinner",color:"#38bdf8"}),a.jsx("span",{children:"Loading model learning metrics..."})]})]})]}),a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(tp,{size:15,color:"#f59e0b"}),"Fairness & Score Drift Telemetry"]}),a.jsx("p",{className:"card-subtitle",children:"Monitors FRR disparity across lighting, device class & region segments"})]})}),a.jsxs("div",{className:"card-body",children:[a.jsxs("div",{className:"section-heading",style:{marginTop:0},children:[a.jsx(yo,{size:13,color:"#f59e0b"}),"Active Drift & Fairness Alerts (",(r==null?void 0:r.alerts.length)??0,")"]}),r&&r.alerts.length>0?a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:7,marginBottom:14},children:r.alerts.map(S=>a.jsxs("div",{className:`banner-alert ${S.severity==="critical"?"banner-error":S.severity==="warning"?"banner-warn":"banner-info"}`,style:{marginBottom:0},children:[a.jsxs("span",{children:[a.jsx(Zr,{size:13,style:{verticalAlign:"text-bottom",marginRight:5}}),a.jsxs("strong",{className:"mono",children:["[",S.alert_type,"]"]})," ",S.message]}),a.jsxs("span",{className:"mono",style:{fontSize:11},children:[S.metric_value.toFixed(3)," / ",S.threshold.toFixed(3)]})]},S.alert_id))}):a.jsx("div",{className:"banner-alert banner-success",style:{marginBottom:14},children:a.jsx("span",{children:"No score drift, fraud spike, or segment fairness gap alerts active."})}),a.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:["all","lighting","device_class","region"].map(S=>a.jsx("button",{type:"button",className:`toggle-pill ${v===S?"active-cyan":""}`,onClick:()=>M(S),children:S==="all"?"All Axes":S},S))}),a.jsx("div",{className:"table-scroll",style:{maxHeight:360},children:a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Axis"}),a.jsx("th",{children:"Segment"}),a.jsx("th",{children:"Samples"}),a.jsx("th",{children:"FRR"}),a.jsx("th",{children:"Approval"}),a.jsx("th",{children:"Mean p(fraud)"}),a.jsx("th",{children:"Status"})]})}),a.jsxs("tbody",{children:[g.map(S=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",style:{color:"var(--text-muted)"},children:S.segment_axis}),a.jsx("td",{className:"mono",style:{fontWeight:600},children:S.segment_value}),a.jsx("td",{className:"mono",children:S.sample_count}),a.jsxs("td",{className:"mono",children:[(S.false_reject_rate*100).toFixed(1),"%"]}),a.jsxs("td",{className:"mono",children:[(S.approval_rate*100).toFixed(1),"%"]}),a.jsxs("td",{className:"mono",children:[(S.avg_p_fraud*100).toFixed(1),"%"]}),a.jsx("td",{children:a.jsx("span",{className:`badge ${S.alert?"badge-high":"badge-low"}`,children:S.alert?"GAP ALERT":"NOMINAL"})})]},`${S.segment_axis}-${S.segment_value}`)),g.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:7,style:{textAlign:"center",color:"var(--text-muted)"},children:"No segment metrics available."})})]})]})})]})]})]})]})}function M0(t){return new Promise((e,n)=>{const i=new FileReader;i.onload=()=>{typeof i.result=="string"?e(i.result):n(new Error("Unable to read file as base64 data URL"))},i.onerror=()=>n(new Error("File read failed")),i.readAsDataURL(t)})}function TN(t){return new Promise((e,n)=>{const i=URL.createObjectURL(t),r=document.createElement("video");r.preload="metadata",r.muted=!0,r.playsInline=!0,r.onloadeddata=()=>{try{const s=document.createElement("canvas");s.width=r.videoWidth||320,s.height=r.videoHeight||240;const o=s.getContext("2d");if(!o){URL.revokeObjectURL(i),n(new Error("Canvas 2D context unavailable"));return}o.drawImage(r,0,0,s.width,s.height);const l=s.toDataURL("image/jpeg",.9);URL.revokeObjectURL(i),e(l)}catch(s){URL.revokeObjectURL(i),n(s)}},r.onerror=()=>{URL.revokeObjectURL(i),n(new Error("Unable to decode uploaded video frame"))},r.src=i})}function AN({deterministicMode:t,onDeterministicModeChange:e,challenge:n,onChallengeLoaded:i,challengeResponse:r,onChallengeResponseChange:s,selfieB64:o,onSelfieChange:l,idImageB64:c,onIdImageChange:u}){const[f,h]=I.useState(!1),[p,m]=I.useState(null),[v,M]=I.useState(!1),[x,d]=I.useState(null),g=I.useRef(null),_=I.useRef(null),S=I.useCallback(()=>{_.current&&(_.current.getTracks().forEach(C=>C.stop()),_.current=null),M(!1)},[]),E=I.useCallback(async C=>{h(!0),m(null);try{const N=await gb(C);i(N),C&&N.deterministic_token&&s(N.deterministic_token)}catch(N){m(N instanceof Error?N.message:"Unable to fetch challenge prompt")}finally{h(!1)}},[i,s]);I.useEffect(()=>{E(t)},[t,E]),I.useEffect(()=>()=>{S()},[S]);const w=async()=>{if(d(null),!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){d("Webcam API unavailable in this browser context. Please use file upload.");return}try{const C=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1});_.current=C,M(!0),requestAnimationFrame(()=>{g.current&&(g.current.srcObject=C,g.current.play().catch(()=>{}))})}catch(C){d(C instanceof Error?`Camera unavailable (${C.message}). Use file upload fallback below.`:"Camera unavailable. Use file upload fallback below.")}},y=()=>{const C=g.current;if(!C)return;const N=document.createElement("canvas");N.width=C.videoWidth||480,N.height=C.videoHeight||360;const O=N.getContext("2d");O&&(O.drawImage(C,0,0,N.width,N.height),l(N.toDataURL("image/jpeg",.9)),S())},b=async C=>{if(C)try{if(C.type.startsWith("video/")){const N=await TN(C);l(N)}else{const N=await M0(C);l(N)}}catch(N){d(N instanceof Error?N.message:"Failed to process selfie/video file")}},P=async C=>{if(C)try{const N=await M0(C);u(N)}catch(N){d(N instanceof Error?N.message:"Failed to process ID image file")}};return a.jsxs("div",{className:"challenge-panel","data-testid":"challenge-widget",children:[a.jsxs("div",{className:"challenge-header",children:[a.jsxs("div",{children:[a.jsx("strong",{style:{fontSize:12,color:"var(--text-bright)",letterSpacing:"0.02em"},children:"R1 Liveness Challenge Agent"}),a.jsx("div",{style:{fontSize:11,color:"var(--text-muted)"},children:"Dynamic liveness directive + live webcam capture or artifact upload"})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[a.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:5,fontSize:11.5,cursor:"pointer",fontWeight:600,color:"var(--text-secondary)"},children:[a.jsx("input",{type:"checkbox","data-testid":"deterministic-mode-toggle",checked:t,onChange:C=>e(C.target.checked)}),"Deterministic Test Mode"]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"new-challenge-btn",onClick:()=>E(t),disabled:f,children:[a.jsx(Ei,{size:12,className:f?"spinner":""}),"New Challenge"]})]})]}),p&&a.jsx("div",{className:"banner-alert banner-error",style:{marginBottom:9},children:a.jsx("span",{children:p})}),n?a.jsxs("div",{className:"challenge-prompt-box","data-testid":"challenge-prompt-box",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:4},children:[a.jsx("span",{className:"badge badge-cyan",children:n.challenge_type}),a.jsxs("span",{className:"mono",style:{fontSize:10.5,color:"var(--text-muted)"},children:["CHALLENGE ",n.challenge_id]})]}),a.jsx("div",{style:{fontSize:13,fontWeight:700,color:"var(--text-bright)"},children:n.prompt_text}),n.deterministic_token&&a.jsxs("div",{style:{fontSize:11,color:"var(--accent-sky)",marginTop:4},className:"mono",children:["DET TOKEN: ",n.deterministic_token]})]}):a.jsx("div",{className:"challenge-prompt-box",style:{color:"var(--text-muted)"},children:"Loading challenge directive..."}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"challenge-response-input",className:"field-label",children:"Challenge Response Token / Confirmation"}),a.jsx("input",{id:"challenge-response-input","data-testid":"challenge-response-input",className:"input mono",type:"text",autoComplete:"off",placeholder:"Enter spoken phrase, digits, or action confirmation...",value:r,onChange:C=>s(C.target.value)})]}),x&&a.jsx("div",{className:"banner-alert banner-warn",style:{marginTop:9,marginBottom:0},children:a.jsxs("span",{children:[a.jsx(lb,{size:13,style:{verticalAlign:"text-bottom",marginRight:5}}),x]})}),a.jsxs("div",{className:"media-upload-grid",children:[a.jsxs("div",{className:"media-box",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsx("strong",{style:{fontSize:11.5,color:"var(--text-primary)"},children:"Selfie / Video Frame"}),o&&a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",style:{padding:"2px 7px",fontSize:10.5},onClick:()=>l(""),children:"Clear"})]}),v?a.jsxs(a.Fragment,{children:[a.jsx("video",{ref:g,autoPlay:!0,playsInline:!0,muted:!0,className:"media-preview"}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:y,children:"Capture Frame"}),a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:S,children:"Cancel"})]})]}):o?a.jsx("img",{src:o,alt:"Selfie preview",className:"media-preview"}):a.jsxs("div",{className:"media-placeholder",children:[a.jsx(fg,{size:18}),a.jsx("span",{children:"No selfie uploaded"})]}),a.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[!v&&a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:w,children:[a.jsx(fg,{size:12}),"Webcam"]}),a.jsxs("label",{className:"btn btn-secondary btn-sm",style:{cursor:"pointer"},children:[a.jsx(Os,{size:12}),"Upload Selfie/Video",a.jsx("input",{type:"file",accept:"image/*,video/*","data-testid":"selfie-file-input",style:{display:"none"},onChange:C=>{var N;return b((N=C.target.files)==null?void 0:N[0])}})]})]})]}),a.jsxs("div",{className:"media-box",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[a.jsx("strong",{style:{fontSize:11.5,color:"var(--text-primary)"},children:"ID Document Image"}),c&&a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",style:{padding:"2px 7px",fontSize:10.5},onClick:()=>u(""),children:"Clear"})]}),c?a.jsx("img",{src:c,alt:"ID Document preview",className:"media-preview"}):a.jsxs("div",{className:"media-placeholder",children:[a.jsx(Os,{size:18}),a.jsx("span",{children:"No ID image uploaded"})]}),a.jsxs("label",{className:"btn btn-secondary btn-sm",style:{cursor:"pointer",alignSelf:"flex-start"},children:[a.jsx(Os,{size:12}),"Upload ID Card",a.jsx("input",{type:"file",accept:"image/*","data-testid":"id-file-input",style:{display:"none"},onChange:C=>{var N;return P((N=C.target.files)==null?void 0:N[0])}})]})]})]})]})}function CN({activeScenarioId:t,runningScenarioId:e,onRunScenario:n}){const[i,r]=I.useState([]),[s,o]=I.useState(!0),[l,c]=I.useState(null),u=I.useCallback(async()=>{o(!0),c(null);try{const f=await vb();r(f)}catch(f){c(f instanceof Error?f.message:"Unable to load guided demo scenarios")}finally{o(!1)}},[]);return I.useEffect(()=>{u()},[u]),a.jsxs("section",{className:"card demo-strip","data-testid":"guided-demo-strip",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(rb,{size:15,color:"#38bdf8"}),"Live Threat & Verification Scenarios (3 Benchmarks)"]}),a.jsx("p",{className:"card-subtitle",children:"Executes live R1-R4 detection, graph velocity, calibrated fusion & exact coalition Shapley via POST /api/demo/run/{scenario_id}"})]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:u,disabled:s,children:[a.jsx(Ei,{size:12,className:s?"spinner":""}),"Reload"]})]}),a.jsxs("div",{className:"card-body",children:[l&&a.jsx("div",{className:"banner-alert banner-error",style:{marginBottom:0},children:a.jsx("span",{children:l})}),s&&i.length===0&&a.jsxs("div",{className:"empty-state",style:{padding:14},children:[a.jsx(Ei,{size:18,className:"spinner"}),a.jsx("span",{children:"Loading telemetry scenarios..."})]}),i.length>0&&a.jsx("div",{className:"demo-grid",children:i.map((f,h)=>{const p=e===f.scenario_id,m=t===f.scenario_id,v=f.expected_risk_band==="low"?"badge-low":f.expected_risk_band==="medium"?"badge-medium":"badge-high";return a.jsxs("button",{type:"button","data-testid":`demo-scenario-btn-${f.scenario_id}`,className:`demo-btn demo-card ${m?"active":""}`,onClick:()=>n(f.scenario_id),disabled:e!==null,children:[a.jsxs("div",{className:"demo-btn-top",children:[a.jsxs("span",{className:"demo-btn-title",children:["0",h+1," / ",f.title]}),a.jsxs("span",{className:`badge ${v}`,children:[f.expected_risk_band," risk"]})]}),a.jsx("p",{className:"demo-btn-desc",children:f.description}),a.jsxs("div",{className:"demo-highlights",children:[a.jsx("span",{className:"tag-chip",children:or(f.product_type)}),f.highlights.slice(0,2).map((M,x)=>a.jsx("span",{className:"tag-chip",children:M},x))]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontSize:11,fontWeight:700,color:"#38bdf8",marginTop:"auto",fontFamily:"var(--font-mono)",textTransform:"uppercase",letterSpacing:"0.04em"},children:[a.jsx(f_,{size:11}),p?"Executing Pipeline...":"Execute Live Screening"]})]},f.scenario_id)})})]})]})}function RN(t){const e=`${(t.score*100).toFixed(1)}%`,n=`${(t.confidence*100).toFixed(0)}%`;return t.reasons&&t.reasons.length>0?`Sub-score ${e} (conf ${n}): ${t.reasons.join("; ")}.`:`Sub-score ${e} (conf ${n}) computed in ${t.detector_mode} mode.`}function NN({value:t,band:e}){const n=Math.max(0,Math.min(1,t)),i=e==="high"?"#ef4444":e==="medium"?"#f59e0b":"#10b981",s=Math.PI*34,o=s*(1-n);return a.jsxs("svg",{width:"88",height:"50",viewBox:"0 0 88 50","aria-hidden":"true",children:[a.jsx("path",{d:"M 10 44 A 34 34 0 0 1 78 44",fill:"none",stroke:"#1e293b",strokeWidth:"6",strokeLinecap:"round"}),a.jsx("path",{className:"risk-gauge-arc",d:"M 10 44 A 34 34 0 0 1 78 44",fill:"none",stroke:i,strokeWidth:"6",strokeLinecap:"round",strokeDasharray:s,strokeDashoffset:o}),a.jsxs("text",{x:"44",y:"41",textAnchor:"middle",fill:"#f8fafc",fontSize:"12",fontWeight:"700",fontFamily:"JetBrains Mono, monospace",children:[(n*100).toFixed(0),"%"]})]})}function uy({result:t,loading:e,uploadedSelfieB64:n,uploadedIdB64:i,onInspectCluster:r}){const[s,o]=I.useState(null),[l,c]=I.useState(!1),[u,f]=I.useState(!1);if(e)return a.jsxs("div",{className:"card","data-testid":"screening-result-loading",children:[a.jsx("div",{className:"card-header",children:a.jsx("h2",{className:"card-title",children:"Live Screening Telemetry"})}),a.jsxs("div",{className:"empty-state",children:[a.jsx(GE,{size:26,className:"spinner",color:"#38bdf8"}),a.jsx("strong",{style:{color:"var(--text-bright)"},children:"Executing R1-R4 Identity & Deepfake Pipeline..."}),a.jsx("span",{children:"Evaluating liveness challenge, document ELA forensics, graph velocity & coalition Shapley attributions."})]})]});if(!t)return a.jsxs("div",{className:"card","data-testid":"screening-result-empty",children:[a.jsx("div",{className:"card-header",children:a.jsx("h2",{className:"card-title",children:"Live Screening Telemetry"})}),a.jsxs("div",{className:"empty-state",children:[a.jsx(sp,{size:30,color:"#38bdf8"}),a.jsx("strong",{style:{color:"var(--text-bright)"},children:"Awaiting Onboarding Telemetry"}),a.jsx("span",{children:"Execute a Guided Scenario above or submit an onboarding session to inspect calibrated risk, epistemic uncertainty, Shapley attributions & ELA heatmaps."})]})]});const{decision:h,signal_results:p,discrepancies:m,linked_case_ids:v,cluster_id:M,case_id:x}=t,d=v_(h.action),g=Ys(h.p_fraud),_=p.map(C=>{var N;return(N=C.artifacts)==null?void 0:N.ela_heatmap_b64}).find(C=>typeof C=="string"&&C.length>0),S=Bs(_),E=Bs(n),w=Bs(i),y=async()=>{o(null),c(!0);try{await g_(x)}catch(C){o(C instanceof Error?C.message:"Failed to download audit JSON")}finally{c(!1)}},b=async()=>{o(null),f(!0);try{await x_(x)}catch(C){o(C instanceof Error?C.message:"Failed to download audit PDF")}finally{f(!1)}},P=t.synthetic_disclaimer&&!/synthetic|mock|prototype/i.test(t.synthetic_disclaimer)?t.synthetic_disclaimer:"Live R1–R4 pipeline telemetry";return a.jsxs("div",{className:"card result-card","data-testid":"screening-result-card",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:["Live Screening Telemetry",a.jsx("span",{className:"pill pill-version",children:x})]}),a.jsxs("p",{className:"card-subtitle",children:[P," • ",h.model_version," • ",h.policy_version]})]}),a.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"download-report-json-btn",onClick:y,disabled:l,children:[a.jsx(l_,{size:13}),l?"Exporting...":"JSON Report"]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"download-report-pdf-btn",onClick:b,disabled:u,children:[a.jsx(rp,{size:13}),u?"Rendering...":"PDF Report"]})]})]}),a.jsxs("div",{className:"card-body",children:[s&&a.jsx("div",{className:"banner-alert banner-error",role:"alert",children:a.jsx("span",{children:s})}),a.jsxs("div",{className:`decision-banner band-${d}`,"data-testid":"decision-banner",children:[a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",style:{opacity:.85,color:"inherit"},children:"Policy Decision Action"}),a.jsx("div",{style:{fontSize:19,fontWeight:800,letterSpacing:"-0.01em"},"data-testid":"decision-action-label",children:Dl(h.action)}),a.jsxs("div",{style:{fontSize:12,marginTop:3},children:[a.jsx("strong",{children:"Next Best Step:"})," ",h.next_best_step]}),h.shadow_would_have_done&&a.jsxs("div",{className:"mono",style:{fontSize:11,marginTop:3,opacity:.9},children:["Shadow Policy Counterfactual: ",h.shadow_would_have_done]})]}),a.jsxs("div",{style:{textAlign:"right"},children:[a.jsx("div",{className:`badge badge-${d}`,children:h.action}),a.jsxs("div",{style:{fontSize:11.5,marginTop:5},className:"mono",children:["LATENCY ",a.jsxs("strong",{children:[h.latency_ms.toFixed(1)," ms"]})]}),a.jsxs("div",{style:{fontSize:11,marginTop:2},className:"mono",children:["CASE STATUS ",a.jsx("strong",{children:t.case_status})]})]})]}),a.jsxs("div",{className:"score-cards-grid",children:[a.jsxs("div",{className:"score-card",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",children:"Calibrated Fraud Risk"}),a.jsxs("div",{className:"score-number","data-testid":"p-fraud-value",style:{color:g==="high"?"#f87171":g==="medium"?"#fbbf24":"#34d399"},children:[(h.p_fraud*100).toFixed(1),"%"]})]}),a.jsx(NN,{value:h.p_fraud,band:g})]}),a.jsx("div",{className:"progress-track",children:a.jsx("div",{className:"progress-fill",style:{width:`${Math.min(100,Math.max(2,h.p_fraud*100))}%`,backgroundColor:g==="high"?"#ef4444":g==="medium"?"#f59e0b":"#10b981"}})}),a.jsxs("p",{className:"score-explanation",children:["Calibrated probability (",h.p_fraud.toFixed(3),") fusing R1 liveness, R2 forensics/cross-checks & R3 graph velocity."]})]}),a.jsxs("div",{className:"score-card",children:[a.jsxs("div",{className:"score-value-row",children:[a.jsxs("div",{children:[a.jsx("div",{className:"micro-label",children:"Epistemic Uncertainty"}),a.jsxs("div",{className:"score-number","data-testid":"uncertainty-value",children:[(h.uncertainty*100).toFixed(1),"%"]})]}),a.jsx("span",{className:`badge ${h.uncertainty>=.25?"badge-medium":"badge-cyan"}`,children:h.uncertainty>=.25?"Escalation Band":"Nominal"})]}),a.jsx("div",{className:"progress-track",style:{marginTop:12},children:a.jsx("div",{className:"progress-fill",style:{width:`${Math.min(100,Math.max(2,h.uncertainty*100))}%`,backgroundColor:h.uncertainty>=.25?"#f59e0b":"#06b6d4"}})}),a.jsxs("p",{className:"score-explanation",children:["Bootstrap dispersion (",h.uncertainty.toFixed(3),"). Borderline uncertainty routes to re-capture or live agent instead of hard rejection."]})]})]}),a.jsxs("div",{style:{marginBottom:12},children:[a.jsxs("div",{className:"section-heading",style:{marginTop:0},children:[a.jsx(zE,{size:13,color:"#38bdf8"}),"Guardrails Triggered & Decision Rationale"]}),a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginBottom:7},children:[h.guardrail_triggered.length>0?h.guardrail_triggered.map(C=>a.jsx("span",{className:"badge badge-high",children:C},C)):a.jsx("span",{className:"badge badge-low",children:"No Hard Guardrails Triggered"}),M&&a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"badge badge-high",children:[a.jsx(d_,{size:11})," Cluster: ",M," (",v.length," linked)"]}),r&&a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>r(M),children:[a.jsx(Wr,{size:11}),"Inspect Ring Graph"]})]})]}),a.jsx("p",{style:{margin:0,fontSize:12,color:"var(--text-secondary)"},children:h.rationale}),h.llm_narrative&&a.jsxs("p",{style:{margin:"7px 0 0",padding:"7px 10px",background:"var(--bg-elevated)",borderLeft:"2px solid var(--accent-cyan)",fontSize:11.5,color:"var(--text-primary)"},children:[a.jsx(ib,{size:12,color:"#38bdf8",style:{verticalAlign:"text-bottom",marginRight:5}}),h.llm_narrative]})]}),a.jsx("div",{className:"section-heading",children:"Exact Coalition Shapley Contributions"}),a.jsx(__,{attributions:h.attributions}),a.jsxs("div",{className:"section-heading",children:[a.jsx(c_,{size:13,color:"#f59e0b"}),"Cross-Check Discrepancies (",m.length,")"]}),m.length>0?a.jsx("ul",{style:{margin:"0 0 10px",paddingLeft:18,color:"#fca5a5",fontSize:12},children:m.map((C,N)=>a.jsx("li",{children:C},N))}):a.jsx("p",{style:{margin:"0 0 10px",fontSize:12,color:"#34d399"},children:"No form-to-document or cross-check discrepancies detected."}),(S||E||w)&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"section-heading",children:"Forensic Visual Evidence & ELA Heatmap"}),a.jsxs("div",{className:"evidence-images-grid",children:[a.jsxs("div",{className:"evidence-img-card",children:[a.jsx("div",{className:"micro-label",style:{marginBottom:4},children:"Selfie / Frame"}),E?a.jsx("img",{src:E,alt:"Uploaded Selfie"}):a.jsx("div",{className:"evidence-img-empty",children:"Scenario / Server-side sample frame"})]}),a.jsxs("div",{className:"evidence-img-card",children:[a.jsx("div",{className:"micro-label",style:{marginBottom:4},children:"ID Document"}),w?a.jsx("img",{src:w,alt:"Uploaded ID Document"}):a.jsx("div",{className:"evidence-img-empty",children:"Scenario / Server-side sample ID"})]}),a.jsxs("div",{className:"evidence-img-card",children:[a.jsx("div",{className:"micro-label",style:{marginBottom:4},children:"ELA Tamper Heatmap"}),S?a.jsx("img",{src:S,alt:"Error Level Analysis Heatmap"}):a.jsx("div",{className:"evidence-img-empty",children:"No ELA artifact returned"})]})]})]}),a.jsxs("div",{className:"section-heading",children:["Detector Telemetry Matrix (",p.length,")"]}),a.jsx("div",{className:"signal-list",children:p.map((C,N)=>{const O=Ys(C.score);return a.jsxs("div",{className:"signal-item",children:[a.jsxs("div",{className:"signal-header",children:[a.jsxs("div",{children:[a.jsx("strong",{style:{fontSize:12,color:"var(--text-bright)"},children:C.detector_name})," ",a.jsx("span",{className:"tag-chip",children:C.category})," ",a.jsx("span",{className:"tag-chip",children:C.detector_mode})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[a.jsxs("span",{className:"mono",style:{fontSize:11,color:"var(--text-muted)"},children:[C.latency_ms.toFixed(1)," ms"]}),a.jsxs("span",{className:`badge badge-${O}`,children:[(C.score*100).toFixed(0),"%"]})]})]}),a.jsx("p",{className:"score-explanation",children:RN(C)})]},`${C.detector_name}-${N}`)})})]})]})}const E0=[{code:"01",label:"R1 Liveness & Replay",detail:"Challenge & moire scan"},{code:"02",label:"R2 Document ELA & OCR",detail:"Tamper & checksums"},{code:"03",label:"R3 Velocity & Ring Graph",detail:"Device/IP contagion"},{code:"04",label:"R4 Calibrated Fusion & Shapley",detail:"2^7 attribution"}];function PN(t,e,n,i){const r=document.createElement("canvas");r.width=320,r.height=220;const s=r.getContext("2d");if(s)if(t==="genuine"){const c=s.createLinearGradient(0,0,0,220);c.addColorStop(0,"#1e293b"),c.addColorStop(1,"#0f172a"),s.fillStyle=c,s.fillRect(0,0,320,220),s.fillStyle="#334155",s.beginPath(),s.ellipse(160,225,86,56,0,Math.PI,Math.PI*2),s.fill(),s.fillStyle="#d4a684",s.fillRect(146,145,28,32),s.beginPath(),s.ellipse(160,108,42,52,0,0,Math.PI*2),s.fill(),s.fillStyle="#0f172a",s.beginPath(),s.ellipse(160,74,43,24,0,Math.PI,Math.PI*2),s.fill(),s.fillStyle="#0f172a",s.beginPath(),s.arc(143,103,4,0,Math.PI*2),s.arc(177,103,4,0,Math.PI*2),s.fill(),s.strokeStyle="#7c4a35",s.lineWidth=2,s.beginPath(),s.arc(160,124,12,.15*Math.PI,.85*Math.PI),s.stroke(),s.fillStyle="rgba(16, 185, 129, 0.85)",s.font="bold 10px monospace",s.fillText("LIVE_CAPTURE // 60FPS",12,18)}else{s.fillStyle="#070b14",s.fillRect(0,0,320,220),s.strokeStyle="#38bdf8",s.lineWidth=4,s.strokeRect(26,16,268,188),s.fillStyle="#c89b7b",s.beginPath(),s.ellipse(160,110,38,48,0,0,Math.PI*2),s.fill(),s.fillStyle="#0f172a",s.fillRect(142,98,10,6),s.fillRect(168,98,10,6);for(let u=18;u<202;u+=3)s.fillStyle=u%6===0?"rgba(56, 189, 248, 0.34)":"rgba(255, 255, 255, 0.09)",s.fillRect(28,u,264,1);const c=s.createLinearGradient(40,20,240,190);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(224,242,254,0.28)"),c.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=c,s.fillRect(28,18,264,184),s.fillStyle="#f87171",s.font="bold 10px monospace",s.fillText("REPLAY_FRAME // MOIRE_DETECT",36,34)}const o=document.createElement("canvas");o.width=360,o.height=220;const l=o.getContext("2d");if(l)if(t==="genuine"){const c=l.createLinearGradient(0,0,360,220);c.addColorStop(0,"#e0f2fe"),c.addColorStop(1,"#bae6fd"),l.fillStyle=c,l.fillRect(0,0,360,220),l.fillStyle="#0369a1",l.fillRect(0,0,360,36),l.fillStyle="#f8fafc",l.font="bold 12px monospace",l.fillText("IDENTITY CREDENTIAL // VERIFIED",14,22),l.fillStyle="#cbd5e1",l.fillRect(18,52,84,102),l.fillStyle="#d4a684",l.beginPath(),l.arc(60,92,22,0,Math.PI*2),l.fill(),l.fillStyle="#334155",l.fillRect(36,118,48,36),l.fillStyle="#0f172a",l.font="bold 13px monospace",l.fillText((e||"AARAV MEHTA").toUpperCase().slice(0,20),118,72),l.font="11px monospace",l.fillStyle="#1e293b",l.fillText(`DOB: ${n||"1994-06-15"}`,118,98),l.font="bold 13px monospace",l.fillText(`ID: ${(i||"ABCDE1234F").toUpperCase()}`,118,126),l.fillStyle="#0f172a";for(let u=0;u<5;u++)for(let f=0;f<5;f++)((u+f)%2===0||u===2&&f===2)&&l.fillRect(284+f*10,144+u*10,8,8);l.fillStyle="#047857",l.font="bold 10px monospace",l.fillText("CHECKSUM: VALID",18,194)}else{l.fillStyle="#f1f5f9",l.fillRect(0,0,360,220),l.fillStyle="#1e293b",l.fillRect(0,0,360,36),l.fillStyle="#fca5a5",l.font="bold 12px monospace",l.fillText("PAN DOCUMENT // SPLICED REGION",14,22),l.fillStyle="#ef4444",l.fillRect(16,48,92,110),l.fillStyle="#fde047",l.fillRect(22,54,80,98),l.strokeStyle="#dc2626",l.lineWidth=3,l.strokeRect(16,48,92,110),l.fillStyle="#0f172a",l.fillRect(118,56,222,30),l.fillStyle="#ffffff",l.font="bold 13px monospace",l.fillText("ALIAS MISMATCH // FORGED",124,76),l.fillStyle="#1e293b",l.font="12px monospace",l.fillText("DOB: 1981-01-01 (ALTERED)",122,112),l.fillText("ID: ZZZZZ99999",122,136);for(let c=20;c<340;c+=28)l.fillStyle=c%56===0?"rgba(239,68,68,0.22)":"rgba(15,23,42,0.12)",l.fillRect(c,170,20,24);l.fillStyle="#dc2626",l.font="bold 10px monospace",l.fillText("ELA_ANOMALY // TAMPERED_OVERLAY",18,208)}return{selfieDataUrl:r.toDataURL("image/jpeg",.88),idDataUrl:o.toDataURL("image/jpeg",.88)}}function LN({onScreeningComplete:t,onInspectCluster:e}){const[n,i]=I.useState("savings_account"),[r,s]=I.useState("Aarav Mehta"),[o,l]=I.useState("1994-06-15"),[c,u]=I.useState("pan"),[f,h]=I.useState("ABCDE1234F"),[p,m]=I.useState("+919820112233"),[v,M]=I.useState("dev-ent-8821"),[x,d]=I.useState("103.21.58.14"),[g,_]=I.useState("IN-MH"),[S,E]=I.useState(!1),[w,y]=I.useState(null),[b,P]=I.useState(""),[C,N]=I.useState(""),[O,Z]=I.useState(""),[D,$]=I.useState(null),[G,j]=I.useState(!1),[H,U]=I.useState(null),[X,J]=I.useState(null),[de,Q]=I.useState(0),[z,ce]=I.useState(null),[ue,B]=I.useState(null),[ae,Ne]=I.useState({}),W=G||H!==null;I.useEffect(()=>{if(!W)return;Q(0);const me=window.setInterval(()=>{Q(He=>He<E0.length-1?He+1:He)},340);return()=>window.clearInterval(me)},[W]);const fe=()=>{i("savings_account"),s("Priya Sharma"),l("1992-08-21"),u("pan"),h("BXZPS4819K"),m("+919876501122"),M("dev-ent-4410"),d("49.36.118.42"),_("IN-KA"),w!=null&&w.expected_answer?P(w.expected_answer):w!=null&&w.deterministic_token?P(w.deterministic_token):P("verified_action_completed")},Te=me=>{const{selfieDataUrl:He,idDataUrl:Ye}=PN(me,r,o,f);N(He),Z(Ye),$(me)},ie=async me=>{ce(null),U(me),J(me);try{const He=await _b(me);B(He),Ne({}),t()}catch(He){ce(He instanceof Error?He.message:"Guided demo execution failed")}finally{U(null)}},Pe=async me=>{me.preventDefault(),ce(null),j(!0),J(null);try{const He=await m_({product_type:n,applicant_name:r.trim(),dob:o.trim(),id_type:c,id_number:f.trim(),phone:p.trim(),device_id:v.trim(),ip_address:x.trim(),region:g.trim()||"IN-MH",challenge_id:w==null?void 0:w.challenge_id,challenge_response:b.trim()||void 0,deterministic_test_mode:S,selfie_b64:C||void 0,id_image_b64:O||void 0});B(He),Ne({selfie:C||void 0,idImg:O||void 0}),t()}catch(He){ce(He instanceof Error?He.message:"Session screening request failed")}finally{j(!1)}};return a.jsxs("div",{children:[a.jsx(CN,{activeScenarioId:X,runningScenarioId:H,onRunScenario:ie}),(W||ue!==null)&&a.jsxs("section",{className:"pipeline-telemetry-strip","data-testid":"pipeline-telemetry-stepper","aria-label":"4-Stage Agentic Pipeline Telemetry",children:[a.jsxs("div",{className:"pipeline-strip-header",children:[a.jsx("span",{className:"micro-label",style:{color:"var(--accent-sky)"},children:"AGENTIC PIPELINE TELEMETRY"}),a.jsx("span",{className:"mono",style:{fontSize:10.5,color:W?"#38bdf8":"#34d399"},children:W?`EXECUTING STAGE 0${de+1}/04`:ue?`COMPLETED IN ${ue.decision.latency_ms.toFixed(1)} MS`:"READY"})]}),a.jsx("div",{className:"pipeline-stages-grid",children:E0.map((me,He)=>{const Ye=W?He<de?"stage-done":He===de?"stage-active":"stage-pending":"stage-done";return a.jsxs("div",{className:`pipeline-stage-item ${Ye}`,children:[a.jsxs("div",{className:"pipeline-stage-top",children:[a.jsx("span",{className:"mono pipeline-stage-code",children:me.code}),a.jsx("span",{className:"pipeline-stage-title",children:me.label.replace(/^\d+\s+/,"")}),Ye==="stage-active"?a.jsx(On,{size:12,className:"spinner",color:"#38bdf8"}):Ye==="stage-done"?a.jsx(np,{size:12,color:"#34d399"}):a.jsx("span",{className:"pipeline-stage-dot"})]}),a.jsx("div",{className:"pipeline-stage-detail",children:me.detail})]},me.code)})})]}),z&&a.jsx("div",{className:"banner-alert banner-error",role:"alert","data-testid":"onboarding-error",children:a.jsx("span",{children:z})}),a.jsxs("div",{className:"onboarding-workspace",children:[a.jsxs("section",{className:"card",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(sp,{size:15,color:"#38bdf8"}),"Live Onboarding Session Intake"]}),a.jsx("p",{className:"card-subtitle",children:"Real-time R1–R4 biometric, document & graph screening via POST /api/sessions"})]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:fe,children:[a.jsx(cb,{size:12}),"Load Sample Profile"]})]}),a.jsxs("form",{className:"card-body",onSubmit:Pe,"data-testid":"onboarding-form",children:[a.jsxs("div",{className:"form-grid",children:[a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"product-type",className:"field-label",children:"BFSI Product"}),a.jsxs("select",{id:"product-type","data-testid":"input-product-type",className:"select",value:n,onChange:me=>i(me.target.value),children:[a.jsx("option",{value:"savings_account",children:"Savings Account"}),a.jsx("option",{value:"loan",children:"Personal Loan"}),a.jsx("option",{value:"wallet",children:"Digital Wallet"})]})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"applicant-name",className:"field-label",children:"Applicant Full Name"}),a.jsx("input",{id:"applicant-name","data-testid":"input-applicant-name",className:"input",type:"text",autoComplete:"name",required:!0,value:r,onChange:me=>s(me.target.value)})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"dob",className:"field-label",children:"Date of Birth (YYYY-MM-DD)"}),a.jsx("input",{id:"dob","data-testid":"input-dob",className:"input mono",type:"text",autoComplete:"bday",required:!0,placeholder:"YYYY-MM-DD",value:o,onChange:me=>l(me.target.value)})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"id-type",className:"field-label",children:"ID Document Type"}),a.jsxs("select",{id:"id-type","data-testid":"input-id-type",className:"select",value:c,onChange:me=>u(me.target.value),children:[a.jsx("option",{value:"pan",children:"PAN Card"}),a.jsx("option",{value:"aadhaar",children:"Aadhaar (Verhoeff Checksum)"}),a.jsx("option",{value:"passport",children:"Passport"})]})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"id-number",className:"field-label",children:"ID Number"}),a.jsx("input",{id:"id-number","data-testid":"input-id-number",className:"input mono",type:"text",autoComplete:"off",required:!0,value:f,onChange:me=>h(me.target.value)})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"phone",className:"field-label",children:"Phone Number"}),a.jsx("input",{id:"phone","data-testid":"input-phone",className:"input mono",type:"text",autoComplete:"tel",required:!0,value:p,onChange:me=>m(me.target.value)})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"device-id",className:"field-label",children:"Device Fingerprint ID"}),a.jsx("input",{id:"device-id","data-testid":"input-device-id",className:"input mono",type:"text",autoComplete:"off",required:!0,value:v,onChange:me=>M(me.target.value)})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{htmlFor:"ip-address",className:"field-label",children:"IP Address"}),a.jsx("input",{id:"ip-address","data-testid":"input-ip-address",className:"input mono",type:"text",autoComplete:"off",required:!0,value:x,onChange:me=>d(me.target.value)})]}),a.jsxs("div",{className:"form-field full-span",children:[a.jsx("label",{htmlFor:"region",className:"field-label",children:"Region Segment"}),a.jsx("input",{id:"region",className:"input mono",type:"text",autoComplete:"off",value:g,onChange:me=>_(me.target.value)})]})]}),a.jsxs("div",{className:"sample-pair-bar","data-testid":"sample-artifact-generators",children:[a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[a.jsx("span",{className:"micro-label",style:{color:"var(--accent-sky)"},children:"1-Click Client Artifact Synthesis"}),a.jsx("span",{style:{fontSize:11,color:"var(--text-muted)"},children:"Generate canvas Selfie + ID Card pairs for custom form-vs-document tests"})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[a.jsxs("button",{type:"button",className:`btn btn-sm ${D==="genuine"?"btn-approve":"btn-secondary"}`,"data-testid":"attach-genuine-pair-btn",onClick:()=>Te("genuine"),children:[a.jsx(XE,{size:12}),"Attach Genuine Pair"]}),a.jsxs("button",{type:"button",className:`btn btn-sm ${D==="tampered"?"btn-reject":"btn-secondary"}`,"data-testid":"attach-tampered-pair-btn",onClick:()=>Te("tampered"),children:[a.jsx(Zr,{size:12}),"Attach Tampered Pair"]})]})]}),a.jsx(AN,{deterministicMode:S,onDeterministicModeChange:E,challenge:w,onChallengeLoaded:y,challengeResponse:b,onChallengeResponseChange:P,selfieB64:C,onSelfieChange:me=>{N(me),me||$(null)},idImageB64:O,onIdImageChange:me=>{Z(me),me||$(null)}}),a.jsx("div",{style:{marginTop:14,display:"flex",justifyContent:"flex-end",gap:10},children:a.jsx("button",{type:"submit",className:"btn btn-primary","data-testid":"submit-session-btn",disabled:W,children:G?a.jsxs(a.Fragment,{children:[a.jsx(On,{size:14,className:"spinner"}),"Screening Session..."]}):a.jsxs(a.Fragment,{children:[a.jsx(tb,{size:14}),"Submit Onboarding Session"]})})})]})]}),a.jsx(uy,{result:ue,loading:W,uploadedSelfieB64:ae.selfie,uploadedIdB64:ae.idImg,onInspectCluster:e})]})]})}const IN={approve_below:.25,recapture_below:.45,live_agent_below:.65,human_review_below:.85,uncertainty_escalation_threshold:.25},DN={missed_fraud:45e3,false_reject:3200,manual_review:180,recapture:45,live_agent_call:260};function UN({activeRole:t,onPolicyMutated:e}){const[n,i]=I.useState("savings_account"),[r,s]=I.useState([]),[o,l]=I.useState(!0),[c,u]=I.useState(null),[f,h]=I.useState(null),[p,m]=I.useState(IN),[v,M]=I.useState(DN),[x,d]=I.useState(!1),[g,_]=I.useState("risk_manager_01"),[S,E]=I.useState(""),[w,y]=I.useState("compliance_auditor_01"),[b,P]=I.useState("Validated cost & FRR impact"),[C,N]=I.useState(!1),[O,Z]=I.useState(null),[D,$]=I.useState(!1),[G,j]=I.useState(null),H=I.useCallback(async()=>{l(!0),u(null);try{const W=await Nb();s(W)}catch(W){u(W instanceof Error?W.message:"Unable to load policies")}finally{l(!1)}},[]);I.useEffect(()=>{H()},[H]);const U=I.useMemo(()=>r.find(W=>W.product_type===n&&W.status==="active")??r.find(W=>W.product_type===n)??null,[r,n]);I.useEffect(()=>{U&&(m({...U.thresholds}),M({...U.cost_weights}),d(!!U.shadow_mode))},[U]);const X=I.useCallback(async(W,fe,Te)=>{N(!0),u(null);try{const ie=await Ib({product_type:W,thresholds:fe,cost_weights:Te});Z(ie)}catch(ie){u(ie instanceof Error?ie.message:"Policy simulation failed")}finally{N(!1)}},[]);I.useEffect(()=>{U&&X(n,U.thresholds,U.cost_weights)},[n,U,X]);const J=(W,fe)=>{m(Te=>{const ie={...Te,[W]:fe};return W==="approve_below"?(ie.recapture_below=Math.max(ie.recapture_below,fe),ie.live_agent_below=Math.max(ie.live_agent_below,ie.recapture_below),ie.human_review_below=Math.max(ie.human_review_below,ie.live_agent_below)):W==="recapture_below"?(ie.approve_below=Math.min(ie.approve_below,fe),ie.live_agent_below=Math.max(ie.live_agent_below,fe),ie.human_review_below=Math.max(ie.human_review_below,ie.live_agent_below)):W==="live_agent_below"?(ie.recapture_below=Math.min(ie.recapture_below,fe),ie.approve_below=Math.min(ie.approve_below,ie.recapture_below),ie.human_review_below=Math.max(ie.human_review_below,fe)):W==="human_review_below"&&(ie.live_agent_below=Math.min(ie.live_agent_below,fe),ie.recapture_below=Math.min(ie.recapture_below,ie.live_agent_below),ie.approve_below=Math.min(ie.approve_below,ie.recapture_below)),ie})},de=async()=>{h(null),$(!0);try{const W=await Pb({product_type:n,thresholds:p,cost_weights:v,rules:(U==null?void 0:U.rules)??[],shadow_mode:x,created_by:g.trim()||"risk_manager_01",notes:S.trim()||void 0},t);h({kind:"success",text:`Proposed policy ${W.version} for ${or(n)} (status: ${W.status}). Requires second-approver confirmation.`}),E(""),await H(),e()}catch(W){h({kind:"error",text:W instanceof Error?W.message:"Failed to propose policy version"})}finally{$(!1)}},Q=async(W,fe)=>{h(null),j(W);try{const Te=await Lb(W,{approved_by:w.trim()||"compliance_auditor_01",decision:fe,notes:b.trim()||"Reviewed via Policy Console"},t);h({kind:"success",text:`Policy ${Te.version} ${fe==="approve"?"activated":"rejected"} (${Te.status}).`}),await H(),e()}catch(Te){h({kind:"error",text:Te instanceof Error?Te.message:"Policy approval failed"})}finally{j(null)}},z=r.filter(W=>W.status==="pending_approval"),ce=p.approve_below*100,ue=Math.max(0,(p.recapture_below-p.approve_below)*100),B=Math.max(0,(p.live_agent_below-p.recapture_below)*100),ae=Math.max(0,(p.human_review_below-p.live_agent_below)*100),Ne=Math.max(0,(1-p.human_review_below)*100);return a.jsxs("div",{"data-testid":"policy-workspace",children:[a.jsx("div",{className:"card",style:{marginBottom:14},children:a.jsx("div",{className:"card-body",style:{padding:"10px 14px"},children:a.jsxs("div",{className:"filter-bar",style:{marginBottom:0},children:[a.jsxs("div",{className:"filter-controls",children:[a.jsx("span",{className:"micro-label",children:"PRODUCT PROFILE"}),["savings_account","loan","wallet"].map(W=>a.jsx("button",{type:"button","data-testid":`policy-product-${W}`,className:`toggle-pill ${n===W?"active-cyan":""}`,onClick:()=>i(W),children:or(W)},W))]}),a.jsxs("div",{className:"filter-controls",children:[U&&a.jsxs("span",{className:"pill pill-version",children:["ACTIVE ",U.version]}),a.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:H,disabled:o,children:[a.jsx(Ei,{size:12,className:o?"spinner":""}),"Sync Policies"]})]})]})})}),c&&a.jsx("div",{className:"banner-alert banner-error",role:"alert",children:a.jsx("span",{children:c})}),f&&a.jsx("div",{className:`banner-alert ${f.kind==="success"?"banner-success":"banner-error"}`,role:"status",children:a.jsx("span",{children:f.text})}),a.jsxs("div",{className:"kpi-grid",children:[a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Simulated Fraud Caught"}),a.jsx("span",{className:"kpi-value",style:{color:"#34d399"},children:O?`${(O.fraud_caught_rate*100).toFixed(1)}%`:"—"}),a.jsx("span",{className:"kpi-delta",children:"Eval recall under draft thresholds"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"False Reject Rate (FRR)"}),a.jsx("span",{className:"kpi-value",style:{color:"#fbbf24"},children:O?`${(O.false_reject_rate*100).toFixed(2)}%`:"—"}),a.jsx("span",{className:"kpi-delta",children:"Genuine applicants rejected"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Manual Review / Escalation"}),a.jsx("span",{className:"kpi-value",style:{color:"#38bdf8"},children:O?`${(O.manual_review_rate*100).toFixed(1)}%`:"—"}),a.jsx("span",{className:"kpi-delta",children:"Routed to live agent / human"})]}),a.jsxs("div",{className:"kpi-tile",children:[a.jsx("span",{className:"kpi-label",children:"Expected Net Cost (INR)"}),a.jsx("span",{className:"kpi-value",children:O?`₹${Math.round(O.expected_net_cost).toLocaleString("en-IN")}`:"—"}),a.jsx("span",{className:"kpi-delta",children:O?`Across ${O.evaluated_count} eval samples`:"Run simulator"})]})]}),a.jsxs("div",{className:"split-workspace",children:[a.jsxs("section",{className:"card",children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(ap,{size:15,color:"#38bdf8"}),"Adaptive Thresholds & Cost Matrix (",or(n),")"]}),a.jsx("p",{className:"card-subtitle",children:"Tune decision boundaries and run POST /api/policies/simulate before proposing"})]}),a.jsxs("button",{type:"button",className:"btn btn-primary btn-sm","data-testid":"simulate-policy-btn",onClick:()=>X(n,p,v),disabled:C,children:[C?a.jsx(On,{size:12,className:"spinner"}):a.jsx(f_,{size:12}),"Run Simulation"]})]}),a.jsxs("div",{className:"card-body",children:[a.jsx("div",{className:"micro-label",children:"Decision Routing Probability Spectrum [0.00 → 1.00]"}),a.jsxs("div",{className:"threshold-spectrum",children:[a.jsx("div",{className:"spectrum-seg",style:{width:`${ce}%`,background:"#059669",color:"#fff"},title:"Approve",children:ce>=10?"APR":""}),a.jsx("div",{className:"spectrum-seg",style:{width:`${ue}%`,background:"#0891b2",color:"#fff"},title:"Re-Capture",children:ue>=10?"RECAP":""}),a.jsx("div",{className:"spectrum-seg",style:{width:`${B}%`,background:"#d97706",color:"#fff"},title:"Live Agent Call",children:B>=10?"AGENT":""}),a.jsx("div",{className:"spectrum-seg",style:{width:`${ae}%`,background:"#b45309",color:"#fff"},title:"Human Review",children:ae>=10?"HUMAN":""}),a.jsx("div",{className:"spectrum-seg",style:{width:`${Ne}%`,background:"#dc2626",color:"#fff"},title:"Reject",children:Ne>=10?"REJ":""})]}),a.jsx("div",{className:"form-grid",style:{marginBottom:14},children:[["approve_below","Approve Below"],["recapture_below","Re-Capture Below"],["live_agent_below","Live Agent Below"],["human_review_below","Human Review Below"],["uncertainty_escalation_threshold","Uncertainty Escalation >= "]].map(([W,fe])=>a.jsxs("div",{className:"form-field",children:[a.jsxs("label",{className:"field-label",children:[a.jsx("span",{children:fe}),a.jsx("span",{className:"mono",style:{color:"var(--accent-sky)"},children:p[W].toFixed(2)})]}),a.jsx("input",{type:"range",min:"0.05",max:"0.98",step:"0.01",className:"range-slider",value:p[W],onChange:Te=>J(W,Number(Te.target.value))})]},W))}),a.jsx("div",{className:"section-heading",children:"Expected-Cost Weights (INR / Unit)"}),a.jsx("div",{className:"form-grid-3",style:{marginBottom:12},children:[["missed_fraud","Missed Fraud"],["false_reject","False Reject"],["manual_review","Manual Review"],["recapture","Re-Capture"],["live_agent_call","Live Agent Call"]].map(([W,fe])=>a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:fe}),a.jsx("input",{type:"number",min:0,step:10,className:"input mono",value:v[W],onChange:Te=>M(ie=>({...ie,[W]:Math.max(0,Number(Te.target.value)||0)}))})]},W))}),a.jsxs("div",{style:{borderTop:"1px solid var(--border-hairline)",paddingTop:12,marginTop:6},children:[a.jsx("div",{className:"section-heading",style:{marginTop:0},children:"Propose New Version (Maker-Checker Controlled)"}),a.jsxs("div",{className:"form-grid",style:{marginBottom:9},children:[a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Proposer ID (Maker)"}),a.jsx("input",{className:"input mono",value:g,onChange:W=>_(W.target.value)})]}),a.jsx("div",{className:"form-field",style:{justifyContent:"flex-end"},children:a.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:12,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:x,onChange:W=>d(W.target.checked)}),"Enable Shadow Mode for this version"]})}),a.jsxs("div",{className:"form-field full-span",children:[a.jsx("label",{className:"field-label",children:"Change Justification Notes"}),a.jsx("input",{className:"input",placeholder:"e.g., Tighten loan auto-approve threshold for mule-ring mitigation",value:S,onChange:W=>E(W.target.value)})]})]}),a.jsxs("button",{type:"button",className:"btn btn-primary","data-testid":"propose-policy-btn",onClick:de,disabled:D,children:[D?a.jsx(On,{size:14,className:"spinner"}):a.jsx(jE,{size:14}),"Propose Policy Version (Pending Approval)"]})]})]})]}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:14},children:[a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(yo,{size:15,color:"#f59e0b"}),"Pending Policy Approvals (",z.length,")"]}),a.jsx("p",{className:"card-subtitle",children:"Second-approver confirmation required (approved_by != created_by)"})]})}),a.jsxs("div",{className:"card-body",children:[a.jsxs("div",{className:"form-grid",style:{marginBottom:10},children:[a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Approver ID (Checker)"}),a.jsx("input",{className:"input mono",value:w,onChange:W=>y(W.target.value)})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Approval Notes"}),a.jsx("input",{className:"input",value:b,onChange:W=>P(W.target.value)})]})]}),z.length===0?a.jsx("div",{className:"empty-state",style:{padding:14},children:a.jsx("span",{children:"No policy proposals awaiting second-approver confirmation."})}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:z.map(W=>{const fe=w.trim()&&w.trim()===W.created_by;return a.jsxs("div",{className:"card-elevated",style:{padding:10},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:6},children:[a.jsxs("div",{children:[a.jsx("strong",{className:"mono",children:W.version})," ",a.jsx("span",{className:"tag-chip",children:or(W.product_type)})]}),a.jsx("span",{className:"badge badge-medium",children:W.status})]}),a.jsxs("div",{style:{fontSize:11.5,color:"var(--text-secondary)",marginBottom:8},children:["Created by ",a.jsx("span",{className:"mono",children:W.created_by})," • approve <"," ",W.thresholds.approve_below.toFixed(2)," • review <"," ",W.thresholds.human_review_below.toFixed(2)]}),fe&&a.jsx("div",{className:"banner-alert banner-error",style:{marginBottom:8},children:a.jsxs("span",{children:["Approver ID must differ from proposer (",W.created_by,")."]})}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsxs("button",{type:"button",className:"btn btn-approve btn-sm",disabled:G!==null||!!fe,onClick:()=>Q(W.version,"approve"),children:[a.jsx(np,{size:12}),"Approve & Activate"]}),a.jsxs("button",{type:"button",className:"btn btn-reject btn-sm",disabled:G!==null||!!fe,onClick:()=>Q(W.version,"reject"),children:[a.jsx(o_,{size:12}),"Reject Proposal"]})]})]},W.version)})})]})]}),a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsx("h2",{className:"card-title",children:"Deterministic Guardrail Rules"})}),a.jsx("div",{className:"table-scroll",style:{maxHeight:220},children:U&&U.rules.length>0?a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Rule ID"}),a.jsx("th",{children:"Condition"}),a.jsx("th",{children:"Action"}),a.jsx("th",{children:"Enabled"})]})}),a.jsx("tbody",{children:U.rules.map(W=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",children:W.rule_id}),a.jsxs("td",{className:"mono",children:[W.feature," ",W.operator," ",W.threshold]}),a.jsx("td",{children:a.jsx("span",{className:"badge badge-high",children:W.action})}),a.jsx("td",{children:W.enabled?"YES":"NO"})]},W.rule_id))})]}):a.jsx("div",{className:"empty-state",style:{padding:14},children:a.jsx("span",{children:"No explicit rules attached to this profile."})})})]}),a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsxs("h2",{className:"card-title",children:["Policy Version Registry (",r.length,")"]})}),a.jsx("div",{className:"table-scroll",style:{maxHeight:220},children:a.jsxs("table",{className:"data-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Version"}),a.jsx("th",{children:"Product"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Shadow"}),a.jsx("th",{children:"Maker / Checker"})]})}),a.jsx("tbody",{children:r.map(W=>a.jsxs("tr",{children:[a.jsx("td",{className:"mono",children:W.version}),a.jsx("td",{children:or(W.product_type)}),a.jsx("td",{children:a.jsx("span",{className:`badge badge-${W.status==="active"?"low":W.status==="pending_approval"?"medium":df("resolved")}`,children:W.status})}),a.jsx("td",{className:"mono",children:W.shadow_mode?"ON":"OFF"}),a.jsxs("td",{className:"mono",style:{fontSize:11},children:[W.created_by," / ",W.approved_by??"—"]})]},`${W.product_type}-${W.version}`))})]})})]})]})]})]})}function b0(t){return new Promise((e,n)=>{const i=document.createElement("canvas");i.width=320,i.height=240;const r=i.getContext("2d");if(!r){n(new Error("Canvas unavailable"));return}if(t==="clean")r.fillStyle="#1e293b",r.fillRect(0,0,320,240),r.fillStyle="#e2c4a8",r.beginPath(),r.arc(160,115,56,0,Math.PI*2),r.fill(),r.fillStyle="#0f172a",r.fillRect(138,100,12,8),r.fillRect(170,100,12,8);else if(t==="replay"){r.fillStyle="#090d16",r.fillRect(0,0,320,240);for(let s=0;s<240;s+=3)r.fillStyle=s%6===0?"rgba(56,189,248,0.35)":"rgba(255,255,255,0.08)",r.fillRect(0,s,320,1);r.fillStyle="#d1a98a",r.fillRect(110,60,100,120)}else r.fillStyle="#f8fafc",r.fillRect(0,0,320,240),r.fillStyle="#0f172a",r.font="bold 14px monospace",r.fillText("PAN DOCUMENT // TAMPERED",24,42),r.fillStyle="#ef4444",r.fillRect(20,75,110,120),r.fillStyle="#1e293b",r.fillRect(150,85,140,22),r.fillRect(150,125,110,16);i.toBlob(s=>{s?e(s):n(new Error("Failed to encode synthetic canvas blob"))},"image/jpeg",.85)})}function kN({onScreeningComplete:t,onInspectCluster:e}){const[n,i]=I.useState("loan"),[r,s]=I.useState("Rohan Kulkarni"),[o,l]=I.useState("1991-04-12"),[c,u]=I.useState("pan"),[f,h]=I.useState("ABCDE1234F"),[p,m]=I.useState("+919820199911"),[v,M]=I.useState("dev_redteam_001"),[x,d]=I.useState("185.220.101.9"),[g,_]=I.useState("normal"),[S,E]=I.useState("desktop"),[w,y]=I.useState("IN-MH"),[b,P]=I.useState("DET-BLINK-4829"),[C,N]=I.useState(!1),[O,Z]=I.useState(null),[D,$]=I.useState(null),[G,j]=I.useState([]),[H,U]=I.useState("clean_baseline"),[X,J]=I.useState("multipart"),[de,Q]=I.useState(!1),[z,ce]=I.useState(null),[ue,B]=I.useState(null),ae=[{id:"clean_baseline",label:"Clean Genuine Baseline",description:"Valid PAN, normal lighting, fresh device fingerprint & challenge pass.",apply:()=>{U("clean_baseline"),i("savings_account"),s("Rohan Kulkarni"),l("1991-04-12"),u("pan"),h("BXZPK4819M"),m("+919820199911"),M(`dev_clean_${Date.now().toString().slice(-4)}`),d("49.36.88.14"),_("normal"),P("DET-BLINK-4829")}},{id:"replay_screen",label:"Replay / Moire Screen Attack",description:"Synthesizes scanline-artifact selfie frame & fails challenge response.",apply:async()=>{U("replay_screen"),_("glare"),P("WRONG-TOKEN");const W=await b0("replay");Z(new File([W],"replay_moire_selfie.jpg",{type:"image/jpeg"}))}},{id:"forged_id_mismatch",label:"Forged ID & Tamper Splice",description:"Injects tampered ID image + invalid PAN checksum + cross-check mismatch.",apply:async()=>{U("forged_id_mismatch"),u("pan"),h("ZZZZZ99999"),s("Mismatch Alias Test");const W=await b0("forged");$(new File([W],"forged_splice_id.jpg",{type:"image/jpeg"}))}},{id:"mule_ring_device",label:"Shared Mule-Ring Device/IP",description:"Binds payload to known high-velocity ring device & IP for R3 propagation.",apply:()=>{U("mule_ring_device"),i("loan"),M("dev_ring_alpha_01"),d("103.88.44.19"),m("+919900112200")}},{id:"velocity_burst",label:"High-Velocity Bot Burst",description:"Submits rapid identity rotation on shared subnet & emulator device class.",apply:()=>{U("velocity_burst"),E("emulator"),M("dev_emulator_burst_99"),d("185.220.101.44"),y("IN-DL")}},{id:"borderline_low_light",label:"Borderline Low-Light Fairness",description:"Tests uncertainty escalation routing (re-capture / live agent vs reject).",apply:()=>{U("borderline_low_light"),_("low_light"),E("budget_android"),P("")}}],Ne=async W=>{W.preventDefault(),ce(null),Q(!0);try{let fe;if(X==="multipart"){const Te=new FormData;Te.append("product_type",n),Te.append("applicant_name",r.trim()),Te.append("dob",o.trim()),Te.append("id_type",c),Te.append("id_number",f.trim()),Te.append("phone",p.trim()),Te.append("device_id",v.trim()),Te.append("ip_address",x.trim()),Te.append("lighting_segment",g),Te.append("device_class",S),Te.append("region",w),Te.append("deterministic_test_mode","true"),Te.append("shadow_mode",C?"true":"false"),b.trim()&&Te.append("challenge_response",b.trim()),O&&Te.append("selfie",O),D&&Te.append("id_image",D),G.forEach(ie=>{Te.append("video_frames",ie)}),fe=await xb(Te)}else fe=await m_({product_type:n,applicant_name:r.trim(),dob:o.trim(),id_type:c,id_number:f.trim(),phone:p.trim(),device_id:v.trim(),ip_address:x.trim(),lighting_segment:g,device_class:S,region:w,challenge_response:b.trim()||void 0,deterministic_test_mode:!0,shadow_mode:C});B(fe),t()}catch(fe){ce(fe instanceof Error?fe.message:"Red-Team probe execution failed")}finally{Q(!1)}};return a.jsxs("div",{"data-testid":"redteam-workspace",children:[a.jsxs("section",{className:"card",style:{marginBottom:14},children:[a.jsxs("div",{className:"card-header",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(ip,{size:15,color:"#ef4444"}),"Adversarial Attack Vector Injectors"]}),a.jsx("p",{className:"card-subtitle",children:"Stress-test R1-R4 detectors and guardrails via multipart POST /api/sessions/upload or JSON payloads"})]}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsx("button",{type:"button",className:`toggle-pill ${X==="multipart"?"active-cyan":""}`,onClick:()=>J("multipart"),children:"Multipart Upload"}),a.jsx("button",{type:"button",className:`toggle-pill ${X==="json"?"active-cyan":""}`,onClick:()=>J("json"),children:"JSON Payload"})]})]}),a.jsx("div",{className:"card-body",children:a.jsx("div",{className:"demo-grid",children:ae.map(W=>a.jsxs("button",{type:"button",className:`demo-btn demo-card ${H===W.id?"active":""}`,onClick:()=>{W.apply()},children:[a.jsxs("div",{className:"demo-btn-top",children:[a.jsx("span",{className:"demo-btn-title",children:W.label}),a.jsx(fb,{size:13,color:H===W.id?"#38bdf8":"#64748b"})]}),a.jsx("p",{className:"demo-btn-desc",children:W.description})]},W.id))})})]}),z&&a.jsx("div",{className:"banner-alert banner-error",role:"alert",children:a.jsx("span",{children:z})}),a.jsxs("div",{className:"onboarding-workspace",children:[a.jsxs("section",{className:"card",children:[a.jsx("div",{className:"card-header",children:a.jsxs("div",{children:[a.jsxs("h2",{className:"card-title",children:[a.jsx(yo,{size:15,color:"#f59e0b"}),"Adversarial Probe Builder"]}),a.jsx("p",{className:"card-subtitle",children:"Adversarial probe vectors, segment metadata & shadow-policy evaluation"})]})}),a.jsxs("form",{className:"card-body",onSubmit:Ne,children:[a.jsxs("div",{className:"form-grid",children:[a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Product"}),a.jsxs("select",{className:"select",value:n,onChange:W=>i(W.target.value),children:[a.jsx("option",{value:"savings_account",children:"Savings Account"}),a.jsx("option",{value:"loan",children:"Personal Loan"}),a.jsx("option",{value:"wallet",children:"Digital Wallet"})]})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Applicant Name"}),a.jsx("input",{className:"input",autoComplete:"name",value:r,onChange:W=>s(W.target.value),required:!0})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"DOB"}),a.jsx("input",{className:"input mono",autoComplete:"bday",value:o,onChange:W=>l(W.target.value),required:!0})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"ID Type & Number"}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsxs("select",{className:"select",style:{width:95},value:c,onChange:W=>u(W.target.value),children:[a.jsx("option",{value:"pan",children:"PAN"}),a.jsx("option",{value:"aadhaar",children:"Aadhaar"}),a.jsx("option",{value:"passport",children:"Passport"})]}),a.jsx("input",{className:"input mono",autoComplete:"off",value:f,onChange:W=>h(W.target.value),required:!0})]})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Device Fingerprint"}),a.jsx("input",{className:"input mono",autoComplete:"off",value:v,onChange:W=>M(W.target.value),required:!0})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"IP Address"}),a.jsx("input",{className:"input mono",autoComplete:"off",value:x,onChange:W=>d(W.target.value),required:!0})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Phone"}),a.jsx("input",{className:"input mono",autoComplete:"tel",value:p,onChange:W=>m(W.target.value),required:!0})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Challenge Response"}),a.jsx("input",{className:"input mono",autoComplete:"off",value:b,onChange:W=>P(W.target.value),placeholder:"Blank = fail challenge"})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Lighting Segment"}),a.jsxs("select",{className:"select",value:g,onChange:W=>_(W.target.value),children:[a.jsx("option",{value:"normal",children:"normal"}),a.jsx("option",{value:"low_light",children:"low_light"}),a.jsx("option",{value:"glare",children:"glare"})]})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Device Class / Region"}),a.jsxs("div",{style:{display:"flex",gap:6},children:[a.jsxs("select",{className:"select",value:S,onChange:W=>E(W.target.value),children:[a.jsx("option",{value:"desktop",children:"desktop"}),a.jsx("option",{value:"flagship_ios",children:"flagship_ios"}),a.jsx("option",{value:"budget_android",children:"budget_android"}),a.jsx("option",{value:"emulator",children:"emulator"})]}),a.jsx("input",{className:"input mono",autoComplete:"off",style:{width:90},value:w,onChange:W=>y(W.target.value)})]})]})]}),X==="multipart"&&a.jsxs("div",{className:"challenge-panel",style:{marginTop:12},children:[a.jsx("div",{className:"micro-label",style:{marginBottom:8},children:"Multipart File Artifacts (Selfie / ID / Video Frames)"}),a.jsxs("div",{className:"form-grid",children:[a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"Selfie / Frame File"}),a.jsxs("label",{className:"btn btn-secondary btn-sm",style:{cursor:"pointer"},children:[a.jsx(Os,{size:12}),O?O.name:"Attach Selfie Image",a.jsx("input",{type:"file",accept:"image/*,video/*",style:{display:"none"},onChange:W=>{var fe;return Z(((fe=W.target.files)==null?void 0:fe[0])??null)}})]})]}),a.jsxs("div",{className:"form-field",children:[a.jsx("label",{className:"field-label",children:"ID Card Image File"}),a.jsxs("label",{className:"btn btn-secondary btn-sm",style:{cursor:"pointer"},children:[a.jsx(Os,{size:12}),D?D.name:"Attach ID Card",a.jsx("input",{type:"file",accept:"image/*",style:{display:"none"},onChange:W=>{var fe;return $(((fe=W.target.files)==null?void 0:fe[0])??null)}})]})]}),a.jsxs("div",{className:"form-field full-span",children:[a.jsx("label",{className:"field-label",children:"Multi-Frame Video Sequence (Optional)"}),a.jsxs("label",{className:"btn btn-secondary btn-sm",style:{cursor:"pointer",alignSelf:"flex-start"},children:[a.jsx(Os,{size:12}),G.length>0?`${G.length} frame/video file(s) attached`:"Attach Video or Frame Burst",a.jsx("input",{type:"file",multiple:!0,accept:"image/*,video/*",style:{display:"none"},onChange:W=>j(Array.from(W.target.files??[]))})]})]})]})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:12,flexWrap:"wrap",gap:8},children:[a.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:11.5,color:"var(--text-secondary)",cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:C,onChange:W=>N(W.target.checked)}),"Evaluate in Shadow Mode (records counterfactual policy action)"]}),a.jsx("button",{type:"submit",className:"btn btn-reject","data-testid":"redteam-execute-btn",disabled:de,children:de?a.jsxs(a.Fragment,{children:[a.jsx(On,{size:14,className:"spinner"}),"Probing Pipeline..."]}):a.jsxs(a.Fragment,{children:[a.jsx(qE,{size:14}),"Execute Red-Team Probe"]})})]})]})]}),a.jsx(uy,{result:ue,loading:de,onInspectCluster:e})]})]})}function FN({onSignedInChange:t}){const{isLoaded:e,isSignedIn:n,getToken:i}=n_();return I.useEffect(()=>{if(!e)return;const r=!!n;return t(r),Fu(r?()=>i():null),()=>{Fu(null)}},[e,n,i,t]),null}function ON(t){return typeof window>"u"?"landing":new URLSearchParams(window.location.search).get("console")==="1"&&!t?"console":"landing"}function BN({clerkEnabled:t=!1}){const[e,n]=I.useState(()=>ON(t)),[i,r]=I.useState(!1),[s,o]=I.useState(null),[l,c]=I.useState(!1),[u,f]=I.useState(null),[h,p]=I.useState(null),[m,v]=I.useState("applicant"),[M,x]=I.useState("onboarding"),[d,g]=I.useState(0),[_,S]=I.useState(null),[E,w]=I.useState(null);I.useEffect(()=>{mg(m)},[m]);const y=I.useCallback(G=>{r(G),G?(o(null),l?(n("console"),c(!1)):typeof window<"u"&&new URLSearchParams(window.location.search).get("console")==="1"&&n("console")):t&&e==="console"&&n("landing")},[t,l,e]),b=I.useCallback(async()=>{try{const G=await mb();f(G),p(null)}catch(G){p(G instanceof Error?G.message:"Unable to reach /api/system/status")}},[]);I.useEffect(()=>{e==="console"&&b()},[e,b]);const P=G=>{mg(G),v(G),G==="applicant"?x("onboarding"):G==="kyc_analyst"?x("analyst_queue"):G==="fraud_risk_manager"?x("policy"):G==="compliance_auditor"?x("governance"):G==="model_risk"&&x("learning")},C=I.useCallback(()=>{g(G=>G+1),b()},[b]),N=I.useCallback(G=>{S(G),x("graph")},[]),O=I.useCallback(G=>{w(G),x("analyst_queue")},[]),Z=I.useCallback(()=>{if(t&&!i){c(!0),o("sign_in");return}n("console")},[t,i]),D=I.useCallback((G="sign_in")=>{c(!0),o(G)},[]),$=(u==null?void 0:u.heuristic_mode)===!0||(u==null?void 0:u.detector_mode)==="heuristic_only";return a.jsxs(a.Fragment,{children:[t&&a.jsx(FN,{onSignedInChange:y}),e==="landing"?a.jsx(bN,{clerkEnabled:t,isSignedIn:i,onEnterConsole:Z,onOpenAuth:D}):a.jsxs("div",{className:"app-shell",children:[a.jsx(tw,{systemStatus:u,statusError:h,activeRole:m,onRoleChange:P,activeTab:M,onTabChange:x,onBackToLanding:()=>n("landing"),clerkEnabled:t}),a.jsxs("main",{className:"main-content",children:[$&&a.jsx("div",{className:"banner-alert banner-warn","data-testid":"heuristic-warning-banner",children:a.jsxs("span",{children:[a.jsx(Zr,{size:14,style:{verticalAlign:"text-bottom",marginRight:6}}),a.jsx("strong",{children:"Heuristic Mode Active:"})," Pretrained ONNX vision weights are not loaded (",a.jsx("code",{children:"detector_mode: heuristic_only"}),"). All risk scores are computed live using local CPU heuristics."]})}),h&&a.jsx("div",{className:"banner-alert banner-error","data-testid":"backend-offline-banner",children:a.jsxs("span",{children:["Backend telemetry error (",h,"). Ensure FastAPI is running on"," ",a.jsx("code",{children:"http://127.0.0.1:8000"}),"."]})}),M==="onboarding"&&a.jsx(LN,{onScreeningComplete:C,onInspectCluster:N}),M==="analyst_queue"&&a.jsx(Yb,{activeRole:m,refreshSignal:d,initialCaseId:E,onQueueMutated:C,onInspectCluster:N}),M==="graph"&&a.jsx(Qb,{initialClusterId:_,onOpenCaseInQueue:O}),M==="redteam"&&a.jsx(kN,{onScreeningComplete:C,onInspectCluster:N}),M==="policy"&&a.jsx(UN,{activeRole:m,onPolicyMutated:b}),M==="learning"&&a.jsx(wN,{activeRole:m,onModelPromoted:b}),M==="governance"&&a.jsx(Kb,{activeRole:m,onGovernanceMutated:b})]}),a.jsx("footer",{className:"app-footer",children:a.jsxs("div",{className:"footer-inner",children:[a.jsxs("span",{children:[a.jsx("strong",{children:"SentinelKYC Enterprise Identity Intelligence"})," • Real-Time Multimodal Fraud & Ring Defense"]}),a.jsx("span",{className:"mono",children:u?`MODEL ${u.active_model_version} • DETECTOR ${u.detector_mode} • AVG LATENCY ${u.avg_latency_ms.toFixed(1)} ms`:"SentinelKYC Command Center"})]})})]}),t&&s&&a.jsx("div",{className:"auth-modal-backdrop",role:"dialog","aria-modal":"true","aria-label":"SentinelKYC Enterprise Authentication","data-testid":"clerk-auth-modal",children:a.jsxs("div",{className:"auth-modal-panel",children:[a.jsxs("div",{className:"auth-modal-header",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx(mc,{size:36,variant:"header"}),a.jsx("span",{className:"mono",style:{fontSize:12,fontWeight:700,color:"#f8fafc"},children:"SENTINELKYC // ENTERPRISE ACCESS"})]}),a.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{o(null),c(!1)},"aria-label":"Close authentication modal",children:a.jsx(db,{size:13})})]}),a.jsxs("div",{className:"auth-modal-tabs",children:[a.jsx("button",{type:"button",className:`toggle-pill ${s==="sign_in"?"active-cyan":""}`,onClick:()=>o("sign_in"),children:"Sign In"}),a.jsx("button",{type:"button",className:`toggle-pill ${s==="sign_up"?"active-cyan":""}`,onClick:()=>o("sign_up"),children:"Create Operator Account"})]}),a.jsx("div",{className:"auth-modal-body",children:s==="sign_in"?a.jsx(tE,{routing:"hash"}):a.jsx(nE,{routing:"hash"})})]})})]})}const zN=document.getElementById("root");ep(zN).render(a.jsx(I.StrictMode,{children:a.jsx(BN,{clerkEnabled:!1})}));
