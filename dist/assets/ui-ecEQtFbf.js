var Le=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function we(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Q={exports:{}},a={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S=Symbol.for("react.element"),ge=Symbol.for("react.portal"),be=Symbol.for("react.fragment"),Ee=Symbol.for("react.strict_mode"),Se=Symbol.for("react.profiler"),Re=Symbol.for("react.provider"),xe=Symbol.for("react.context"),Ce=Symbol.for("react.forward_ref"),ke=Symbol.for("react.suspense"),je=Symbol.for("react.memo"),Oe=Symbol.for("react.lazy"),H=Symbol.iterator;function $e(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var Y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Z=Object.assign,ee={};function g(e,t,n){this.props=e,this.context=t,this.refs=ee,this.updater=n||Y}g.prototype.isReactComponent={};g.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};g.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function te(){}te.prototype=g.prototype;function T(e,t,n){this.props=e,this.context=t,this.refs=ee,this.updater=n||Y}var A=T.prototype=new te;A.constructor=T;Z(A,g.prototype);A.isPureReactComponent=!0;var X=Array.isArray,ne=Object.prototype.hasOwnProperty,D={current:null},re={key:!0,ref:!0,__self:!0,__source:!0};function oe(e,t,n){var r,o={},l=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(l=""+t.key),t)ne.call(t,r)&&!re.hasOwnProperty(r)&&(o[r]=t[r]);var u=arguments.length-2;if(u===1)o.children=n;else if(1<u){for(var i=Array(u),d=0;d<u;d++)i[d]=arguments[d+2];o.children=i}if(e&&e.defaultProps)for(r in u=e.defaultProps,u)o[r]===void 0&&(o[r]=u[r]);return{$$typeof:S,type:e,key:l,ref:s,props:o,_owner:D.current}}function qe(e,t){return{$$typeof:S,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function L(e){return typeof e=="object"&&e!==null&&e.$$typeof===S}function Ne(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var J=/\/+/g;function z(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Ne(""+e.key):t.toString(36)}function O(e,t,n,r,o){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(l){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case S:case ge:s=!0}}if(s)return s=e,o=o(s),e=r===""?"."+z(s,0):r,X(o)?(n="",e!=null&&(n=e.replace(J,"$&/")+"/"),O(o,t,n,"",function(d){return d})):o!=null&&(L(o)&&(o=qe(o,n+(!o.key||s&&s.key===o.key?"":(""+o.key).replace(J,"$&/")+"/")+e)),t.push(o)),1;if(s=0,r=r===""?".":r+":",X(e))for(var u=0;u<e.length;u++){l=e[u];var i=r+z(l,u);s+=O(l,t,n,i,o)}else if(i=$e(e),typeof i=="function")for(e=i.call(e),u=0;!(l=e.next()).done;)l=l.value,i=r+z(l,u++),s+=O(l,t,n,i,o);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function j(e,t,n){if(e==null)return e;var r=[],o=0;return O(e,r,"","",function(l){return t.call(n,l,o++)}),r}function Pe(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var f={current:null},$={transition:null},Me={ReactCurrentDispatcher:f,ReactCurrentBatchConfig:$,ReactCurrentOwner:D};a.Children={map:j,forEach:function(e,t,n){j(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return j(e,function(){t++}),t},toArray:function(e){return j(e,function(t){return t})||[]},only:function(e){if(!L(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};a.Component=g;a.Fragment=be;a.Profiler=Se;a.PureComponent=T;a.StrictMode=Ee;a.Suspense=ke;a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Me;a.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Z({},e.props),o=e.key,l=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,s=D.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(i in t)ne.call(t,i)&&!re.hasOwnProperty(i)&&(r[i]=t[i]===void 0&&u!==void 0?u[i]:t[i])}var i=arguments.length-2;if(i===1)r.children=n;else if(1<i){u=Array(i);for(var d=0;d<i;d++)u[d]=arguments[d+2];r.children=u}return{$$typeof:S,type:e.type,key:o,ref:l,props:r,_owner:s}};a.createContext=function(e){return e={$$typeof:xe,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Re,_context:e},e.Consumer=e};a.createElement=oe;a.createFactory=function(e){var t=oe.bind(null,e);return t.type=e,t};a.createRef=function(){return{current:null}};a.forwardRef=function(e){return{$$typeof:Ce,render:e}};a.isValidElement=L;a.lazy=function(e){return{$$typeof:Oe,_payload:{_status:-1,_result:e},_init:Pe}};a.memo=function(e,t){return{$$typeof:je,type:e,compare:t===void 0?null:t}};a.startTransition=function(e){var t=$.transition;$.transition={};try{e()}finally{$.transition=t}};a.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")};a.useCallback=function(e,t){return f.current.useCallback(e,t)};a.useContext=function(e){return f.current.useContext(e)};a.useDebugValue=function(){};a.useDeferredValue=function(e){return f.current.useDeferredValue(e)};a.useEffect=function(e,t){return f.current.useEffect(e,t)};a.useId=function(){return f.current.useId()};a.useImperativeHandle=function(e,t,n){return f.current.useImperativeHandle(e,t,n)};a.useInsertionEffect=function(e,t){return f.current.useInsertionEffect(e,t)};a.useLayoutEffect=function(e,t){return f.current.useLayoutEffect(e,t)};a.useMemo=function(e,t){return f.current.useMemo(e,t)};a.useReducer=function(e,t,n){return f.current.useReducer(e,t,n)};a.useRef=function(e){return f.current.useRef(e)};a.useState=function(e){return f.current.useState(e)};a.useSyncExternalStore=function(e,t,n){return f.current.useSyncExternalStore(e,t,n)};a.useTransition=function(){return f.current.useTransition()};a.version="18.2.0";Q.exports=a;var ue=Q.exports;const w=we(ue);var ae={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},K=w.createContext&&w.createContext(ae),p=function(){return p=Object.assign||function(e){for(var t,n=1,r=arguments.length;n<r;n++){t=arguments[n];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},p.apply(this,arguments)},Ie=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var o=0,r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(n[r[o]]=e[r[o]]);return n};function ie(e){return e&&e.map(function(t,n){return w.createElement(t.tag,p({key:n},t.attr),ie(t.child))})}function Ve(e){return function(t){return w.createElement(ze,p({attr:p({},e.attr)},t),ie(e.child))}}function ze(e){var t=function(n){var r=e.attr,o=e.size,l=e.title,s=Ie(e,["attr","size","title"]),u=o||n.size||"1em",i;return n.className&&(i=n.className),e.className&&(i=(i?i+" ":"")+e.className),w.createElement("svg",p({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,r,s,{className:i,style:p(p({color:e.color||n.color},n.style),e.style),height:u,width:u,xmlns:"http://www.w3.org/2000/svg"}),l&&w.createElement("title",null,l),e.children)};return K!==void 0?w.createElement(K.Consumer,null,function(n){return t(n)}):t(ae)}var le={};function Te(e){if(typeof window>"u")return;const t=document.createElement("style");return t.setAttribute("type","text/css"),t.innerHTML=e,document.head.appendChild(t),e}Object.defineProperty(le,"__esModule",{value:!0});var c=ue;function Ae(e){return e&&typeof e=="object"&&"default"in e?e:{default:e}}var y=Ae(c);Te(`.rfm-marquee-container {
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  position: relative;
  width: var(--width);
  transform: var(--transform);
}
.rfm-marquee-container:hover div {
  animation-play-state: var(--pause-on-hover);
}
.rfm-marquee-container:active div {
  animation-play-state: var(--pause-on-click);
}

.rfm-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
}
.rfm-overlay::before, .rfm-overlay::after {
  background: linear-gradient(to right, var(--gradient-color), transparent);
  content: "";
  height: 100%;
  position: absolute;
  width: var(--gradient-width);
  z-index: 2;
  pointer-events: none;
  touch-action: none;
}
.rfm-overlay::after {
  right: 0;
  top: 0;
  transform: rotateZ(180deg);
}
.rfm-overlay::before {
  left: 0;
  top: 0;
}

.rfm-marquee {
  flex: 0 0 auto;
  min-width: var(--min-width);
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);
  animation-play-state: var(--play);
  animation-delay: var(--delay);
  animation-direction: var(--direction);
}
@keyframes scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.rfm-initial-child-container {
  flex: 0 0 auto;
  display: flex;
  min-width: auto;
  flex-direction: row;
  align-items: center;
}

.rfm-child {
  transform: var(--transform);
}`);const De=c.forwardRef(function({style:t={},className:n="",autoFill:r=!1,play:o=!0,pauseOnHover:l=!1,pauseOnClick:s=!1,direction:u="left",speed:i=50,delay:d=0,loop:q=0,gradient:se=!1,gradientColor:V="white",gradientWidth:R=200,onFinish:ce,onCycleComplete:fe,onMount:U,children:x},de){const[N,me]=c.useState(0),[C,ye]=c.useState(0),[k,W]=c.useState(1),[P,pe]=c.useState(!1),ve=c.useRef(null),v=de||ve,b=c.useRef(null),E=c.useCallback(()=>{if(b.current&&v.current){const m=v.current.getBoundingClientRect(),I=b.current.getBoundingClientRect();let h=m.width,_=I.width;(u==="up"||u==="down")&&(h=m.height,_=I.height),W(r&&h&&_&&_<h?Math.ceil(h/_):1),me(h),ye(_)}},[r,v,u]);c.useEffect(()=>{if(P&&(E(),b.current&&v.current)){const m=new ResizeObserver(()=>E());return m.observe(v.current),m.observe(b.current),()=>{m&&m.disconnect()}}},[E,v,P]),c.useEffect(()=>{E()},[E,x]),c.useEffect(()=>{pe(!0)},[]),c.useEffect(()=>{typeof U=="function"&&U()},[]);const B=c.useMemo(()=>r?C*k/i:C<N?N/i:C/i,[r,N,C,k,i]),he=c.useMemo(()=>Object.assign(Object.assign({},t),{"--pause-on-hover":!o||l?"paused":"running","--pause-on-click":!o||l&&!s||s?"paused":"running","--width":u==="up"||u==="down"?"100vh":"100%","--transform":u==="up"?"rotate(-90deg)":u==="down"?"rotate(90deg)":"none"}),[t,o,l,s,u]),_e=c.useMemo(()=>({"--gradient-color":V,"--gradient-width":typeof R=="number"?`${R}px`:R}),[V,R]),F=c.useMemo(()=>({"--play":o?"running":"paused","--direction":u==="left"?"normal":"reverse","--duration":`${B}s`,"--delay":`${d}s`,"--iteration-count":q?`${q}`:"infinite","--min-width":r?"auto":"100%"}),[o,u,B,d,q,r]),M=c.useMemo(()=>({"--transform":u==="up"?"rotate(90deg)":u==="down"?"rotate(-90deg)":"none"}),[u]),G=c.useCallback(m=>[...Array(Number.isFinite(m)&&m>=0?m:0)].map((I,h)=>y.default.createElement(c.Fragment,{key:h},c.Children.map(x,_=>y.default.createElement("div",{style:M,className:"rfm-child"},_)))),[M,x]);return P?y.default.createElement("div",{ref:v,style:he,className:"rfm-marquee-container "+n},se&&y.default.createElement("div",{style:_e,className:"rfm-overlay"}),y.default.createElement("div",{className:"rfm-marquee",style:F,onAnimationIteration:fe,onAnimationEnd:ce},y.default.createElement("div",{className:"rfm-initial-child-container",ref:b},c.Children.map(x,m=>y.default.createElement("div",{style:M,className:"rfm-child"},m))),G(k-1)),y.default.createElement("div",{className:"rfm-marquee",style:F},G(k))):null});var Ue=le.default=De;export{Ve as G,w as R,Ue as _,Le as c,we as g,ue as r};
