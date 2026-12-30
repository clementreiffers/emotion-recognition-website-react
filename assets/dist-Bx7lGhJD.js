import{r as e,t}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as o,$i as s,$o as i,$r as a,Aa as n,Ai as r,As as c,Ba as l,Bi as u,Bo as d,Bs as f,C as p,Ca as m,Ci as h,Cn as g,Cs as _,D as v,Da as y,Di as b,Ds as x,E as S,Ea as C,Ei as w,Er as T,Es as E,Fa as D,Fi as O,Fo as k,Ga as A,Go as j,Ha as M,Ho as N,Ia as ee,Ii as te,Io as P,It as F,Ja as ne,Ji as I,Jo as re,Ki as ie,Ko as ae,La as L,Ln as oe,Lo as se,Ls as R,Mi as ce,Mo as le,Na as ue,Ni as de,No as fe,O as pe,Oa as me,Oi as z,Pi as he,Po as ge,Ps as B,Q as _e,Qi as et,Qo as V,Ri as tt,Ro as nt,S as rt,Sa as it,Si as at,Sn as ot,Ss as st,T as ct,Ta as lt,Ti as H,Tn as ut,To as dt,Ts as ft,Ua as pt,Ui as mt,Uo as ht,Us as U,Va as gt,Vo as _t,Vs as en,Wi as tn,Wo as nn,Xa as rn,Xs as an,Ya as on,Yi as sn,Yo as cn,Ys as ln,Z as un,Zi as dn,Zo as fn,_ as pn,_a as mn,_c as hn,_o as gn,an as _n,ao as er,as as tr,b as nr,ba as rr,bn as ir,bo as ar,bs as or,c as sr,ca as cr,cn as lr,co as ur,cs as dr,dc as W,dn as fr,do as pr,ea as mr,eo as hr,es as gr,et as _r,f as ei,fo as ti,fs as ni,ft as ri,gi as ii,go as ai,gs as oi,gt as si,hi as ci,ho as li,hs as ui,ht as di,i as fi,in as G,io as pi,is as mi,ja as hi,ji as gi,jo as _i,js as ea,k as ta,ka as na,ki as ra,ko as ia,l as aa,la as oa,lo as sa,ls as ca,lt as la,m as ua,ma as da,mo as fa,ms as pa,mt as ma,n as ha,na as ga,ni as _a,no as eo,ns as to,nt as no,oa as ro,on as io,oo as ao,os as oo,pa as so,ps as co,pt as lo,qa as uo,qi as fo,qo as po,r as mo,ra as ho,rn as K,ro as go,rs as _o,s as es,sa as ts,sc as ns,sn as rs,ss as is,t as as,ta as os,to as ss,ts as cs,tt as ls,ui as us,ur as ds,us as fs,ut as ps,v as ms,va as hs,vc as gs,vi as _s,vo as ec,vr as tc,w as nc,wi as rc,wn as ic,wo as ac,ws as oc,x as sc,xa as cc,xi as lc,xn as uc,xo as dc,xs as fc,y as pc,yn as q,yo as mc,yt as hc,za as gc,zi as _c,zo as el}from"./Unique_impl-B-TYoOAP.js";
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
var J;{let e=J||={};e[e.float32=0]=`float32`,e[e.int32=1]=`int32`,e[e.bool=2]=`bool`,e[e.string=3]=`string`,e[e.complex64=4]=`complex64`}var tl;{let e=tl||={};e[e.linear=0]=`linear`,e[e.relu=1]=`relu`,e[e.relu6=2]=`relu6`,e[e.prelu=3]=`prelu`,e[e.leakyrelu=4]=`leakyrelu`,e[e.sigmoid=5]=`sigmoid`,e[e.elu=6]=`elu`}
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
let nl;const rl={kernelName:ea,backendName:`wasm`,setupFunc:function(e){nl=e.wasm.cwrap(ea,null,[`number`,`array`,`number`,`number`,`array`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{a:i,b:a,bias:o,preluActivationWeights:s}=t;if(i.dtype!==`float32`||a.dtype!==`float32`)throw Error(`_FusedMatMul for non non-float32 tensors not yet supported.`);let{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:d}=r,f=n.dataIdMap.get(i.dataId).id,p=n.dataIdMap.get(a.dataId).id,m=0;if(o!=null){let e=n.dataIdMap.get(o.dataId);if(e.shape.length!==1)throw Error(`_FusedMatMul only supports rank-1 bias but got rank ${e.shape.length}.`);m=e.id}let h=s==null?0:n.dataIdMap.get(s.dataId).id,g=tl[u];if(g==null)throw Error(`${u} activation not yet supported for FusedConv2D in the wasm backend.`);let _=c?i.shape[2]:i.shape[1],v=l?a.shape[1]:a.shape[2],y=fr(i.shape.slice(0,-2),a.shape.slice(0,-2)),b=n.makeOutput([...y,_,v],i.dtype),x=n.dataIdMap.get(b.dataId).id,S=new Uint8Array(new Int32Array(i.shape).buffer),C=new Uint8Array(new Int32Array(a.shape).buffer);return nl(f,S,i.shape.length,p,C,a.shape.length,c,l,g,m,h,d||0,x),b}};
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
function Y(e,t){let n;return{kernelName:e,backendName:`wasm`,setupFunc:function(t){n=t.wasm.cwrap(e,null,[`number`,`number`,`number`])},kernelFunc:function(e){let{backend:r,inputs:{x:i}}=e,a=r.dataIdMap.get(i.dataId).id,o=r.makeOutput(i.shape,t||i.dtype),s=r.dataIdMap.get(o.dataId).id;return W(o.shape)===0||n(a,J[i.dtype],s),o}}}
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
const il=Y(`Abs`),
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
al=Y(ci),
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
ol=Y(ii);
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
function X(e,t,n){let r;return{kernelName:e,backendName:`wasm`,setupFunc:function(t){r=t.wasm.cwrap(e,null,[`number`,`array`,`number`,`number`,`array`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:i}=e,{a,b:o}=i,s=t.dataIdMap.get(a.dataId).id,c=t.dataIdMap.get(o.dataId).id,l=n??a.dtype,u=fr(a.shape,o.shape),d=t.makeOutput(u,l);if(W(u)===0)return d;let f=new Uint8Array(new Int32Array(a.shape).buffer),p=new Uint8Array(new Int32Array(o.shape).buffer),m=t.dataIdMap.get(d.dataId).id;return r(s,f,a.shape.length,c,p,o.shape.length,J[a.dtype],m),d}}}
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
const sl=X(`Add`,!0);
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
let cl;const ll={kernelName:_s,backendName:`wasm`,setupFunc:function(e){cl=e.wasm.cwrap(_s,null,[`array`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n}=e,r=n.makeOutput(t[0].shape,t[0].dtype);if(W(r.shape)===0)return r;let i=t.map(e=>n.dataIdMap.get(e.dataId).id),a=new Uint8Array(new Int32Array(i).buffer),o=n.dataIdMap.get(r.dataId).id;return cl(a,i.length,J[r.dtype],o),r}};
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
function ul(e){let{inputs:{x:t},backend:n}=e;if(t.dtype===`string`)return T(n.readSync(t.dataId),t.shape,t.dtype);let r=n.makeOutput(t.shape,t.dtype),i=n.typedArrayFromHeap(t);return n.typedArrayFromHeap(r).set(i),r}const dl={kernelName:ue,backendName:`wasm`,kernelFunc:ul};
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
let fl;function pl(e){let{inputs:t,backend:n,attrs:r}=e,[i,a]=function(e,t){let n=[],r=[];for(let i=0;i<e.length;++i)e[i]!==1&&n.push(e[i]),e[t[i]]!==1&&r.push(t[i]);for(let e=0;e<r.length;++e){let t=-1;for(let n=0;n<r.length;++n)r[n]>=e&&(t===-1||r[t]>r[n])&&(t=n);r[t]=e}return[n,r]}(t.x.shape,r.perm),o=!0;for(let e=0;e<a.length;e++)a[e]!==e&&(o=!1);let s=function(e,t){let n=Array(e.length);for(let r=0;r<n.length;r++)n[r]=e[t[r]];return n}(t.x.shape,r.perm),c={dataId:t.x.dataId,shape:i,dtype:t.x.dtype};if(o){let e=ul({inputs:t,backend:n});return e.shape=s,e}let l=n.makeOutput(s,c.dtype),u=n.dataIdMap.get(c.dataId).id,d=n.dataIdMap.get(l.dataId).id,f=new Uint8Array(new Int32Array(a).buffer),p=new Uint8Array(new Int32Array(c.shape).buffer);return fl(u,p,c.shape.length,J[c.dtype],d,f,a.length),l}const ml={kernelName:ft,backendName:`wasm`,kernelFunc:pl,setupFunc:function(e){fl=e.wasm.cwrap(ft,null,[`number`,`array`,`number`,`number`,`number`,`array`,`number`])}};
/**
* @license
* Copyright 2020 Google Inc. All Rights Reserved.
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
function Z(e,t,n){let r=e.shape,i=e.shape.length,a=ns(t,r),o=a,s=io(o,i),c=null,l=!1;if(s!=null){let t=Array(i);for(let e=0;e<t.length;e++)t[e]=r[s[e]];o=rs(o.length,i),c=pl({inputs:{x:e},attrs:{perm:s},backend:n});let a=n.dataIdMap.get(e.dataId).id;n.dataIdMap.get(c.dataId).id!==a&&(l=!0)}return{transposed:c,originalAxes:a,axes:o,inputWasTransposed:l}}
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
let hl;const gl={kernelName:`All`,backendName:`wasm`,setupFunc:function(e){hl=e.wasm.cwrap(`All`,null,[`number, number, number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{axis:i,keepDims:a}=r,{x:o}=n,s=t.dataIdMap.get(o.dataId).id,c=o,{transposed:l,axes:u,originalAxes:d,inputWasTransposed:f}=Z(o,i,t);if(f){let e=t.dataIdMap.get(l.dataId).id;c=l,s=e}let p=c.shape.length;K(`all`,u,p);let[m,h]=G(c.shape,u),g=W(h),_=t.makeOutput(m,o.dtype);if(W(c.shape)!==0){let e=t.dataIdMap.get(_.dataId).id;hl(s,g,e)}return f&&t.disposeData(l.dataId),a&&(_.shape=_n(_.shape,d)),_}};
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
let _l;const eu={kernelName:`Any`,backendName:`wasm`,setupFunc:function(e){_l=e.wasm.cwrap(`Any`,null,[`number, number, number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{axis:i,keepDims:a}=r,{x:o}=n,s=t.dataIdMap.get(o.dataId).id,c=o,{transposed:l,axes:u,originalAxes:d,inputWasTransposed:f}=Z(o,i,t);if(f){let e=t.dataIdMap.get(l.dataId).id;c=l,s=e}let p=c.shape.length;K(`any`,u,p);let[m,h]=G(c.shape,u),g=W(h),_=t.makeOutput(m,o.dtype);if(W(c.shape)!==0){let e=t.dataIdMap.get(_.dataId).id;_l(s,g,e)}return f&&t.disposeData(l.dataId),a&&(_.shape=_n(_.shape,d)),_}};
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
function tu(e){let t;return{kernelName:e,backendName:`wasm`,setupFunc:function(n){t=n.wasm.cwrap(e,null,[`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:n,inputs:r,attrs:i}=e,{axis:a}=i,{x:o}=r,s=n.dataIdMap.get(o.dataId).id,c=s,l=o,{transposed:u,axes:d,inputWasTransposed:f}=Z(o,a,n);if(f){let e=n.dataIdMap.get(u.dataId).id;e!==s&&(l=u,c=e)}let p=l.shape.slice(0,-1),m=n.makeOutput(p,`int32`),h=n.dataIdMap.get(m.dataId).id,g=W(m.shape),_=l.shape[d[0]];return t(c,J[l.dtype],g,_,h),f&&n.disposeData(u.dataId),m}}}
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
const nu=tu(lc),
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
ru=tu(at),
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
iu=Y(h),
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
au=Y(rc),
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
ou=Y(H),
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
su=X(w,!1),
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
cu=Y(b);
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
let lu;const uu={kernelName:z,backendName:`wasm`,setupFunc:function(e){lu=e.wasm.cwrap(z,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,i=t.x,a=r.dataIdMap.get(i.dataId).id,{filterSize:o,strides:s,pad:c,dimRoundingMode:l}=n,u=ot(i.shape,o,s,1,c,l),d=u.filterHeight,f=u.filterWidth,p=u.padInfo.top,m=u.padInfo.right,h=u.padInfo.bottom,g=u.padInfo.left,_=u.strideHeight,v=u.strideWidth,y=u.inChannels;if(u.dataFormat!==`channelsLast`)throw Error(`wasm backend does not support dataFormat:'${u.dataFormat}'. Please use 'channelsLast'.`);if(u.dilationWidth!==1||u.dilationHeight!==1)throw Error(`was backend only supports average pooling with dilation = [1, 1], got [${u.dilationHeight}, ${u.dilationWidth}].`);let b=r.makeOutput(u.outShape,`float32`),x=r.dataIdMap.get(b.dataId).id;return lu(a,i.shape[0],i.shape[1],i.shape[2],d,f,p,m,h,g,_,v,y,x),b}};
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
let du;const fu={kernelName:ra,backendName:`wasm`,setupFunc:function(e){du=e.wasm.cwrap(`AvgPool3D`,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{filterSize:a,strides:o,pad:s,dimRoundingMode:c,dataFormat:l}=r,u=g(i.shape,a,o,1,s,c,l),d=n.makeOutput(u.outShape,i.dtype);return du(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(d.dataId).id,u.batchSize,u.inChannels,u.inDepth,u.inHeight,u.inWidth,u.outDepth,u.outHeight,u.outWidth,u.strideDepth,u.strideHeight,u.strideWidth,u.dilationDepth,u.dilationHeight,u.dilationWidth,u.effectiveFilterDepth,u.effectiveFilterHeight,u.effectiveFilterWidth,u.padInfo.front,u.padInfo.top,u.padInfo.left),d}};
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
let pu;const mu={kernelName:r,backendName:`wasm`,setupFunc:function(e){pu=e.wasm.cwrap(`AvgPool3DGrad`,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,{filterSize:o,strides:s,pad:c,dimRoundingMode:l}=r,u=g(a.shape,o,s,1,c,l),d=n.makeOutput(a.shape,a.dtype);return pu(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(d.dataId).id,u.batchSize,u.inChannels,u.inDepth,u.inHeight,u.inWidth,u.outDepth,u.outHeight,u.outWidth,u.strideDepth,u.strideHeight,u.strideWidth,u.dilationDepth,u.dilationHeight,u.dilationWidth,u.effectiveFilterDepth,u.effectiveFilterHeight,u.effectiveFilterWidth,u.padInfo.front,u.padInfo.top,u.padInfo.left,u.filterDepth,u.filterHeight,u.filterWidth),d}};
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
let hu;const gu={kernelName:gi,backendName:`wasm`,setupFunc:function(e){hu=e.wasm.cwrap(`AvgPoolGrad`,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,{filterSize:o,strides:s,pad:c}=r,l=ot(a.shape,o,s,1,c),u=n.makeOutput(a.shape,a.dtype);return hu(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(u.dataId).id,l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.effectiveFilterHeight,l.effectiveFilterWidth,l.padInfo.top,l.padInfo.left,l.filterHeight,l.filterWidth),u}};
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
function Q(e){let{inputs:t,attrs:n}=e,{x:r}=t,{shape:i}=n,a=W(r.shape),o=an(i,a);return R(a===W(o),()=>`new shape: ${o}, old shape: ${r.shape}. New shape and old shape must have the same number of elements.`),e.backend.incRef(r.dataId),{dataId:r.dataId,shape:o,dtype:r.dtype}}const _u={kernelName:k,backendName:`wasm`,kernelFunc:Q};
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
let ed;const td={kernelName:ce,backendName:`wasm`,setupFunc:function(e){ed=e.wasm.cwrap(ce,null,[`number`,`array`,`number`,`number`,`array`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{a:i,b:a}=t,{transposeA:o,transposeB:s}=r;if(i.dtype!==`float32`||a.dtype!==`float32`)throw Error(`BatchMatMul for non non-float32 tensors not yet supported.`);let c=i.shape.length,l=a.shape.length,u=o?i.shape[c-2]:i.shape[c-1],d=s?a.shape[l-1]:a.shape[l-2],f=o?i.shape[c-1]:i.shape[c-2],p=s?a.shape[l-2]:a.shape[l-1],m=i.shape.slice(0,-2),h=a.shape.slice(0,-2),g=W(m),_=W(h),v=fr(i.shape.slice(0,-2),a.shape.slice(0,-2)).concat([f,p]);R(u===d,()=>`Error in matMul: inner shapes (${u}) and (${d}) of Tensors with shapes ${i.shape} and ${a.shape} and transposeA=${o} and transposeB=${s} must match.`);let y=o?[g,u,f]:[g,f,u],b=s?[_,p,d]:[_,d,p],x=Q({inputs:{x:i},backend:n,attrs:{shape:y}}),S=Q({inputs:{x:a},backend:n,attrs:{shape:b}}),C=n.dataIdMap.get(x.dataId).id,w=n.dataIdMap.get(S.dataId).id,T=o?x.shape[2]:x.shape[1],E=s?S.shape[1]:S.shape[2],D=Math.max(g,_),O=n.makeOutput([D,T,E],x.dtype),k=n.dataIdMap.get(O.dataId).id,A=new Uint8Array(new Int32Array(x.shape).buffer),j=new Uint8Array(new Int32Array(S.shape).buffer);return ed(C,A,x.shape.length,w,j,S.shape.length,o,s,k),n.disposeData(x.dataId),n.disposeData(S.dataId),O.shape=v,O}};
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
function $(e){let{inputs:{x:t},attrs:{begin:n,size:r},backend:i}=e,[a,o]=di(t,n,r),s=ma(t.shape,a,o),c=i.readSync(t.dataId),l=i.makeOutput(o,t.dtype),u=U(t.shape),d=i.dataIdMap.get(l.dataId);if(s){let e=ri(a,u);return t.dtype===`string`?d.stringBytes=c.slice(e,e+W(o)):i.typedArrayFromHeap(l).set(c.subarray(e,e+W(o))),l}if(t.dtype===`string`)return d.stringBytes=es(c,a,o,t.shape,t.dtype),l;let f=i.typedArrayFromHeap(l),p=t.shape.length;if(p===2){let e=u[0],t=a,n=o,r=0,i=t[0],s=t[1],l=i+n[0];for(let t=i;t<l;t++){let i=t*e+s;f.set(c.subarray(i,i+n[1]),r),r+=n[1]}}else if(p===3){let e=u[0],t=u[1],n=a,r=o,i=0,s=n[0],l=n[1],d=n[2],p=s+r[0],m=l+r[1];for(let n=s;n<p;n++)for(let a=l;a<m;a++){let o=n*e+a*t+d;f.set(c.subarray(o,o+r[2]),i),i+=r[2]}}else if(p===4){let e=u[0],t=u[1],n=u[2],r=a,i=o,s=0,l=r[0],d=r[1],p=r[2],m=l+i[0],h=d+i[1],g=p+i[2],_=r[3];for(let r=l;r<m;r++)for(let a=d;a<h;a++)for(let o=p;o<g;o++){let l=r*e+a*t+o*n+_;f.set(c.subarray(l,l+i[3]),s),s+=i[3]}}else{let e=es(c,a,o,t.shape,t.dtype);f.set(e)}return l}const nd={kernelName:V,backendName:`wasm`,kernelFunc:$},rd={kernelName:de,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{blockShape:a,crops:s}=r,c=a.reduce((e,t)=>e*t),l=_e(i.shape,a,c),u=un(l.length,a.length),d=o(i.shape,a,c),f=_r(s,a.length),p=ls(d,s,a.length),m=Q({inputs:{x:i},backend:n,attrs:{shape:l}}),h=pl({inputs:{x:m},backend:n,attrs:{perm:u}}),g=Q({inputs:{x:h},backend:n,attrs:{shape:d}}),_=$({inputs:{x:g},backend:n,attrs:{begin:f,size:p}});return n.disposeData(m.dataId),n.disposeData(h.dataId),n.disposeData(g.dataId),_}};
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
let id;const ad={kernelName:he,backendName:`wasm`,setupFunc:function(e){id=e.wasm.cwrap(he,null,[`number`,`number`,`boolean`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{x:i,weights:a}=n,{size:o}=r,s=a.shape.reduce((e,t)=>e*t,1)!==0,c=i.shape.length===1?[o]:[i.shape[0],o],l=t.makeOutput(c,a.dtype);function u(e){return t.dataIdMap.get(e.dataId).id}return id(u(i),o,s,u(a),J[a.dtype],u(l)),l}},od=X(O,!0),sd={kernelName:te,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{s0:r,s1:i}=t,a=n.typedArrayFromHeap(r),o=n.typedArrayFromHeap(i),s=fr(Array.from(a),Array.from(o));return n.makeOutput([s.length],`int32`,void 0,new Int32Array(s))}};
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
function cd(e){let{inputs:{x:t},attrs:{dtype:n},backend:r}=e,i=r.makeOutput(t.shape,n),a=r.typedArrayFromHeap(t);return r.typedArrayFromHeap(i).set(a),i}const ld={kernelName:tt,backendName:`wasm`,kernelFunc:cd},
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
ud=Y(_c);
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
let dd;const fd={kernelName:u,backendName:`wasm`,setupFunc:function(e){dd=e.wasm.cwrap(u,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{clipValueMin:a,clipValueMax:o}=r,s=n.dataIdMap.get(i.dataId).id,c=n.makeOutput(i.shape,i.dtype),l=n.dataIdMap.get(c.dataId).id;return dd(s,a,o,l),c}};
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
function pd(e){let{inputs:t,backend:n}=e,r=ns(e.attrs.axis,t[0].shape)[0],i=t.map(e=>e.shape);la(i,r);let a=ps(t.map(e=>e.shape),r),o=t.filter(e=>W(e.shape)>0);if(o.length===1)return ul({inputs:{x:o[0]},backend:n});let s=n.makeOutput(a,t[0].dtype);if(W(a)===0)return s;if(o[0].dtype===`string`){let e=o.map(e=>{let t=[-1,W(e.shape.slice(r))];return Q({inputs:{x:e},backend:n,attrs:{shape:t}})}),i=e.map(e=>({vals:n.readSync(e.dataId),shape:e.shape}));a=ps(e.map(e=>e.shape),1);let c=e[0].shape[0]===1,l=aa(i,a,t[0].dtype,c);s.shape=ps(o.map(e=>e.shape),r);let u=n.dataIdMap.get(s.dataId);return u.stringBytes=ei(l),e.forEach(e=>n.disposeData(e.dataId)),s}let c=W(o[0].shape.slice(0,r)),l=0,u=o.map(e=>{let t=W(e.shape.slice(r));return l+=t,t}),d=o.map(e=>n.typedArrayFromHeap(e)),f=n.typedArrayFromHeap(s);for(let e=0;e<c;e++){let t=e*l;for(let n=0;n<d.length;n++){let r=u[n],i=e*r,a=d[n].subarray(i,i+r);f.set(a,t),t+=r}}return s}const md={kernelName:mt,backendName:`wasm`,kernelFunc:pd};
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
let hd;const gd={kernelName:tn,backendName:`wasm`,setupFunc:function(e){hd=e.wasm.cwrap(tn,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{x:i,filter:a}=t,o=r.dataIdMap.get(i.dataId).id,s=r.dataIdMap.get(a.dataId).id,{strides:c,dilations:l,pad:u,dimRoundingMode:d,dataFormat:f}=n,p=ic(f),m=q(i.shape,a.shape,c,l,u,d,!1,p),h=m.filterHeight,g=m.filterWidth,_=m.padInfo.top,v=m.padInfo.right,y=m.padInfo.bottom,b=m.padInfo.left,x=m.dilationHeight,S=m.dilationWidth,C=m.strideHeight,w=m.strideWidth,T=m.inChannels,E=m.outChannels,D=+(m.padInfo.type===`SAME`);if(m.dataFormat!==`channelsLast`)throw Error(`wasm backend Conv2D does not support dataFormat:'${m.dataFormat}'. Please use 'channelsLast'.`);let O=r.makeOutput(m.outShape,`float32`),k=r.dataIdMap.get(O.dataId).id;return hd(o,i.shape[0],i.shape[1],i.shape[2],s,h,g,_,v,y,b,D,x,S,C,w,T,E,k),O}};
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
let _d;const ef={kernelName:ie,backendName:`wasm`,setupFunc:function(e){_d=e.wasm.cwrap(ie,null,/* @__PURE__ */ `number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number.number`.split(`.`))},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{dy:i,filter:a}=n,{strides:o,pad:s,dataFormat:c,dimRoundingMode:l,inputShape:u}=r,d=ic(c),f=q(u,a.shape,o,1,s,l,!1,d),{batchSize:p,filterHeight:m,filterWidth:h,inChannels:g,inHeight:_,inWidth:v,outChannels:y,outHeight:b,outWidth:x,strideHeight:S,strideWidth:C}=f,w=m-1-f.padInfo.top,T=h-1-f.padInfo.left,E=f.dataFormat===`channelsLast`,D=U(f.inShape),O=U(i.shape),[k,A,j]=U(a.shape),M=D[0],N=E?D[1]:D[2],ee=E?D[2]:1,te=E?1:D[1],P=O[0],F=E?O[1]:O[2],ne=E?O[2]:1,I=E?1:O[1],re=t.makeOutput(f.inShape,`float32`),ie=t.dataIdMap.get(re.dataId).id,ae=t.dataIdMap.get(i.dataId).id,L=t.dataIdMap.get(a.dataId).id;return _d(ae,L,p,m,h,_,v,g,b,x,y,S,C,w,T,k,A,j,M,N,ee,te,P,F,ne,I,ie),re}};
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
let tf;const nf={kernelName:fo,backendName:`wasm`,setupFunc:function(e){tf=e.wasm.cwrap(fo,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dilations:c}=r;if(i.dtype!==`float32`)throw Error(`Tensor x must have dtype float32, got ${i.dtype}`);if(a.dtype!==`float32`)throw Error(`Tensor filter must have dtype float32, got ${a.dtype}`);let l=ir(i.shape,a.shape,o,c,s),u=n.makeOutput(l.outShape,i.dtype);return tf(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(u.dataId).id,l.batchSize,l.inDepth,l.inHeight,l.inWidth,l.inChannels,l.outDepth,l.outHeight,l.outWidth,l.outChannels,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.filterDepth,l.filterHeight,l.filterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),u}};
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
let rf;const af={kernelName:I,backendName:`wasm`,setupFunc:function(e){rf=e.wasm.cwrap(I,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,dy:a}=t,{strides:o,pad:s,filterShape:c}=r;if(i.dtype!==`float32`)throw Error(`Tensor dy must have dtype float32, got ${i.dtype}`);if(a.dtype!==`float32`)throw Error(`Tensor filter must have dtype float32, got ${a.dtype}`);let l=ir(i.shape,c,o,1,s),u=n.makeOutput(l.filterShape,a.dtype);return rf(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(u.dataId).id,l.batchSize,l.inDepth,l.inHeight,l.inWidth,l.inChannels,l.outDepth,l.outHeight,l.outWidth,l.outChannels,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.filterDepth,l.filterHeight,l.filterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),u}};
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
let of;const sf={kernelName:sn,backendName:`wasm`,setupFunc:function(e){of=e.wasm.cwrap(sn,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,filter:a}=t,{pad:o,strides:s,inputShape:c}=r;if(i.dtype!==`float32`)throw Error(`Tensor dy must have dtype float32, got ${i.dtype}`);if(a.dtype!==`float32`)throw Error(`Tensor filter must have dtype float32, got ${a.dtype}`);let l=ir(c,a.shape,s,1,o),u=n.makeOutput(l.inShape,i.dtype);return of(n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(u.dataId).id,l.batchSize,l.inDepth,l.inHeight,l.inWidth,l.inChannels,l.outDepth,l.outHeight,l.outWidth,l.outChannels,l.strideDepth,l.strideHeight,l.strideWidth,l.dilationDepth,l.dilationHeight,l.dilationWidth,l.filterDepth,l.filterHeight,l.filterWidth,l.padInfo.front,l.padInfo.top,l.padInfo.left),u}},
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
cf=Y(`Cos`),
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
lf=Y(dn);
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
var uf;{let e=uf||={};e[e.bilinear=0]=`bilinear`,e[e.nearest=1]=`nearest`}let df;const ff={kernelName:et,backendName:`wasm`,setupFunc:function(e){df=e.wasm.cwrap(et,null,[`number`,`number`,`number`,`number`,`array`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{method:i,extrapolationValue:a,cropSize:o}=r,{image:s,boxes:c,boxInd:l}=n,u=c.shape[0],[d,f]=o,p=[u,d,f,s.shape[3]],m=t.dataIdMap.get(s.dataId),h;s.dtype!==`float32`&&(h=cd({backend:t,inputs:{x:s},attrs:{dtype:`float32`}}),m=t.dataIdMap.get(h.dataId));let g=m.id,_=t.dataIdMap.get(c.dataId).id,v=t.dataIdMap.get(l.dataId).id,y=t.makeOutput(p,`float32`),b=t.dataIdMap.get(y.dataId).id,x=new Uint8Array(new Int32Array(s.shape).buffer);return df(g,_,v,u,x,d,f,uf[i],a,b),h!=null&&t.disposeData(h.dataId),y}};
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
let pf;const mf={kernelName:s,backendName:`wasm`,setupFunc:function(e){pf=e.wasm.cwrap(s,null,[`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,exclusive:o,reverse:s}=r,c=i.shape.length;R(i.dtype===`float32`||i.dtype===`int32`,()=>`cumprod does not support ${i.dtype} tensors in the WASM backend`);let l=io([a],c),u=i;l!==null&&(u=pl({inputs:{x:i},attrs:{perm:l},backend:n}));let d=rs(1,c)[0];K(`cumprod`,[d],c);let f=n.makeOutput(u.shape,u.dtype),p=u.shape[d],m=n.dataIdMap.get(u.dataId).id,h=n.dataIdMap.get(f.dataId).id;pf(m,+!!o,+!!s,p,h,J[i.dtype]);let g=f;if(l!==null){let e=lr(l);g=pl({inputs:{x:f},attrs:{perm:e},backend:n}),n.disposeData(u.dataId),n.disposeData(f.dataId)}return g}};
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
let hf;const gf={kernelName:mr,backendName:`wasm`,setupFunc:function(e){hf=e.wasm.cwrap(mr,null,[`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,exclusive:o,reverse:s}=r,c=i.shape.length;R(i.dtype===`float32`||i.dtype===`int32`,()=>`cumsum does not support ${i.dtype} tensors in the WASM backend`);let l=io([a],c),u=i;l!==null&&(u=pl({inputs:{x:i},attrs:{perm:l},backend:n}));let d=rs(1,c)[0];K(`cumsum`,[d],c);let f=n.makeOutput(u.shape,u.dtype),p=u.shape[d],m=n.dataIdMap.get(u.dataId).id,h=n.dataIdMap.get(f.dataId).id;hf(m,+!!o,+!!s,p,h,J[i.dtype]);let g=f;if(l!==null){let e=lr(l);g=pl({inputs:{x:f},attrs:{perm:e},backend:n}),n.disposeData(u.dataId),n.disposeData(f.dataId)}return g}};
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
let _f;const ep={kernelName:os,backendName:`wasm`,setupFunc:function(e){_f=e.wasm.cwrap(`DenseBincount`,null,[`number`,`array`,`number`,`number`,`boolean`,`number`,`number`,`boolean`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{x:i,weights:a}=n,{size:o,binaryOutput:s}=r,c=a.shape.reduce((e,t)=>e*t,1)!==0,l=i.shape.length===1?[o]:[i.shape[0],o],u=t.makeOutput(l,a.dtype);function d(e){return t.dataIdMap.get(e.dataId).id}return _f(d(i),new Uint8Array(new Int32Array(i.shape).buffer),i.shape.length,o,c,d(a),J[a.dtype],s,d(u)),u}};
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
let tp;const np={kernelName:ga,backendName:`wasm`,setupFunc:function(e){tp=e.wasm.cwrap(ga,null,[`number`,`number`,`number`,`array`,`number`,`array`,`array`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{x:i}=n,{blockSize:a,dataFormat:o}=r,s=i.shape[0],c=o===`NHWC`?i.shape[1]:i.shape[2],l=o===`NHWC`?i.shape[2]:i.shape[3],u=o===`NHWC`?i.shape[3]:i.shape[1],d=c*a,f=l*a,p=u/(a*a),m=o===`NHWC`?[s,d,f,p]:[s,p,d,f],h=t.makeOutput(m,`float32`),g=t.dataIdMap.get(i.dataId).id,_=new Uint8Array(new Int32Array(U(i.shape)).buffer),v=new Uint8Array(new Int32Array(m).buffer),y=new Uint8Array(new Int32Array(U(m)).buffer),b=t.dataIdMap.get(h.dataId).id;return tp(g,a,+(o===`NHWC`),_,i.shape.length-1,v,y,m.length,b),h}};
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
let rp;const ip={kernelName:ho,backendName:`wasm`,setupFunc:function(e){rp=e.wasm.cwrap(ho,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{x:i,filter:a}=t,o=r.dataIdMap.get(i.dataId).id,s=r.dataIdMap.get(a.dataId).id,{strides:c,dilations:l,pad:u,dimRoundingMode:d}=n,f=l??[1,1],p=q(i.shape,a.shape,c,f,u,d,!0),m=p.filterHeight,h=p.filterWidth,g=p.padInfo.top,_=p.padInfo.right,v=p.padInfo.bottom,y=p.padInfo.left,b=p.dilationHeight,x=p.dilationWidth,S=p.strideHeight,C=p.strideWidth,w=p.inChannels,T=p.outChannels,E=+(p.padInfo.type===`SAME`);if(p.dataFormat!==`channelsLast`)throw Error(`wasm backend DepthwiseConv2dNative does not support dataFormat:'${p.dataFormat}'. Please use 'channelsLast'.`);let D=r.makeOutput(p.outShape,`float32`),O=r.dataIdMap.get(D.dataId).id;return rp(o,i.shape[0],i.shape[1],i.shape[2],s,m,h,g,_,v,y,E,b,x,S,C,w,T,O),D}};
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
let ap;const op={kernelName:ro,backendName:`wasm`,setupFunc:function(e){ap=e.wasm.cwrap(`Diag`,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t,i=W(r.shape),a=n.makeOutput([...r.shape,...r.shape],r.dtype);return ap(n.dataIdMap.get(r.dataId).id,J[r.dtype],i,n.dataIdMap.get(a.dataId).id),a}};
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
let sp;const cp={kernelName:ts,backendName:`wasm`,setupFunc:function(e){sp=e.wasm.cwrap(ts,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dilations:c}=r;if(i.dtype!==a.dtype)throw Error(`Dilation2D error: x must have the same dtype as filter. Got ${i.dtype} and ${a.dtype}`);let l=uc(i.shape,a.shape,o,s,`NHWC`,c),u=n.makeOutput(l.outShape,i.dtype);return sp(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(u.dataId).id,J[i.dtype],l.batchSize,l.inChannels,l.inHeight,l.inWidth,l.outHeight,l.outWidth,l.strideHeight,l.strideWidth,l.dilationHeight,l.dilationWidth,l.filterHeight,l.filterWidth,l.padInfo.top,l.padInfo.left),u}};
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
let lp;const up={kernelName:cr,backendName:`wasm`,setupFunc:function(e){lp=e.wasm.cwrap(cr,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a,dy:o}=t,{strides:s,pad:c,dilations:l}=r;if(i.dtype!==a.dtype||i.dtype!==o.dtype)throw Error(`Dilation2DBackpropFilter error: x must have the same dtype as filter and dy. Got ${i.dtype}, ${a.dtype}, and ${o.dtype}`);let u=uc(i.shape,a.shape,s,c,`NHWC`,l),d=n.makeOutput(a.shape,a.dtype);return lp(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(o.dataId).id,n.dataIdMap.get(d.dataId).id,J[i.dtype],u.batchSize,u.inChannels,u.inHeight,u.inWidth,u.outHeight,u.outWidth,u.strideHeight,u.strideWidth,u.dilationHeight,u.dilationWidth,u.filterHeight,u.filterWidth,u.padInfo.top,u.padInfo.left),d}};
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
let dp;const fp={kernelName:oa,backendName:`wasm`,setupFunc:function(e){dp=e.wasm.cwrap(oa,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a,dy:o}=t,{strides:s,pad:c,dilations:l}=r;if(i.dtype!==a.dtype||i.dtype!==o.dtype)throw Error(`Dilation2DBackpropInput error: x must have the same dtype as filter and dy. Got ${i.dtype}, ${a.dtype}, and ${o.dtype}`);let u=uc(i.shape,a.shape,s,c,`NHWC`,l),d=n.makeOutput(i.shape,i.dtype);return dp(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(o.dataId).id,n.dataIdMap.get(d.dataId).id,J[i.dtype],u.batchSize,u.inChannels,u.inHeight,u.inWidth,u.outHeight,u.outWidth,u.strideHeight,u.strideWidth,u.dilationHeight,u.dilationWidth,u.filterHeight,u.filterWidth,u.padInfo.top,u.padInfo.left),d}},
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
pp=Y(`Elu`);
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
let mp;const hp={kernelName:so,backendName:`wasm`,setupFunc:function(e){mp=e.wasm.cwrap(so,null,[`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n}=e,{dy:r,y:i}=t,a=n.makeOutput(i.shape,`float32`),o=e=>n.dataIdMap.get(e.dataId).id;return mp(o(i),o(r),o(a)),a}},gp=X(da,!1,`bool`),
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
_p=Y(`Erf`),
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
em=Y(`Exp`,`float32`);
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
function tm(e){let{inputs:t,attrs:n,backend:r}=e,{input:i}=t,{dim:a}=n,o=i.shape.length,s=i.shape.slice(),c=a;return a<0&&(R(-(o+1)<=a,()=>`Axis must be in the interval [${-(o+1)}, ${o}]`),c=o+a+1),s.splice(c,0,1),Q({inputs:{x:i},backend:r,attrs:{shape:s}})}const nm={kernelName:mn,backendName:`wasm`,kernelFunc:tm},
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
rm=Y(hs,`float32`);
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
function im(e){let{attrs:{shape:t,value:n},backend:r}=e,{attrs:{dtype:i}}=e;i||=ln(n);let a=r.makeOutput(t,i);return r.typedArrayFromHeap(a).fill(n),a}const am={kernelName:rr,backendName:`wasm`,kernelFunc:im};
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
let om;const sm={kernelName:cc,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{image:r}=t,i=n.makeOutput(r.shape,r.dtype),a=n.dataIdMap.get(r.dataId).id,o=n.dataIdMap.get(i.dataId).id,[s,c,l,u]=r.shape;return om(a,s,c,l,u,o),i},setupFunc:function(e){om=e.wasm.cwrap(cc,null,[`number`,`number`,`number`,`number`,`number`,`number`])}},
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
cm=Y(it),lm=X(m,!1);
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
let um;const dm={kernelName:lt,backendName:`wasm`,setupFunc:function(e){um=e.wasm.cwrap(lt,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{varianceEpsilon:i}=r,{x:a,mean:o,variance:s,offset:c,scale:l}=n,u=t.dataIdMap.get(a.dataId).id,d=t.dataIdMap.get(o.dataId).id,f=t.dataIdMap.get(s.dataId).id,p=c==null?0:t.dataIdMap.get(c.dataId).id,m=l==null?0:t.dataIdMap.get(l.dataId).id,h=t.makeOutput(a.shape,a.dtype);if(W(a.shape)===0)return h;let g=t.dataIdMap.get(h.dataId).id;return um(u,d,f,p,m,i,g),h}};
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
let fm;const pm={kernelName:C,backendName:`wasm`,setupFunc:function(e){fm=e.wasm.cwrap(C,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{x:i,filter:a,bias:o,preluActivationWeights:s}=t,{strides:c,pad:l,dilations:u,dataFormat:d,dimRoundingMode:f,activation:p,leakyreluAlpha:m}=n,h=q(i.shape,a.shape,c,u,l,f),g=tl[p];if(g==null)throw Error(`${p} activation not yet supported for FusedConv2D in the wasm backend.`);let _=r.dataIdMap.get(i.dataId).id,v=r.dataIdMap.get(a.dataId).id,y=h.outChannels,b=0;if(o!=null){let e=r.dataIdMap.get(o.dataId);if(e.shape.length!==1)throw Error(`FusedConv2D only supports rank-1 bias but got rank ${e.shape.length}.`);if(e.shape[0]!==y)throw Error(`FusedConv2D bias shape (${e.shape}) does not match the number of output channels (${y})`);b=e.id}let x=h.filterHeight,S=h.filterWidth,C=h.padInfo.top,w=h.padInfo.right,T=h.padInfo.bottom,E=h.padInfo.left,D=h.dilationHeight,O=h.dilationWidth,k=h.strideHeight,A=h.strideWidth,j=h.inChannels,M=+(h.padInfo.type===`SAME`),N=h.batchSize,ee=h.inHeight,te=h.inWidth;if(d!==`NHWC`)throw Error(`wasm backend FusedConv2D does not support dataFormat:'${d}'. Please use 'NHWC'.`);let P=r.makeOutput(h.outShape,`float32`),F=r.dataIdMap.get(P.dataId).id,ne=s==null?0:r.dataIdMap.get(s.dataId).id;return fm(_,N,ee,te,v,x,S,b,C,w,T,E,M,D,O,k,A,j,y,g,ne,m||0,F),P}};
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
let mm;const hm={kernelName:y,backendName:`wasm`,setupFunc:function(e){mm=e.wasm.cwrap(y,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{x:i,filter:a,bias:o,preluActivationWeights:s}=t,{strides:c,pad:l,dilations:u,dataFormat:d,dimRoundingMode:f,activation:p,leakyreluAlpha:m}=n,h=q(i.shape,a.shape,c,u,l,f,!0),g=tl[p];if(g==null)throw Error(`${p} activation not yet supported for FusedDepthwiseConv2D in the wasm backend.`);let _=r.dataIdMap.get(i.dataId).id,v=r.dataIdMap.get(a.dataId).id,y=h.outChannels,b=0;if(o!=null){let e=r.dataIdMap.get(o.dataId);if(e.shape.length!==1)throw Error(`FusedDepthwiseConv2D only supports rank-1 bias but got rank ${e.shape.length}.`);if(e.shape[0]!==y)throw Error(`FusedDepthwiseConv2D bias shape (${e.shape}) does not match the number of output channels (${y})`);b=e.id}let x=h.filterHeight,S=h.filterWidth,C=h.padInfo.top,w=h.padInfo.right,T=h.padInfo.bottom,E=h.padInfo.left,D=h.dilationHeight,O=h.dilationWidth,k=h.strideHeight,A=h.strideWidth,j=h.inChannels,M=+(h.padInfo.type===`SAME`),N=h.batchSize,ee=h.inHeight,te=h.inWidth;if(d!==`NHWC`)throw Error(`wasm backend FusedDepthwiseConv2D does not support dataFormat:'${d}'. Please use 'NHWC'.`);let P=r.makeOutput(h.outShape,`float32`),F=r.dataIdMap.get(P.dataId).id,ne=s==null?0:r.dataIdMap.get(s.dataId).id;return mm(_,N,ee,te,v,x,S,b,C,w,T,E,M,D,O,k,A,j,y,g,ne,m||0,F),P}};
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
let gm;const _m={kernelName:me,backendName:`wasm`,setupFunc:function(e){gm=e.wasm.cwrap(me,null,[`number`,`number`,`number`,`number`,`number`,`number`,`array`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n}=e,{params:r,indices:i}=n,[a,o,s,c]=hc(r,i),l=t.makeOutput(a,r.dtype);if(o===0)return l;let u=i.shape,d=u[u.length-1],f=t.dataIdMap.get(r.dataId).id,p=t.dataIdMap.get(i.dataId).id,m=new Uint8Array(new Int32Array(c).buffer),h=t.dataIdMap.get(l.dataId).id;return gm(f,J[r.dtype],p,o,d,s,m,h),l}};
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
let eh;const th={kernelName:na,backendName:`wasm`,setupFunc:function(e){eh=e.wasm.cwrap(`Gather`,null,[`number`,`number`,`array`,`number`,`number`,`number`,`array`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{x:i,indices:a}=n,{axis:o,batchDims:s}=r,c=ns(o,i.shape)[0],l=t.readSync(a.dataId),u=i.shape[c];for(let e=0;e<l.length;++e){let t=l[e];R(t<=u-1&&t>=0,()=>`GatherV2: the index value ${t} is not in [0, ${u-1}]`)}let d=ua(i,a,c,s),f=Q({inputs:{x:i},attrs:{shape:[d.batchSize,d.outerSize,d.dimSize,d.sliceSize]},backend:t}),p=W(a.shape),m=Q({inputs:{x:a},attrs:{shape:[d.batchSize,p/d.batchSize]},backend:t}),h=[d.batchSize,d.outerSize,p/d.batchSize,d.sliceSize],g=t.makeOutput(h,i.dtype);if(W(i.shape)===0)return g;let _=f.shape.length-1,v=t.dataIdMap.get(f.dataId).id,y=t.dataIdMap.get(m.dataId).id,b=t.dataIdMap.get(g.dataId).id,x=new Uint8Array(new Int32Array(U(f.shape)).buffer),S=new Uint8Array(new Int32Array(U(h)).buffer);return eh(v,J[i.dtype],x,_,y,d.batchSize,S,b),t.disposeData(f.dataId),t.disposeData(m.dataId),g.shape=d.outputShape,g}},nh=X(n,!1,`bool`),rh=X(hi,!1,`bool`),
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
ih=Y(D,`bool`),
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
ah=Y(ee,`bool`),
/**
* @license
* Copyright 2022 The TensorFlow Authors. All Rights Reserved.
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
oh=Y(L,`bool`);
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
let sh;const ch={kernelName:l,backendName:`wasm`,setupFunc:function(e){sh=e.wasm.cwrap(l,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:{x:t},attrs:{alpha:n},backend:r}=e,i=r.dataIdMap.get(t.dataId).id,a=r.makeOutput(t.shape,`float32`);if(W(t.shape)!==0){let e=r.dataIdMap.get(a.dataId).id;sh(i,J[t.dtype],n,e)}return a}},lh=X(gt,!1,`bool`),uh=X(M,!1,`bool`);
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
/**
* @license
* Copyright 2023 Google LLC. All Rights Reserved.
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
let dh;const fh={kernelName:pt,backendName:`wasm`,setupFunc:function(e){dh=e.wasm.cwrap(pt,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{attrs:t,backend:n}=e,{start:r,stop:i,num:a}=t,o=Math.floor(a),s=n.makeOutput([o],`float32`);return dh(n.dataIdMap.get(s.dataId).id,r,i,o),s}},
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
ph=Y(`Log`),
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
mh=Y(A),hh=X(uo,!1,`bool`),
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
gh=Y(ne),_h=X(on,!1,`bool`),eg=X(rn,!1,`bool`);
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
let tg;const ng={kernelName:`LRN`,backendName:`wasm`,setupFunc:function(e){tg=e.wasm.cwrap(`LRN`,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{depthRadius:a,bias:o,alpha:s,beta:c}=r;if(i.dtype!==`float32`)throw Error(`LRN error: x must have dtype float32`);let l=n.makeOutput(i.shape,i.dtype);return tg(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(l.dataId).id,i.shape[3],a,o,s,c),l}};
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
let rg;const ig={kernelName:gc,backendName:`wasm`,setupFunc:function(e){rg=e.wasm.cwrap(gc,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,y:a,dy:o}=t,{depthRadius:s,bias:c,alpha:l,beta:u}=r;if(i.dtype!==`float32`||a.dtype!==`float32`||o.dtype!==`float32`)throw Error(`LRNGrad error: x, y, and dy must have dtype float32`);let d=n.makeOutput(i.shape,i.dtype);return rg(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(o.dataId).id,n.dataIdMap.get(d.dataId).id,o.shape[3],s,c,l,u),d}};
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
let ag;const og={kernelName:`Max`,backendName:`wasm`,setupFunc:function(e){ag=e.wasm.cwrap(`Max`,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{reductionIndices:i,keepDims:a}=r,{x:o}=n,s=t.dataIdMap.get(o.dataId).id,c=o,{transposed:l,axes:u,originalAxes:d,inputWasTransposed:f}=Z(o,i,t);if(f){let e=t.dataIdMap.get(l.dataId).id;c=l,s=e}let p=c.shape.length;K(`max`,u,p);let[m,h]=G(c.shape,u),g=W(h),_=t.makeOutput(m,o.dtype);if(W(c.shape)!==0){let e=t.dataIdMap.get(_.dataId).id;ag(s,J[o.dtype],g,e)}return f&&t.disposeData(l.dataId),a&&(_.shape=_n(_.shape,d)),_}},sg=X(er,!1);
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
let cg;const lg={kernelName:hr,backendName:`wasm`,setupFunc:function(e){cg=e.wasm.cwrap(hr,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,i=t.x,a=r.dataIdMap.get(i.dataId).id;R(i.dtype===`float32`,()=>`Error in MaxPool: only float32 input is supported. Got ${i.dtype}.`);let{filterSize:o,strides:s,pad:c,dimRoundingMode:l}=n,u=ot(i.shape,o,s,1,c,l),d=u.filterHeight,f=u.filterWidth,p=u.padInfo.top,m=u.padInfo.right,h=u.padInfo.bottom,g=u.padInfo.left,_=u.dilationHeight,v=u.dilationWidth,y=u.strideHeight,b=u.strideWidth,x=u.inChannels,S=u.outChannels;if(u.dataFormat!==`channelsLast`)throw Error(`wasm backend does not support dataFormat:'${u.dataFormat}'. Please use 'channelsLast'.`);let C=r.makeOutput(u.outShape,`float32`),w=r.dataIdMap.get(C.dataId).id;return cg(a,i.shape[0],i.shape[1],i.shape[2],d,f,p,m,h,g,_,v,y,b,x,S,w),C}};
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
let ug;const dg={kernelName:ss,backendName:`wasm`,setupFunc:function(e){ug=e.wasm.cwrap(`MaxPool3D`,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{filterSize:a,strides:o,pad:s,dimRoundingMode:c,dataFormat:l}=r,u=g(i.shape,a,o,1,s,c,l),d=n.makeOutput(u.outShape,i.dtype);return ug(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(d.dataId).id,u.batchSize,u.inChannels,u.inDepth,u.inHeight,u.inWidth,u.outDepth,u.outHeight,u.outWidth,u.strideDepth,u.strideHeight,u.strideWidth,u.dilationDepth,u.dilationHeight,u.dilationWidth,u.effectiveFilterDepth,u.effectiveFilterHeight,u.effectiveFilterWidth,u.padInfo.front,u.padInfo.top,u.padInfo.left),d}};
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
let fg;const pg={kernelName:eo,backendName:`wasm`,setupFunc:function(e){fg=e.wasm.cwrap(`MaxPool3DGrad`,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,{filterSize:o,strides:s,pad:c,dimRoundingMode:l}=r,u=g(a.shape,o,s,1,c,l),d=n.makeOutput(a.shape,a.dtype);return fg(n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(d.dataId).id,u.batchSize,u.inChannels,u.inDepth,u.inHeight,u.inWidth,u.outDepth,u.outHeight,u.outWidth,u.strideDepth,u.strideHeight,u.strideWidth,u.dilationDepth,u.dilationHeight,u.dilationWidth,u.effectiveFilterDepth,u.effectiveFilterHeight,u.effectiveFilterWidth,u.padInfo.front,u.padInfo.top,u.padInfo.left),d}};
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
let mg;const hg={kernelName:go,backendName:`wasm`,setupFunc:function(e){mg=e.wasm.cwrap(`MaxPoolGrad`,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,{filterSize:o,strides:s,pad:c,dimRoundingMode:l}=r,u=ot(a.shape,o,s,1,c,l),d=n.makeOutput(a.shape,a.dtype);return mg(n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(d.dataId).id,u.batchSize,u.inChannels,u.inHeight,u.inWidth,u.outHeight,u.outWidth,u.strideHeight,u.strideWidth,u.dilationHeight,u.dilationWidth,u.effectiveFilterHeight,u.effectiveFilterWidth,u.padInfo.top,u.padInfo.left),d}};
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
let gg;const _g={kernelName:pi,backendName:`wasm`,setupFunc:function(e){gg=e.wasm.cwrap(`MaxPoolWithArgmax`,null,[`number`,`number`,`number`,`number`,`boolean`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{filterSize:a,strides:o,pad:s,includeBatchInIndex:c}=r;R(i.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.shape.length}.`);let l=[1,1];R(ut(o,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${o} and dilations '${l}'`);let u=ot(i.shape,a,o,[1,1],s),d=n.makeOutput(u.outShape,i.dtype),f=n.makeOutput(u.outShape,`int32`);return gg(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(d.dataId).id,n.dataIdMap.get(f.dataId).id,J[i.dtype],c,u.batchSize,u.inChannels,u.inHeight,u.inWidth,u.outHeight,u.outWidth,u.strideHeight,u.strideWidth,u.dilationHeight,u.dilationWidth,u.effectiveFilterHeight,u.effectiveFilterWidth,u.padInfo.top,u.padInfo.left),[d,f]}};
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
let e_;const t_={kernelName:ao,backendName:`wasm`,setupFunc:function(e){e_=e.wasm.cwrap(ao,null,[`number, number, number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{axis:i,keepDims:a}=r,{x:o}=n,s=t.dataIdMap.get(o.dataId).id,c=s,l=o,{transposed:u,axes:d,originalAxes:f,inputWasTransposed:p}=Z(o,i,t),m=d;if(p){let e=t.dataIdMap.get(u.dataId).id;e!==s&&(l=u,c=e,m=rs(m.length,l.shape.length))}K(`mean`,m,l.shape.length);let[h,g]=G(l.shape,m),_=W(g),v=l;l.dtype!==`float32`&&(v=cd({backend:t,inputs:{x:l},attrs:{dtype:`float32`}}),c=t.dataIdMap.get(v.dataId).id);let y=t.makeOutput(h,`float32`);if(W(l.shape)!==0){let e=t.dataIdMap.get(y.dataId).id;e_(c,_,e)}return p&&t.disposeData(u.dataId),a&&(y.shape=_n(y.shape,f)),l.dtype!==`float32`&&t.disposeData(v.dataId),y}};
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
let n_;const r_={kernelName:`Min`,backendName:`wasm`,setupFunc:function(e){n_=e.wasm.cwrap(`Min`,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{axis:i,keepDims:a}=r,{x:o}=n,s=t.dataIdMap.get(o.dataId).id,c=s,l=o,{transposed:u,axes:d,originalAxes:f,inputWasTransposed:p}=Z(o,i,t);if(p){let e=t.dataIdMap.get(u.dataId).id;e!==s&&(l=u,c=e)}let m=l.shape.length;K(`min`,d,m);let[h,g]=G(l.shape,d),_=W(g),v=t.makeOutput(h,l.dtype);if(W(l.shape)!==0){let e=t.dataIdMap.get(v.dataId).id;n_(c,J[o.dtype],_,e)}return p&&t.disposeData(u.dataId),a&&(v.shape=_n(v.shape,f)),v}},i_=X(ur,!1);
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
var a_;{let e=a_||={};e[e.reflect=0]=`reflect`,e[e.symmetric=1]=`symmetric`}let o_;const s_={kernelName:sa,backendName:`wasm`,kernelFunc:function(e){let{inputs:{x:t},backend:n,attrs:{paddings:r,mode:i}}=e,a=r.map((e,n)=>e[0]+t.shape[n]+e[1]),o=n.dataIdMap.get(t.dataId).id,s=n.makeOutput(a,t.dtype),c=n.dataIdMap.get(s.dataId).id,l=new Uint8Array(new Int32Array(t.shape).buffer),u=r.map(e=>e[0]),d=r.map(e=>e[1]),f=new Uint8Array(new Int32Array(u).buffer),p=new Uint8Array(new Int32Array(d).buffer);return o_(o,l,t.shape.length,J[t.dtype],f,p,a_[i],c),s},setupFunc:function(e){o_=e.wasm.cwrap(sa,null,[`number`,`array`,`number`,`number`,`array`,`array`,`number`,`number`])}};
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
let c_;function l_(e){let{backend:t,inputs:{logits:n},attrs:{dim:r}}=e,i=t.dataIdMap.get(n.dataId).id,a=t.makeOutput(n.shape,n.dtype),o=t.dataIdMap.get(a.dataId).id,s=n.shape[r],c=W(n.shape)/s;return W(a.shape)===0||c_(i,o,s,c),a}const u_={kernelName:i,backendName:`wasm`,setupFunc:function(e){c_=e.wasm.cwrap(i,null,[`number`,`number`,`number`,`number`])},kernelFunc:l_};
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
let d_;const f_={kernelName:pr,backendName:`wasm`,setupFunc:function(e){d_=e.wasm.cwrap(pr,null,[`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{logits:i}=t,{numSamples:a,seed:o,normalized:s}=r;if(i.dtype!==`float32`)throw Error(`Tensor logits must have dtype float32, got ${i.dtype}`);let c=s?i:l_({inputs:{logits:i},backend:n,attrs:{dim:i.shape.length-1}}),[l,u]=c.shape,d=n.makeOutput([l,a],`int32`);return d_(n.dataIdMap.get(c.dataId).id,l,u,a,o,n.dataIdMap.get(d.dataId).id),s||n.disposeData(c.dataId),d}},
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
p_=X(`Mod`,!0),m_=X(ti,!0),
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
h_=Y(`Neg`);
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
function g_(e,t){let n=new Int32Array(e.wasm.HEAPU8.buffer,t,4),r=n[0],i=n[1],a=n[2],o=n[3];return e.wasm._free(t),{pSelectedIndices:r,selectedSize:i,pSelectedScores:a,pValidOutputs:o}}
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
let __;const e1={kernelName:fa,backendName:`wasm`,setupFunc:function(e){__=e.wasm.cwrap(fa,`number`,[`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{iouThreshold:i,maxOutputSize:a,scoreThreshold:o}=r,{boxes:s,scores:c}=n,l=t.dataIdMap.get(s.dataId).id,u=t.dataIdMap.get(c.dataId).id,{pSelectedIndices:d,selectedSize:f,pSelectedScores:p,pValidOutputs:m}=g_(t,__(l,u,a,i,o));return t.wasm._free(p),t.wasm._free(m),t.makeOutput([f],`int32`,d)}};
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
let t1;const n1={kernelName:li,backendName:`wasm`,setupFunc:function(e){t1=e.wasm.cwrap(li,`number`,[`number`,`number`,`number`,`number`,`number`,`bool`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{iouThreshold:i,maxOutputSize:a,scoreThreshold:o,padToMaxOutputSize:s}=r,{boxes:c,scores:l}=n,u=t.dataIdMap.get(c.dataId).id,d=t.dataIdMap.get(l.dataId).id,{pSelectedIndices:f,selectedSize:p,pSelectedScores:m,pValidOutputs:h}=g_(t,t1(u,d,a,i,o,s));return t.wasm._free(m),[t.makeOutput([p],`int32`,f),t.makeOutput([],`int32`,h)]}};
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
let r1;const i1={kernelName:ai,backendName:`wasm`,setupFunc:function(e){r1=e.wasm.cwrap(ai,`number`,[`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{iouThreshold:i,maxOutputSize:a,scoreThreshold:o,softNmsSigma:s}=r,{boxes:c,scores:l}=n,u=t.dataIdMap.get(c.dataId).id,d=t.dataIdMap.get(l.dataId).id,{pSelectedIndices:f,selectedSize:p,pSelectedScores:m,pValidOutputs:h}=g_(t,r1(u,d,a,i,o,s));return t.wasm._free(h),[t.makeOutput([p],`int32`,f),t.makeOutput([p],`float32`,m)]}},a1=X(gn,!1,`bool`);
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
let o1;const s1={kernelName:ec,backendName:`wasm`,setupFunc:function(e){o1=e.wasm.cwrap(ec,null,[`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{indices:i}=t,{dtype:a,depth:o,onValue:s,offValue:c}=r,l=n.makeOutput([...i.shape,o],a),u=n.dataIdMap.get(l.dataId).id,d=n.dataIdMap.get(i.dataId).id;return o1(d,o,s,c,u),l}},c1={kernelName:mc,backendName:`wasm`,kernelFunc:function(e){let{inputs:{x:t},backend:n}=e,r=n.makeOutput(t.shape,t.dtype);return n.typedArrayFromHeap(r).fill(1),r}},l1={kernelName:ar,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{axis:i}=r;if(t.length===1)return tm({inputs:{input:t[0]},backend:n,attrs:{dim:i}});let a=t[0].shape,o=t[0].dtype;t.forEach(e=>{f(a,e.shape,`All tensors passed to stack must have matching shapes`),R(o===e.dtype,()=>`All tensors passed to stack must have matching dtypes`)});let s=[],c=pd({inputs:t.map(e=>{let t=tm({inputs:{input:e},backend:n,attrs:{dim:i}});return s.push(t),t}),backend:n,attrs:{axis:i}});return s.forEach(e=>n.disposeData(e.dataId)),c}};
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
let u1;const d1={kernelName:dc,backendName:`wasm`,kernelFunc:function(e){let{inputs:{x:t},backend:n,attrs:{paddings:r,constantValue:i}}=e,a=r.map((e,n)=>e[0]+t.shape[n]+e[1]);if(W(t.shape)===0)return im({backend:n,attrs:{shape:a,value:i,dtype:t.dtype}});let o=n.dataIdMap.get(t.dataId).id,s=n.makeOutput(a,t.dtype),c=n.dataIdMap.get(s.dataId).id,l=new Uint8Array(new Int32Array(t.shape).buffer),u=r.map(e=>e[0]),d=r.map(e=>e[1]),f=new Uint8Array(new Int32Array(u).buffer),p=new Uint8Array(new Int32Array(d).buffer);return u1(o,l,t.shape.length,J[t.dtype],f,p,i,c),s},setupFunc:function(e){u1=e.wasm.cwrap(dc,null,[`number`,`array`,`number`,`number`,`array`,`array`,`number`,`number`])}},f1=X(`Pow`,!1);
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
let p1;const m1={kernelName:ac,backendName:`wasm`,setupFunc:function(e){p1=e.wasm.cwrap(ac,null,[`number`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r,alpha:i}=t,a=n.dataIdMap.get(r.dataId).id,o=n.dataIdMap.get(i.dataId).id,s=a,c=r,l=c;c.dtype!==`float32`&&(l=cd({backend:n,inputs:{x:r},attrs:{dtype:`float32`}}),s=n.dataIdMap.get(l.dataId).id);let u=n.makeOutput(r.shape,`float32`),d=n.dataIdMap.get(u.dataId).id;return p1(s,o,d),c.dtype!==`float32`&&n.disposeData(l.dataId),u}};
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
let h1;const g1={kernelName:dt,backendName:`wasm`,setupFunc:function(e){h1=e.wasm.cwrap(dt,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{axis:i,keepDims:a}=r,{x:o}=n,s=t.dataIdMap.get(o.dataId).id,c=s,l=o,{transposed:u,axes:d,originalAxes:f,inputWasTransposed:p}=Z(o,i,t),m=d;if(p){let e=t.dataIdMap.get(u.dataId).id;e!==s&&(l=u,c=e,m=rs(m.length,l.shape.length))}K(`prod`,m,l.shape.length);let[h,g]=G(l.shape,m),_=W(g),v=t.makeOutput(h,l.dtype);if(W(l.shape)!==0){let e=t.dataIdMap.get(v.dataId).id;h1(c,_,J[v.dtype],e)}return p&&t.disposeData(u.dataId),a&&(v.shape=_n(v.shape,f)),v}},_1={kernelName:ia,backendName:`wasm`,kernelFunc:e=>{let{backend:t,attrs:n}=e,{start:r,stop:i,step:a,dtype:o}=n,s=sr(r,i,a,o),c=t.makeOutput([s.length],o);return t.typedArrayFromHeap(c).set(s),c}},e0=X(_i,!0),
/**
* @license
* Copyright 2022 The TensorFlow Authors. All Rights Reserved.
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
t0=Y(le),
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
n0=Y(fe),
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
r0=Y(ge);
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
let i0;const a0={kernelName:P,backendName:`wasm`,setupFunc:function(e){i0=e.wasm.cwrap(P,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{images:i}=n,{alignCorners:a,halfPixelCenters:o,size:s}=r,[c,l]=s,[u,d,f,p]=i.shape,m=[u,c,l,p],h=t.dataIdMap.get(i.dataId),g;h.dtype!==`float32`&&(g=cd({backend:t,inputs:{x:i},attrs:{dtype:`float32`}}),h=t.dataIdMap.get(g.dataId));let _=h.id,v=t.makeOutput(m,`float32`);if(W(i.shape)===0)return v;let y=t.dataIdMap.get(v.dataId).id;return i0(_,u,d,f,p,c,l,+!!a,+!!o,y),g!=null&&t.disposeData(g.dataId),v}};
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
let o0;const s0={kernelName:se,backendName:`wasm`,setupFunc:function(e){o0=e.wasm.cwrap(se,null,[`number`,`number`,`number`,`array`,`array`,`boolean`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i,dy:a}=t,{alignCorners:o}=r,s=n.makeOutput(i.shape,`float32`),c=n.dataIdMap.get(i.dataId),l;return c.dtype!==`float32`&&(l=cd({backend:n,inputs:{x:i},attrs:{dtype:`float32`}}),c=n.dataIdMap.get(l.dataId)),o0(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(s.dataId).id,new Uint8Array(new Int32Array(i.shape).buffer),new Uint8Array(new Int32Array(a.shape).buffer),o),l!=null&&n.disposeData(l.dataId),s}};
/**
* @license
* Copyright 2019 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the 'License');
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an 'AS IS' BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*/
let c0;const l0={kernelName:nt,backendName:`wasm`,setupFunc:function(e){c0=e.wasm.cwrap(nt,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{images:i}=n,{alignCorners:a,halfPixelCenters:o,size:s}=r,[c,l]=s,[u,d,f,p]=i.shape,m=[u,c,l,p],h=t.makeOutput(m,`float32`);if(W(i.shape)===0)return h;let g=t.dataIdMap.get(i.dataId),_;g.dtype!==`float32`&&(_=cd({backend:t,inputs:{x:i},attrs:{dtype:`float32`}}),g=t.dataIdMap.get(_.dataId));let v=g.id,y=t.dataIdMap.get(h.dataId).id;return c0(v,u,d,f,p,c,l,+!!a,+!!o,y),_!=null&&t.disposeData(_.dataId),h}};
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
let u0;const d0={kernelName:el,backendName:`wasm`,setupFunc:function(e){u0=e.wasm.cwrap(el,null,[`number`,`number`,`number`,`array`,`array`,`boolean`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i,dy:a}=t,{alignCorners:o}=r,s=n.makeOutput(i.shape,`float32`),c=n.dataIdMap.get(i.dataId),l;return c.dtype!==`float32`&&(l=cd({backend:n,inputs:{x:i},attrs:{dtype:`float32`}}),c=n.dataIdMap.get(l.dataId)),u0(n.dataIdMap.get(i.dataId).id,n.dataIdMap.get(a.dataId).id,n.dataIdMap.get(s.dataId).id,new Uint8Array(new Int32Array(i.shape).buffer),new Uint8Array(new Int32Array(a.shape).buffer),o),l!=null&&n.disposeData(l.dataId),s}};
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
let f0;const p0={kernelName:d,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{dims:a}=r,o=ns(a,i.shape);if(i.shape.length===0)return ul({inputs:{x:i},backend:n});let s=n.makeOutput(i.shape,i.dtype),c=n.dataIdMap.get(i.dataId).id,l=n.dataIdMap.get(s.dataId).id,u=new Uint8Array(new Int32Array(o).buffer),d=new Uint8Array(new Int32Array(i.shape).buffer);f0(c,u,o.length,d,i.shape.length,l);let f=Q({inputs:{x:s},attrs:{shape:i.shape},backend:n});return n.disposeData(s.dataId),f},setupFunc:function(e){f0=e.wasm.cwrap(d,null,[`number`,`array`,`number`,`array`,`number`,`number`])}};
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
let m0;const h0={kernelName:_t,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{image:i}=t,{radians:a,fillValue:o,center:s}=r,c=n.makeOutput(i.shape,i.dtype),l=n.dataIdMap.get(i.dataId).id,u=n.dataIdMap.get(c.dataId).id,[d,f,p,m]=i.shape,[h,g]=no(s,f,p),_=typeof o==`number`?[o,o,o,o===0?0:255]:[...o,255],v=new Uint8Array(new Int32Array(_).buffer);return m0(l,d,f,p,m,a,h,g,v,_.length,u),c},setupFunc:function(e){m0=e.wasm.cwrap(_t,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`array`,`number`,`number`])}},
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
g0=Y(N),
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
_0=Y(ht);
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
let ev;const tv={kernelName:nn,backendName:`wasm`,setupFunc:function(e){ev=e.wasm.cwrap(nn,null,[`number`,`number`,`number`,`number`,`number`,`number`,`array`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{indices:i,updates:a}=n,{shape:o}=r,s=t.makeOutput(o,a.dtype);if(W(o)===0)return s;let{sliceRank:c,numUpdates:l,sliceSize:u,strides:d,outputSize:f}=F(a,i,o),p=t.dataIdMap.get(i.dataId).id,m=t.dataIdMap.get(a.dataId).id,h=new Uint8Array(new Int32Array(d).buffer),g=t.dataIdMap.get(s.dataId).id;return ev(p,m,J[a.dtype],c,l,u,h,f,g),s}};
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
let nv;const rv={kernelName:j,backendName:`wasm`,setupFunc:function(e){nv=e.wasm.cwrap(j,null,[`number`,`number`,`number`,`number`,`number`,`number`,`bool`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{sortedSequence:i,values:a}=t,{side:o}=r;if(i.dtype!==a.dtype)throw Error(`SearchSorted error: sorted_sequence must have the same dtype as values. Got ${i.dtype} and ${a.dtype}`);let s=n.makeOutput(a.shape,`int32`);function c(e){return n.dataIdMap.get(e.dataId).id}return nv(c(i),c(a),i.shape[0],i.shape[1],a.shape[1],J[i.dtype],o===`left`,c(s)),s}};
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
let iv;const av={kernelName:ae,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{condition:r,t:i,e:a}=t,o=n.dataIdMap.get(r.dataId).id,s=n.dataIdMap.get(i.dataId).id,c=n.dataIdMap.get(a.dataId).id,l=n.makeOutput(i.shape,i.dtype),u=n.dataIdMap.get(l.dataId).id,d=r.shape.length,f=i.shape.length,p=d===0||d>1||f===1?1:W(i.shape.slice(1));return iv(o,s,c,p,u),l},setupFunc:function(e){iv=e.wasm.cwrap(`SelectV2`,null,[`number`,`number`,`number`,`number`,`number`])}},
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
ov=Y(po);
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
let sv;const cv={kernelName:`Sigmoid`,backendName:`wasm`,setupFunc:function(e){sv=e.wasm.cwrap(re,null,[`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:{x:n}}=e,r=t.dataIdMap.get(n.dataId).id,i=t.makeOutput(n.shape,n.dtype),a=t.dataIdMap.get(i.dataId).id;return W(i.shape)===0||sv(r,a),i}},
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
lv=Y(cn),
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
uv=Y(`Sin`),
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
dv=Y(fn),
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
fv=Y(gr),pv={kernelName:cs,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{blockShape:a,paddings:s}=r,c=W(a),l=[[0,0]];l.push(...s);for(let e=1+a.length;e<i.shape.length;++e)l.push([0,0]);let u=d1.kernelFunc({inputs:{x:i},backend:n,attrs:{paddings:l,constantValue:0}}),d=_e(u.shape,a,c,!1),f=un(d.length,a.length,!1),p=o(u.shape,a,c,!1),m=Q({inputs:{x:u},backend:n,attrs:{shape:d}}),h=pl({inputs:{x:m},backend:n,attrs:{perm:f}}),g=Q({inputs:{x:h},backend:n,attrs:{shape:p}});return n.disposeData(u.dataId),n.disposeData(m.dataId),n.disposeData(h.dataId),g}};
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
let mv;const hv={kernelName:to,backendName:`wasm`,setupFunc:function(e){mv=e.wasm.cwrap(`SparseFillEmptyRows`,`number`,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n}=e,{indices:r,values:i,denseShape:a,defaultValue:o}=n,s=r.shape[0],c=r.shape[1],l=t.readSync(a.dataId)[0],u=[s+l,c],d=t.dataIdMap.get(r.dataId).id,f=t.dataIdMap.get(i.dataId).id,p=t.dataIdMap.get(o.dataId).id,m=t.makeOutput(u,r.dtype),h=t.dataIdMap.get(m.dataId).id,g=t.makeOutput(u.slice(0,1),i.dtype),_=t.dataIdMap.get(g.dataId).id,y=t.makeOutput([l],`bool`),b=t.dataIdMap.get(y.dataId).id,x=t.makeOutput([s],r.dtype),C=t.dataIdMap.get(x.dataId).id,w=t.makeOutput([4],`int32`),T=t.dataIdMap.get(w.dataId).id,E=mv(d,f,J[i.dtype],s,l,c,p,h,_,b,C,T),D=t.readSync(w.dataId),O;switch(D[0]){case 1:O=S(D[1]);break;case 2:O=v(D[1],D[2]);break;case 3:O=pe(D[1],D[2],D[3]);break;default:O=``}if(t.disposeData(w.dataId),O)throw t.disposeData(m.dataId),t.disposeData(g.dataId),t.disposeData(y.dataId),t.disposeData(x.dataId),Error(O);let k=m,A=g;return E!==u[0]&&(k=$({inputs:{x:m},attrs:{begin:0,size:[E,c]},backend:t}),A=$({inputs:{x:g},attrs:{begin:0,size:E},backend:t}),t.disposeData(m.dataId),t.disposeData(g.dataId)),[k,A,y,x]}};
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
let gv;const _v={kernelName:_o,backendName:`wasm`,setupFunc:function(e){gv=e.wasm.cwrap(_o,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n}=e,{inputIndices:r,inputShape:i,newShape:a}=n;if(r.shape.length!==2)throw Error(`Input indices should be a matrix but received shape
        ${r.shape}`);if(i.shape.length!==1)throw Error(`Input shape should be a vector but received shape
        ${i.shape}`);if(a.shape.length!==1)throw Error(`Target shape should be a vector but received shape ${a.shape}`);let o=t.dataIdMap.get(r.dataId).id,s=t.dataIdMap.get(i.dataId).id,c=t.dataIdMap.get(a.dataId).id,l=r.shape[0],u=W(a.shape),d=t.makeOutput([l,u],r.dtype),f=t.dataIdMap.get(d.dataId).id,m=t.makeOutput([u],a.dtype),h=t.dataIdMap.get(m.dataId).id,g=t.makeOutput([3],`int32`),_=t.dataIdMap.get(g.dataId).id;gv(o,s,c,l,f,h,_);let v=t.readSync(g.dataId),y;switch(v[0]){case 0:y=nc(v[1],v[2]);break;case 1:y=ct(v[1],v[2]);break;case 2:y=sc();break;case 3:{let e=Array.from(t.readSync(i.dataId)),n=Array.from(t.readSync(m.dataId));y=p(e,n);break}case 4:{let e=Array.from(t.readSync(i.dataId)),n=Array.from(t.readSync(m.dataId));y=rt(e,n);break}default:y=``}if(t.disposeData(g.dataId),y)throw t.disposeData(d.dataId),t.disposeData(m.dataId),Error(y);return[d,m]}};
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
let ey;function ty(e){ey=e.wasm.cwrap(`SparseSegmentReduction`,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`])}function ny(e,t){let{backend:n,inputs:r}=e,{data:i,indices:a,segmentIds:o}=r,s=a.shape[0],c=n.readSync(o.dataId,s-1,s)[0],l=s>0?c+1:0;if(l<0)throw Error(ms());let u=i.shape.slice();u[0]=l;let d=n.dataIdMap.get(i.dataId).id,f=n.dataIdMap.get(a.dataId).id,p=n.dataIdMap.get(o.dataId).id,m=n.makeOutput(u,i.dtype),h=n.dataIdMap.get(m.dataId).id,g=n.makeOutput([4],`int32`),_=n.dataIdMap.get(g.dataId).id;ey(d,J[i.dtype],i.shape[0],f,p,h,_,t,0);let v=n.readSync(g.dataId),y;switch(v[0]){case 0:y=ms();break;case 1:y=pc();break;case 2:y=nr(v[1],v[2]);break;case 3:y=pn(v[1],v[2],v[3]);break;default:y=``}if(n.disposeData(g.dataId),y)throw n.disposeData(m.dataId),Error(y);return m}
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
const ry={kernelName:mi,backendName:`wasm`,setupFunc:ty,kernelFunc:function(e){return ny(e,!0)}},iy={kernelName:tr,backendName:`wasm`,setupFunc:ty,kernelFunc:function(e){return ny(e,!1)}};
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
let ay;const oy={kernelName:oo,backendName:`wasm`,setupFunc:function(e){ay=e.wasm.cwrap(oo,null,[`number`,`number`,`number`,`number`,`number`,`number`,`number`,`number`,`array`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{sparseIndices:i,sparseValues:a,defaultValue:o}=n,{outputShape:s}=r,c=t.makeOutput(s,o.dtype);if(W(s)===0)return c;let{sliceRank:l,numUpdates:u,sliceSize:d,strides:f,outputSize:p}=F(a,i,s),m=t.dataIdMap.get(i.dataId).id,h=t.dataIdMap.get(a.dataId).id,g=t.dataIdMap.get(o.dataId).id,_=new Uint8Array(new Int32Array(f).buffer),v=t.dataIdMap.get(c.dataId).id;return ay(m,h,a.shape.length,g,J[o.dtype],l,u,d,_,p,v),c}},sy={kernelName:is,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{x:i}=t,{numOrSizeSplits:a,axis:o}=n,s=ns(o,i.shape)[0],c=ta(i,a,s),l=Array(i.shape.length).fill(0),u=i.shape.slice();return c.map(e=>{let t=[...u];t[s]=e;let n=$({inputs:{x:i},attrs:{begin:l,size:t},backend:r});return l[s]+=e,n})}},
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
cy=Y(dr),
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
ly=Y(ca),uy=X(fs,!0);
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
let dy;const fy={kernelName:ni,backendName:`wasm`,setupFunc:function(e){dy=e.wasm.cwrap(ni,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{alpha:i}=r,{x:a}=n,o=t.dataIdMap.get(a.dataId).id,s=t.makeOutput(a.shape,a.dtype),c=t.dataIdMap.get(s.dataId).id;return dy(o,i,J[a.dtype],c),s}};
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
let py;const my={kernelName:co,backendName:`wasm`,setupFunc:function(e){py=e.wasm.cwrap(co,null,[`number`,`array`,`number`,`array`,`array`,`array`,`array`,`array`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{x:i}=n,{begin:a,end:o,strides:s,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:d,shrinkAxisMask:f}=r,{finalShapeSparse:p,finalShape:m,isIdentity:h,sliceDim0:g,isSimpleSlice:_,begin:v,end:y,strides:b}=si(i.shape,a,o,s,c,l,u,d,f),x;if(h)x=Q({inputs:{x:i},backend:t,attrs:{shape:m}});else if(g||_){R(i.shape.length>=1,()=>`Input must have rank at least 1, got: ${i.shape.length}`);let e=lo(v,y,b),n=$({inputs:{x:i},backend:t,attrs:{begin:v,size:e}});x=Q({inputs:{x:n},backend:t,attrs:{shape:m}}),t.disposeData(n.dataId)}else{let e=t.makeOutput(p,`float32`),n=t.dataIdMap.get(i.dataId).id,r=new Uint8Array(new Int32Array(U(i.shape)).buffer),a=new Uint8Array(new Int32Array(v).buffer),o=new Uint8Array(new Int32Array(y).buffer),s=new Uint8Array(new Int32Array(b).buffer),c=new Uint8Array(new Int32Array(p).buffer),l=new Uint8Array(new Int32Array(U(p)).buffer),u=t.dataIdMap.get(e.dataId).id;py(n,r,i.shape.length,a,o,s,c,l,p.length,u),x=Q({inputs:{x:e},backend:t,attrs:{shape:m}}),t.disposeData(e.dataId)}return x}},hy={kernelName:pa,backendName:`wasm`,kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{data:i,dataSplits:a}=n,{separator:o,nGramWidths:s,leftPad:c,rightPad:l,padWidth:u,preserveShortSequences:d}=r,f=t.readSync(i.dataId),p=t.readSync(a.dataId),[m,h]=fi(f,p,o,s,c,l,u,d),g=t.makeOutput([m.length],`string`),_=t.dataIdMap.get(g.dataId);_.stringBytes=m;let v=t.makeOutput(a.shape,`int32`);return t.typedArrayFromHeap(v).set(h),[g,v]}},gy={kernelName:ui,backendName:`wasm`,kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{input:i,delimiter:a}=n,{skipEmpty:o}=r,s=t.readSync(i.dataId),c=t.readSync(a.dataId),[l,u,d]=mo(s,c[0],o),f=u.length,p=t.makeOutput([f,2],`int32`);t.typedArrayFromHeap(p).set(l);let m=t.makeOutput([f],`string`),h=t.dataIdMap.get(m.dataId);h.stringBytes=u;let g=t.makeOutput([2],`int32`);return t.typedArrayFromHeap(g).set(d),[p,m,g]}},_y={kernelName:oi,backendName:`wasm`,kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{input:i}=n,{numBuckets:a}=r,o=t.readSync(i.dataId),s=ha(o,a),c=t.makeOutput(i.shape,`int32`);return t.typedArrayFromHeap(c).set(s),c}},e2=X(`Sub`,!0);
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
let t2;const n2={kernelName:`Sum`,backendName:`wasm`,setupFunc:function(e){t2=e.wasm.cwrap(`Sum`,null,[`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{axis:i,keepDims:a}=r,{x:o}=n,s=t.dataIdMap.get(o.dataId).id,c=s,l=o,{transposed:u,axes:d,originalAxes:f,inputWasTransposed:p}=Z(o,i,t),m=d;if(p){let e=t.dataIdMap.get(u.dataId).id;e!==s&&(l=u,c=e,m=rs(m.length,l.shape.length))}K(`sum`,m,l.shape.length);let[h,g]=G(l.shape,m),_=W(g),v=t.makeOutput(h,l.dtype);if(W(l.shape)!==0){let e=t.dataIdMap.get(v.dataId).id;t2(c,_,J[v.dtype],e)}return p&&t.disposeData(u.dataId),a&&(v.shape=_n(v.shape,f)),v}},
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
r2=Y(`Tan`),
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
i2=Y(or);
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
let a2;const o2={kernelName:fc,backendName:`wasm`,setupFunc:function(e){a2=e.wasm.cwrap(fc,null,[`number`,`number`,`number`,`number`,`number`,`number`,`array`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{tensor:i,indices:a,updates:o}=n,{}=r,s=t.makeOutput(i.shape,i.dtype);if(W(i.shape)===0)return s;let{sliceRank:c,numUpdates:l,sliceSize:u,strides:d,outputSize:f}=F(o,a,i.shape),p=t.dataIdMap.get(a.dataId).id,m=t.dataIdMap.get(o.dataId).id,h=t.dataIdMap.get(i.dataId).id,g=new Uint8Array(new Int32Array(d).buffer),_=t.dataIdMap.get(s.dataId).id;return a2(p,m,J[o.dtype],c,l,u,g,f,_,h),s}};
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
let s2;const c2={kernelName:st,backendName:`wasm`,setupFunc:function(e){s2=e.wasm.cwrap(st,null,[`number`,`array`,`number`,`array`,`number`,`number`])},kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,a=n.dataIdMap.get(i.dataId).id,{reps:o}=r,s=Array(i.shape.length);for(let e=0;e<s.length;e++)s[e]=i.shape[e]*o[e];let c=new Uint8Array(new Int32Array(i.shape).buffer),l=new Uint8Array(new Int32Array(s).buffer),u=n.makeOutput(s,i.dtype),d=n.dataIdMap.get(u.dataId).id;return s2(a,c,i.shape.length,l,s.length,J[u.dtype],d),u}};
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
let l2;const u2={kernelName:_,backendName:`wasm`,setupFunc:function(e){l2=e.wasm.cwrap(_,null,[`number`,`array`,`number`,`number`,`number`,`bool`,`number`,`number`])},kernelFunc:({inputs:e,backend:t,attrs:n})=>{let{x:r}=e,{k:i,sorted:a}=n,o=t.dataIdMap.get(r.dataId).id,s=new Uint8Array(new Int32Array(r.shape).buffer),c=r.shape.slice();c[c.length-1]=i;let l=t.makeOutput(c,r.dtype),u=t.dataIdMap.get(l.dataId).id,d=t.makeOutput(c,`int32`),f=t.dataIdMap.get(d.dataId).id;return l2(o,s,r.shape.length,J[r.dtype],i,a,u,f),[l,d]}};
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
let d2;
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
const f2=[rl,il,al,ol,sl,ll,gl,eu,nu,ru,iu,au,ou,su,cu,uu,gu,fu,mu,td,rd,ad,od,sd,ld,ud,fd,md,gd,ef,nf,af,sf,cf,lf,ff,mf,gf,ep,np,ip,op,cp,up,fp,pp,hp,gp,_p,em,nm,rm,am,sm,cm,lm,dm,pm,hm,_m,th,nh,rh,dl,ih,ah,oh,ch,lh,uh,fh,mh,ph,hh,gh,_h,eg,ng,ig,og,sg,lg,dg,pg,hg,_g,t_,r_,i_,s_,f_,p_,m_,h_,e1,n1,i1,a1,s1,c1,l1,d1,f1,m1,g1,_1,e0,t0,n0,r0,_u,a0,s0,l0,d0,p0,h0,g0,_0,tv,rv,av,ov,cv,lv,uv,dv,nd,u_,fv,pv,hv,_v,ry,iy,oy,sy,cy,ly,uy,fy,my,hy,gy,_y,e2,n2,r2,i2,o2,c2,u2,{kernelName:oc,backendName:`wasm`,setupFunc:function(e){d2=e.wasm.cwrap(oc,null,[`number`,`number`,`bool`,`number`,`number`,`number`,`number`,`number`,`number`,`array`,`number`,`array`,`number`,`number`,`number`,`number`,`number`])},kernelFunc:function(e){let{backend:t,inputs:n,attrs:r}=e,{image:i,transforms:a}=n,{interpolation:o,fillMode:s,fillValue:c,outputShape:l}=r,[u,d,f,p]=i.shape,[m,h]=l??[d,f],g=[u,m,h,p],_=new Uint8Array(new Int32Array(U(i.shape)).buffer),v=new Uint8Array(new Int32Array(U(g)).buffer),y=t.makeOutput(g,i.dtype),b=t.dataIdMap.get(y.dataId).id,x=t.dataIdMap.get(i.dataId).id,S=t.dataIdMap.get(a.dataId).id,C=o===`nearest`?1:2,w;switch(s){case`constant`:w=1;break;case`reflect`:w=2;break;case`wrap`:w=3;break;case`nearest`:w=4;break;default:w=1}return d2(x,S,a.shape[0]>1,u,m,h,p,f,d,_,i.shape.length-1,v,g.length-1,C,w,c,b),y}},ml,{kernelName:E,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{axis:i}=n,{x:a}=t,{outputValues:o,outputShape:s,indices:c}=as(r.readSync(a.dataId),i,a.shape,a.dtype);return[r.makeOutput(s,a.dtype,void 0,o),r.makeOutput([c.length],`int32`,void 0,c)]}},{kernelName:x,backendName:`wasm`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{value:i}=t,{axis:a}=r;a<0&&(a+=i.shape.length);let o=i.shape[a],s=i.shape.length,c=Array(s-1),l=0;for(let e=0;e<s;e++)e!==a&&(c[l++]=i.shape[e]);let u=Array(o),d=Array(s).fill(0),f=i.shape.slice();f[a]=1;for(let e=0;e<u.length;e++)d[a]=e,u[e]=$({inputs:{x:i},attrs:{begin:d,size:f},backend:n});return u.map(({dataId:e,dtype:t})=>({dataId:e,dtype:t,shape:c}))}},{kernelName:c,backendName:`wasm`,kernelFunc:function(e){let{inputs:{x:t},backend:n}=e,r=n.makeOutput(t.shape,t.dtype);return n.typedArrayFromHeap(r).fill(0),r}}];for(let e of f2)us(e);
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
const p2=B();p2.registerFlag(`WASM_HAS_SIMD_SUPPORT`,async()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]))}catch{return!1}}),p2.registerFlag(`WASM_HAS_MULTITHREAD_SUPPORT`,async()=>{if(p2.get(`IS_NODE`))return!1;try{return new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}});var m2=/* @__PURE__ */ t(((e,t)=>{var n,r=(()=>{var e=typeof document<`u`&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<`u`&&(e||=__filename),(function(t){t||={};function n(){return A.buffer!=F&&L(A.buffer),I}function r(){return A.buffer!=F&&L(A.buffer),re}function i(){return A.buffer!=F&&L(A.buffer),ie}function a(){return A.buffer!=F&&L(A.buffer),ae}var o=t===void 0?{}:t,s,c;o.ready=new Promise(function(e,t){s=e,c=t});var l;typeof process<`u`&&process.listeners&&(l={uncaughtException:process.listeners(`uncaughtException`),unhandledRejection:process.listeners(`unhandledRejection`)});var u=Object.assign({},o),d=[],f=(e,t)=>{throw t},p=typeof window==`object`,m=typeof importScripts==`function`,h=typeof process==`object`&&typeof process.versions==`object`&&typeof process.versions.node==`string`,g=o.ENVIRONMENT_IS_PTHREAD||!1,_=``;function v(e){return o.locateFile?o.locateFile(e,_):_+e}var y,b,x;if(h){var S=oe(),C=oe();_=m?C.dirname(_)+`/`:__dirname+`/`,y=(e,t)=>(e=et(e)?new URL(e):C.normalize(e),S.readFileSync(e,t?void 0:`utf8`)),x=e=>{var t=y(e,!0);return t.buffer||(t=new Uint8Array(t)),t},b=(e,t,n)=>{e=et(e)?new URL(e):C.normalize(e),S.readFile(e,function(e,r){e?n(e):t(r.buffer)})},process.argv.length>1&&process.argv[1].replace(/\\/g,`/`),d=process.argv.slice(2),process.on(`uncaughtException`,function(e){if(!(e instanceof rt))throw e}),process.on(`unhandledRejection`,function(e){throw e}),f=(e,t)=>{if(de())throw process.exitCode=e,t;(function(e){e instanceof rt||D(`exiting due to exception: `+e)})(t),process.exit(e)},o.inspect=function(){return`[Emscripten Module object]`};let e;try{e=oe()}catch(e){throw console.error(`The "worker_threads" module is not supported in this node.js build - perhaps a newer version is needed?`),e}global.Worker=e.Worker}else(p||m)&&(m?_=self.location.href:typeof document<`u`&&document.currentScript&&(_=document.currentScript.src),e!==void 0&&e&&(_=e),_=_.indexOf(`blob:`)===0?``:_.substr(0,_.replace(/[?#].*/,``).lastIndexOf(`/`)+1),h||(y=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.send(null),t.responseText},m&&(x=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.responseType=`arraybuffer`,t.send(null),new Uint8Array(t.response)}),b=(e,t,n)=>{var r=new XMLHttpRequest;r.open(`GET`,e,!0),r.responseType=`arraybuffer`,r.onload=()=>{r.status==200||r.status==0&&r.response?t(r.response):n()},r.onerror=n,r.send(null)}));h&&typeof performance>`u`&&(global.performance=oe().performance);var w=console.log.bind(console),T=console.warn.bind(console);h&&(w=e=>S.writeSync(1,e+`
`),T=e=>S.writeSync(2,e+`
`));var E=o.print||w,D=o.printErr||T;Object.assign(o,u),u=null,o.arguments&&(d=o.arguments),o.thisProgram&&o.thisProgram,o.quit&&(f=o.quit),Atomics.load,Atomics.store,Atomics.compareExchange;var O;o.wasmBinary&&(O=o.wasmBinary);var k=o.noExitRuntime||!0;typeof WebAssembly!=`object`&&B(`no native wasm support detected`);var A,j,M=!1,N,ee=typeof TextDecoder<`u`?new TextDecoder(`utf8`):void 0;function te(e,t,n){t>>>=0;for(var r=t+n,i=t;e[i]&&!(i>=r);)++i;if(i-t>16&&e.buffer&&ee)return ee.decode(e.buffer instanceof SharedArrayBuffer?e.slice(t,i):e.subarray(t,i));for(var a=``;t<i;){var o=e[t++];if(!(o&128))a+=String.fromCharCode(o);else{var s=e[t++]&63;if((o&224)==192)a+=String.fromCharCode((o&31)<<6|s);else{var c=e[t++]&63;if((o=(o&240)==224?(o&15)<<12|s<<6|c:(o&7)<<18|s<<12|c<<6|e[t++]&63)<65536)a+=String.fromCharCode(o);else{var l=o-65536;a+=String.fromCharCode(55296|l>>10,56320|l&1023)}}}}return a}function P(e,t){return(e>>>=0)?te(n(),e,t):``}var F,ne,I,re,ie,ae;g&&(F=o.buffer);function L(e){F=e,o.HEAP8=ne=new Int8Array(e),o.HEAP16=new Int16Array(e),o.HEAP32=re=new Int32Array(e),o.HEAPU8=I=new Uint8Array(e),o.HEAPU16=new Uint16Array(e),o.HEAPU32=ie=new Uint32Array(e),o.HEAPF32=new Float32Array(e),o.HEAPF64=ae=new Float64Array(e)}var se=o.INITIAL_MEMORY||16777216;if(g)A=o.wasmMemory,F=o.buffer;else if(o.wasmMemory)A=o.wasmMemory;else if(!((A=new WebAssembly.Memory({initial:se/65536,maximum:65536,shared:!0})).buffer instanceof SharedArrayBuffer))throw D(`requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag`),h&&D(`(on node you may need: --experimental-wasm-threads --experimental-wasm-bulk-memory and/or recent version)`),Error(`bad memory`);A&&(F=A.buffer),se=F.byteLength,L(F);var R,ce=[],le=[],ue=[];function de(){return k}function fe(){g||ut(le)}function pe(e){ce.unshift(e)}function me(e){ue.unshift(e)}var z=0,he=null,ge=null;function B(e){o.onAbort&&o.onAbort(e),e=`Aborted(`+e+`)`,D(e),M=!0,N=1,e+=`. Build with -sASSERTIONS for more info.`;var t=new WebAssembly.RuntimeError(e);throw c(t),t}function _e(e){return e.startsWith(`data:application/octet-stream;base64,`)}function et(e){return e.startsWith(`file://`)}var V=`tfjs-backend-wasm-threaded-simd.wasm`;_e(V)||(V=v(V));function tt(e){try{if(e==V&&O)return new Uint8Array(O);if(x)return x(e);throw`both async and sync fetching of the wasm failed`}catch(e){B(e)}}var nt={};function rt(e){this.name=`ExitStatus`,this.message=`Program terminated with exit(`+e+`)`,this.status=e}function it(e){var t=H.pthreads[e];t||B(void 0),H.returnWorkerToPool(t)}function at(e){var t=H.getNewWorker();if(!t)return 6;H.runningWorkers.push(t),H.pthreads[e.pthread_ptr]=t,t.pthread_ptr=e.pthread_ptr;var n={cmd:`run`,start_routine:e.startRoutine,arg:e.arg,pthread_ptr:e.pthread_ptr};return t.runPthread=()=>{h&&t.ref(),t.postMessage(n,e.transferList),delete t.runPthread},t.loaded&&t.runPthread(),0}var ot={varargs:void 0,get:function(){return ot.varargs+=4,r()[ot.varargs-4>>>2]},getStr:function(e){return P(e)}};function st(e){if(g)return en(1,1,e);N=e,de()||(H.terminateAllThreads(),o.onExit&&o.onExit(e),M=!0),f(e,new rt(e))}var ct=function(e,t){if(N=e,!t&&g)throw dt(e),`unwind`;st(e)};function lt(e){if(e instanceof rt||e==`unwind`)return N;f(1,e)}var H={unusedWorkers:[],runningWorkers:[],tlsInitFunctions:[],pthreads:{},init:function(){g?H.initWorker():H.initMainThread()},initMainThread:function(){for(var e=8;e--;)H.allocateUnusedWorker()},initWorker:function(){k=!1},setExitStatus:function(e){N=e},terminateAllThreads:function(){for(var e of Object.values(H.pthreads))H.returnWorkerToPool(e);for(var e of H.unusedWorkers)e.terminate();H.unusedWorkers=[]},returnWorkerToPool:function(e){var t=e.pthread_ptr;delete H.pthreads[t],H.unusedWorkers.push(e),H.runningWorkers.splice(H.runningWorkers.indexOf(e),1),e.pthread_ptr=0,h&&e.unref(),gu(t)},receiveObjectTransfer:function(e){},threadInitTLS:function(){H.tlsInitFunctions.forEach(e=>e())},loadWasmModuleToWorker:function(t,n){t.onmessage=e=>{var r=e.data,i=r.cmd;if(t.pthread_ptr&&(H.currentProxiedOperationCallerThread=t.pthread_ptr),r.targetThread&&r.targetThread!=su()){var a=H.pthreads[r.targetThread];a?a.postMessage(r,r.transferList):D(`Internal error! Worker sent a message "`+i+`" to target pthread `+r.targetThread+`, but that thread no longer exists!`),H.currentProxiedOperationCallerThread=void 0}else i===`processProxyingQueue`?ht(r.queue):i===`spawnThread`?at(r):i===`cleanupThread`?it(r.thread):i===`killThread`?function(e){var t=H.pthreads[e];delete H.pthreads[e],t.terminate(),gu(e),H.runningWorkers.splice(H.runningWorkers.indexOf(t),1),t.pthread_ptr=0}(r.thread):i===`cancelThread`?function(e){H.pthreads[e].postMessage({cmd:`cancel`})}(r.thread):i===`loaded`?(t.loaded=!0,h&&t.unref(),n&&n(t),t.runPthread&&t.runPthread()):i===`print`?E(`Thread `+r.threadId+`: `+r.text):i===`printErr`?D(`Thread `+r.threadId+`: `+r.text):i===`alert`?alert(`Thread `+r.threadId+`: `+r.text):r.target===`setimmediate`?t.postMessage(r):i===`callHandler`?o[r.handler](...r.args):i&&D(`worker sent an unknown command `+i),H.currentProxiedOperationCallerThread=void 0},t.onerror=e=>{throw D(`worker sent an error! `+e.filename+`:`+e.lineno+`: `+e.message),e},h&&(t.on(`message`,function(e){t.onmessage({data:e})}),t.on(`error`,function(e){t.onerror(e)}),t.on(`detachedExit`,function(){}));var r=[];for(var i of[`onExit`,`onAbort`,`print`,`printErr`])o.hasOwnProperty(i)&&r.push(i);t.postMessage({cmd:`load`,handlers:r,urlOrBlob:o.mainScriptUrlOrBlob||e,wasmMemory:A,wasmModule:j})},allocateUnusedWorker:function(){var e,t=v(`tfjs-backend-wasm-threaded-simd.worker.js`);e=new Worker(t),H.unusedWorkers.push(e)},getNewWorker:function(){return H.unusedWorkers.length==0&&(H.allocateUnusedWorker(),H.loadWasmModuleToWorker(H.unusedWorkers[0])),H.unusedWorkers.pop()}};function ut(e){for(;e.length>0;)e.shift()(o)}o.PThread=H,o.establishStackSpace=function(){var e=su(),t=r()[e+52>>>2],n=t-r()[e+56>>>2];_u(t,n),td(t)};function dt(e){if(g)return en(2,0,e);try{ct(e)}catch(e){lt(e)}}var ft=[];function pt(e,t,n,r){return g?en(3,1,e,t,n,r):mt(e,t,n,r)}function mt(e,t,n,r){if(typeof SharedArrayBuffer>`u`)return D(`Current environment does not support SharedArrayBuffer, pthreads are not available!`),6;var i=[];if(g&&i.length===0)return pt(e,t,n,r);var a={startRoutine:n,pthread_ptr:e,arg:r,transferList:i};return g?(a.cmd=`spawnThread`,postMessage(a,i),0):at(a)}function ht(e){Atomics.store(r(),e>>2,1),su()&&hu(e),Atomics.compareExchange(r(),e>>2,1,0)}o.invokeEntryPoint=function(e,t){var n=function(e){var t=ft[e];return t||(e>=ft.length&&(ft.length=e+1),ft[e]=t=R.get(e)),t}(e)(t);de()?H.setExitStatus(n):Q(n)},o.executeNotifiedProxyingQueue=ht;function U(e){U.shown||={},U.shown[e]||(U.shown[e]=1,h&&(e=`warning: `+e),D(e))}function gt(){return 0xffff0000}var _t=h?()=>{var e=process.hrtime();return e[0]*1e3+e[1]/1e6}:()=>performance.timeOrigin+performance.now();function en(e,t){var n=arguments.length-2,r=arguments;return function(e){var t=ed(),n=e();return td(t),n}(()=>{for(var i=n,o=$(i*8),s=o>>3,c=0;c<n;c++){var l=r[2+c];a()[s+c>>>0]=l}return pu(e,i,o,t)})}var tn=[];function nn(e){try{return A.grow(e-F.byteLength+65535>>>16),L(A.buffer),1}catch{}}function rn(e){return g?en(4,1,e):52}function an(e,t,n,r,i){return g?en(5,1,e,t,n,r,i):70}var on=[null,[],[]];function sn(e,t){var n=on[e];t===0||t===10?((e===1?E:D)(te(n,0)),n.length=0):n.push(t)}function cn(e,t,r,a){if(g)return en(6,1,e,t,r,a);for(var o=0,s=0;s<r;s++){var c=i()[t>>>2],l=i()[t+4>>>2];t+=8;for(var u=0;u<l;u++)sn(e,n()[c+u>>>0]);o+=l}return i()[a>>>2]=o,0}function ln(e){return o[`_`+e]}H.init();var un=[null,st,dt,pt,rn,an,cn],dn={__emscripten_init_main_thread_js:function(e){lu(e,!m,1,!p),H.threadInitTLS()},__emscripten_thread_cleanup:function(e){g?postMessage({cmd:`cleanupThread`,thread:e}):it(e)},__pthread_create_js:mt,_emscripten_default_pthread_stack_size:function(){return 65536},_emscripten_get_now_is_monotonic:function(){return!0},_emscripten_notify_task_queue:function(e,t,n,r){if(e==t)setTimeout(()=>ht(r));else if(g)postMessage({targetThread:e,cmd:`processProxyingQueue`,queue:r});else{var i=H.pthreads[e];if(!i)return;i.postMessage({cmd:`processProxyingQueue`,queue:r})}return 1},_emscripten_set_offscreencanvas_size:function(e,t,n){return-1},abort:function(){B(``)},emscripten_check_blocking_allowed:function(){h||m||U(`Blocking on the main thread is very dangerous, see https://emscripten.org/docs/porting/pthreads.html#blocking-on-the-main-browser-thread`)},emscripten_date_now:function(){return Date.now()},emscripten_get_heap_max:function(){return gt()},emscripten_get_now:_t,emscripten_memcpy_big:function(e,t,r){n().copyWithin(e>>>0,t>>>0,t+r>>>0)},emscripten_num_logical_cores:function(){return h?oe().cpus().length:navigator.hardwareConcurrency},emscripten_receive_on_main_thread_js:function(e,t,n){tn.length=t;for(var r=n>>3,i=0;i<t;i++)tn[i]=a()[r+i>>>0];return(e<0?nt[-e-1]:un[e]).apply(null,tn)},emscripten_resize_heap:function(e){var t=n().length;if((e>>>=0)<=t)return!1;var r=gt();if(e>r)return!1;let i=(e,t)=>e+(t-e%t)%t;for(var a=1;a<=4;a*=2){var o=t*(1+.2/a);if(o=Math.min(o,e+0x6000000),nn(Math.min(r,i(Math.max(e,o),65536))))return!0}return!1},emscripten_unwind_to_js_event_loop:function(){throw`unwind`},exit:ct,fd_close:rn,fd_seek:an,fd_write:cn,memory:A||o.wasmMemory};(function(){var e={env:dn,wasi_snapshot_preview1:dn};function t(e,t){if(o.asm=e.exports,function(e){H.tlsInitFunctions.push(e)}(o.asm._emscripten_tls_init),R=o.asm.__indirect_function_table,function(e){le.unshift(e)}(o.asm.__wasm_call_ctors),j=t,!g){var n=H.unusedWorkers.length;H.unusedWorkers.forEach(function(e){H.loadWasmModuleToWorker(e,function(){--n||function(e){if(z--,o.monitorRunDependencies&&o.monitorRunDependencies(z),z==0&&(he!==null&&(clearInterval(he),he=null),ge)){var t=ge;ge=null,t()}}(`wasm-instantiate`)})})}}g||(z++,o.monitorRunDependencies&&o.monitorRunDependencies(z));function n(e){t(e.instance,e.module)}function r(t){return function(){if(!O&&(p||m)){if(typeof fetch==`function`&&!et(V))return fetch(V,{credentials:`same-origin`}).then(function(e){if(!e.ok)throw`failed to load wasm binary file at '`+V+`'`;return e.arrayBuffer()}).catch(function(){return tt(V)});if(b)return new Promise(function(e,t){b(V,function(t){e(new Uint8Array(t))},t)})}return Promise.resolve().then(function(){return tt(V)})}().then(function(t){return WebAssembly.instantiate(t,e)}).then(function(e){return e}).then(t,function(e){D(`failed to asynchronously prepare wasm: `+e),B(e)})}if(o.instantiateWasm)try{return o.instantiateWasm(e,t)}catch(e){D(`Module.instantiateWasm callback failed with error: `+e),c(e)}return(!O&&typeof WebAssembly.instantiateStreaming==`function`&&!_e(V)&&!et(V)&&!h&&typeof fetch==`function`?fetch(V,{credentials:`same-origin`}).then(function(t){return WebAssembly.instantiateStreaming(t,e).then(n,function(e){return D(`wasm streaming compile failed: `+e),D(`falling back to ArrayBuffer instantiation`),r(n)})}):r(n)).catch(c),{}})();var fn=o.___wasm_call_ctors=function(){return(fn=o.___wasm_call_ctors=o.asm.__wasm_call_ctors).apply(null,arguments)},pn=o._init=function(){return(pn=o._init=o.asm.init).apply(null,arguments)},mn=o._init_with_threads_count=function(){return(mn=o._init_with_threads_count=o.asm.init_with_threads_count).apply(null,arguments)},hn=o._get_threads_count=function(){return(hn=o._get_threads_count=o.asm.get_threads_count).apply(null,arguments)},gn=o._register_tensor=function(){return(gn=o._register_tensor=o.asm.register_tensor).apply(null,arguments)},_n=o._dispose_data=function(){return(_n=o._dispose_data=o.asm.dispose_data).apply(null,arguments)},er=o._dispose=function(){return(er=o._dispose=o.asm.dispose).apply(null,arguments)},tr=o._Abs=function(){return(tr=o._Abs=o.asm.Abs).apply(null,arguments)},nr=o._Acos=function(){return(nr=o._Acos=o.asm.Acos).apply(null,arguments)},rr=o._Acosh=function(){return(rr=o._Acosh=o.asm.Acosh).apply(null,arguments)},ir=o._Add=function(){return(ir=o._Add=o.asm.Add).apply(null,arguments)},ar=o._AddN=function(){return(ar=o._AddN=o.asm.AddN).apply(null,arguments)},or=o._All=function(){return(or=o._All=o.asm.All).apply(null,arguments)},sr=o._Any=function(){return(sr=o._Any=o.asm.Any).apply(null,arguments)},cr=o._ArgMax=function(){return(cr=o._ArgMax=o.asm.ArgMax).apply(null,arguments)},lr=o._ArgMin=function(){return(lr=o._ArgMin=o.asm.ArgMin).apply(null,arguments)},ur=o._Asin=function(){return(ur=o._Asin=o.asm.Asin).apply(null,arguments)},dr=o._Asinh=function(){return(dr=o._Asinh=o.asm.Asinh).apply(null,arguments)},W=o._Atan=function(){return(W=o._Atan=o.asm.Atan).apply(null,arguments)},fr=o._Atan2=function(){return(fr=o._Atan2=o.asm.Atan2).apply(null,arguments)},pr=o._Atanh=function(){return(pr=o._Atanh=o.asm.Atanh).apply(null,arguments)},mr=o._AvgPool=function(){return(mr=o._AvgPool=o.asm.AvgPool).apply(null,arguments)},hr=o._AvgPool3D=function(){return(hr=o._AvgPool3D=o.asm.AvgPool3D).apply(null,arguments)},gr=o._AvgPool3DGrad=function(){return(gr=o._AvgPool3DGrad=o.asm.AvgPool3DGrad).apply(null,arguments)},_r=o._AvgPoolGrad=function(){return(_r=o._AvgPoolGrad=o.asm.AvgPoolGrad).apply(null,arguments)},ei=o._BatchMatMul=function(){return(ei=o._BatchMatMul=o.asm.BatchMatMul).apply(null,arguments)},ti=o._Bincount=function(){return(ti=o._Bincount=o.asm.Bincount).apply(null,arguments)},ni=o._BitwiseAnd=function(){return(ni=o._BitwiseAnd=o.asm.BitwiseAnd).apply(null,arguments)},ri=o._Ceil=function(){return(ri=o._Ceil=o.asm.Ceil).apply(null,arguments)},ii=o._ClipByValue=function(){return(ii=o._ClipByValue=o.asm.ClipByValue).apply(null,arguments)},ai=o._Conv2D=function(){return(ai=o._Conv2D=o.asm.Conv2D).apply(null,arguments)},oi=o._Conv2DBackpropInput=function(){return(oi=o._Conv2DBackpropInput=o.asm.Conv2DBackpropInput).apply(null,arguments)},si=o._Conv3D=function(){return(si=o._Conv3D=o.asm.Conv3D).apply(null,arguments)},ci=o._Conv3DBackpropFilterV2=function(){return(ci=o._Conv3DBackpropFilterV2=o.asm.Conv3DBackpropFilterV2).apply(null,arguments)},li=o._Conv3DBackpropInputV2=function(){return(li=o._Conv3DBackpropInputV2=o.asm.Conv3DBackpropInputV2).apply(null,arguments)},ui=o._Cos=function(){return(ui=o._Cos=o.asm.Cos).apply(null,arguments)},di=o._Cosh=function(){return(di=o._Cosh=o.asm.Cosh).apply(null,arguments)},fi=o._CropAndResize=function(){return(fi=o._CropAndResize=o.asm.CropAndResize).apply(null,arguments)},G=o._Cumprod=function(){return(G=o._Cumprod=o.asm.Cumprod).apply(null,arguments)},pi=o._Cumsum=function(){return(pi=o._Cumsum=o.asm.Cumsum).apply(null,arguments)},mi=o._DenseBincount=function(){return(mi=o._DenseBincount=o.asm.DenseBincount).apply(null,arguments)},hi=o._DepthToSpace=function(){return(hi=o._DepthToSpace=o.asm.DepthToSpace).apply(null,arguments)},gi=o._DepthwiseConv2dNative=function(){return(gi=o._DepthwiseConv2dNative=o.asm.DepthwiseConv2dNative).apply(null,arguments)},_i=o._Diag=function(){return(_i=o._Diag=o.asm.Diag).apply(null,arguments)},ea=o._Dilation2D=function(){return(ea=o._Dilation2D=o.asm.Dilation2D).apply(null,arguments)},ta=o._Dilation2DBackpropFilter=function(){return(ta=o._Dilation2DBackpropFilter=o.asm.Dilation2DBackpropFilter).apply(null,arguments)},na=o._Dilation2DBackpropInput=function(){return(na=o._Dilation2DBackpropInput=o.asm.Dilation2DBackpropInput).apply(null,arguments)},ra=o._Elu=function(){return(ra=o._Elu=o.asm.Elu).apply(null,arguments)},ia=o._EluGrad=function(){return(ia=o._EluGrad=o.asm.EluGrad).apply(null,arguments)},aa=o._Equal=function(){return(aa=o._Equal=o.asm.Equal).apply(null,arguments)},oa=o._Erf=function(){return(oa=o._Erf=o.asm.Erf).apply(null,arguments)},sa=o._Exp=function(){return(sa=o._Exp=o.asm.Exp).apply(null,arguments)},ca=o._Expm1=function(){return(ca=o._Expm1=o.asm.Expm1).apply(null,arguments)},la=o._FlipLeftRight=function(){return(la=o._FlipLeftRight=o.asm.FlipLeftRight).apply(null,arguments)},ua=o._Floor=function(){return(ua=o._Floor=o.asm.Floor).apply(null,arguments)},da=o._FloorDiv=function(){return(da=o._FloorDiv=o.asm.FloorDiv).apply(null,arguments)},fa=o._FusedBatchNorm=function(){return(fa=o._FusedBatchNorm=o.asm.FusedBatchNorm).apply(null,arguments)},pa=o._FusedConv2D=function(){return(pa=o._FusedConv2D=o.asm.FusedConv2D).apply(null,arguments)},ma=o._FusedDepthwiseConv2D=function(){return(ma=o._FusedDepthwiseConv2D=o.asm.FusedDepthwiseConv2D).apply(null,arguments)},ha=o._Gather=function(){return(ha=o._Gather=o.asm.Gather).apply(null,arguments)},ga=o._GatherNd=function(){return(ga=o._GatherNd=o.asm.GatherNd).apply(null,arguments)},_a=o._Greater=function(){return(_a=o._Greater=o.asm.Greater).apply(null,arguments)},eo=o._GreaterEqual=function(){return(eo=o._GreaterEqual=o.asm.GreaterEqual).apply(null,arguments)},to=o._IsFinite=function(){return(to=o._IsFinite=o.asm.IsFinite).apply(null,arguments)},no=o._IsInf=function(){return(no=o._IsInf=o.asm.IsInf).apply(null,arguments)},ro=o._IsNan=function(){return(ro=o._IsNan=o.asm.IsNan).apply(null,arguments)},io=o._LRN=function(){return(io=o._LRN=o.asm.LRN).apply(null,arguments)},ao=o._LRNGrad=function(){return(ao=o._LRNGrad=o.asm.LRNGrad).apply(null,arguments)},oo=o._LeakyRelu=function(){return(oo=o._LeakyRelu=o.asm.LeakyRelu).apply(null,arguments)},so=o._Less=function(){return(so=o._Less=o.asm.Less).apply(null,arguments)},co=o._LessEqual=function(){return(co=o._LessEqual=o.asm.LessEqual).apply(null,arguments)},lo=o._LinSpace=function(){return(lo=o._LinSpace=o.asm.LinSpace).apply(null,arguments)},uo=o._Log=function(){return(uo=o._Log=o.asm.Log).apply(null,arguments)},fo=o._Log1p=function(){return(fo=o._Log1p=o.asm.Log1p).apply(null,arguments)},po=o._LogicalAnd=function(){return(po=o._LogicalAnd=o.asm.LogicalAnd).apply(null,arguments)},mo=o._LogicalNot=function(){return(mo=o._LogicalNot=o.asm.LogicalNot).apply(null,arguments)},ho=o._LogicalOr=function(){return(ho=o._LogicalOr=o.asm.LogicalOr).apply(null,arguments)},K=o._LogicalXor=function(){return(K=o._LogicalXor=o.asm.LogicalXor).apply(null,arguments)},go=o._Max=function(){return(go=o._Max=o.asm.Max).apply(null,arguments)},_o=o._MaxPool=function(){return(_o=o._MaxPool=o.asm.MaxPool).apply(null,arguments)},es=o._MaxPool3D=function(){return(es=o._MaxPool3D=o.asm.MaxPool3D).apply(null,arguments)},ts=o._MaxPool3DGrad=function(){return(ts=o._MaxPool3DGrad=o.asm.MaxPool3DGrad).apply(null,arguments)},ns=o._MaxPoolGrad=function(){return(ns=o._MaxPoolGrad=o.asm.MaxPoolGrad).apply(null,arguments)},rs=o._MaxPoolWithArgmax=function(){return(rs=o._MaxPoolWithArgmax=o.asm.MaxPoolWithArgmax).apply(null,arguments)},is=o._Maximum=function(){return(is=o._Maximum=o.asm.Maximum).apply(null,arguments)},as=o._Mean=function(){return(as=o._Mean=o.asm.Mean).apply(null,arguments)},os=o._Min=function(){return(os=o._Min=o.asm.Min).apply(null,arguments)},ss=o._Minimum=function(){return(ss=o._Minimum=o.asm.Minimum).apply(null,arguments)},cs=o._MirrorPad=function(){return(cs=o._MirrorPad=o.asm.MirrorPad).apply(null,arguments)},ls=o._Mod=function(){return(ls=o._Mod=o.asm.Mod).apply(null,arguments)},us=o._Multinomial=function(){return(us=o._Multinomial=o.asm.Multinomial).apply(null,arguments)},ds=o._Multiply=function(){return(ds=o._Multiply=o.asm.Multiply).apply(null,arguments)},fs=o._Neg=function(){return(fs=o._Neg=o.asm.Neg).apply(null,arguments)},ps=o._NonMaxSuppressionV3=function(){return(ps=o._NonMaxSuppressionV3=o.asm.NonMaxSuppressionV3).apply(null,arguments)},ms=o._NonMaxSuppressionV4=function(){return(ms=o._NonMaxSuppressionV4=o.asm.NonMaxSuppressionV4).apply(null,arguments)},hs=o._NonMaxSuppressionV5=function(){return(hs=o._NonMaxSuppressionV5=o.asm.NonMaxSuppressionV5).apply(null,arguments)},gs=o._NotEqual=function(){return(gs=o._NotEqual=o.asm.NotEqual).apply(null,arguments)},_s=o._OneHot=function(){return(_s=o._OneHot=o.asm.OneHot).apply(null,arguments)},ec=o._PadV2=function(){return(ec=o._PadV2=o.asm.PadV2).apply(null,arguments)},tc=o._Pow=function(){return(tc=o._Pow=o.asm.Pow).apply(null,arguments)},nc=o._Prelu=function(){return(nc=o._Prelu=o.asm.Prelu).apply(null,arguments)},rc=o._Prod=function(){return(rc=o._Prod=o.asm.Prod).apply(null,arguments)},ic=o._RealDiv=function(){return(ic=o._RealDiv=o.asm.RealDiv).apply(null,arguments)},ac=o._Reciprocal=function(){return(ac=o._Reciprocal=o.asm.Reciprocal).apply(null,arguments)},oc=o._Relu=function(){return(oc=o._Relu=o.asm.Relu).apply(null,arguments)},sc=o._Relu6=function(){return(sc=o._Relu6=o.asm.Relu6).apply(null,arguments)},cc=o._ResizeBilinear=function(){return(cc=o._ResizeBilinear=o.asm.ResizeBilinear).apply(null,arguments)},lc=o._ResizeBilinearGrad=function(){return(lc=o._ResizeBilinearGrad=o.asm.ResizeBilinearGrad).apply(null,arguments)},uc=o._ResizeNearestNeighbor=function(){return(uc=o._ResizeNearestNeighbor=o.asm.ResizeNearestNeighbor).apply(null,arguments)},dc=o._ResizeNearestNeighborGrad=function(){return(dc=o._ResizeNearestNeighborGrad=o.asm.ResizeNearestNeighborGrad).apply(null,arguments)},fc=o._Reverse=function(){return(fc=o._Reverse=o.asm.Reverse).apply(null,arguments)},pc=o._RotateWithOffset=function(){return(pc=o._RotateWithOffset=o.asm.RotateWithOffset).apply(null,arguments)},q=o._Round=function(){return(q=o._Round=o.asm.Round).apply(null,arguments)},mc=o._Rsqrt=function(){return(mc=o._Rsqrt=o.asm.Rsqrt).apply(null,arguments)},hc=o._ScatterNd=function(){return(hc=o._ScatterNd=o.asm.ScatterNd).apply(null,arguments)},gc=o._SearchSorted=function(){return(gc=o._SearchSorted=o.asm.SearchSorted).apply(null,arguments)},_c=o._SelectV2=function(){return(_c=o._SelectV2=o.asm.SelectV2).apply(null,arguments)},el=o._Selu=function(){return(el=o._Selu=o.asm.Selu).apply(null,arguments)},J=o._Sigmoid=function(){return(J=o._Sigmoid=o.asm.Sigmoid).apply(null,arguments)},tl=o._Sign=function(){return(tl=o._Sign=o.asm.Sign).apply(null,arguments)},nl=o._Sin=function(){return(nl=o._Sin=o.asm.Sin).apply(null,arguments)},rl=o._Sinh=function(){return(rl=o._Sinh=o.asm.Sinh).apply(null,arguments)},Y=o._Softmax=function(){return(Y=o._Softmax=o.asm.Softmax).apply(null,arguments)},il=o._Softplus=function(){return(il=o._Softplus=o.asm.Softplus).apply(null,arguments)},al=o._SparseFillEmptyRows=function(){return(al=o._SparseFillEmptyRows=o.asm.SparseFillEmptyRows).apply(null,arguments)},ol=o._SparseReshape=function(){return(ol=o._SparseReshape=o.asm.SparseReshape).apply(null,arguments)},X=o._SparseSegmentReduction=function(){return(X=o._SparseSegmentReduction=o.asm.SparseSegmentReduction).apply(null,arguments)},sl=o._SparseToDense=function(){return(sl=o._SparseToDense=o.asm.SparseToDense).apply(null,arguments)},cl=o._Sqrt=function(){return(cl=o._Sqrt=o.asm.Sqrt).apply(null,arguments)},ll=o._Square=function(){return(ll=o._Square=o.asm.Square).apply(null,arguments)},ul=o._SquaredDifference=function(){return(ul=o._SquaredDifference=o.asm.SquaredDifference).apply(null,arguments)},dl=o._Step=function(){return(dl=o._Step=o.asm.Step).apply(null,arguments)},fl=o._StridedSlice=function(){return(fl=o._StridedSlice=o.asm.StridedSlice).apply(null,arguments)},pl=o._Sub=function(){return(pl=o._Sub=o.asm.Sub).apply(null,arguments)},ml=o._Sum=function(){return(ml=o._Sum=o.asm.Sum).apply(null,arguments)},Z=o._Tan=function(){return(Z=o._Tan=o.asm.Tan).apply(null,arguments)},hl=o._Tanh=function(){return(hl=o._Tanh=o.asm.Tanh).apply(null,arguments)},gl=o._TensorScatterUpdate=function(){return(gl=o._TensorScatterUpdate=o.asm.TensorScatterUpdate).apply(null,arguments)},_l=o._Tile=function(){return(_l=o._Tile=o.asm.Tile).apply(null,arguments)},eu=o._TopK=function(){return(eu=o._TopK=o.asm.TopK).apply(null,arguments)},tu=o._Transform=function(){return(tu=o._Transform=o.asm.Transform).apply(null,arguments)},nu=o._Transpose=function(){return(nu=o._Transpose=o.asm.Transpose).apply(null,arguments)},ru=o.__FusedMatMul=function(){return(ru=o.__FusedMatMul=o.asm._FusedMatMul).apply(null,arguments)},iu=o._malloc=function(){return(iu=o._malloc=o.asm.malloc).apply(null,arguments)},au=o._free=function(){return(au=o._free=o.asm.free).apply(null,arguments)},ou=o.__emscripten_tls_init=function(){return(ou=o.__emscripten_tls_init=o.asm._emscripten_tls_init).apply(null,arguments)},su=o._pthread_self=function(){return(su=o._pthread_self=o.asm.pthread_self).apply(null,arguments)},cu=o.___errno_location=function(){return(cu=o.___errno_location=o.asm.__errno_location).apply(null,arguments)},lu=o.__emscripten_thread_init=function(){return(lu=o.__emscripten_thread_init=o.asm._emscripten_thread_init).apply(null,arguments)},uu=o.__emscripten_thread_crashed=function(){return(uu=o.__emscripten_thread_crashed=o.asm._emscripten_thread_crashed).apply(null,arguments)},du=o._emscripten_main_thread_process_queued_calls=function(){return(du=o._emscripten_main_thread_process_queued_calls=o.asm.emscripten_main_thread_process_queued_calls).apply(null,arguments)},fu=o._emscripten_main_browser_thread_id=function(){return(fu=o._emscripten_main_browser_thread_id=o.asm.emscripten_main_browser_thread_id).apply(null,arguments)},pu=o._emscripten_run_in_main_runtime_thread_js=function(){return(pu=o._emscripten_run_in_main_runtime_thread_js=o.asm.emscripten_run_in_main_runtime_thread_js).apply(null,arguments)},mu=o._emscripten_dispatch_to_thread_=function(){return(mu=o._emscripten_dispatch_to_thread_=o.asm.emscripten_dispatch_to_thread_).apply(null,arguments)},hu=o.__emscripten_proxy_execute_task_queue=function(){return(hu=o.__emscripten_proxy_execute_task_queue=o.asm._emscripten_proxy_execute_task_queue).apply(null,arguments)},gu=o.__emscripten_thread_free_data=function(){return(gu=o.__emscripten_thread_free_data=o.asm._emscripten_thread_free_data).apply(null,arguments)},Q=o.__emscripten_thread_exit=function(){return(Q=o.__emscripten_thread_exit=o.asm._emscripten_thread_exit).apply(null,arguments)},_u=o._emscripten_stack_set_limits=function(){return(_u=o._emscripten_stack_set_limits=o.asm.emscripten_stack_set_limits).apply(null,arguments)},ed=o.stackSave=function(){return(ed=o.stackSave=o.asm.stackSave).apply(null,arguments)},td=o.stackRestore=function(){return(td=o.stackRestore=o.asm.stackRestore).apply(null,arguments)},$=o.stackAlloc=function(){return($=o.stackAlloc=o.asm.stackAlloc).apply(null,arguments)},nd=o.dynCall_iijjiiii=function(){return(nd=o.dynCall_iijjiiii=o.asm.dynCall_iijjiiii).apply(null,arguments)},rd=o.dynCall_jiji=function(){return(rd=o.dynCall_jiji=o.asm.dynCall_jiji).apply(null,arguments)};o.keepRuntimeAlive=de,o.wasmMemory=A,o.cwrap=function(e,t,r,i){r||=[];var a=r.every(e=>e===`number`||e===`boolean`);return t!==`string`&&a&&!i?ln(e):function(){return function(e,t,r,i,a){var o,s={string:e=>{var t=0;if(e!=null&&e!==0){var r=(e.length<<2)+1;t=$(r),function(e,t,r){return function(e,t,n,r){if(n>>>=0,!(r>0))return 0;for(var i=n,a=n+r-1,o=0;o<e.length;++o){var s=e.charCodeAt(o);if(s>=55296&&s<=57343){var c=e.charCodeAt(++o);s=65536+((s&1023)<<10)|c&1023}if(s<=127){if(n>=a)break;t[n++>>>0]=s}else if(s<=2047){if(n+1>=a)break;t[n++>>>0]=192|s>>6,t[n++>>>0]=128|s&63}else if(s<=65535){if(n+2>=a)break;t[n++>>>0]=224|s>>12,t[n++>>>0]=128|s>>6&63,t[n++>>>0]=128|s&63}else{if(n+3>=a)break;t[n++>>>0]=240|s>>18,t[n++>>>0]=128|s>>12&63,t[n++>>>0]=128|s>>6&63,t[n++>>>0]=128|s&63}}return t[n>>>0]=0,n-i}(e,n(),t,r)}(e,t,r)}return t},array:e=>{var t=$(e.length);return(A.buffer!=F&&L(A.buffer),ne).set(e,t>>>0),t}},c=ln(e),l=[],u=0;if(i)for(var d=0;d<i.length;d++){var f=s[r[d]];f?(u===0&&(u=ed()),l[d]=f(i[d])):l[d]=i[d]}var p=c.apply(null,l);return p=(o=p,u!==0&&td(u),t===`string`?P(o):t===`boolean`?!!o:o)}(e,t,r,arguments,i)}},o.ExitStatus=rt,o.PThread=H;var id;ge=function e(){id||ad(),id||(ge=e)};function ad(e){if(e||=d,z>0)return;if(g){s(o),fe(),startWorker(o);return}if(function(){if(o.preRun)for(typeof o.preRun==`function`&&(o.preRun=[o.preRun]);o.preRun.length;)pe(o.preRun.shift());ut(ce)}(),z>0)return;function t(){id||(id=!0,o.calledRun=!0,M||(fe(),s(o),o.onRuntimeInitialized&&o.onRuntimeInitialized(),function(){if(!g){if(o.postRun)for(typeof o.postRun==`function`&&(o.postRun=[o.postRun]);o.postRun.length;)me(o.postRun.shift());ut(ue)}}()))}o.setStatus?(o.setStatus(`Running...`),setTimeout(function(){setTimeout(function(){o.setStatus(``)},1),t()},1)):t()}if(o.preInit)for(typeof o.preInit==`function`&&(o.preInit=[o.preInit]);o.preInit.length>0;)o.preInit.pop()();ad();var od;l&&(od={uncaughtException:process.listeners(`uncaughtException`).filter(function(e){return!l.uncaughtException.indexOf(e)>-1}),unhandledRejection:process.listeners(`unhandledRejection`).filter(function(e){return!l.unhandledRejection.indexOf(e)>-1})});var sd;if(typeof WasmBackendModule<`u`)sd=WasmBackendModule;else if(t!==void 0)sd=t;else throw Error(`Could not find wasm module in post.js`);if(od){var cd=sd._dispose;sd._dispose=function(){cd(),od.uncaughtException.forEach(function(e){process.removeListener(`uncaughtException`,e)}),od.unhandledRejection.forEach(function(e){process.removeListener(`unhandledRejection`,e)})}}return t.ready})})();typeof e==`object`&&typeof t==`object`?t.exports=r:typeof n==`function`&&n.amd?n([],function(){return r}):typeof e==`object`&&(e.WasmBackendModuleThreadedSimd=r)})),h2=/* @__PURE__ */ t(((e,t)=>{t.exports.wasmWorkerContents=`"use strict";var Module={};var ENVIRONMENT_IS_NODE=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string";if(ENVIRONMENT_IS_NODE){var nodeWorkerThreads=require("worker_threads");var parentPort=nodeWorkerThreads.parentPort;parentPort.on("message",data=>onmessage({data:data}));var fs=require("fs");Object.assign(global,{self:global,require:require,Module:Module,location:{href:__filename},Worker:nodeWorkerThreads.Worker,importScripts:function(f){(0,eval)(fs.readFileSync(f,"utf8")+"//# sourceURL="+f)},postMessage:function(msg){parentPort.postMessage(msg)},performance:global.performance||{now:function(){return Date.now()}}})}var initializedJS=false;var pendingNotifiedProxyingQueues=[];function threadPrintErr(){var text=Array.prototype.slice.call(arguments).join(" ");if(ENVIRONMENT_IS_NODE){fs.writeSync(2,text+"
");return}console.error(text)}function threadAlert(){var text=Array.prototype.slice.call(arguments).join(" ");postMessage({cmd:"alert",text:text,threadId:Module["_pthread_self"]()})}var err=threadPrintErr;self.alert=threadAlert;Module["instantiateWasm"]=(info,receiveInstance)=>{var instance=new WebAssembly.Instance(Module["wasmModule"],info);receiveInstance(instance);Module["wasmModule"]=null;return instance.exports};self.onunhandledrejection=e=>{throw e.reason??e};self.startWorker=instance=>{Module=instance;postMessage({"cmd":"loaded"})};self.onmessage=e=>{try{if(e.data.cmd==="load"){Module["wasmModule"]=e.data.wasmModule;for(const handler of e.data.handlers){Module[handler]=function(){postMessage({cmd:"callHandler",handler:handler,args:[...arguments]})}}Module["wasmMemory"]=e.data.wasmMemory;Module["buffer"]=Module["wasmMemory"].buffer;Module["ENVIRONMENT_IS_PTHREAD"]=true;if(typeof e.data.urlOrBlob=="string"){importScripts(e.data.urlOrBlob)}else{var objectUrl=URL.createObjectURL(e.data.urlOrBlob);importScripts(objectUrl);URL.revokeObjectURL(objectUrl)}WasmBackendModuleThreadedSimd(Module)}else if(e.data.cmd==="run"){Module["__emscripten_thread_init"](e.data.pthread_ptr,0,0,1);Module["establishStackSpace"]();Module["PThread"].receiveObjectTransfer(e.data);Module["PThread"].threadInitTLS();if(!initializedJS){pendingNotifiedProxyingQueues.forEach(queue=>{Module["executeNotifiedProxyingQueue"](queue)});pendingNotifiedProxyingQueues=[];initializedJS=true}try{Module["invokeEntryPoint"](e.data.start_routine,e.data.arg)}catch(ex){if(ex!="unwind"){if(ex instanceof Module["ExitStatus"]){if(Module["keepRuntimeAlive"]()){}else{Module["__emscripten_thread_exit"](ex.status)}}else{throw ex}}}}else if(e.data.cmd==="cancel"){if(Module["_pthread_self"]()){Module["__emscripten_thread_exit"](-1)}}else if(e.data.target==="setimmediate"){}else if(e.data.cmd==="processProxyingQueue"){if(initializedJS){Module["executeNotifiedProxyingQueue"](e.data.queue)}else{pendingNotifiedProxyingQueues.push(e.data.queue)}}else if(e.data.cmd){err("worker.js received unknown command "+e.data.cmd);err(e.data)}}catch(ex){if(Module["__emscripten_thread_crashed"]){Module["__emscripten_thread_crashed"]()}throw ex}};`})),g2=/* @__PURE__ */ t(((e,t)=>{var n,r=(()=>{var e=typeof document<`u`&&document.currentScript?document.currentScript.src:void 0;return typeof __filename<`u`&&(e||=__filename),(function(t){var n;t||={};var r=t===void 0?{}:t,i,a;r.ready=new Promise(function(e,t){i=e,a=t});var o;typeof process<`u`&&process.listeners&&(o={uncaughtException:process.listeners(`uncaughtException`),unhandledRejection:process.listeners(`unhandledRejection`)});var s=Object.assign({},r),c=[],l=typeof window==`object`,u=typeof importScripts==`function`,d=typeof process==`object`&&typeof process.versions==`object`&&typeof process.versions.node==`string`,f=``,p,m,h;if(d){var g=oe(),_=oe();f=u?_.dirname(f)+`/`:__dirname+`/`,p=(e,t)=>(e=ae(e)?new URL(e):_.normalize(e),g.readFileSync(e,t?void 0:`utf8`)),h=e=>{var t=p(e,!0);return t.buffer||(t=new Uint8Array(t)),t},m=(e,t,n)=>{e=ae(e)?new URL(e):_.normalize(e),g.readFile(e,function(e,r){e?n(e):t(r.buffer)})},process.argv.length>1&&process.argv[1].replace(/\\/g,`/`),c=process.argv.slice(2),process.on(`uncaughtException`,function(e){if(!(e instanceof R))throw e}),process.on(`unhandledRejection`,function(e){throw e}),r.inspect=function(){return`[Emscripten Module object]`}}else(l||u)&&(u?f=self.location.href:typeof document<`u`&&document.currentScript&&(f=document.currentScript.src),e&&(f=e),f=f.indexOf(`blob:`)===0?``:f.substr(0,f.replace(/[?#].*/,``).lastIndexOf(`/`)+1),p=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.send(null),t.responseText},u&&(h=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.responseType=`arraybuffer`,t.send(null),new Uint8Array(t.response)}),m=(e,t,n)=>{var r=new XMLHttpRequest;r.open(`GET`,e,!0),r.responseType=`arraybuffer`,r.onload=()=>{r.status==200||r.status==0&&r.response?t(r.response):n()},r.onerror=n,r.send(null)});var v=r.print||console.log.bind(console),y=r.printErr||console.warn.bind(console);Object.assign(r,s),s=null,r.arguments&&(c=r.arguments),r.thisProgram&&r.thisProgram,r.quit&&r.quit;var b;r.wasmBinary&&(b=r.wasmBinary),r.noExitRuntime,typeof WebAssembly!=`object`&&re(`no native wasm support detected`);var x,S=!1,C=typeof TextDecoder<`u`?new TextDecoder(`utf8`):void 0;function w(e,t,n){t>>>=0;for(var r=t+n,i=t;e[i]&&!(i>=r);)++i;if(i-t>16&&e.buffer&&C)return C.decode(e.subarray(t,i));for(var a=``;t<i;){var o=e[t++];if(!(o&128))a+=String.fromCharCode(o);else{var s=e[t++]&63;if((o&224)==192)a+=String.fromCharCode((o&31)<<6|s);else{var c=e[t++]&63;if((o=(o&240)==224?(o&15)<<12|s<<6|c:(o&7)<<18|s<<12|c<<6|e[t++]&63)<65536)a+=String.fromCharCode(o);else{var l=o-65536;a+=String.fromCharCode(55296|l>>10,56320|l&1023)}}}}return a}function T(e,t){return(e>>>=0)?w(O,e,t):``}var E,D,O,k,A;function j(e){E=e,r.HEAP8=D=new Int8Array(e),r.HEAP16=new Int16Array(e),r.HEAP32=k=new Int32Array(e),r.HEAPU8=O=new Uint8Array(e),r.HEAPU16=new Uint16Array(e),r.HEAPU32=A=new Uint32Array(e),r.HEAPF32=new Float32Array(e),r.HEAPF64=new Float64Array(e)}r.INITIAL_MEMORY;var M=[],N=[],ee=[];function te(e){M.unshift(e)}function P(e){ee.unshift(e)}var F=0,ne=null,I=null;function re(e){r.onAbort&&r.onAbort(e),e=`Aborted(`+e+`)`,y(e),S=!0,e+=`. Build with -sASSERTIONS for more info.`;var t=new WebAssembly.RuntimeError(e);throw a(t),t}function ie(e){return e.startsWith(`data:application/octet-stream;base64,`)}function ae(e){return e.startsWith(`file://`)}var L=`tfjs-backend-wasm.wasm`;ie(L)||(L=(n=L,r.locateFile?r.locateFile(n,f):f+n));function se(e){try{if(e==L&&b)return new Uint8Array(b);if(h)return h(e);throw`both async and sync fetching of the wasm failed`}catch(e){re(e)}}function R(e){this.name=`ExitStatus`,this.message=`Program terminated with exit(`+e+`)`,this.status=e}function ce(e){for(;e.length>0;)e.shift()(r)}function le(){return 0xffff0000}function ue(e){try{return x.grow(e-E.byteLength+65535>>>16),j(x.buffer),1}catch{}}var de={varargs:void 0,get:function(){return de.varargs+=4,k[de.varargs-4>>>2]},getStr:function(e){return T(e)}},fe=[null,[],[]];function pe(e,t){var n=fe[e];t===0||t===10?((e===1?v:y)(w(n,0)),n.length=0):n.push(t)}function me(e){return r[`_`+e]}var z={abort:function(){re(``)},emscripten_get_heap_max:function(){return le()},emscripten_memcpy_big:function(e,t,n){O.copyWithin(e>>>0,t>>>0,t+n>>>0)},emscripten_resize_heap:function(e){var t=O.length;e>>>=0;var n=le();if(e>n)return!1;let r=(e,t)=>e+(t-e%t)%t;for(var i=1;i<=4;i*=2){var a=t*(1+.2/i);if(a=Math.min(a,e+0x6000000),ue(Math.min(n,r(Math.max(e,a),65536))))return!0}return!1},fd_close:function(e){return 52},fd_seek:function(e,t,n,r,i){return 70},fd_write:function(e,t,n,r){for(var i=0,a=0;a<n;a++){var o=A[t>>>2],s=A[t+4>>>2];t+=8;for(var c=0;c<s;c++)pe(e,O[o+c>>>0]);i+=s}return A[r>>>2]=i,0}};(function(){var e={env:z,wasi_snapshot_preview1:z};function t(e,t){r.asm=e.exports,x=r.asm.memory,j(x.buffer),r.asm.__indirect_function_table,function(e){N.unshift(e)}(r.asm.__wasm_call_ctors),function(e){if(F--,r.monitorRunDependencies&&r.monitorRunDependencies(F),F==0&&(ne!==null&&(clearInterval(ne),ne=null),I)){var t=I;I=null,t()}}(`wasm-instantiate`)}F++,r.monitorRunDependencies&&r.monitorRunDependencies(F);function n(e){t(e.instance)}function i(t){return function(){if(!b&&(l||u)){if(typeof fetch==`function`&&!ae(L))return fetch(L,{credentials:`same-origin`}).then(function(e){if(!e.ok)throw`failed to load wasm binary file at '`+L+`'`;return e.arrayBuffer()}).catch(function(){return se(L)});if(m)return new Promise(function(e,t){m(L,function(t){e(new Uint8Array(t))},t)})}return Promise.resolve().then(function(){return se(L)})}().then(function(t){return WebAssembly.instantiate(t,e)}).then(function(e){return e}).then(t,function(e){y(`failed to asynchronously prepare wasm: `+e),re(e)})}if(r.instantiateWasm)try{return r.instantiateWasm(e,t)}catch(e){y(`Module.instantiateWasm callback failed with error: `+e),a(e)}return(!b&&typeof WebAssembly.instantiateStreaming==`function`&&!ie(L)&&!ae(L)&&!d&&typeof fetch==`function`?fetch(L,{credentials:`same-origin`}).then(function(t){return WebAssembly.instantiateStreaming(t,e).then(n,function(e){return y(`wasm streaming compile failed: `+e),y(`falling back to ArrayBuffer instantiation`),i(n)})}):i(n)).catch(a),{}})();var he=r.___wasm_call_ctors=function(){return(he=r.___wasm_call_ctors=r.asm.__wasm_call_ctors).apply(null,arguments)},ge=r._init=function(){return(ge=r._init=r.asm.init).apply(null,arguments)},B=r._init_with_threads_count=function(){return(B=r._init_with_threads_count=r.asm.init_with_threads_count).apply(null,arguments)},_e=r._get_threads_count=function(){return(_e=r._get_threads_count=r.asm.get_threads_count).apply(null,arguments)},et=r._register_tensor=function(){return(et=r._register_tensor=r.asm.register_tensor).apply(null,arguments)},V=r._dispose_data=function(){return(V=r._dispose_data=r.asm.dispose_data).apply(null,arguments)},tt=r._dispose=function(){return(tt=r._dispose=r.asm.dispose).apply(null,arguments)},nt=r._Abs=function(){return(nt=r._Abs=r.asm.Abs).apply(null,arguments)},rt=r._Acos=function(){return(rt=r._Acos=r.asm.Acos).apply(null,arguments)},it=r._Acosh=function(){return(it=r._Acosh=r.asm.Acosh).apply(null,arguments)},at=r._Add=function(){return(at=r._Add=r.asm.Add).apply(null,arguments)},ot=r._AddN=function(){return(ot=r._AddN=r.asm.AddN).apply(null,arguments)},st=r._All=function(){return(st=r._All=r.asm.All).apply(null,arguments)},ct=r._Any=function(){return(ct=r._Any=r.asm.Any).apply(null,arguments)},lt=r._ArgMax=function(){return(lt=r._ArgMax=r.asm.ArgMax).apply(null,arguments)},H=r._ArgMin=function(){return(H=r._ArgMin=r.asm.ArgMin).apply(null,arguments)},ut=r._Asin=function(){return(ut=r._Asin=r.asm.Asin).apply(null,arguments)},dt=r._Asinh=function(){return(dt=r._Asinh=r.asm.Asinh).apply(null,arguments)},ft=r._Atan=function(){return(ft=r._Atan=r.asm.Atan).apply(null,arguments)},pt=r._Atan2=function(){return(pt=r._Atan2=r.asm.Atan2).apply(null,arguments)},mt=r._Atanh=function(){return(mt=r._Atanh=r.asm.Atanh).apply(null,arguments)},ht=r._AvgPool=function(){return(ht=r._AvgPool=r.asm.AvgPool).apply(null,arguments)},U=r._AvgPool3D=function(){return(U=r._AvgPool3D=r.asm.AvgPool3D).apply(null,arguments)},gt=r._AvgPool3DGrad=function(){return(gt=r._AvgPool3DGrad=r.asm.AvgPool3DGrad).apply(null,arguments)},_t=r._AvgPoolGrad=function(){return(_t=r._AvgPoolGrad=r.asm.AvgPoolGrad).apply(null,arguments)},en=r._BatchMatMul=function(){return(en=r._BatchMatMul=r.asm.BatchMatMul).apply(null,arguments)},tn=r._Bincount=function(){return(tn=r._Bincount=r.asm.Bincount).apply(null,arguments)},nn=r._BitwiseAnd=function(){return(nn=r._BitwiseAnd=r.asm.BitwiseAnd).apply(null,arguments)},rn=r._Ceil=function(){return(rn=r._Ceil=r.asm.Ceil).apply(null,arguments)},an=r._ClipByValue=function(){return(an=r._ClipByValue=r.asm.ClipByValue).apply(null,arguments)},on=r._Conv2D=function(){return(on=r._Conv2D=r.asm.Conv2D).apply(null,arguments)},sn=r._Conv2DBackpropInput=function(){return(sn=r._Conv2DBackpropInput=r.asm.Conv2DBackpropInput).apply(null,arguments)},cn=r._Conv3D=function(){return(cn=r._Conv3D=r.asm.Conv3D).apply(null,arguments)},ln=r._Conv3DBackpropFilterV2=function(){return(ln=r._Conv3DBackpropFilterV2=r.asm.Conv3DBackpropFilterV2).apply(null,arguments)},un=r._Conv3DBackpropInputV2=function(){return(un=r._Conv3DBackpropInputV2=r.asm.Conv3DBackpropInputV2).apply(null,arguments)},dn=r._Cos=function(){return(dn=r._Cos=r.asm.Cos).apply(null,arguments)},fn=r._Cosh=function(){return(fn=r._Cosh=r.asm.Cosh).apply(null,arguments)},pn=r._CropAndResize=function(){return(pn=r._CropAndResize=r.asm.CropAndResize).apply(null,arguments)},mn=r._Cumprod=function(){return(mn=r._Cumprod=r.asm.Cumprod).apply(null,arguments)},hn=r._Cumsum=function(){return(hn=r._Cumsum=r.asm.Cumsum).apply(null,arguments)},gn=r._DenseBincount=function(){return(gn=r._DenseBincount=r.asm.DenseBincount).apply(null,arguments)},_n=r._DepthToSpace=function(){return(_n=r._DepthToSpace=r.asm.DepthToSpace).apply(null,arguments)},er=r._DepthwiseConv2dNative=function(){return(er=r._DepthwiseConv2dNative=r.asm.DepthwiseConv2dNative).apply(null,arguments)},tr=r._Diag=function(){return(tr=r._Diag=r.asm.Diag).apply(null,arguments)},nr=r._Dilation2D=function(){return(nr=r._Dilation2D=r.asm.Dilation2D).apply(null,arguments)},rr=r._Dilation2DBackpropFilter=function(){return(rr=r._Dilation2DBackpropFilter=r.asm.Dilation2DBackpropFilter).apply(null,arguments)},ir=r._Dilation2DBackpropInput=function(){return(ir=r._Dilation2DBackpropInput=r.asm.Dilation2DBackpropInput).apply(null,arguments)},ar=r._Elu=function(){return(ar=r._Elu=r.asm.Elu).apply(null,arguments)},or=r._EluGrad=function(){return(or=r._EluGrad=r.asm.EluGrad).apply(null,arguments)},sr=r._Equal=function(){return(sr=r._Equal=r.asm.Equal).apply(null,arguments)},cr=r._Erf=function(){return(cr=r._Erf=r.asm.Erf).apply(null,arguments)},lr=r._Exp=function(){return(lr=r._Exp=r.asm.Exp).apply(null,arguments)},ur=r._Expm1=function(){return(ur=r._Expm1=r.asm.Expm1).apply(null,arguments)},dr=r._FlipLeftRight=function(){return(dr=r._FlipLeftRight=r.asm.FlipLeftRight).apply(null,arguments)},W=r._Floor=function(){return(W=r._Floor=r.asm.Floor).apply(null,arguments)},fr=r._FloorDiv=function(){return(fr=r._FloorDiv=r.asm.FloorDiv).apply(null,arguments)},pr=r._FusedBatchNorm=function(){return(pr=r._FusedBatchNorm=r.asm.FusedBatchNorm).apply(null,arguments)},mr=r._FusedConv2D=function(){return(mr=r._FusedConv2D=r.asm.FusedConv2D).apply(null,arguments)},hr=r._FusedDepthwiseConv2D=function(){return(hr=r._FusedDepthwiseConv2D=r.asm.FusedDepthwiseConv2D).apply(null,arguments)},gr=r._Gather=function(){return(gr=r._Gather=r.asm.Gather).apply(null,arguments)},_r=r._GatherNd=function(){return(_r=r._GatherNd=r.asm.GatherNd).apply(null,arguments)},ei=r._Greater=function(){return(ei=r._Greater=r.asm.Greater).apply(null,arguments)},ti=r._GreaterEqual=function(){return(ti=r._GreaterEqual=r.asm.GreaterEqual).apply(null,arguments)},ni=r._IsFinite=function(){return(ni=r._IsFinite=r.asm.IsFinite).apply(null,arguments)},ri=r._IsInf=function(){return(ri=r._IsInf=r.asm.IsInf).apply(null,arguments)},ii=r._IsNan=function(){return(ii=r._IsNan=r.asm.IsNan).apply(null,arguments)},ai=r._LRN=function(){return(ai=r._LRN=r.asm.LRN).apply(null,arguments)},oi=r._LRNGrad=function(){return(oi=r._LRNGrad=r.asm.LRNGrad).apply(null,arguments)},si=r._LeakyRelu=function(){return(si=r._LeakyRelu=r.asm.LeakyRelu).apply(null,arguments)},ci=r._Less=function(){return(ci=r._Less=r.asm.Less).apply(null,arguments)},li=r._LessEqual=function(){return(li=r._LessEqual=r.asm.LessEqual).apply(null,arguments)},ui=r._LinSpace=function(){return(ui=r._LinSpace=r.asm.LinSpace).apply(null,arguments)},di=r._Log=function(){return(di=r._Log=r.asm.Log).apply(null,arguments)},fi=r._Log1p=function(){return(fi=r._Log1p=r.asm.Log1p).apply(null,arguments)},G=r._LogicalAnd=function(){return(G=r._LogicalAnd=r.asm.LogicalAnd).apply(null,arguments)},pi=r._LogicalNot=function(){return(pi=r._LogicalNot=r.asm.LogicalNot).apply(null,arguments)},mi=r._LogicalOr=function(){return(mi=r._LogicalOr=r.asm.LogicalOr).apply(null,arguments)},hi=r._LogicalXor=function(){return(hi=r._LogicalXor=r.asm.LogicalXor).apply(null,arguments)},gi=r._Max=function(){return(gi=r._Max=r.asm.Max).apply(null,arguments)},_i=r._MaxPool=function(){return(_i=r._MaxPool=r.asm.MaxPool).apply(null,arguments)},ea=r._MaxPool3D=function(){return(ea=r._MaxPool3D=r.asm.MaxPool3D).apply(null,arguments)},ta=r._MaxPool3DGrad=function(){return(ta=r._MaxPool3DGrad=r.asm.MaxPool3DGrad).apply(null,arguments)},na=r._MaxPoolGrad=function(){return(na=r._MaxPoolGrad=r.asm.MaxPoolGrad).apply(null,arguments)},ra=r._MaxPoolWithArgmax=function(){return(ra=r._MaxPoolWithArgmax=r.asm.MaxPoolWithArgmax).apply(null,arguments)},ia=r._Maximum=function(){return(ia=r._Maximum=r.asm.Maximum).apply(null,arguments)},aa=r._Mean=function(){return(aa=r._Mean=r.asm.Mean).apply(null,arguments)},oa=r._Min=function(){return(oa=r._Min=r.asm.Min).apply(null,arguments)},sa=r._Minimum=function(){return(sa=r._Minimum=r.asm.Minimum).apply(null,arguments)},ca=r._MirrorPad=function(){return(ca=r._MirrorPad=r.asm.MirrorPad).apply(null,arguments)},la=r._Mod=function(){return(la=r._Mod=r.asm.Mod).apply(null,arguments)},ua=r._Multinomial=function(){return(ua=r._Multinomial=r.asm.Multinomial).apply(null,arguments)},da=r._Multiply=function(){return(da=r._Multiply=r.asm.Multiply).apply(null,arguments)},fa=r._Neg=function(){return(fa=r._Neg=r.asm.Neg).apply(null,arguments)},pa=r._NonMaxSuppressionV3=function(){return(pa=r._NonMaxSuppressionV3=r.asm.NonMaxSuppressionV3).apply(null,arguments)},ma=r._NonMaxSuppressionV4=function(){return(ma=r._NonMaxSuppressionV4=r.asm.NonMaxSuppressionV4).apply(null,arguments)},ha=r._NonMaxSuppressionV5=function(){return(ha=r._NonMaxSuppressionV5=r.asm.NonMaxSuppressionV5).apply(null,arguments)},ga=r._NotEqual=function(){return(ga=r._NotEqual=r.asm.NotEqual).apply(null,arguments)},_a=r._OneHot=function(){return(_a=r._OneHot=r.asm.OneHot).apply(null,arguments)},eo=r._PadV2=function(){return(eo=r._PadV2=r.asm.PadV2).apply(null,arguments)},to=r._Pow=function(){return(to=r._Pow=r.asm.Pow).apply(null,arguments)},no=r._Prelu=function(){return(no=r._Prelu=r.asm.Prelu).apply(null,arguments)},ro=r._Prod=function(){return(ro=r._Prod=r.asm.Prod).apply(null,arguments)},io=r._RealDiv=function(){return(io=r._RealDiv=r.asm.RealDiv).apply(null,arguments)},ao=r._Reciprocal=function(){return(ao=r._Reciprocal=r.asm.Reciprocal).apply(null,arguments)},oo=r._Relu=function(){return(oo=r._Relu=r.asm.Relu).apply(null,arguments)},so=r._Relu6=function(){return(so=r._Relu6=r.asm.Relu6).apply(null,arguments)},co=r._ResizeBilinear=function(){return(co=r._ResizeBilinear=r.asm.ResizeBilinear).apply(null,arguments)},lo=r._ResizeBilinearGrad=function(){return(lo=r._ResizeBilinearGrad=r.asm.ResizeBilinearGrad).apply(null,arguments)},uo=r._ResizeNearestNeighbor=function(){return(uo=r._ResizeNearestNeighbor=r.asm.ResizeNearestNeighbor).apply(null,arguments)},fo=r._ResizeNearestNeighborGrad=function(){return(fo=r._ResizeNearestNeighborGrad=r.asm.ResizeNearestNeighborGrad).apply(null,arguments)},po=r._Reverse=function(){return(po=r._Reverse=r.asm.Reverse).apply(null,arguments)},mo=r._RotateWithOffset=function(){return(mo=r._RotateWithOffset=r.asm.RotateWithOffset).apply(null,arguments)},ho=r._Round=function(){return(ho=r._Round=r.asm.Round).apply(null,arguments)},K=r._Rsqrt=function(){return(K=r._Rsqrt=r.asm.Rsqrt).apply(null,arguments)},go=r._ScatterNd=function(){return(go=r._ScatterNd=r.asm.ScatterNd).apply(null,arguments)},_o=r._SearchSorted=function(){return(_o=r._SearchSorted=r.asm.SearchSorted).apply(null,arguments)},es=r._SelectV2=function(){return(es=r._SelectV2=r.asm.SelectV2).apply(null,arguments)},ts=r._Selu=function(){return(ts=r._Selu=r.asm.Selu).apply(null,arguments)},ns=r._Sigmoid=function(){return(ns=r._Sigmoid=r.asm.Sigmoid).apply(null,arguments)},rs=r._Sign=function(){return(rs=r._Sign=r.asm.Sign).apply(null,arguments)},is=r._Sin=function(){return(is=r._Sin=r.asm.Sin).apply(null,arguments)},as=r._Sinh=function(){return(as=r._Sinh=r.asm.Sinh).apply(null,arguments)},os=r._Softmax=function(){return(os=r._Softmax=r.asm.Softmax).apply(null,arguments)},ss=r._Softplus=function(){return(ss=r._Softplus=r.asm.Softplus).apply(null,arguments)},cs=r._SparseFillEmptyRows=function(){return(cs=r._SparseFillEmptyRows=r.asm.SparseFillEmptyRows).apply(null,arguments)},ls=r._SparseReshape=function(){return(ls=r._SparseReshape=r.asm.SparseReshape).apply(null,arguments)},us=r._SparseSegmentReduction=function(){return(us=r._SparseSegmentReduction=r.asm.SparseSegmentReduction).apply(null,arguments)},ds=r._SparseToDense=function(){return(ds=r._SparseToDense=r.asm.SparseToDense).apply(null,arguments)},fs=r._Sqrt=function(){return(fs=r._Sqrt=r.asm.Sqrt).apply(null,arguments)},ps=r._Square=function(){return(ps=r._Square=r.asm.Square).apply(null,arguments)},ms=r._SquaredDifference=function(){return(ms=r._SquaredDifference=r.asm.SquaredDifference).apply(null,arguments)},hs=r._Step=function(){return(hs=r._Step=r.asm.Step).apply(null,arguments)},gs=r._StridedSlice=function(){return(gs=r._StridedSlice=r.asm.StridedSlice).apply(null,arguments)},_s=r._Sub=function(){return(_s=r._Sub=r.asm.Sub).apply(null,arguments)},ec=r._Sum=function(){return(ec=r._Sum=r.asm.Sum).apply(null,arguments)},tc=r._Tan=function(){return(tc=r._Tan=r.asm.Tan).apply(null,arguments)},nc=r._Tanh=function(){return(nc=r._Tanh=r.asm.Tanh).apply(null,arguments)},rc=r._TensorScatterUpdate=function(){return(rc=r._TensorScatterUpdate=r.asm.TensorScatterUpdate).apply(null,arguments)},ic=r._Tile=function(){return(ic=r._Tile=r.asm.Tile).apply(null,arguments)},ac=r._TopK=function(){return(ac=r._TopK=r.asm.TopK).apply(null,arguments)},oc=r._Transform=function(){return(oc=r._Transform=r.asm.Transform).apply(null,arguments)},sc=r._Transpose=function(){return(sc=r._Transpose=r.asm.Transpose).apply(null,arguments)},cc=r.__FusedMatMul=function(){return(cc=r.__FusedMatMul=r.asm._FusedMatMul).apply(null,arguments)},lc=r._malloc=function(){return(lc=r._malloc=r.asm.malloc).apply(null,arguments)},uc=r._free=function(){return(uc=r._free=r.asm.free).apply(null,arguments)},dc=r.___errno_location=function(){return(dc=r.___errno_location=r.asm.__errno_location).apply(null,arguments)},fc=r.stackSave=function(){return(fc=r.stackSave=r.asm.stackSave).apply(null,arguments)},pc=r.stackRestore=function(){return(pc=r.stackRestore=r.asm.stackRestore).apply(null,arguments)},q=r.stackAlloc=function(){return(q=r.stackAlloc=r.asm.stackAlloc).apply(null,arguments)},mc=r.dynCall_iijjiiii=function(){return(mc=r.dynCall_iijjiiii=r.asm.dynCall_iijjiiii).apply(null,arguments)},hc=r.dynCall_jiji=function(){return(hc=r.dynCall_jiji=r.asm.dynCall_jiji).apply(null,arguments)};r.cwrap=function(e,t,n,r){n||=[];var i=n.every(e=>e===`number`||e===`boolean`);return t!==`string`&&i&&!r?me(e):function(){return function(e,t,n,r,i){var a,o={string:e=>{var t=0;if(e!=null&&e!==0){var n=(e.length<<2)+1;t=q(n),function(e,t,n){return function(e,t,n,r){if(n>>>=0,!(r>0))return 0;for(var i=n,a=n+r-1,o=0;o<e.length;++o){var s=e.charCodeAt(o);if(s>=55296&&s<=57343){var c=e.charCodeAt(++o);s=65536+((s&1023)<<10)|c&1023}if(s<=127){if(n>=a)break;t[n++>>>0]=s}else if(s<=2047){if(n+1>=a)break;t[n++>>>0]=192|s>>6,t[n++>>>0]=128|s&63}else if(s<=65535){if(n+2>=a)break;t[n++>>>0]=224|s>>12,t[n++>>>0]=128|s>>6&63,t[n++>>>0]=128|s&63}else{if(n+3>=a)break;t[n++>>>0]=240|s>>18,t[n++>>>0]=128|s>>12&63,t[n++>>>0]=128|s>>6&63,t[n++>>>0]=128|s&63}}return t[n>>>0]=0,n-i}(e,O,t,n)}(e,t,n)}return t},array:e=>{var t=q(e.length);return D.set(e,t>>>0),t}},s=me(e),c=[],l=0;if(r)for(var u=0;u<r.length;u++){var d=o[n[u]];d?(l===0&&(l=fc()),c[u]=d(r[u])):c[u]=r[u]}var f=s.apply(null,c);return f=(a=f,l!==0&&pc(l),t===`string`?T(a):t===`boolean`?!!a:a)}(e,t,n,arguments,r)}};var gc;I=function e(){gc||_c(),gc||(I=e)};function _c(e){if(e||=c,F>0||(function(){if(r.preRun)for(typeof r.preRun==`function`&&(r.preRun=[r.preRun]);r.preRun.length;)te(r.preRun.shift());ce(M)}(),F>0))return;function t(){gc||(gc=!0,r.calledRun=!0,S||(ce(N),i(r),r.onRuntimeInitialized&&r.onRuntimeInitialized(),function(){if(r.postRun)for(typeof r.postRun==`function`&&(r.postRun=[r.postRun]);r.postRun.length;)P(r.postRun.shift());ce(ee)}()))}r.setStatus?(r.setStatus(`Running...`),setTimeout(function(){setTimeout(function(){r.setStatus(``)},1),t()},1)):t()}if(r.preInit)for(typeof r.preInit==`function`&&(r.preInit=[r.preInit]);r.preInit.length>0;)r.preInit.pop()();_c();var el;o&&(el={uncaughtException:process.listeners(`uncaughtException`).filter(function(e){return!o.uncaughtException.indexOf(e)>-1}),unhandledRejection:process.listeners(`unhandledRejection`).filter(function(e){return!o.unhandledRejection.indexOf(e)>-1})});var J;if(t!==void 0)J=t;else if(typeof WasmBackendModuleThreadedSimd<`u`)J=WasmBackendModuleThreadedSimd;else throw Error(`Could not find wasm module in post.js`);if(el){var tl=J._dispose;J._dispose=function(){tl(),el.uncaughtException.forEach(function(e){process.removeListener(`uncaughtException`,e)}),el.unhandledRejection.forEach(function(e){process.removeListener(`unhandledRejection`,e)})}}return t.ready})})();typeof e==`object`&&typeof t==`object`?t.exports=r:typeof n==`function`&&n.amd?n([],function(){return r}):typeof e==`object`&&(e.WasmBackendModule=r)})),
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
_2=/* @__PURE__ */ e(m2()),e4=h2(),t4=/* @__PURE__ */ e(g2());const n4=_2.default||_2,r4=t4.default||t4;var i4=class extends gs{constructor(e){super(),this.wasm=e,this.dataIdNextNumber=1,this.wasm.tfjs.initWithThreadsCount(m4),h4=this.wasm.tfjs.getThreadsCount(),this.dataIdMap=new hn(this,ds())}write(e,t,n){let r={id:this.dataIdNextNumber++};return this.move(r,e,t,n,1),r}numDataIds(){return this.dataIdMap.numDataIds()}async time(e){let t=_a();return e(),{kernelMs:_a()-t}}move(e,t,n,r,i){let a=this.dataIdNextNumber++;if(r===`string`){this.dataIdMap.set(e,{id:a,stringBytes:t,shape:n,dtype:r,memoryOffset:null,refCount:i});return}let o=W(n),s=o*en(r),c=this.wasm._malloc(s)>>>0;this.dataIdMap.set(e,{id:a,memoryOffset:c,shape:n,dtype:r,refCount:i}),this.wasm.tfjs.registerTensor(a,o,c),t!=null&&this.wasm.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,s),c)}async read(e){return this.readSync(e)}readSync(e,t,n){let{memoryOffset:r,dtype:i,shape:a,stringBytes:o}=this.dataIdMap.get(e);if(i===`string`)return(t==null||t===0)&&(n==null||n>=o.length)?o:o.slice(t,n);t||=0,n||=W(a);let s=en(i);return function(e,t){switch(t){case`float32`:return new Float32Array(e);case`int32`:return new Int32Array(e);case`bool`:return new Uint8Array(e);default:throw Error(`Unknown dtype ${t}`)}}(this.wasm.HEAPU8.slice(r+t*s,r+n*s).buffer,i)}disposeData(e,t=!1){if(this.dataIdMap.has(e)){let n=this.dataIdMap.get(e);if(n.refCount--,!t&&n.refCount>0)return!1;this.wasm._free(n.memoryOffset),this.wasm.tfjs.disposeData(n.id),this.dataIdMap.delete(e)}return!0}refCount(e){return this.dataIdMap.has(e)?this.dataIdMap.get(e).refCount:0}incRef(e){let t=this.dataIdMap.get(e);t!=null&&t.refCount++}floatPrecision(){return 32}getMemoryOffset(e){return this.dataIdMap.get(e).memoryOffset}dispose(){this.wasm.tfjs.dispose(),`PThread`in this.wasm&&this.wasm.PThread.terminateAllThreads(),this.wasm=null}memory(){return{unreliable:!1}}makeOutput(e,t,n,r){let i;if(n==null)i=this.write(r??null,e,t);else{let r=this.dataIdNextNumber++;i={id:r},this.dataIdMap.set(i,{id:r,memoryOffset:n,shape:e,dtype:t,refCount:1});let a=W(e);this.wasm.tfjs.registerTensor(r,a,n)}return{dataId:i,shape:e,dtype:t}}typedArrayFromHeap({shape:e,dtype:t,dataId:n}){let r=this.wasm.HEAPU8.buffer,{memoryOffset:i}=this.dataIdMap.get(n),a=W(e);switch(t){case`float32`:return new Float32Array(r,i,a);case`int32`:return new Int32Array(r,i,a);case`bool`:return new Uint8Array(r,i,a);default:throw Error(`Unknown dtype ${t}`)}}};function a4(e,t,n){if(c4!=null)return c4;let r=`tfjs-backend-wasm.wasm`;return e&&t?r=`tfjs-backend-wasm-threaded-simd.wasm`:e&&(r=`tfjs-backend-wasm-simd.wasm`),u4!=null&&u4[r]!=null?u4[r]:n+r}async function o4(){let[e,t]=await Promise.all([B().getAsync(`WASM_HAS_SIMD_SUPPORT`),B().getAsync(`WASM_HAS_MULTITHREAD_SUPPORT`)]);return new Promise((n,r)=>{let i={};i.locateFile=(n,r)=>{if(n.endsWith(`.worker.js`)){let e=e4.wasmWorkerContents.replace(/\n/g,`\\n`),t=new Blob([e],{type:`application/javascript`});return URL.createObjectURL(t)}return n.endsWith(`.wasm`)?a4(e,t,l4??r):r+n},f4&&(i.instantiateWasm=function(e){return(t,n)=>(a(e,{credentials:`same-origin`}).then(r=>{r.ok||t.env.a(`failed to load wasm binary file at '${e}'`),r.arrayBuffer().then(e=>{WebAssembly.instantiate(e,t).then(e=>{n(e.instance,e.module)})})}),{})}(a4(e,t,l4??``)));let o=!1,s;i.onAbort=()=>{o||d4||(d4=!0,r({message:"Make sure the server can serve the `.wasm` file relative to the bundled js file. For more details see https://github.com/tensorflow/tfjs/blob/master/tfjs-backend-wasm/README.md#using-bundlers"}))},t&&e&&c4==null?(i.mainScriptUrlOrBlob=new Blob([`var WasmBackendModuleThreadedSimd = `+n4.toString()],{type:`text/javascript`}),s=n4(i)):s=r4(i),s.then(e=>{o=!0,d4=!1,e.tfjs={init:e.cwrap(`init`,null,[]),initWithThreadsCount:e.cwrap(`init_with_threads_count`,null,[`number`]),getThreadsCount:e.cwrap(`get_threads_count`,`number`,[]),registerTensor:e.cwrap(`register_tensor`,null,[`number`,`number`,`number`]),disposeData:e.cwrap(`dispose_data`,null,[`number`]),dispose:e.cwrap(`dispose`,null,[])},n({wasm:e})}).catch(r)})}const s4=[`tfjs-backend-wasm.wasm`,`tfjs-backend-wasm-simd.wasm`,`tfjs-backend-wasm-threaded-simd.wasm`];let c4=null,l4=null,u4={},d4=!1,f4=!1;function p4(e,t=!1){if(d4)throw Error("The WASM backend was already initialized. Make sure you call `setWasmPaths()` before you call `tf.setBackend()` or `tf.ready()`");if(typeof e==`string`)l4=e;else{u4=e;let t=s4.filter(e=>u4[e]==null);if(t.length>0)throw Error(`There were no entries found for the following binaries: ${t.join(`,`)}. Please either call setWasmPaths with a map providing a path for each binary, or with a string indicating the directory where all the binaries can be found.`)}f4=t}let m4=-1,h4=-1;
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
tc(`wasm`,async()=>{let{wasm:e}=await o4();return new i4(e)},2);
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
export{p4 as setWasmPaths};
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
