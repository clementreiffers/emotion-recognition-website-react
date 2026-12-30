import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Aa as t,Ao as n,Ar as r,C as i,Ca as a,D as o,E as s,Fi as c,Gr as l,Gs as u,Ha as d,In as f,Jo as p,Js as m,Ks as h,Lr as g,Ls as _,Na as v,O,Or as b,Pn as x,Ri as ee,Rs as S,S as te,Sa as ne,Sr as re,Ss as ie,T as ae,To as oe,Ts as se,Uo as ce,Us as C,V as le,Va as ue,Vi as de,Xr as et,_ as tt,_n as nt,_o as w,ac as T,an,ao as E,at,b as rn,c as ut,co,cs,ct,dc as D,dn,ds,fo as en,hc as y,i as tn,in as nn,it,ja as rt,jr as un,l as or,ma as cn,n as ln,nc as k,on,ot,p as A,pn as j,qr as er,qs as tr,r as nr,ri,s as ir,sc,sn,st,t as cr,u as M,us,v as ur,va as dr,w as ei,x as ti,y as ni,zi as rr}from"./Unique_impl-B-TYoOAP.js";
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const ii=/* @__PURE__ */ r({broadcastTo_:function(e,t){let n=un(e,`broadcastTo`,`x`),r=n.shape;if(S(t),t.length<n.rank)throw Error(`broadcastTo(): shape.length=${t.length} < input.rank=${n.rank}.`);if(t.length>n.rank){let e=n.shape.slice();for(;e.length<t.length;)e.unshift(1);n=nt(n,e)}let i=n.shape,a=Array.from(t);for(let e=t.length-1;e>=0;e--)if(i[e]===t[e])a[e]=1;else if(n.shape[e]!==1)throw Error(`broadcastTo(): [${r}] cannot be broadcast to [${t}].`);if(a.map((e,t)=>e>1?t:-1).filter(e=>e>=0).length===0)return x(n);let o={x:n},s={reps:a};return g.runKernel(ie,o,s)}});
/**
* @license
* Copyright 2018 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function N(e,t=`float32`){if(S(e),t===`complex64`){let t=N(e,`float32`),n=N(e,`float32`);return b(t,n)}let n=T(D(e),t);return g.makeTensor(n,e,t)}
/**
* @license
* Copyright 2019 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function ai(e,t,n){let r=function(e,t,n){let r=0,i=e.length,a=0,o=!1;for(;r<i;){a=r+(i-r>>>1);let s=n(t,e[a]);s>0?r=a+1:(i=a,o=!s)}return o?r:-r-1}(e,t,n||oi),i=r<0?-(r+1):r;e.splice(i,0,t)}function oi(e,t){return e>t?1:e<t?-1:0}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function si(e,t,n,r,i){return P(e,t,n,r,i,0)}function ci(e,t,n,r,i,a){return P(e,t,n,r,i,0,!1,a,!0)}function li(e,t,n,r,i,a){return P(e,t,n,r,i,a,!0)}function P(e,t,n,r,i,a,o=!1,s=!1,c=!1){let l=[];for(let e=0;e<t.length;e++)t[e]>i&&l.push({score:t[e],boxIndex:e,suppressBeginIndex:0});l.sort(F);let u=a>0?-.5/a:0,d=[],f=[];for(;d.length<n&&l.length>0;){let t=l.pop(),{score:n,boxIndex:a,suppressBeginIndex:o}=t;if(n<i)break;let s=!1;for(let n=d.length-1;n>=o;--n){let o=ui(e,a,d[n]);if(o>=r){s=!0;break}if(t.score*=di(r,u,o),t.score<=i)break}t.suppressBeginIndex=d.length,s||(t.score===n?(d.push(a),f.push(t.score)):t.score>i&&ai(l,t,F))}let p=d.length,m=n-p;s&&m>0&&(d.push(...Array(m).fill(0)),f.push(...Array(m).fill(0)));let h={selectedIndices:d};return o&&(h.selectedScores=f),c&&(h.validOutputs=p),h}function ui(e,t,n){let r=e.subarray(t*4,t*4+4),i=e.subarray(n*4,n*4+4),a=Math.min(r[0],r[2]),o=Math.min(r[1],r[3]),s=Math.max(r[0],r[2]),c=Math.max(r[1],r[3]),l=Math.min(i[0],i[2]),u=Math.min(i[1],i[3]),d=Math.max(i[0],i[2]),f=Math.max(i[1],i[3]),p=(s-a)*(c-o),m=(d-l)*(f-u);if(p<=0||m<=0)return 0;let h=Math.max(a,l),g=Math.max(o,u),_=Math.min(s,d),v=Math.min(c,f),O=Math.max(_-h,0)*Math.max(v-g,0);return O/(p+m-O)}function di(e,t,n){let r=Math.exp(t*n*n);return n<=e?r:0}function F(e,t){return e.score-t.score||e.score===t.score&&t.boxIndex-e.boxIndex}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function I(e){let t=new Float32Array(e.length);for(let n=0;n<e.length;++n)t[n]=Math.abs(e[n]);return t}const ea={kernelName:`Abs`,backendName:`cpu`,kernelFunc:e=>{let{x:t}=e.inputs,n=e.backend;M(t,`abs`);let r=new Float32Array(D(t.shape));return r=I(n.data.get(t.dataId).values),n.makeOutput(r,t.shape,t.dtype)}};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function L(e){return(t,n,r,i,a)=>{let o=dn(t,n),s=o.length,c=C(o),l=D(o),u=h(a,l),d=t.length,f=n.length,p=C(t),g=C(n),_=j(t,o),v=j(n,o);if(_.length+v.length===0)for(let t=0;t<u.length;++t)u[t]=e(r[t%r.length],i[t%i.length]);else for(let t=0;t<u.length;++t){let n=m(t,s,c),a=n.slice(-d);_.forEach(e=>a[e]=0);let o=k(a,d,p),l=n.slice(-f);v.forEach(e=>l[e]=0);let h=k(l,f,g);u[t]=e(r[o],i[h])}return[u,o]}}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function R(e){let{inputs:t,backend:n}=e,{real:r,imag:i}=t,a=n.data.get(r.dataId).values,o=n.data.get(i.dataId).values,s=n.makeTensorInfo(r.shape,`complex64`),c=n.data.get(s.dataId);return c.complexTensorInfos={real:n.makeTensorInfo(r.shape,`float32`,a),imag:n.makeTensorInfo(i.shape,`float32`,o)},s}const ta={kernelName:de,backendName:`cpu`,kernelFunc:R};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function z(e,t,n=`float32`){if(n===`complex64`)return R({inputs:{real:z(e,t,`float32`),imag:z(e,t,`float32`)},backend:e});let r=T(D(t),n);return e.makeTensorInfo(t,n,r)}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function B(e){let{inputs:t,backend:n}=e,{x:r}=t;return n.incRef(r.dataId),{dataId:r.dataId,shape:r.shape,dtype:r.dtype}}const na={kernelName:v,backendName:`cpu`,kernelFunc:B};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function V(e){let{inputs:t,backend:n}=e,{input:r}=t,i=n.data.get(r.dataId).complexTensorInfos.real,a=n.data.get(i.dataId).values;return n.makeTensorInfo(i.shape,i.dtype,a)}const ra={kernelName:n,backendName:`cpu`,kernelFunc:V};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function ia(e,t,n,r){if(r===`int32`)return[t,`int32`,Int32Array.from(e)];if(r===`bool`){let r=ri([0],n),[i,a]=L((e,t)=>e===t?0:1)(t,[],e,r,`bool`);return[a,`bool`,i]}throw Error(`Error in Cast: failed to cast ${n} to ${r}`)}function H(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{dtype:a}=r;if(a===`complex64`){if(i.dtype===`complex64`)return B({inputs:{x:i},backend:n});let e=z(n,i.shape,i.dtype),t=H({inputs:{x:i},backend:n,attrs:{dtype:`float32`}}),r=R({inputs:{real:t,imag:e},backend:n});return n.disposeIntermediateTensorInfo(e),n.disposeIntermediateTensorInfo(t),r}if(i.dtype===`complex64`){let e=V({inputs:{input:i},backend:n}),t=H({inputs:{x:e},backend:n,attrs:{dtype:a}});return n.disposeIntermediateTensorInfo(e),t}if(!tr(i.dtype,a)){let e=B({inputs:{x:i},backend:n});return{dataId:e.dataId,shape:e.shape,dtype:a}}let[o,s,c]=ia(n.data.get(i.dataId).values,i.shape,i.dtype,a);return n.makeTensorInfo(o,s,c)}const aa={kernelName:ee,backendName:`cpu`,kernelFunc:H};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function U(e,t,n,r){return n==null?({inputs:n,backend:i})=>{let{a,b:o}=n;M([a,o],e);let s=i.data.get(a.dataId).values,c=i.data.get(o.dataId).values,l=a.dtype===`string`?A(s):s,u=a.dtype===`string`?A(c):c,d=r||a.dtype,[f,p]=t(a.shape,o.shape,l,u,d);return i.makeTensorInfo(p,d,f)}:({inputs:e,backend:i})=>{let{a,b:o}=e;if(a.dtype===`complex64`||o.dtype===`complex64`){let e=H({inputs:{x:a},backend:i,attrs:{dtype:`complex64`}}),t=i.data.get(e.dataId),r=t.complexTensorInfos.real,s=t.complexTensorInfos.imag,c=i.data.get(r.dataId).values,l=i.data.get(s.dataId).values,u=H({inputs:{x:o},backend:i,attrs:{dtype:`complex64`}}),d=i.data.get(u.dataId),f=d.complexTensorInfos.real,p=d.complexTensorInfos.imag,m=i.data.get(f.dataId).values,h=i.data.get(p.dataId).values,[g,_,v]=n(a.shape,o.shape,c,l,m,h),O=i.makeTensorInfo(v,`float32`,g),b=i.makeTensorInfo(v,`float32`,_),x=R({inputs:{real:O,imag:b},backend:i});return i.disposeIntermediateTensorInfo(e),i.disposeIntermediateTensorInfo(u),i.disposeIntermediateTensorInfo(O),i.disposeIntermediateTensorInfo(b),x}{let e=i.data.get(a.dataId).values,n=i.data.get(o.dataId).values,s=r||a.dtype,[c,l]=t(a.shape,o.shape,e,n,s);return i.makeTensorInfo(l,s,c)}}}function W(e){return(t,n,r,i,a,o)=>{let s=dn(t,n),c=D(s),l=s.length,u=C(s),d=h(`float32`,c),f=h(`float32`,c),p=j(t,s),g=j(n,s),_=le(r,i),v=le(a,o),O=t.length,b=C(t),x=n.length,ee=C(n);if(p.length+g.length===0)for(let t=0;t<d.length;t++){let n=t%_.length,r=t%v.length,i=e(_[n*2],_[n*2+1],v[r*2],v[r*2+1]);d[t]=i.real,f[t]=i.imag}else for(let t=0;t<d.length;t++){let n=m(t,l,u),r=n.slice(-O);p.forEach(e=>r[e]=0);let i=k(r,O,b),a=n.slice(-x);g.forEach(e=>a[e]=0);let o=k(a,x,ee),s=e(_[i*2],_[i*2+1],v[o*2],v[o*2+1]);d[t]=s.real,f[t]=s.imag}return[d,f,s]}}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const oa=L(((e,t)=>e+t)),sa=U(`Add`,oa,W(((e,t,n,r)=>({real:e+n,imag:t+r})))),ca={kernelName:`Add`,backendName:`cpu`,kernelFunc:sa};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function la(e,t,n,r,i){let a=D(r),o=T(i,n);for(let n=0;n<e.length;n++){let r=e[n];if(r<0)throw Error(`Input x must be non-negative!`);r>=i||(a>0?o[r]+=t[n]:o[r]+=1)}return o}function ua(e,t,n,r=!1){let i=e.shape[0],a=e.shape[1],o=f([i,n],t.dtype);for(let s=0;s<i;s++)for(let i=0;i<a;i++){let a=e.get(s,i);if(a<0)throw Error(`Input x must be non-negative!`);a>=n||(r?o.set(1,s,a):t.size>0?o.set(o.get(s,a)+t.get(s,i),s,a):o.set(o.get(s,a)+1,s,a))}return o}
/**
* @license
* Copyright 2023 Google LLC.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const da=L(((e,t)=>e&t)),eo=U(c,da),to={kernelName:c,backendName:`cpu`,kernelFunc:eo};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function G(e){return(t,n,r)=>{let i=u(n,t.length);for(let n=0;n<t.length;++n)i[n]=e(t[n],r);return i}}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function K(e,t,n){return q(e,G(t),n)}function q(e,t,n){return({inputs:r,attrs:i,backend:a})=>{let{x:o}=r;M(o,e);let s=a.data.get(o.dataId).values,c;if(o.dtype===`string`){if(!Array.isArray(s))throw Error(`String tensor's value was not an instance of Array`);c=A(s)}else c=s;let l=n||o.dtype,u=t(c,l,i);return a.makeTensorInfo(o.shape,l,u)}}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const no=G(e=>Math.ceil(e)),ro=q(rr,no),io={kernelName:rr,backendName:`cpu`,kernelFunc:ro},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
ao=L((e,t)=>+(e===t)),oo=U(cn,ao,null,`bool`),so={kernelName:cn,backendName:`cpu`,kernelFunc:oo},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
sr=G(e=>Math.exp(e)),lo=q(`Exp`,sr,`float32`),uo={kernelName:`Exp`,backendName:`cpu`,kernelFunc:lo},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
es=G(e=>Math.expm1(e)),ts=q(dr,es),ns={kernelName:dr,backendName:`cpu`,kernelFunc:ts},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
rs=G(e=>Math.floor(e)),is=q(ne,rs),as={kernelName:ne,backendName:`cpu`,kernelFunc:is},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
os=L((e,t)=>Math.floor(e/t)),ss=U(a,os,null,`int32`),lt={kernelName:a,backendName:`cpu`,kernelFunc:ss};
/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function ls(e,t,n,r,i,a,o,s,c){let l=f([r,a],n);for(let n=0;n<r;n++){let r=[],u=0;for(let t=0;t<i;t++){let a=e[n*i+t];u+=a*o[t],r.push(a)}if(u<0||u>=c/a)throw Error(`Invalid indices: ${r} does not index into ${s}`);for(let e=0;e<a;e++)l.values[n*a+e]=t.get(...t.indexToLoc(u*a+e))}return l}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function lr(e,t,n){let r=f(n,e.dtype);for(let n=0;n<r.size;++n){let i=r.indexToLoc(n).slice(),a=i[0],o=i[2],s=t.locToIndex([a,o]);i[2]=t.values[s];let c=e.locToIndex(i);0<=c&&c<e.values.length&&(r.values[n]=e.values[c])}return r}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const dt=L((e,t)=>+(e>t)),ec=U(t,dt,null,`bool`),tc={kernelName:t,backendName:`cpu`,kernelFunc:ec},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
nc=L((e,t)=>+(e>=t)),rc=U(rt,nc,null,`bool`),ic={kernelName:rt,backendName:`cpu`,kernelFunc:rc},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
ac=L((e,t)=>+(e<t)),oc=U(ue,ac,null,`bool`),ar={kernelName:ue,backendName:`cpu`,kernelFunc:oc},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
cc=L((e,t)=>+(e<=t)),lc=U(d,cc,null,`bool`),uc={kernelName:d,backendName:`cpu`,kernelFunc:lc};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function dc(e,t,n){let r=(t-e)/(n-1),i=T(n,`float32`);i[0]=e;for(let e=1;e<i.length;e++)i[e]=i[e-1]+r;return i}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const el=G(e=>Math.log(e)),tl={kernelName:`Log`,backendName:`cpu`,kernelFunc:q(`Log`,el)};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function nl(e,t,n,r){let i=h(r,D(n));for(let n=0;n<i.length;++n){let r=n*t,a=e[r];for(let n=0;n<t;++n){let t=e[r+n];(Number.isNaN(t)||t>a)&&(a=t)}i[n]=a}return i}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const rl=L(((e,t)=>Math.max(e,t))),il=U(E,rl),al={kernelName:E,backendName:`cpu`,kernelFunc:il},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
ol=L(((e,t)=>Math.min(e,t))),sl=U(co,ol),cl={kernelName:co,backendName:`cpu`,kernelFunc:sl},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
J=L(((e,t)=>e*t)),ll=W(((e,t,n,r)=>({real:e*n-t*r,imag:e*r+t*n}))),ul=U(en,J,ll),dl={kernelName:en,backendName:`cpu`,kernelFunc:ul};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function eu(e,t,n){let r=et(-1,n);return J([],t,r,e,n)}const tu={kernelName:`Neg`,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t;M(r,`neg`);let[i,a]=eu(n.data.get(r.dataId).values,r.shape,r.dtype);return n.makeTensorInfo(a,r.dtype,i)}},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
nu=L(((e,t)=>e===t?0:1)),ru=U(w,nu,null,`bool`),iu={kernelName:w,backendName:`cpu`,kernelFunc:ru};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function Y(e,t,n,r,i){let a=t.length,o=D(t),s=C(t),c=C(i),l=h(n,D(i));for(let t=0;t<o;++t){let n=m(t,a,s),i=Array(n.length);for(let e=0;e<i.length;e++)i[e]=n[r[e]];let o=k(i,a,c);l[o]=e[t]}return l}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function X(e){let{inputs:t,attrs:n,backend:r}=e,{x:i}=t,{perm:a}=n;M(i,`transpose`);let o=i.shape.length,s=Array(o);for(let e=0;e<s.length;e++)s[e]=i.shape[a[e]];let c=Y(r.data.get(i.dataId).values,i.shape,i.dtype,a,s);return{dataId:r.write(c,s,i.dtype),shape:s,dtype:i.dtype}}const au={kernelName:se,backendName:`cpu`,kernelFunc:X};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function ou(e,t,n,r){let[i,a]=nn(e,r),o=l(t,`int32`),s=T(D(i),o),c=D(a);for(let e=0;e<s.length;++e){let t=e*c,r=1;for(let e=0;e<c;++e)r*=n[t+e];s[e]=r}return{outVals:s,outShape:i,outDtype:o}}const su={kernelName:oe,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r;M(i,`prod`);let s=i.shape.length,c=sc(a,i.shape),l=on(c,s),u=c,d=i,f=[];l!=null&&(d=X({inputs:{x:i},backend:n,attrs:{perm:l}}),f.push(d),u=sn(u.length,s));let p=n.data.get(d.dataId).values,{outVals:m,outShape:h,outDtype:g}=ou(d.shape,d.dtype,p,u),_=h;return o&&(_=an(h,c)),f.forEach(e=>n.disposeIntermediateTensorInfo(e)),n.makeTensorInfo(_,g,m)}};
/**
* @license
* Copyright 2022 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function cu(e,t){let n=e.slice(0,t);for(;n.length<t;)n.push(1);for(let r=t;r<e.length;r++)n[t-1]*=e[r];return n}function lu(e,t,n,r,i,a,o,s){if(e.length===0)throw Error(`paramsNestedSplits must be non empty`);if(t[0].length===0)throw Error(`Split tensors must not be scalars`);if(function(e,t,n){e.forEach((e,r)=>{if(e<0||e>=n){let i=m(r,t.length,C(t)).join(`,`);throw Error(`indices[${i}] = ${e} is not in [0, ${n})`)}})}(a,o,t[0][0]-1),r.length===0)throw Error(`params.rank must be nonzero`);let{outSplits:c,valueSlices:l,numValues:d}=function(e,t,n,r){let i=[],a=0,o=t.length-1+n.length,s=Array(o).fill(null).map(()=>[0]);for(let e=0;e<n.length;++e){let t=n[e],i=e===n.length-1?r:n[e+1].length;if(t.length===0)throw Error(`Ragged splits may not be empty`);if(t[0]<0)throw Error(`Ragged splits must be non-negative`);if(t[t.length-1]>i)throw Error(`Ragged splits must not point past values`);for(let e=1;e<t.length;++e)if(t[e-1]>t[e])throw Error(`Ragged splits must be sorted in ascending order`)}let c=1;for(let e=0;e<t.length-1;++e){c*=t[e];let n=t[e+1];for(let t=1;t<c+1;++t)s[e].push(t*n)}for(let r=0;r<e.length;++r){let o=e[r],c=e[r]+1;for(let e=0;e<n.length;++e){let r=n[e],i=e+t.length-1;if(i>=0){let e=s[i],t=e[e.length-1]-r[o];for(let e=o;e<c;++e)s[i].push(r[e+1]+t)}o=r[o],c=r[c]}c!==o&&(i.push([o,c]),a+=c-o)}return{outSplits:s,valueSlices:i,numValues:a}}(a,o,e,r[0]),f=function(e){let t=[];for(let n=0;n<e.length;++n){let r=e[n].length,i=u(`int32`,r);t.push(i),e[n].forEach((e,t)=>i[t]=e)}return t}(c),p=function(e,t,n,r,i){let a=t.slice();a[0]=i;let o=u(n,D(a)),s=e.length;return function(e,t,n,r,i,a){let o=cu(t,2)[1],s=cu(a,2)[1],c=0;for(let t of n)for(let n=t[0];n<t[1];++n){for(let t=0;t<r;++t)i[c*s+t]=e[n*o+t];++c}}(e,t,r,s===0?0:s/t[0],o,a),[o,a]}(n,r,i,l,d);return[f,p[0],p[1]]}
/**
* @license
* Copyright 2022 Google LLC.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const uu=0x7fffffff;function du(e,t,n,r,i,a,o){if(t.length>1)throw Error(`starts must be a scalar or vector`);if(i.length>1)throw Error(`limits must be a scalar or vector`);if(o.length>1)throw Error(`deltas must be a scalar or vector`);let s=t.length===0,c=i.length===0,l=o.length===0,d=[];s||d.push(t[0]),c||d.push(i[0]),l||d.push(o[0]);for(let e=1;e<d.length;++e)if(d[e]!==d[e-1])throw Error(`starts, limits, and deltas must have the same shape`);let f=d.length===0?1:d[0],p=u(`int32`,f+1);p[0]=0;for(let t=0;t<f;++t){let n=s?e[0]:e[t],i=c?r[0]:r[t],o=l?a[0]:a[t],u;if(o===0)throw Error(`Requires delta != 0`);if(o>0&&i<n||o<0&&i>n)u=0;else if((u=Math.ceil(Math.abs((i-n)/o)))>uu)throw Error(`Requires ((limit - start) / delta) <= ${uu}`);p[t+1]=p[t]+u}let m=p[f],h=u(n,m),g=0;for(let t=0;t<f;++t){let n=p[t+1]-p[t],r=s?e[0]:e[t],i=l?a[0]:a[t];for(let e=0;e<n;++e)h[g++]=r,r+=i}return[p,h]}
/**
* @license
* Copyright 2022 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
var Z=it,ed=class e{constructor(e,t,n,r,i,a,o,s,c,l){this.shape=e,this.shapeShape=t,this.values=n,this.valuesShape=r,this.valuesDType=i,this.defaultValue=a,this.defaultValueShape=o,this.rowPartitionValues=s,this.rowPartitionValuesShapes=c,this.rowPartitionTypes=st(l),this.raggedRank=ot(this.rowPartitionTypes)}getRowPartitionTypeByDimension(e){return this.rowPartitionTypes[0]===Z.FIRST_DIM_SIZE?this.rowPartitionTypes[e+1]:this.rowPartitionTypes[e]}getRowPartitionTensor(e){return this.rowPartitionTypes[0]===Z.FIRST_DIM_SIZE?this.rowPartitionValues[e+1]:this.rowPartitionValues[e]}getMaxWidth(t){let n=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case Z.VALUE_ROWIDS:return e.getMaxWidthValueRowID(n);case Z.ROW_SPLITS:return e.getMaxWidthRowSplit(n);default:throw Error(`Cannot handle partition type ${Z[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(e){let t=e.length;if(t===0||t===1)return 0;let n=0;for(let r=0;r<t-1;++r){let t=e[r+1]-e[r];t>n&&(n=t)}return n}static getMaxWidthValueRowID(e){let t=e.length;if(t===0)return 0;let n=0,r=e[0],i=0;for(let a=1;a<t;++a){let t=e[a];t!==r&&(r=t,i=Math.max(a-n,i),n=a)}return Math.max(t-n,i)}tensorShapeFromTensor(e,t,n=!0){if(t.length===0){if(e[0]===-1)return[];throw Error(`The only valid scalar shape tensor is the fully unknown shape specified as -1.`)}return nd(e,n)}calculateOutputSize(e){let t=this.valuesShape,n=this.defaultValueShape;ct(n,t);let r=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=at(this.raggedRank,r,t);i[0]<0&&(i[0]=e);for(let e=1;e<=this.raggedRank;++e)i[e]<0&&(i[e]=this.getMaxWidth(e));return i}calculateFirstParentOutputIndex(e,t,n){let r=Math.min(e,n),i=[],a=0;for(let e=0;e<r;++e,a+=t)i.push(a);for(let t=r;t<e;++t)i.push(-1);return _(i.length===e,()=>`Final length of result must be equal to firstDimension.`),i}calculateOutputIndexRowSplit(e,t,n,r){let i=e.length,a=[];for(let o=0;o<i-1;++o){let i=e[o+1]-e[o],s=Math.min(r,i),c=t[o];c===-1&&(s=0);for(let e=0;e<s;++e)a.push(c),c+=n;for(let e=0;e<i-s;++e)a.push(-1)}if(i>0&&a.length!==e[i-1])throw Error(`Invalid row split size.`);return a}calculateOutputIndexValueRowID(e,t,n,r){let i=e.length,a=[];if(i===0)return[];let o=0,s=e[0];if(s>=t.length)throw Error(`Got currentValueRowId=${s}, which is not less than ${t.length}`);let c=t[s];a.push(c);for(let l=1;l<i;++l){let i=e[l];if(i===s)c>=0&&(++o<r?c+=n:c=-1);else{if(o=0,s=i,i>=t.length)throw Error(`Got nextValueRowId=${i} which is not less than ${t.length}`);c=t[i]}a.push(c)}if(a.length!==e.length)throw Error(`Invalid row ids.`);return a}calculateOutputIndex(e,t,n,r){let i=this.getRowPartitionTensor(e),a=this.getRowPartitionTypeByDimension(e);switch(a){case Z.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(i,t,n,r);case Z.ROW_SPLITS:if(i.length-1>t.length)throw Error(`Row partition size is greater than output size: ${i.length-1} > ${t.length}`);return this.calculateOutputIndexRowSplit(i,t,n,r);default:throw Error(`Unsupported partition type: ${Z[a]}`)}}getFirstDimensionSize(){let e=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw Error(`No row_partition_types given.`);let t=this.rowPartitionTypes[0];switch(t){case Z.FIRST_DIM_SIZE:return e[0];case Z.VALUE_ROWIDS:throw Error(`Cannot handle VALUE_ROWIDS in first dimension.`);case Z.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw Error(`Cannot handle type ${Z[t]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw Error(`Invalid first partition input. Tensor requires at least one element.`);let e=this.getFirstDimensionSize(),t=this.calculateOutputSize(e),n=Array(this.raggedRank+1);n[n.length-1]=1;for(let e=n.length-2;e>=0;--e)n[e]=n[e+1]*t[e+1];let r=nd(t,!1),i=u(this.valuesDType,D(r));if(n[0]*t[0]>0){let a=this.calculateFirstParentOutputIndex(e,n[0],t[0]);for(let e=1;e<=this.raggedRank;++e)a=this.calculateOutputIndex(e-1,a,n[e],t[e]);this.setOutput(this.raggedRank,a,i,r)}return[r,i]}setOutput(e,t,n,r){if(n.length===0)return;let i=this.values,a=r.slice();a=a.slice(e+1);let o=D(a),s=t.length,c=this.defaultValue;if(c.length!==o&&c.length!==1){let e=this.defaultValueShape;re(()=>{let t=nt(c,e);c=ii(t,a).dataSync()})}let l=0,u=0,d=0;for(let e=0;e<=s;++e){let r=e<s?t[e]:-1;if(r===d)++d;else{if(u<d){let e=i.subarray(l*o);td(n.subarray(u*o),e,(d-u)*o)}if(e>=s){let e=n.length;r=Math.floor(e/o)}if(r>d){if(this.defaultValue.length===1)n.subarray(d*o,r*o).fill(this.defaultValue[0]),d=r;else for(;r>d;)td(n.slice(d*o),c,o),++d}r<0?(l=e+1,u=d):(l=e,u=d,d=u+1)}}}};function td(e,t,n){for(let r=0;r<n;r++)e[r]=t[r]}function nd(e,t){let n=[];for(let r of e){if(r<0){if(!t)throw Error(`Dimension ${r} must be >= 0`);if(r<-1)throw Error(`Dimension ${r} must be >= -1`);r=-1}n.push(r)}return n}function rd(e,t,n,r,i,a,o,s,c,l){return new ed(e,t,n,r,i,a,o,s,c,l).compute()}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const id=G(e=>1/Math.sqrt(e)),ad=q(ce,id),od={kernelName:ce,backendName:`cpu`,kernelFunc:ad};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function sd(e,t,n,r,i,a,o,s,c,l){let u=[r/i,i],d=e.values,p=t.values;if(r===0)return f(n,t.dtype);let m=c instanceof er?c:f(u,t.dtype);typeof c==`string`||typeof c==`number`?m.values.fill(c):typeof c==`boolean`&&m.values.fill(+c);for(let e=0;e<a;e++){let a=[],c=0;for(let t=0;t<o;t++){let n=d[e*o+t];a.push(n),c+=n*s[t]}if(c<0||c>=r/i)throw Error(`Invalid indices: ${a} does not index into ${n}`);for(let n=0;n<i;n++)l?m.values[c*i+n]+=p[e*i+n]:m.values[c*i+n]=t.rank===0?p[0]:p[e*i+n]}return m}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const cd=G(e=>1/(1+Math.exp(-e))),ld=K(p,e=>1/(1+Math.exp(-e))),ud={kernelName:p,backendName:`cpu`,kernelFunc:ld};
/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function dd(e,t,n,r,i,a,c){let l=t[0],d=a[0],f=Array(d),p=Array(l),m=t[1];if(d===0){if(l!==0)throw Error(s(l));let e=u(n,0),t=u(i,0);return[e,[0,m],t,f,p]}let h=!0,g=0,_=Array(d).fill(0);for(let t=0;t<l;++t){let n=e[t*m];if(n<0)throw Error(o(t,n));if(n>=d)throw Error(O(t,n,d));++_[n],h&&=n>=g,g=n}let v=!0;for(let e=0;e<d;++e){let t=_[e]===0;f[e]=t,v&&=!t,_[e]=Math.max(_[e],1),e>0&&(_[e]+=_[e-1])}if(v&&h){for(let e=0;e<l;++e)p[e]=e;return[e,[l,m],r,f,p]}{let t=_[d-1],a=u(n,t*m),o=u(i,t),s=Array(d).fill(0);for(let t=0;t<l;++t){let n=e[t*m],i=s[n],c=(n===0?0:_[n-1])+i;s[n]++;for(let n=0;n<m;++n)a[c*m+n]=e[t*m+n];o[c]=r[t],p[t]=c}for(let e=0;e<d;++e)if(s[e]===0){let t=e===0?0:_[e-1];a[t*m+0]=e;for(let e=1;e<m;++e)a[t*m+e]=0;o[t]=c}return[a,[t,m],o,f,p]}}
/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function Q(e,t,n,r,a){let o=D(r),s=t[0],c=a.length,l=[],d=1,f=-1;for(let e=0;e<c;++e){let t=a[e];if(t===-1){if(f!==-1)throw Error(ei(f,e));f=e,l.push(1)}else{if(t<0)throw Error(ae(e,t));d*=t,l.push(t)}}if(f!==-1){if(d<=0)throw Error(ti());let e=Math.trunc(o/d);if(d*e!==o)throw Error(i(r,l));l[f]=e}if(D(l)!==o)throw Error(te(r,l));let p=r.length,m=[];if(p>0){m[p-1]=1;for(let e=p-2;e>=0;--e)m[e]=m[e+1]*r[e+1]}let h=[];if(c>0){h[c-1]=1;for(let e=c-2;e>=0;--e)h[e]=h[e+1]*l[e+1]}let g=u(n,s*c);for(let t=0;t<s;++t){let n=0;for(let r=0;r<p;++r)n+=e[t*p+r]*m[r];for(let e=0;e<c;++e)g[t*c+e]=Math.trunc(n/h[e]),n%=h[e]}return[g,[s,c],l]}
/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function ef(e,t,n,r,i,a=!1,o=0){let s=r.length,c=[t[0],e.length/t[0]],l=c[1],d=s>0?i[s-1]+1:0;if(d<0)throw Error(ur());let f=t.slice();f[0]=d;let p=f.reduce((e,t)=>e*t,1),m=u(n,p);if(s===0)return d>0&&m.fill(o),[m,f];if(d<=0)throw Error(ur());let h=0,g=1,_=0,v=i[h];for(;;){let t=0;if(g<s){if(t=i[g],v===t){++g;continue}if(v>=t)throw Error(ni())}if(v<0||v>=d)throw Error(rn(v,d));v>_&&m.fill(o,_*l,v*l);for(let t=h;t<g;++t){let n=r[t];if(n<0||n>=c[0])throw Error(tt(t,r[t],c[0]));for(let t=0;t<l;t++)m[v*l+t]+=e[n*l+t]}if(a)for(let e=0;e<l;e++)m[v*l+e]/=g-h;if(h=g,++g,_=v+1,v=t,g>s)break}return _<d&&m.fill(o,_*l,d*l),[m,f]}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the License);
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an AS IS BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const tf=G(e=>Math.sqrt(e)),nf=K(cs,e=>Math.sqrt(e)),rf={kernelName:cs,backendName:`cpu`,kernelFunc:nf},
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
af=L(((e,t)=>{let n=e-t;return n*n})),of=U(us,af),sf={kernelName:us,backendName:`cpu`,kernelFunc:of},
/**
* @license
* Copyright 2023 Google LLC.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
cf=G((e,t)=>{let{pattern:n,replaceGlobal:r,rewrite:i}=t;return e.replace(new RegExp(n,r?`g`:``),i)}),lf=q(ds,cf),uf={kernelName:ds,backendName:`cpu`,kernelFunc:lf};
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function df(e,t,n,r){let i=f(e,t.dtype);for(let e=0;e<i.size;e++){let a=i.indexToLoc(e),o=Array(a.length);for(let e=0;e<o.length;e++)o[e]=a[e]*n[e]+r[e];i.set(t.get(...o),...a)}return i}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const ep=L(((e,t)=>e-t)),tp=U(`Sub`,ep,W(((e,t,n,r)=>({real:e-n,imag:t-r})))),np={kernelName:`Sub`,backendName:`cpu`,kernelFunc:tp};
/**
* @license
* Copyright 2019 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
function rp(e,t){let n=Array(e.rank);for(let r=0;r<n.length;r++)n[r]=e.shape[r]*t[r];let r=f(n,e.dtype);for(let t=0;t<r.values.length;++t){let n=r.indexToLoc(t),i=Array(e.rank);for(let t=0;t<i.length;t++)i[t]=n[t]%e.shape[t];let a=e.locToIndex(i);r.values[t]=e.values[a]}return r}
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
const $=(e,t)=>{let n=t.value-e.value;return n===0?e.index-t.index:n};function ip(e,t,n=0,r=e.length-1){for(;r>n;){if(r-n>600){let i=r-n+1,a=t-n+1,o=Math.log(i),s=.5*Math.exp(2*o/3),c=.5*Math.sqrt(o*s*(i-s)/i)*Math.sign(a-i/2);ip(e,t,Math.max(n,Math.floor(t-a*s/i+c)),Math.min(r,Math.floor(t+(i-a)*s/i+c)))}let i=e[t],a=n,o=r;for(y(e,n,t),$(e[r],i)>0&&y(e,n,r);a<o;){for(y(e,a,o),a++,o--;$(e[a],i)<0;)a+=1;for(;$(e[o],i)>0;)--o}$(e[n],i)===0?y(e,n,o):(o+=1,y(e,o,r)),o<=t&&(n=o+1),t<=o&&(r=o-1)}}function ap(e,t,n,r,i){let a=t[t.length-1],[o,s]=[e.length/a,a],c=h(n,o*r),l=h(`int32`,o*r);for(let t=0;t<o;t++){let n=t*s,a=e.subarray(n,n+s),o=Array(a.length);a.forEach((e,t)=>o[t]={value:e,index:t}),r<o.length&&(ip(o,r),o=o.slice(0,r)),i&&o.sort($);let u=t*r,d=c.subarray(u,u+r),f=l.subarray(u,u+r);for(let e=0;e<r;e++)d[e]=o[e].value,f[e]=o[e].index}let u=t.slice();return u[u.length-1]=r,[f(u,n,c),f(u,`int32`,l)]}var op=/* @__PURE__ */ e({addImpl:()=>oa,bincountImpl:()=>la,bincountReduceImpl:()=>ua,bitwiseAndImpl:()=>da,castImpl:()=>ia,ceilImpl:()=>no,concatImpl:()=>or,equalImpl:()=>ao,expImpl:()=>sr,expm1Impl:()=>es,floorDivImpl:()=>os,floorImpl:()=>rs,gatherNdImpl:()=>ls,gatherV2Impl:()=>lr,greaterEqualImpl:()=>nc,greaterImpl:()=>dt,lessEqualImpl:()=>cc,lessImpl:()=>ac,linSpaceImpl:()=>dc,logImpl:()=>el,maxImpl:()=>nl,maximumImpl:()=>rl,minimumImpl:()=>ol,multiplyImpl:()=>J,negImpl:()=>eu,notEqualImpl:()=>nu,prodImpl:()=>ou,raggedGatherImpl:()=>lu,raggedRangeImpl:()=>du,raggedTensorToTensorImpl:()=>rd,rangeImpl:()=>ut,rsqrtImpl:()=>id,scatterImpl:()=>sd,sigmoidImpl:()=>cd,simpleAbsImpl:()=>I,sliceImpl:()=>ir,sparseFillEmptyRowsImpl:()=>dd,sparseReshapeImpl:()=>Q,sparseSegmentReductionImpl:()=>ef,sqrtImpl:()=>tf,squaredDifferenceImpl:()=>af,staticRegexReplaceImpl:()=>cf,stridedSliceImpl:()=>df,stringNGramsImpl:()=>tn,stringSplitImpl:()=>nr,stringToHashBucketFastImpl:()=>ln,subImpl:()=>ep,tileImpl:()=>rp,topKImpl:()=>ap,transposeImpl:()=>Y,uniqueImpl:()=>cr});
/**
* @license
* Copyright 2020 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
export{U as $,nl as A,as as B,Y as C,dl as D,ul as E,ic as F,so as G,lo as H,tc as I,to as J,io as K,lr as L,dc as M,uc as N,cl as O,ar as P,ca as Q,ls as R,au as S,tu as T,uo as U,ns as V,oo as W,ua as X,la as Y,sa as Z,rd as _,np as a,na as at,su as b,sf as c,ta as ct,Q as d,si as dt,H as et,dd as f,ci as ft,od as g,sd as h,ii as ht,tp as i,B as it,tl as j,al as k,rf as l,L as lt,ud as m,N as mt,ap as n,V as nt,df as o,z as ot,ld as p,li as pt,K as q,rp as r,ra as rt,uf as s,R as st,op as t,aa as tt,ef as u,ea as ut,du as v,iu as w,X as x,lu as y,lt as z};