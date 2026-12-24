import{$ as s,At as D,Bt as ge,Dt as ot,Et as i,Ft as a,Gt as o,Ht as e,It as c,Kt as l,Lt as u,Mt as d,Nt as f,Ot as p,Pt as m,Q as h,Rt as g,Tt as _,Ut as v,Vt as y,Wt as b,X as x,Z as S,_t as C,at as w,bt as T,ct as E,dt as t,et as O,ft as k,gt as A,ht as ee,it as te,jt as j,kt as M,lt as N,mt as P,nt as F,ot as I,pt as L,qt as ne,rt as re,st as ie,tt as ae,ut as oe,vt as se,wt as ce,xt as le,yt as ue,zt as R}from"./index-nPSBIPm5.js";var de=e=>e!=null,fe=e=>e.filter(de),z=e=>typeof e==`function`&&!e.length?e():e,pe=e=>Array.isArray(e)?e:e?[e]:[];function me(e,...t){return typeof e==`function`?e(...t):e}var he=f,n=function(e){let[t,n]=A(),r=e?.throw?(e,t)=>{throw n(e instanceof Error?e:Error(t)),e}:(e,t)=>{n(e instanceof Error?e:Error(t))},i=e?.api?Array.isArray(e.api)?e.api:[e.api]:[globalThis.localStorage].filter(Boolean),a=e?.prefix?`${e.prefix}.`:``,o=new Map,s=new Proxy({},{get(t,n){let s=o.get(n);s||(s=A(void 0,{equals:!1}),o.set(n,s)),s[0]();let c=i.reduce((e,t)=>{if(e!==null||!t)return e;try{return t.getItem(`${a}${n}`)}catch(e){return r(e,`Error reading ${a}${n} from ${t.name}`),null}},null);return c!==null&&e?.deserializer?e.deserializer(c,n,e.options):c}});return e?.sync!==!1&&m(()=>{let e=e=>{let t=!1;i.forEach(n=>{try{n!==e.storageArea&&e.key&&e.newValue!==n.getItem(e.key)&&(e.newValue?n.setItem(e.key,e.newValue):n.removeItem(e.key),t=!0)}catch(t){r(t,`Error synching api ${n.name} from storage event (${e.key}=${e.newValue})`)}}),t&&e.key&&o.get(e.key)?.[1]()};`addEventListener`in globalThis?(globalThis.addEventListener(`storage`,e),f(()=>globalThis.removeEventListener(`storage`,e))):(i.forEach(t=>t.addEventListener?.(`storage`,e)),f(()=>i.forEach(t=>t.removeEventListener?.(`storage`,e))))}),[s,(t,n,s)=>{let c=e?.serializer?e.serializer(n,t,s??e.options):n,l=`${a}${t}`;i.forEach(e=>{try{e.getItem(l)!==c&&e.setItem(l,c)}catch(n){r(n,`Error setting ${a}${t} to ${c} in ${e.name}`)}});let u=o.get(t);u&&u[1]()},{clear:()=>i.forEach(e=>{try{e.clear()}catch(t){r(t,`Error clearing ${e.name}`)}}),error:t,remove:e=>i.forEach(t=>{try{t.removeItem(`${a}${e}`)}catch(n){r(n,`Error removing ${a}${e} from ${t.name}`)}}),toJSON:()=>{let t={},n=(n,r)=>{if(!t.hasOwnProperty(n)){let i=r&&e?.deserializer?e.deserializer(r,n,e.options):r;i&&(t[n]=i)}};return i.forEach(e=>{if(typeof e.getAll==`function`){let t;try{t=e.getAll()}catch(t){r(t,`Error getting all values from in ${e.name}`)}for(let e of t)n(e,t[e])}else{let i=0,a;try{for(;a=e.key(i++);)t.hasOwnProperty(a)||n(a,e.getItem(a))}catch(t){r(t,`Error getting all values from ${e.name}`)}}}),t}}]},_e=e=>{if(!e)return``;let t=``;for(let n in e){if(!e.hasOwnProperty(n))continue;let r=e[n];t+=r instanceof Date?`; ${n}=${r.toUTCString()}`:typeof r==`boolean`?`; ${n}`:`; ${n}=${r}`}return t},et=(e=>(typeof e.clear==`function`||(e.clear=()=>{let t;for(;t=e.key(0);)e.removeItem(t)}),e))({_cookies:[globalThis.document,`cookie`],getItem:e=>et._cookies[0][et._cookies[1]].match(`(^|;)\\s*`+e+`\\s*=\\s*([^;]+)`)?.pop()??null,setItem:(e,t,n)=>{let r=et.getItem(e);et._cookies[0][et._cookies[1]]=`${e}=${t}${_e(n)}`;let i=Object.assign(new Event(`storage`),{key:e,oldValue:r,newValue:t,url:globalThis.document.URL,storageArea:et});window.dispatchEvent(i)},removeItem:e=>{et._cookies[0][et._cookies[1]]=`${e}=deleted${_e({expires:new Date(0)})}`},key:e=>{let t=null,n=0;return et._cookies[0][et._cookies[1]].replace(/(?:^|;)\s*(.+?)\s*=\s*[^;]+/g,(r,i)=>(!t&&i&&n++===e&&(t=i),``)),t},get length(){let e=0;return et._cookies[0][et._cookies[1]].replace(/(?:^|;)\s*.+?\s*=\s*[^;]+/g,t=>(e+=+!!t,``)),e}}),tt=1024,nt=796,rt=700,it=`bottom-right`,at=`bottom`,r=`system`,st=!1,ct=500,lt=500,ut=500,dt=Object.keys(g)[0],ft=1,pt=Object.keys(j)[0],mt=t({client:void 0,onlineManager:void 0,queryFlavor:``,version:``,shadowDOMTarget:void 0});function B(){return l(mt)}var ht=class extends Error{},gt=t(void 0),_t=e=>{let[t,n]=A(null),r=()=>{let e=t();e!=null&&(e.close(),n(null))},i=(r,i)=>{if(t()!=null)return;let a=window.open(``,`TSQD-Devtools-Panel`,`width=${r},height=${i},popup`);if(!a)throw new ht(`Failed to open popup. Please allow popups for this site to view the devtools in picture-in-picture mode.`);a.document.head.innerHTML=``,a.document.body.innerHTML=``,ie(a.document),a.document.title=`TanStack Query Devtools`,a.document.body.style.margin=`0`,a.addEventListener(`pagehide`,()=>{e.setLocalStore(`pip_open`,`false`),n(null)}),[...(B().shadowDOMTarget||document).styleSheets].forEach(e=>{try{let t=[...e.cssRules].map(e=>e.cssText).join(``),n=document.createElement(`style`),r=e.ownerNode,i=``;r&&`id`in r&&(i=r.id),i&&n.setAttribute(`id`,i),n.textContent=t,a.document.head.appendChild(n)}catch{let t=document.createElement(`link`);if(e.href==null)return;t.rel=`stylesheet`,t.type=e.type,t.media=e.media.toString(),t.href=e.href,a.document.head.appendChild(t)}}),se([`focusin`,`focusout`,`pointermove`,`keydown`,`pointerdown`,`pointerup`,`click`,`mousedown`,`input`],a.document),e.setLocalStore(`pip_open`,`true`),n(a)};k(()=>{if((e.localStore.pip_open??`false`)===`true`&&!e.disabled)try{i(Number(window.innerWidth),Number(e.localStore.height||lt))}catch(t){if(t instanceof ht){e.setLocalStore(`pip_open`,`false`),e.setLocalStore(`open`,`false`);return}throw t}}),k(()=>{let e=(B().shadowDOMTarget||document).querySelector(`#_goober`),n=t();if(e&&n){let t=new MutationObserver(()=>{let t=(B().shadowDOMTarget||n.document).querySelector(`#_goober`);t&&(t.textContent=e.textContent)});t.observe(e,{childList:!0,subtree:!0,characterDataOldValue:!0}),f(()=>{t.disconnect()})}});let a=L(()=>({pipWindow:t(),requestPipWindow:i,closePipWindow:r,disabled:e.disabled??!1}));return N(gt.Provider,{value:a,get children(){return e.children}})},en=()=>L(()=>{let e=l(gt);if(!e)throw Error(`usePiPWindow must be used within a PiPProvider`);return e()}),tn=t(()=>`dark`);function V(){return l(tn)}var nn={À:`A`,Á:`A`,Â:`A`,Ã:`A`,Ä:`A`,Å:`A`,Ấ:`A`,Ắ:`A`,Ẳ:`A`,Ẵ:`A`,Ặ:`A`,Æ:`AE`,Ầ:`A`,Ằ:`A`,Ȃ:`A`,Ç:`C`,Ḉ:`C`,È:`E`,É:`E`,Ê:`E`,Ë:`E`,Ế:`E`,Ḗ:`E`,Ề:`E`,Ḕ:`E`,Ḝ:`E`,Ȇ:`E`,Ì:`I`,Í:`I`,Î:`I`,Ï:`I`,Ḯ:`I`,Ȋ:`I`,Ð:`D`,Ñ:`N`,Ò:`O`,Ó:`O`,Ô:`O`,Õ:`O`,Ö:`O`,Ø:`O`,Ố:`O`,Ṍ:`O`,Ṓ:`O`,Ȏ:`O`,Ù:`U`,Ú:`U`,Û:`U`,Ü:`U`,Ý:`Y`,à:`a`,á:`a`,â:`a`,ã:`a`,ä:`a`,å:`a`,ấ:`a`,ắ:`a`,ẳ:`a`,ẵ:`a`,ặ:`a`,æ:`ae`,ầ:`a`,ằ:`a`,ȃ:`a`,ç:`c`,ḉ:`c`,è:`e`,é:`e`,ê:`e`,ë:`e`,ế:`e`,ḗ:`e`,ề:`e`,ḕ:`e`,ḝ:`e`,ȇ:`e`,ì:`i`,í:`i`,î:`i`,ï:`i`,ḯ:`i`,ȋ:`i`,ð:`d`,ñ:`n`,ò:`o`,ó:`o`,ô:`o`,õ:`o`,ö:`o`,ø:`o`,ố:`o`,ṍ:`o`,ṓ:`o`,ȏ:`o`,ù:`u`,ú:`u`,û:`u`,ü:`u`,ý:`y`,ÿ:`y`,Ā:`A`,ā:`a`,Ă:`A`,ă:`a`,Ą:`A`,ą:`a`,Ć:`C`,ć:`c`,Ĉ:`C`,ĉ:`c`,Ċ:`C`,ċ:`c`,Č:`C`,č:`c`,C̆:`C`,c̆:`c`,Ď:`D`,ď:`d`,Đ:`D`,đ:`d`,Ē:`E`,ē:`e`,Ĕ:`E`,ĕ:`e`,Ė:`E`,ė:`e`,Ę:`E`,ę:`e`,Ě:`E`,ě:`e`,Ĝ:`G`,Ǵ:`G`,ĝ:`g`,ǵ:`g`,Ğ:`G`,ğ:`g`,Ġ:`G`,ġ:`g`,Ģ:`G`,ģ:`g`,Ĥ:`H`,ĥ:`h`,Ħ:`H`,ħ:`h`,Ḫ:`H`,ḫ:`h`,Ĩ:`I`,ĩ:`i`,Ī:`I`,ī:`i`,Ĭ:`I`,ĭ:`i`,Į:`I`,į:`i`,İ:`I`,ı:`i`,Ĳ:`IJ`,ĳ:`ij`,Ĵ:`J`,ĵ:`j`,Ķ:`K`,ķ:`k`,Ḱ:`K`,ḱ:`k`,K̆:`K`,k̆:`k`,Ĺ:`L`,ĺ:`l`,Ļ:`L`,ļ:`l`,Ľ:`L`,ľ:`l`,Ŀ:`L`,ŀ:`l`,Ł:`l`,ł:`l`,Ḿ:`M`,ḿ:`m`,M̆:`M`,m̆:`m`,Ń:`N`,ń:`n`,Ņ:`N`,ņ:`n`,Ň:`N`,ň:`n`,ŉ:`n`,N̆:`N`,n̆:`n`,Ō:`O`,ō:`o`,Ŏ:`O`,ŏ:`o`,Ő:`O`,ő:`o`,Œ:`OE`,œ:`oe`,P̆:`P`,p̆:`p`,Ŕ:`R`,ŕ:`r`,Ŗ:`R`,ŗ:`r`,Ř:`R`,ř:`r`,R̆:`R`,r̆:`r`,Ȓ:`R`,ȓ:`r`,Ś:`S`,ś:`s`,Ŝ:`S`,ŝ:`s`,Ş:`S`,Ș:`S`,ș:`s`,ş:`s`,Š:`S`,š:`s`,Ţ:`T`,ţ:`t`,ț:`t`,Ț:`T`,Ť:`T`,ť:`t`,Ŧ:`T`,ŧ:`t`,T̆:`T`,t̆:`t`,Ũ:`U`,ũ:`u`,Ū:`U`,ū:`u`,Ŭ:`U`,ŭ:`u`,Ů:`U`,ů:`u`,Ű:`U`,ű:`u`,Ų:`U`,ų:`u`,Ȗ:`U`,ȗ:`u`,V̆:`V`,v̆:`v`,Ŵ:`W`,ŵ:`w`,Ẃ:`W`,ẃ:`w`,X̆:`X`,x̆:`x`,Ŷ:`Y`,ŷ:`y`,Ÿ:`Y`,Y̆:`Y`,y̆:`y`,Ź:`Z`,ź:`z`,Ż:`Z`,ż:`z`,Ž:`Z`,ž:`z`,ſ:`s`,ƒ:`f`,Ơ:`O`,ơ:`o`,Ư:`U`,ư:`u`,Ǎ:`A`,ǎ:`a`,Ǐ:`I`,ǐ:`i`,Ǒ:`O`,ǒ:`o`,Ǔ:`U`,ǔ:`u`,Ǖ:`U`,ǖ:`u`,Ǘ:`U`,ǘ:`u`,Ǚ:`U`,ǚ:`u`,Ǜ:`U`,ǜ:`u`,Ứ:`U`,ứ:`u`,Ṹ:`U`,ṹ:`u`,Ǻ:`A`,ǻ:`a`,Ǽ:`AE`,ǽ:`ae`,Ǿ:`O`,ǿ:`o`,Þ:`TH`,þ:`th`,Ṕ:`P`,ṕ:`p`,Ṥ:`S`,ṥ:`s`,X́:`X`,x́:`x`,Ѓ:`Г`,ѓ:`г`,Ќ:`К`,ќ:`к`,A̋:`A`,a̋:`a`,E̋:`E`,e̋:`e`,I̋:`I`,i̋:`i`,Ǹ:`N`,ǹ:`n`,Ồ:`O`,ồ:`o`,Ṑ:`O`,ṑ:`o`,Ừ:`U`,ừ:`u`,Ẁ:`W`,ẁ:`w`,Ỳ:`Y`,ỳ:`y`,Ȁ:`A`,ȁ:`a`,Ȅ:`E`,ȅ:`e`,Ȉ:`I`,ȉ:`i`,Ȍ:`O`,ȍ:`o`,Ȑ:`R`,ȑ:`r`,Ȕ:`U`,ȕ:`u`,B̌:`B`,b̌:`b`,Č̣:`C`,č̣:`c`,Ê̌:`E`,ê̌:`e`,F̌:`F`,f̌:`f`,Ǧ:`G`,ǧ:`g`,Ȟ:`H`,ȟ:`h`,J̌:`J`,ǰ:`j`,Ǩ:`K`,ǩ:`k`,M̌:`M`,m̌:`m`,P̌:`P`,p̌:`p`,Q̌:`Q`,q̌:`q`,Ř̩:`R`,ř̩:`r`,Ṧ:`S`,ṧ:`s`,V̌:`V`,v̌:`v`,W̌:`W`,w̌:`w`,X̌:`X`,x̌:`x`,Y̌:`Y`,y̌:`y`,A̧:`A`,a̧:`a`,B̧:`B`,b̧:`b`,Ḑ:`D`,ḑ:`d`,Ȩ:`E`,ȩ:`e`,Ɛ̧:`E`,ɛ̧:`e`,Ḩ:`H`,ḩ:`h`,I̧:`I`,i̧:`i`,Ɨ̧:`I`,ɨ̧:`i`,M̧:`M`,m̧:`m`,O̧:`O`,o̧:`o`,Q̧:`Q`,q̧:`q`,U̧:`U`,u̧:`u`,X̧:`X`,x̧:`x`,Z̧:`Z`,z̧:`z`},rn=Object.keys(nn).join(`|`),an=new RegExp(rn,`g`),H={CASE_SENSITIVE_EQUAL:7,EQUAL:6,STARTS_WITH:5,WORD_STARTS_WITH:4,CONTAINS:3,ACRONYM:2,MATCHES:1,NO_MATCH:0};function on(e,t,n){if(n||={},n.threshold=n.threshold??H.MATCHES,!n.accessors){let r=sn(e,t,n);return{rankedValue:e,rank:r,accessorIndex:-1,accessorThreshold:n.threshold,passed:r>=n.threshold}}let r=function(e,t){let n=[];for(let r=0,i=t.length;r<i;r++){let i=t[r],a=dn(i),o=ln(e,i);for(let e=0,t=o.length;e<t;e++)n.push({itemValue:o[e],attributes:a})}return n}(e,n.accessors),i={rankedValue:e,rank:H.NO_MATCH,accessorIndex:-1,accessorThreshold:n.threshold,passed:!1};for(let e=0;e<r.length;e++){let a=r[e],o=sn(a.itemValue,t,n),{minRanking:s,maxRanking:c,threshold:l=n.threshold}=a.attributes;o<s&&o>=H.MATCHES?o=s:o>c&&(o=c),(o=Math.min(o,c))>=l&&o>i.rank&&(i.rank=o,i.passed=!0,i.accessorIndex=e,i.accessorThreshold=l,i.rankedValue=a.itemValue)}return i}function sn(e,t,n){return e=cn(e,n),(t=cn(t,n)).length>e.length?H.NO_MATCH:e===t?H.CASE_SENSITIVE_EQUAL:(e=e.toLowerCase(),t=t.toLowerCase(),e===t?H.EQUAL:e.startsWith(t)?H.STARTS_WITH:e.includes(` ${t}`)?H.WORD_STARTS_WITH:e.includes(t)?H.CONTAINS:t.length===1?H.NO_MATCH:function(e){let t=``;return e.split(` `).forEach(e=>{e.split(`-`).forEach(e=>{t+=e.substr(0,1)})}),t}(e).includes(t)?H.ACRONYM:function(e,t){let n=0,r=0;function i(e,t,r){for(let i=r,a=t.length;i<a;i++)if(t[i]===e)return n+=1,i+1;return-1}let a=i(t[0],e,0);if(a<0)return H.NO_MATCH;r=a;for(let n=1,a=t.length;n<a;n++)if(!((r=i(t[n],e,r))>-1))return H.NO_MATCH;return function(e){let r=1/e,i=n/t.length;return H.MATCHES+i*r}(r-a)}(e,t))}function cn(e,t){let{keepDiacritics:n}=t;return e=`${e}`,n||(e=e.replace(an,e=>nn[e])),e}function ln(e,t){let n=t;typeof t==`object`&&(n=t.accessor);let r=n(e);return r==null?[]:Array.isArray(r)?r:[String(r)]}var un={maxRanking:1/0,minRanking:-1/0};function dn(e){return typeof e==`function`?un:{...un,...e}}var fn={data:``},pn=e=>{if(typeof window==`object`){let t=(e?e.querySelector(`#_goober`):window._goober)||Object.assign(document.createElement(`style`),{innerHTML:` `,id:`_goober`});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||fn},mn=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,hn=/\/\*[^]*?\*\/|  +/g,gn=/\n+/g,_n=(e,t)=>{let n=``,r=``,i=``;for(let a in e){let o=e[a];a[0]==`@`?a[1]==`i`?n=a+` `+o+`;`:r+=a[1]==`f`?_n(o,a):a+`{`+_n(o,a[1]==`k`?``:t)+`}`:typeof o==`object`?r+=_n(o,t?t.replace(/([^,])+/g,e=>a.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+` `+t:t)):a):o!=null&&(a=/^--/.test(a)?a:a.replace(/[A-Z]/g,`-$&`).toLowerCase(),i+=_n.p?_n.p(a,o):a+`:`+o+`;`)}return n+(t&&i?t+`{`+i+`}`:i)+r},er={},tr=e=>{if(typeof e==`object`){let t=``;for(let n in e)t+=n+tr(e[n]);return t}return e},nr=(e,t,n,r,i)=>{let a=tr(e),o=er[a]||(er[a]=(e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`go`+n})(a));if(!er[o]){let t=a===e?(e=>{let t,n,r=[{}];for(;t=mn.exec(e.replace(hn,``));)t[4]?r.shift():t[3]?(n=t[3].replace(gn,` `).trim(),r.unshift(r[0][n]=r[0][n]||{})):r[0][t[1]]=t[2].replace(gn,` `).trim();return r[0]})(e):e;er[o]=_n(i?{[`@keyframes `+o]:t}:t,n?``:`.`+o)}let s=n&&er.g?er.g:null;return n&&(er.g=er[o]),((e,t,n,r)=>{r?t.data=t.data.replace(r,e):t.data.indexOf(e)===-1&&(t.data=n?e+t.data:t.data+e)})(er[o],t,r,s),o},rr=(e,t,n)=>e.reduce((e,r,i)=>{let a=t[i];if(a&&a.call){let e=a(n),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;a=t?`.`+t:e&&typeof e==`object`?e.props?``:_n(e,``):!1===e?``:e}return e+r+(a??``)},``);function U(e){let t=this||{},n=e.call?e(t.p):e;return nr(n.unshift?n.raw?rr(n,[].slice.call(arguments,1),t.p):n.reduce((e,n)=>Object.assign(e,n&&n.call?n(t.p):n),{}):n,pn(t.target),t.g,t.o,t.k)}U.bind({g:1}),U.bind({k:1});function ir(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=ir(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function W(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=ir(e))&&(r&&(r+=` `),r+=t);return r}function ar(...e){return function(e){return(...t)=>{for(let n of e)n&&n(...t)}}(e)}var or=e=>e instanceof Element;function sr(e,t){if(t(e))return e;if(typeof e==`function`&&!e.length)return sr(e(),t);if(Array.isArray(e)){let n=[];for(let r of e){let e=sr(r,t);e&&(Array.isArray(e)?n.push.apply(n,e):n.push(e))}return n.length?n:null}return null}function cr(e,t=or,n=or){let r=L(e),i=L(()=>sr(r(),t));return i.toArray=()=>{let e=i();return Array.isArray(e)?e:e?[e]:[]},i}function lr(e){requestAnimationFrame(()=>requestAnimationFrame(e))}function ur(e,t,n,r){let{onBeforeEnter:i,onEnter:a,onAfterEnter:o}=t;i?.(n),n.classList.add(...e.enter),n.classList.add(...e.enterActive),queueMicrotask(()=>{if(!n.parentNode)return r?.();a?.(n,()=>s())}),lr(()=>{n.classList.remove(...e.enter),n.classList.add(...e.enterTo),(!a||a.length<2)&&(n.addEventListener(`transitionend`,s),n.addEventListener(`animationend`,s))});function s(t){t&&t.target!==n||(n.removeEventListener(`transitionend`,s),n.removeEventListener(`animationend`,s),n.classList.remove(...e.enterActive),n.classList.remove(...e.enterTo),o?.(n))}}function dr(e,t,n,r){let{onBeforeExit:i,onExit:a,onAfterExit:o}=t;if(!n.parentNode)return r?.();i?.(n),n.classList.add(...e.exit),n.classList.add(...e.exitActive),a?.(n,()=>s()),lr(()=>{n.classList.remove(...e.exit),n.classList.add(...e.exitTo),(!a||a.length<2)&&(n.addEventListener(`transitionend`,s),n.addEventListener(`animationend`,s))});function s(t){t&&t.target!==n||(r?.(),n.removeEventListener(`transitionend`,s),n.removeEventListener(`animationend`,s),n.classList.remove(...e.exitActive),n.classList.remove(...e.exitTo),o?.(n))}}var fr=e=>{let t=function(e){return L(()=>{let t=e.name||`s`;return{enterActive:(e.enterActiveClass||t+`-enter-active`).split(` `),enter:(e.enterClass||t+`-enter`).split(` `),enterTo:(e.enterToClass||t+`-enter-to`).split(` `),exitActive:(e.exitActiveClass||t+`-exit-active`).split(` `),exit:(e.exitClass||t+`-exit`).split(` `),exitTo:(e.exitToClass||t+`-exit-to`).split(` `),move:(e.moveClass||t+`-move`).split(` `)}})}(e);return function(e,t){let n=v(e),{onChange:r}=t,i=new Set(t.appear?void 0:n),a=new WeakSet,[o,s]=A([],{equals:!1}),[c]=ne(),l=e=>{s(t=>(t.push.apply(t,e),t));for(let t of e)a.delete(t)},u=(e,t,n)=>e.splice(n,0,t);return L(t=>{let n=o(),s=e();if(s[x],v(c))return c(),t;if(n.length){let e=t.filter(e=>!n.includes(e));return n.length=0,r({list:e,added:[],removed:[],unchanged:e,finishRemoved:l}),e}return v(()=>{let e=new Set(s),n=s.slice(),o=[],c=[],d=[];for(let e of s)(i.has(e)?d:o).push(e);let f=!o.length;for(let r=0;r<t.length;r++){let i=t[r];e.has(i)||(a.has(i)||(c.push(i),a.add(i)),u(n,i,r)),f&&i!==n[r]&&(f=!1)}return!c.length&&f?t:(r({list:n,added:o,removed:c,unchanged:d,finishRemoved:l}),i=e,n)})},t.appear?[]:n.slice())}(cr(()=>e.children).toArray,{appear:e.appear,onChange({added:n,removed:r,finishRemoved:i,list:a}){let o=t();for(let t of n)ur(o,e,t);let s=[];for(let e of a)e.isConnected&&(e instanceof HTMLElement||e instanceof SVGElement)&&s.push({el:e,rect:e.getBoundingClientRect()});queueMicrotask(()=>{let e=[];for(let{el:t,rect:n}of s)if(t.isConnected){let r=t.getBoundingClientRect(),i=n.left-r.left,a=n.top-r.top;(i||a)&&(t.style.transform=`translate(${i}px, ${a}px)`,t.style.transitionDuration=`0s`,e.push(t))}document.body.offsetHeight;for(let t of e){let e=function(n){(n.target===t||/transform$/.test(n.propertyName))&&(t.removeEventListener(`transitionend`,e),t.classList.remove(...o.move))};t.classList.add(...o.move),t.style.transform=t.style.transitionDuration=``,t.addEventListener(`transitionend`,e)}});for(let t of r)dr(o,e,t,()=>i([t]))}})},pr=Symbol(`fallback`);function mr(e){for(let t of e)t.dispose()}function hr(e,t,n,r={}){let i=new Map;return f(()=>mr(i.values())),()=>{let n=e()||[];return n[x],v(()=>{if(!n.length)return mr(i.values()),i.clear(),r.fallback?[ee(e=>(i.set(pr,{dispose:e}),r.fallback()))]:[];let e=Array(n.length),o=i.get(pr);if(!i.size||o){o?.dispose(),i.delete(pr);for(let r=0;r<n.length;r++){let i=n[r],o=t(i,r);a(e,i,r,o)}return e}let s=new Set(i.keys());for(let r=0;r<n.length;r++){let o=n[r],c=t(o,r);s.delete(c);let l=i.get(c);l?(e[r]=l.mapped,l.setIndex?.(r),l.setItem(()=>o)):a(e,o,r,c)}for(let e of s)i.get(e)?.dispose(),i.delete(e);return e})};function a(e,t,r,a){ee(o=>{let[s,c]=A(t),l={setItem:c,dispose:o};if(n.length>1){let[e,t]=A(r);l.setIndex=t,l.mapped=n(s,e)}else l.mapped=n(s);i.set(a,l),e[r]=l.mapped})}}function gr(e){let{by:t}=e;return L(hr(()=>e.each,typeof t==`function`?t:e=>e[t],e.children,`fallback`in e?{fallback:()=>e.fallback}:void 0))}function _r(e,t,n){let r=new WeakMap,{observe:i,unobserve:a}=function(e,t){let n=new ResizeObserver(e);return f(n.disconnect.bind(n)),{observe:e=>n.observe(e,t),unobserve:n.unobserve.bind(n)}}(e=>{for(let n of e){let{contentRect:e,target:i}=n,a=Math.round(e.width),o=Math.round(e.height),s=r.get(i);s&&s.width===a&&s.height===o||(t(e,i,n),r.set(i,{width:a,height:o}))}},n);k(t=>{let n=fe(pe(z(e)));return function(e,t,n,r){let i=e.length,a=t.length,o=0,s,c;if(!a)for(;o<i;o++)n(e[o]);else if(i){for(;o<a&&t[o]===e[o];o++);t=t.slice(o),e=e.slice(o);for(s of t)e.includes(s)||r(s);for(c of e)t.includes(c)||n(c)}else for(;o<a;o++)r(t[o])}(n,t,i,a),n},[])}var ei=/((?:--)?(?:\w+-?)+)\s*:\s*([^;]*)/g;function ti(e){let t={},n;for(;n=ei.exec(e);)t[n[1]]=n[2];return t}function ni(e,t){if(typeof e==`string`){if(typeof t==`string`)return`${e};${t}`;e=ti(e)}else typeof t==`string`&&(t=ti(t));return{...e,...t}}function ri(e,t,n=-1){return n in e?[...e.slice(0,n),t,...e.slice(n)]:[...e,t]}function ii(e,t){let n=[...e],r=n.indexOf(t);return r!==-1&&n.splice(r,1),n}function ai(e){return typeof e==`number`}function oi(e){return Object.prototype.toString.call(e)===`[object String]`}function si(e){return t=>`${e()}-${t}`}function ci(e,t){return e?e===t||e.contains(t):!1}function li(e,t=!1){let{activeElement:n}=ui(e);if(!n?.nodeName)return null;if(di(n)&&n.contentDocument)return li(n.contentDocument.body,t);if(t){let e=n.getAttribute(`aria-activedescendant`);if(e){let t=ui(n).getElementById(e);if(t)return t}}return n}function ui(e){return e?e.ownerDocument||e:document}function di(e){return e.tagName===`IFRAME`}var fi=(e=>(e.Escape=`Escape`,e.Enter=`Enter`,e.Tab=`Tab`,e.Space=` `,e.ArrowDown=`ArrowDown`,e.ArrowLeft=`ArrowLeft`,e.ArrowRight=`ArrowRight`,e.ArrowUp=`ArrowUp`,e.End=`End`,e.Home=`Home`,e.PageDown=`PageDown`,e.PageUp=`PageUp`,e))(fi||{});function pi(e){return typeof window<`u`&&window.navigator!=null&&e.test(window.navigator.userAgentData?.platform||window.navigator.platform)}function mi(){return pi(/^Mac/i)}function G(e,t){return t&&(function(e){return typeof e==`function`}(t)?t(e):t[0](t[1],e)),e?.defaultPrevented}function K(e){return t=>{for(let n of e)G(t,n)}}function q(e){if(e){if(function(){if(hi==null){hi=!1;try{document.createElement(`div`).focus({get preventScroll(){return hi=!0,!0}})}catch{}}return hi}())e.focus({preventScroll:!0});else{let t=function(e){let t=e.parentNode,n=[],r=document.scrollingElement||document.documentElement;for(;t instanceof HTMLElement&&t!==r;)(t.offsetHeight<t.scrollHeight||t.offsetWidth<t.scrollWidth)&&n.push({element:t,scrollTop:t.scrollTop,scrollLeft:t.scrollLeft}),t=t.parentNode;return r instanceof HTMLElement&&n.push({element:r,scrollTop:r.scrollTop,scrollLeft:r.scrollLeft}),n}(e);e.focus(),function(e){for(let{element:t,scrollTop:n,scrollLeft:r}of e)t.scrollTop=n,t.scrollLeft=r}(t)}}}var hi=null,gi=[`input:not([type='hidden']):not([disabled])`,`select:not([disabled])`,`textarea:not([disabled])`,`button:not([disabled])`,`a[href]`,`area[href]`,`[tabindex]`,`iframe`,`object`,`embed`,`audio[controls]`,`video[controls]`,`[contenteditable]:not([contenteditable='false'])`],_i=[...gi,`[tabindex]:not([tabindex="-1"]):not([disabled])`],ea=`${gi.join(`:not([hidden]),`)},[tabindex]:not([disabled]):not([hidden])`,ta=_i.join(`:not([hidden]):not([tabindex="-1"]),`);function na(e,t){let n=Array.from(e.querySelectorAll(ea)).filter(ra);return t&&ra(e)&&n.unshift(e),n.forEach((e,t)=>{if(di(e)&&e.contentDocument){let r=na(e.contentDocument.body,!1);n.splice(t,1,...r)}}),n}function ra(e){return ia(e)&&!function(e){return Number.parseInt(e.getAttribute(`tabindex`)||`0`,10)<0}(e)}function ia(e){return e.matches(ea)&&aa(e)}function aa(e,t){return e.nodeName!==`#comment`&&function(e){if(!(e instanceof HTMLElement)&&!(e instanceof SVGElement))return!1;let{display:t,visibility:n}=e.style,r=t!==`none`&&n!==`hidden`&&n!==`collapse`;if(r){if(!e.ownerDocument.defaultView)return r;let{getComputedStyle:t}=e.ownerDocument.defaultView,{display:n,visibility:i}=t(e);r=n!==`none`&&i!==`hidden`&&i!==`collapse`}return r}(e)&&!e.hasAttribute(`hidden`)&&(e.nodeName===`DETAILS`&&t&&t.nodeName!==`SUMMARY`?e.hasAttribute(`open`):!0)&&(!e.parentElement||aa(e.parentElement,e))}function oa(e,t,n){let r=t?.tabbable?ta:ea,i=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode(e){return t?.from?.contains(e)?NodeFilter.FILTER_REJECT:e.matches(r)&&aa(e)&&(!t?.accept||t.accept(e))?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});return t?.from&&(i.currentNode=t.from),i}function sa(e){let t=e;for(;t&&!ca(t);)t=t.parentElement;return t||document.scrollingElement||document.documentElement}function ca(e){let t=window.getComputedStyle(e);return/(auto|scroll)/.test(t.overflow+t.overflowX+t.overflowY)}function la(){}function J(e,t){return D(e,t)}var ua=new Map,da=new Set;function fa(){if(typeof window>`u`)return;let e=e=>{if(!e.target)return;let n=ua.get(e.target);n||(n=new Set,ua.set(e.target,n),e.target.addEventListener(`transitioncancel`,t)),n.add(e.propertyName)},t=e=>{if(!e.target)return;let n=ua.get(e.target);if(n&&(n.delete(e.propertyName),n.size===0&&(e.target.removeEventListener(`transitioncancel`,t),ua.delete(e.target)),ua.size===0)){for(let e of da)e();da.clear()}};document.body.addEventListener(`transitionrun`,e),document.body.addEventListener(`transitionend`,t)}typeof document<`u`&&(document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,fa):fa());function pa(e,t){let n=ma(e,t,`left`),r=ma(e,t,`top`),i=t.offsetWidth,a=t.offsetHeight,o=e.scrollLeft,s=e.scrollTop,c=o+e.offsetWidth,l=s+e.offsetHeight;n<=o?o=n:n+i>c&&(o+=n+i-c),r<=s?s=r:r+a>l&&(s+=r+a-l),e.scrollLeft=o,e.scrollTop=s}function ma(e,t,n){let r=n===`left`?`offsetLeft`:`offsetTop`,i=0;for(;t.offsetParent&&(i+=t[r],t.offsetParent!==e);){if(t.offsetParent.contains(e)){i-=e[r];break}t=t.offsetParent}return i}function ha(e,t){if(document.contains(e)){let t=document.scrollingElement||document.documentElement;if(window.getComputedStyle(t).overflow!==`hidden`){let{left:t,top:n}=e.getBoundingClientRect();e?.scrollIntoView?.({block:`nearest`});let{left:r,top:i}=e.getBoundingClientRect();(Math.abs(t-r)>1||Math.abs(n-i)>1)&&e.scrollIntoView?.({block:`nearest`})}else{let n=sa(e);for(;e&&n&&e!==t&&n!==t;)pa(n,e),e=n,n=sa(e)}}}var ga={border:`0`,clip:`rect(0 0 0 0)`,"clip-path":`inset(50%)`,height:`1px`,margin:`0 -1px -1px 0`,overflow:`hidden`,padding:`0`,position:`absolute`,width:`1px`,"white-space":`nowrap`};function _a(e,t){let[n,r]=A(eo(t?.()));return k(()=>{r(e()?.tagName.toLowerCase()||eo(t?.()))}),n}function eo(e){return oi(e)?e:void 0}function Y(e){let[t,n]=R(e,[`as`]);if(!t.as)throw Error("[kobalte]: Polymorphic is missing the required `as` prop.");return N(S,D(n,{get component(){return t.as}}))}var to=Object.defineProperty,no=(e,t)=>{for(var n in t)to(e,n,{get:t[n],enumerable:!0})};no({},{Button:()=>ao,Root:()=>io});var ro=[`button`,`color`,`file`,`image`,`reset`,`submit`];function io(e){let t,n=J({type:`button`},e),[r,i]=R(n,[`ref`,`type`,`disabled`]),a=_a(()=>t,()=>`button`),o=L(()=>{let e=a();return e!=null&&function(e){let t=e.tagName.toLowerCase();return t===`button`?!0:t===`input`&&e.type?ro.indexOf(e.type)!==-1:!1}({tagName:e,type:r.type})}),s=L(()=>a()===`input`),c=L(()=>a()===`a`&&t?.getAttribute(`href`)!=null);return N(Y,D({as:`button`,ref(e){let n=ar(e=>t=e,r.ref);typeof n==`function`&&n(e)},get type(){return o()||s()?r.type:void 0},get role(){return!o()&&!c()?`button`:void 0},get tabIndex(){return!o()&&!c()&&!r.disabled?0:void 0},get disabled(){return o()||s()?r.disabled:void 0},get"aria-disabled"(){return!o()&&!s()&&r.disabled?!0:void 0},get"data-disabled"(){return r.disabled?``:void 0}},i))}var ao=io;function oo(e){let[t,n]=A(e.defaultValue?.()),r=L(()=>e.value?.()!==void 0),i=L(()=>r()?e.value?.():t());return[i,t=>{v(()=>{let a=me(t,i());return Object.is(a,i())||(r()||n(a),e.onChange?.(a)),a})}]}function so(e){let[t,n]=oo(e);return[()=>t()??!1,n]}function co(e={}){let[t,n]=so({value:()=>z(e.isSelected),defaultValue:()=>!!z(e.defaultIsSelected),onChange:t=>e.onSelectedChange?.(t)});return{isSelected:t,setIsSelected:t=>{!z(e.isReadOnly)&&!z(e.isDisabled)&&n(t)},toggle:()=>{!z(e.isReadOnly)&&!z(e.isDisabled)&&n(!t())}}}function lo(e){let t=e.startIndex??0,n=e.startLevel??0,r=[],i=t=>{if(t==null)return``;let n=e.getKey??`key`,r=oi(n)?t[n]:n(t);return r==null?``:String(r)},a=t=>{if(t==null)return``;let n=e.getTextValue??`textValue`,r=oi(n)?t[n]:n(t);return r==null?``:String(r)},o=t=>{if(t==null)return!1;let n=e.getDisabled??`disabled`;return(oi(n)?t[n]:n(t))??!1},s=t=>{if(t!=null)return oi(e.getSectionChildren)?t[e.getSectionChildren]:e.getSectionChildren?.(t)};for(let c of e.dataSource)if(oi(c)||ai(c))r.push({type:`item`,rawValue:c,key:String(c),textValue:String(c),disabled:o(c),level:n,index:t}),t++;else if(s(c)!=null){r.push({type:`section`,rawValue:c,key:``,textValue:``,disabled:!1,level:n,index:t}),t++;let i=s(c)??[];if(i.length>0){let a=lo({dataSource:i,getKey:e.getKey,getTextValue:e.getTextValue,getDisabled:e.getDisabled,getSectionChildren:e.getSectionChildren,startIndex:t,startLevel:n+1});r.push(...a),t+=a.length}}else r.push({type:`item`,rawValue:c,key:i(c),textValue:a(c),disabled:o(c),level:n,index:t}),t++;return r}function uo(e,t=[]){return L(()=>{let n=lo({dataSource:z(e.dataSource),getKey:z(e.getKey),getTextValue:z(e.getTextValue),getDisabled:z(e.getDisabled),getSectionChildren:z(e.getSectionChildren)});for(let e=0;e<t.length;e++)t[e]();return e.factory(n)})}var fo=new Set([`Avst`,`Arab`,`Armi`,`Syrc`,`Samr`,`Mand`,`Thaa`,`Mend`,`Nkoo`,`Adlm`,`Rohg`,`Hebr`]),po=new Set([`ae`,`ar`,`arc`,`bcc`,`bqi`,`ckb`,`dv`,`fa`,`glk`,`he`,`ku`,`mzn`,`nqo`,`pnb`,`ps`,`sd`,`ug`,`ur`,`yi`]);function mo(){let e=typeof navigator<`u`&&(navigator.language||navigator.userLanguage)||`en-US`;return{locale:e,direction:function(e){return function(e){if(Intl.Locale){let t=new Intl.Locale(e).maximize().script??``;return fo.has(t)}let t=e.split(`-`)[0];return po.has(t)}(e)?`rtl`:`ltr`}(e)}}var ho=mo(),go=new Set;function _o(){ho=mo();for(let e of go)e(ho)}var es=t();function ts(){let e=function(){let[e,t]=A(ho),n=L(()=>e());return m(()=>{go.size===0&&window.addEventListener(`languagechange`,_o),go.add(t),f(()=>{go.delete(t),go.size===0&&window.removeEventListener(`languagechange`,_o)})}),{locale:()=>n().locale,direction:()=>n().direction}}();return l(es)||e}var ns=new Map,rs=class e extends Set{anchorKey;currentKey;constructor(t,n,r){super(t),t instanceof e?(this.anchorKey=n||t.anchorKey,this.currentKey=r||t.currentKey):(this.anchorKey=n,this.currentKey=r)}};function is(e){return mi()||pi(/^iPhone/i)||pi(/^iPad/i)||mi()&&navigator.maxTouchPoints>1?e.altKey:e.ctrlKey}function as(e){return mi()?e.metaKey:e.ctrlKey}function os(e){return new rs(e)}function ss(e,t){let n=()=>z(e.selectionManager),r=()=>z(e.key),i=()=>z(e.shouldUseVirtualFocus),a=e=>{n().selectionMode()!==`none`&&(n().selectionMode()===`single`?n().isSelected(r())&&!n().disallowEmptySelection()?n().toggleSelection(r()):n().replaceSelection(r()):e?.shiftKey?n().extendSelection(r()):n().selectionBehavior()===`toggle`||as(e)||`pointerType`in e&&e.pointerType===`touch`?n().toggleSelection(r()):n().replaceSelection(r()))},o=()=>n().isSelected(r()),s=()=>z(e.disabled)||n().isDisabled(r()),c=()=>!s()&&n().canSelectItem(r()),l=null,u=t=>{c()&&(l=t.pointerType,t.pointerType===`mouse`&&t.button===0&&!z(e.shouldSelectOnPressUp)&&a(t))},f=t=>{c()&&t.pointerType===`mouse`&&t.button===0&&z(e.shouldSelectOnPressUp)&&z(e.allowsDifferentPressOrigin)&&a(t)},p=t=>{c()&&(z(e.shouldSelectOnPressUp)&&!z(e.allowsDifferentPressOrigin)||l!==`mouse`)&&a(t)},m=e=>{c()&&[`Enter`,` `].includes(e.key)&&(is(e)?n().toggleSelection(r()):a(e))},h=e=>{s()&&e.preventDefault()},g=e=>{let a=t();i()||s()||!a||e.target===a&&n().setFocusedKey(r())},_=L(()=>{if(!(i()||s()))return r()===n().focusedKey()?0:-1}),v=L(()=>z(e.virtualized)?void 0:r());return k(d([t,r,i,()=>n().focusedKey(),()=>n().isFocused()],([t,n,r,i,a])=>{t&&n===i&&a&&!r&&document.activeElement!==t&&(e.focus?e.focus():q(t))})),{isSelected:o,isDisabled:s,allowsSelection:c,tabIndex:_,dataKey:v,onPointerDown:u,onPointerUp:f,onClick:p,onKeyDown:m,onMouseDown:h,onFocus:g}}var cs=class{collection;state;constructor(e,t){this.collection=e,this.state=t}selectionMode(){return this.state.selectionMode()}disallowEmptySelection(){return this.state.disallowEmptySelection()}selectionBehavior(){return this.state.selectionBehavior()}setSelectionBehavior(e){this.state.setSelectionBehavior(e)}isFocused(){return this.state.isFocused()}setFocused(e){this.state.setFocused(e)}focusedKey(){return this.state.focusedKey()}setFocusedKey(e){(e==null||this.collection().getItem(e))&&this.state.setFocusedKey(e)}selectedKeys(){return this.state.selectedKeys()}isSelected(e){if(this.state.selectionMode()===`none`)return!1;let t=this.getKey(e);return t!=null&&this.state.selectedKeys().has(t)}isEmpty(){return this.state.selectedKeys().size===0}isSelectAll(){if(this.isEmpty())return!1;let e=this.state.selectedKeys();return this.getAllSelectableKeys().every(t=>e.has(t))}firstSelectedKey(){let e;for(let t of this.state.selectedKeys()){let n=this.collection().getItem(t),r=n?.index!=null&&e?.index!=null&&n.index<e.index;(!e||r)&&(e=n)}return e?.key}lastSelectedKey(){let e;for(let t of this.state.selectedKeys()){let n=this.collection().getItem(t),r=n?.index!=null&&e?.index!=null&&n.index>e.index;(!e||r)&&(e=n)}return e?.key}extendSelection(e){if(this.selectionMode()===`none`)return;if(this.selectionMode()===`single`){this.replaceSelection(e);return}let t=this.getKey(e);if(t==null)return;let n=this.state.selectedKeys(),r=n.anchorKey||t,i=new rs(n,r,t);for(let e of this.getKeyRange(r,n.currentKey||t))i.delete(e);for(let e of this.getKeyRange(t,r))this.canSelectItem(e)&&i.add(e);this.state.setSelectedKeys(i)}getKeyRange(e,t){let n=this.collection().getItem(e),r=this.collection().getItem(t);return n&&r?n.index!=null&&r.index!=null&&n.index<=r.index?this.getKeyRangeInternal(e,t):this.getKeyRangeInternal(t,e):[]}getKeyRangeInternal(e,t){let n=[],r=e;for(;r!=null;){let e=this.collection().getItem(r);if(e&&e.type===`item`&&n.push(r),r===t)return n;r=this.collection().getKeyAfter(r)}return[]}getKey(e){let t=this.collection().getItem(e);return t?!t||t.type!==`item`?null:t.key:e}toggleSelection(e){if(this.selectionMode()===`none`)return;if(this.selectionMode()===`single`&&!this.isSelected(e)){this.replaceSelection(e);return}let t=this.getKey(e);if(t==null)return;let n=new rs(this.state.selectedKeys());n.has(t)?n.delete(t):this.canSelectItem(t)&&(n.add(t),n.anchorKey=t,n.currentKey=t),this.disallowEmptySelection()&&n.size===0||this.state.setSelectedKeys(n)}replaceSelection(e){if(this.selectionMode()===`none`)return;let t=this.getKey(e);if(t==null)return;let n=this.canSelectItem(t)?new rs([t],t,t):new rs;this.state.setSelectedKeys(n)}setSelectedKeys(e){if(this.selectionMode()===`none`)return;let t=new rs;for(let n of e){let e=this.getKey(n);if(e!=null&&(t.add(e),this.selectionMode()===`single`))break}this.state.setSelectedKeys(t)}selectAll(){this.selectionMode()===`multiple`&&this.state.setSelectedKeys(new Set(this.getAllSelectableKeys()))}clearSelection(){let e=this.state.selectedKeys();!this.disallowEmptySelection()&&e.size>0&&this.state.setSelectedKeys(new rs)}toggleSelectAll(){this.isSelectAll()?this.clearSelection():this.selectAll()}select(e,t){this.selectionMode()!==`none`&&(this.selectionMode()===`single`?this.isSelected(e)&&!this.disallowEmptySelection()?this.toggleSelection(e):this.replaceSelection(e):this.selectionBehavior()===`toggle`||t&&t.pointerType===`touch`?this.toggleSelection(e):this.replaceSelection(e))}isSelectionEqual(e){if(e===this.state.selectedKeys())return!0;let t=this.selectedKeys();if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;for(let n of t)if(!e.has(n))return!1;return!0}canSelectItem(e){if(this.state.selectionMode()===`none`)return!1;let t=this.collection().getItem(e);return t!=null&&!t.disabled}isDisabled(e){let t=this.collection().getItem(e);return!t||t.disabled}getAllSelectableKeys(){let e=[];return(t=>{for(;t!=null;){if(this.canSelectItem(t)){let n=this.collection().getItem(t);if(!n)continue;n.type===`item`&&e.push(t)}t=this.collection().getKeyAfter(t)}})(this.collection().getFirstKey()),e}},ls=class{keyMap=new Map;iterable;firstKey;lastKey;constructor(e){this.iterable=e;for(let t of e)this.keyMap.set(t.key,t);if(this.keyMap.size===0)return;let t,n=0;for(let[e,r]of this.keyMap)t?(t.nextKey=e,r.prevKey=t.key):(this.firstKey=e,r.prevKey=void 0),r.type===`item`&&(r.index=n++),t=r,t.nextKey=void 0;this.lastKey=t.key}*[Symbol.iterator](){yield*this.iterable}getSize(){return this.keyMap.size}getKeys(){return this.keyMap.keys()}getKeyBefore(e){return this.keyMap.get(e)?.prevKey}getKeyAfter(e){return this.keyMap.get(e)?.nextKey}getFirstKey(){return this.firstKey}getLastKey(){return this.lastKey}getItem(e){return this.keyMap.get(e)}at(e){let t=[...this.getKeys()];return this.getItem(t[e])}},us=t();function ds(){return l(us)}function fs(e,t){return!!(t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_PRECEDING)}function ps(e,t){let n=function(e){let t=e.map((e,t)=>[t,e]),n=!1;return t.sort(([e,t],[r,i])=>{let a=t.ref(),o=i.ref();return a===o||!a||!o?0:fs(a,o)?(e>r&&(n=!0),-1):(e<r&&(n=!0),1)}),n?t.map(([e,t])=>t):e}(e);e!==n&&t(n)}function ms(e={}){let[t,n]=function(e){let[t,n]=oo(e);return[()=>t()??[],n]}({value:()=>z(e.items),onChange:t=>e.onItemsChange?.(t)});(function(e,t){if(typeof IntersectionObserver!=`function`){{let n=e,r=t;k(()=>{let e=setTimeout(()=>{ps(n(),r)});f(()=>clearTimeout(e))})}return}let n=[];k(()=>{let r=()=>{let r=!!n.length;n=e(),r&&ps(e(),t)},i=function(e){let t=e[0],n=e[e.length-1]?.ref(),r=t?.ref()?.parentElement;for(;r;){if(n&&r.contains(n))return r;r=r.parentElement}return ui(r).body}(e()),a=new IntersectionObserver(r,{root:i});for(let t of e()){let e=t.ref();e&&a.observe(e)}f(()=>a.disconnect())})})(t,n);let r=e=>(n(t=>ri(t,e,function(e,t){let n=t.ref();if(!n)return-1;let r=e.length;if(!r)return-1;for(;r--;){let t=e[r]?.ref();if(t&&fs(t,n))return r+1}return 0}(t,e))),()=>{n(t=>{let n=t.filter(t=>t.ref()!==e.ref());return t.length===n.length?t:n})});return{DomCollectionProvider:e=>N(us.Provider,{value:{registerItem:r},get children(){return e.children}})}}var hs=[`top`,`right`,`bottom`,`left`],gs=Math.min,_s=Math.max,ec=Math.round,tc=Math.floor,nc=e=>({x:e,y:e}),rc={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function ic(e,t,n){return _s(e,gs(t,n))}function ac(e,t){return typeof e==`function`?e(t):e}function oc(e){return e.split(`-`)[0]}function sc(e){return e.split(`-`)[1]}function cc(e){return e===`x`?`y`:`x`}function lc(e){return e===`y`?`height`:`width`}function uc(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function dc(e){return cc(uc(e))}function fc(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var pc=[`left`,`right`],mc=[`right`,`left`],hc=[`top`,`bottom`],gc=[`bottom`,`top`];function _c(e){let t=oc(e);return rc[t]+e.slice(t.length)}function el(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:function(e){return{top:0,right:0,bottom:0,left:0,...e}}(e)}function tl(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function nl(e,t,n){let{reference:r,floating:i}=e,a=uc(t),o=dc(t),s=lc(o),c=oc(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}switch(sc(t)){case`start`:p[o]-=f*(n&&l?-1:1);break;case`end`:p[o]+=f*(n&&l?-1:1)}return p}async function rl(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=ac(t,e),p=el(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=tl(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=tl(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var il=50,al=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:rl},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=nl(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<il&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=nl(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},ol=e=>({name:`arrow`,options:e,async fn(t){let{x:n,y:r,placement:i,rects:a,platform:o,elements:s,middlewareData:c}=t,{element:l,padding:u=0}=ac(e,t)||{};if(l==null)return{};let d=el(u),f={x:n,y:r},p=dc(i),m=lc(p),h=await o.getDimensions(l),g=p===`y`,_=g?`top`:`left`,v=g?`bottom`:`right`,y=g?`clientHeight`:`clientWidth`,b=a.reference[m]+a.reference[p]-f[p]-a.floating[m],x=f[p]-a.reference[p],S=await(o.getOffsetParent==null?void 0:o.getOffsetParent(l)),C=S?S[y]:0;C&&await(o.isElement==null?void 0:o.isElement(S))||(C=s.floating[y]||a.floating[m]);let w=b/2-x/2,T=C/2-h[m]/2-1,E=gs(d[_],T),D=gs(d[v],T),O=C-h[m]-D,k=C/2-h[m]/2+w,A=ic(E,k,O),ee=!c.arrow&&sc(i)!=null&&k!==A&&a.reference[m]/2-(k<E?E:D)-h[m]/2<0,te=ee?k<E?k-E:k-O:0;return{[p]:f[p]+te,data:{[p]:A,centerOffset:k-A-te,...ee&&{alignmentOffset:te}},reset:ee}}}),sl=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n,r,i;let{placement:a,middlewareData:o,rects:s,initialPlacement:c,platform:l,elements:u}=t,{mainAxis:d=!0,crossAxis:f=!0,fallbackPlacements:p,fallbackStrategy:m=`bestFit`,fallbackAxisSideDirection:h=`none`,flipAlignment:g=!0,..._}=ac(e,t);if((i=o.arrow)!=null&&i.alignmentOffset)return{};let v=oc(a),y=uc(c),b=oc(c)===c,x=await(l.isRTL==null?void 0:l.isRTL(u.floating)),S=p||(b||!g?[_c(c)]:(n=c,r=_c(n),[fc(n),r,fc(r)])),C=h!==`none`;!p&&C&&S.push(...function(e,t,n,r){let i=sc(e),a=function(e,t,n){switch(e){case`top`:case`bottom`:return n?t?mc:pc:t?pc:mc;case`left`:case`right`:return t?hc:gc;default:return[]}}(oc(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(fc)))),a}(c,g,h,x));let w=[c,...S],T=await l.detectOverflow(t,_),E=[],D=o.flip?.overflows||[];if(d&&E.push(T[v]),f){let e=function(e,t,n){n===void 0&&(n=!1);let r=sc(e),i=dc(e),a=lc(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=_c(o)),[o,_c(o)]}(a,s,x);E.push(T[e[0]],T[e[1]])}if(D=[...D,{placement:a,overflows:E}],!E.every(e=>e<=0)){let e=(o.flip?.index||0)+1,t=w[e];if(t&&(f!==`alignment`||y===uc(t)||D.every(e=>uc(e.placement)!==y||e.overflows[0]>0)))return{data:{index:e,overflows:D},reset:{placement:t}};let n=D.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(m){case`bestFit`:{let e=D.filter(e=>{if(C){let t=uc(e.placement);return t===y||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=c}if(a!==n)return{reset:{placement:n}}}return{}}}};function cl(e,t){return{top:e.top-t.height,right:e.right-t.width,bottom:e.bottom-t.height,left:e.left-t.width}}function ll(e){return hs.some(t=>e[t]>=0)}var ul=function(e){return e===void 0&&(e={}),{name:`hide`,options:e,async fn(t){let{rects:n,platform:r}=t,{strategy:i=`referenceHidden`,...a}=ac(e,t);switch(i){case`referenceHidden`:{let e=cl(await r.detectOverflow(t,{...a,elementContext:`reference`}),n.reference);return{data:{referenceHiddenOffsets:e,referenceHidden:ll(e)}}}case`escaped`:{let e=cl(await r.detectOverflow(t,{...a,altBoundary:!0}),n.floating);return{data:{escapedOffsets:e,escaped:ll(e)}}}default:return{}}}}},dl=new Set([`left`,`top`]);async function fl(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=oc(n),s=sc(n),c=uc(n)===`y`,l=dl.has(o)?-1:1,u=a&&c?-1:1,d=ac(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}var pl=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await fl(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},ml=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=ac(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=uc(oc(i)),p=cc(f),m=u[p],h=u[f];if(o){let e=p===`y`?`top`:`left`,t=p===`y`?`bottom`:`right`,n=m+d[e],r=m-d[t];m=ic(n,m,r)}if(s){let e=f===`y`?`top`:`left`,t=f===`y`?`bottom`:`right`,n=h+d[e],r=h-d[t];h=ic(n,h,r)}let g=c.fn({...t,[p]:m,[f]:h});return{...g,data:{x:g.x-n,y:g.y-r,enabled:{[p]:o,[f]:s}}}}}},hl=function(e){return e===void 0&&(e={}),{name:`size`,options:e,async fn(t){var n,r;let{placement:i,rects:a,platform:o,elements:s}=t,{apply:c=()=>{},...l}=ac(e,t),u=await o.detectOverflow(t,l),d=oc(i),f=sc(i),p=uc(i)===`y`,{width:m,height:h}=a.floating,g,_;d===`top`||d===`bottom`?(g=d,_=f===(await(o.isRTL==null?void 0:o.isRTL(s.floating))?`start`:`end`)?`left`:`right`):(_=d,g=f===`end`?`top`:`bottom`);let v=h-u.top-u.bottom,y=m-u.left-u.right,b=gs(h-u[g],v),x=gs(m-u[_],y),S=!t.middlewareData.shift,C=b,w=x;if((n=t.middlewareData.shift)!=null&&n.enabled.x&&(w=y),(r=t.middlewareData.shift)!=null&&r.enabled.y&&(C=v),S&&!f){let e=_s(u.left,0),t=_s(u.right,0),n=_s(u.top,0),r=_s(u.bottom,0);p?w=m-2*(e!==0||t!==0?e+t:_s(u.left,u.right)):C=h-2*(n!==0||r!==0?n+r:_s(u.top,u.bottom))}await c({...t,availableWidth:w,availableHeight:C});let T=await o.getDimensions(s.floating);return m!==T.width||h!==T.height?{reset:{rects:!0}}:{}}}};function gl(){return typeof window<`u`}function _l(e){return nu(e)?(e.nodeName||``).toLowerCase():`#document`}function eu(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function tu(e){return((nu(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function nu(e){return gl()?e instanceof Node||e instanceof eu(e).Node:!1}function ru(e){return gl()?e instanceof Element||e instanceof eu(e).Element:!1}function iu(e){return gl()?e instanceof HTMLElement||e instanceof eu(e).HTMLElement:!1}function au(e){return!gl()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof eu(e).ShadowRoot}function ou(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=gu(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function su(e){return/^(table|td|th)$/.test(_l(e))}function cu(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var lu=/transform|translate|scale|rotate|perspective|filter/,uu=/paint|layout|strict|content/,du=e=>!!e&&e!==`none`,fu;function pu(e){let t=ru(e)?gu(e):e;return du(t.transform)||du(t.translate)||du(t.scale)||du(t.rotate)||du(t.perspective)||!mu()&&(du(t.backdropFilter)||du(t.filter))||lu.test(t.willChange||``)||uu.test(t.contain||``)}function mu(){return fu??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`)}function hu(e){return/^(html|body|#document)$/.test(_l(e))}function gu(e){return eu(e).getComputedStyle(e)}function _u(e){return ru(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function ed(e){if(_l(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||au(e)&&e.host||tu(e);return au(t)?t.host:t}function td(e){let t=ed(e);return hu(t)?e.ownerDocument?e.ownerDocument.body:e.body:iu(t)&&ou(t)?t:td(t)}function nd(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=td(e),i=r===e.ownerDocument?.body,a=eu(r);if(i){let e=rd(a);return t.concat(a,a.visualViewport||[],ou(r)?r:[],e&&n?nd(e):[])}return t.concat(r,nd(r,[],n))}function rd(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function id(e){let t=gu(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=iu(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=ec(n)!==a||ec(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function ad(e){return ru(e)?e:e.contextElement}function od(e){let t=ad(e);if(!iu(t))return nc(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=id(t),o=(a?ec(n.width):n.width)/r,s=(a?ec(n.height):n.height)/i;return o&&Number.isFinite(o)||(o=1),s&&Number.isFinite(s)||(s=1),{x:o,y:s}}var sd=nc(0);function cd(e){let t=eu(e);return!mu()||!t.visualViewport?sd:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function ld(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=ad(e),o=nc(1);t&&(r?ru(r)&&(o=od(r)):o=od(e));let s=function(e,t,n){return t===void 0&&(t=!1),!n||t&&n!==eu(e)?!1:t}(a,n,r)?cd(a):nc(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a){let e=eu(a),t=r&&ru(r)?eu(r):r,n=e,i=rd(n);for(;i&&r&&t!==n;){let e=od(i),t=i.getBoundingClientRect(),r=gu(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=eu(i),i=rd(n)}}return tl({width:u,height:d,x:c,y:l})}function ud(e,t){let n=_u(e).scrollLeft;return t?t.left+n:ld(tu(e)).left+n}function dd(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-ud(e,n),y:n.top+t.scrollTop}}function fd(e,t,n){let r;if(t===`viewport`)r=function(e,t){let n=eu(e),r=tu(e),i=n.visualViewport,a=r.clientWidth,o=r.clientHeight,s=0,c=0;if(i){a=i.width,o=i.height;let e=mu();(!e||e&&t===`fixed`)&&(s=i.offsetLeft,c=i.offsetTop)}let l=ud(r);if(l<=0){let e=r.ownerDocument,t=e.body,n=getComputedStyle(t),i=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,o=Math.abs(r.clientWidth-t.clientWidth-i);o<=25&&(a-=o)}else l<=25&&(a+=l);return{width:a,height:o,x:s,y:c}}(e,n);else if(t===`document`)r=function(e){let t=tu(e),n=_u(e),r=e.ownerDocument.body,i=_s(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),a=_s(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight),o=-n.scrollLeft+ud(e),s=-n.scrollTop;return gu(r).direction===`rtl`&&(o+=_s(t.clientWidth,r.clientWidth)-i),{width:i,height:a,x:o,y:s}}(tu(e));else if(ru(t))r=function(e,t){let n=ld(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=iu(e)?od(e):nc(1);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}(t,n);else{let n=cd(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return tl(r)}function pd(e,t){let n=ed(e);return n===t||!ru(n)||hu(n)?!1:gu(n).position===`fixed`||pd(n,t)}function md(e){return gu(e).position===`static`}function hd(e,t){if(!iu(e)||gu(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return tu(e)===n&&(n=n.ownerDocument.body),n}function gd(e,t){let n=eu(e);if(cu(e))return n;if(!iu(e)){let t=ed(e);for(;t&&!hu(t);){if(ru(t)&&!md(t))return t;t=ed(t)}return n}let r=hd(e,t);for(;r&&su(r)&&md(r);)r=hd(r,t);return r&&hu(r)&&md(r)&&!pu(r)?n:r||function(e){let t=ed(e);for(;iu(t)&&!hu(t);){if(pu(t))return t;if(cu(t))return null;t=ed(t)}return null}(e)||n}var _d={convertOffsetParentRelativeRectToViewportRelativeRect:function(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=tu(r),s=t?cu(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=nc(1),u=nc(0),d=iu(r);if((d||!d&&!a)&&((_l(r)!==`body`||ou(o))&&(c=_u(r)),d)){let e=ld(r);l=od(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?dd(o,c):nc(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}},getDocumentElement:tu,getClippingRect:function(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?cu(t)?[]:function(e,t){let n=t.get(e);if(n)return n;let r=nd(e,[],!1).filter(e=>ru(e)&&_l(e)!==`body`),i=null,a=gu(e).position===`fixed`,o=a?ed(e):e;for(;ru(o)&&!hu(o);){let t=gu(o),n=pu(o);!n&&t.position===`fixed`&&(i=null),(a?!n&&!i:!n&&t.position===`static`&&i&&(i.position===`absolute`||i.position===`fixed`)||ou(o)&&!n&&pd(e,o))?r=r.filter(e=>e!==o):i=t,o=ed(o)}return t.set(e,r),r}(t,this._c):[].concat(n),r],o=fd(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=fd(t,a[e],i);s=_s(n.top,s),c=gs(n.right,c),l=gs(n.bottom,l),u=_s(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}},getOffsetParent:gd,getElementRects:async function(e){let t=this.getOffsetParent||gd,n=await(0,this.getDimensions)(e.floating);return{reference:function(e,t,n){let r=iu(t),i=tu(t),a=n===`fixed`,o=ld(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=nc(0);function l(){c.x=ud(i)}if(r||!r&&!a){if((_l(t)!==`body`||ou(i))&&(s=_u(t)),r){let e=ld(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}else i&&l()}a&&!r&&i&&l();let u=i&&!r&&!a?dd(i,s):nc(0);return{x:o.left+s.scrollLeft-c.x-u.x,y:o.top+s.scrollTop-c.y-u.y,width:o.width,height:o.height}}(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}},getClientRects:function(e){return Array.from(e.getClientRects())},getDimensions:function(e){let{width:t,height:n}=id(e);return{width:t,height:n}},getScale:od,isElement:ru,isRTL:function(e){return gu(e).direction===`rtl`}};function ef(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}var tf=pl,nf=ml,rf=sl,af=hl,of=ul,sf=ol,cf=(e,t,n)=>{let r=new Map,i={platform:_d,...n},a={...i.platform,_c:r};return al(e,t,{...i,platform:a})},lf=t();function uf(){let e=l(lf);if(e===void 0)throw Error("[kobalte]: `usePopperContext` must be used within a `Popper` component");return e}var df=e(`<svg display="block" viewBox="0 0 30 30" style="transform:scale(1.02)"><g><path fill="none" d="M23,27.8c1.1,1.2,3.4,2.2,5,2.2h2H0h2c1.7,0,3.9-1,5-2.2l6.6-7.2c0.7-0.8,2-0.8,2.7,0L23,27.8L23,27.8z"></path><path stroke="none" d="M23,27.8c1.1,1.2,3.4,2.2,5,2.2h2H0h2c1.7,0,3.9-1,5-2.2l6.6-7.2c0.7-0.8,2-0.8,2.7,0L23,27.8L23,27.8z">`),ff=30,pf=ff/2,mf={top:180,right:-90,bottom:0,left:90};function hf(e){let t=uf(),n=J({size:ff},e),[r,i]=R(n,[`ref`,`style`,`size`]),a=()=>t.currentPlacement().split(`-`)[0],o=function(e){let[t,n]=A();return k(()=>{let t=e();t&&n(function(e){return ui(e).defaultView||window}(t).getComputedStyle(t))}),t}(t.contentRef);return N(Y,D({as:`div`,ref(e){let n=ar(t.setArrowRef,r.ref);typeof n==`function`&&n(e)},"aria-hidden":`true`,get style(){return ni({position:`absolute`,"font-size":`${r.size}px`,width:`1em`,height:`1em`,"pointer-events":`none`,fill:o()?.getPropertyValue(`background-color`)||`none`,stroke:o()?.getPropertyValue(`border-${a()}-color`)||`none`,"stroke-width":Number.parseInt(o()?.getPropertyValue(`border-${a()}-width`)||`0px`)*2*(ff/r.size)},r.style)}},i,{get children(){let e=df(),t=e.firstChild;return P(()=>c(t,`transform`,`rotate(${mf[a()]} ${pf} ${pf}) translate(0 2)`)),e}}))}function gf(e){let{x:t=0,y:n=0,width:r=0,height:i=0}=e??{};if(typeof DOMRect==`function`)return new DOMRect(t,n,r,i);let a={x:t,y:n,width:r,height:i,top:n,right:t+r,bottom:n+i,left:t};return{...a,toJSON:()=>a}}function _f(e){return/^(?:top|bottom|left|right)(?:-(?:start|end))?$/.test(e)}var ep={top:`bottom`,right:`left`,bottom:`top`,left:`right`},tp=Object.assign(function(e){let t=J({getAnchorRect:e=>e?.getBoundingClientRect(),placement:`bottom`,gutter:0,shift:0,flip:!0,slide:!0,overlap:!1,sameWidth:!1,fitViewport:!1,hideWhenDetached:!1,detachedPadding:0,arrowPadding:4,overflowPadding:8},e),[n,r]=A(),[i,a]=A(),[o,s]=A(t.placement),c=()=>function(e,t){return{contextElement:e,getBoundingClientRect:()=>{let n=t(e);return n?gf(n):e?e.getBoundingClientRect():gf()}}}(t.anchorRef?.(),t.getAnchorRect),{direction:l}=ts();async function u(){let e=c(),r=n(),a=i();if(!e||!r)return;let o=(a?.clientHeight||0)/2,u=typeof t.gutter==`number`?t.gutter+o:t.gutter??o;r.style.setProperty(`--kb-popper-content-overflow-padding`,`${t.overflowPadding}px`),e.getBoundingClientRect();let d=[tf(({placement:e})=>{let n=!!e.split(`-`)[1];return{mainAxis:u,crossAxis:n?void 0:t.shift,alignmentAxis:t.shift}})];if(t.flip!==!1){let e=typeof t.flip==`string`?t.flip.split(` `):void 0;if(e!==void 0&&!e.every(_f))throw Error("`flip` expects a spaced-delimited list of placements");d.push(rf({padding:t.overflowPadding,fallbackPlacements:e}))}(t.slide||t.overlap)&&d.push(nf({mainAxis:t.slide,crossAxis:t.overlap,padding:t.overflowPadding})),d.push(af({padding:t.overflowPadding,apply({availableWidth:e,availableHeight:n,rects:i}){let a=Math.round(i.reference.width);e=Math.floor(e),n=Math.floor(n),r.style.setProperty(`--kb-popper-anchor-width`,`${a}px`),r.style.setProperty(`--kb-popper-content-available-width`,`${e}px`),r.style.setProperty(`--kb-popper-content-available-height`,`${n}px`),t.sameWidth&&(r.style.width=`${a}px`),t.fitViewport&&(r.style.maxWidth=`${e}px`,r.style.maxHeight=`${n}px`)}})),t.hideWhenDetached&&d.push(of({padding:t.detachedPadding})),a&&d.push(sf({element:a,padding:t.arrowPadding}));let f=await cf(e,r,{placement:t.placement,strategy:`absolute`,middleware:d,platform:{..._d,isRTL:()=>l()===`rtl`}});if(s(f.placement),t.onCurrentPlacementChange?.(f.placement),!r)return;r.style.setProperty(`--kb-popper-content-transform-origin`,function(e,t){let[n,r]=e.split(`-`),i=ep[n];return r?n===`left`||n===`right`?`${i} ${r===`start`?`top`:`bottom`}`:r===`start`?`${i} ${t===`rtl`?`right`:`left`}`:`${i} ${t===`rtl`?`left`:`right`}`:`${i} center`}(f.placement,l()));let p=Math.round(f.x),m=Math.round(f.y),h;if(t.hideWhenDetached&&(h=f.middlewareData.hide?.referenceHidden?`hidden`:`visible`),Object.assign(r.style,{top:`0`,left:`0`,transform:`translate3d(${p}px, ${m}px, 0)`,visibility:h}),a&&f.middlewareData.arrow){let{x:e,y:t}=f.middlewareData.arrow,n=f.placement.split(`-`)[0];Object.assign(a.style,{left:e==null?``:`${e}px`,top:t==null?``:`${t}px`,[n]:`100%`})}}k(()=>{let e=c(),t=n();if(!e||!t)return;let r=function(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=ad(e),u=i||a?[...l?nd(l):[],...t?nd(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n,{passive:!0}),a&&e.addEventListener(`resize`,n)});let d=l&&s?function(e,t){let n=null,r,i=tu(e);function a(){var e;clearTimeout(r),(e=n)==null||e.disconnect(),n=null}function o(s,c){s===void 0&&(s=!1),c===void 0&&(c=1),a();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(s||t(),!f||!p)return;let m=tc(d),h=tc(i.clientWidth-(u+f)),g=tc(i.clientHeight-(d+p)),_=tc(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:_s(0,gs(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(n!==c){if(!y)return o();n?o(!1,n):r=setTimeout(()=>{o(!1,1e-7)},1e3)}n===1&&!ef(l,e.getBoundingClientRect())&&o(),y=!1}try{n=new IntersectionObserver(b,{...v,root:i.ownerDocument})}catch{n=new IntersectionObserver(b,v)}n.observe(e)}return o(!0),a}(l,n):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?ld(e):null;function g(){let t=ld(e);h&&!ef(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return c&&g(),n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}(e,t,u,{elementResize:typeof ResizeObserver==`function`});f(r)}),k(()=>{let e=n(),r=t.contentRef?.();e&&r&&queueMicrotask(()=>{e.style.zIndex=getComputedStyle(r).zIndex})});let d={currentPlacement:o,contentRef:()=>t.contentRef?.(),setPositionerRef:r,setArrowRef:a};return N(lf.Provider,{value:d,get children(){return t.children}})},{Arrow:hf,Context:lf,usePopperContext:uf,Positioner:function(e){let t=uf(),[n,r]=R(e,[`ref`,`style`]);return N(Y,D({as:`div`,ref(e){let r=ar(t.setPositionerRef,n.ref);typeof r==`function`&&r(e)},"data-popper-positioner":``,get style(){return ni({position:`absolute`,top:0,left:0,"min-width":`max-content`},n.style)}},r))}}),np=`data-kb-top-layer`,rp,ip=!1,ap=[];function op(e){return ap.findIndex(t=>t.node===e)}function sp(){return ap.filter(e=>e.isPointerBlocking)}function cp(){return sp().length>0}function lp(e){let t=op([...sp()].slice(-1)[0]?.node);return op(e)<t}var up={layers:ap,isTopMostLayer:function(e){return ap[ap.length-1].node===e},hasPointerBlockingLayer:cp,isBelowPointerBlockingLayer:lp,addLayer:function(e){ap.push(e)},removeLayer:function(e){let t=op(e);t<0||ap.splice(t,1)},indexOf:op,find:function(e){return ap[op(e)]},assignPointerEventToLayers:function(){for(let{node:e}of ap)e.style.pointerEvents=lp(e)?`none`:`auto`},disableBodyPointerEvents:function(e){if(cp()&&!ip){let t=ui(e);rp=document.body.style.pointerEvents,t.body.style.pointerEvents=`none`,ip=!0}},restoreBodyPointerEvents:function(e){if(cp())return;let t=ui(e);t.body.style.pointerEvents=rp,t.body.style.length===0&&t.body.removeAttribute(`style`),ip=!1}},dp=`interactOutside.pointerDownOutside`,fp=`interactOutside.focusOutside`,pp=t();function mp(e){let t,n=l(pp),[r,i]=R(e,[`ref`,`disableOutsidePointerEvents`,`excludedElements`,`onEscapeKeyDown`,`onPointerDownOutside`,`onFocusOutside`,`onInteractOutside`,`onDismiss`,`bypassTopMostLayerCheck`]),a=new Set([]),o=e=>{a.add(e);let t=n?.registerNestedLayer(e);return()=>{a.delete(e),t?.()}};(function(e,t){let n,r=la,i=()=>ui(t()),a=t=>e.onPointerDownOutside?.(t),o=t=>e.onFocusOutside?.(t),s=t=>e.onInteractOutside?.(t),c=n=>{let r=n.target;return!(r instanceof Element)||r.closest(`[${np}]`)||!ci(i(),r)||ci(t(),r)?!1:!e.shouldExcludeElement?.(r)},l=e=>{function n(){var n;let r=t(),i=e.target;if(!r||!i||!c(e))return;let o=K([a,s]);i.addEventListener(dp,o,{once:!0});let l=new CustomEvent(dp,{bubbles:!1,cancelable:!0,detail:{originalEvent:e,isContextMenu:e.button===2||(n=e,(mi()?n.metaKey&&!n.ctrlKey:n.ctrlKey&&!n.metaKey)&&e.button===0)}});i.dispatchEvent(l)}e.pointerType===`touch`?(i().removeEventListener(`click`,n),r=n,i().addEventListener(`click`,n,{once:!0})):n()},u=e=>{let n=t(),r=e.target;if(!n||!r||!c(e))return;let i=K([o,s]);r.addEventListener(fp,i,{once:!0});let a=new CustomEvent(fp,{bubbles:!1,cancelable:!0,detail:{originalEvent:e,isContextMenu:!1}});r.dispatchEvent(a)};k(()=>{z(e.isDisabled)||(n=window.setTimeout(()=>{i().addEventListener(`pointerdown`,l,!0)},0),i().addEventListener(`focusin`,u,!0),f(()=>{window.clearTimeout(n),i().removeEventListener(`click`,r),i().removeEventListener(`pointerdown`,l,!0),i().removeEventListener(`focusin`,u,!0)}))})})({shouldExcludeElement:e=>t?r.excludedElements?.some(t=>ci(t(),e))||[...a].some(t=>ci(t,e)):!1,onPointerDownOutside:e=>{t&&!up.isBelowPointerBlockingLayer(t)&&(r.bypassTopMostLayerCheck||up.isTopMostLayer(t))&&(r.onPointerDownOutside?.(e),r.onInteractOutside?.(e),e.defaultPrevented||r.onDismiss?.())},onFocusOutside:e=>{r.onFocusOutside?.(e),r.onInteractOutside?.(e),e.defaultPrevented||r.onDismiss?.()}},()=>t),function(e){let t=t=>{t.key===fi.Escape&&e.onEscapeKeyDown?.(t)};k(()=>{if(z(e.isDisabled))return;let n=e.ownerDocument?.()??ui();n.addEventListener(`keydown`,t),f(()=>{n.removeEventListener(`keydown`,t)})})}({ownerDocument:()=>ui(t),onEscapeKeyDown:e=>{t&&up.isTopMostLayer(t)&&(r.onEscapeKeyDown?.(e),!e.defaultPrevented&&r.onDismiss&&(e.preventDefault(),r.onDismiss()))}}),m(()=>{if(!t)return;up.addLayer({node:t,isPointerBlocking:r.disableOutsidePointerEvents,dismiss:r.onDismiss});let e=n?.registerNestedLayer(t);up.assignPointerEventToLayers(),up.disableBodyPointerEvents(t),f(()=>{t&&(up.removeLayer(t),e?.(),up.assignPointerEventToLayers(),up.restoreBodyPointerEvents(t))})}),k(d([()=>t,()=>r.disableOutsidePointerEvents],([e,t])=>{if(!e)return;let n=up.find(e);n&&n.isPointerBlocking!==t&&(n.isPointerBlocking=t,up.assignPointerEventToLayers()),t&&up.disableBodyPointerEvents(e),f(()=>{up.restoreBodyPointerEvents(e)})},{defer:!0}));let s={registerNestedLayer:o};return N(pp.Provider,{value:s,get children(){return N(Y,D({as:`div`,ref(e){let n=ar(e=>t=e,r.ref);typeof n==`function`&&n(e)}},i))}})}function hp(e={}){let[t,n]=so({value:()=>z(e.open),defaultValue:()=>!!z(e.defaultOpen),onChange:t=>e.onOpenChange?.(t)}),r=()=>{n(!0)},i=()=>{n(!1)};return{isOpen:t,setIsOpen:n,open:r,close:i,toggle:()=>{t()?i():r()}}}function gp(e){return t=>(e(t),()=>e(void 0))}var X=e=>typeof e==`function`?e():e,_p=e=>{let t=L(()=>{let t=X(e.element);if(t)return getComputedStyle(t)}),n=()=>t()?.animationName??`none`,[r,i]=A(X(e.show)?`present`:`hidden`),a=`none`;return k(r=>{let o=X(e.show);return v(()=>{if(r===o)return o;let e=a,s=n();o?i(`present`):s===`none`||t()?.display===`none`?i(`hidden`):i(r===!0&&e!==s?`hiding`:`hidden`)}),o}),k(()=>{let t=X(e.element);if(!t)return;let o=e=>{e.target===t&&(a=n())},s=e=>{let a=n().includes(e.animationName);e.target===t&&a&&r()===`hiding`&&i(`hidden`)};t.addEventListener(`animationstart`,o),t.addEventListener(`animationcancel`,s),t.addEventListener(`animationend`,s),f(()=>{t.removeEventListener(`animationstart`,o),t.removeEventListener(`animationcancel`,s),t.removeEventListener(`animationend`,s)})}),{present:()=>r()===`present`||r()===`hiding`,state:r,setState:i}},em=[`id`,`name`,`validationState`,`required`,`disabled`,`readOnly`],tm=t();function nm(){let e=l(tm);if(e===void 0)throw Error("[kobalte]: `useFormControlContext` must be used within a `FormControlContext.Provider` component");return e}function rm(e){let t=nm(),n=J({id:t.generateId(`description`)},e);return k(()=>f(t.registerDescription(n.id))),N(Y,D({as:`div`},()=>t.dataset(),n))}function im(e){let t,n=nm(),r=J({id:n.generateId(`label`)},e),[i,a]=R(r,[`ref`]),o=_a(()=>t,()=>`label`);return k(()=>f(n.registerLabel(a.id))),N(Y,D({as:`label`,ref(e){let n=ar(e=>t=e,i.ref);typeof n==`function`&&n(e)},get for(){return M(()=>o()===`label`)()?n.fieldId():void 0}},()=>n.dataset(),a))}function am(e){let t=nm(),n=J({id:t.generateId(`error-message`)},e),[r,i]=R(n,[`forceMount`]),a=()=>t.validationState()===`invalid`;return k(()=>{a()&&f(t.registerErrorMessage(i.id))}),N(F,{get when(){return r.forceMount||a()},get children(){return N(Y,D({as:`div`},()=>t.dataset(),i))}})}var om=`focusScope.autoFocusOnMount`,sm=`focusScope.autoFocusOnUnmount`,cm={bubbles:!1,cancelable:!0},lm={stack:[],active(){return this.stack[0]},add(e){e!==this.active()&&this.active()?.pause(),this.stack=ii(this.stack,e),this.stack.unshift(e)},remove(e){this.stack=ii(this.stack,e),this.active()?.resume()}},um=`data-live-announcer`,dm=new WeakMap,fm=[];function pm(e,t=document.body){let n=new Set(e),r=new Set,i=e=>{for(let t of e.querySelectorAll(`[${um}], [${np}]`))n.add(t);let t=e=>{if(n.has(e)||e.parentElement&&r.has(e.parentElement)&&e.parentElement.getAttribute(`role`)!==`row`)return NodeFilter.FILTER_REJECT;for(let t of n)if(e.contains(t))return NodeFilter.FILTER_SKIP;return NodeFilter.FILTER_ACCEPT},i=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:t}),o=t(e);if(o===NodeFilter.FILTER_ACCEPT&&a(e),o!==NodeFilter.FILTER_REJECT){let e=i.nextNode();for(;e!=null;)a(e),e=i.nextNode()}},a=e=>{let t=dm.get(e)??0;(e.getAttribute(`aria-hidden`)!==`true`||t!==0)&&(t===0&&e.setAttribute(`aria-hidden`,`true`),r.add(e),dm.set(e,t+1))};fm.length&&fm[fm.length-1].disconnect(),i(t);let o=new MutationObserver(e=>{for(let t of e)if(t.type===`childList`&&t.addedNodes.length!==0&&![...n,...r].some(e=>e.contains(t.target))){for(let e of t.removedNodes)e instanceof Element&&(n.delete(e),r.delete(e));for(let e of t.addedNodes)(e instanceof HTMLElement||e instanceof SVGElement)&&(e.dataset.liveAnnouncer===`true`||e.dataset.reactAriaTopLayer===`true`)?n.add(e):e instanceof Element&&i(e)}});o.observe(t,{childList:!0,subtree:!0});let s={observe(){o.observe(t,{childList:!0,subtree:!0})},disconnect(){o.disconnect()}};return fm.push(s),()=>{o.disconnect();for(let e of r){let t=dm.get(e);if(t==null)return;t===1?(e.removeAttribute(`aria-hidden`),dm.delete(e)):dm.set(e,t-1)}s===fm[fm.length-1]?(fm.pop(),fm.length&&fm[fm.length-1].observe()):fm.splice(fm.indexOf(s),1)}}var mm=(e,t)=>{if(e.contains(t))return!0;let n=t;for(;n;){if(n===e)return!0;n=n._$host??n.parentElement}return!1},hm=new Map,gm=e=>{k(()=>{let t=X(e.style)??{},n=X(e.properties)??[],r={};for(let n in t)r[n]=e.element.style[n];let i=hm.get(e.key);i?i.activeCount++:hm.set(e.key,{activeCount:1,originalStyles:r,properties:n.map(e=>e.key)}),Object.assign(e.element.style,e.style);for(let t of n)e.element.style.setProperty(t.key,t.value);f(()=>{let t=hm.get(e.key);if(t){if(t.activeCount!==1)t.activeCount--;else{hm.delete(e.key);for(let[n,r]of Object.entries(t.originalStyles))e.element.style[n]=r;for(let n of t.properties)e.element.style.removeProperty(n);e.element.style.length===0&&e.element.removeAttribute(`style`),e.cleanup?.()}}})})},_m=(e,t)=>{switch(t){case`x`:return[e.clientWidth,e.scrollLeft,e.scrollWidth];case`y`:return[e.clientHeight,e.scrollTop,e.scrollHeight]}},eh=(e,t)=>{let n=getComputedStyle(e),r=t===`x`?n.overflowX:n.overflowY;return r===`auto`||r===`scroll`||e.tagName===`HTML`&&r===`visible`},th=(e,t,n)=>{let r=t===`x`&&window.getComputedStyle(e).direction===`rtl`?-1:1,i=e,a=0,o=0,s=!1;do{let[e,c,l]=_m(i,t),u=l-e-r*c;(c!==0||u!==0)&&eh(i,t)&&(a+=u,o+=c),i===(n??document.documentElement)?s=!0:i=i._$host??i.parentElement}while(i&&!s);return[a,o]},[nh,rh]=A([]),ih=e=>{let t=D({element:null,enabled:!0,hideScrollbar:!0,preventScrollbarShift:!0,preventScrollbarShiftMode:`padding`,restoreScrollPosition:!0,allowPinchZoom:!1},e),n=C(),r=[0,0],i=null,a=null;k(()=>{X(t.enabled)&&(rh(e=>[...e,n]),f(()=>{rh(e=>e.filter(e=>e!==n))}))}),k(()=>{if(!X(t.enabled)||!X(t.hideScrollbar))return;let{body:e}=document,n=window.innerWidth-e.offsetWidth;if(X(t.preventScrollbarShift)){let r={overflow:`hidden`},i=[];n>0&&(X(t.preventScrollbarShiftMode)===`padding`?r.paddingRight=`calc(${window.getComputedStyle(e).paddingRight} + ${n}px)`:r.marginRight=`calc(${window.getComputedStyle(e).marginRight} + ${n}px)`,i.push({key:`--scrollbar-width`,value:`${n}px`}));let a=window.scrollY,o=window.scrollX;gm({key:`prevent-scroll`,element:e,style:r,properties:i,cleanup:()=>{X(t.restoreScrollPosition)&&n>0&&window.scrollTo(o,a)}})}else gm({key:`prevent-scroll`,element:e,style:{overflow:`hidden`}})}),k(()=>{(e=>nh().indexOf(e)===nh().length-1)(n)&&X(t.enabled)&&(document.addEventListener(`wheel`,s,{passive:!1}),document.addEventListener(`touchstart`,o,{passive:!1}),document.addEventListener(`touchmove`,c,{passive:!1}),f(()=>{document.removeEventListener(`wheel`,s),document.removeEventListener(`touchstart`,o),document.removeEventListener(`touchmove`,c)}))});let o=e=>{r=oh(e),i=null,a=null},s=e=>{let n=e.target,r=X(t.element),i=ah(e),a=Math.abs(i[0])>Math.abs(i[1])?`x`:`y`,o=sh(n,a,a===`x`?i[0]:i[1],r);r&&mm(r,n)&&o||!e.cancelable||e.preventDefault()},c=e=>{let n=X(t.element),o=e.target,s;if(e.touches.length===2)s=!X(t.allowPinchZoom);else{if(i==null||a===null){let t=oh(e).map((e,t)=>r[t]-e),n=Math.abs(t[0])>Math.abs(t[1])?`x`:`y`;i=n,a=n===`x`?t[0]:t[1]}if(o.type===`range`)s=!1;else{let e=sh(o,i,a,n);s=n&&mm(n,o)?!e:!0}}s&&e.cancelable&&e.preventDefault()}},ah=e=>[e.deltaX,e.deltaY],oh=e=>e.changedTouches[0]?[e.changedTouches[0].clientX,e.changedTouches[0].clientY]:[0,0],sh=(e,t,n,r)=>{let[i,a]=th(e,t,r!==null&&mm(r,e)?r:void 0);return!(n>0&&Math.abs(i)<=1||n<0&&Math.abs(a)<1)},ch=ih,lh={};no(lh,{Description:()=>rm,ErrorMessage:()=>am,Item:()=>mh,ItemControl:()=>hh,ItemDescription:()=>gh,ItemIndicator:()=>_h,ItemInput:()=>eg,ItemLabel:()=>tg,Label:()=>ng,RadioGroup:()=>ig,Root:()=>rg,useRadioGroupContext:()=>dh});var uh=t();function dh(){let e=l(uh);if(e===void 0)throw Error("[kobalte]: `useRadioGroupContext` must be used within a `RadioGroup` component");return e}var fh=t();function ph(){let e=l(fh);if(e===void 0)throw Error("[kobalte]: `useRadioGroupItemContext` must be used within a `RadioGroup.Item` component");return e}function mh(e){let t=nm(),n=dh(),r=J({id:`${t.generateId(`item`)}-${C()}`},e),[i,a]=R(r,[`value`,`disabled`,`onPointerDown`]),[o,s]=A(),[c,l]=A(),[u,d]=A(),[f,p]=A(),[m,h]=A(!1),g=L(()=>n.isDefaultValue(i.value)),_=L(()=>n.isSelectedValue(i.value)),v=L(()=>i.disabled||t.isDisabled()||!1),y=e=>{G(e,i.onPointerDown),m()&&e.preventDefault()},b=L(()=>({...t.dataset(),"data-disabled":v()?``:void 0,"data-checked":_()?``:void 0})),x={value:()=>i.value,dataset:b,isDefault:g,isSelected:_,isDisabled:v,inputId:o,labelId:c,descriptionId:u,inputRef:f,select:()=>n.setSelectedValue(i.value),generateId:si(()=>a.id),registerInput:gp(s),registerLabel:gp(l),registerDescription:gp(d),setIsFocused:h,setInputRef:p};return N(fh.Provider,{value:x,get children(){return N(Y,D({as:`div`,role:`group`,onPointerDown:y},b,a))}})}function hh(e){let t=ph(),n=J({id:t.generateId(`control`)},e),[r,i]=R(n,[`onClick`,`onKeyDown`]);return N(Y,D({as:`div`,onClick:e=>{G(e,r.onClick),t.select(),t.inputRef()?.focus()},onKeyDown:e=>{G(e,r.onKeyDown),e.key===fi.Space&&(t.select(),t.inputRef()?.focus())}},()=>t.dataset(),i))}function gh(e){let t=ph(),n=J({id:t.generateId(`description`)},e);return k(()=>f(t.registerDescription(n.id))),N(Y,D({as:`div`},()=>t.dataset(),n))}function _h(e){let t=ph(),n=J({id:t.generateId(`indicator`)},e),[r,i]=R(n,[`ref`,`forceMount`]),[a,o]=A(),{present:s}=_p({show:()=>r.forceMount||t.isSelected(),element:()=>a()??null});return N(F,{get when(){return s()},get children(){return N(Y,D({as:`div`,ref(e){let t=ar(o,r.ref);typeof t==`function`&&t(e)}},()=>t.dataset(),i))}})}function eg(e){let t=nm(),n=dh(),r=ph(),i=J({id:r.generateId(`input`)},e),[a,o]=R(i,[`ref`,`style`,`aria-labelledby`,`aria-describedby`,`onChange`,`onFocus`,`onBlur`]),[s,c]=A(!1);return k(d([()=>r.isSelected(),()=>r.value()],e=>{if(!e[0]&&e[1]===r.value())return;c(!0);let t=r.inputRef();t?.dispatchEvent(new Event(`input`,{bubbles:!0,cancelable:!0})),t?.dispatchEvent(new Event(`change`,{bubbles:!0,cancelable:!0}))},{defer:!0})),k(()=>f(r.registerInput(o.id))),N(Y,D({as:`input`,ref(e){let t=ar(r.setInputRef,a.ref);typeof t==`function`&&t(e)},type:`radio`,get name(){return t.name()},get value(){return r.value()},get checked(){return r.isSelected()},get required(){return t.isRequired()},get disabled(){return r.isDisabled()},get readonly(){return t.isReadOnly()},get style(){return ni({...ga},a.style)},get"aria-labelledby"(){return[a[`aria-labelledby`],r.labelId(),a[`aria-labelledby`]!=null&&o[`aria-label`]!=null?o.id:void 0].filter(Boolean).join(` `)||void 0},get"aria-describedby"(){return[a[`aria-describedby`],r.descriptionId(),n.ariaDescribedBy()].filter(Boolean).join(` `)||void 0},onChange:e=>{if(G(e,a.onChange),e.stopPropagation(),!s()){n.setSelectedValue(r.value());let t=e.target;t.checked=r.isSelected()}c(!1)},onFocus:e=>{G(e,a.onFocus),r.setIsFocused(!0)},onBlur:e=>{G(e,a.onBlur),r.setIsFocused(!1)}},()=>r.dataset(),o))}function tg(e){let t=ph(),n=J({id:t.generateId(`label`)},e);return k(()=>f(t.registerLabel(n.id))),N(Y,D({as:`label`,get for(){return t.inputId()}},()=>t.dataset(),n))}function ng(e){return N(im,D({as:`span`},e))}function rg(e){let t,n=J({id:`radiogroup-${C()}`,orientation:`vertical`},e),[r,i,a]=R(n,[`ref`,`value`,`defaultValue`,`onChange`,`orientation`,`aria-labelledby`,`aria-describedby`],em),[o,s]=oo({value:()=>r.value,defaultValue:()=>r.defaultValue,onChange:e=>r.onChange?.(e)}),{formControlContext:c}=function(e){let t=J({id:`form-control-${C()}`},e),[n,r]=A(),[i,a]=A(),[o,s]=A(),[c,l]=A();return{formControlContext:{name:()=>z(t.name)??z(t.id),dataset:L(()=>({"data-valid":z(t.validationState)===`valid`?``:void 0,"data-invalid":z(t.validationState)===`invalid`?``:void 0,"data-required":z(t.required)?``:void 0,"data-disabled":z(t.disabled)?``:void 0,"data-readonly":z(t.readOnly)?``:void 0})),validationState:()=>z(t.validationState),isRequired:()=>z(t.required),isDisabled:()=>z(t.disabled),isReadOnly:()=>z(t.readOnly),labelId:n,fieldId:i,descriptionId:o,errorMessageId:c,getAriaLabelledBy:(e,t,r)=>{let i=r!=null||n()!=null;return[r,n(),i&&t!=null?e:void 0].filter(Boolean).join(` `)||void 0},getAriaDescribedBy:e=>[o(),c(),e].filter(Boolean).join(` `)||void 0,generateId:si(()=>z(t.id)),registerLabel:gp(r),registerField:gp(a),registerDescription:gp(s),registerErrorMessage:gp(l)}}}(i);(function(e,t){k(d(e,e=>{if(e==null)return;let n=e.matches(`textarea, input, select, button`)?e.form:e.closest(`form`);n!=null&&(n.addEventListener(`reset`,t,{passive:!0}),f(()=>{n.removeEventListener(`reset`,t)}))}))})(()=>t,()=>s(r.defaultValue??``));let l=()=>c.getAriaDescribedBy(r[`aria-describedby`]),u=t=>t===e.defaultValue,p=e=>e===o(),m={ariaDescribedBy:l,isDefaultValue:u,isSelectedValue:p,setSelectedValue:e=>{if(!(c.isReadOnly()||c.isDisabled())&&(s(e),t))for(let e of t.querySelectorAll(`[type='radio']`)){let t=e;t.checked=p(t.value)}}};return N(tm.Provider,{value:c,get children(){return N(uh.Provider,{value:m,get children(){return N(Y,D({as:`div`,ref(e){let n=ar(e=>t=e,r.ref);typeof n==`function`&&n(e)},role:`radiogroup`,get id(){return z(i.id)},get"aria-invalid"(){return c.validationState()===`invalid`||void 0},get"aria-required"(){return c.isRequired()||void 0},get"aria-disabled"(){return c.isDisabled()||void 0},get"aria-readonly"(){return c.isReadOnly()||void 0},get"aria-orientation"(){return r.orientation},get"aria-labelledby"(){return c.getAriaLabelledBy(z(i.id),a[`aria-label`],r[`aria-labelledby`])},get"aria-describedby"(){return l()}},()=>c.dataset(),a))}})}})}var ig=Object.assign(rg,{Description:rm,ErrorMessage:am,Item:mh,ItemControl:hh,ItemDescription:gh,ItemIndicator:_h,ItemInput:eg,ItemLabel:tg,Label:ng}),ag=class{collection;ref;collator;constructor(e,t,n){this.collection=e,this.ref=t,this.collator=n}getKeyBelow(e){let t=this.collection().getKeyAfter(e);for(;t!=null;){let e=this.collection().getItem(t);if(e&&e.type===`item`&&!e.disabled)return t;t=this.collection().getKeyAfter(t)}}getKeyAbove(e){let t=this.collection().getKeyBefore(e);for(;t!=null;){let e=this.collection().getItem(t);if(e&&e.type===`item`&&!e.disabled)return t;t=this.collection().getKeyBefore(t)}}getFirstKey(){let e=this.collection().getFirstKey();for(;e!=null;){let t=this.collection().getItem(e);if(t&&t.type===`item`&&!t.disabled)return e;e=this.collection().getKeyAfter(e)}}getLastKey(){let e=this.collection().getLastKey();for(;e!=null;){let t=this.collection().getItem(e);if(t&&t.type===`item`&&!t.disabled)return e;e=this.collection().getKeyBefore(e)}}getItem(e){return this.ref?.()?.querySelector(`[data-key="${e}"]`)??null}getKeyPageAbove(e){let t=this.ref?.(),n=this.getItem(e);if(!t||!n)return;let r=Math.max(0,n.offsetTop+n.offsetHeight-t.offsetHeight),i=e;for(;i&&n&&n.offsetTop>r;)i=this.getKeyAbove(i),n=i==null?null:this.getItem(i);return i}getKeyPageBelow(e){let t=this.ref?.(),n=this.getItem(e);if(!t||!n)return;let r=Math.min(t.scrollHeight,n.offsetTop-n.offsetHeight+t.offsetHeight),i=e;for(;i&&n&&n.offsetTop<r;)i=this.getKeyBelow(i),n=i==null?null:this.getItem(i);return i}getKeyForSearch(e,t){let n=this.collator?.();if(!n)return;let r=t==null?this.getFirstKey():this.getKeyBelow(t);for(;r!=null;){let t=this.collection().getItem(r);if(t){let i=t.textValue.slice(0,e.length);if(t.textValue&&n.compare(i,e)===0)return r}r=this.getKeyBelow(r)}}},og=t();function sg(){return l(og)}var cg=t();function lg(){return l(cg)}var ug=t();function dg(){return l(ug)}function fg(){let e=dg();if(e===void 0)throw Error("[kobalte]: `useMenuContext` must be used within a `Menu` component");return e}var pg=t();function mg(){let e=l(pg);if(e===void 0)throw Error("[kobalte]: `useMenuItemContext` must be used within a `Menu.Item` component");return e}var hg=t();function gg(){let e=l(hg);if(e===void 0)throw Error("[kobalte]: `useMenuRootContext` must be used within a `MenuRoot` component");return e}function _g(e){let t,n=gg(),r=fg(),i=J({id:n.generateId(`item-${C()}`)},e),[a,o]=R(i,[`ref`,`textValue`,`disabled`,`closeOnSelect`,`checked`,`indeterminate`,`onSelect`,`onPointerMove`,`onPointerLeave`,`onPointerDown`,`onPointerUp`,`onClick`,`onKeyDown`,`onMouseDown`,`onFocus`]),[s,c]=A(),[l,u]=A(),[d,p]=A(),m=()=>r.listState().selectionManager(),h=()=>o.id,g=()=>{a.onSelect?.(),a.closeOnSelect&&setTimeout(()=>{r.close(!0)})};{let e={getItem:()=>({ref:()=>t,type:`item`,key:h(),textValue:a.textValue??d()?.textContent??t?.textContent??``,disabled:a.disabled??!1})},n=function(){let e=ds();if(e===void 0)throw Error("[kobalte]: `useDomCollectionContext` must be used within a `DomCollectionProvider` component");return e}(),r=J({shouldRegisterItem:!0},e);k(()=>{if(!r.shouldRegisterItem)return;let e=n.registerItem(r.getItem());f(e)})}let _=ss({key:h,selectionManager:m,shouldSelectOnPressUp:!0,allowsDifferentPressOrigin:!0,disabled:()=>a.disabled},()=>t),v=e=>{G(e,a.onPointerMove),e.pointerType===`mouse`&&(a.disabled?r.onItemLeave(e):(r.onItemEnter(e),e.defaultPrevented||(q(e.currentTarget),r.listState().selectionManager().setFocused(!0),r.listState().selectionManager().setFocusedKey(h()))))},y=e=>{G(e,a.onPointerLeave),e.pointerType===`mouse`&&r.onItemLeave(e)},b=e=>{G(e,a.onPointerUp),!a.disabled&&e.button===0&&g()},x=e=>{if(G(e,a.onKeyDown),!e.repeat&&!a.disabled)switch(e.key){case`Enter`:case` `:g()}},S=L(()=>{if(a.indeterminate)return`mixed`;if(a.checked!=null)return a.checked}),w=L(()=>({"data-indeterminate":a.indeterminate?``:void 0,"data-checked":a.checked&&!a.indeterminate?``:void 0,"data-disabled":a.disabled?``:void 0,"data-highlighted":m().focusedKey()===h()?``:void 0})),T={isChecked:()=>a.checked,dataset:w,setLabelRef:p,generateId:si(()=>o.id),registerLabel:gp(c),registerDescription:gp(u)};return N(pg.Provider,{value:T,get children(){return N(Y,D({as:`div`,ref(e){let n=ar(e=>t=e,a.ref);typeof n==`function`&&n(e)},get tabIndex(){return _.tabIndex()},get"aria-checked"(){return S()},get"aria-disabled"(){return a.disabled},get"aria-labelledby"(){return s()},get"aria-describedby"(){return l()},get"data-key"(){return _.dataKey()},get onPointerDown(){return K([a.onPointerDown,_.onPointerDown])},get onPointerUp(){return K([b,_.onPointerUp])},get onClick(){return K([a.onClick,_.onClick])},get onKeyDown(){return K([x,_.onKeyDown])},get onMouseDown(){return K([a.onMouseDown,_.onMouseDown])},get onFocus(){return K([a.onFocus,_.onFocus])},onPointerMove:v,onPointerLeave:y},w,o))}})}function e_(e){let t=J({closeOnSelect:!1},e),[n,r]=R(t,[`checked`,`defaultChecked`,`onChange`,`onSelect`]),i=co({isSelected:()=>n.checked,defaultIsSelected:()=>n.defaultChecked,onSelectedChange:e=>n.onChange?.(e),isDisabled:()=>r.disabled});return N(_g,D({role:`menuitemcheckbox`,get checked(){return i.isSelected()},onSelect:()=>{n.onSelect?.(),i.toggle()}},r))}var t_={next:(e,t)=>e===`ltr`?t===`horizontal`?`ArrowRight`:`ArrowDown`:t===`horizontal`?`ArrowLeft`:`ArrowUp`,previous:(e,t)=>t_.next(e===`ltr`?`rtl`:`ltr`,t)},n_={first:e=>e===`horizontal`?`ArrowDown`:`ArrowRight`,last:e=>e===`horizontal`?`ArrowUp`:`ArrowLeft`};function r_(e){let t=gg(),n=fg(),r=sg(),{direction:i}=ts(),a=J({id:t.generateId(`trigger`)},e),[o,s]=R(a,[`ref`,`id`,`disabled`,`onPointerDown`,`onClick`,`onKeyDown`,`onMouseOver`,`onFocus`]),c=()=>t.value();r!==void 0&&(c=()=>t.value()??o.id,r.lastValue()===void 0&&r.setLastValue(c));let l=_a(()=>n.triggerRef(),()=>`button`),u=L(()=>l()===`a`&&n.triggerRef()?.getAttribute(`href`)!=null);k(d(()=>r?.value(),e=>{u()&&e===c()&&n.triggerRef()?.focus()}));let p=()=>{r===void 0?n.toggle(!0):n.isOpen()?r.value()===c()&&r.closeMenu():(r.autoFocusMenu()||r.setAutoFocusMenu(!0),n.open(!1))};return k(()=>f(n.registerTriggerId(o.id))),N(io,D({ref(e){let t=ar(n.setTriggerRef,o.ref);typeof t==`function`&&t(e)},get"data-kb-menu-value-trigger"(){return t.value()},get id(){return o.id},get disabled(){return o.disabled},"aria-haspopup":`true`,get"aria-expanded"(){return n.isOpen()},get"aria-controls"(){return M(()=>!!n.isOpen())()?n.contentId():void 0},get"data-highlighted"(){return c()!==void 0&&r?.value()===c()||void 0},get tabIndex(){return r===void 0?void 0:r.value()===c()||r.lastValue()===c()?0:-1},onPointerDown:e=>{G(e,o.onPointerDown),e.currentTarget.dataset.pointerType=e.pointerType,!o.disabled&&e.pointerType!==`touch`&&e.button===0&&p()},onMouseOver:e=>{G(e,o.onMouseOver),n.triggerRef()?.dataset.pointerType!==`touch`&&!o.disabled&&r!==void 0&&r.value()!==void 0&&r.setValue(c)},onClick:e=>{G(e,o.onClick),o.disabled||e.currentTarget.dataset.pointerType===`touch`&&p()},onKeyDown:e=>{if(G(e,o.onKeyDown),!o.disabled){if(u())switch(e.key){case`Enter`:case` `:return}switch(e.key){case`Enter`:case` `:case n_.first(t.orientation()):e.stopPropagation(),e.preventDefault(),ha(e.currentTarget),n.open(`first`),r?.setAutoFocusMenu(!0),r?.setValue(c);break;case n_.last(t.orientation()):e.stopPropagation(),e.preventDefault(),n.open(`last`);break;case t_.next(i(),t.orientation()):if(r===void 0)break;e.stopPropagation(),e.preventDefault(),r.nextMenu();break;case t_.previous(i(),t.orientation()):if(r===void 0)break;e.stopPropagation(),e.preventDefault(),r.previousMenu()}}},onFocus:e=>{G(e,o.onFocus),r!==void 0&&e.currentTarget.dataset.pointerType!==`touch`&&r.setValue(c)},role:r===void 0?void 0:`menuitem`},()=>n.dataset(),s))}function i_(e){let t,n=gg(),r=fg(),i=sg(),a=lg(),{direction:o}=ts(),s=J({id:n.generateId(`content-${C()}`)},e),[c,l]=R(s,[`ref`,`id`,`style`,`onOpenAutoFocus`,`onCloseAutoFocus`,`onEscapeKeyDown`,`onFocusOutside`,`onPointerEnter`,`onPointerMove`,`onKeyDown`,`onMouseDown`,`onFocusIn`,`onFocusOut`]),u=0,p=()=>r.parentMenuContext()==null&&i===void 0&&n.isModal(),h=function(e,t,n){let r=function(e){let{locale:t}=ts(),n=L(()=>t()+(e?Object.entries(e).sort((e,t)=>e[0]<t[0]?-1:1).join():``));return L(()=>{let r=n(),i;return ns.has(r)&&(i=ns.get(r)),i||(i=new Intl.Collator(t(),e),ns.set(r,i)),i})}({usage:`search`,sensitivity:`base`});return function(e,t,n){let r=D({selectOnFocus:()=>z(e.selectionManager).selectionBehavior()===`replace`},e),i=()=>t(),{direction:a}=ts(),o={top:0,left:0};(function(e,t,n,r){let i=()=>{pe(z(e)).forEach(e=>{e&&pe(z(t)).forEach(t=>function(e,t,n,r){return e.addEventListener(t,n,r),he(e.removeEventListener.bind(e,t,n,r))}(e,t,n,r))})};typeof e==`function`?k(i):P(i)})(()=>z(r.isVirtualized)?void 0:i(),`scroll`,()=>{let e=i();e&&(o={top:e.scrollTop,left:e.scrollLeft})});let{typeSelectHandlers:s}=function(e){let[t,n]=A(``),[r,i]=A(-1);return{typeSelectHandlers:{onKeyDown:a=>{var o;if(z(e.isDisabled))return;let s=z(e.keyboardDelegate),c=z(e.selectionManager);if(!s.getKeyForSearch)return;let l=(o=a.key).length===1||!/^[A-Z]/i.test(o)?o:``;if(!l||a.ctrlKey||a.metaKey)return;l===` `&&t().trim().length>0&&(a.preventDefault(),a.stopPropagation());let u=n(e=>e+l),d=s.getKeyForSearch(u,c.focusedKey())??s.getKeyForSearch(u);d==null&&function(e){return e.split(``).every(t=>t===e[0])}(u)&&(u=u[0],d=s.getKeyForSearch(u,c.focusedKey())??s.getKeyForSearch(u)),d!=null&&(c.setFocusedKey(d),e.onTypeSelect?.(d)),clearTimeout(r()),i(window.setTimeout(()=>n(``),500))}}}}({isDisabled:()=>z(r.disallowTypeAhead),keyboardDelegate:()=>z(r.keyboardDelegate),selectionManager:()=>z(r.selectionManager)}),c=()=>z(r.orientation)??`vertical`,l=e=>{G(e,s.onKeyDown),e.altKey&&e.key===`Tab`&&e.preventDefault();let n=t();if(!n?.contains(e.target))return;let i=z(r.selectionManager),o=z(r.selectOnFocus),l=t=>{t!=null&&(i.setFocusedKey(t),e.shiftKey&&i.selectionMode()===`multiple`?i.extendSelection(t):o&&!is(e)&&i.replaceSelection(t))},u=z(r.keyboardDelegate),d=z(r.shouldFocusWrap),f=i.focusedKey();switch(e.key){case c()===`vertical`?`ArrowDown`:`ArrowRight`:if(u.getKeyBelow){e.preventDefault();let t;(t=f==null?u.getFirstKey?.():u.getKeyBelow(f))==null&&d&&(t=u.getFirstKey?.(f)),l(t)}break;case c()===`vertical`?`ArrowUp`:`ArrowLeft`:if(u.getKeyAbove){e.preventDefault();let t;(t=f==null?u.getLastKey?.():u.getKeyAbove(f))==null&&d&&(t=u.getLastKey?.(f)),l(t)}break;case c()===`vertical`?`ArrowLeft`:`ArrowUp`:if(u.getKeyLeftOf){e.preventDefault();let t=a()===`rtl`,n;n=f==null?t?u.getFirstKey?.():u.getLastKey?.():u.getKeyLeftOf(f),l(n)}break;case c()===`vertical`?`ArrowRight`:`ArrowDown`:if(u.getKeyRightOf){e.preventDefault();let t=a()===`rtl`,n;n=f==null?t?u.getLastKey?.():u.getFirstKey?.():u.getKeyRightOf(f),l(n)}break;case`Home`:if(u.getFirstKey){e.preventDefault();let t=u.getFirstKey(f,as(e));t!=null&&(i.setFocusedKey(t),as(e)&&e.shiftKey&&i.selectionMode()===`multiple`?i.extendSelection(t):o&&i.replaceSelection(t))}break;case`End`:if(u.getLastKey){e.preventDefault();let t=u.getLastKey(f,as(e));t!=null&&(i.setFocusedKey(t),as(e)&&e.shiftKey&&i.selectionMode()===`multiple`?i.extendSelection(t):o&&i.replaceSelection(t))}break;case`PageDown`:u.getKeyPageBelow&&f!=null&&(e.preventDefault(),l(u.getKeyPageBelow(f)));break;case`PageUp`:u.getKeyPageAbove&&f!=null&&(e.preventDefault(),l(u.getKeyPageAbove(f)));break;case`a`:as(e)&&i.selectionMode()===`multiple`&&z(r.disallowSelectAll)!==!0&&(e.preventDefault(),i.selectAll());break;case`Escape`:e.defaultPrevented||(e.preventDefault(),z(r.disallowEmptySelection)||i.clearSelection());break;case`Tab`:if(!z(r.allowsTabNavigation)){if(e.shiftKey)n.focus();else{let e=oa(n,{tabbable:!0}),t,r;do(r=e.lastChild())&&(t=r);while(r);t&&!t.contains(document.activeElement)&&q(t)}}}},u=e=>{let t=z(r.selectionManager),n=z(r.keyboardDelegate),a=z(r.selectOnFocus);if(t.isFocused())e.currentTarget.contains(e.target)||t.setFocused(!1);else if(e.currentTarget.contains(e.target)){if(t.setFocused(!0),t.focusedKey()==null){let r=e=>{e!=null&&(t.setFocusedKey(e),a&&t.replaceSelection(e))},i=e.relatedTarget;i&&e.currentTarget.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING?r(t.lastSelectedKey()??n.getLastKey?.()):r(t.firstSelectedKey()??n.getFirstKey?.())}else if(!z(r.isVirtualized)){let e=i();if(e){e.scrollTop=o.top,e.scrollLeft=o.left;let n=e.querySelector(`[data-key="${t.focusedKey()}"]`);n&&(q(n),pa(e,n))}}}},f=e=>{let t=z(r.selectionManager);e.currentTarget.contains(e.relatedTarget)||t.setFocused(!1)},p=e=>{i()===e.target&&e.preventDefault()},h=()=>{let e=z(r.autoFocus);if(!e)return;let n=z(r.selectionManager),i=z(r.keyboardDelegate),a;e===`first`&&(a=i.getFirstKey?.()),e===`last`&&(a=i.getLastKey?.());let o=n.selectedKeys();o.size&&(a=o.values().next().value),n.setFocused(!0),n.setFocusedKey(a);let s=t();s&&a==null&&!z(r.shouldUseVirtualFocus)&&q(s)};return m(()=>{r.deferAutoFocus?setTimeout(h,0):h()}),k(d([i,()=>z(r.isVirtualized),()=>z(r.selectionManager).focusedKey()],e=>{let[t,n,i]=e;if(n)i&&r.scrollToKey?.(i);else if(i&&t){let e=t.querySelector(`[data-key="${i}"]`);e&&pa(t,e)}})),{tabIndex:L(()=>{if(!z(r.shouldUseVirtualFocus))return z(r.selectionManager).focusedKey()==null?0:-1}),onKeyDown:l,onMouseDown:p,onFocusIn:u,onFocusOut:f}}({selectionManager:()=>z(e.selectionManager),keyboardDelegate:L(()=>z(e.keyboardDelegate)||new ag(e.collection,t,r)),autoFocus:()=>z(e.autoFocus),deferAutoFocus:()=>z(e.deferAutoFocus),shouldFocusWrap:()=>z(e.shouldFocusWrap),disallowEmptySelection:()=>z(e.disallowEmptySelection),selectOnFocus:()=>z(e.selectOnFocus),disallowTypeAhead:()=>z(e.disallowTypeAhead),shouldUseVirtualFocus:()=>z(e.shouldUseVirtualFocus),allowsTabNavigation:()=>z(e.allowsTabNavigation),isVirtualized:()=>z(e.isVirtualized),scrollToKey:t=>z(e.scrollToKey)?.(t),orientation:()=>z(e.orientation)},t)}({selectionManager:r.listState().selectionManager,collection:r.listState().collection,autoFocus:r.autoFocus,deferAutoFocus:!0,shouldFocusWrap:!0,disallowTypeAhead:()=>!r.listState().selectionManager().isFocused(),orientation:()=>n.orientation()===`horizontal`?`vertical`:`horizontal`},()=>t);(function(e,t){let[n,r]=A(!1),i={pause(){r(!0)},resume(){r(!1)}},a=null,o=t=>e.onMountAutoFocus?.(t),s=t=>e.onUnmountAutoFocus?.(t),c=()=>ui(t()),l=()=>{let e=c().createElement(`span`);return e.setAttribute(`data-focus-trap`,``),e.tabIndex=0,Object.assign(e.style,ga),e},u=()=>{let e=t();return e?na(e,!0).filter(e=>!e.hasAttribute(`data-focus-trap`)):[]},d=()=>{let e=u();return e.length>0?e[0]:null},p=()=>{let e=u();return e.length>0?e[e.length-1]:null},m=()=>{let e=t();if(!e)return!1;let n=li(e);return!n||ci(e,n)?!1:ia(n)};k(()=>{let e=t();if(!e)return;lm.add(i);let n=li(e);if(!ci(e,n)){let t=new CustomEvent(om,cm);e.addEventListener(om,o),e.dispatchEvent(t),t.defaultPrevented||setTimeout(()=>{q(d()),li(e)===n&&q(e)},0)}f(()=>{e.removeEventListener(om,o),setTimeout(()=>{let t=new CustomEvent(sm,cm);m()&&t.preventDefault(),e.addEventListener(sm,s),e.dispatchEvent(t),t.defaultPrevented||q(n??c().body),e.removeEventListener(sm,s),lm.remove(i)},0)})}),k(()=>{let r=t();if(!r||!z(e.trapFocus)||n())return;let i=e=>{let t=e.target;t?.closest(`[${np}]`)||(ci(r,t)?a=t:q(a))},o=e=>{let t=e.relatedTarget??li(r);t?.closest(`[${np}]`)||ci(r,t)||q(a)};c().addEventListener(`focusin`,i),c().addEventListener(`focusout`,o),f(()=>{c().removeEventListener(`focusin`,i),c().removeEventListener(`focusout`,o)})}),k(()=>{let r=t();if(!r||!z(e.trapFocus)||n())return;let i=l();r.insertAdjacentElement(`afterbegin`,i);let a=l();function o(e){let t=d(),n=p();e.relatedTarget===t?q(n):q(t)}r.insertAdjacentElement(`beforeend`,a),i.addEventListener(`focusin`,o),a.addEventListener(`focusin`,o);let s=new MutationObserver(e=>{for(let t of e)t.previousSibling===a&&(a.remove(),r.insertAdjacentElement(`beforeend`,a)),t.nextSibling===i&&(i.remove(),r.insertAdjacentElement(`afterbegin`,i))});s.observe(r,{childList:!0,subtree:!1}),f(()=>{i.removeEventListener(`focusin`,o),a.removeEventListener(`focusin`,o),i.remove(),a.remove(),s.disconnect()})})})({trapFocus:()=>p()&&r.isOpen(),onMountAutoFocus:e=>{i===void 0&&c.onOpenAutoFocus?.(e)},onUnmountAutoFocus:c.onCloseAutoFocus},()=>t);let g=e=>{if(ci(e.currentTarget,e.target)&&(e.key===`Tab`&&r.isOpen()&&e.preventDefault(),i!==void 0&&e.currentTarget.getAttribute(`aria-haspopup`)!==`true`))switch(e.key){case t_.next(o(),n.orientation()):e.stopPropagation(),e.preventDefault(),r.close(!0),i.setAutoFocusMenu(!0),i.nextMenu();break;case t_.previous(o(),n.orientation()):if(e.currentTarget.hasAttribute(`data-closed`))break;e.stopPropagation(),e.preventDefault(),r.close(!0),i.setAutoFocusMenu(!0),i.previousMenu()}},_=e=>{c.onEscapeKeyDown?.(e),i?.setAutoFocusMenu(!1),r.close(!0)},v=e=>{c.onFocusOutside?.(e),n.isModal()&&e.preventDefault()},y=e=>{G(e,c.onPointerEnter),r.isOpen()&&(r.parentMenuContext()?.listState().selectionManager().setFocused(!1),r.parentMenuContext()?.listState().selectionManager().setFocusedKey(void 0))},b=e=>{if(G(e,c.onPointerMove),e.pointerType!==`mouse`)return;let t=e.target,n=u!==e.clientX;ci(e.currentTarget,t)&&n&&(r.setPointerDir(e.clientX>u?`right`:`left`),u=e.clientX)};k(()=>f(r.registerContentId(c.id))),f(()=>r.setContentRef(void 0));let x={ref:ar(e=>{r.setContentRef(e),t=e},c.ref),role:`menu`,get id(){return c.id},get tabIndex(){return h.tabIndex()},get"aria-labelledby"(){return r.triggerId()},onKeyDown:K([c.onKeyDown,h.onKeyDown,g]),onMouseDown:K([c.onMouseDown,h.onMouseDown]),onFocusIn:K([c.onFocusIn,h.onFocusIn]),onFocusOut:K([c.onFocusOut,h.onFocusOut]),onPointerEnter:y,onPointerMove:b,get"data-orientation"(){return n.orientation()}};return N(F,{get when(){return r.contentPresent()},get children(){return N(F,{get when(){return a===void 0||r.parentMenuContext()!=null},get fallback(){return N(Y,D({as:`div`},()=>r.dataset(),x,l))},get children(){return N(tp.Positioner,{get children(){return N(mp,D({get disableOutsidePointerEvents(){return M(()=>!!p())()&&r.isOpen()},get excludedElements(){return[r.triggerRef]},bypassTopMostLayerCheck:!0,get style(){return ni({"--kb-menu-content-transform-origin":`var(--kb-popper-content-transform-origin)`,position:`relative`},c.style)},onEscapeKeyDown:_,onFocusOutside:v,get onDismiss(){return r.close}},()=>r.dataset(),x,l))}})}})}})}function a_(e){let t,n=gg(),r=fg(),[i,a]=R(e,[`ref`]);return ch({element:()=>t??null,enabled:()=>r.contentPresent()&&n.preventScroll()}),N(i_,D({ref(e){let n=ar(e=>{t=e},i.ref);typeof n==`function`&&n(e)}},a))}var o_=t();function s_(e){let t=J({id:gg().generateId(`group-${C()}`)},e),[n,r]=A(),i={generateId:si(()=>t.id),registerLabelId:gp(r)};return N(o_.Provider,{value:i,get children(){return N(Y,D({as:`div`,role:`group`,get"aria-labelledby"(){return n()}},t))}})}function c_(e){let t=function(){let e=l(o_);if(e===void 0)throw Error("[kobalte]: `useMenuGroupContext` must be used within a `Menu.Group` component");return e}(),n=J({id:t.generateId(`label`)},e),[r,i]=R(n,[`id`]);return k(()=>f(t.registerLabelId(r.id))),N(Y,D({as:`span`,get id(){return r.id},"aria-hidden":`true`},i))}function l_(e){let t=fg(),n=J({children:`▼`},e);return N(Y,D({as:`span`,"aria-hidden":`true`},()=>t.dataset(),n))}function u_(e){return N(_g,D({role:`menuitem`,closeOnSelect:!0},e))}function d_(e){let t=mg(),n=J({id:t.generateId(`description`)},e),[r,i]=R(n,[`id`]);return k(()=>f(t.registerDescription(r.id))),N(Y,D({as:`div`,get id(){return r.id}},()=>t.dataset(),i))}function f_(e){let t=mg(),n=J({id:t.generateId(`indicator`)},e),[r,i]=R(n,[`forceMount`]);return N(F,{get when(){return r.forceMount||t.isChecked()},get children(){return N(Y,D({as:`div`},()=>t.dataset(),i))}})}function p_(e){let t=mg(),n=J({id:t.generateId(`label`)},e),[r,i]=R(n,[`ref`,`id`]);return k(()=>f(t.registerLabel(r.id))),N(Y,D({as:`div`,ref(e){let n=ar(t.setLabelRef,r.ref);typeof n==`function`&&n(e)},get id(){return r.id}},()=>t.dataset(),i))}function m_(e){let t=fg();return N(F,{get when(){return t.contentPresent()},get children(){return N(ae,e)}})}var h_=t();function g_(e){let t=J({id:gg().generateId(`radiogroup-${C()}`)},e),[n,r]=R(t,[`value`,`defaultValue`,`onChange`,`disabled`]),[i,a]=oo({value:()=>n.value,defaultValue:()=>n.defaultValue,onChange:e=>n.onChange?.(e)});return N(h_.Provider,{value:{isDisabled:()=>n.disabled,isSelectedValue:e=>e===i(),setSelectedValue:e=>a(e)},get children(){return N(s_,r)}})}function __(e){let t=function(){let e=l(h_);if(e===void 0)throw Error("[kobalte]: `useMenuRadioGroupContext` must be used within a `Menu.RadioGroup` component");return e}(),n=J({closeOnSelect:!1},e),[r,i]=R(n,[`value`,`onSelect`]);return N(_g,D({role:`menuitemradio`,get checked(){return t.isSelectedValue(r.value)},onSelect:()=>{r.onSelect?.(),t.setSelectedValue(r.value)}},i))}function e1(e){let t=gg(),n=ds(),r=dg(),i=sg(),a=lg(),o=J({placement:t.orientation()===`horizontal`?`bottom-start`:`right-start`},e),[s,c]=R(o,[`open`,`defaultOpen`,`onOpenChange`]),l=0,u=null,d=`right`,[p,m]=A(),[h,g]=A(),[_,v]=A(),[y,b]=A(),[x,S]=A(!0),[C,w]=A(c.placement),[T,E]=A([]),[O,ee]=A([]),{DomCollectionProvider:te}=ms({items:O,onItemsChange:ee}),j=hp({open:()=>s.open,defaultOpen:()=>s.defaultOpen,onOpenChange:e=>s.onOpenChange?.(e)}),{present:M}=_p({show:()=>t.forceMount()||j.isOpen(),element:()=>y()??null}),P=function(e){let t=function(e){let t=J({selectionMode:`none`,selectionBehavior:`toggle`},e),[n,r]=A(!1),[i,a]=A(),[o,s]=function(e){let[t,n]=oo(e);return[()=>t()??new rs,n]}({value:L(()=>{let e=z(t.selectedKeys);return e==null?e:os(e)}),defaultValue:L(()=>{let e=z(t.defaultSelectedKeys);return e==null?new rs:os(e)}),onChange:e=>t.onSelectionChange?.(e)}),[c,l]=A(z(t.selectionBehavior));return k(()=>{let e=o();z(t.selectionBehavior)===`replace`&&c()===`toggle`&&typeof e==`object`&&e.size===0&&l(`replace`)}),k(()=>{l(z(t.selectionBehavior)??`toggle`)}),{selectionMode:()=>z(t.selectionMode),disallowEmptySelection:()=>z(t.disallowEmptySelection)??!1,selectionBehavior:c,setSelectionBehavior:l,isFocused:n,setFocused:r,focusedKey:i,setFocusedKey:a,selectedKeys:o,setSelectedKeys:e=>{(z(t.allowDuplicateSelectionEvents)||!function(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}(e,o()))&&s(e)}}}(e),n=uo({dataSource:()=>z(e.dataSource),getKey:()=>z(e.getKey),getTextValue:()=>z(e.getTextValue),getDisabled:()=>z(e.getDisabled),getSectionChildren:()=>z(e.getSectionChildren),factory:t=>e.filter?new ls(e.filter(t)):new ls(t)},[()=>e.filter]),r=new cs(n,t);return oe(()=>{let e=t.focusedKey();e!=null&&!n().getItem(e)&&t.setFocusedKey(void 0)}),{collection:n,selectionManager:()=>r}}({selectionMode:`none`,dataSource:O}),I=e=>{S(e),j.open()},ne=(e=!1)=>{j.close(),e&&r&&r.close(!0)},re=e=>{S(e),j.toggle()},ie=()=>{let e=y();e&&(q(e),P.selectionManager().setFocused(!0),P.selectionManager().setFocusedKey(void 0))},ae=()=>{a==null?ie():setTimeout(()=>ie())},se=e=>{E(t=>[...t,e]);let t=r?.registerNestedMenu(e);return()=>{E(t=>ii(t,e)),t?.()}},ce=e=>d===u?.side&&function(e,t){return t?function(e,t){let[n,r]=e,i=!1,a=t.length;for(let e=a,o=0,s=e-1;o<e;s=o++){let[a,c]=t[o],[l,u]=t[s],[,d]=t[s===0?e-1:s-1]||[0,0],f=(c-u)*(n-a)-(a-l)*(r-c);if(u<c){if(r>=u&&r<c){if(f===0)return!0;f>0&&(r===u?r>d&&(i=!i):i=!i)}}else if(c<u){if(r>c&&r<=u){if(f===0)return!0;f<0&&(r===u?r<d&&(i=!i):i=!i)}}else if(r===c&&(n>=l&&n<=a||n>=a&&n<=l))return!0}return i}([e.clientX,e.clientY],t):!1}(e,u?.area),le=e=>{ce(e)&&e.preventDefault()},ue=e=>{ce(e)||ae()},de=e=>{ce(e)&&e.preventDefault()};(function(e){k(()=>{z(e.isDisabled)||f(pm(z(e.targets),z(e.root)))})})({isDisabled:()=>!(r==null&&j.isOpen()&&t.isModal()),targets:()=>[y(),...T()].filter(Boolean)}),k(()=>{let e=y();if(!e||!r)return;let t=r.registerNestedMenu(e);f(()=>{t()})}),k(()=>{r===void 0&&i?.registerMenu(t.value(),[y(),...T()])}),k(()=>{r===void 0&&i!==void 0&&(i.value()===t.value()?(_()?.focus(),i.autoFocusMenu()&&I(!0)):ne())}),k(()=>{r===void 0&&i!==void 0&&j.isOpen()&&i.setValue(t.value())}),f(()=>{r===void 0&&i?.unregisterMenu(t.value())});let fe={dataset:L(()=>({"data-expanded":j.isOpen()?``:void 0,"data-closed":j.isOpen()?void 0:``})),isOpen:j.isOpen,contentPresent:M,nestedMenus:T,currentPlacement:C,pointerGraceTimeoutId:()=>l,autoFocus:x,listState:()=>P,parentMenuContext:()=>r,triggerRef:_,contentRef:y,triggerId:p,contentId:h,setTriggerRef:v,setContentRef:b,open:I,close:ne,toggle:re,focusContent:ae,onItemEnter:le,onItemLeave:ue,onTriggerLeave:de,setPointerDir:e=>d=e,setPointerGraceTimeoutId:e=>l=e,setPointerGraceIntent:e=>u=e,registerNestedMenu:se,registerItemToParentDomCollection:n?.registerItem,registerTriggerId:gp(m),registerContentId:gp(g)};return N(te,{get children(){return N(ug.Provider,{value:fe,get children(){return N(F,{when:a===void 0,get fallback(){return c.children},get children(){return N(tp,D({anchorRef:_,contentRef:y,onCurrentPlacementChange:w},c))}})}})}})}function t1(e){let{direction:t}=ts();return N(e1,D({get placement(){return t()===`rtl`?`left-start`:`right-start`},flip:!0},e))}var n1={close:(e,t)=>e===`ltr`?[t===`horizontal`?`ArrowLeft`:`ArrowUp`]:[t===`horizontal`?`ArrowRight`:`ArrowDown`]};function r1(e){let t=fg(),n=gg(),[r,i]=R(e,[`onFocusOutside`,`onKeyDown`]),{direction:a}=ts();return N(i_,D({onOpenAutoFocus:e=>{e.preventDefault()},onCloseAutoFocus:e=>{e.preventDefault()},onFocusOutside:e=>{r.onFocusOutside?.(e);let n=e.target;ci(t.triggerRef(),n)||t.close()},onKeyDown:e=>{G(e,r.onKeyDown);let i=ci(e.currentTarget,e.target),o=n1.close(a(),n.orientation()).includes(e.key),s=t.parentMenuContext()!=null;i&&o&&s&&(t.close(),q(t.triggerRef()))}},i))}var i1=[`Enter`,` `],a1={open:(e,t)=>e===`ltr`?[...i1,t===`horizontal`?`ArrowRight`:`ArrowDown`]:[...i1,t===`horizontal`?`ArrowLeft`:`ArrowUp`]};function o1(e){let t,n=gg(),r=fg(),i=J({id:n.generateId(`sub-trigger-${C()}`)},e),[a,o]=R(i,[`ref`,`id`,`textValue`,`disabled`,`onPointerMove`,`onPointerLeave`,`onPointerDown`,`onPointerUp`,`onClick`,`onKeyDown`,`onMouseDown`,`onFocus`]),s=null,c=()=>{s&&window.clearTimeout(s),s=null},{direction:l}=ts(),u=()=>a.id,p=()=>{let e=r.parentMenuContext();if(e==null)throw Error("[kobalte]: `Menu.SubTrigger` must be used within a `Menu.Sub` component");return e.listState().selectionManager()},m=ss({key:u,selectionManager:p,shouldSelectOnPressUp:!0,allowsDifferentPressOrigin:!0,disabled:()=>a.disabled},()=>t),h=e=>{G(e,a.onClick),!r.isOpen()&&!a.disabled&&r.open(!0)},g=e=>{if(G(e,a.onPointerMove),e.pointerType!==`mouse`)return;let t=r.parentMenuContext();t?.onItemEnter(e),e.defaultPrevented||(a.disabled?t?.onItemLeave(e):(!r.isOpen()&&!s&&(r.parentMenuContext()?.setPointerGraceIntent(null),s=window.setTimeout(()=>{r.open(!1),c()},100)),t?.onItemEnter(e),e.defaultPrevented||(r.listState().selectionManager().isFocused()&&(r.listState().selectionManager().setFocused(!1),r.listState().selectionManager().setFocusedKey(void 0)),q(e.currentTarget),t?.listState().selectionManager().setFocused(!0),t?.listState().selectionManager().setFocusedKey(u()))))},_=e=>{if(G(e,a.onPointerLeave),e.pointerType!==`mouse`)return;c();let t=r.parentMenuContext(),n=r.contentRef();if(n){t?.setPointerGraceIntent({area:function(e,t,n){let r=e.split(`-`)[0],i=n.getBoundingClientRect(),a=[],o=t.clientX,s=t.clientY;switch(r){case`top`:a.push([o,s+5]),a.push([i.left,i.bottom]),a.push([i.left,i.top]),a.push([i.right,i.top]),a.push([i.right,i.bottom]);break;case`right`:a.push([o-5,s]),a.push([i.left,i.top]),a.push([i.right,i.top]),a.push([i.right,i.bottom]),a.push([i.left,i.bottom]);break;case`bottom`:a.push([o,s-5]),a.push([i.right,i.top]),a.push([i.right,i.bottom]),a.push([i.left,i.bottom]),a.push([i.left,i.top]);break;case`left`:a.push([o+5,s]),a.push([i.right,i.bottom]),a.push([i.left,i.bottom]),a.push([i.left,i.top]),a.push([i.right,i.top])}return a}(r.currentPlacement(),e,n),side:r.currentPlacement().split(`-`)[0]}),window.clearTimeout(t?.pointerGraceTimeoutId());let i=window.setTimeout(()=>{t?.setPointerGraceIntent(null)},300);t?.setPointerGraceTimeoutId(i)}else{if(t?.onTriggerLeave(e),e.defaultPrevented)return;t?.setPointerGraceIntent(null)}t?.onItemLeave(e)},v=e=>{G(e,a.onKeyDown),e.repeat||a.disabled||a1.open(l(),n.orientation()).includes(e.key)&&(e.stopPropagation(),e.preventDefault(),p().setFocused(!1),p().setFocusedKey(void 0),r.isOpen()||r.open(`first`),r.focusContent(),r.listState().selectionManager().setFocused(!0),r.listState().selectionManager().setFocusedKey(r.listState().collection().getFirstKey()))};return k(()=>{if(r.registerItemToParentDomCollection==null)throw Error("[kobalte]: `Menu.SubTrigger` must be used within a `Menu.Sub` component");let e=r.registerItemToParentDomCollection({ref:()=>t,type:`item`,key:u(),textValue:a.textValue??t?.textContent??``,disabled:a.disabled??!1});f(e)}),k(d(()=>r.parentMenuContext()?.pointerGraceTimeoutId(),e=>{f(()=>{window.clearTimeout(e),r.parentMenuContext()?.setPointerGraceIntent(null)})})),k(()=>f(r.registerTriggerId(a.id))),f(()=>{c()}),N(Y,D({as:`div`,ref(e){let n=ar(e=>{r.setTriggerRef(e),t=e},a.ref);typeof n==`function`&&n(e)},get id(){return a.id},role:`menuitem`,get tabIndex(){return m.tabIndex()},"aria-haspopup":`true`,get"aria-expanded"(){return r.isOpen()},get"aria-controls"(){return M(()=>!!r.isOpen())()?r.contentId():void 0},get"aria-disabled"(){return a.disabled},get"data-key"(){return m.dataKey()},get"data-highlighted"(){return p().focusedKey()===u()?``:void 0},get"data-disabled"(){return a.disabled?``:void 0},get onPointerDown(){return K([a.onPointerDown,m.onPointerDown])},get onPointerUp(){return K([a.onPointerUp,m.onPointerUp])},get onClick(){return K([h,m.onClick])},get onKeyDown(){return K([v,m.onKeyDown])},get onMouseDown(){return K([a.onMouseDown,m.onMouseDown])},get onFocus(){return K([a.onFocus,m.onFocus])},onPointerMove:g,onPointerLeave:_},()=>r.dataset(),o))}function s1(e){let t=sg(),n=J({id:`menu-${C()}`,modal:!0},e),[r,i]=R(n,[`id`,`modal`,`preventScroll`,`forceMount`,`open`,`defaultOpen`,`onOpenChange`,`value`,`orientation`]),a=hp({open:()=>r.open,defaultOpen:()=>r.defaultOpen,onOpenChange:e=>r.onOpenChange?.(e)}),o={isModal:()=>r.modal??!0,preventScroll:()=>r.preventScroll??o.isModal(),forceMount:()=>r.forceMount??!1,generateId:si(()=>r.id),value:()=>r.value,orientation:()=>r.orientation??t?.orientation()??`horizontal`};return N(hg.Provider,{value:o,get children(){return N(e1,D({get open(){return a.isOpen()},get onOpenChange(){return a.setIsOpen}},i))}})}no({},{Root:()=>c1,Separator:()=>l1});function c1(e){let t,n=J({orientation:`horizontal`},e),[r,i]=R(n,[`ref`,`orientation`]),a=_a(()=>t,()=>`hr`);return N(Y,D({as:`hr`,ref(e){let n=ar(e=>t=e,r.ref);typeof n==`function`&&n(e)},get role(){return a()===`hr`?void 0:`separator`},get"aria-orientation"(){return r.orientation===`vertical`?`vertical`:void 0},get"data-orientation"(){return r.orientation}},i))}var l1=c1,Z={};no(Z,{Arrow:()=>hf,CheckboxItem:()=>e_,Content:()=>u1,DropdownMenu:()=>f1,Group:()=>s_,GroupLabel:()=>c_,Icon:()=>l_,Item:()=>u_,ItemDescription:()=>d_,ItemIndicator:()=>f_,ItemLabel:()=>p_,Portal:()=>m_,RadioGroup:()=>g_,RadioItem:()=>__,Root:()=>d1,Separator:()=>c1,Sub:()=>t1,SubContent:()=>r1,SubTrigger:()=>o1,Trigger:()=>r_});function u1(e){let t=gg(),n=fg(),[r,i]=R(e,[`onCloseAutoFocus`,`onInteractOutside`]),a=!1;return N(a_,D({onCloseAutoFocus:e=>{r.onCloseAutoFocus?.(e),a||q(n.triggerRef()),a=!1,e.preventDefault()},onInteractOutside:e=>{r.onInteractOutside?.(e),(!t.isModal()||e.detail.isContextMenu)&&(a=!0)}},i))}function d1(e){let t=J({id:`dropdownmenu-${C()}`},e);return N(s1,t)}var f1=Object.assign(d1,{Arrow:hf,CheckboxItem:e_,Content:u1,Group:s_,GroupLabel:c_,Icon:l_,Item:u_,ItemDescription:d_,ItemIndicator:f_,ItemLabel:p_,Portal:m_,RadioGroup:g_,RadioItem:__,Separator:c1,Sub:t1,SubContent:r1,SubTrigger:o1,Trigger:r_}),Q={colors:{inherit:`inherit`,current:`currentColor`,transparent:`transparent`,black:`#000000`,white:`#ffffff`,neutral:{50:`#f9fafb`,100:`#f2f4f7`,200:`#eaecf0`,300:`#d0d5dd`,400:`#98a2b3`,500:`#667085`,600:`#475467`,700:`#344054`,800:`#1d2939`,900:`#101828`},darkGray:{50:`#525c7a`,100:`#49536e`,200:`#414962`,300:`#394056`,400:`#313749`,500:`#292e3d`,600:`#212530`,700:`#191c24`,800:`#111318`,900:`#0b0d10`},gray:{50:`#f9fafb`,100:`#f2f4f7`,200:`#eaecf0`,300:`#d0d5dd`,400:`#98a2b3`,500:`#667085`,600:`#475467`,700:`#344054`,800:`#1d2939`,900:`#101828`},blue:{25:`#F5FAFF`,50:`#EFF8FF`,100:`#D1E9FF`,200:`#B2DDFF`,300:`#84CAFF`,400:`#53B1FD`,500:`#2E90FA`,600:`#1570EF`,700:`#175CD3`,800:`#1849A9`,900:`#194185`},green:{25:`#F6FEF9`,50:`#ECFDF3`,100:`#D1FADF`,200:`#A6F4C5`,300:`#6CE9A6`,400:`#32D583`,500:`#12B76A`,600:`#039855`,700:`#027A48`,800:`#05603A`,900:`#054F31`},red:{50:`#fef2f2`,100:`#fee2e2`,200:`#fecaca`,300:`#fca5a5`,400:`#f87171`,500:`#ef4444`,600:`#dc2626`,700:`#b91c1c`,800:`#991b1b`,900:`#7f1d1d`,950:`#450a0a`},yellow:{25:`#FFFCF5`,50:`#FFFAEB`,100:`#FEF0C7`,200:`#FEDF89`,300:`#FEC84B`,400:`#FDB022`,500:`#F79009`,600:`#DC6803`,700:`#B54708`,800:`#93370D`,900:`#7A2E0E`},purple:{25:`#FAFAFF`,50:`#F4F3FF`,100:`#EBE9FE`,200:`#D9D6FE`,300:`#BDB4FE`,400:`#9B8AFB`,500:`#7A5AF8`,600:`#6938EF`,700:`#5925DC`,800:`#4A1FB8`,900:`#3E1C96`},teal:{25:`#F6FEFC`,50:`#F0FDF9`,100:`#CCFBEF`,200:`#99F6E0`,300:`#5FE9D0`,400:`#2ED3B7`,500:`#15B79E`,600:`#0E9384`,700:`#107569`,800:`#125D56`,900:`#134E48`},pink:{25:`#fdf2f8`,50:`#fce7f3`,100:`#fbcfe8`,200:`#f9a8d4`,300:`#f472b6`,400:`#ec4899`,500:`#db2777`,600:`#be185d`,700:`#9d174d`,800:`#831843`,900:`#500724`},cyan:{25:`#ecfeff`,50:`#cffafe`,100:`#a5f3fc`,200:`#67e8f9`,300:`#22d3ee`,400:`#06b6d4`,500:`#0891b2`,600:`#0e7490`,700:`#155e75`,800:`#164e63`,900:`#083344`}},alpha:{100:`ff`,90:`e5`,80:`cc`,70:`b3`,60:`99`,50:`80`,40:`66`,30:`4d`,20:`33`,10:`1a`,0:`00`},font:{size:{"2xs":`calc(var(--tsqd-font-size) * 0.625)`,xs:`calc(var(--tsqd-font-size) * 0.75)`,sm:`calc(var(--tsqd-font-size) * 0.875)`,md:`var(--tsqd-font-size)`,lg:`calc(var(--tsqd-font-size) * 1.125)`,xl:`calc(var(--tsqd-font-size) * 1.25)`,"2xl":`calc(var(--tsqd-font-size) * 1.5)`,"3xl":`calc(var(--tsqd-font-size) * 1.875)`,"4xl":`calc(var(--tsqd-font-size) * 2.25)`,"5xl":`calc(var(--tsqd-font-size) * 3)`,"6xl":`calc(var(--tsqd-font-size) * 3.75)`,"7xl":`calc(var(--tsqd-font-size) * 4.5)`,"8xl":`calc(var(--tsqd-font-size) * 6)`,"9xl":`calc(var(--tsqd-font-size) * 8)`},lineHeight:{xs:`calc(var(--tsqd-font-size) * 1)`,sm:`calc(var(--tsqd-font-size) * 1.25)`,md:`calc(var(--tsqd-font-size) * 1.5)`,lg:`calc(var(--tsqd-font-size) * 1.75)`,xl:`calc(var(--tsqd-font-size) * 2)`,"2xl":`calc(var(--tsqd-font-size) * 2.25)`,"3xl":`calc(var(--tsqd-font-size) * 2.5)`,"4xl":`calc(var(--tsqd-font-size) * 2.75)`,"5xl":`calc(var(--tsqd-font-size) * 3)`,"6xl":`calc(var(--tsqd-font-size) * 3.25)`,"7xl":`calc(var(--tsqd-font-size) * 3.5)`,"8xl":`calc(var(--tsqd-font-size) * 3.75)`,"9xl":`calc(var(--tsqd-font-size) * 4)`},weight:{thin:`100`,extralight:`200`,light:`300`,normal:`400`,medium:`500`,semibold:`600`,bold:`700`,extrabold:`800`,black:`900`}},breakpoints:{xs:`320px`,sm:`640px`,md:`768px`,lg:`1024px`,xl:`1280px`,"2xl":`1536px`},border:{radius:{none:`0px`,xs:`calc(var(--tsqd-font-size) * 0.125)`,sm:`calc(var(--tsqd-font-size) * 0.25)`,md:`calc(var(--tsqd-font-size) * 0.375)`,lg:`calc(var(--tsqd-font-size) * 0.5)`,xl:`calc(var(--tsqd-font-size) * 0.75)`,"2xl":`calc(var(--tsqd-font-size) * 1)`,"3xl":`calc(var(--tsqd-font-size) * 1.5)`,full:`9999px`}},size:{0:`0px`,.25:`calc(var(--tsqd-font-size) * 0.0625)`,.5:`calc(var(--tsqd-font-size) * 0.125)`,1:`calc(var(--tsqd-font-size) * 0.25)`,1.5:`calc(var(--tsqd-font-size) * 0.375)`,2:`calc(var(--tsqd-font-size) * 0.5)`,2.5:`calc(var(--tsqd-font-size) * 0.625)`,3:`calc(var(--tsqd-font-size) * 0.75)`,3.5:`calc(var(--tsqd-font-size) * 0.875)`,4:`calc(var(--tsqd-font-size) * 1)`,4.5:`calc(var(--tsqd-font-size) * 1.125)`,5:`calc(var(--tsqd-font-size) * 1.25)`,5.5:`calc(var(--tsqd-font-size) * 1.375)`,6:`calc(var(--tsqd-font-size) * 1.5)`,6.5:`calc(var(--tsqd-font-size) * 1.625)`,7:`calc(var(--tsqd-font-size) * 1.75)`,8:`calc(var(--tsqd-font-size) * 2)`,9:`calc(var(--tsqd-font-size) * 2.25)`,10:`calc(var(--tsqd-font-size) * 2.5)`,11:`calc(var(--tsqd-font-size) * 2.75)`,12:`calc(var(--tsqd-font-size) * 3)`,14:`calc(var(--tsqd-font-size) * 3.5)`,16:`calc(var(--tsqd-font-size) * 4)`,20:`calc(var(--tsqd-font-size) * 5)`,24:`calc(var(--tsqd-font-size) * 6)`,28:`calc(var(--tsqd-font-size) * 7)`,32:`calc(var(--tsqd-font-size) * 8)`,36:`calc(var(--tsqd-font-size) * 9)`,40:`calc(var(--tsqd-font-size) * 10)`,44:`calc(var(--tsqd-font-size) * 11)`,48:`calc(var(--tsqd-font-size) * 12)`,52:`calc(var(--tsqd-font-size) * 13)`,56:`calc(var(--tsqd-font-size) * 14)`,60:`calc(var(--tsqd-font-size) * 15)`,64:`calc(var(--tsqd-font-size) * 16)`,72:`calc(var(--tsqd-font-size) * 18)`,80:`calc(var(--tsqd-font-size) * 20)`,96:`calc(var(--tsqd-font-size) * 24)`},shadow:{xs:(e=`rgb(0 0 0 / 0.1)`)=>`0 1px 2px 0 rgb(0 0 0 / 0.05)`,sm:(e=`rgb(0 0 0 / 0.1)`)=>`0 1px 3px 0 ${e}, 0 1px 2px -1px ${e}`,md:(e=`rgb(0 0 0 / 0.1)`)=>`0 4px 6px -1px ${e}, 0 2px 4px -2px ${e}`,lg:(e=`rgb(0 0 0 / 0.1)`)=>`0 10px 15px -3px ${e}, 0 4px 6px -4px ${e}`,xl:(e=`rgb(0 0 0 / 0.1)`)=>`0 20px 25px -5px ${e}, 0 8px 10px -6px ${e}`,"2xl":(e=`rgb(0 0 0 / 0.25)`)=>`0 25px 50px -12px ${e}`,inner:(e=`rgb(0 0 0 / 0.05)`)=>`inset 0 2px 4px 0 ${e}`,none:()=>`none`},zIndices:{hide:-1,auto:`auto`,base:0,docked:10,dropdown:1e3,sticky:1100,banner:1200,overlay:1300,modal:1400,popover:1500,skipLink:1600,toast:1700,tooltip:1800}},p1=e(`<svg width=14 height=14 viewBox="0 0 14 14"fill=none xmlns=http://www.w3.org/2000/svg><path d="M13 13L9.00007 9M10.3333 5.66667C10.3333 8.244 8.244 10.3333 5.66667 10.3333C3.08934 10.3333 1 8.244 1 5.66667C1 3.08934 3.08934 1 5.66667 1C8.244 1 10.3333 3.08934 10.3333 5.66667Z"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>`),m1=e(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9 3H15M3 6H21M19 6L18.2987 16.5193C18.1935 18.0975 18.1409 18.8867 17.8 19.485C17.4999 20.0118 17.0472 20.4353 16.5017 20.6997C15.882 21 15.0911 21 13.5093 21H10.4907C8.90891 21 8.11803 21 7.49834 20.6997C6.95276 20.4353 6.50009 20.0118 6.19998 19.485C5.85911 18.8867 5.8065 18.0975 5.70129 16.5193L5 6M10 10.5V15.5M14 10.5V15.5"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),h1=e(`<svg width=10 height=6 viewBox="0 0 10 6"fill=none xmlns=http://www.w3.org/2000/svg><path d="M1 1L5 5L9 1"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>`),g1=e(`<svg width=12 height=12 viewBox="0 0 16 16"fill=none xmlns=http://www.w3.org/2000/svg><path d="M8 13.3333V2.66667M8 2.66667L4 6.66667M8 2.66667L12 6.66667"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>`),_1=e(`<svg width=12 height=12 viewBox="0 0 16 16"fill=none xmlns=http://www.w3.org/2000/svg><path d="M8 2.66667V13.3333M8 13.3333L4 9.33333M8 13.3333L12 9.33333"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>`),e0=e(`<svg width=12 height=12 viewBox="0 0 16 16"fill=none xmlns=http://www.w3.org/2000/svg style=transform:rotate(90deg)><path d="M8 2.66667V13.3333M8 13.3333L4 9.33333M8 13.3333L12 9.33333"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>`),t0=e(`<svg width=12 height=12 viewBox="0 0 16 16"fill=none xmlns=http://www.w3.org/2000/svg style=transform:rotate(-90deg)><path d="M8 2.66667V13.3333M8 13.3333L4 9.33333M8 13.3333L12 9.33333"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>`),n0=e(`<svg viewBox="0 0 24 24"height=12 width=12 fill=none xmlns=http://www.w3.org/2000/svg><path d="M12 2v2m0 16v2M4 12H2m4.314-5.686L4.9 4.9m12.786 1.414L19.1 4.9M6.314 17.69 4.9 19.104m12.786-1.414 1.414 1.414M22 12h-2m-3 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),r0=e(`<svg viewBox="0 0 24 24"height=12 width=12 fill=none xmlns=http://www.w3.org/2000/svg><path d="M22 15.844a10.424 10.424 0 0 1-4.306.925c-5.779 0-10.463-4.684-10.463-10.462 0-1.536.33-2.994.925-4.307A10.464 10.464 0 0 0 2 11.538C2 17.316 6.684 22 12.462 22c4.243 0 7.896-2.526 9.538-6.156Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),i0=e(`<svg viewBox="0 0 24 24"height=12 width=12 fill=none xmlns=http://www.w3.org/2000/svg><path d="M8 21h8m-4-4v4m-5.2-4h10.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C22 14.72 22 13.88 22 12.2V7.8c0-1.68 0-2.52-.327-3.162a3 3 0 0 0-1.311-1.311C19.72 3 18.88 3 17.2 3H6.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C2 5.28 2 6.12 2 7.8v4.4c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C4.28 17 5.12 17 6.8 17Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),a0=e(`<svg stroke=currentColor fill=currentColor stroke-width=0 viewBox="0 0 24 24"height=1em width=1em xmlns=http://www.w3.org/2000/svg><path fill=none d="M0 0h24v24H0z"></path><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 00-6 0zm-4-4l2 2a7.074 7.074 0 0110 0l2-2C15.14 9.14 8.87 9.14 5 13z">`),o0=e(`<svg stroke-width=0 viewBox="0 0 24 24"height=1em width=1em xmlns=http://www.w3.org/2000/svg><path fill=none d="M24 .01c0-.01 0-.01 0 0L0 0v24h24V.01zM0 0h24v24H0V0zm0 0h24v24H0V0z"></path><path d="M22.99 9C19.15 5.16 13.8 3.76 8.84 4.78l2.52 2.52c3.47-.17 6.99 1.05 9.63 3.7l2-2zm-4 4a9.793 9.793 0 00-4.49-2.56l3.53 3.53.96-.97zM2 3.05L5.07 6.1C3.6 6.82 2.22 7.78 1 9l1.99 2c1.24-1.24 2.67-2.16 4.2-2.77l2.24 2.24A9.684 9.684 0 005 13v.01L6.99 15a7.042 7.042 0 014.92-2.06L18.98 20l1.27-1.26L3.29 1.79 2 3.05zM9 17l3 3 3-3a4.237 4.237 0 00-6 0z">`),s0=e(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9.3951 19.3711L9.97955 20.6856C10.1533 21.0768 10.4368 21.4093 10.7958 21.6426C11.1547 21.8759 11.5737 22.0001 12.0018 22C12.4299 22.0001 12.8488 21.8759 13.2078 21.6426C13.5667 21.4093 13.8503 21.0768 14.024 20.6856L14.6084 19.3711C14.8165 18.9047 15.1664 18.5159 15.6084 18.26C16.0532 18.0034 16.5678 17.8941 17.0784 17.9478L18.5084 18.1C18.9341 18.145 19.3637 18.0656 19.7451 17.8713C20.1265 17.6771 20.4434 17.3763 20.6573 17.0056C20.8715 16.635 20.9735 16.2103 20.9511 15.7829C20.9286 15.3555 20.7825 14.9438 20.5307 14.5978L19.684 13.4344C19.3825 13.0171 19.2214 12.5148 19.224 12C19.2239 11.4866 19.3865 10.9864 19.6884 10.5711L20.5351 9.40778C20.787 9.06175 20.933 8.65007 20.9555 8.22267C20.978 7.79528 20.8759 7.37054 20.6618 7C20.4479 6.62923 20.131 6.32849 19.7496 6.13423C19.3681 5.93997 18.9386 5.86053 18.5129 5.90556L17.0829 6.05778C16.5722 6.11141 16.0577 6.00212 15.6129 5.74556C15.17 5.48825 14.82 5.09736 14.6129 4.62889L14.024 3.31444C13.8503 2.92317 13.5667 2.59072 13.2078 2.3574C12.8488 2.12408 12.4299 1.99993 12.0018 2C11.5737 1.99993 11.1547 2.12408 10.7958 2.3574C10.4368 2.59072 10.1533 2.92317 9.97955 3.31444L9.3951 4.62889C9.18803 5.09736 8.83798 5.48825 8.3951 5.74556C7.95032 6.00212 7.43577 6.11141 6.9251 6.05778L5.49066 5.90556C5.06499 5.86053 4.6354 5.93997 4.25397 6.13423C3.87255 6.32849 3.55567 6.62923 3.34177 7C3.12759 7.37054 3.02555 7.79528 3.04804 8.22267C3.07052 8.65007 3.21656 9.06175 3.46844 9.40778L4.3151 10.5711C4.61704 10.9864 4.77964 11.4866 4.77955 12C4.77964 12.5134 4.61704 13.0137 4.3151 13.4289L3.46844 14.5922C3.21656 14.9382 3.07052 15.3499 3.04804 15.7773C3.02555 16.2047 3.12759 16.6295 3.34177 17C3.55589 17.3706 3.8728 17.6712 4.25417 17.8654C4.63554 18.0596 5.06502 18.1392 5.49066 18.0944L6.92066 17.9422C7.43133 17.8886 7.94587 17.9979 8.39066 18.2544C8.83519 18.511 9.18687 18.902 9.3951 19.3711Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round></path><path d="M12 15C13.6568 15 15 13.6569 15 12C15 10.3431 13.6568 9 12 9C10.3431 9 8.99998 10.3431 8.99998 12C8.99998 13.6569 10.3431 15 12 15Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),c0=e(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M16 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V8M11.5 12.5L17 7M17 7H12M17 7V12M6.2 21H8.8C9.9201 21 10.4802 21 10.908 20.782C11.2843 20.5903 11.5903 20.2843 11.782 19.908C12 19.4802 12 18.9201 12 17.8V15.2C12 14.0799 12 13.5198 11.782 13.092C11.5903 12.7157 11.2843 12.4097 10.908 12.218C10.4802 12 9.92011 12 8.8 12H6.2C5.0799 12 4.51984 12 4.09202 12.218C3.71569 12.4097 3.40973 12.7157 3.21799 13.092C3 13.5198 3 14.0799 3 15.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),l0=e(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path class=copier d="M8 8V5.2C8 4.0799 8 3.51984 8.21799 3.09202C8.40973 2.71569 8.71569 2.40973 9.09202 2.21799C9.51984 2 10.0799 2 11.2 2H18.8C19.9201 2 20.4802 2 20.908 2.21799C21.2843 2.40973 21.5903 2.71569 21.782 3.09202C22 3.51984 22 4.0799 22 5.2V12.8C22 13.9201 22 14.4802 21.782 14.908C21.5903 15.2843 21.2843 15.5903 20.908 15.782C20.4802 16 19.9201 16 18.8 16H16M5.2 22H12.8C13.9201 22 14.4802 22 14.908 21.782C15.2843 21.5903 15.5903 21.2843 15.782 20.908C16 20.4802 16 19.9201 16 18.8V11.2C16 10.0799 16 9.51984 15.782 9.09202C15.5903 8.71569 15.2843 8.40973 14.908 8.21799C14.4802 8 13.9201 8 12.8 8H5.2C4.0799 8 3.51984 8 3.09202 8.21799C2.71569 8.40973 2.40973 8.71569 2.21799 9.09202C2 9.51984 2 10.0799 2 11.2V18.8C2 19.9201 2 20.4802 2.21799 20.908C2.40973 21.2843 2.71569 21.5903 3.09202 21.782C3.51984 22 4.07989 22 5.2 22Z"stroke-width=2 stroke-linecap=round stroke-linejoin=round stroke=currentColor>`),u0=e(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M2.5 21.4998L8.04927 19.3655C8.40421 19.229 8.58168 19.1607 8.74772 19.0716C8.8952 18.9924 9.0358 18.901 9.16804 18.7984C9.31692 18.6829 9.45137 18.5484 9.72028 18.2795L21 6.99982C22.1046 5.89525 22.1046 4.10438 21 2.99981C19.8955 1.89525 18.1046 1.89524 17 2.99981L5.72028 14.2795C5.45138 14.5484 5.31692 14.6829 5.20139 14.8318C5.09877 14.964 5.0074 15.1046 4.92823 15.2521C4.83911 15.4181 4.77085 15.5956 4.63433 15.9506L2.5 21.4998ZM2.5 21.4998L4.55812 16.1488C4.7054 15.7659 4.77903 15.5744 4.90534 15.4867C5.01572 15.4101 5.1523 15.3811 5.2843 15.4063C5.43533 15.4351 5.58038 15.5802 5.87048 15.8703L8.12957 18.1294C8.41967 18.4195 8.56472 18.5645 8.59356 18.7155C8.61877 18.8475 8.58979 18.9841 8.51314 19.0945C8.42545 19.2208 8.23399 19.2944 7.85107 19.4417L2.5 21.4998Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),d0=e(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M7.5 12L10.5 15L16.5 9M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z"stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),f0=e(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9 9L15 15M15 9L9 15M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z"stroke=#F04438 stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),p0=e(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 xmlns=http://www.w3.org/2000/svg><rect class=list width=20 height=20 y=2 x=2 rx=2></rect><line class=list-item y1=7 y2=7 x1=6 x2=18></line><line class=list-item y2=12 y1=12 x1=6 x2=18></line><line class=list-item y1=17 y2=17 x1=6 x2=18>`),m0=e(`<svg viewBox="0 0 24 24"height=20 width=20 fill=none xmlns=http://www.w3.org/2000/svg><path d="M3 7.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C5.28 3 6.12 3 7.8 3h8.4c1.68 0 2.52 0 3.162.327a3 3 0 0 1 1.311 1.311C21 5.28 21 6.12 21 7.8v8.4c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C18.72 21 17.88 21 16.2 21H7.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C3 18.72 3 17.88 3 16.2V7.8Z"stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),h0=e(`<svg width=14 height=14 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M7.5 12L10.5 15L16.5 9M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),g0=e(`<svg width=14 height=14 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M12 2V6M12 18V22M6 12H2M22 12H18M19.0784 19.0784L16.25 16.25M19.0784 4.99994L16.25 7.82837M4.92157 19.0784L7.75 16.25M4.92157 4.99994L7.75 7.82837"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round></path><animateTransform attributeName=transform attributeType=XML type=rotate from=0 to=360 dur=2s repeatCount=indefinite>`),_0=e(`<svg width=14 height=14 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M15 9L9 15M9 9L15 15M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),ev=e(`<svg width=14 height=14 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9.5 15V9M14.5 15V9M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),tv=e(`<svg version=1.0 viewBox="0 0 633 633"><linearGradient x1=-666.45 x2=-666.45 y1=163.28 y2=163.99 gradientTransform="matrix(633 0 0 633 422177 -103358)"gradientUnits=userSpaceOnUse><stop stop-color=#6BDAFF offset=0></stop><stop stop-color=#F9FFB5 offset=.32></stop><stop stop-color=#FFA770 offset=.71></stop><stop stop-color=#FF7373 offset=1></stop></linearGradient><circle cx=316.5 cy=316.5 r=316.5></circle><defs><filter x=-137.5 y=412 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=-137.5 y=412 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=89.5 cy=610.5 rx=214.5 ry=186 fill=#015064 stroke=#00CFE2 stroke-width=25></ellipse></g><defs><filter x=316.5 y=412 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=316.5 y=412 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=543.5 cy=610.5 rx=214.5 ry=186 fill=#015064 stroke=#00CFE2 stroke-width=25></ellipse></g><defs><filter x=-137.5 y=450 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=-137.5 y=450 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=89.5 cy=648.5 rx=214.5 ry=186 fill=#015064 stroke=#00A8B8 stroke-width=25></ellipse></g><defs><filter x=316.5 y=450 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=316.5 y=450 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=543.5 cy=648.5 rx=214.5 ry=186 fill=#015064 stroke=#00A8B8 stroke-width=25></ellipse></g><defs><filter x=-137.5 y=486 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=-137.5 y=486 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=89.5 cy=684.5 rx=214.5 ry=186 fill=#015064 stroke=#007782 stroke-width=25></ellipse></g><defs><filter x=316.5 y=486 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=316.5 y=486 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=543.5 cy=684.5 rx=214.5 ry=186 fill=#015064 stroke=#007782 stroke-width=25></ellipse></g><defs><filter x=272.2 y=308 width=176.9 height=129.3 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=272.2 y=308 width=176.9 height=129.3 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><line x1=436 x2=431 y1=403.2 y2=431.8 fill=none stroke=#000 stroke-linecap=round stroke-linejoin=bevel stroke-width=11></line><line x1=291 x2=280 y1=341.5 y2=403.5 fill=none stroke=#000 stroke-linecap=round stroke-linejoin=bevel stroke-width=11></line><line x1=332.9 x2=328.6 y1=384.1 y2=411.2 fill=none stroke=#000 stroke-linecap=round stroke-linejoin=bevel stroke-width=11></line><linearGradient x1=-670.75 x2=-671.59 y1=164.4 y2=164.49 gradientTransform="matrix(-184.16 -32.472 -11.461 64.997 -121359 -32126)"gradientUnits=userSpaceOnUse><stop stop-color=#EE2700 offset=0></stop><stop stop-color=#FF008E offset=1></stop></linearGradient><path d="m344.1 363 97.7 17.2c5.8 2.1 8.2 6.1 7.1 12.1s-4.7 9.2-11 9.9l-106-18.7-57.5-59.2c-3.2-4.8-2.9-9.1 0.8-12.8s8.3-4.4 13.7-2.1l55.2 53.6z"clip-rule=evenodd fill-rule=evenodd></path><line x1=428.2 x2=429.1 y1=384.5 y2=378 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line><line x1=395.2 x2=396.1 y1=379.5 y2=373 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line><line x1=362.2 x2=363.1 y1=373.5 y2=367.4 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line><line x1=324.2 x2=328.4 y1=351.3 y2=347.4 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line><line x1=303.2 x2=307.4 y1=331.3 y2=327.4 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line></g><defs><filter x=73.2 y=113.8 width=280.6 height=317.4 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=73.2 y=113.8 width=280.6 height=317.4 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><linearGradient x1=-672.16 x2=-672.16 y1=165.03 y2=166.03 gradientTransform="matrix(-100.18 48.861 97.976 200.88 -83342 -93.059)"gradientUnits=userSpaceOnUse><stop stop-color=#A17500 offset=0></stop><stop stop-color=#5D2100 offset=1></stop></linearGradient><path d="m192.3 203c8.1 37.3 14 73.6 17.8 109.1 3.8 35.4 2.8 75.1-3 119.2l61.2-16.7c-15.6-59-25.2-97.9-28.6-116.6s-10.8-51.9-22.1-99.6l-25.3 4.6"clip-rule=evenodd fill-rule=evenodd></path><g stroke=#2F8A00><linearGradient x1=-660.23 x2=-660.23 y1=166.72 y2=167.72 gradientTransform="matrix(92.683 4.8573 -2.0259 38.657 61680 -3088.6)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m195 183.9s-12.6-22.1-36.5-29.9c-15.9-5.2-34.4-1.5-55.5 11.1 15.9 14.3 29.5 22.6 40.7 24.9 16.8 3.6 51.3-6.1 51.3-6.1z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-661.36 x2=-661.36 y1=164.18 y2=165.18 gradientTransform="matrix(110 5.7648 -6.3599 121.35 73933 -15933)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m194.9 184.5s-47.5-8.5-83.2 15.7c-23.8 16.2-34.3 49.3-31.6 99.4 30.3-27.8 52.1-48.5 65.2-61.9 19.8-20.2 49.6-53.2 49.6-53.2z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-656.79 x2=-656.79 y1=165.15 y2=166.15 gradientTransform="matrix(62.954 3.2993 -3.5023 66.828 42156 -8754.1)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m195 183.9c-0.8-21.9 6-38 20.6-48.2s29.8-15.4 45.5-15.3c-6.1 21.4-14.5 35.8-25.2 43.4s-24.4 14.2-40.9 20.1z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-663.07 x2=-663.07 y1=165.44 y2=166.44 gradientTransform="matrix(152.47 7.9907 -3.0936 59.029 101884 -4318.7)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m194.9 184.5c31.9-30 64.1-39.7 96.7-29s50.8 30.4 54.6 59.1c-35.2-5.5-60.4-9.6-75.8-12.1-15.3-2.6-40.5-8.6-75.5-18z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-662.57 x2=-662.57 y1=164.44 y2=165.44 gradientTransform="matrix(136.46 7.1517 -5.2163 99.533 91536 -11442)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m194.9 184.5c35.8-7.6 65.6-0.2 89.2 22s37.7 49 42.3 80.3c-39.8-9.7-68.3-23.8-85.5-42.4s-32.5-38.5-46-59.9z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-656.43 x2=-656.43 y1=163.86 y2=164.86 gradientTransform="matrix(60.866 3.1899 -8.7773 167.48 41560 -25168)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m194.9 184.5c-33.6 13.8-53.6 35.7-60.1 65.6s-3.6 63.1 8.7 99.6c27.4-40.3 43.2-69.6 47.4-88s5.6-44.1 4-77.2z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><path d="m196.5 182.3c-14.8 21.6-25.1 41.4-30.8 59.4s-9.5 33-11.1 45.1"fill=none stroke-linecap=round stroke-width=8></path><path d="m194.9 185.7c-24.4 1.7-43.8 9-58.1 21.8s-24.7 25.4-31.3 37.8"fill=none stroke-linecap=round stroke-width=8></path><path d="m204.5 176.4c29.7-6.7 52-8.4 67-5.1s26.9 8.6 35.8 15.9"fill=none stroke-linecap=round stroke-width=8></path><path d="m196.5 181.4c20.3 9.9 38.2 20.5 53.9 31.9s27.4 22.1 35.1 32"fill=none stroke-linecap=round stroke-width=8></path></g></g><defs><filter x=50.5 y=399 width=532 height=633 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=50.5 y=399 width=532 height=633 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><linearGradient x1=-666.06 x2=-666.23 y1=163.36 y2=163.75 gradientTransform="matrix(532 0 0 633 354760 -102959)"gradientUnits=userSpaceOnUse><stop stop-color=#FFF400 offset=0></stop><stop stop-color=#3C8700 offset=1></stop></linearGradient><ellipse cx=316.5 cy=715.5 rx=266 ry=316.5></ellipse></g><defs><filter x=391 y=-24 width=288 height=283 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=391 y=-24 width=288 height=283 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><linearGradient x1=-664.56 x2=-664.56 y1=163.79 y2=164.79 gradientTransform="matrix(227 0 0 227 151421 -37204)"gradientUnits=userSpaceOnUse><stop stop-color=#FFDF00 offset=0></stop><stop stop-color=#FF9D00 offset=1></stop></linearGradient><circle cx=565.5 cy=89.5 r=113.5></circle><linearGradient x1=-644.5 x2=-645.77 y1=342 y2=342 gradientTransform="matrix(30 0 0 1 19770 -253)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=427 x2=397 y1=89 y2=89 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-641.56 x2=-642.83 y1=196.02 y2=196.07 gradientTransform="matrix(26.5 0 0 5.5 17439 -1025.5)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=430.5 x2=404 y1=55.5 y2=50 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-643.73 x2=-645 y1=185.83 y2=185.9 gradientTransform="matrix(29 0 0 8 19107 -1361)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=431 x2=402 y1=122 y2=130 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-638.94 x2=-640.22 y1=177.09 y2=177.39 gradientTransform="matrix(24 0 0 13 15783 -2145)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=442 x2=418 y1=153 y2=166 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-633.42 x2=-634.7 y1=172.41 y2=173.31 gradientTransform="matrix(20 0 0 19 13137 -3096)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=464 x2=444 y1=180 y2=199 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-619.05 x2=-619.52 y1=170.82 y2=171.82 gradientTransform="matrix(13.83 0 0 22.85 9050 -3703.4)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=491.4 x2=477.5 y1=203 y2=225.9 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-578.5 x2=-578.63 y1=170.31 y2=171.31 gradientTransform="matrix(7.5 0 0 24.5 4860 -3953)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=524.5 x2=517 y1=219.5 y2=244 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=666.5 x2=666.5 y1=170.31 y2=171.31 gradientTransform="matrix(.5 0 0 24.5 231.5 -3944)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=564.5 x2=565 y1=228.5 y2=253 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12>`);function nv(){return p1()}function rv(){return m1()}function iv(){return h1()}function av(){return g1()}function ov(){return _1()}function sv(){return e0()}function cv(){return t0()}function lv(){return n0()}function uv(){return r0()}function dv(){return i0()}function fv(){return a0()}function pv(){return o0()}function mv(){return s0()}function hv(){return c0()}function gv(){return l0()}function _v(){return u0()}function ey(e){return(()=>{var t=d0(),n=t.firstChild;return P(()=>c(n,`stroke`,e.theme===`dark`?`#12B76A`:`#027A48`)),t})()}function ty(){return f0()}function ny(){return p0()}function ry(e){return[N(F,{get when(){return e.checked},get children(){var t=d0(),n=t.firstChild;return P(()=>c(n,`stroke`,e.theme===`dark`?`#9B8AFB`:`#6938EF`)),t}}),N(F,{get when(){return!e.checked},get children(){var t=m0(),n=t.firstChild;return P(()=>c(n,`stroke`,e.theme===`dark`?`#9B8AFB`:`#6938EF`)),t}})]}function iy(){return h0()}function ay(){return g0()}function oy(){return _0()}function sy(){return ev()}function cy(){let e=C();return(()=>{var t=tv(),n=t.firstChild,r=n.nextSibling,i=r.nextSibling,a=i.firstChild,o=i.nextSibling,s=o.firstChild,l=o.nextSibling,u=l.nextSibling,d=u.firstChild,f=u.nextSibling,p=f.firstChild,m=f.nextSibling,h=m.nextSibling,g=h.firstChild,_=h.nextSibling,v=_.firstChild,y=_.nextSibling,b=y.nextSibling,x=b.firstChild,S=b.nextSibling,C=S.firstChild,w=S.nextSibling,T=w.nextSibling,E=T.firstChild,D=T.nextSibling,O=D.firstChild,k=D.nextSibling,A=k.nextSibling,ee=A.firstChild,te=A.nextSibling,j=te.firstChild,M=te.nextSibling,N=M.nextSibling,P=N.firstChild,F=N.nextSibling,I=F.firstChild,L=F.nextSibling,ne=L.firstChild.nextSibling.nextSibling.nextSibling,re=ne.nextSibling,ie=L.nextSibling,ae=ie.firstChild,oe=ie.nextSibling,se=oe.firstChild,ce=oe.nextSibling,le=ce.firstChild,ue=le.nextSibling,R=ue.nextSibling.firstChild,de=R.nextSibling,fe=de.nextSibling,z=fe.nextSibling,pe=z.nextSibling,me=pe.nextSibling,he=me.nextSibling,ge=he.nextSibling,_e=ge.nextSibling,et=_e.nextSibling,tt=et.nextSibling,nt=tt.nextSibling,rt=ce.nextSibling,it=rt.firstChild,at=rt.nextSibling,ot=at.firstChild,st=at.nextSibling,ct=st.firstChild,lt=ct.nextSibling,ut=st.nextSibling,dt=ut.firstChild,ft=ut.nextSibling,pt=ft.firstChild,mt=ft.nextSibling,B=mt.firstChild,ht=B.nextSibling,gt=ht.nextSibling,_t=gt.nextSibling,en=_t.nextSibling,tn=en.nextSibling,V=tn.nextSibling,nn=V.nextSibling,rn=nn.nextSibling,an=rn.nextSibling,H=an.nextSibling,on=H.nextSibling,sn=on.nextSibling,cn=sn.nextSibling,ln=cn.nextSibling,un=ln.nextSibling,dn=un.nextSibling,fn=dn.nextSibling;return c(n,`id`,`a-${e}`),c(r,`fill`,`url(#a-${e})`),c(a,`id`,`am-${e}`),c(o,`id`,`b-${e}`),c(s,`filter`,`url(#am-${e})`),c(l,`mask`,`url(#b-${e})`),c(d,`id`,`ah-${e}`),c(f,`id`,`k-${e}`),c(p,`filter`,`url(#ah-${e})`),c(m,`mask`,`url(#k-${e})`),c(g,`id`,`ae-${e}`),c(_,`id`,`j-${e}`),c(v,`filter`,`url(#ae-${e})`),c(y,`mask`,`url(#j-${e})`),c(x,`id`,`ai-${e}`),c(S,`id`,`i-${e}`),c(C,`filter`,`url(#ai-${e})`),c(w,`mask`,`url(#i-${e})`),c(E,`id`,`aj-${e}`),c(D,`id`,`h-${e}`),c(O,`filter`,`url(#aj-${e})`),c(k,`mask`,`url(#h-${e})`),c(ee,`id`,`ag-${e}`),c(te,`id`,`g-${e}`),c(j,`filter`,`url(#ag-${e})`),c(M,`mask`,`url(#g-${e})`),c(P,`id`,`af-${e}`),c(F,`id`,`f-${e}`),c(I,`filter`,`url(#af-${e})`),c(L,`mask`,`url(#f-${e})`),c(ne,`id`,`m-${e}`),c(re,`fill`,`url(#m-${e})`),c(ae,`id`,`ak-${e}`),c(oe,`id`,`e-${e}`),c(se,`filter`,`url(#ak-${e})`),c(ce,`mask`,`url(#e-${e})`),c(le,`id`,`n-${e}`),c(ue,`fill`,`url(#n-${e})`),c(R,`id`,`r-${e}`),c(de,`fill`,`url(#r-${e})`),c(fe,`id`,`s-${e}`),c(z,`fill`,`url(#s-${e})`),c(pe,`id`,`q-${e}`),c(me,`fill`,`url(#q-${e})`),c(he,`id`,`p-${e}`),c(ge,`fill`,`url(#p-${e})`),c(_e,`id`,`o-${e}`),c(et,`fill`,`url(#o-${e})`),c(tt,`id`,`l-${e}`),c(nt,`fill`,`url(#l-${e})`),c(it,`id`,`al-${e}`),c(at,`id`,`d-${e}`),c(ot,`filter`,`url(#al-${e})`),c(st,`mask`,`url(#d-${e})`),c(ct,`id`,`u-${e}`),c(lt,`fill`,`url(#u-${e})`),c(dt,`id`,`ad-${e}`),c(ft,`id`,`c-${e}`),c(pt,`filter`,`url(#ad-${e})`),c(mt,`mask`,`url(#c-${e})`),c(B,`id`,`t-${e}`),c(ht,`fill`,`url(#t-${e})`),c(gt,`id`,`v-${e}`),c(_t,`stroke`,`url(#v-${e})`),c(en,`id`,`aa-${e}`),c(tn,`stroke`,`url(#aa-${e})`),c(V,`id`,`w-${e}`),c(nn,`stroke`,`url(#w-${e})`),c(rn,`id`,`ac-${e}`),c(an,`stroke`,`url(#ac-${e})`),c(H,`id`,`ab-${e}`),c(on,`stroke`,`url(#ab-${e})`),c(sn,`id`,`y-${e}`),c(cn,`stroke`,`url(#y-${e})`),c(ln,`id`,`x-${e}`),c(un,`stroke`,`url(#x-${e})`),c(dn,`id`,`z-${e}`),c(fn,`stroke`,`url(#z-${e})`),t})()}var ly=e(`<span><svg width=16 height=16 viewBox="0 0 16 16"fill=none xmlns=http://www.w3.org/2000/svg><path d="M6 12L10 8L6 4"stroke-width=2 stroke-linecap=round stroke-linejoin=round>`),uy=e(`<button title="Copy object to clipboard">`),dy=e(`<button title="Remove all items"aria-label="Remove all items">`),fy=e(`<button title="Delete item"aria-label="Delete item">`),py=e(`<button title="Toggle value"aria-label="Toggle value">`),my=e(`<button title="Bulk Edit Data"aria-label="Bulk Edit Data">`),hy=e(`<div>`),gy=e(`<div><button> <span></span> <span> `),_y=e(`<input>`),e2=e(`<span>`),t2=e(`<div><label>:`),n2=e(`<div><div><button> [<!>...<!>]`),r2=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?f2(n):d2(n));return(()=>{var t=ly();return P(()=>I(t,W(r().expander,n`
          transform: rotate(${e.expanded?90:0}deg);
        `,e.expanded&&n`
            & svg {
              top: -1px;
            }
          `))),t})()},i2=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?f2(n):d2(n)),[i,a]=A(`NoCopy`);return(()=>{var n=uy();return te(n,`click`,i()===`NoCopy`?()=>{navigator.clipboard.writeText(y(e.value)).then(()=>{a(`SuccessCopy`),setTimeout(()=>{a(`NoCopy`)},1500)},e=>{a(`ErrorCopy`),setTimeout(()=>{a(`NoCopy`)},1500)})}:void 0,!0),p(n,N(re,{get children(){return[N(O,{get when(){return i()===`NoCopy`},get children(){return N(gv,{})}}),N(O,{get when(){return i()===`SuccessCopy`},get children(){return N(ey,{get theme(){return t()}})}}),N(O,{get when(){return i()===`ErrorCopy`},get children(){return N(ty,{})}})]}})),P(e=>{var t=r().actionButton,a=`${i()===`NoCopy`?`Copy object to clipboard`:i()===`SuccessCopy`?`Object copied to clipboard`:`Error copying object to clipboard`}`;return t!==e.e&&I(n,e.e=t),a!==e.t&&c(n,`aria-label`,e.t=a),e},{e:void 0,t:void 0}),n})()},a2=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?f2(n):d2(n)),i=B().client;return(()=>{var t=dy();return t.$$click=()=>{let t=e.activeQuery.state.data,n=b(t,e.dataPath,[]);i.setQueryData(e.activeQuery.queryKey,n)},p(t,N(ny,{})),P(()=>I(t,r().actionButton)),t})()},o2=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?f2(n):d2(n)),i=B().client;return(()=>{var t=fy();return t.$$click=()=>{let t=e.activeQuery.state.data,n=ue(t,e.dataPath);i.setQueryData(e.activeQuery.queryKey,n)},p(t,N(rv,{})),P(()=>I(t,W(r().actionButton))),t})()},s2=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?f2(n):d2(n)),i=B().client;return(()=>{var a=py();return a.$$click=()=>{let t=e.activeQuery.state.data,n=b(t,e.dataPath,!e.value);i.setQueryData(e.activeQuery.queryKey,n)},p(a,N(ry,{get theme(){return t()},get checked(){return e.value}})),P(()=>I(a,W(r().actionButton,n`
          width: ${Q.size[3.5]};
          height: ${Q.size[3.5]};
        `))),a})()};function c2(e){return Symbol.iterator in e}function l2(e){let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?f2(n):d2(n)),i=B().client,[o,l]=A((e.defaultExpanded||[]).includes(e.label)),[u,d]=A([]),f=L(()=>Array.isArray(e.value)?e.value.map((e,t)=>({label:t.toString(),value:e})):e.value!==null&&typeof e.value==`object`&&c2(e.value)&&typeof e.value[Symbol.iterator]==`function`?e.value instanceof Map?Array.from(e.value,([e,t])=>({label:e,value:t})):Array.from(e.value,(e,t)=>({label:t.toString(),value:e})):typeof e.value==`object`&&e.value!==null?Object.entries(e.value).map(([e,t])=>({label:e,value:t})):[]),m=L(()=>Array.isArray(e.value)?`array`:e.value!==null&&typeof e.value==`object`&&c2(e.value)&&typeof e.value[Symbol.iterator]==`function`?`Iterable`:typeof e.value==`object`&&e.value!==null?`object`:typeof e.value),h=L(()=>function(e,t){let n=0,r=[];for(;n<e.length;)r.push(e.slice(n,n+t)),n+=t;return r}(f(),100)),g=e.dataPath??[],_=C();return(()=>{var t=hy();return p(t,N(F,{get when(){return h().length},get children(){return[(()=>{var t=gy(),n=t.firstChild,i=n.firstChild,s=i.nextSibling,u=s.nextSibling.nextSibling,d=u.firstChild;return n.$$click=()=>l(e=>!e),p(n,N(r2,{get expanded(){return o()}}),i),p(s,()=>e.label),p(u,()=>String(m()).toLowerCase()===`iterable`?`(Iterable) `:``,d),p(u,()=>f().length,d),p(u,()=>f().length>1?`items`:`item`,null),p(t,N(F,{get when(){return e.editable},get children(){var t=hy();return p(t,N(i2,{get value(){return e.value}}),null),p(t,N(F,{get when(){return M(()=>!!e.itemsDeletable)()&&e.activeQuery!==void 0},get children(){return N(o2,{get activeQuery(){return e.activeQuery},dataPath:g})}}),null),p(t,N(F,{get when(){return M(()=>m()===`array`)()&&e.activeQuery!==void 0},get children(){return N(a2,{get activeQuery(){return e.activeQuery},dataPath:g})}}),null),p(t,N(F,{get when(){return M(()=>!!e.onEdit)()&&!a(e.value).meta},get children(){var t=my();return t.$$click=()=>{e.onEdit?.()},p(t,N(_v,{})),P(()=>I(t,r().actionButton)),t}}),null),P(()=>I(t,r().actions)),t}}),null),P(e=>{var i=r().expanderButtonContainer,a=r().expanderButton,s=o()?`true`:`false`,l=r().info;return i!==e.e&&I(t,e.e=i),a!==e.t&&I(n,e.t=a),s!==e.a&&c(n,`aria-expanded`,e.a=s),l!==e.o&&I(u,e.o=l),e},{e:void 0,t:void 0,a:void 0,o:void 0}),t})(),N(F,{get when(){return o()},get children(){return[N(F,{get when(){return h().length===1},get children(){var t=hy();return p(t,N(gr,{get each(){return f()},by:e=>e.label,children:t=>N(l2,{get defaultExpanded(){return e.defaultExpanded},get label(){return t().label},get value(){return t().value},get editable(){return e.editable},get dataPath(){return[...g,t().label]},get activeQuery(){return e.activeQuery},get itemsDeletable(){return m()===`array`||m()===`Iterable`||m()===`object`}})})),P(()=>I(t,r().subEntry)),t}}),N(F,{get when(){return h().length>1},get children(){var t=hy();return p(t,N(s,{get each(){return h()},children:(t,n)=>(()=>{var i=n2(),a=i.firstChild,o=a.firstChild,s=o.firstChild,c=s.nextSibling,l=c.nextSibling.nextSibling;return l.nextSibling,o.$$click=()=>d(e=>e.includes(n)?e.filter(e=>e!==n):[...e,n]),p(o,N(r2,{get expanded(){return u().includes(n)}}),s),p(o,n*100,c),p(o,n*100+100-1,l),p(a,N(F,{get when(){return u().includes(n)},get children(){var n=hy();return p(n,N(gr,{get each(){return t()},by:e=>e.label,children:t=>N(l2,{get defaultExpanded(){return e.defaultExpanded},get label(){return t().label},get value(){return t().value},get editable(){return e.editable},get dataPath(){return[...g,t().label]},get activeQuery(){return e.activeQuery}})})),P(()=>I(n,r().subEntry)),n}}),null),P(e=>{var t=r().entry,n=r().expanderButton;return t!==e.e&&I(a,e.e=t),n!==e.t&&I(o,e.t=n),e},{e:void 0,t:void 0}),i})()})),P(()=>I(t,r().subEntry)),t}})]}})]}}),null),p(t,N(F,{get when(){return h().length===0},get children(){var t=t2(),n=t.firstChild,a=n.firstChild;return c(n,`for`,_),p(n,()=>e.label,a),p(t,N(F,{get when(){return M(()=>!!(e.editable&&e.activeQuery!==void 0))()&&(m()===`string`||m()===`number`||m()===`boolean`)},get fallback(){return(()=>{var t=e2();return p(t,()=>T(e.value)),P(()=>I(t,r().value)),t})()},get children(){return[N(F,{get when(){return M(()=>!!(e.editable&&e.activeQuery!==void 0))()&&(m()===`string`||m()===`number`)},get children(){var t=_y();return t.addEventListener(`change`,t=>{let n=e.activeQuery.state.data,r=b(n,g,m()===`number`?t.target.valueAsNumber:t.target.value);i.setQueryData(e.activeQuery.queryKey,r)}),c(t,`id`,_),P(e=>{var n=m()===`number`?`number`:`text`,i=W(r().value,r().editableInput);return n!==e.e&&c(t,`type`,e.e=n),i!==e.t&&I(t,e.t=i),e},{e:void 0,t:void 0}),P(()=>t.value=e.value),t}}),N(F,{get when(){return m()===`boolean`},get children(){var t=e2();return p(t,N(s2,{get activeQuery(){return e.activeQuery},dataPath:g,get value(){return e.value}}),null),p(t,()=>T(e.value),null),P(()=>I(t,W(r().value,r().actions,r().editableInput))),t}})]}}),null),p(t,N(F,{get when(){return M(()=>!!(e.editable&&e.itemsDeletable))()&&e.activeQuery!==void 0},get children(){return N(o2,{get activeQuery(){return e.activeQuery},dataPath:g})}}),null),P(e=>{var i=r().row,a=r().label;return i!==e.e&&I(t,e.e=i),a!==e.t&&I(n,e.t=a),e},{e:void 0,t:void 0}),t}}),null),P(()=>I(t,r().entry)),t})()}var u2=(e,t)=>{let{colors:n,font:r,size:i,border:a}=Q,o=(t,n)=>e===`light`?t:n;return{entry:t`
      & * {
        font-size: ${r.size.xs};
        font-family:
          ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
          'Liberation Mono', 'Courier New', monospace;
      }
      position: relative;
      outline: none;
      word-break: break-word;
    `,subEntry:t`
      margin: 0 0 0 0.5em;
      padding-left: 0.75em;
      border-left: 2px solid ${o(n.gray[300],n.darkGray[400])};
      /* outline: 1px solid ${n.teal[400]}; */
    `,expander:t`
      & path {
        stroke: ${n.gray[400]};
      }
      & svg {
        width: ${i[3]};
        height: ${i[3]};
      }
      display: inline-flex;
      align-items: center;
      transition: all 0.1s ease;
      /* outline: 1px solid ${n.blue[400]}; */
    `,expanderButtonContainer:t`
      display: flex;
      align-items: center;
      line-height: ${i[4]};
      min-height: ${i[4]};
      gap: ${i[2]};
    `,expanderButton:t`
      cursor: pointer;
      color: inherit;
      font: inherit;
      outline: inherit;
      height: ${i[5]};
      background: transparent;
      border: none;
      padding: 0;
      display: inline-flex;
      align-items: center;
      gap: ${i[1]};
      position: relative;
      /* outline: 1px solid ${n.green[400]}; */

      &:focus-visible {
        border-radius: ${a.radius.xs};
        outline: 2px solid ${n.blue[800]};
      }

      & svg {
        position: relative;
        left: 1px;
      }
    `,info:t`
      color: ${o(n.gray[500],n.gray[500])};
      font-size: ${r.size.xs};
      margin-left: ${i[1]};
      /* outline: 1px solid ${n.yellow[400]}; */
    `,label:t`
      color: ${o(n.gray[700],n.gray[300])};
      white-space: nowrap;
    `,value:t`
      color: ${o(n.purple[600],n.purple[400])};
      flex-grow: 1;
    `,actions:t`
      display: inline-flex;
      gap: ${i[2]};
      align-items: center;
    `,row:t`
      display: inline-flex;
      gap: ${i[2]};
      width: 100%;
      margin: ${i[.25]} 0px;
      line-height: ${i[4.5]};
      align-items: center;
    `,editableInput:t`
      border: none;
      padding: ${i[.5]} ${i[1]} ${i[.5]} ${i[1.5]};
      flex-grow: 1;
      border-radius: ${a.radius.xs};
      background-color: ${o(n.gray[200],n.darkGray[500])};

      &:hover {
        background-color: ${o(n.gray[300],n.darkGray[600])};
      }
    `,actionButton:t`
      background-color: transparent;
      color: ${o(n.gray[500],n.gray[500])};
      border: none;
      display: inline-flex;
      padding: 0px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      width: ${i[3]};
      height: ${i[3]};
      position: relative;
      z-index: 1;

      &:hover svg {
        color: ${o(n.gray[600],n.gray[400])};
      }

      &:focus-visible {
        border-radius: ${a.radius.xs};
        outline: 2px solid ${n.blue[800]};
        outline-offset: 2px;
      }
    `}},d2=e=>u2(`light`,e),f2=e=>u2(`dark`,e);se([`click`]);var p2=e(`<div><div aria-hidden=true></div><button type=button aria-label="Open Tanstack query devtools"class=tsqd-open-btn>`),m2=e(`<div>`),h2=e(`<div style=--tsqd-font-size:16px;max-height:100vh;height:100vh;width:100vw>`),g2=e(`<div style=--tsqd-font-size:16px>`),_2=e(`<aside aria-label="Tanstack query devtools"><div role=separator aria-label="Resize devtools panel"tabindex=0></div><button aria-label="Close tanstack query devtools">`),e4=e(`<select name=tsqd-queries-filter-sort aria-label="Sort queries by">`),t4=e(`<select name=tsqd-mutations-filter-sort aria-label="Sort mutations by">`),n4=e(`<span>Asc`),r4=e(`<span>Desc`),i4=e(`<button aria-label="Open in picture-in-picture mode"title="Open in picture-in-picture mode">`),a4=e(`<div>Settings`),o4=e(`<span>Position`),s4=e(`<span>Top`),c4=e(`<span>Bottom`),l4=e(`<span>Left`),u4=e(`<span>Right`),d4=e(`<span>Theme`),f4=e(`<span>Light`),p4=e(`<span>Dark`),m4=e(`<span>System`),h4=e(`<span>Disabled Queries`),g4=e(`<span>Show`),_4=e(`<span>Hide`),e3=e(`<div><div class=tsqd-queries-container>`),t3=e(`<div><div class=tsqd-mutations-container>`),n3=e(`<div><div><div><button aria-label="Close Tanstack query devtools"><span>TANSTACK</span><span> v</span></button></div></div><div><div><div><input aria-label="Filter queries by query key"type=text placeholder=Filter name=tsqd-query-filter-input></div><div></div><button class=tsqd-query-filter-sort-order-btn></button></div><div><button aria-label="Clear query cache"></button><button>`),r3=e(`<option>Sort by `),i3=e(`<div class=tsqd-query-disabled-indicator aria-hidden=true>disabled`),a3=e(`<div class=tsqd-query-static-indicator aria-hidden=true>static`),o3=e(`<button><div></div><code class=tsqd-query-hash>`),s3=e(`<div role=tooltip id=tsqd-status-tooltip>`),c3=e(`<span>`),l3=e(`<button><span aria-hidden=true></span><span>`),u3=e(`<button><span aria-hidden=true></span> Error`),d3=e(`<div><span aria-hidden=true></span>Trigger Error<select aria-label="Select error type to trigger"><option value disabled selected>`),f3=e(`<div class="tsqd-query-details-explorer-container tsqd-query-details-data-explorer">`),p3=e(`<form><textarea name=data aria-label="Edit query data as JSON"></textarea><div><span></span><div><button type=button>Cancel</button><button>Save`),m3=e(`<div><div role=heading aria-level=2>Query Details</div><div><div class=tsqd-query-details-summary><pre><code></code></pre><span role=status aria-live=polite></span></div><div class=tsqd-query-details-observers-count><span>Observers:</span><span></span></div><div class=tsqd-query-details-last-updated><span>Last Updated:</span><span></span></div></div><div role=heading aria-level=2>Actions</div><div><button><span aria-hidden=true></span>Refetch</button><button><span aria-hidden=true></span>Invalidate</button><button><span aria-hidden=true></span>Reset</button><button><span aria-hidden=true></span>Remove</button><button><span aria-hidden=true></span> Loading</button></div><div role=heading aria-level=2>Data </div><div role=heading aria-level=2>Query Explorer</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer">`),h3=e(`<option>`),g3=e(`<div><div role=heading aria-level=2>Mutation Details</div><div><div class=tsqd-query-details-summary><pre><code></code></pre><span role=status aria-live=polite></span></div><div class=tsqd-query-details-last-updated><span>Submitted At:</span><span></span></div></div><div role=heading aria-level=2>Variables Details</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer"></div><div role=heading aria-level=2>Context Details</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer"></div><div role=heading aria-level=2>Data Explorer</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer"></div><div role=heading aria-level=2>Mutations Explorer</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer">`),[_3,e6]=A(null),[t6,n6]=A(null),[r6,i6]=A(0),[a6,o6]=A(!1),s6=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?ub(n):lb(n)),i=L(()=>B().onlineManager);m(()=>{let e=i().subscribe(e=>{o6(!e)});f(()=>{e()})});let a=en(),s=L(()=>B().buttonPosition||it),c=L(()=>e.localStore.open===`true`?!0:e.localStore.open===`false`?!1:B().initialIsOpen||st),l=L(()=>e.localStore.position||B().position||at),u;k(()=>{let t=u.parentElement,n=e.localStore.height||ct,r=e.localStore.width||ut,i=l();t.style.setProperty(`--tsqd-panel-height`,`${i===`top`?`-`:``}${n}px`),t.style.setProperty(`--tsqd-panel-width`,`${i===`left`?`-`:``}${r}px`)}),m(()=>{let e=()=>{let e=u.parentElement,t=getComputedStyle(e).fontSize;e.style.setProperty(`--tsqd-font-size`,t)};e(),window.addEventListener(`focus`,e),f(()=>{window.removeEventListener(`focus`,e)})});let d=L(()=>e.localStore.pip_open??`false`);return[N(F,{get when(){return M(()=>!!a().pipWindow)()&&d()==`true`},get children(){return N(ae,{get mount(){return a().pipWindow?.document.body},get children(){return N(c6,{get children(){return N(d6,e)}})}})}}),(()=>{var t=m2(),i=u;return typeof i==`function`?o(i,t):u=t,p(t,N(fr,{name:`tsqd-panel-transition`,get children(){return N(F,{get when(){return M(()=>!(!c()||a().pipWindow))()&&d()==`false`},get children(){return N(u6,{get localStore(){return e.localStore},get setLocalStore(){return e.setLocalStore}})}})}}),null),p(t,N(fr,{name:`tsqd-button-transition`,get children(){return N(F,{get when(){return!c()},get children(){var t=p2(),n=t.firstChild,i=n.nextSibling;return p(n,N(cy,{})),i.$$click=()=>e.setLocalStore(`open`,`true`),p(i,N(cy,{})),P(()=>I(t,W(r().devtoolsBtn,r()[`devtoolsBtn-position-${s()}`],`tsqd-open-btn-container`))),t}})}}),null),P(()=>I(t,W(n`
            & .tsqd-panel-transition-exit-active,
            & .tsqd-panel-transition-enter-active {
              transition:
                opacity 0.3s,
                transform 0.3s;
            }

            & .tsqd-panel-transition-exit-to,
            & .tsqd-panel-transition-enter {
              ${l()===`top`||l()===`bottom`?`transform: translateY(var(--tsqd-panel-height));`:`transform: translateX(var(--tsqd-panel-width));`}
            }

            & .tsqd-button-transition-exit-active,
            & .tsqd-button-transition-enter-active {
              transition:
                opacity 0.3s,
                transform 0.3s;
              opacity: 1;
            }

            & .tsqd-button-transition-exit-to,
            & .tsqd-button-transition-enter {
              transform: ${s()===`relative`?`none;`:s()===`top-left`?`translateX(-72px);`:s()===`top-right`?`translateX(72px);`:`translateY(72px);`};
              opacity: 0;
            }
          `,`tsqd-transitions-container`))),t})()]},c6=e=>{let t=en(),n=V(),r=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,i=L(()=>n()===`dark`?ub(r):lb(r)),a=()=>{let{colors:e}=Q,t=(e,t)=>n()===`dark`?t:e;return r6()<nt?r`
        flex-direction: column;
        background-color: ${t(e.gray[300],e.gray[600])};
      `:r`
      flex-direction: row;
      background-color: ${t(e.gray[200],e.darkGray[900])};
    `};return k(()=>{let e=t().pipWindow,n=()=>{e&&i6(e.innerWidth)};e&&(e.addEventListener(`resize`,n),n()),f(()=>{e&&e.removeEventListener(`resize`,n)})}),(()=>{var t=h2();return p(t,()=>e.children),P(()=>I(t,W(i().panel,a(),{[r`
            min-width: min-content;
          `]:r6()<rt},`tsqd-main-panel`))),t})()},l6=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?ub(n):lb(n)),i;m(()=>{_r(i,({width:e},t)=>{t===i&&i6(e)})});let a=()=>{let{colors:e}=Q,r=(e,n)=>t()===`dark`?n:e;return r6()<nt?n`
        flex-direction: column;
        background-color: ${r(e.gray[300],e.gray[600])};
      `:n`
      flex-direction: row;
      background-color: ${r(e.gray[200],e.darkGray[900])};
    `};return(()=>{var t=g2(),s=i;return typeof s==`function`?o(s,t):i=t,p(t,()=>e.children),P(()=>I(t,W(r().parentPanel,a(),{[n`
            min-width: min-content;
          `]:r6()<rt},`tsqd-main-panel`))),t})()},u6=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?ub(n):lb(n)),i;m(()=>{i.focus()});let[a,s]=A(!1),l=L(()=>e.localStore.position||B().position||at),d=t=>{let n=t.currentTarget.parentElement;if(!n)return;s(!0);let{height:r,width:i}=n.getBoundingClientRect(),o=t.clientX,c=t.clientY,u=0,d=E(3.5),f=E(12),p=t=>{if(t.preventDefault(),l()===`left`||l()===`right`){let r=l()===`right`?o-t.clientX:t.clientX-o;(u=Math.round(i+r))<f&&(u=f),e.setLocalStore(`width`,String(Math.round(u)));let a=n.getBoundingClientRect().width;Number(e.localStore.width)<a&&e.setLocalStore(`width`,String(a))}else{let n=l()===`bottom`?c-t.clientY:t.clientY-c;(u=Math.round(r+n))<d&&(u=d,e6(null)),e.setLocalStore(`height`,String(Math.round(u)))}},m=()=>{a()&&s(!1),document.removeEventListener(`mousemove`,p,!1),document.removeEventListener(`mouseup`,m,!1)};document.addEventListener(`mousemove`,p,!1),document.addEventListener(`mouseup`,m,!1)},h;m(()=>{_r(h,({width:e},t)=>{t===h&&i6(e)})}),k(()=>{let t=h.parentElement?.parentElement?.parentElement;if(!t)return;let n=e.localStore.position||at,r=ot(`padding`,n),i=e.localStore.position===`left`||e.localStore.position===`right`,a=(({padding:e,paddingTop:t,paddingBottom:n,paddingLeft:r,paddingRight:i})=>({padding:e,paddingTop:t,paddingBottom:n,paddingLeft:r,paddingRight:i}))(t.style);t.style[r]=`${i?e.localStore.width:e.localStore.height}px`,f(()=>{Object.entries(a).forEach(([e,n])=>{t.style[e]=n})})});let g=()=>{let{colors:e}=Q,r=(e,n)=>t()===`dark`?n:e;return r6()<nt?n`
        flex-direction: column;
        background-color: ${r(e.gray[300],e.gray[600])};
      `:n`
      flex-direction: row;
      background-color: ${r(e.gray[200],e.darkGray[900])};
    `};return(()=>{var t=_2(),a=t.firstChild,s=a.nextSibling,f=h;typeof f==`function`?o(f,t):h=t,a.$$keydown=t=>{let n=E(3.5),r=E(12);if(l()===`top`||l()===`bottom`){if(t.key===`ArrowUp`||t.key===`ArrowDown`){t.preventDefault();let r=Number(e.localStore.height||ct),i=l()===`bottom`?t.key===`ArrowUp`?10:-10:t.key===`ArrowDown`?10:-10,a=Math.max(n,r+i);e.setLocalStore(`height`,String(a))}}else if(t.key===`ArrowLeft`||t.key===`ArrowRight`){t.preventDefault();let n=Number(e.localStore.width||ut),i=l()===`right`?t.key===`ArrowLeft`?10:-10:t.key===`ArrowRight`?10:-10,a=Math.max(r,n+i);e.setLocalStore(`width`,String(a))}},a.$$mousedown=d,s.$$click=()=>e.setLocalStore(`open`,`false`);var m=i;return typeof m==`function`?o(m,s):i=s,p(s,N(iv,{})),p(t,N(d6,e),null),P(i=>{var o=W(r().panel,r()[`panel-position-${l()}`],g(),{[n`
            min-width: min-content;
          `]:r6()<rt&&(l()===`right`||l()===`left`)},`tsqd-main-panel`),d=l()===`bottom`||l()===`top`?`${e.localStore.height||ct}px`:`auto`,f=l()===`right`||l()===`left`?`${e.localStore.width||ut}px`:`auto`,p=l()===`top`||l()===`bottom`?`horizontal`:`vertical`,m=l()===`top`||l()===`bottom`?E(3.5):E(12),h=l()===`top`||l()===`bottom`?Number(e.localStore.height||ct):Number(e.localStore.width||ut),_=W(r().dragHandle,r()[`dragHandle-position-${l()}`],`tsqd-drag-handle`),v=W(r().closeBtn,r()[`closeBtn-position-${l()}`],`tsqd-minimize-btn`);return o!==i.e&&I(t,i.e=o),d!==i.t&&u(t,`height`,i.t=d),f!==i.a&&u(t,`width`,i.a=f),p!==i.o&&c(a,`aria-orientation`,i.o=p),m!==i.i&&c(a,`aria-valuemin`,i.i=m),h!==i.n&&c(a,`aria-valuenow`,i.n=h),_!==i.s&&I(a,i.s=_),v!==i.h&&I(s,i.h=v),i},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),t})()},d6=e=>{nb(),ib();let t,n=V(),r=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,i=L(()=>n()===`dark`?ub(r):lb(r)),a=en(),[s,l]=A(`queries`),u=L(()=>e.localStore.sort||dt),f=L(()=>Number(e.localStore.sortOrder)||ft),m=L(()=>e.localStore.mutationSort||pt),h=L(()=>Number(e.localStore.mutationSortOrder)||ft),_=L(()=>g[u()]),v=L(()=>j[m()]),y=L(()=>B().onlineManager),b=L(()=>B().client.getQueryCache()),x=L(()=>B().client.getMutationCache()),S=$(e=>e().getAll().length,!1),C=L(d(()=>[S(),e.localStore.filter,u(),f(),e.localStore.hideDisabledQueries],()=>{let t=b().getAll(),n=e.localStore.filter?t.filter(t=>on(t.queryHash,e.localStore.filter||``).passed):[...t];return e.localStore.hideDisabledQueries===`true`&&(n=n.filter(e=>!e.isDisabled())),_()?n.sort((e,t)=>_()(e,t)*f()):n})),w=ab(e=>e().getAll().length,!1),T=L(d(()=>[w(),e.localStore.mutationFilter,m(),h()],()=>{let t=x().getAll(),n=e.localStore.mutationFilter?t.filter(t=>on(`${t.options.mutationKey?JSON.stringify(t.options.mutationKey)+` - `:``}${new Date(t.state.submittedAt).toLocaleString()}`,e.localStore.mutationFilter||``).passed):[...t];return v()?n.sort((e,t)=>v()(e,t)*h()):n})),E=t=>{e.setLocalStore(`position`,t)},D=e=>{let n=getComputedStyle(t).getPropertyValue(`--tsqd-font-size`);e.style.setProperty(`--tsqd-font-size`,n)};return[(()=>{var n=n3(),d=n.firstChild,_=d.firstChild,v=_.firstChild,S=v.firstChild,w=S.nextSibling,O=w.firstChild,k=d.nextSibling,A=k.firstChild,ee=A.firstChild,te=ee.firstChild,L=ee.nextSibling,ne=L.nextSibling,re=A.nextSibling,ie=re.firstChild,ae=ie.nextSibling,oe=t;return typeof oe==`function`?o(oe,n):t=n,v.$$click=()=>{!a().pipWindow&&!e.showPanelViewOnly?e.setLocalStore(`open`,`false`):e.onClose&&e.onClose()},p(w,()=>B().queryFlavor,O),p(w,()=>B().version,null),p(_,N(lh.Root,{get class(){return W(i().viewToggle)},get value(){return s()},"aria-label":`Toggle between queries and mutations view`,onChange:e=>{l(e),e6(null),n6(null)},get children(){return[N(lh.Item,{value:`queries`,class:`tsqd-radio-toggle`,get children(){return[N(lh.ItemInput,{}),N(lh.ItemControl,{get children(){return N(lh.ItemIndicator,{})}}),N(lh.ItemLabel,{title:`Toggle Queries View`,children:`Queries`})]}}),N(lh.Item,{value:`mutations`,class:`tsqd-radio-toggle`,get children(){return[N(lh.ItemInput,{}),N(lh.ItemControl,{get children(){return N(lh.ItemIndicator,{})}}),N(lh.ItemLabel,{title:`Toggle Mutations View`,children:`Mutations`})]}})]}}),null),p(d,N(F,{get when(){return s()===`queries`},get children(){return N(m6,{})}}),null),p(d,N(F,{get when(){return s()===`mutations`},get children(){return N(h6,{})}}),null),p(ee,N(nv,{}),te),te.$$input=t=>{s()===`queries`?e.setLocalStore(`filter`,t.currentTarget.value):e.setLocalStore(`mutationFilter`,t.currentTarget.value)},p(L,N(F,{get when(){return s()===`queries`},get children(){var t=e4();return t.addEventListener(`change`,t=>{e.setLocalStore(`sort`,t.currentTarget.value)}),p(t,()=>Object.keys(g).map(e=>(()=>{var t=r3();return t.firstChild,t.value=e,p(t,e,null),t})())),P(()=>t.value=u()),t}}),null),p(L,N(F,{get when(){return s()===`mutations`},get children(){var t=t4();return t.addEventListener(`change`,t=>{e.setLocalStore(`mutationSort`,t.currentTarget.value)}),p(t,()=>Object.keys(j).map(e=>(()=>{var t=r3();return t.firstChild,t.value=e,p(t,e,null),t})())),P(()=>t.value=m()),t}}),null),p(L,N(iv,{}),null),ne.$$click=()=>{s()===`queries`?e.setLocalStore(`sortOrder`,String(f()*-1)):e.setLocalStore(`mutationSortOrder`,String(h()*-1))},p(ne,N(F,{get when(){return(s()===`queries`?f():h())===1},get children(){return[n4(),N(av,{})]}}),null),p(ne,N(F,{get when(){return(s()===`queries`?f():h())===-1},get children(){return[r4(),N(ov,{})]}}),null),ie.$$click=()=>{s()===`queries`?(sb({type:`CLEAR_QUERY_CACHE`}),b().clear()):(sb({type:`CLEAR_MUTATION_CACHE`}),x().clear())},p(ie,N(rv,{})),ae.$$click=()=>{y().setOnline(!y().isOnline())},p(ae,(()=>{var e=M(()=>!!a6());return()=>e()?N(pv,{}):N(fv,{})})()),p(re,N(F,{get when(){return M(()=>!a().pipWindow)()&&!a().disabled},get children(){var t=i4();return t.$$click=()=>{a().requestPipWindow(Number(window.innerWidth),Number(e.localStore.height??500))},p(t,N(hv,{})),P(()=>I(t,W(i().actionsBtn,`tsqd-actions-btn`,`tsqd-action-open-pip`))),t}}),null),p(re,N(Z.Root,{gutter:4,get children(){return[N(Z.Trigger,{get class(){return W(i().actionsBtn,`tsqd-actions-btn`,`tsqd-action-settings`)},"aria-label":`Open settings menu`,title:`Open settings menu`,get children(){return N(mv,{})}}),N(Z.Portal,{ref:e=>D(e),get mount(){return M(()=>!!a().pipWindow)()?a().pipWindow.document.body:document.body},get children(){return N(Z.Content,{get class(){return W(i().settingsMenu,`tsqd-settings-menu`)},get children(){return[(()=>{var e=a4();return P(()=>I(e,W(i().settingsMenuHeader,`tsqd-settings-menu-header`))),e})(),N(F,{get when(){return!e.showPanelViewOnly},get children(){return N(Z.Sub,{overlap:!0,gutter:8,shift:-4,get children(){return[N(Z.SubTrigger,{get class(){return W(i().settingsSubTrigger,`tsqd-settings-menu-sub-trigger`,`tsqd-settings-menu-sub-trigger-position`)},get children(){return[o4(),N(iv,{})]}}),N(Z.Portal,{ref:e=>D(e),get mount(){return M(()=>!!a().pipWindow)()?a().pipWindow.document.body:document.body},get children(){return N(Z.SubContent,{get class(){return W(i().settingsMenu,`tsqd-settings-submenu`)},get children(){return N(Z.RadioGroup,{"aria-label":`Position settings`,get value(){return e.localStore.position},onChange:e=>E(e),get children(){return[N(Z.RadioItem,{value:`top`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-top`)},get children(){return[s4(),N(av,{})]}}),N(Z.RadioItem,{value:`bottom`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-bottom`)},get children(){return[c4(),N(ov,{})]}}),N(Z.RadioItem,{value:`left`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-left`)},get children(){return[l4(),N(sv,{})]}}),N(Z.RadioItem,{value:`right`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-right`)},get children(){return[u4(),N(cv,{})]}})]}})}})}})]}})}}),N(Z.Sub,{overlap:!0,gutter:8,shift:-4,get children(){return[N(Z.SubTrigger,{get class(){return W(i().settingsSubTrigger,`tsqd-settings-menu-sub-trigger`,`tsqd-settings-menu-sub-trigger-position`)},get children(){return[d4(),N(iv,{})]}}),N(Z.Portal,{ref:e=>D(e),get mount(){return M(()=>!!a().pipWindow)()?a().pipWindow.document.body:document.body},get children(){return N(Z.SubContent,{get class(){return W(i().settingsMenu,`tsqd-settings-submenu`)},get children(){return N(Z.RadioGroup,{get value(){return e.localStore.theme_preference},onChange:t=>{e.setLocalStore(`theme_preference`,t)},"aria-label":`Theme preference`,get children(){return[N(Z.RadioItem,{value:`light`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-top`)},get children(){return[f4(),N(lv,{})]}}),N(Z.RadioItem,{value:`dark`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-bottom`)},get children(){return[p4(),N(uv,{})]}}),N(Z.RadioItem,{value:`system`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-left`)},get children(){return[m4(),N(dv,{})]}})]}})}})}})]}}),N(Z.Sub,{overlap:!0,gutter:8,shift:-4,get children(){return[N(Z.SubTrigger,{get class(){return W(i().settingsSubTrigger,`tsqd-settings-menu-sub-trigger`,`tsqd-settings-menu-sub-trigger-disabled-queries`)},get children(){return[h4(),N(iv,{})]}}),N(Z.Portal,{ref:e=>D(e),get mount(){return M(()=>!!a().pipWindow)()?a().pipWindow.document.body:document.body},get children(){return N(Z.SubContent,{get class(){return W(i().settingsMenu,`tsqd-settings-submenu`)},get children(){return N(Z.RadioGroup,{get value(){return e.localStore.hideDisabledQueries},"aria-label":`Hide disabled queries setting`,onChange:t=>e.setLocalStore(`hideDisabledQueries`,t),get children(){return[N(Z.RadioItem,{value:`false`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-show`)},get children(){return[g4(),N(F,{get when(){return e.localStore.hideDisabledQueries!==`true`},get children(){return N(iy,{})}})]}}),N(Z.RadioItem,{value:`true`,get class(){return W(i().settingsSubButton,`tsqd-settings-menu-position-btn`,`tsqd-settings-menu-position-btn-hide`)},get children(){return[_4(),N(F,{get when(){return e.localStore.hideDisabledQueries===`true`},get children(){return N(iy,{})}})]}})]}})}})}})]}})]}})}})]}}),null),p(n,N(F,{get when(){return s()===`queries`},get children(){var e=e3(),t=e.firstChild;return p(t,N(gr,{by:e=>e.queryHash,get each(){return C()},children:e=>N(f6,{get query(){return e()}})})),P(()=>I(e,W(i().overflowQueryContainer,`tsqd-queries-overflow-container`))),e}}),null),p(n,N(F,{get when(){return s()===`mutations`},get children(){var e=t3(),t=e.firstChild;return p(t,N(gr,{by:e=>e.mutationId,get each(){return T()},children:e=>N(p6,{get mutation(){return e()}})})),P(()=>I(e,W(i().overflowQueryContainer,`tsqd-mutations-overflow-container`))),e}}),null),P(e=>{var t=W(i().queriesContainer,r6()<nt&&(_3()||t6())&&r`
              height: 50%;
              max-height: 50%;
            `,r6()<nt&&!(_3()||t6())&&r`
              height: 100%;
              max-height: 100%;
            `,`tsqd-queries-container`),a=W(i().row,`tsqd-header`),o=i().logoAndToggleContainer,l=W(i().logo,`tsqd-text-logo-container`),u=W(i().tanstackLogo,`tsqd-text-logo-tanstack`),p=W(i().queryFlavorLogo,`tsqd-text-logo-query-flavor`),m=W(i().row,`tsqd-filters-actions-container`),g=W(i().filtersContainer,`tsqd-filters-container`),y=W(i().filterInput,`tsqd-query-filter-textfield-container`),b=W(`tsqd-query-filter-textfield`),x=W(i().filterSelect,`tsqd-query-filter-sort-container`),C=`Sort order ${(s()===`queries`?f():h())===-1?`descending`:`ascending`}`,T=(s()===`queries`?f():h())===-1,E=W(i().actionsContainer,`tsqd-actions-container`),D=W(i().actionsBtn,`tsqd-actions-btn`,`tsqd-action-clear-cache`),O=`Clear ${s()} cache`,j=W(i().actionsBtn,a6()&&i().actionsBtnOffline,`tsqd-actions-btn`,`tsqd-action-mock-offline-behavior`),M=`${a6()?`Unset offline mocking behavior`:`Mock offline behavior`}`,N=a6(),P=`${a6()?`Unset offline mocking behavior`:`Mock offline behavior`}`;return t!==e.e&&I(n,e.e=t),a!==e.t&&I(d,e.t=a),o!==e.a&&I(_,e.a=o),l!==e.o&&I(v,e.o=l),u!==e.i&&I(S,e.i=u),p!==e.n&&I(w,e.n=p),m!==e.s&&I(k,e.s=m),g!==e.h&&I(A,e.h=g),y!==e.r&&I(ee,e.r=y),b!==e.d&&I(te,e.d=b),x!==e.l&&I(L,e.l=x),C!==e.u&&c(ne,`aria-label`,e.u=C),T!==e.c&&c(ne,`aria-pressed`,e.c=T),E!==e.w&&I(re,e.w=E),D!==e.m&&I(ie,e.m=D),O!==e.f&&c(ie,`title`,e.f=O),j!==e.y&&I(ae,e.y=j),M!==e.g&&c(ae,`aria-label`,e.g=M),N!==e.p&&c(ae,`aria-pressed`,e.p=N),P!==e.b&&c(ae,`title`,e.b=P),e},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0,y:void 0,g:void 0,p:void 0,b:void 0}),P(()=>te.value=s()===`queries`?e.localStore.filter||``:e.localStore.mutationFilter||``),n})(),N(F,{get when(){return M(()=>s()===`queries`)()&&_3()},get children(){return N(_6,{})}}),N(F,{get when(){return M(()=>s()===`mutations`)()&&t6()},get children(){return N(eb,{})}})]},f6=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?ub(n):lb(n)),{colors:i,alpha:a}=Q,o=(e,n)=>t()===`dark`?n:e,s=$(t=>t().find({queryKey:e.query.queryKey})?.state,!0,t=>t.query.queryHash===e.query.queryHash),l=$(t=>t().find({queryKey:e.query.queryKey})?.isDisabled()??!1,!0,t=>t.query.queryHash===e.query.queryHash),u=$(t=>t().find({queryKey:e.query.queryKey})?.isStatic()??!1,!0,t=>t.query.queryHash===e.query.queryHash),d=$(t=>t().find({queryKey:e.query.queryKey})?.isStale()??!1,!0,t=>t.query.queryHash===e.query.queryHash),f=$(t=>t().find({queryKey:e.query.queryKey})?.getObserversCount()??0,!0,t=>t.query.queryHash===e.query.queryHash),m=L(()=>ce({queryState:s(),observerCount:f(),isStale:d()}));return N(F,{get when(){return s()},get children(){var t=o3(),s=t.firstChild,d=s.nextSibling;return t.$$click=()=>e6(e.query.queryHash===_3()?null:e.query.queryHash),p(s,f),p(d,()=>e.query.queryHash),p(t,N(F,{get when(){return l()},get children(){return i3()}}),null),p(t,N(F,{get when(){return u()},get children(){return a3()}}),null),P(d=>{var f=W(r().queryRow,_3()===e.query.queryHash&&r().selectedQueryRow,`tsqd-query-row`),p=`Query key ${e.query.queryHash}${l()?`, disabled`:``}${u()?`, static`:``}`,h=W(m()===`gray`?n`
        background-color: ${o(i[m()][200],i[m()][700])};
        color: ${o(i[m()][700],i[m()][300])};
      `:n`
      background-color: ${o(i[m()][200]+a[80],i[m()][900])};
      color: ${o(i[m()][800],i[m()][300])};
    `,`tsqd-query-observer-count`);return f!==d.e&&I(t,d.e=f),p!==d.t&&c(t,`aria-label`,d.t=p),h!==d.a&&I(s,d.a=h),d},{e:void 0,t:void 0,a:void 0}),t}})},p6=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?ub(n):lb(n)),{colors:i,alpha:a}=Q,o=(e,n)=>t()===`dark`?n:e,s=ab(t=>t().getAll().find(t=>t.mutationId===e.mutation.mutationId)?.state),l=ab(t=>{let n=t().getAll().find(t=>t.mutationId===e.mutation.mutationId);return n?n.state.isPaused:!1}),u=ab(t=>{let n=t().getAll().find(t=>t.mutationId===e.mutation.mutationId);return n?n.state.status:`idle`}),d=L(()=>le({isPaused:l(),status:u()}));return N(F,{get when(){return s()},get children(){var t=o3(),s=t.firstChild,l=s.nextSibling;return t.$$click=()=>{n6(e.mutation.mutationId===t6()?null:e.mutation.mutationId)},p(s,N(F,{get when(){return d()===`purple`},get children(){return N(sy,{})}}),null),p(s,N(F,{get when(){return d()===`green`},get children(){return N(iy,{})}}),null),p(s,N(F,{get when(){return d()===`red`},get children(){return N(oy,{})}}),null),p(s,N(F,{get when(){return d()===`yellow`},get children(){return N(ay,{})}}),null),p(l,N(F,{get when(){return e.mutation.options.mutationKey},get children(){return[M(()=>JSON.stringify(e.mutation.options.mutationKey)),` -`,` `]}}),null),p(l,()=>new Date(e.mutation.state.submittedAt).toLocaleString(),null),P(l=>{var u=W(r().queryRow,t6()===e.mutation.mutationId&&r().selectedQueryRow,`tsqd-query-row`),f=`Mutation submitted at ${new Date(e.mutation.state.submittedAt).toLocaleString()}`,p=W(d()===`gray`?n`
        background-color: ${o(i[d()][200],i[d()][700])};
        color: ${o(i[d()][700],i[d()][300])};
      `:n`
      background-color: ${o(i[d()][200]+a[80],i[d()][900])};
      color: ${o(i[d()][800],i[d()][300])};
    `,`tsqd-query-observer-count`);return u!==l.e&&I(t,l.e=u),f!==l.t&&c(t,`aria-label`,l.t=f),p!==l.a&&I(s,l.a=p),l},{e:void 0,t:void 0,a:void 0}),t}})},m6=()=>{let e=$(e=>e().getAll().filter(e=>i(e)===`stale`).length),t=$(e=>e().getAll().filter(e=>i(e)===`fresh`).length),n=$(e=>e().getAll().filter(e=>i(e)===`fetching`).length),r=$(e=>e().getAll().filter(e=>i(e)===`paused`).length),a=$(e=>e().getAll().filter(e=>i(e)===`inactive`).length),o=V(),s=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,c=L(()=>o()===`dark`?ub(s):lb(s));return(()=>{var i=m2();return p(i,N(g6,{label:`Fresh`,color:`green`,get count(){return t()}}),null),p(i,N(g6,{label:`Fetching`,color:`blue`,get count(){return n()}}),null),p(i,N(g6,{label:`Paused`,color:`purple`,get count(){return r()}}),null),p(i,N(g6,{label:`Stale`,color:`yellow`,get count(){return e()}}),null),p(i,N(g6,{label:`Inactive`,color:`gray`,get count(){return a()}}),null),P(()=>I(i,W(c().queryStatusContainer,`tsqd-query-status-container`))),i})()},h6=()=>{let e=ab(e=>e().getAll().filter(e=>le({isPaused:e.state.isPaused,status:e.state.status})===`green`).length),t=ab(e=>e().getAll().filter(e=>le({isPaused:e.state.isPaused,status:e.state.status})===`yellow`).length),n=ab(e=>e().getAll().filter(e=>le({isPaused:e.state.isPaused,status:e.state.status})===`purple`).length),r=ab(e=>e().getAll().filter(e=>le({isPaused:e.state.isPaused,status:e.state.status})===`red`).length),i=V(),a=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,o=L(()=>i()===`dark`?ub(a):lb(a));return(()=>{var i=m2();return p(i,N(g6,{label:`Paused`,color:`purple`,get count(){return n()}}),null),p(i,N(g6,{label:`Pending`,color:`yellow`,get count(){return t()}}),null),p(i,N(g6,{label:`Success`,color:`green`,get count(){return e()}}),null),p(i,N(g6,{label:`Error`,color:`red`,get count(){return r()}}),null),P(()=>I(i,W(o().queryStatusContainer,`tsqd-query-status-container`))),i})()},g6=e=>{let t=V(),n=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,r=L(()=>t()===`dark`?ub(n):lb(n)),{colors:i,alpha:a}=Q,s=(e,n)=>t()===`dark`?n:e,c,[l,u]=A(!1),[d,f]=A(!1),m=L(()=>!(_3()&&r6()<tt&&r6()>nt||r6()<nt));return(()=>{var t=l3(),h=t.firstChild,g=h.nextSibling,_=c;return typeof _==`function`?o(_,t):c=t,t.addEventListener(`mouseleave`,()=>{u(!1),f(!1)}),t.addEventListener(`mouseenter`,()=>u(!0)),t.addEventListener(`blur`,()=>f(!1)),t.addEventListener(`focus`,()=>f(!0)),ge(t,D({get disabled(){return m()},get"aria-label"(){return`${e.label}: ${e.count}`},get class(){return W(r().queryStatusTag,!m()&&n`
            cursor: pointer;
            &:hover {
              background: ${s(i.gray[200],i.darkGray[400])}${a[80]};
            }
          `,`tsqd-query-status-tag`,`tsqd-query-status-tag-${e.label.toLowerCase()}`)}},()=>l()||d()?{"aria-describedby":`tsqd-status-tooltip`}:{}),!1,!0),p(t,N(F,{get when(){return M(()=>!m())()&&(l()||d())},get children(){var t=s3();return p(t,()=>e.label),P(()=>I(t,W(r().statusTooltip,`tsqd-query-status-tooltip`))),t}}),h),p(t,N(F,{get when(){return m()},get children(){var t=c3();return p(t,()=>e.label),P(()=>I(t,W(r().queryStatusTagLabel,`tsqd-query-status-tag-label`))),t}}),g),p(g,()=>e.count),P(t=>{var a=W(n`
            width: ${Q.size[1.5]};
            height: ${Q.size[1.5]};
            border-radius: ${Q.border.radius.full};
            background-color: ${Q.colors[e.color][500]};
          `,`tsqd-query-status-tag-dot`),o=W(r().queryStatusCount,e.count>0&&e.color!==`gray`&&n`
              background-color: ${s(i[e.color][100],i[e.color][900])};
              color: ${s(i[e.color][700],i[e.color][300])};
            `,`tsqd-query-status-tag-count`);return a!==t.e&&I(h,t.e=a),o!==t.t&&I(g,t.t=o),t},{e:void 0,t:void 0}),t})()},_6=()=>{let e=V(),t=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,n=L(()=>e()===`dark`?ub(t):lb(t)),{colors:r}=Q,a=(t,n)=>e()===`dark`?n:t,o=B().client,[s,l]=A(!1),[d,f]=A(`view`),[m,g]=A(!1),v=L(()=>B().errorTypes||[]),y=$(e=>e().getAll().find(e=>e.queryHash===_3()),!1),b=$(e=>e().getAll().find(e=>e.queryHash===_3()),!1),x=$(e=>e().getAll().find(e=>e.queryHash===_3())?.state,!1),S=$(e=>e().getAll().find(e=>e.queryHash===_3())?.state.data,!1),C=$(e=>{let t=e().getAll().find(e=>e.queryHash===_3());return t?i(t):`inactive`}),w=$(e=>{let t=e().getAll().find(e=>e.queryHash===_3());return t?t.state.status:`pending`}),E=$(e=>e().getAll().find(e=>e.queryHash===_3())?.getObserversCount()??0),D=L(()=>_(C())),O=()=>{sb({type:`REFETCH`,queryHash:y()?.queryHash}),(y()?.fetch())?.catch(()=>{})},ee=e=>{let t=y();if(!t)return;sb({type:`TRIGGER_ERROR`,queryHash:t.queryHash,metadata:{error:e?.name}});let n=e?.initializer(t)??Error(`Unknown error from devtools`),r=t.options;t.setState({data:void 0,status:`error`,error:n,fetchMeta:{...t.state.fetchMeta,__previousQueryOptions:r}})},te=()=>{let e=y();if(!e)return;sb({type:`RESTORE_LOADING`,queryHash:e.queryHash});let t=e.state,n=e.state.fetchMeta?e.state.fetchMeta.__previousQueryOptions:null;e.cancel({silent:!0}),e.setState({...t,fetchStatus:`idle`,fetchMeta:null}),n&&e.fetch(n)};return k(()=>{C()!==`fetching`&&l(!1)}),N(F,{get when(){return M(()=>!!y())()&&x()},get children(){var e=m3(),i=e.firstChild,_=i.nextSibling,k=_.firstChild,A=k.firstChild,j=A.firstChild,M=A.nextSibling,L=k.nextSibling,ne=L.firstChild.nextSibling,re=L.nextSibling.firstChild.nextSibling,ie=_.nextSibling,ae=ie.nextSibling,oe=ae.firstChild,se=oe.firstChild,ce=oe.nextSibling,le=ce.firstChild,ue=ce.nextSibling,R=ue.firstChild,de=ue.nextSibling,fe=de.firstChild,z=de.nextSibling,pe=z.firstChild,me=pe.nextSibling,he=ae.nextSibling;he.firstChild;var ge=he.nextSibling,_e=ge.nextSibling;return p(j,()=>T(y().queryKey,!0)),p(M,C),p(ne,E),p(re,()=>new Date(x().dataUpdatedAt).toLocaleTimeString()),oe.$$click=O,ce.$$click=()=>{sb({type:`INVALIDATE`,queryHash:y()?.queryHash}),o.invalidateQueries({queryKey:y()?.queryKey,exact:!0})},ue.$$click=()=>{sb({type:`RESET`,queryHash:y()?.queryHash}),o.resetQueries({queryKey:y()?.queryKey,exact:!0})},de.$$click=()=>{sb({type:`REMOVE`,queryHash:y()?.queryHash}),o.removeQueries({queryKey:y()?.queryKey,exact:!0}),e6(null)},z.$$click=()=>{if(y()?.state.data===void 0)l(!0),te();else{let e=y();if(!e)return;sb({type:`TRIGGER_LOADING`,queryHash:e.queryHash});let t=e.options;e.fetch({...t,queryFn:()=>new Promise(()=>{}),gcTime:-1}),e.setState({data:void 0,status:`pending`,fetchMeta:{...e.state.fetchMeta,__previousQueryOptions:t}})}},p(z,()=>w()===`pending`?`Restore`:`Trigger`,me),p(ae,N(F,{get when(){return v().length===0||w()===`error`},get children(){var e=u3(),n=e.firstChild,i=n.nextSibling;return e.$$click=()=>{y().state.error?(sb({type:`RESTORE_ERROR`,queryHash:y()?.queryHash}),o.resetQueries({queryKey:y()?.queryKey})):ee()},p(e,()=>w()===`error`?`Restore`:`Trigger`,i),P(i=>{var o=W(t`
                  color: ${a(r.red[500],r.red[400])};
                `,`tsqd-query-details-actions-btn`,`tsqd-query-details-action-error`),s=w()===`pending`,c=t`
                  background-color: ${a(r.red[500],r.red[400])};
                `;return o!==i.e&&I(e,i.e=o),s!==i.t&&(e.disabled=i.t=s),c!==i.a&&I(n,i.a=c),i},{e:void 0,t:void 0,a:void 0}),e}}),null),p(ae,N(F,{get when(){return v().length!==0&&w()!==`error`},get children(){var e=d3(),r=e.firstChild,i=r.nextSibling.nextSibling;return i.firstChild,i.addEventListener(`change`,e=>{let t=v().find(t=>t.name===e.currentTarget.value);ee(t)}),p(i,N(h,{get each(){return v()},children:e=>(()=>{var t=h3();return p(t,()=>e.name),P(()=>t.value=e.name),t})()}),null),p(e,N(iv,{}),null),P(a=>{var o=W(n().actionsSelect,`tsqd-query-details-actions-btn`,`tsqd-query-details-action-error-multiple`),s=t`
                  background-color: ${Q.colors.red[400]};
                `,c=w()===`pending`;return o!==a.e&&I(e,a.e=o),s!==a.t&&I(r,a.t=s),c!==a.a&&(i.disabled=a.a=c),a},{e:void 0,t:void 0,a:void 0}),e}}),null),p(he,()=>d()===`view`?`Explorer`:`Editor`,null),p(e,N(F,{get when(){return d()===`view`},get children(){var e=f3();return p(e,N(l2,{label:`Data`,defaultExpanded:[`Data`],get value(){return S()},editable:!0,onEdit:()=>f(`edit`),get activeQuery(){return y()}})),P(t=>u(e,`padding`,Q.size[2])),e}}),ge),p(e,N(F,{get when(){return d()===`edit`},get children(){var e=p3(),i=e.firstChild,o=i.nextSibling,s=o.firstChild,l=s.nextSibling,u=l.firstChild,d=u.nextSibling;return e.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(e.currentTarget).get(`data`);try{let e=JSON.parse(t);y().setState({...y().state,data:e}),f(`view`)}catch{g(!0)}}),i.addEventListener(`focus`,()=>g(!1)),p(s,()=>m()?`Invalid Value`:``),u.$$click=()=>f(`view`),P(f=>{var p=W(n().devtoolsEditForm,`tsqd-query-details-data-editor`),h=n().devtoolsEditTextarea,g=m(),_=n().devtoolsEditFormActions,v=n().devtoolsEditFormError,y=n().devtoolsEditFormActionContainer,b=W(n().devtoolsEditFormAction,t`
                      color: ${a(r.gray[600],r.gray[300])};
                    `),x=W(n().devtoolsEditFormAction,t`
                      color: ${a(r.blue[600],r.blue[400])};
                    `);return p!==f.e&&I(e,f.e=p),h!==f.t&&I(i,f.t=h),g!==f.a&&c(i,`data-error`,f.a=g),_!==f.o&&I(o,f.o=_),v!==f.i&&I(s,f.i=v),y!==f.n&&I(l,f.n=y),b!==f.s&&I(u,f.s=b),x!==f.h&&I(d,f.h=x),f},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),P(()=>i.value=JSON.stringify(S(),null,2)),e}}),ge),p(_e,N(l2,{label:`Query`,defaultExpanded:[`Query`,`queryKey`],get value(){return b()}})),P(o=>{var c=W(n().detailsContainer,`tsqd-query-details-container`),l=W(n().detailsHeader,`tsqd-query-details-header`),d=W(n().detailsBody,`tsqd-query-details-summary-container`),f=W(n().queryDetailsStatus,D()===`gray`?t`
        background-color: ${a(r[D()][200],r[D()][700])};
        color: ${a(r[D()][700],r[D()][300])};
        border-color: ${a(r[D()][400],r[D()][600])};
      `:t`
      background-color: ${a(r[D()][100],r[D()][900])};
      color: ${a(r[D()][700],r[D()][300])};
      border-color: ${a(r[D()][400],r[D()][600])};
    `),p=W(n().detailsHeader,`tsqd-query-details-header`),m=W(n().actionsBody,`tsqd-query-details-actions-container`),h=W(t`
                color: ${a(r.blue[600],r.blue[400])};
              `,`tsqd-query-details-actions-btn`,`tsqd-query-details-action-refetch`),g=C()===`fetching`,v=t`
                background-color: ${a(r.blue[600],r.blue[400])};
              `,y=W(t`
                color: ${a(r.yellow[600],r.yellow[400])};
              `,`tsqd-query-details-actions-btn`,`tsqd-query-details-action-invalidate`),b=w()===`pending`,x=t`
                background-color: ${a(r.yellow[600],r.yellow[400])};
              `,S=W(t`
                color: ${a(r.gray[600],r.gray[300])};
              `,`tsqd-query-details-actions-btn`,`tsqd-query-details-action-reset`),T=w()===`pending`,E=t`
                background-color: ${a(r.gray[600],r.gray[400])};
              `,O=W(t`
                color: ${a(r.pink[500],r.pink[400])};
              `,`tsqd-query-details-actions-btn`,`tsqd-query-details-action-remove`),k=C()===`fetching`,A=t`
                background-color: ${a(r.pink[500],r.pink[400])};
              `,ee=W(t`
                color: ${a(r.cyan[500],r.cyan[400])};
              `,`tsqd-query-details-actions-btn`,`tsqd-query-details-action-loading`),te=s(),j=t`
                background-color: ${a(r.cyan[500],r.cyan[400])};
              `,N=W(n().detailsHeader,`tsqd-query-details-header`),P=W(n().detailsHeader,`tsqd-query-details-header`),F=Q.size[2];return c!==o.e&&I(e,o.e=c),l!==o.t&&I(i,o.t=l),d!==o.a&&I(_,o.a=d),f!==o.o&&I(M,o.o=f),p!==o.i&&I(ie,o.i=p),m!==o.n&&I(ae,o.n=m),h!==o.s&&I(oe,o.s=h),g!==o.h&&(oe.disabled=o.h=g),v!==o.r&&I(se,o.r=v),y!==o.d&&I(ce,o.d=y),b!==o.l&&(ce.disabled=o.l=b),x!==o.u&&I(le,o.u=x),S!==o.c&&I(ue,o.c=S),T!==o.w&&(ue.disabled=o.w=T),E!==o.m&&I(R,o.m=E),O!==o.f&&I(de,o.f=O),k!==o.y&&(de.disabled=o.y=k),A!==o.g&&I(fe,o.g=A),ee!==o.p&&I(z,o.p=ee),te!==o.b&&(z.disabled=o.b=te),j!==o.T&&I(pe,o.T=j),N!==o.A&&I(he,o.A=N),P!==o.O&&I(ge,o.O=P),F!==o.I&&u(_e,`padding`,o.I=F),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0,y:void 0,g:void 0,p:void 0,b:void 0,T:void 0,A:void 0,O:void 0,I:void 0}),e}})},eb=()=>{let e=V(),t=B().shadowDOMTarget?U.bind({target:B().shadowDOMTarget}):U,n=L(()=>e()===`dark`?ub(t):lb(t)),{colors:r}=Q,i=(t,n)=>e()===`dark`?n:t,a=ab(e=>{let t=e().getAll().find(e=>e.mutationId===t6());return t?t.state.isPaused:!1}),o=ab(e=>{let t=e().getAll().find(e=>e.mutationId===t6());return t?t.state.status:`idle`}),s=L(()=>le({isPaused:a(),status:o()})),c=ab(e=>e().getAll().find(e=>e.mutationId===t6()),!1);return N(F,{get when(){return c()},get children(){var e=g3(),a=e.firstChild,l=a.nextSibling,d=l.firstChild,f=d.firstChild,m=f.firstChild,h=f.nextSibling,g=d.nextSibling.firstChild.nextSibling,_=l.nextSibling,v=_.nextSibling,y=v.nextSibling,b=y.nextSibling,x=b.nextSibling,S=x.nextSibling,C=S.nextSibling,w=C.nextSibling;return p(m,N(F,{get when(){return c().options.mutationKey},fallback:`No mutationKey found`,get children(){return T(c().options.mutationKey,!0)}})),p(h,N(F,{get when(){return s()===`purple`},children:`pending`}),null),p(h,N(F,{get when(){return s()!==`purple`},get children(){return o()}}),null),p(g,()=>new Date(c().state.submittedAt).toLocaleTimeString()),p(v,N(l2,{label:`Variables`,defaultExpanded:[`Variables`],get value(){return c().state.variables}})),p(b,N(l2,{label:`Context`,defaultExpanded:[`Context`],get value(){return c().state.context}})),p(S,N(l2,{label:`Data`,defaultExpanded:[`Data`],get value(){return c().state.data}})),p(w,N(l2,{label:`Mutation`,defaultExpanded:[`Mutation`],get value(){return c()}})),P(o=>{var c=W(n().detailsContainer,`tsqd-query-details-container`),d=W(n().detailsHeader,`tsqd-query-details-header`),f=W(n().detailsBody,`tsqd-query-details-summary-container`),p=W(n().queryDetailsStatus,s()===`gray`?t`
        background-color: ${i(r[s()][200],r[s()][700])};
        color: ${i(r[s()][700],r[s()][300])};
        border-color: ${i(r[s()][400],r[s()][600])};
      `:t`
      background-color: ${i(r[s()][100],r[s()][900])};
      color: ${i(r[s()][700],r[s()][300])};
      border-color: ${i(r[s()][400],r[s()][600])};
    `),m=W(n().detailsHeader,`tsqd-query-details-header`),g=Q.size[2],T=W(n().detailsHeader,`tsqd-query-details-header`),E=Q.size[2],D=W(n().detailsHeader,`tsqd-query-details-header`),O=Q.size[2],k=W(n().detailsHeader,`tsqd-query-details-header`),A=Q.size[2];return c!==o.e&&I(e,o.e=c),d!==o.t&&I(a,o.t=d),f!==o.a&&I(l,o.a=f),p!==o.o&&I(h,o.o=p),m!==o.i&&I(_,o.i=m),g!==o.n&&u(v,`padding`,o.n=g),T!==o.s&&I(y,o.s=T),E!==o.h&&u(b,`padding`,o.h=E),D!==o.r&&I(x,o.r=D),O!==o.d&&u(S,`padding`,o.d=O),k!==o.l&&I(C,o.l=k),A!==o.u&&u(w,`padding`,o.u=A),o},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0}),e}})},tb=new Map,nb=()=>{let e=L(()=>B().client.getQueryCache()),t=e().subscribe(t=>{w(()=>{for(let[n,r]of tb.entries())r.shouldUpdate(t)&&r.setter(n(e))})});return f(()=>{tb.clear(),t()}),t},$=(e,t=!0,n=()=>!0)=>{let r=L(()=>B().client.getQueryCache()),[i,a]=A(e(r),t?void 0:{equals:!1});return k(()=>{a(e(r))}),tb.set(e,{setter:a,shouldUpdate:n}),f(()=>{tb.delete(e)}),i},rb=new Map,ib=()=>{let e=L(()=>B().client.getMutationCache()),t=e().subscribe(()=>{for(let[t,n]of rb.entries())queueMicrotask(()=>{n(t(e))})});return f(()=>{rb.clear(),t()}),t},ab=(e,t=!0)=>{let n=L(()=>B().client.getMutationCache()),[r,i]=A(e(n),t?void 0:{equals:!1});return k(()=>{i(e(n))}),rb.set(e,i),f(()=>{rb.delete(e)}),r},ob=`@tanstack/query-devtools-event`,sb=({type:e,queryHash:t,metadata:n})=>{let r=new CustomEvent(ob,{detail:{type:e,queryHash:t,metadata:n},bubbles:!0,cancelable:!0});window.dispatchEvent(r)},cb=(e,t)=>{let{colors:n,font:r,size:i,alpha:a,shadow:o,border:s}=Q,c=(t,n)=>e===`light`?t:n;return{devtoolsBtn:t`
      z-index: 100000;
      position: fixed;
      padding: 4px;
      text-align: left;

      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 9999px;
      box-shadow: ${o.md()};
      overflow: hidden;

      & div {
        position: absolute;
        top: -8px;
        left: -8px;
        right: -8px;
        bottom: -8px;
        border-radius: 9999px;

        & svg {
          position: absolute;
          width: 100%;
          height: 100%;
        }
        filter: blur(6px) saturate(1.2) contrast(1.1);
      }

      &:focus-within {
        outline-offset: 2px;
        outline: 3px solid ${n.green[600]};
      }

      & button {
        position: relative;
        z-index: 1;
        padding: 0;
        border-radius: 9999px;
        background-color: transparent;
        border: none;
        height: 40px;
        display: flex;
        width: 40px;
        overflow: hidden;
        cursor: pointer;
        outline: none;
        & svg {
          position: absolute;
          width: 100%;
          height: 100%;
        }
      }
    `,panel:t`
      position: fixed;
      z-index: 9999;
      display: flex;
      gap: ${Q.size[.5]};
      & * {
        box-sizing: border-box;
        text-transform: none;
      }

      & *::-webkit-scrollbar {
        width: 7px;
      }

      & *::-webkit-scrollbar-track {
        background: transparent;
      }

      & *::-webkit-scrollbar-thumb {
        background: ${c(n.gray[300],n.darkGray[200])};
      }

      & *::-webkit-scrollbar-thumb:hover {
        background: ${c(n.gray[400],n.darkGray[300])};
      }
    `,parentPanel:t`
      z-index: 9999;
      display: flex;
      height: 100%;
      gap: ${Q.size[.5]};
      & * {
        box-sizing: border-box;
        text-transform: none;
      }

      & *::-webkit-scrollbar {
        width: 7px;
      }

      & *::-webkit-scrollbar-track {
        background: transparent;
      }

      & *::-webkit-scrollbar-thumb {
        background: ${c(n.gray[300],n.darkGray[200])};
      }

      & *::-webkit-scrollbar-thumb:hover {
        background: ${c(n.gray[400],n.darkGray[300])};
      }
    `,"devtoolsBtn-position-bottom-right":t`
      bottom: 12px;
      right: 12px;
    `,"devtoolsBtn-position-bottom-left":t`
      bottom: 12px;
      left: 12px;
    `,"devtoolsBtn-position-top-left":t`
      top: 12px;
      left: 12px;
    `,"devtoolsBtn-position-top-right":t`
      top: 12px;
      right: 12px;
    `,"devtoolsBtn-position-relative":t`
      position: relative;
    `,"panel-position-top":t`
      top: 0;
      right: 0;
      left: 0;
      max-height: 90%;
      min-height: ${i[14]};
      border-bottom: ${c(n.gray[400],n.darkGray[300])} 1px solid;
    `,"panel-position-bottom":t`
      bottom: 0;
      right: 0;
      left: 0;
      max-height: 90%;
      min-height: ${i[14]};
      border-top: ${c(n.gray[400],n.darkGray[300])} 1px solid;
    `,"panel-position-right":t`
      bottom: 0;
      right: 0;
      top: 0;
      border-left: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      max-width: 90%;
    `,"panel-position-left":t`
      bottom: 0;
      left: 0;
      top: 0;
      border-right: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      max-width: 90%;
    `,closeBtn:t`
      position: absolute;
      cursor: pointer;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: center;
      outline: none;
      background-color: ${c(n.gray[50],n.darkGray[700])};
      &:hover {
        background-color: ${c(n.gray[200],n.darkGray[500])};
      }
      &:focus-visible {
        outline: 2px solid ${n.blue[600]};
      }
      & svg {
        color: ${c(n.gray[600],n.gray[400])};
        width: ${i[2]};
        height: ${i[2]};
      }
    `,"closeBtn-position-top":t`
      bottom: 0;
      right: ${i[2]};
      transform: translate(0, 100%);
      border-right: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-left: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-top: none;
      border-bottom: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-radius: 0px 0px ${s.radius.sm} ${s.radius.sm};
      padding: ${i[.5]} ${i[1.5]} ${i[1]} ${i[1.5]};

      &::after {
        content: ' ';
        position: absolute;
        bottom: 100%;
        left: -${i[2.5]};
        height: ${i[1.5]};
        width: calc(100% + ${i[5]});
      }

      & svg {
        transform: rotate(180deg);
      }
    `,"closeBtn-position-bottom":t`
      top: 0;
      right: ${i[2]};
      transform: translate(0, -100%);
      border-right: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-left: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-top: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-bottom: none;
      border-radius: ${s.radius.sm} ${s.radius.sm} 0px 0px;
      padding: ${i[1]} ${i[1.5]} ${i[.5]} ${i[1.5]};

      &::after {
        content: ' ';
        position: absolute;
        top: 100%;
        left: -${i[2.5]};
        height: ${i[1.5]};
        width: calc(100% + ${i[5]});
      }
    `,"closeBtn-position-right":t`
      bottom: ${i[2]};
      left: 0;
      transform: translate(-100%, 0);
      border-right: none;
      border-left: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-top: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-bottom: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-radius: ${s.radius.sm} 0px 0px ${s.radius.sm};
      padding: ${i[1.5]} ${i[.5]} ${i[1.5]} ${i[1]};

      &::after {
        content: ' ';
        position: absolute;
        left: 100%;
        height: calc(100% + ${i[5]});
        width: ${i[1.5]};
      }

      & svg {
        transform: rotate(-90deg);
      }
    `,"closeBtn-position-left":t`
      bottom: ${i[2]};
      right: 0;
      transform: translate(100%, 0);
      border-left: none;
      border-right: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-top: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-bottom: ${c(n.gray[400],n.darkGray[300])} 1px solid;
      border-radius: 0px ${s.radius.sm} ${s.radius.sm} 0px;
      padding: ${i[1.5]} ${i[1]} ${i[1.5]} ${i[.5]};

      &::after {
        content: ' ';
        position: absolute;
        right: 100%;
        height: calc(100% + ${i[5]});
        width: ${i[1.5]};
      }

      & svg {
        transform: rotate(90deg);
      }
    `,queriesContainer:t`
      flex: 1 1 700px;
      background-color: ${c(n.gray[50],n.darkGray[700])};
      display: flex;
      flex-direction: column;
      & * {
        font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      }
    `,dragHandle:t`
      position: absolute;
      transition: background-color 0.125s ease;
      &:hover {
        background-color: ${n.purple[400]}${c(``,a[90])};
      }
      &:focus {
        outline: none;
        background-color: ${n.purple[400]}${c(``,a[90])};
      }
      &:focus-visible {
        outline: 2px solid ${n.blue[800]};
        outline-offset: -2px;
        background-color: ${n.purple[400]}${c(``,a[90])};
      }
      z-index: 4;
    `,"dragHandle-position-top":t`
      bottom: 0;
      width: 100%;
      height: 3px;
      cursor: ns-resize;
    `,"dragHandle-position-bottom":t`
      top: 0;
      width: 100%;
      height: 3px;
      cursor: ns-resize;
    `,"dragHandle-position-right":t`
      left: 0;
      width: 3px;
      height: 100%;
      cursor: ew-resize;
    `,"dragHandle-position-left":t`
      right: 0;
      width: 3px;
      height: 100%;
      cursor: ew-resize;
    `,row:t`
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: ${Q.size[2]} ${Q.size[2.5]};
      gap: ${Q.size[2.5]};
      border-bottom: ${c(n.gray[300],n.darkGray[500])} 1px solid;
      align-items: center;
      & > button {
        padding: 0;
        background: transparent;
        border: none;
        display: flex;
        gap: ${i[.5]};
        flex-direction: column;
      }
    `,logoAndToggleContainer:t`
      display: flex;
      gap: ${Q.size[3]};
      align-items: center;
    `,logo:t`
      cursor: pointer;
      display: flex;
      flex-direction: column;
      background-color: transparent;
      border: none;
      gap: ${Q.size[.5]};
      padding: 0px;
      &:hover {
        opacity: 0.7;
      }
      &:focus-visible {
        outline-offset: 4px;
        border-radius: ${s.radius.xs};
        outline: 2px solid ${n.blue[800]};
      }
    `,tanstackLogo:t`
      font-size: ${r.size.md};
      font-weight: ${r.weight.bold};
      line-height: ${r.lineHeight.xs};
      white-space: nowrap;
      color: ${c(n.gray[600],n.gray[300])};
    `,queryFlavorLogo:t`
      font-weight: ${r.weight.semibold};
      font-size: ${r.size.xs};
      background: linear-gradient(
        to right,
        ${c(`#ea4037, #ff9b11`,`#dd524b, #e9a03b`)}
      );
      background-clip: text;
      -webkit-background-clip: text;
      line-height: 1;
      -webkit-text-fill-color: transparent;
      white-space: nowrap;
    `,queryStatusContainer:t`
      display: flex;
      gap: ${Q.size[2]};
      height: min-content;
    `,queryStatusTag:t`
      display: flex;
      gap: ${Q.size[1.5]};
      box-sizing: border-box;
      height: ${Q.size[6.5]};
      background: ${c(n.gray[50],n.darkGray[500])};
      color: ${c(n.gray[700],n.gray[300])};
      border-radius: ${Q.border.radius.sm};
      font-size: ${r.size.sm};
      padding: ${Q.size[1]};
      padding-left: ${Q.size[1.5]};
      align-items: center;
      font-weight: ${r.weight.medium};
      border: ${c(`1px solid `+n.gray[300],`1px solid transparent`)};
      user-select: none;
      position: relative;
      &:focus-visible {
        outline-offset: 2px;
        outline: 2px solid ${n.blue[800]};
      }
    `,queryStatusTagLabel:t`
      font-size: ${r.size.xs};
    `,queryStatusCount:t`
      font-size: ${r.size.xs};
      padding: 0 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${c(n.gray[500],n.gray[400])};
      background-color: ${c(n.gray[200],n.darkGray[300])};
      border-radius: 2px;
      font-variant-numeric: tabular-nums;
      height: ${Q.size[4.5]};
    `,statusTooltip:t`
      position: absolute;
      z-index: 1;
      background-color: ${c(n.gray[50],n.darkGray[500])};
      top: 100%;
      left: 50%;
      transform: translate(-50%, calc(${Q.size[2]}));
      padding: ${Q.size[.5]} ${Q.size[2]};
      border-radius: ${Q.border.radius.sm};
      font-size: ${r.size.xs};
      border: 1px solid ${c(n.gray[400],n.gray[600])};
      color: ${c(n.gray[600],n.gray[300])};

      &::before {
        top: 0px;
        content: ' ';
        display: block;
        left: 50%;
        transform: translate(-50%, -100%);
        position: absolute;
        border-color: transparent transparent
          ${c(n.gray[400],n.gray[600])} transparent;
        border-style: solid;
        border-width: 7px;
        /* transform: rotate(180deg); */
      }

      &::after {
        top: 0px;
        content: ' ';
        display: block;
        left: 50%;
        transform: translate(-50%, calc(-100% + 2px));
        position: absolute;
        border-color: transparent transparent
          ${c(n.gray[100],n.darkGray[500])} transparent;
        border-style: solid;
        border-width: 7px;
      }
    `,filtersContainer:t`
      display: flex;
      gap: ${Q.size[2]};
      & > button {
        cursor: pointer;
        padding: ${Q.size[.5]} ${Q.size[1.5]} ${Q.size[.5]}
          ${Q.size[2]};
        border-radius: ${Q.border.radius.sm};
        background-color: ${c(n.gray[100],n.darkGray[400])};
        border: 1px solid ${c(n.gray[300],n.darkGray[200])};
        color: ${c(n.gray[700],n.gray[300])};
        font-size: ${r.size.xs};
        display: flex;
        align-items: center;
        line-height: ${r.lineHeight.sm};
        gap: ${Q.size[1.5]};
        max-width: 160px;
        &:focus-visible {
          outline-offset: 2px;
          border-radius: ${s.radius.xs};
          outline: 2px solid ${n.blue[800]};
        }
        & svg {
          width: ${Q.size[3]};
          height: ${Q.size[3]};
          color: ${c(n.gray[500],n.gray[400])};
        }
      }
    `,filterInput:t`
      padding: ${i[.5]} ${i[2]};
      border-radius: ${Q.border.radius.sm};
      background-color: ${c(n.gray[100],n.darkGray[400])};
      display: flex;
      box-sizing: content-box;
      align-items: center;
      gap: ${Q.size[1.5]};
      max-width: 160px;
      min-width: 100px;
      border: 1px solid ${c(n.gray[300],n.darkGray[200])};
      height: min-content;
      color: ${c(n.gray[600],n.gray[400])};
      & > svg {
        width: ${i[3]};
        height: ${i[3]};
      }
      & input {
        font-size: ${r.size.xs};
        width: 100%;
        background-color: ${c(n.gray[100],n.darkGray[400])};
        border: none;
        padding: 0;
        line-height: ${r.lineHeight.sm};
        color: ${c(n.gray[700],n.gray[300])};
        &::placeholder {
          color: ${c(n.gray[700],n.gray[300])};
        }
        &:focus {
          outline: none;
        }
      }

      &:focus-within {
        outline-offset: 2px;
        border-radius: ${s.radius.xs};
        outline: 2px solid ${n.blue[800]};
      }
    `,filterSelect:t`
      padding: ${Q.size[.5]} ${Q.size[2]};
      border-radius: ${Q.border.radius.sm};
      background-color: ${c(n.gray[100],n.darkGray[400])};
      display: flex;
      align-items: center;
      gap: ${Q.size[1.5]};
      box-sizing: content-box;
      max-width: 160px;
      border: 1px solid ${c(n.gray[300],n.darkGray[200])};
      height: min-content;
      & > svg {
        color: ${c(n.gray[600],n.gray[400])};
        width: ${Q.size[2]};
        height: ${Q.size[2]};
      }
      & > select {
        appearance: none;
        color: ${c(n.gray[700],n.gray[300])};
        min-width: 100px;
        line-height: ${r.lineHeight.sm};
        font-size: ${r.size.xs};
        background-color: ${c(n.gray[100],n.darkGray[400])};
        border: none;
        &:focus {
          outline: none;
        }
      }
      &:focus-within {
        outline-offset: 2px;
        border-radius: ${s.radius.xs};
        outline: 2px solid ${n.blue[800]};
      }
    `,actionsContainer:t`
      display: flex;
      gap: ${Q.size[2]};
    `,actionsBtn:t`
      border-radius: ${Q.border.radius.sm};
      background-color: ${c(n.gray[100],n.darkGray[400])};
      border: 1px solid ${c(n.gray[300],n.darkGray[200])};
      width: ${Q.size[6.5]};
      height: ${Q.size[6.5]};
      justify-content: center;
      display: flex;
      align-items: center;
      gap: ${Q.size[1.5]};
      max-width: 160px;
      cursor: pointer;
      padding: 0;
      &:hover {
        background-color: ${c(n.gray[200],n.darkGray[500])};
      }
      & svg {
        color: ${c(n.gray[700],n.gray[300])};
        width: ${Q.size[3]};
        height: ${Q.size[3]};
      }
      &:focus-visible {
        outline-offset: 2px;
        border-radius: ${s.radius.xs};
        outline: 2px solid ${n.blue[800]};
      }
    `,actionsBtnOffline:t`
      & svg {
        stroke: ${c(n.yellow[700],n.yellow[500])};
        fill: ${c(n.yellow[700],n.yellow[500])};
      }
    `,overflowQueryContainer:t`
      flex: 1;
      overflow-y: auto;
      & > div {
        display: flex;
        flex-direction: column;
      }
    `,queryRow:t`
      display: flex;
      align-items: center;
      padding: 0;
      border: none;
      cursor: pointer;
      color: ${c(n.gray[700],n.gray[300])};
      background-color: ${c(n.gray[50],n.darkGray[700])};
      line-height: 1;
      &:focus {
        outline: none;
      }
      &:focus-visible {
        outline-offset: -2px;
        border-radius: ${s.radius.xs};
        outline: 2px solid ${n.blue[800]};
      }
      &:hover .tsqd-query-hash {
        background-color: ${c(n.gray[200],n.darkGray[600])};
      }

      & .tsqd-query-observer-count {
        padding: 0 ${Q.size[1]};
        user-select: none;
        min-width: ${Q.size[6.5]};
        align-self: stretch;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: ${r.size.xs};
        font-weight: ${r.weight.medium};
        border-bottom-width: 1px;
        border-bottom-style: solid;
        border-bottom: 1px solid ${c(n.gray[300],n.darkGray[700])};
      }
      & .tsqd-query-hash {
        user-select: text;
        font-size: ${r.size.xs};
        display: flex;
        align-items: center;
        min-height: ${Q.size[6]};
        flex: 1;
        padding: ${Q.size[1]} ${Q.size[2]};
        font-family:
          ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
          'Liberation Mono', 'Courier New', monospace;
        border-bottom: 1px solid ${c(n.gray[300],n.darkGray[400])};
        text-align: left;
        text-overflow: clip;
        word-break: break-word;
      }

      & .tsqd-query-disabled-indicator {
        align-self: stretch;
        display: flex;
        align-items: center;
        padding: 0 ${Q.size[2]};
        color: ${c(n.gray[800],n.gray[300])};
        background-color: ${c(n.gray[300],n.darkGray[600])};
        border-bottom: 1px solid ${c(n.gray[300],n.darkGray[400])};
        font-size: ${r.size.xs};
      }

      & .tsqd-query-static-indicator {
        align-self: stretch;
        display: flex;
        align-items: center;
        padding: 0 ${Q.size[2]};
        color: ${c(n.teal[800],n.teal[300])};
        background-color: ${c(n.teal[100],n.teal[900])};
        border-bottom: 1px solid ${c(n.teal[300],n.teal[700])};
        font-size: ${r.size.xs};
      }
    `,selectedQueryRow:t`
      background-color: ${c(n.gray[200],n.darkGray[500])};
    `,detailsContainer:t`
      flex: 1 1 700px;
      background-color: ${c(n.gray[50],n.darkGray[700])};
      color: ${c(n.gray[700],n.gray[300])};
      font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      display: flex;
      text-align: left;
    `,detailsHeader:t`
      font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      position: sticky;
      top: 0;
      z-index: 2;
      background-color: ${c(n.gray[200],n.darkGray[600])};
      padding: ${Q.size[1.5]} ${Q.size[2]};
      font-weight: ${r.weight.medium};
      font-size: ${r.size.xs};
      line-height: ${r.lineHeight.xs};
      text-align: left;
    `,detailsBody:t`
      margin: ${Q.size[1.5]} 0px ${Q.size[2]} 0px;
      & > div {
        display: flex;
        align-items: stretch;
        padding: 0 ${Q.size[2]};
        line-height: ${r.lineHeight.sm};
        justify-content: space-between;
        & > span {
          font-size: ${r.size.xs};
        }
        & > span:nth-child(2) {
          font-variant-numeric: tabular-nums;
        }
      }

      & > div:first-child {
        margin-bottom: ${Q.size[1.5]};
      }

      & code {
        font-family:
          ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
          'Liberation Mono', 'Courier New', monospace;
        margin: 0;
        font-size: ${r.size.xs};
        line-height: ${r.lineHeight.xs};
        max-width: 100%;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      & pre {
        margin: 0;
        display: flex;
        align-items: center;
      }
    `,queryDetailsStatus:t`
      border: 1px solid ${n.darkGray[200]};
      border-radius: ${Q.border.radius.sm};
      font-weight: ${r.weight.medium};
      padding: ${Q.size[1]} ${Q.size[2.5]};
    `,actionsBody:t`
      flex-wrap: wrap;
      margin: ${Q.size[2]} 0px ${Q.size[2]} 0px;
      display: flex;
      gap: ${Q.size[2]};
      padding: 0px ${Q.size[2]};
      & > button {
        font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
        font-size: ${r.size.xs};
        padding: ${Q.size[1]} ${Q.size[2]};
        display: flex;
        border-radius: ${Q.border.radius.sm};
        background-color: ${c(n.gray[100],n.darkGray[600])};
        border: 1px solid ${c(n.gray[300],n.darkGray[400])};
        align-items: center;
        gap: ${Q.size[2]};
        font-weight: ${r.weight.medium};
        line-height: ${r.lineHeight.xs};
        cursor: pointer;
        &:focus-visible {
          outline-offset: 2px;
          border-radius: ${s.radius.xs};
          outline: 2px solid ${n.blue[800]};
        }
        &:hover {
          background-color: ${c(n.gray[200],n.darkGray[500])};
        }

        &:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        & > span {
          width: ${i[1.5]};
          height: ${i[1.5]};
          border-radius: ${Q.border.radius.full};
        }
      }
    `,actionsSelect:t`
      font-size: ${r.size.xs};
      padding: ${Q.size[.5]} ${Q.size[2]};
      display: flex;
      border-radius: ${Q.border.radius.sm};
      overflow: hidden;
      background-color: ${c(n.gray[100],n.darkGray[600])};
      border: 1px solid ${c(n.gray[300],n.darkGray[400])};
      align-items: center;
      gap: ${Q.size[2]};
      font-weight: ${r.weight.medium};
      line-height: ${r.lineHeight.sm};
      color: ${c(n.red[500],n.red[400])};
      cursor: pointer;
      position: relative;
      &:hover {
        background-color: ${c(n.gray[200],n.darkGray[500])};
      }
      & > span {
        width: ${i[1.5]};
        height: ${i[1.5]};
        border-radius: ${Q.border.radius.full};
      }
      &:focus-within {
        outline-offset: 2px;
        border-radius: ${s.radius.xs};
        outline: 2px solid ${n.blue[800]};
      }
      & select {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        appearance: none;
        background-color: transparent;
        border: none;
        color: transparent;
        outline: none;
      }

      & svg path {
        stroke: ${Q.colors.red[400]};
      }
      & svg {
        width: ${Q.size[2]};
        height: ${Q.size[2]};
      }
    `,settingsMenu:t`
      display: flex;
      & * {
        font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      }
      flex-direction: column;
      gap: ${i[.5]};
      border-radius: ${Q.border.radius.sm};
      border: 1px solid ${c(n.gray[300],n.gray[700])};
      background-color: ${c(n.gray[50],n.darkGray[600])};
      font-size: ${r.size.xs};
      color: ${c(n.gray[700],n.gray[300])};
      z-index: 99999;
      min-width: 120px;
      padding: ${i[.5]};
    `,settingsSubTrigger:t`
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: ${Q.border.radius.xs};
      padding: ${Q.size[1]} ${Q.size[1]};
      cursor: pointer;
      background-color: transparent;
      border: none;
      color: ${c(n.gray[700],n.gray[300])};
      & svg {
        color: ${c(n.gray[600],n.gray[400])};
        transform: rotate(-90deg);
        width: ${Q.size[2]};
        height: ${Q.size[2]};
      }
      &:hover {
        background-color: ${c(n.gray[200],n.darkGray[500])};
      }
      &:focus-visible {
        outline-offset: 2px;
        outline: 2px solid ${n.blue[800]};
      }
      &.data-disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `,settingsMenuHeader:t`
      padding: ${Q.size[1]} ${Q.size[1]};
      font-weight: ${r.weight.medium};
      border-bottom: 1px solid ${c(n.gray[300],n.darkGray[400])};
      color: ${c(n.gray[500],n.gray[400])};
      font-size: ${r.size.xs};
    `,settingsSubButton:t`
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: ${c(n.gray[700],n.gray[300])};
      font-size: ${r.size.xs};
      border-radius: ${Q.border.radius.xs};
      padding: ${Q.size[1]} ${Q.size[1]};
      cursor: pointer;
      background-color: transparent;
      border: none;
      & svg {
        color: ${c(n.gray[600],n.gray[400])};
      }
      &:hover {
        background-color: ${c(n.gray[200],n.darkGray[500])};
      }
      &:focus-visible {
        outline-offset: 2px;
        outline: 2px solid ${n.blue[800]};
      }
      &[data-checked] {
        background-color: ${c(n.purple[100],n.purple[900])};
        color: ${c(n.purple[700],n.purple[300])};
        & svg {
          color: ${c(n.purple[700],n.purple[300])};
        }
        &:hover {
          background-color: ${c(n.purple[100],n.purple[900])};
        }
      }
    `,viewToggle:t`
      border-radius: ${Q.border.radius.sm};
      background-color: ${c(n.gray[200],n.darkGray[600])};
      border: 1px solid ${c(n.gray[300],n.darkGray[200])};
      display: flex;
      padding: 0;
      font-size: ${r.size.xs};
      color: ${c(n.gray[700],n.gray[300])};
      overflow: hidden;

      &:has(:focus-visible) {
        outline: 2px solid ${n.blue[800]};
      }

      & .tsqd-radio-toggle {
        opacity: 0.5;
        display: flex;
        & label {
          display: flex;
          align-items: center;
          cursor: pointer;
          line-height: ${r.lineHeight.md};
        }

        & label:hover {
          background-color: ${c(n.gray[100],n.darkGray[500])};
        }
      }

      & > [data-checked] {
        opacity: 1;
        background-color: ${c(n.gray[100],n.darkGray[400])};
        & label:hover {
          background-color: ${c(n.gray[100],n.darkGray[400])};
        }
      }

      & .tsqd-radio-toggle:first-child {
        & label {
          padding: 0 ${Q.size[1.5]} 0 ${Q.size[2]};
        }
        border-right: 1px solid ${c(n.gray[300],n.darkGray[200])};
      }

      & .tsqd-radio-toggle:nth-child(2) {
        & label {
          padding: 0 ${Q.size[2]} 0 ${Q.size[1.5]};
        }
      }
    `,devtoolsEditForm:t`
      padding: ${i[2]};
      & > [data-error='true'] {
        outline: 2px solid ${c(n.red[200],n.red[800])};
        outline-offset: 2px;
        border-radius: ${s.radius.xs};
      }
    `,devtoolsEditTextarea:t`
      width: 100%;
      max-height: 500px;
      font-family: 'Fira Code', monospace;
      font-size: ${r.size.xs};
      border-radius: ${s.radius.sm};
      field-sizing: content;
      padding: ${i[2]};
      background-color: ${c(n.gray[100],n.darkGray[800])};
      color: ${c(n.gray[900],n.gray[100])};
      border: 1px solid ${c(n.gray[200],n.gray[700])};
      resize: none;
      &:focus {
        outline-offset: 2px;
        border-radius: ${s.radius.xs};
        outline: 2px solid ${c(n.blue[200],n.blue[800])};
      }
    `,devtoolsEditFormActions:t`
      display: flex;
      justify-content: space-between;
      gap: ${i[2]};
      align-items: center;
      padding-top: ${i[1]};
      font-size: ${r.size.xs};
    `,devtoolsEditFormError:t`
      color: ${c(n.red[700],n.red[500])};
    `,devtoolsEditFormActionContainer:t`
      display: flex;
      gap: ${i[2]};
    `,devtoolsEditFormAction:t`
      font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      font-size: ${r.size.xs};
      padding: ${i[1]} ${Q.size[2]};
      display: flex;
      border-radius: ${s.radius.sm};
      background-color: ${c(n.gray[100],n.darkGray[600])};
      border: 1px solid ${c(n.gray[300],n.darkGray[400])};
      align-items: center;
      gap: ${i[2]};
      font-weight: ${r.weight.medium};
      line-height: ${r.lineHeight.xs};
      cursor: pointer;
      &:focus-visible {
        outline-offset: 2px;
        border-radius: ${s.radius.xs};
        outline: 2px solid ${n.blue[800]};
      }
      &:hover {
        background-color: ${c(n.gray[200],n.darkGray[500])};
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `}},lb=e=>cb(`light`,e),ub=e=>cb(`dark`,e);se([`click`,`mousedown`,`keydown`,`input`]);export{mt as a,n as c,_t as i,s6 as n,r as o,l6 as r,tn as s,d6 as t};