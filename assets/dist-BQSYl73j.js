import{n as e,r as t,t as n}from"./index-DaFfFSac.js";import{$ as i,$a as r,$i as a,$n as o,$o as s,$r as c,$s as l,$t as u,A as d,Aa as f,Ai as p,An as m,Ao as h,Ar as g,As as _,At as v,B as y,Ba as b,Bi as x,Bn as S,Bo as C,Br as w,Bs as T,Bt as ee,Ca as te,Ci as ne,Cn as re,Co as ie,Cr as ae,Cs as oe,Ct as se,Da as ce,Di as le,Dn as ue,Do as de,Dr as fe,Ds as pe,Dt as me,Ea as he,Ei as ge,En as _e,Eo as ve,Er as ye,Es as be,Et as xe,F as Se,Fa as Ce,Fi as we,Fn as E,Fo,Fr,Fs,Ft,G as ke,Ga as Ae,Gi as je,Gn as Me,Go as Ne,Gr as Pe,Gs as Fe,Gt as Ie,H as Le,Ha as Re,Hi as ze,Hn as cl,Ho as wc,Hr as At,Hs as Ec,Ht as Mu,I as yu,Ia,Ii,In,Io,Ir,Is,It,J as ol,Ja as il,Ji as sc,Jn as pl,Jo as nl,Jr as el,Js as xl,Jt as wl,K as ml,Ka as Lc,Ki as Ct,Kn as sl,Ko as Da,Kr as Et,Ks as Dt,Kt as _n,L as Eo,La,Li,Ln,Lo,Lr as D,Ls as O,Lt,M as Oe,Ma,Mi,Mn as k,Mo,Mr,Ms,Mt,N as dn,Na,Ni,Nn,No,Nr,Ns,Nt,Oa,Oi,On,Oo,Or,Os,Ot,P as Ic,Pa,Pi,Pn,Po,Pr,Ps as A,Pt,Q as zc,Qa as En,Qi as Dn,Qn as Tl,Qo as kn,Qr as An,Qs as vl,Qt as j,R as Mn,Ra,Ri,Rn,Ro,Rr,Rs,Rt,Sa,Si,Sn,So,Sr as M,Ss,St,Ta,Ti,Tn,To,Tr,Ts,Tt,U as dl,Ua as rl,Ui as As,Un as nd,Uo as Sc,Ur as Rc,Us as N,Ut as yl,V as Oc,Va as fl,Vi as Sr,Vn as Cr,Vo as al,Vr as Ac,Vs as Er,Vt as Dr,W as Fc,Wa as Do,Wi as Ar,Wn as jr,Wo as kl,Wr as Ei,Ws as Cn,Wt as P,X as Ee,Xa as Mc,Xi as Lr,Xn as tn,Xo as Dl,Xr as ll,Xs as bc,Xt as Es,Y as Di,Ya as kc,Yi as Cs,Yn as ul,Yo as Ca,Yr as F,Ys as Te,Yt as Ds,Z as Dc,Za as Tc,Zi as tl,Zn as _l,Zo as Ai,Zr as xc,Zs as bl,Zt as Fi,_a,_c,_i,_n as I,_o,_r,_s,_t,a as hc,aa,ac,ai,an,ao,ar,as,ba,bi,bn,bo,br,bs,bt,c as Nc,ca,cc,ci,cn,co,cr,cs,d as Pc,da,dc as L,di,dn as R,do as ld,dr,ds,dt,ea,ei,en,eo,er,es,et,fa,fc,fi,fn,fo,fr,fs,ft,g as Aa,ga,gc,gi,gn,go,gr,gs,gt,h as Cl,ha,hi,hn,ho,hr,hs,ht,i as Cc,ia,ic,ii,in as Ea,io,ir,is,j as Fa,ja,ji,jn,jo,jr as z,js,jt,k as Co,ka,ki,kn as B,ko,kr,ks,kt,l as Ao,la,lc,li,ln,lo,lr,ls,lt,m as El,ma,mc,mi,mn,mo,mr,ms,mt,n as dc,na,nc,ni,nn,no,nr,ns,nt,o as Ci,oa,oc,oi,on,oo,or,os,p as hl,pa,pc,pi,pn,po,pr,ps,pt,q as Ps,qa as De,qi as Su,qn as Ls,qo as Fn,qr as Ol,qs as ec,qt as yc,r as jc,ra,rc,ri,rn,ro,rr,rs,rt,sa,sc as V,si,sn,so,sr,ss,t as gl,ta,tc,ti,tn as H,to,tr,ts,tt,u as U,ua,uc,ui,un,uo,ur,us,ut,va,vc,vi,vn,vo,vr,vs,vt,wa,wi,wn,wo,wr,ws,wt,xa,xi,xn,xo,xr,xs,xt,ya,yi,yn,yo,yr,ys,yt,z as Sl,za,zi,zn,zo,zr,zs,zt}from"./Unique_impl-CF3JSNsa.js";import{$ as Al,A as jl,B as Ml,C as Nl,D as Pl,E as Fl,F as Il,G as Ll,H as Rl,I as zl,J as eu,K as tu,L as nu,M as ru,N as iu,O as au,P as ou,Q as su,R as cu,S as lu,T as uu,U as du,V as fu,W as pu,X as mu,Y as hu,Z as gu,_ as _u,a as vu,at,b as bu,c as xu,ct,d as Cu,dt as wu,et as Tu,f as Eu,ft as Du,g as Ou,h as ku,ht as Au,i as ju,it,j as Nu,k as Pu,l as Fu,lt as Iu,m as Lu,mt as Ru,n as zu,nt as ed,o as td,ot,p as rd,pt as id,q as ad,r as od,rt as sd,s as cd,st,t as ud,tt as dd,u as fd,ut as pd,v as md,w as hd,x as gd,y as _d,z as vd}from"./shared-BpkX22_B.js";var yd=g({acos_:function(e){let t={x:z(e,`x`,`acos`)};return D.runKernel(hi,t)}}),bd=g({acosh_:function(e){let t={x:z(e,`x`,`acosh`)};return D.runKernel(gi,t)}}),xd=g({addN_:function(e){O(Array.isArray(e),()=>`The argument passed to tf.addN() must be a list of tensors`),O(e.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${e.length}`);let t=e.map((e,t)=>z(e,`tensors${t}`,`addN`)),n=t[0];return t.forEach(e=>{if(e.dtype!==n.dtype)throw Error(`All tensors passed to tf.addN() must have the same dtype`)}),t.forEach(e=>{if(!Fs(e.shape,n.shape))throw Error(`All tensors passed to tf.addN() must have the same shape`)}),D.runKernel(vi,t)}}),Sd=g({all_:function(e,t=null,n=!1){let r={x:z(e,`x`,`all`,`bool`)},i={axis:t,keepDims:n};return D.runKernel(`All`,r,i)}}),Cd=g({any_:function(e,t=null,n=!1){let r={x:z(e,`x`,`any`,`bool`)},i={axis:t,keepDims:n};return D.runKernel(`Any`,r,i)}}),wd=g({argMax_:function(e,t=0){let n={x:z(e,`x`,`argMax`)},r={axis:t};return D.runKernel(xi,n,r)}}),Td=g({argMin_:function(e,t=0){let n={x:z(e,`x`,`argMin`)},r={axis:t};return D.runKernel(Si,n,r)}}),Ed=g({asin_:function(e){let t={x:z(e,`x`,`asin`)};return D.runKernel(ne,t)}}),Dd=g({asinh_:function(e){let t={x:z(e,`x`,`asinh`)};return D.runKernel(wi,t)}}),Od=g({atan_:function(e){let t={x:z(e,`x`,`atan`)};return D.runKernel(Ti,t)}}),kd=g({atan2_:function(e,t){let n=z(e,`a`,`atan2`),r=z(t,`b`,`atan2`);[n,r]=Ac(n,r);let i={a:n,b:r};return D.runKernel(ge,i)}}),Ad=g({atanh_:function(e){let t={x:z(e,`x`,`atanh`)};return D.runKernel(le,t)}}),jd=g({avgPool_:function(e,t,n,r,i){let a=z(e,`x`,`avgPool`,`float32`);O(Tn(n,1),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${n} and dilations '1'`);let o=a,s=!1;a.rank===3&&(s=!0,o=I(a,[1,a.shape[0],a.shape[1],a.shape[2]])),O(o.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${o.rank}.`),vn(`avgPool`,r,i);let c={x:o},l={filterSize:t,strides:n,pad:r,dimRoundingMode:i},u=D.runKernel(Oi,c,l);return u=E(u,a.dtype),s?I(u,[u.shape[1],u.shape[2],u.shape[3]]):u}}),Md=g({avgPool3d_:function(e,t,n,r,i,a=`NDHWC`){let o=z(e,`x`,`avgPool3d`,`float32`),s=o,c=!1;o.rank===4&&(c=!0,s=I(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),O(s.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${s.rank}.`),O(a===`NDHWC`,()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${a}`),O(typeof n==`number`&&n>0||Array.isArray(n)&&n[0]>0&&n[1]>0&&n[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${n}'`),vn(`avgPool3d`,r,i);let l={x:s},u={filterSize:t,strides:n,pad:r,dimRoundingMode:i,dataFormat:a},d=D.runKernel(ki,l,u);return d=E(d,s.dtype),c?I(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}}),Nd=g({concat_:function(e,t=0){O(e.length>=1,()=>`Pass at least one tensor to concat`);let n=Mr(e,`tensors`,`concat`,`string_or_numeric`);if(n[0].dtype===`complex64`&&n.forEach(e=>{if(e.dtype!==`complex64`)throw Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${e.dtype}. `)}),n.length===1)return Pn(n[0]);let r={axis:t};return D.runKernel(As,n,r)}}),W=g({matMul_:function(e,t,n=!1,r=!1){let i=z(e,`a`,`matMul`),a=z(t,`b`,`matMul`);[i,a]=Ac(i,a);let o={a:i,b:a},s={transposeA:n,transposeB:r};return D.runKernel(Mi,o,s)}}),Pd=g({slice_:function(e,t,n){let r=z(e,`x`,`slice`,`string_or_numeric`);if(r.rank===0)throw Error(`Slicing scalar is not possible`);let i={x:r},a={begin:t,size:n};return D.runKernel(kn,i,a)}}),Fd=g({tanh_:function(e){let t={x:z(e,`x`,`tanh`,`float32`)};return D.runKernel(bs,t)}}),Id=g({basicLSTMCell_:function(e,t,n,r,i,a){let o=z(e,`forgetBias`,`basicLSTMCell`),s=z(t,`lstmKernel`,`basicLSTMCell`),c=z(n,`lstmBias`,`basicLSTMCell`),l=z(r,`data`,`basicLSTMCell`),u=z(i,`c`,`basicLSTMCell`),d=W(Nd([l,z(a,`h`,`basicLSTMCell`)],1),s),f=k(d,c),p=f.shape[0],m=f.shape[1]/4,h=[p,m],g=Pd(f,[0,0],h),_=Pd(f,[0,m],h),v=Pd(f,[0,m*2],h),y=Pd(f,[0,m*3],h),b=k(B(gn(g),Fd(_)),B(u,gn(k(o,v))));return[b,B(Fd(b),gn(y))]}}),Ld=g({batchToSpaceND_:function(e,t,n){let r=z(e,`x`,`batchToSpaceND`),i=t.reduce((e,t)=>e*t);O(r.rank>=1+t.length,()=>`input rank is ${r.rank} but should be > than blockShape.length ${t.length}`),O(n.length===t.length,()=>`crops.length is ${n.length} but should be equal to blockShape.length  ${t.length}`),O(r.shape[0]%i===0,()=>`input tensor batch is ${r.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(` * `)} === ${i}`);let a={x:r},o={blockShape:t,crops:n};return D.runKernel(Ni,a,o)}}),Rd=g({batchNorm_:function(e,t,n,r,i,a){a??=.001;let o=z(e,`x`,`batchNorm`),s=z(t,`mean`,`batchNorm`),c=z(n,`variance`,`batchNorm`),l,u;i!=null&&(l=z(i,`scale`,`batchNorm`)),r!=null&&(u=z(r,`offset`,`batchNorm`)),O(s.rank===c.rank,()=>`Batch normalization gradient requires mean and variance to have equal ranks.`),O(u==null||s.rank===u.rank,()=>`Batch normalization gradient requires mean and offset to have equal ranks.`),O(l==null||s.rank===l.rank,()=>`Batch normalization gradient requires mean and scale to have equal ranks.`);let d={x:o.rank===0||o.rank===1?I(o,[1,1,1,o.size]):o.rank===2?I(o,[1,1,o.shape[0],o.shape[1]]):o.rank===3?I(o,[1,o.shape[0],o.shape[1],o.shape[2]]):o,scale:l,offset:u,mean:s,variance:c},f={varianceEpsilon:a},p=D.runKernel(Ta,d,f);return I(p,o.shape)}}),zd=g({batchNorm2d_:function(e,t,n,r,i,a){let o=z(e,`x`,`batchNorm`),s=z(t,`mean`,`batchNorm`),c=z(n,`variance`,`batchNorm`),l;i!=null&&(l=z(i,`scale`,`batchNorm`));let u;return r!=null&&(u=z(r,`offset`,`batchNorm`)),O(o.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${o.rank}.`),O(s.rank===2||s.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${s.rank}.`),O(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${c.rank}.`),l!=null&&O(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${l.rank}.`),u!=null&&O(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),Rd(o,s,c,u,l,a)}}),ef=g({batchNorm3d_:function(e,t,n,r,i,a){let o=z(e,`x`,`batchNorm`),s=z(t,`mean`,`batchNorm`),c=z(n,`variance`,`batchNorm`),l;i!=null&&(l=z(i,`scale`,`batchNorm`));let u;return r!=null&&(u=z(r,`offset`,`batchNorm`)),O(o.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${o.rank}.`),O(s.rank===3||s.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${s.rank}.`),O(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${c.rank}.`),l!=null&&O(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${l.rank}.`),u!=null&&O(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),Rd(o,s,c,u,l,a)}}),tf=g({batchNorm4d_:function(e,t,n,r,i,a){let o=z(e,`x`,`batchNorm`),s=z(t,`mean`,`batchNorm`),c=z(n,`variance`,`batchNorm`),l;i!=null&&(l=z(i,`scale`,`batchNorm`));let u;return r!=null&&(u=z(r,`offset`,`batchNorm`)),O(o.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${o.rank}.`),O(s.rank===4||s.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${s.rank}.`),O(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${c.rank}.`),l!=null&&O(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${l.rank}.`),u!=null&&O(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),Rd(o,s,c,u,l,a)}}),nf=g({bincount_:function(e,t,n){let r=z(e,`x`,`bincount`),i=z(t,`weights`,`bincount`);O(r.dtype===`int32`,()=>`Error in bincount: input dtype must be int32, but got ${r.dtype}`),O(n>=0,()=>`size must be non-negative, but got ${n}.`),O(i.size===r.size||i.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${r.shape}, weights shape: ${i.shape}.`);let a={x:r,weights:i},o={size:n};return D.runKernel(Pi,a,o)}}),rf=g({bitwiseAnd_:function(e,t){let n=z(e,`x`,`bitwiseAnd`),r=z(t,`y`,`bitwiseAnd`);if(!Fs(n.shape,r.shape))throw Error(`BitwiseAnd: Tensors must have the same shape. x: ${n.shape}, y: ${r.shape}`);if(n.dtype!==`int32`||r.dtype!==`int32`)throw Error(`BitwiseAnd: Only supports 'int32' values in tensor, found type of x: ${n.dtype} and type of y: ${r.dtype}`);let i={a:n,b:r};return D.runKernel(we,i)}}),af=g({broadcastArgs_:function(e,t){let n=z(e,`s0`,`broadcastArgs`,`int32`),r=z(t,`s1`,`broadcastArgs`,`int32`);if(n.rank!==1)throw Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${n.rank}`);if(r.rank!==1)throw Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${r.rank}`);let i={s0:n,s1:r};return D.runKernel(Ii,i)}}),of=g({ceil_:function(e){let t={x:z(e,`x`,`ceil`,`float32`)};return D.runKernel(zi,t)}}),sf=g({clipByValue_:function(e,t,n){let r=z(e,`x`,`clipByValue`);if(O(t<=n,()=>`Error in clip: min (${t}) must be less than or equal to max (${n}).`),t===n)return hn(r.shape,t,r.dtype);let i={x:r},a={clipValueMin:t,clipValueMax:n};return D.runKernel(x,i,a)}}),cf=g({concat1d_:function(e){return Nd(e,0)}}),lf=g({concat2d_:function(e,t){return Nd(e,t)}}),uf=g({concat3d_:function(e,t){return Nd(e,t)}}),df=g({concat4d_:function(e,t){return Nd(e,t)}}),ff=g({conv2d_:function(e,t,n,r,i=`NHWC`,a=[1,1],o){let s=z(e,`x`,`conv2d`,`float32`),c=z(t,`filter`,`conv2d`,`float32`),l=s,u=!1;s.rank===3&&(u=!0,l=I(s,[1,s.shape[0],s.shape[1],s.shape[2]])),O(l.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${l.rank}.`),O(c.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${c.rank}.`),vn(`conv2d`,r,o);let d=i===`NHWC`?l.shape[3]:l.shape[1];O(d===c.shape[2],()=>`Error in conv2d: depth of input (${d}) must match input depth for filter ${c.shape[2]}.`),O(Tn(n,a),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${n} and dilations '${a}'`),O(_e(a),()=>`Error in conv2D: Dilated rates should be larger than 0.`),O(_e(n),()=>`Error in conv2D: Strides should be larger than 0.`);let f={x:l,filter:c},p={strides:n,pad:r,dataFormat:i,dilations:a,dimRoundingMode:o},m=D.runKernel(Ar,f,p);return u?I(m,[m.shape[1],m.shape[2],m.shape[3]]):m}}),pf=g({conv1d_:function(e,t,n,r,i=`NWC`,a=1,o){let s=z(e,`x`,`conv1d`),c=z(t,`filter`,`conv1d`),l=s,u=!1;s.rank===2&&(u=!0,l=I(s,[1,s.shape[0],s.shape[1]])),O(l.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${l.rank}.`),O(c.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${c.rank}.`),vn(`conv1d`,r,o),O(l.shape[2]===c.shape[1],()=>`Error in conv1d: depth of input (${l.shape[2]}) must match input depth for filter ${c.shape[1]}.`),O(Tn(n,a),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${n} and dilation '${a}'`),O(_e(a),()=>`Error in conv1D: Dilated rates should be larger than 0.`),O(_e(n),()=>`Error in conv1D: Stride should be larger than 0.`),O(i===`NWC`,()=>`Error in conv1d: got dataFormat of ${i} but only NWC is currently supported.`);let d=I(c,[1,c.shape[0],c.shape[1],c.shape[2]]),f=ff(I(l,[l.shape[0],1,l.shape[1],l.shape[2]]),d,[1,n],r,`NHWC`,[1,a],o);return u?I(f,[f.shape[2],f.shape[3]]):I(f,[f.shape[0],f.shape[2],f.shape[3]])}}),mf=g({conv2DBackpropInput_:function(e,t,n,r,i,a=`NHWC`,o){O(e.length===t.rank,()=>`Length of inShape (${e.length}) and rank of dy (${t.rank}) must match`);let s=e,c=t,l=!1;t.rank===3&&(l=!0,c=I(t,[1,t.shape[0],t.shape[1],t.shape[2]]),s=[1,e[0],e[1],e[2]]),O(s.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${s.length}.`),O(c.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${c.rank}`),O(n.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${n.rank}`);let u=a===`NHWC`?s[3]:s[1],d=a===`NHWC`?c.shape[3]:c.shape[1];O(u===n.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${n.shape[2]}.`),O(d===n.shape[3],()=>`Error in conv2dDerInput: depth of output (${d}) must match output depth for filter ${n.shape[3]}.`),vn(`conv2dDerInput`,i,o);let f={dy:c,filter:n},p={strides:r,pad:i,dataFormat:a,dimRoundingMode:o,inputShape:s},m=D.runKernel(Ct,f,p);return l?I(m,[m.shape[1],m.shape[2],m.shape[3]]):m}}),hf=g({conv2dTranspose_:function(e,t,n,r,i,a){return mf(n,z(e,`x`,`conv2dTranspose`),z(t,`filter`,`conv2dTranspose`),r,i,`NHWC`,a)}}),gf=g({conv3d_:function(e,t,n,r,i=`NDHWC`,a=[1,1,1]){let o=z(e,`x`,`conv3d`),s=z(t,`filter`,`conv3d`),c=o,l=!1;o.rank===4&&(l=!0,c=I(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),O(c.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${c.rank}.`),O(s.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${s.rank}.`),O(c.shape[4]===s.shape[3],()=>`Error in conv3d: depth of input (${c.shape[4]}) must match input depth for filter ${s.shape[3]}.`),O(Tn(n,a),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${n} and dilations '${a}'`),O(i===`NDHWC`,()=>`Error in conv3d: got dataFormat of ${i} but only NDHWC is currently supported.`),O(_e(a),()=>`Error in conv3D: Dilated rates should be larger than 0.`),O(_e(n),()=>`Error in conv3D: Strides should be larger than 0.`);let u={x:c,filter:s},d={strides:n,pad:r,dataFormat:i,dilations:a},f=D.runKernel(Su,u,d);return l?I(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}}),_f=g({conv3DBackpropInput_:function(e,t,n,r,i){O(e.length===t.rank,()=>`Length of inShape (${e.length}) and rank of dy (${t.rank}) must match`);let a=e,o=t,s=!1;t.rank===4&&(s=!0,o=I(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),a=[1,e[0],e[1],e[2],e[3]]);let c=a[4],l=o.shape[4];O(a.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${a.length}.`),O(o.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${o.rank}`),O(n.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${n.rank}`),O(c===n.shape[3],()=>`Error in conv3dDerInput: depth of input (${c}) must match input depth for filter ${n.shape[3]}.`),O(l===n.shape[4],()=>`Error in conv3dDerInput: depth of output (${l}) must match output depth for filter ${n.shape[4]}.`);let u={dy:o,filter:n},d={pad:i,strides:r,inputShape:a},f=D.runKernel(Cs,u,d);return s?I(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}}),vf=g({conv3dTranspose_:function(e,t,n,r,i){return _f(n,z(e,`x`,`conv3dTranspose`),z(t,`filter`,`conv3dTranspose`),r,i)}}),yf=g({cos_:function(e){let t={x:z(e,`x`,`cos`,`float32`)};return D.runKernel(`Cos`,t)}}),bf=g({cosh_:function(e){let t={x:z(e,`x`,`cosh`,`float32`)};return D.runKernel(tl,t)}}),xf=g({cumprod_:function(e,t=0,n=!1,r=!1){let i={x:z(e,`x`,`cumprod`)},o={axis:t,exclusive:n,reverse:r};return D.runKernel(a,i,o)}}),Sf=g({cumsum_:function(e,t=0,n=!1,r=!1){let i={x:z(e,`x`,`cumsum`)},a={axis:t,exclusive:n,reverse:r};return D.runKernel(ea,i,a)}}),Cf=g({denseBincount_:function(e,t,n,r=!1){let i=z(e,`x`,`denseBincount`),a=z(t,`weights`,`denseBincount`);O(i.dtype===`int32`,()=>`Error in denseBincount: input dtype must be int32, but got ${i.dtype}`),O(i.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${i.rank}.`),O(n>=0,()=>`size must be non-negative, but got ${n}.`),O(a.size===i.size||a.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${i.shape}, weights shape: ${a.shape}.`);let o={x:i,weights:a},s={size:n,binaryOutput:r};return D.runKernel(ta,o,s)}}),wf=g({depthToSpace_:function(e,t,n=`NHWC`){let r=z(e,`x`,`depthToSpace`,`float32`),i=n===`NHWC`?r.shape[1]:r.shape[2],a=n===`NHWC`?r.shape[2]:r.shape[3],o=n===`NHWC`?r.shape[3]:r.shape[1];O(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),O(i*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${i} and ${t}  for depthToSpace with input shape
    ${r.shape}`),O(a*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${a} and ${t} for depthToSpace with input shape
        ${r.shape}`),O(o%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${o} for depthToSpace with input shape ${r.shape}`);let s={x:r},c={blockSize:t,dataFormat:n};return D.runKernel(na,s,c)}}),Tf=g({depthwiseConv2d_:function(e,t,n,r,i=`NHWC`,a=[1,1],o){let s=z(e,`x`,`depthwiseConv2d`,`float32`),c=z(t,`filter`,`depthwiseConv2d`,`float32`),l=s,u=!1;s.rank===3&&(u=!0,l=I(s,[1,s.shape[0],s.shape[1],s.shape[2]])),O(l.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${l.rank}.`),O(c.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${c.rank}.`);let d=i===`NHWC`?l.shape[3]:l.shape[1];O(d===c.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${d}) must match the inChannels dimension in filter ${c.shape[2]}.`),vn(`depthwiseConv2d`,r,o);let f={x:l,filter:c},p={strides:n,pad:r,dataFormat:i,dilations:a,dimRoundingMode:o},m=D.runKernel(ra,f,p);return u?I(m,[m.shape[1],m.shape[2],m.shape[3]]):m}}),Ef=g({diag_:function(e){let t={x:z(e,`x`,`diag`)};return D.runKernel(oa,t)}}),Df=g({dilation2d_:function(e,t,n,r,i=[1,1],a=`NHWC`){let o=z(e,`x`,`dilation2d`),s=z(t,`filter`,`dilation2d`);O(o.rank===3||o.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${o.rank}.`),O(s.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${s.rank}.`),O(a===`NHWC`,()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${a}`);let c=o,l=!1;o.rank===3&&(c=I(o,[1,o.shape[0],o.shape[1],o.shape[2]]),l=!0),O(c.shape[3]===s.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${c.shape[3]} vs ${s.shape[2]}`);let u={x:c,filter:s},d={strides:n,pad:r,dilations:i},f=D.runKernel(sa,u,d);return l?I(f,[f.shape[1],f.shape[2],f.shape[3]]):f}}),Of=g({equal_:function(e,t){let n=z(e,`a`,`equal`,`string_or_numeric`),r=z(t,`b`,`equal`,`string_or_numeric`);[n,r]=Ac(n,r),R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(ma,i)}}),kf=g({where_:function(e,t,n){let r=z(t,`a`,`where`),i=z(n,`b`,`where`),a=z(e,`condition`,`where`,`bool`),o=R(R(a.shape,r.shape),i.shape),s={condition:Au(a,o),t:Au(r,o),e:Au(i,o)};return D.runKernel(Da,s)}}),Af=g({divNoNan_:function(e,t){let n=z(e,`a`,`div`),r=z(t,`b`,`div`);[n,r]=Ac(n,r);let i=m(n,r),a=un(i);return kf(Of(r,a),a,i)}}),jf=g({dot_:function(e,t){let n=z(e,`t1`,`dot`),r=z(t,`t2`,`dot`);O((n.rank===1||n.rank===2)&&(r.rank===1||r.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${n.rank} and ${r.rank}.`);let i=n.rank===1?n.size:n.shape[1],a=r.rank===1?r.size:r.shape[0];if(O(i===a,()=>`Error in dot: inner dimensions of inputs must match, but got ${i} and ${a}.`),n.rank===1&&r.rank===1){let e=W(I(n,[1,-1]),I(r,[-1,1]));return I(e,[])}if(n.rank===1&&r.rank===2){let e=W(I(n,[1,-1]),I(r,[r.shape[0],r.shape[1]]));return I(e,[e.size])}if(n.rank===2&&r.rank===1){let e=W(n,I(r,[-1,1]));return I(e,[e.size])}return W(n,I(r,[r.shape[0],r.shape[1]]))}}),Mf=g({einsum_:function(e,...t){let n=t.map((e,t)=>z(e,`tensors${t}`,`einsum`)),r={equation:e};return D.runKernel(da,n,r)}}),Nf=g({ensureShape_:function(e,t){let n=z(e,`x`,`ensureShape`,`string_or_numeric`);if(!Is(n.shape,t))throw Error(`EnsureShape: Shape of tensor ${n.shape} is not compatible with expected shape ${t}`);return e}}),Pf=g({erf_:function(e){let t=z(e,`x`,`erf`);O(t.dtype===`int32`||t.dtype===`float32`,()=>"Input dtype must be `int32` or `float32`."),t.dtype===`int32`&&(t=E(t,`float32`));let n={x:t};return D.runKernel(`Erf`,n)}}),Ff=g({max_:function(e,t=null,n=!1){let r={x:z(e,`x`,`max`)},i={reductionIndices:t,keepDims:n};return D.runKernel(`Max`,r,i)}}),If=g({min_:function(e,t=null,n=!1){let r={x:z(e,`x`,`min`)},i={axis:t,keepDims:n};return D.runKernel(`Min`,r,i)}});function Lf(e,t,n=null){if(e.rank===0)return On(e);if(e.rank!==1&&n===null)return Lf(I(e,[-1]),t,n);if(e.rank===1||typeof n==`number`||Array.isArray(n)&&n.length===1){if(t===1)return j(On(e),n);if(t===1/0)return Ff(On(e),n);if(t===-1/0)return If(On(e),n);if(t===`euclidean`||t===2)return en(j(nn(On(e),H(2,`int32`)),n));throw Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(n)&&n.length===2){if(t===1)return Ff(j(On(e),n[0]),n[1]-1);if(t===1/0)return Ff(j(On(e),n[1]),n[0]);if(t===-1/0)return If(j(On(e),n[1]),n[0]);if(t===`fro`||t===`euclidean`)return en(j(u(e),n));throw Error(`Error in norm: invalid ord value: ${t}`)}throw Error(`Error in norm: invalid axis: ${n}`)}var Rf=g({norm_:function(e,t=`euclidean`,n=null,r=!1){e=z(e,`x`,`norm`);let i=Lf(e,t,n),a=i.shape;if(r){let t=V(n,e.shape);a=an(i.shape,t)}return I(i,a)}}),zf=g({euclideanNorm_:function(e,t=null,n=!1){return Rf(e,`euclidean`,t,n)}}),ep=g({exp_:function(e){let t={x:z(e,`x`,`exp`)};return D.runKernel(`Exp`,t)}}),tp=g({expandDims_:function(e,t=0){let n=z(e,`x`,`expandDims`,`string_or_numeric`);O(t<=n.rank,()=>`Axis must be <= rank of the tensor`);let r={input:n},i={dim:t};return D.runKernel(_a,r,i)}}),np=g({expm1_:function(e){let t={x:z(e,`x`,`expm1`)};return D.runKernel(va,t)}}),rp=g({tile_:function(e,t){let n=z(e,`x`,`tile`,`string_or_numeric`);O(n.rank===t.length,()=>`Error in transpose: rank of input ${n.rank} must match length of reps ${t}.`);let r={x:n},i={reps:t};return D.runKernel(Ss,r,i)}}),ip=g({eye_:function(e,t,n,r=`float32`){t??=e;let i=In([e,t],r),a=e<=t?e:t;for(let e=0;e<a;++e)i.set(1,e,e);let o=I(i.toTensor(),[e,t]);if(n==null)return o;if(n.length===1)return rp(tp(o,0),[n[0],1,1]);if(n.length===2)return rp(tp(tp(o,0),0),[n[0],n[1],1,1]);if(n.length===3)return rp(tp(tp(tp(o,0),0),0),[n[0],n[1],n[2],1,1]);throw Error(`eye() currently supports only 1D and 2D batchShapes, but received ${n.length}D.`)}}),ap=g({floor_:function(e){let t={x:z(e,`x`,`floor`,`float32`)};return D.runKernel(Sa,t)}}),op=g({gather_:function(e,t,n=0,r=0){let i={x:z(e,`x`,`gather`),indices:z(t,`indices`,`gather`,`int32`)},a={axis:n,batchDims:r};return D.runKernel(ka,i,a)}}),sp=g({greater_:function(e,t){let n=z(e,`a`,`greater`,`string_or_numeric`),r=z(t,`b`,`greater`,`string_or_numeric`);[n,r]=Ac(n,r),R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(f,i)}}),cp=g({greaterEqual_:function(e,t){let n=z(e,`a`,`greaterEqual`,`string_or_numeric`),r=z(t,`b`,`greaterEqual`,`string_or_numeric`);[n,r]=Ac(n,r),R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(ja,i)}}),lp=g({imag_:function(e){let t={input:z(e,`input`,`imag`)};return D.runKernel(Pa,t)}}),up=g({isFinite_:function(e){let t={x:z(e,`x`,`isFinite`)};return D.runKernel(Ce,t)}}),dp=g({isInf_:function(e){let t={x:z(e,`x`,`isInf`)};return D.runKernel(Ia,t)}}),fp=g({isNaN_:function(e){let t={x:z(e,`x`,`isNaN`)};return D.runKernel(La,t)}}),pp=g({less_:function(e,t){let n=z(e,`a`,`less`,`string_or_numeric`),r=z(t,`b`,`less`,`string_or_numeric`);[n,r]=Ac(n,r),R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(fl,i)}}),mp=g({lessEqual_:function(e,t){let n=z(e,`a`,`lessEqual`,`string_or_numeric`),r=z(t,`b`,`lessEqual`,`string_or_numeric`);[n,r]=Ac(n,r),R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(Re,i)}});function hp(e,t,n){if(n<=0)throw Error(`The number of values should be positive.`);let r={start:e,stop:t,num:n};return D.runKernel(rl,{},r)}var gp=g({localResponseNormalization_:function(e,t=5,n=1,r=1,i=.5){let a=z(e,`x`,`localResponseNormalization`);O(a.rank===4||a.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${a.rank}.`),O(bl(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let o=a,s=!1;a.rank===3&&(s=!0,o=I(a,[1,a.shape[0],a.shape[1],a.shape[2]]));let c={x:o},l={depthRadius:t,bias:n,alpha:r,beta:i},u=D.runKernel(`LRN`,c,l);return s?I(u,[u.shape[1],u.shape[2],u.shape[3]]):u}}),_p=g({log_:function(e){let t={x:z(e,`x`,`log`,`float32`)};return D.runKernel(`Log`,t)}}),vp=g({log1p_:function(e){let t={x:z(e,`x`,`log1p`)};return D.runKernel(Ae,t)}}),yp=g({neg_:function(e){let t={x:z(e,`x`,`neg`)};return D.runKernel(`Neg`,t)}}),bp=g({softplus_:function(e){let t={x:z(e,`x`,`softplus`)};return D.runKernel(es,t)}}),xp=g({logSigmoid_:function(e){let t=z(e,`x`,`logSigmoid`);return Ie(e=>({value:yp(bp(yp(e))),gradFunc:t=>B(t,gn(yp(e)))}))(t)}}),Sp=g({logSoftmax_:function(e,t=-1){let n=z(e,`logits`,`logSoftmax`);if(t===-1&&(t=n.rank-1),t!==n.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${n.rank} and axis was ${t}`);return Ie((e,n)=>{let r=Ff(e,t,!0),i=P(e,r),a=P(E(i,`float32`),_p(j(ep(i),t,!0)));return n([a]),{value:a,gradFunc:(e,n)=>{let[r]=n,i=ep(r);return P(e,B(j(e,t,!0),i))}}})(n)}}),Cp=g({logSumExp_:function(e,t=null,n=!1){let r=z(e,`x`,`logSumExp`),i=V(t,r.shape),a=Ff(r,i,!0),o=ep(P(r,a)),s=_p(j(o,i)),c=k(I(a,s.shape),s);if(n){let e=an(c.shape,i);return I(c,e)}return c}}),wp=g({logicalAnd_:function(e,t){let n=z(e,`a`,`logicalAnd`,`bool`),r=z(t,`b`,`logicalAnd`,`bool`);R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(De,i)}}),Tp=g({logicalNot_:function(e){let t={x:z(e,`x`,`logicalNot`,`bool`)};return D.runKernel(il,t)}}),Ep=g({logicalOr_:function(e,t){let n=z(e,`a`,`logicalOr`,`bool`),r=z(t,`b`,`logicalOr`,`bool`);R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(kc,i)}}),Dp=g({logicalXor_:function(e,t){let n=z(e,`a`,`logicalXor`,`bool`),r=z(t,`b`,`logicalXor`,`bool`);return R(n.shape,r.shape),wp(Ep(e,t),Tp(wp(e,t)))}}),Op=0x80000000,kp=g({searchSorted_:function(e,t,n=`left`){let r=z(e,`sortedSequence`,`searchSorted`),i=z(t,`values`,`searchSorted`),a=r.shape[r.shape.length-1],o=i.shape[i.shape.length-1],s=I(r,[-1,a]),c=I(i,[-1,o]);if(s.rank<2)throw Error(`Sorted input argument must be at least 2-dimensional`);if(s.shape[0]!==c.shape[0])throw Error(`Leading dimension of 'sortedSequence' and 'values' must match.`);if(L(c.shape)>=Op)throw Error(`values tensor size must less than ${Op}`);if(s.shape[1]>=Op)throw Error(`trailing dim_size must less than ${Op} for int32 output type, was ${s.shape[1]}`);let l={sortedSequence:s,values:c},u={side:n};return D.runKernel(Ne,l,u)}});function Ap(e,t){return kp(e,t,`left`)}var jp=g({maxPool_:function(e,t,n,r,i){let a=z(e,`x`,`maxPool`),o=a,s=!1;a.rank===3&&(s=!0,o=I(a,[1,a.shape[0],a.shape[1],a.shape[2]])),O(o.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.rank}.`),O(Tn(n,1),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${n} and dilations '1'`),vn(`maxPool`,r,i);let c={x:o},l={filterSize:t,strides:n,pad:r,dimRoundingMode:i},u=D.runKernel(eo,c,l);return s?I(u,[u.shape[1],u.shape[2],u.shape[3]]):u}}),Mp=g({maxPool3d_:function(e,t=[1,1,1],n,r,i,a=`NDHWC`){let o=z(e,`x`,`maxPool3d`),s=o,c=!1;o.rank===4&&(c=!0,s=I(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]])),O(s.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${s.rank}.`),O(a===`NDHWC`,()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${a}`),vn(`maxPool3d`,r,i);let l={x:s},u={filterSize:t,strides:n,pad:r,dimRoundingMode:i,dataFormat:a},d=D.runKernel(to,l,u);return c?I(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}}),Np=g({maxPoolWithArgmax_:function(e,t,n,r,i=!1){let a={x:z(e,`x`,`maxPoolWithArgmax`)},o={filterSize:t,strides:n,pad:r,includeBatchInIndex:i},s=D.runKernel(io,a,o);return{result:s[0],indexes:s[1]}}}),Pp=g({mean_:function(e,t=null,n=!1){let r={x:z(e,`x`,`mean`)},i={axis:t,keepDims:n};return D.runKernel(oo,r,i)}});function Fp(e,t=`float32`){if(Rs(e),t===`complex64`){let t=Fp(e,`float32`),n=Ru(e,`float32`);return Or(t,n)}let n=rc(L(e),t);return D.makeTensor(n,e,t)}function Ip(e,t,{indexing:n=`xy`}={}){if(n!==`xy`&&n!==`ij`)throw TypeError(`${n} is not a valid third argument to meshgrid`);if(e===void 0)return[];let r=z(e,`x`,`meshgrid`,e instanceof Et?e.dtype:`float32`);if(t===void 0)return[r];let i=z(t,`y`,`meshgrid`,t instanceof Et?t.dtype:`float32`),a=L(r.shape),o=L(i.shape);return n===`xy`?(r=I(r,[1,-1]),i=I(i,[-1,1]),[W(Fp([o,1],r.dtype),r),W(i,Fp([1,a],i.dtype))]):(r=I(r,[-1,1]),i=I(i,[1,-1]),[W(r,Fp([1,o],r.dtype)),W(Fp([a,1],i.dtype),i)])}var Lp=g({minimum_:function(e,t){let n=z(e,`a`,`minimum`),r=z(t,`b`,`minimum`);[n,r]=Ac(n,r),n.dtype===`bool`&&(n=E(n,`int32`),r=E(r,`int32`)),R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(co,i)}}),Rp=g({mirrorPad_:function(e,t,n){O(n===`reflect`||n===`symmetric`,()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${n}.`);let r=z(e,`x`,`mirrorPad`);if(r.rank===0)throw Error(`mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad`);O(t.length===r.rank,()=>`Padding doesn't match input. Must be ${r.rank}. Got ${t.length}.`);let i=+(n===`reflect`);for(let e=0;e<r.rank;e++)O(t[e].length===2,()=>`Invalid number of paddings. Must be length of 2 each.`),O(t[e][0]>=0&&t[e][0]<=r.shape[e]-i&&t[e][1]>=0&&t[e][1]<=r.shape[e]-i,()=>`Padding in dimension ${e} cannot be greater than or equal to ${r.shape[e]-i} or less than 0 for input of shape ${r.shape}`);let a={paddings:t,mode:n},o={x:r};return D.runKernel(lo,o,a)}}),zp=g({mod_:function(e,t){let n=z(e,`a`,`mod`),r=z(t,`b`,`mod`);[n,r]=Ac(n,r);let i={a:n,b:r};return D.runKernel(`Mod`,i)}}),em=g({moments_:function(e,t=null,n=!1){e=z(e,`x`,`moments`);let r=V(t,e.shape),i=Pp(e,r,n),a=i.shape;return n||(a=an(i.shape,r)),{mean:i,variance:Pp(u(P(E(e,`float32`),I(i,a))),r,n)}}}),tm=g({multiRNNCell_:function(e,t,n,r){let i=z(t,`data`,`multiRNNCell`),a=Mr(n,`c`,`multiRNNCell`),o=Mr(r,`h`,`multiRNNCell`),s=i,c=[];for(let t=0;t<e.length;t++){let n=e[t](s,a[t],o[t]);c.push(n[0]),c.push(n[1]),s=n[1]}let l=[],u=[];for(let e=0;e<c.length;e+=2)l.push(c[e]),u.push(c[e+1]);return[l,u]}}),nm=g({multinomial_:function(e,t,n,r=!1){let i=z(e,`logits`,`multinomial`),a=i.size,o=i.rank;if(a<2)throw Error(`Error in multinomial: you need at least 2 outcomes, but got ${a}.`);if(o>2)throw Error(`Rank of probabilities must be 1 or 2, but is ${o}`);n||=Math.random();let s={logits:o===1?I(i,[1,-1]):i},c={numSamples:t,seed:n,normalized:r},l=D.runKernel(ld,s,c);return o===1?I(l,[l.size]):l}}),rm=g({notEqual_:function(e,t){let n=z(e,`a`,`notEqual`,`string_or_numeric`),r=z(t,`b`,`notEqual`,`string_or_numeric`);[n,r]=Ac(n,r),R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(_o,i)}}),im=g({oneHot_:function(e,t,n=1,r=0,i=`int32`){if(t<2)throw Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:z(e,`indices`,`oneHot`,`int32`)},o={dtype:i,depth:t,onValue:n,offValue:r};return D.runKernel(vo,a,o)}}),am=g({onesLike_:function(e){let t={x:z(e,`x`,`onesLike`)};return D.runKernel(yo,t)}}),om=g({outerProduct_:function(e,t){let n=z(e,`v1`,`outerProduct`),r=z(t,`v2`,`outerProduct`);return O(n.rank===1&&r.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${n.rank} and ${r.rank}.`),W(I(n,[-1,1]),I(r,[1,-1]))}}),sm=g({pad_:function(e,t,n=0){let r=z(e,`x`,`pad`);if(r.rank===0)throw Error(`pad(scalar) is not defined. Pass non-scalar to pad`);let i={paddings:t,constantValue:n},a={x:r};return D.runKernel(xo,a,i)}}),cm=g({pad1d_:function(e,t,n=0){return O(t.length===2,()=>`Invalid number of paddings. Must be length of 2.`),sm(e,[t],n)}}),lm=g({pad2d_:function(e,t,n=0){return O(t.length===2&&t[0].length===2&&t[1].length===2,()=>`Invalid number of paddings. Must be length of 2 each.`),sm(e,t,n)}}),um=g({pad3d_:function(e,t,n=0){return O(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>`Invalid number of paddings. Must be length of 2 each.`),sm(e,t,n)}}),dm=g({pad4d_:function(e,t,n=0){return O(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>`Invalid number of paddings. Must be length of 2 each.`),sm(e,t,n)}}),fm=g({spaceToBatchND_:function(e,t,n){let r=z(e,`x`,`spaceToBatchND`);O(r.rank>=1+t.length,()=>`input rank ${r.rank} should be > than [blockShape] ${t.length}`),O(n.length===t.length,()=>`paddings.shape[0] ${n.length} must be equal to [blockShape] ${t.length}`),O(r.shape.reduce((e,r,i)=>i>0&&i<=t.length?e&&(r+n[i-1][0]+n[i-1][1])%t[i-1]===0:e,!0),()=>`input spatial dimensions ${r.shape.slice(1)} with paddings ${n.toString()} must be divisible by blockShapes ${t.toString()}`);let i={x:r},a={blockShape:t,paddings:n};return D.runKernel(ts,i,a)}}),pm=g({pool_:function(e,t,n,r,i,a,o){i??=[1,1],a??=1,r===0&&(r=`valid`);let s=z(e,`x`,`maxPool`),c=s,l=!1;s.rank===3&&(l=!0,c=I(s,[1,s.shape[0],s.shape[1],s.shape[2]])),O(Tn(a,i),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${a} and dilations '${i}'`);let u=Sn(c.shape,t,a,i,r),d=[u.dilationHeight,u.dilationWidth],f;f=r===`same`?function(e,t){let n=e.map((e,n)=>e+(e-1)*(t[n]-1)).map(e=>e-1),r=n.map(e=>Math.floor(e/2)),i=n.map((e,t)=>e-r[t]);return n.map((e,t)=>[r[t],i[t]])}([u.filterHeight,u.filterWidth],d):[[0,0],[0,0]];let p=d[0]===1&&d[1]===1,[m,h]=function(e,t,n){let r=n.map(e=>e[0]),i=n.map(e=>e[1]),a=e.concat(r,i),o=t.map((e,t)=>(e-a[t]%e)%e),s=i.map((e,t)=>e+o[t]);return[t.map((e,t)=>[r[t],s[t]]),t.map((e,t)=>[0,o[t]])]}([u.inHeight,u.inWidth],d,f),g=p?r:`valid`,_=p?c:fm(c,d,m),v=(n===`avg`?()=>jd(_,t,a,g,o):()=>jp(_,t,a,g,o))(),y=p?v:Ld(v,d,h);return l?I(y,[y.shape[1],y.shape[2],y.shape[3]]):y}}),mm=g({prod_:function(e,t=null,n=!1){let r=z(e,`x`,`prod`);r.dtype===`bool`&&(r=E(r,`int32`));let i={x:r},a={axis:t,keepDims:n};return D.runKernel(To,i,a)}}),hm=g({raggedGather_:function(e,t,n,r){let i={paramsNestedSplits:e.map((e,t)=>z(e,`tensors${t}`,`raggedGather`,`int32`)),paramsDenseValues:z(t,`paramsDenseValues`,`raggedGather`),indices:z(n,`indices`,`raggedGather`,`int32`)},a={outputRaggedRank:r},o=D.runKernel(ve,i,a);return{outputNestedSplits:o.slice(0,o.length-1),outputDenseValues:o[o.length-1]}}}),gm=g({raggedRange_:function(e,t,n){let r=z(e,`starts`,`raggedRange`),i={starts:r,limits:z(t,`limits`,`raggedRange`,r.dtype),deltas:z(n,`deltas`,`raggedRange`,r.dtype)},a=D.runKernel(de,i);return{rtNestedSplits:a[0],rtDenseValues:a[1]}}}),_m=g({raggedTensorToTensor_:function(e,t,n,r,i){let a=z(e,`shape`,`raggedTensorToTensor`,`int32`),o=z(t,`values`,`raggedTensorToTensor`),s={shape:a,values:o,defaultValue:z(n,`defaultValue`,`raggedTensorToTensor`,o.dtype),rowPartitionTensors:r.map((e,t)=>z(e,`tensors${t}`,`raggedTensorToTensor`,`int32`))},c={rowPartitionTypes:i};return D.runKernel(Oo,s,c)}}),vm=g({rand_:function(e,t,n){Rs(e);let r=L(e),i=null;if(n==null||n===`float32`)i=new Float32Array(r);else if(n===`int32`)i=new Int32Array(r);else if(n===`bool`)i=new Uint8Array(r);else throw Error(`Unknown data type ${n}`);for(let e=0;e<r;e++)i[e]=t();return D.makeTensor(i,e,n)}}),ym=n(((e,t,n)=>{var r;(function(e,t,n){function r(e){var t=this,n=function(){var e=0xefc8249d;return function(t){t=String(t);for(var n=0;n<t.length;n++){e+=t.charCodeAt(n);var r=.02519603282416938*e;e=r>>>0,r-=e,r*=e,e=r>>>0,r-=e,e+=r*4294967296}return(e>>>0)*23283064365386963e-26}}();t.next=function(){var e=2091639*t.s0+t.c*23283064365386963e-26;return t.s0=t.s1,t.s1=t.s2,t.s2=e-(t.c=e|0)},t.c=1,t.s0=n(` `),t.s1=n(` `),t.s2=n(` `),t.s0-=n(e),t.s0<0&&(t.s0+=1),t.s1-=n(e),t.s1<0&&(t.s1+=1),t.s2-=n(e),t.s2<0&&(t.s2+=1),n=null}function i(e,t){return t.c=e.c,t.s0=e.s0,t.s1=e.s1,t.s2=e.s2,t}function a(e,t){var n=new r(e),a=t&&t.state,o=n.next;return o.int32=function(){return n.next()*4294967296|0},o.double=function(){return o()+(o()*2097152|0)*11102230246251565e-32},o.quick=o,a&&(typeof a==`object`&&i(a,n),o.state=function(){return i(n,{})}),o}t&&t.exports?t.exports=a:n&&n.amd?n(function(){return a}):this.alea=a})(n,typeof t==`object`&&t,typeof r==`function`&&r)})),bm=n(((e,t,n)=>{var r;(function(e,t,n){function r(e){var t=this,n=``;t.x=0,t.y=0,t.z=0,t.w=0,t.next=function(){var e=t.x^t.x<<11;return t.x=t.y,t.y=t.z,t.z=t.w,t.w^=t.w>>>19^e^e>>>8},e===(e|0)?t.x=e:n+=e;for(var r=0;r<n.length+64;r++)t.x^=n.charCodeAt(r)|0,t.next()}function i(e,t){return t.x=e.x,t.y=e.y,t.z=e.z,t.w=e.w,t}function a(e,t){var n=new r(e),a=t&&t.state,o=function(){return(n.next()>>>0)/4294967296};return o.double=function(){do var e=((n.next()>>>11)+(n.next()>>>0)/4294967296)/(1<<21);while(e===0);return e},o.int32=n.next,o.quick=o,a&&(typeof a==`object`&&i(a,n),o.state=function(){return i(n,{})}),o}t&&t.exports?t.exports=a:n&&n.amd?n(function(){return a}):this.xor128=a})(n,typeof t==`object`&&t,typeof r==`function`&&r)})),xm=n(((e,t,n)=>{var r;(function(e,t,n){function r(e){var t=this,n=``;t.next=function(){var e=t.x^t.x>>>2;return t.x=t.y,t.y=t.z,t.z=t.w,t.w=t.v,(t.d=t.d+362437|0)+(t.v=t.v^t.v<<4^(e^e<<1))|0},t.x=0,t.y=0,t.z=0,t.w=0,t.v=0,e===(e|0)?t.x=e:n+=e;for(var r=0;r<n.length+64;r++)t.x^=n.charCodeAt(r)|0,r==n.length&&(t.d=t.x<<10^t.x>>>4),t.next()}function i(e,t){return t.x=e.x,t.y=e.y,t.z=e.z,t.w=e.w,t.v=e.v,t.d=e.d,t}function a(e,t){var n=new r(e),a=t&&t.state,o=function(){return(n.next()>>>0)/4294967296};return o.double=function(){do var e=((n.next()>>>11)+(n.next()>>>0)/4294967296)/(1<<21);while(e===0);return e},o.int32=n.next,o.quick=o,a&&(typeof a==`object`&&i(a,n),o.state=function(){return i(n,{})}),o}t&&t.exports?t.exports=a:n&&n.amd?n(function(){return a}):this.xorwow=a})(n,typeof t==`object`&&t,typeof r==`function`&&r)})),Sm=n(((e,t,n)=>{var r;(function(e,t,n){function r(e){var t=this;t.next=function(){var e=t.x,n=t.i,r=e[n],i;return r^=r>>>7,i=r^r<<24,r=e[n+1&7],i^=r^r>>>10,r=e[n+3&7],i^=r^r>>>3,r=e[n+4&7],i^=r^r<<7,r=e[n+7&7],r^=r<<13,i^=r^r<<9,e[n]=i,t.i=n+1&7,i},function(e,t){var n,r=[];if(t===(t|0))r[0]=t;else for(t=``+t,n=0;n<t.length;++n)r[n&7]=r[n&7]<<15^t.charCodeAt(n)+r[n+1&7]<<13;for(;r.length<8;)r.push(0);for(n=0;n<8&&r[n]===0;++n);for(n==8?r[7]=-1:r[n],e.x=r,e.i=0,n=256;n>0;--n)e.next()}(t,e)}function i(e,t){return t.x=e.x.slice(),t.i=e.i,t}function a(e,t){e??=+new Date;var n=new r(e),a=t&&t.state,o=function(){return(n.next()>>>0)/4294967296};return o.double=function(){do var e=((n.next()>>>11)+(n.next()>>>0)/4294967296)/(1<<21);while(e===0);return e},o.int32=n.next,o.quick=o,a&&(a.x&&i(a,n),o.state=function(){return i(n,{})}),o}t&&t.exports?t.exports=a:n&&n.amd?n(function(){return a}):this.xorshift7=a})(n,typeof t==`object`&&t,typeof r==`function`&&r)})),Cm=n(((e,t,n)=>{var r;(function(e,t,n){function r(e){var t=this;t.next=function(){var e=t.w,n=t.X,r=t.i,i,a;return t.w=e=e+0x61c88647|0,a=n[r+34&127],i=n[r=r+1&127],a^=a<<13,i^=i<<17,a^=a>>>15,i^=i>>>12,a=n[r]=a^i,t.i=r,a+(e^e>>>16)|0},function(e,t){var n,r,i,a,o,s=[],c=128;for(t===(t|0)?(r=t,t=null):(t+=`\0`,r=0,c=Math.max(c,t.length)),i=0,a=-32;a<c;++a)t&&(r^=t.charCodeAt((a+32)%t.length)),a===0&&(o=r),r^=r<<10,r^=r>>>15,r^=r<<4,r^=r>>>13,a>=0&&(o=o+0x61c88647|0,n=s[a&127]^=r+o,i=n==0?i+1:0);for(i>=128&&(s[(t&&t.length||0)&127]=-1),i=127,a=512;a>0;--a)r=s[i+34&127],n=s[i=i+1&127],r^=r<<13,n^=n<<17,r^=r>>>15,n^=n>>>12,s[i]=r^n;e.w=o,e.X=s,e.i=i}(t,e)}function i(e,t){return t.i=e.i,t.w=e.w,t.X=e.X.slice(),t}function a(e,t){e??=+new Date;var n=new r(e),a=t&&t.state,o=function(){return(n.next()>>>0)/4294967296};return o.double=function(){do var e=((n.next()>>>11)+(n.next()>>>0)/4294967296)/(1<<21);while(e===0);return e},o.int32=n.next,o.quick=o,a&&(a.X&&i(a,n),o.state=function(){return i(n,{})}),o}t&&t.exports?t.exports=a:n&&n.amd?n(function(){return a}):this.xor4096=a})(n,typeof t==`object`&&t,typeof r==`function`&&r)})),wm=n(((e,t,n)=>{var r;(function(e,t,n){function r(e){var t=this,n=``;t.next=function(){var e=t.b,n=t.c,r=t.d,i=t.a;return e=e<<25^e>>>7^n,n=n-r|0,r=r<<24^r>>>8^i,i=i-e|0,t.b=e=e<<20^e>>>12^n,t.c=n=n-r|0,t.d=r<<16^n>>>16^i,t.a=i-e|0},t.a=0,t.b=0,t.c=-0x61c88647,t.d=0x517cc1b7,e===Math.floor(e)?(t.a=e/4294967296|0,t.b=e|0):n+=e;for(var r=0;r<n.length+20;r++)t.b^=n.charCodeAt(r)|0,t.next()}function i(e,t){return t.a=e.a,t.b=e.b,t.c=e.c,t.d=e.d,t}function a(e,t){var n=new r(e),a=t&&t.state,o=function(){return(n.next()>>>0)/4294967296};return o.double=function(){do var e=((n.next()>>>11)+(n.next()>>>0)/4294967296)/(1<<21);while(e===0);return e},o.int32=n.next,o.quick=o,a&&(typeof a==`object`&&i(a,n),o.state=function(){return i(n,{})}),o}t&&t.exports?t.exports=a:n&&n.amd?n(function(){return a}):this.tychei=a})(n,typeof t==`object`&&t,typeof r==`function`&&r)})),Tm=n(((e,t,n)=>{var r;(function(e,n,i){var a=`random`,o=i.pow(256,6),s=i.pow(2,52),c=s*2,l=255,u;function d(t,r,l){var d=[];r=r==1?{entropy:!0}:r||{};var _=h(m(r.entropy?[t,g(n)]:t??function(){try{var t;return u&&(t=u.randomBytes)?t=t(256):(t=new Uint8Array(256),(e.crypto||e.msCrypto).getRandomValues(t)),g(t)}catch{var r=e.navigator,i=r&&r.plugins;return[+new Date,e,i,e.screen,g(n)]}}(),3),d),v=new f(d),y=function(){for(var e=v.g(6),t=o,n=0;e<s;)e=(e+n)*256,t*=256,n=v.g(1);for(;e>=c;)e/=2,t/=2,n>>>=1;return(e+n)/t};return y.int32=function(){return v.g(4)|0},y.quick=function(){return v.g(4)/4294967296},y.double=y,h(g(v.S),n),(r.pass||l||function(e,t,n,r){return r&&(r.S&&p(r,v),e.state=function(){return p(v,{})}),n?(i[a]=e,t):e})(y,_,`global`in r?r.global:this==i,r.state)}function f(e){var t,n=e.length,r=this,i=0,a=r.i=r.j=0,o=r.S=[];for(n||(e=[n++]);i<256;)o[i]=i++;for(i=0;i<256;i++)o[i]=o[a=l&a+e[i%n]+(t=o[i])],o[a]=t;(r.g=function(e){for(var t,n=0,i=r.i,a=r.j,o=r.S;e--;)t=o[i=l&i+1],n=n*256+o[l&(o[i]=o[a=l&a+t])+(o[a]=t)];return r.i=i,r.j=a,n})(256)}function p(e,t){return t.i=e.i,t.j=e.j,t.S=e.S.slice(),t}function m(e,t){var n=[],r=typeof e,i;if(t&&r==`object`)for(i in e)try{n.push(m(e[i],t-1))}catch{}return n.length?n:r==`string`?e:e+`\0`}function h(e,t){for(var n=e+``,r,i=0;i<n.length;)t[l&i]=l&(r^=t[l&i]*19)+n.charCodeAt(i++);return g(t)}function g(e){return String.fromCharCode.apply(0,e)}if(h(i.random(),n),typeof t==`object`&&t.exports){t.exports=d;try{u=Ln()}catch{}}else typeof r==`function`&&r.amd?r(function(){return d}):i[`seed`+a]=d})(typeof self<`u`?self:n,[],Math)})),Em=t(n(((e,t)=>{var n=ym(),r=bm(),i=xm(),a=Sm(),o=Cm(),s=wm(),c=Tm();c.alea=n,c.xor128=r,c.xorwow=i,c.xorshift7=a,c.xor4096=o,c.tychei=s,t.exports=c}))()),Dm=e({TEST_EPSILON_FLOAT16:()=>km,createVideoElement:()=>eh,encodeStrings:()=>zm,expectArrayBuffersEqual:()=>Rm,expectArraysClose:()=>Am,expectArraysEqual:()=>Pm,expectNumbersClose:()=>Fm,expectPromiseToFail:()=>Nm,expectValuesInRange:()=>Lm,play:()=>th,testEpsilon:()=>jm}),Om=.001,km=.1;function Am(e,t,n){return n??=jm(),Mm(e,t,(e,t)=>Im(e,t,n))}function jm(){return D.backend.floatPrecision()===32?Om:km}function Mm(e,t,n){let r=!0;if((ti(e)||ti(t))&&(r=!1),ti(e)&&ti(t)&&(r=!0),r){let n=e.constructor.name,r=t.constructor.name;if(n!==r)throw Error(`Arrays are of different type. Actual: ${n}. Expected: ${r}`)}if(Array.isArray(e)&&Array.isArray(t)){let n=Nr(e),r=Nr(t);if(!Fs(n,r))throw Error(`Arrays have different shapes. Actual: [${n}]. Expected: [${r}]`)}let i=ti(e)?e:ei(e),a=ti(t)?t:ei(t);if(i.length!==a.length)throw Error(`Arrays have different lengths actual: ${i.length} vs expected: ${a.length}.
Actual:   ${i}.
Expected: ${a}.`);for(let e=0;e<a.length;++e){let t=i[e],r=a[e];if(!n(t,r))throw Error(`Arrays differ: actual[${e}] = ${t}, expected[${e}] = ${r}.
Actual:   ${i}.
Expected: ${a}.`)}typeof expect<`u`&&expect().nothing()}function Nm(e,t){e().then(()=>t.fail(),()=>t()),typeof expect<`u`&&expect().nothing()}function Pm(e,t){let n=typeof t==`string`||typeof t==`number`||typeof t==`boolean`?[t]:t;return tc(e)||tc(e[0])||tc(t)||tc(t[0])?Mm(e,n,(e,t)=>e==t):Mm(e,t,(e,t)=>Im(e,t,0))}function Fm(e,t,n){if(n??=jm(),!Im(e,t,n))throw Error(`Numbers differ: actual === ${e}, expected === ${t}`);typeof expect<`u`&&expect().nothing()}function Im(e,t,n){return!isFinite(e)&&!isFinite(t)||!(isNaN(e)||isNaN(t)||Math.abs(e-t)>n)}function Lm(e,t,n){for(let r=0;r<e.length;r++)if(e[r]<t||e[r]>n)throw Error(`Value out of range:${e[r]} low: ${t}, high: ${n}`)}function Rm(e,t){let n=new Float32Array(e),r=new Float32Array(t);if(n.length!==r.length)throw Error(`Expected ArrayBuffer to be of length ${r.length}, but it was ${n.length}`);for(let e=0;e<r.length;e++)if(n[e]!==r[e])throw Error(`Expected ArrayBuffer value at ${e} to be ${r[e]} but got ${n[e]} instead`)}function zm(e){for(let t=0;t<e.length;t++){let n=e[t];Array.isArray(n)?zm(n):e[t]=An(n)}return e}function eh(e){let t=document.createElement(`video`);return`playsInline`in t&&(t.playsInline=!0),t.muted=!0,t.loop=!0,t.style.position=`fixed`,t.style.left=`0px`,t.style.top=`0px`,t.preload=`auto`,t.appendChild(e),new Promise(e=>{t.addEventListener(`loadeddata`,n=>e(t)),t.load()})}async function th(e){await e.play(),`requestVideoFrameCallback`in e&&await new Promise(t=>{e.requestVideoFrameCallback(t)})}var nh=class{constructor(e,t,n,r,i){this.mean=e,this.stdDev=t,this.dtype=n,this.nextVal=NaN,this.truncated=r,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=i||Math.random();this.random=Em.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let e=this.nextVal;return this.nextVal=NaN,e}let e,t,n=!1;for(;!n;){let r,i,a;do r=2*this.random()-1,i=2*this.random()-1,a=r*r+i*i;while(a>=1||a===0);let o=Math.sqrt(-2*Math.log(a)/a);e=this.mean+this.stdDev*r*o,t=this.mean+this.stdDev*i*o,(!this.truncated||this.isValidTruncated(e))&&(n=!0)}return(!this.truncated||this.isValidTruncated(t))&&(this.nextVal=this.convertValue(t)),this.convertValue(e)}convertValue(e){return this.dtype==null||this.dtype===`float32`?e:Math.round(e)}isValidTruncated(e){return e<=this.upper&&e>=this.lower}},rh=class{constructor(e,t,n,r){this.alpha=e,this.beta=1/t,this.dtype=n;let i=r||Math.random();this.randu=Em.alea(i.toString()),this.randn=new nh(0,1,n,!1,this.randu()),this.d=e<1?e+2/3:e-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let e,t,n,r,i,a;for(;;){do r=this.randn.nextValue(),a=1+this.c*r;while(a<=0);if(a*=a*a,e=r*r,t=1-.331*e*e,n=.5*e+this.d*(1-a+Math.log(a)),(i=this.randu())<t||Math.log(i)<n)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=this.randu()**(1/this.alpha)),this.convertValue(a)}convertValue(e){return this.dtype===`float32`?e:Math.round(e)}},ih=class{constructor(e=0,t=1,n,r){if(this.canReturnFloat=()=>this.dtype==null||this.dtype===`float32`,this.min=e,this.range=t-e,this.dtype=n,typeof(r??=Math.random())==`number`&&(r=r.toString()),!this.canReturnFloat()&&this.range<=1)throw Error(`The difference between ${e} - ${t} <= 1 and dtype is not float`);this.random=Em.alea(r)}convertValue(e){return this.canReturnFloat()?e:Math.round(e)}nextValue(){return this.convertValue(this.min+this.range*this.random())}},ah=g({randomGamma_:function(e,t,n=1,r=`float32`,i){if(Rs(e),n??=1,(r??=`float32`)!==`float32`&&r!==`int32`)throw Error(`Unsupported data type ${r}`);let a=new rh(t,n,r,i),o=In(e,r);for(let e=0;e<o.values.length;e++)o.values[e]=a.nextValue();return o.toTensor()}}),oh=g({randomNormal_:function(e,t=0,n=1,r,i){if(Rs(e),r!=null&&r===`bool`)throw Error(`Unsupported data type ${r}`);let a=new nh(t,n,r,!1,i),o=In(e,r);for(let e=0;e<o.values.length;e++)o.values[e]=a.nextValue();return o.toTensor()}}),sh=g({randomStandardNormal_:function(e,t,n){if(t!=null&&t===`bool`)throw Error(`Unsupported data type ${t}`);return oh(e,0,1,t,n)}}),ch=g({randomUniform_:function(e,t=0,n=1,r=`float32`,i){Rs(e);let a=In(e,r),o=new ih(t,n,null,i);for(let e=0;e<a.values.length;e++)a.values[e]=o.nextValue();return a.toTensor()}}),lh=g({randomUniformInt_:function(e,t,n,r){return ch(e,t,n,`int32`,r)}});function uh(e,t,n=1,r=`float32`){if(n===0)throw Error(`Cannot have a step of zero`);let i={start:e,stop:t,step:n,dtype:r};return D.runKernel(ko,{},i)}var dh=g({real_:function(e){let t={input:z(e,`input`,`real`)};return D.runKernel(h,t)}}),fh=g({reciprocal_:function(e){let t={x:z(e,`x`,`reciprocal`)};return D.runKernel(Mo,t)}}),ph=g({reverse_:function(e,t){let n={x:z(e,`x`,`reverse`)},r={dims:t};return D.runKernel(C,n,r)}}),mh=g({reverse1d_:function(e){let t=z(e,`x`,`reverse`);return O(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),ph(t,0)}}),hh=g({reverse2d_:function(e,t){let n=z(e,`x`,`reverse`);return O(n.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${n.rank}.`),ph(n,t)}}),gh=g({reverse3d_:function(e,t){let n=z(e,`x`,`reverse`);return O(n.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${n.rank}.`),ph(n,t)}}),_h=g({reverse4d_:function(e,t){let n=z(e,`x`,`reverse`);return O(n.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${n.rank}.`),ph(n,t)}}),vh=g({round_:function(e){let t={x:z(e,`x`,`round`)};return D.runKernel(wc,t)}}),yh=g({rsqrt_:function(e){let t={x:z(e,`x`,`rsqrt`,`float32`)};return D.runKernel(Sc,t)}}),bh=g({selu_:function(e){let t={x:z(e,`x`,`selu`)};return D.runKernel(Fn,t)}}),xh=g({separableConv2d_:function(e,t,n,r,i,a=[1,1],o=`NHWC`){let s=z(e,`x`,`separableConv2d`),c=z(t,`depthwiseFilter`,`separableConv2d`),l=z(n,`pointwiseFilter`,`separableConv2d`),u=s,d=!1;if(s.rank===3&&(d=!0,u=I(s,[1,s.shape[0],s.shape[1],s.shape[2]])),o===`NCHW`)throw Error(`separableConv2d currently does not support dataFormat NCHW; only NHWC is supported`);O(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),O(c.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${c.rank}.`),O(l.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${c.rank}.`),O(l.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${l.shape[0]}.`),O(l.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${l.shape[1]}.`);let f=c.shape[2],p=c.shape[3];O(l.shape[2]===f*p,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${f*p}, but got ${l.shape[2]}.`);let m=ff(Tf(u,c,r,i,o,a),l,1,`valid`,o);return d?I(m,[m.shape[1],m.shape[2],m.shape[3]]):m}}),Sh=async function(e,t){let n=z(e,`x`,`setdiff1d`),r=z(t,`y`,`setdiff1d`);O(n.dtype===r.dtype,()=>`x and y should have the same dtype, but got x (${n.dtype}) and y (${r.dtype}).`),O(n.rank===1,()=>`x should be 1D tensor, but got x (${n.shape}).`),O(r.rank===1,()=>`y should be 1D tensor, but got y (${r.shape}).`);let i=await n.data(),a=await r.data(),o=new Set(a),s=0;for(let e=0;e<i.length;e++)o.has(i[e])||s++;let c=new Ol([s],n.dtype),l=new Ol([s],`int32`);for(let e=0,t=0;e<i.length;e++)o.has(i[e])||(c.values[t]=i[e],l.values[t]=e,t++);return[c.toTensor(),l.toTensor()]},Ch=g({sign_:function(e){let t={x:z(e,`x`,`sign`)};return D.runKernel(Ca,t)}}),wh=g({sin_:function(e){let t={x:z(e,`x`,`sin`,`float32`)};return D.runKernel(`Sin`,t)}}),Th=g({sinh_:function(e){let t={x:z(e,`x`,`sinh`)};return D.runKernel(Ai,t)}}),Eh=g({slice1d_:function(e,t,n){let r=z(e,`x`,`slice1d`);return O(r.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${r.rank} tensor`),Pd(r,[t],[n])}}),Dh=g({slice2d_:function(e,t,n){let r=z(e,`x`,`slice2d`);return O(r.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${r.rank} tensor`),Pd(r,t,n)}}),Oh=g({slice3d_:function(e,t,n){let r=z(e,`x`,`slice3d`);return O(r.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${r.rank} tensor`),Pd(r,t,n)}}),kh=g({slice4d_:function(e,t,n){let r=z(e,`x`,`slice4d`);return O(r.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${r.rank} tensor`),Pd(r,t,n)}}),Ah=g({softmax_:function(e,t=-1){let n=z(e,`logits`,`softmax`,`float32`);if(t===-1&&(t=n.rank-1),t!==n.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${n.rank} and dim was ${t}`);let r={logits:n},i={dim:t};return D.runKernel(s,r,i)}}),jh=g({fft_:function(e){O(e.dtype===`complex64`,()=>`The dtype for tf.spectral.fft() must be complex64 but got ${e.dtype}.`);let t={input:e};return D.runKernel(`FFT`,t)}}),Mh=g({ifft_:function(e){O(e.dtype===`complex64`,()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${e.dtype}.`);let t={input:e};return D.runKernel(Ma,t)}}),Nh=g({irfft_:function(e){let t=e.shape[e.shape.length-1],n=e.size/t,r;if(t<=2)r=Mh(I(e,[n,t]));else{let i=[n,2*(t-1)],a=I(dh(e),[n,t]),o=I(lp(e),[n,t]),s=ph(Pd(a,[0,1],[n,t-2]),1),c=B(ph(Pd(o,[0,1],[n,t-2]),1),H(-1)),l=Nd([a,s],1),u=Nd([o,c],1);r=Mh(I(Or(l,u),[i[0],i[1]]))}if(r=dh(r),e.rank===3&&e.shape[0]!==0){let t=r,n=e.shape[0];r=I(r,[n,r.shape[0]/n,r.shape[1]]),t.dispose()}return r}}),Ph=g({split_:function(e,t,n=0){let r={x:z(e,`x`,`split`)},i={numOrSizeSplits:t,axis:n};return D.runKernel(ss,r,i)}}),Fh=g({rfft_:function(e,t){O(e.dtype===`float32`,()=>`The dtype for rfft() must be real value but got ${e.dtype}`);let n=e.shape[e.shape.length-1],r=e.size/n,i;if(t!=null&&t<n){let r=e.shape.map(e=>0),a=e.shape.map(e=>e);a[e.shape.length-1]=t,i=Pd(e,r,a),n=t}else if(t!=null&&t>n){let r=e.shape.map(e=>e);r[e.shape.length-1]=t-n,i=Nd([e,Ru(r)],e.shape.length-1),n=t}else i=e;let a=un(i),o=jh(I(Or(i,a),[r,n])),s=Math.floor(n/2)+1,c=dh(o),l=lp(o),u=Ph(c,[s,n-s],c.shape.length-1),d=Ph(l,[s,n-s],l.shape.length-1),f=i.shape.slice();return f[i.shape.length-1]=s,I(Or(u[0],d[0]),f)}}),Ih=g({squaredDifference_:function(e,t){let n=z(e,`a`,`squaredDifference`),r=z(t,`b`,`squaredDifference`);[n,r]=Ac(n,r),R(n.shape,r.shape);let i={a:n,b:r};return D.runKernel(us,i,{})}}),Lh=g({squeeze_:function(e,t){let n=z(e,`x`,`squeeze`,`string_or_numeric`);return I(n,pc(n.shape,t).newShape)}}),Rh=g({stack_:function(e,t=0){let n=Mr(e,`tensors`,`stack`,`string_or_numeric`);O(n.length>=1,()=>`Pass at least one tensor to tf.stack`),n.length>0&&O(t<=n[0].rank,()=>`Axis must be <= rank of the tensor`);let r={axis:t};return D.runKernel(bo,n,r)}}),zh=g({stridedSlice_:function(e,t,n,r,i=0,a=0,o=0,s=0,c=0){let l={x:z(e,`x`,`stridedSlice`,`string_or_numeric`)},u={begin:t,end:n,strides:r,beginMask:i,endMask:a,ellipsisMask:o,newAxisMask:s,shrinkAxisMask:c};return D.runKernel(ps,l,u)}}),eg=g({tan_:function(e){let t={x:z(e,`x`,`tan`,`float32`)};return D.runKernel(`Tan`,t)}});function tg(e,t){zs(e);let n=Nr(e,t);if(n.length!==1)throw Error(`tensor1d() requires values to be a flat/TypedArray`);return fe(e,null,n,t)}function ng(e,t,n){if(zs(e),t!=null&&t.length!==2)throw Error(`tensor2d() requires shape to have two numbers`);let r=Nr(e,n);if(r.length!==2&&r.length!==1)throw Error(`tensor2d() requires values to be number[][] or flat/TypedArray`);if(r.length===1&&t==null)throw Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return fe(e,t,r,n)}function rg(e,t,n){if(zs(e),t!=null&&t.length!==3)throw Error(`tensor3d() requires shape to have three numbers`);let r=Nr(e,n);if(r.length!==3&&r.length!==1)throw Error(`tensor3d() requires values to be number[][][] or flat/TypedArray`);if(r.length===1&&t==null)throw Error("tensor3d() requires shape to be provided when `values` are a flat array");return fe(e,t,r,n)}function ig(e,t,n){if(zs(e),t!=null&&t.length!==4)throw Error(`tensor4d() requires shape to have four numbers`);let r=Nr(e,n);if(r.length!==4&&r.length!==1)throw Error(`tensor4d() requires values to be number[][][][] or flat/TypedArray`);if(r.length===1&&t==null)throw Error("tensor4d() requires shape to be provided when `values` are a flat array");return fe(e,t,r,n)}function ag(e,t,n){if(zs(e),t!=null&&t.length!==5)throw Error(`tensor5d() requires shape to have five numbers`);let r=Nr(e,n);if(r.length!==5&&r.length!==1)throw Error(`tensor5d() requires values to be number[][][][][] or flat/TypedArray`);if(r.length===1&&t==null)throw Error("tensor5d() requires shape to be provided when `values` are a flat array");return fe(e,t,r,n)}function og(e,t,n){if(zs(e),t!=null&&t.length!==6)throw Error(`tensor6d() requires shape to have six numbers`);let r=Nr(e,n);if(r.length!==6&&r.length!==1)throw Error(`tensor6d() requires values to be number[][][][][][] or flat/TypedArray`);if(r.length===1&&t==null)throw Error("tensor6d() requires shape to be provided when `values` are a flat array");return t||=r,fe(e,t,r,n)}var sg=g({tensorScatterUpdate_:function(e,t,n){let r=z(e,`tensor`,`tensorScatterupdate`),i=z(t,`indices`,`tensorScatterupdate`,`int32`),a=z(n,`updates`,`tensorScatterupdate`);if(Rt(a,i,r.shape),r.dtype!==a.dtype)throw Error(`tensor and updates must have the same dtype, instead they are ${r.dtype} and ${a.dtype}.`);let o={tensor:r,indices:i,updates:a};return D.runKernel(xs,o,{})}}),cg=g({topk_:function(e,t=1,n=!0){let r=z(e,`x`,`topk`);if(r.rank===0)throw Error(`topk() expects the input to be of rank 1 or higher`);let i=r.shape[r.shape.length-1];if(t<0)throw Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>i)throw Error(`'k' passed to topk() must be <= the last dimension (${i}) but got ${t}`);let a={x:r},o={k:t,sorted:n},[s,c]=D.runKernel(oe,a,o);return{values:s,indices:c}}}),lg=g({truncatedNormal_:function(e,t=0,n=1,r,i){if(Rs(e),r!=null&&r===`bool`)throw Error(`Unsupported data type $ { dtype }`);let a=new nh(t,n,r,!0,i),o=In(e,r);for(let e=0;e<o.values.length;e++)o.values[e]=a.nextValue();return o.toTensor()}}),ug=g({unique_:function(e,t=0){let n=z(e,`x`,`unique`,`string_or_numeric`);O(n.rank>0,()=>`The input tensor must be at least 1D`);let r={x:n},i={axis:t},[a,o]=D.runKernel(be,r,i);return{values:a,indices:o}}}),dg=g({unsortedSegmentSum_:function(e,t,n){let r=z(e,`x`,`unsortedSegmentSum`),i=z(t,`segmentIds`,`unsortedSegmentSum`,`int32`);O(bl(n),()=>`numSegments must be of dtype int`);let a={x:r,segmentIds:i},o={numSegments:n};return D.runKernel(Os,a,o)}}),fg=g({unstack_:function(e,t=0){let n=z(e,`x`,`unstack`,`string_or_numeric`);O(t>=-n.shape.length&&t<n.shape.length,()=>`Axis = ${t} is not in [-${n.shape.length}, ${n.shape.length})`);let r={value:n},i={axis:t};return D.runKernel(pe,r,i)}});function pg(e,t){return kp(e,t,`right`)}function mg(e,t=!0,n,r){return D.makeVariable(e,t,n,r)}function hg(e,t){let n=[];for(let e=0;e<t.length;e++)t[e]&&n.push(e);let r=In(e,`int32`),i=In([n.length,e.length],`int32`);for(let t=0;t<n.length;t++){let a=r.indexToLoc(n[t]),o=t*e.length;i.values.set(a,o)}return i.toTensor()}var gg=async function(e){let t=z(e,`condition`,`whereAsync`,`bool`),n=await t.data(),r=hg(t.shape,n);return e!==t&&t.dispose(),r},_g=async function(e,t,n){let r=z(e,`tensor`,`boolMask`),i=z(t,`mask`,`boolMask`,`bool`),a=n??0,o=i.rank,s=r.shape;O(o>0,()=>`mask cannot be scalar`),T(s.slice(a,a+o),i.shape,`mask's shape must match the first K dimensions of tensor's shape,`);let c=1;for(let e=a;e<a+o;e++)c*=s[e];let l=s.slice(0,a).concat([c],s.slice(a+o)),u=I(r,l),d=I(i,[-1]),f=await gg(d),p=Lh(f,[1]),m=op(u,p,a);return e!==r&&r.dispose(),t!==i&&i.dispose(),p.dispose(),u.dispose(),d.dispose(),f.dispose(),m},G=g({transpose_:function(e,t,n){let r=z(e,`x`,`transpose`);if(t??=r.shape.map((e,t)=>t).reverse(),O(r.rank===t.length,()=>`Error in transpose: rank of input ${r.rank} must match length of perm ${t}.`),t.forEach(e=>{O(e>=0&&e<r.rank,()=>`All entries in 'perm' must be between 0 and ${r.rank-1} but got ${t}`)}),r.rank<=1)return r.clone();let i={x:r},a={perm:t};return r.dtype===`complex64`?M(()=>{let e=dh(r),t=lp(r);return e=D.runKernel(Ts,{x:e},a),t=D.runKernel(Ts,{x:t},a),n&&(t=yp(t)),Or(e,t)}):D.runKernel(Ts,i,a)}}),vg=g({movingAverage_:function(e,t,n,r,i=!0){let a=z(e,`v`,`movingAverage`),o=z(t,`x`,`movingAverage`),s=z(n,`decay`,`movingAverage`);Rr(a,o),O(Fs(a.shape,o.shape),()=>`Shape mismatch in v and x`);let c=H(1),l=P(c,s),u=B(P(o,a),l);if(i){O(r!=null,()=>`When using zeroDebias: true, step is required.`);let e=z(r,`step`,`movingAverage`);u=m(u,P(c,nn(s,e)))}return k(a,u)}}),yg=g({scatterND_:function(e,t,n){Rs(n);let r=z(e,`indices`,`scatterND`,`int32`),i=z(t,`updates`,`scatterND`);Rt(i,r,n);let a={indices:r,updates:i},o={shape:n};return D.runKernel(kl,a,o)}}),bg=g({sparseToDense_:function(e,t,n,r=0){Rs(n);let i=z(e,`sparseIndices`,`sparseToDense`,`int32`),a=z(t,`sparseValues`,`sparseToDense`,`string_or_numeric`),o=z(r,`defaultValue`,`sparseToDense`,a.dtype);{if(i.dtype!==`int32`)throw Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${i.dtype}.`);if(i.rank>2)throw Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${i.shape}.`);let e=i.rank>0?i.shape[0]:1,t=i.rank>1?i.shape[1]:1;if(n.length!==t)throw Error(`outputShape has incorrect number of elements:, ${n.length}, should be: ${t}.`);let r=a.size;if(!(a.rank===0||a.rank===1&&r===e))throw Error(`sparseValues has incorrect shape ${a.shape}, should be [] or [${e}]`);if(a.dtype!==o.dtype)throw Error(`sparseValues.dtype must match defaultValues.dtype`)}let s={sparseIndices:i,sparseValues:a,defaultValue:o},c={outputShape:n};return D.runKernel(os,s,c)}}),xg=g({gatherND_:function(e,t){let n=z(t,`indices`,`gatherND`,`int32`),r={params:z(e,`x`,`gatherND`,`string_or_numeric`),indices:n};return D.runKernel(Oa,r)}}),Sg=g({dropout_:function(e,t,n,r){let i=z(e,`x`,`dropout`);if(O(i.dtype===`float32`,()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${i.dtype} tensor instead.`),O(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return e instanceof Et?i.clone():i;let a=function(e,t){if(t==null)return e.shape.slice();if(Fs(e.shape,t))return t;if(e.shape.length===t.length){let n=[];for(let r=0;r<e.shape.length;r++)t[r]==null&&e.shape[r]!=null?n.push(e.shape[r]):n.push(t[r]);return n}return t}(i,n),o=1-t,s=m(ap(k(ch(a,0,1,`float32`,r),o)),o);return B(i,s)}});function Cg(e){return Math.floor(2**Math.ceil(Math.log(e)/Math.log(2)))}function wg(e,t,n){let r=1-e%2,i=new Float32Array(e);for(let a=0;a<e;++a){let o=2*Math.PI*a/(e+r-1);i[a]=t-n*Math.cos(o)}return tg(i,`float32`)}var Tg=async function(e,t,n=1){let r=z(e,`predictions`,`inTopK`),i=z(t,`targets`,`inTopK`);O(r.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${r.rank}`),O(r.rank-1===i.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${r.rank} and targets rank ${i.rank}`),T(r.shape.slice(0,r.shape.length-1),i.shape,`predictions's shape should be align with the targets' shape, except the last dimension.`);let a=r.shape[r.shape.length-1];O(n>0&&n<=a,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${a}), but got ${n}`);let o=await r.data(),s=await i.data(),[c,l]=[o.length/a,a],u=Dt(`bool`,c);for(let e=0;e<c;e++){let t=e*l,r=o.subarray(t,t+l),i=[];for(let e=0;e<r.length;e++)i.push({value:r[e],index:e});i.sort((e,t)=>t.value-e.value),u[e]=0;for(let t=0;t<n;t++)if(i[t].index===s[e]){u[e]=1;break}}return e!==r&&r.dispose(),t!==i&&i.dispose(),ye(u,i.shape,`bool`)},Eg=g({conv2DBackpropFilter_:function(e,t,n,r,i,a=`NHWC`,o){let s=e;e.rank===3&&(s=I(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let c=t;c.rank===3&&(c=I(t,[1,t.shape[0],t.shape[1],t.shape[2]])),O(s.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${s.shape}.`),O(c.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${c.shape}.`),O(n.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${n}.`);let l=a===`NHWC`?s.shape[3]:s.shape[1],u=a===`NHWC`?c.shape[3]:c.shape[1];O(l===n[2],()=>`Error in conv2dDerFilter: depth of input ${l}) must match input depth in filter (${n[2]}.`),O(u===n[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${n[3]}).`),vn(`conv2dDerFilter`,i,o);let d={x:s,dy:c},f={strides:r,pad:i,dataFormat:a,dimRoundingMode:o,filterShape:n};return D.runKernel(je,d,f)}}),Dg=g({fusedConv2d_:function({x:e,filter:t,strides:n,pad:r,dataFormat:i=`NHWC`,dilations:a=[1,1],dimRoundingMode:o,bias:s,activation:c=`linear`,preluActivationWeights:l,leakyreluAlpha:u}){if(c||=`linear`,Ft(D.state.gradientDepth,c)===!1){O(i===`NHWC`,()=>`Error in fused conv2d: got dataFormat of ${i} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let d=ff(e,t,n,r,i,a,o);return s!=null&&(d=k(d,s)),Mt(d,c,l,u)}let d=z(e,`x`,`conv2d`,`float32`),f=z(t,`filter`,`conv2d`,`float32`),p=d,m=!1;d.rank===3&&(m=!0,p=I(d,[1,d.shape[0],d.shape[1],d.shape[2]])),O(p.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${p.rank}.`),O(f.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${f.rank}.`),vn(`fused conv2d`,r,o);let h=i===`NHWC`?p.shape[3]:p.shape[1];O(f.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${f.shape[2]}.`),O(Tn(n,a),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${n} and dilations '${a}'`);let g=yn(p.shape,f.shape,n,a,r,o),_,v;if(s!=null&&(_=z(s,`bias`,`fused conv2d`),[_]=Ac(_,d),i===`NHWC`?R(g.outShape,_.shape):(O(_.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${_.shape.length}.`),O(_.shape.length===0||_.shape[0]===g.outChannels||_.shape[0]===1,()=>`Error in fused conv2d: bias shape (${_.shape}) is not compatible with the number of output channels (${g.outChannels})`))),l!=null){let e=l.shape;if(O(e.length<=1||e.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${e.length}.`),e.length===1)O(e[0]===1||e[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${e}) is not compatible with the number of output channels (${g.outChannels}).`);else if(e.length===3)try{R(e,g.outShape)}catch{let t=`Error in fused conv2d: PReLU activation weights (${e}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(t)}v=z(l,`prelu weights`,`fused conv2d`)}let y=(e,t)=>{O(i===`NHWC`,()=>`Error in gradient of fused conv2D: got dataFormat of ${i} but only NHWC is currently supported.`);let[o,s,l,u]=t,d=Pt(e,l,c);O(ue(a),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${a}'`);let f=[mf(s.shape,d,o,n,r),Eg(s,d,o.shape,n,r)];if(u!=null){let e=Nt(u,d);f.push(e)}return f},b={x:p,filter:f,bias:_,preluActivationWeights:v},x={strides:n,pad:r,dataFormat:i,dilations:a,dimRoundingMode:o,activation:c,leakyreluAlpha:u};return s==null?Ie((e,t,n)=>{let r=D.runKernel(he,b,x);return n([t,e,r]),m&&(r=I(r,[r.shape[1],r.shape[2],r.shape[3]])),{value:r,gradFunc:y}})(p,f):Ie((e,t,n,r)=>{let i=D.runKernel(he,b,x);return r([t,e,i,n]),m&&(i=I(i,[i.shape[1],i.shape[2],i.shape[3]])),{value:i,gradFunc:y}})(p,f,_)}}),Og=g({depthwiseConv2dNativeBackpropFilter_:function(e,t,n,r,i,a=[1,1],o){let s=e;e.rank===3&&(s=I(e,[1,e.shape[0],e.shape[1],e.shape[2]]));let c=t;c.rank===3&&(c=I(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={x:s,dy:c},u={strides:r,pad:i,dimRoundingMode:o,dilations:a,filterShape:n};return D.runKernel(ia,l,u)}}),kg=g({depthwiseConv2dNativeBackpropInput_:function(e,t,n,r,i,a=[1,1],o){let s=t,c=!1;t.rank===3&&(c=!0,s=I(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={dy:s,filter:n},u={strides:r,pad:i,dimRoundingMode:o,dilations:a,inputShape:e},d=D.runKernel(aa,l,u);return c?I(d,[d.shape[1],d.shape[2],d.shape[3]]):d}}),Ag=g({fusedDepthwiseConv2d_:function({x:e,filter:t,strides:n,pad:r,dataFormat:i=`NHWC`,dilations:a=[1,1],dimRoundingMode:o,bias:s,activation:c=`linear`,preluActivationWeights:l,leakyreluAlpha:u}){if(Ft(D.state.gradientDepth,c)===!1){let d=Tf(e,t,n,r,i,a,o);return s!=null&&(d=k(d,s)),Mt(d,c,l,u)}let d=z(e,`x`,`depthwiseConv2d`,`float32`),f=z(t,`filter`,`depthwiseConv2d`,`float32`),p=d,m=!1;d.rank===3&&(m=!0,p=I(d,[1,d.shape[0],d.shape[1],d.shape[2]])),O(p.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${p.rank}.`),O(f.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${f.rank}.`),O(p.shape[3]===f.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${p.shape[3]}) must match the inChannels dimension in filter ${f.shape[2]}.`),a??=[1,1],O(Tn(n,a),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${n} and dilations '${a}'`),vn(`fused depthwiseConv2d`,r,o);let h=yn(p.shape,f.shape,n,a,r,o,!0),g,_;s!=null&&(g=z(s,`bias`,`fused conv2d`),[g]=Ac(g,d),R(h.outShape,g.shape)),l!=null&&(_=z(l,`prelu weights`,`fused depthwiseConv2d`));let v=(e,t)=>{O(ue(a),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${a}'`);let[i,s,l,u]=t,d=Pt(e,l,c),f=kg(s.shape,d,i,n,r,a,o),p=Og(s,d,i.shape,n,r,a,o);return u==null?[f,p]:[f,p,Nt(g,d)]},y={x:p,filter:f,bias:g,preluActivationWeights:_},b={strides:n,pad:r,dataFormat:i,dilations:a,dimRoundingMode:o,activation:c,leakyreluAlpha:u};return s==null?Ie((e,t,n)=>{let r=D.runKernel(ce,y,b);return n([t,e,r]),m&&(r=I(r,[r.shape[1],r.shape[2],r.shape[3]])),{value:r,gradFunc:v}})(p,f):Ie((e,t,n,r)=>{let i=D.runKernel(ce,y,b);return r([t,e,i,n]),m&&(i=I(i,[i.shape[1],i.shape[2],i.shape[3]])),{value:i,gradFunc:v}})(p,f,g)}}),jg=g({fusedMatMul_:function({a:e,b:t,transposeA:n=!1,transposeB:r=!1,bias:i,activation:a=`linear`,preluActivationWeights:o,leakyreluAlpha:s=.2}){if(Ft(D.state.gradientDepth,a)===!1){let c=W(e,t,n,r);return i!=null&&(c=k(c,i)),Mt(c,a,o,s)}let c=z(e,`a`,`fused matMul`),l=z(t,`b`,`fused matMul`);[c,l]=Ac(c,l);let u=n?c.shape[c.rank-2]:c.shape[c.rank-1],d=r?l.shape[l.rank-1]:l.shape[l.rank-2],f=n?c.shape[c.rank-1]:c.shape[c.rank-2],p=r?l.shape[l.rank-2]:l.shape[l.rank-1],m=c.shape.slice(0,-2),h=l.shape.slice(0,-2),g=L(m),_=L(h);O(u===d,()=>`Error in fused matMul: inner shapes (${u}) and (${d}) of Tensors with shapes ${c.shape} and ${l.shape} and transposeA=${n} and transposeB=${r} must match.`);let v=R(c.shape.slice(0,-2),l.shape.slice(0,-2)).concat([f,p]),y=n?I(c,[g,u,f]):I(c,[g,f,u]),b=r?I(l,[_,p,d]):I(l,[_,d,p]),x,S;i!=null&&(x=z(i,`bias`,`fused matMul`),[x]=Ac(x,c),R(v,x.shape)),o!=null&&(S=z(o,`prelu weights`,`fused matMul`));let C=(e,t)=>{let[o,s,c,l]=t,u=Pt(I(e,c.shape),c,a),d,f;if(!n&&!r?(d=W(u,s,!1,!0),f=W(o,u,!0,!1)):!n&&r?(d=W(u,s,!1,!1),f=W(u,o,!0,!1)):n&&!r?(d=W(s,u,!1,!0),f=W(o,u,!1,!1)):(d=W(s,u,!0,!0),f=W(u,o,!0,!0)),i!=null){let e=Nt(l,u);return[d,f,e]}return[d,f]},w={a:y,b,bias:x,preluActivationWeights:S},T={transposeA:n,transposeB:r,activation:a,leakyreluAlpha:s};return i==null?Ie((e,t,n)=>{let r=D.runKernel(js,w,T);return n([e,t,r]),{value:I(r,v),gradFunc:C}})(y,b):Ie((e,t,n,r)=>{let i=D.runKernel(js,w,T);return r([e,t,i,n]),{value:I(i,v),gradFunc:C}})(y,b,x)}}),Mg=e({conv2d:()=>Dg,depthwiseConv2d:()=>Ag,matMul:()=>jg}),Ng=g({hammingWindow_:function(e){return wg(e,.54,.46)}}),Pg=g({hannWindow_:function(e){return wg(e,.5,.5)}}),Fg=g({frame_:function(e,t,n,r=!1,i=0){let a=0,o=[];for(;a+t<=e.size;)o.push(Pd(e,a,t)),a+=n;if(r)for(;a<e.size;){let r=a+t-e.size,s=Nd([Pd(e,a,t-r),hn([r],i)]);o.push(s),a+=n}return o.length===0?ng([],[0,t]):I(Nd(o),[o.length,t])}}),Ig=g({stft_:function(e,t,n,r,i=Pg){r??=Cg(t);let a=Fg(e,t,n);return Fh(B(a,i(t)),r)}}),Lg=g({cropAndResize_:function(e,t,n,r,i=`bilinear`,a=0){let o=z(e,`image`,`cropAndResize`),s=z(t,`boxes`,`cropAndResize`,`float32`),c=z(n,`boxInd`,`cropAndResize`,`int32`),l=s.shape[0];O(o.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${o.rank}.`),O(s.rank===2&&s.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${l},4] but had shape ${s.shape}.`),O(c.rank===1&&c.shape[0]===l,()=>`Error in cropAndResize: boxInd must be have size [${l}] but had shape ${s.shape}.`),O(r.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${r.length}.`),O(r[0]>=1&&r[1]>=1,()=>`cropSize must be atleast [1,1], but was ${r}`),O(i===`bilinear`||i===`nearest`,()=>`method must be bilinear or nearest, but was ${i}`);let u={image:o,boxes:s,boxInd:c},d={method:i,extrapolationValue:a,cropSize:r};return D.runKernel(Dn,u,d)}}),Rg=g({flipLeftRight_:function(e){let t=z(e,`image`,`flipLeftRight`,`float32`);O(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let n={image:t};return D.runKernel(xa,n,{})}}),zg=g({grayscaleToRGB_:function(e){let t=z(e,`image`,`grayscaleToRGB`),n=t.rank-1,r=t.shape[n];O(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),O(r===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${r}.`);let i=Array(t.rank);return i.fill(1,0,n),i[n]=3,rp(t,i)}}),e_=g({rgbToGrayscale_:function(e){let t=z(e,`image`,`RGBToGrayscale`),n=t.rank-1,r=t.shape[n];O(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),O(r===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${r}.`);let i=t.dtype,a=E(t,`float32`),o=tg([.2989,.587,.114]),s;switch(t.rank){case 2:s=Mf(`ij,j->i`,a,o);break;case 3:s=Mf(`ijk,k->ij`,a,o);break;case 4:s=Mf(`ijkl,l->ijk`,a,o);break;case 5:s=Mf(`ijklm,m->ijkl`,a,o);break;case 6:s=Mf(`ijklmn,n->ijklm`,a,o);break;default:throw Error(`Not a valid tensor rank.`)}return s=tp(s,-1),E(s,i)}}),t_=g({rotateWithOffset_:function(e,t,n=0,r=.5){let i=z(e,`image`,`rotateWithOffset`,`float32`);O(i.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${i.rank}.`);let a={image:i},o={radians:t,fillValue:n,center:r};return D.runKernel(al,a,o)}});function n_(e,t,n,r,i,a){r??=.5,i??=-1/0,a??=0;let o=e.shape[0];return n=Math.min(n,o),O(0<=r&&r<=1,()=>`iouThreshold must be in [0, 1], but was '${r}'`),O(e.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${e.rank}'`),O(e.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${e.shape[1]}`),O(t.rank===1,()=>`scores must be a 1D tensor`),O(t.shape[0]===o,()=>`scores has incompatible shape with boxes. Expected ${o}, but was ${t.shape[0]}`),O(0<=a&&a<=1,()=>`softNmsSigma must be in [0, 1], but was '${a}'`),{maxOutputSize:n,iouThreshold:r,scoreThreshold:i,softNmsSigma:a}}var r_=g({nonMaxSuppression_:function(e,t,n,r=.5,i=-1/0){let a=z(e,`boxes`,`nonMaxSuppression`,`float32`),o=z(t,`scores`,`nonMaxSuppression`,`float32`),s=n_(a,o,n,r,i);n=s.maxOutputSize,r=s.iouThreshold,i=s.scoreThreshold;let c={maxOutputSize:n,iouThreshold:r,scoreThreshold:i};return D.runKernel(mo,{boxes:a,scores:o},c)}}),i_=g({nonMaxSuppressionWithScore_:function(e,t,n,r=.5,i=-1/0,a=0){let o=z(e,`boxes`,`nonMaxSuppression`),s=z(t,`scores`,`nonMaxSuppression`),c=n_(o,s,n,r,i,a);n=c.maxOutputSize,r=c.iouThreshold,i=c.scoreThreshold,a=c.softNmsSigma;let l={boxes:o,scores:s},u={maxOutputSize:n,iouThreshold:r,scoreThreshold:i,softNmsSigma:a},d=D.runKernel(go,l,u);return{selectedIndices:d[0],selectedScores:d[1]}}}),a_=g({nonMaxSuppressionPadded_:function(e,t,n,r=.5,i=-1/0,a=!1){let o=z(e,`boxes`,`nonMaxSuppression`),s=z(t,`scores`,`nonMaxSuppression`),c=n_(o,s,n,r,i,null),l=c.maxOutputSize,u=c.iouThreshold,d=c.scoreThreshold,f={boxes:o,scores:s},p={maxOutputSize:l,iouThreshold:u,scoreThreshold:d,padToMaxOutputSize:a},m=D.runKernel(ho,f,p);return{selectedIndices:m[0],validOutputs:m[1]}}}),o_=g({resizeBilinear_:function(e,t,n=!1,r=!1){let i=z(e,`images`,`resizeBilinear`);O(i.rank===3||i.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${i.rank}.`),O(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),O(r===!1||n===!1,()=>`Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.`);let a=i,o=!1;i.rank===3&&(o=!0,a=I(i,[1,i.shape[0],i.shape[1],i.shape[2]]));let[]=t,s={images:a},c={alignCorners:n,halfPixelCenters:r,size:t},l=D.runKernel(Io,s,c);return o?I(l,[l.shape[1],l.shape[2],l.shape[3]]):l}}),s_=g({resizeNearestNeighbor_:function(e,t,n=!1,r=!1){let i=z(e,`images`,`resizeNearestNeighbor`);O(i.rank===3||i.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${i.rank}.`),O(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),O(i.dtype===`float32`||i.dtype===`int32`,()=>"`images` must have `int32` or `float32` as dtype"),O(r===!1||n===!1,()=>`Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.`);let a=i,o=!1;i.rank===3&&(o=!0,a=I(i,[1,i.shape[0],i.shape[1],i.shape[2]]));let[]=t,s={images:a},c={alignCorners:n,halfPixelCenters:r,size:t},l=D.runKernel(Ro,s,c);return o?I(l,[l.shape[1],l.shape[2],l.shape[3]]):l}}),c_=g({threshold_:function(e,t=`binary`,n=!1,r=.5){let i=z(e,`image`,`threshold`),a=i.shape[0]*i.shape[1],o=B(tg([r]),255),s,c,l,u;if(O(i.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${i.rank}.`),O(i.shape[2]===3||i.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${i.shape[2]}.`),O(i.dtype===`int32`||i.dtype===`float32`,()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${i.dtype}.`),O(t===`otsu`||t===`binary`,()=>`Method must be binary or otsu, but was ${t}`),i.shape[2]===3){[s,c,l]=Ph(i,[1,1,1],-1);let e=B(s,.2989),t=B(c,.587),n=B(l,.114);u=k(k(e,t),n)}else u=e;t===`otsu`&&(o=function(e,t){let n=tg([-1]),r=tg([0]),i=tg([0]),a,o,s,c,l,u;for(let d=0;d<e.size-1;d++){a=Pd(e,0,d+1),o=Pd(e,d+1),l=m(j(a),t),u=m(j(o),t);let f=j(B(a,uh(0,a.size)));s=m(f,j(a));let p=hn(o.shape,a.size),h=k(uh(0,o.size),p),g=B(o,h);c=m(j(g),j(o));let _=P(s,c),v=P(s,c),y=B(l,u);i=B(B(y,_),v);let b=sp(i,r);r=kf(b,i,r),n=kf(b,tg([d]),n)}return n}(nf(E(vh(u),`int32`),ye([]),256),a));let d=n?mp(u,o):sp(u,o);return E(B(d,255),`int32`)}}),l_=g({transform_:function(e,t,n=`nearest`,r=`constant`,i=0,a){let o=z(e,`image`,`transform`,`float32`),s=z(t,`transforms`,`transform`,`float32`);O(o.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${o.rank}.`),O(s.rank===2&&(s.shape[0]===o.shape[0]||s.shape[0]===1)&&s.shape[1]===8,()=>`Error in transform: Input transform should be batch x 8 or 1 x 8`),O(a==null||a.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${a}.`);let c={image:o,transforms:s},l={interpolation:n,fillMode:r,fillValue:i,outputShape:a};return D.runKernel(ws,c,l)}}),u_=g({bandPart_:function(e,t,n){let r=z(e,`a`,`bandPart`);O(r.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${r.rank}.`);let i=r.shape,[a,o]=r.shape.slice(-2),s,c;typeof t==`number`?(O(t%1==0,()=>`bandPart(): numLower must be an integer, got ${t}.`),O(t<=a,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${a}).`),s=z(t<0?a:t,`numLower`,`bandPart`)):(O(t.dtype===`int32`,()=>`bandPart(): numLower's dtype must be an int32.`),s=kf(pp(t,0),a,Lp(t,a))),typeof n==`number`?(O(n%1==0,()=>`bandPart(): numUpper must be an integer, got ${n}.`),O(n<=o,()=>`bandPart(): numUpper (${n}) must not be greater than the number of columns (${o}).`),c=z(n<0?o:n,`numUpper`,`bandPart`)):(O(n.dtype===`int32`,()=>`bandPart(): numUpper's dtype must be an int32.`),c=kf(pp(n,0),o,Lp(n,o)));let l=I(uh(0,a,1,`int32`),[-1,1]),u=uh(0,o,1,`int32`),d=P(l,u),f=wp(mp(d,s),cp(d,yp(c))),p=Ru([a,o],r.dtype);return I(Rh(fg(I(r,[-1,a,o])).map(e=>kf(f,e,p))),i)}}),d_=g({gramSchmidt_:function(e){let t;if(Array.isArray(e)){t=!1,O(e!=null&&e.length>0,()=>`Gram-Schmidt process: input must not be null, undefined, or empty`);let n=e[0].shape[0];for(let t=1;t<e.length;++t)O(e[t].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${e[t].shape[0]} vs. ${n})`)}else t=!0,e=Ph(e,e.shape[0],0).map(e=>Lh(e,[0]));O(e.length<=e[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${e.length}) exceeds number of dimensions (${e[0].shape[0]}).`);let n=[],r=e;for(let t=0;t<e.length;++t)n.push(D.tidy(()=>{let e=r[t];if(t>0)for(let r=0;r<t;++r){let t=B(j(B(n[r],e)),n[r]);e=P(e,t)}return m(e,Rf(e,`euclidean`))}));return t?Rh(n,0):n}});function f_(e,t=!1){return D.tidy(()=>{O(e.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${e.shape.length}D Tensor.`);let n=e.shape[0],r=e.shape[1],i=ip(n),a=Pn(e),o=ng([[1]],[1,1]),s=Pn(o),c=n>=r?r:n;for(let e=0;e<c;++e){let t=a,c=s,l=i;[s,a,i]=D.tidy(()=>{let t=Pd(a,[e,e],[n-e,1]),c=Rf(t),l=Pd(a,[e,e],[1,1]),u=kf(sp(l,0),ng([[-1]]),ng([[1]])),d=P(l,B(u,c)),f=m(t,d);s=f.shape[0]===1?Pn(o):Nd([o,Pd(f,[1,0],[f.shape[0]-1,f.shape[1]])],0);let p=yp(m(W(u,d),c)),h=Pd(a,[e,0],[n-e,r]),g=B(p,s),_=G(s);if(e===0)a=P(h,W(g,W(_,h)));else{let t=P(h,W(g,W(_,h)));a=Nd([Pd(a,[0,0],[e,r]),t],0)}let v=G(g),y=Pd(i,[0,e],[n,i.shape[1]-e]);if(e===0)i=P(y,W(W(y,s),v));else{let t=P(y,W(W(y,s),v));i=Nd([Pd(i,[0,0],[n,e]),t],1)}return[s,a,i]}),or([t,c,l])}return!t&&n>r&&(i=Pd(i,[0,0],[n,r]),a=Pd(a,[0,0],[r,r])),[i,a]})}var p_=g({qr_:function(e,t=!1){if(O(e.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${e.rank}`),e.rank===2)return f_(e,t);{let n=e.shape.slice(0,e.shape.length-2).reduce((e,t)=>e*t),r=fg(I(e,[n,e.shape[e.shape.length-2],e.shape[e.shape.length-1]]),0),i=[],a=[];return r.forEach(e=>{let[n,r]=f_(e,t);i.push(n),a.push(r)}),[I(Rh(i,0),e.shape),I(Rh(a,0),e.shape)]}}}),m_;{let e=m_||={};e[e.NONE=0]=`NONE`,e[e.MEAN=1]=`MEAN`,e[e.SUM=2]=`SUM`,e[e.SUM_BY_NONZERO_WEIGHTS=3]=`SUM_BY_NONZERO_WEIGHTS`}var h_=g({computeWeightedLoss_:function(e,t,n=m_.SUM_BY_NONZERO_WEIGHTS){let r=z(e,`losses`,`computeWeightedLoss`),i=null;t!=null&&(i=z(t,`weights`,`computeWeightedLoss`));let a=i==null?r:B(r,i);if(n===m_.NONE)return a;if(n===m_.SUM)return j(a);if(n===m_.MEAN){if(i==null)return Pp(a);{let e=r.size/i.size,t=m(j(a),j(i));return e>1?m(t,H(e)):t}}if(n===m_.SUM_BY_NONZERO_WEIGHTS){if(i==null)return m(j(a),H(r.size));{let e=B(i,Fp(r.shape)),t=E(j(rm(e,H(0))),`float32`);return m(j(a),t)}}throw Error(`Unknown reduction: ${n}`)}}),g_=g({absoluteDifference_:function(e,t,n,r=m_.SUM_BY_NONZERO_WEIGHTS){let i=z(e,`labels`,`absoluteDifference`),a=z(t,`predictions`,`absoluteDifference`),o=null;return n!=null&&(o=z(n,`weights`,`absoluteDifference`)),T(i.shape,a.shape,`Error in absoluteDifference: `),h_(On(P(i,a)),o,r)}}),__=g({cosineDistance_:function(e,t,n,r,i=m_.SUM_BY_NONZERO_WEIGHTS){let a=z(e,`labels`,`cosineDistance`),o=z(t,`predictions`,`cosineDistance`),s=null;r!=null&&(s=z(r,`weights`,`cosineDistance`)),T(a.shape,o.shape,`Error in cosineDistance: `);let c=H(1);return h_(P(c,j(B(a,o),n,!0)),s,i)}}),v_=g({hingeLoss_:function(e,t,n,r=m_.SUM_BY_NONZERO_WEIGHTS){let i=z(e,`labels`,`hingeLoss`),a=z(t,`predictions`,`hingeLoss`),o=null;n!=null&&(o=z(n,`weights`,`hingeLoss`)),T(i.shape,a.shape,`Error in hingeLoss: `);let s=H(1);return i=P(B(H(2),i),s),h_(Dr(P(s,B(i,a))),o,r)}}),y_=g({huberLoss_:function(e,t,n,r=1,i=m_.SUM_BY_NONZERO_WEIGHTS){let a=z(e,`labels`,`huberLoss`),o=z(t,`predictions`,`huberLoss`),s=null;n!=null&&(s=z(n,`weights`,`huberLoss`)),T(a.shape,o.shape,`Error in huberLoss: `);let c=H(r),l=On(P(o,a)),d=Lp(l,c),f=P(l,d);return h_(k(B(H(.5),u(d)),B(c,f)),s,i)}}),b_=g({logLoss_:function(e,t,n,r=1e-7,i=m_.SUM_BY_NONZERO_WEIGHTS){let a=z(e,`labels`,`logLoss`),o=z(t,`predictions`,`logLoss`),s=null;n!=null&&(s=z(n,`weights`,`logLoss`)),T(a.shape,o.shape,`Error in logLoss: `);let c=H(1),l=H(r),u=yp(B(a,_p(k(o,l)))),d=B(P(c,a),_p(k(P(c,o),l)));return h_(P(u,d),s,i)}}),x_=g({meanSquaredError_:function(e,t,n,r=m_.SUM_BY_NONZERO_WEIGHTS){let i=z(e,`labels`,`meanSquaredError`),a=z(t,`predictions`,`meanSquaredError`),o=null;return n!=null&&(o=z(n,`weights`,`meanSquaredError`)),T(i.shape,a.shape,`Error in meanSquaredError: `),h_(Ih(i,a),o,r)}}),S_=g({sigmoidCrossEntropy_:function(e,t,n,r=0,i=m_.SUM_BY_NONZERO_WEIGHTS){let a=z(e,`multiClassLabels`,`sigmoidCrossEntropy`),o=z(t,`logits`,`sigmoidCrossEntropy`),s=null;if(n!=null&&(s=z(n,`weights`,`sigmoidCrossEntropy`)),T(a.shape,o.shape,`Error in sigmoidCrossEntropy: `),r>0){let e=H(r),t=H(1),n=H(.5);a=k(B(a,P(t,e)),B(n,e))}return h_(function(e,t){let n=z(e,`labels`,`sigmoidCrossEntropyWithLogits`),r=z(t,`logits`,`sigmoidCrossEntropyWithLogits`);T(n.shape,r.shape,`Error in sigmoidCrossEntropyWithLogits: `);let i=Dr(r),a=B(r,n),o=vp(ep(yp(On(r))));return k(P(i,a),o)}(a,o),s,i)}});function C_(e,t,n=-1){if(n===-1&&(n=t.rank-1),n!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${n}`);return Ie((e,t,r)=>{let i=Cp(t,[n],!0),a=P(E(t,`float32`),i);r([e,a]);let o=yp(B(a,e));return{value:j(o,[n]),gradFunc:(e,t)=>{let[r,i]=t,a=an(e.shape,[n]);return[B(I(e,a),P(E(r,`float32`),ep(i))),B(I(e,a),P(ep(i),E(r,`float32`)))]}}})(e,t)}var w_=g({softmaxCrossEntropy_:function(e,t,n,r=0,i=m_.SUM_BY_NONZERO_WEIGHTS){let a=z(e,`onehotLabels`,`softmaxCrossEntropy`),o=z(t,`logits`,`softmaxCrossEntropy`),s=null;if(n!=null&&(s=z(n,`weights`,`softmaxCrossEntropy`)),T(a.shape,o.shape,`Error in softmaxCrossEntropy: `),r>0){let e=H(r),t=H(1),n=H(a.shape[1]);a=k(B(a,P(t,e)),m(e,n))}return h_(C_(a,o),s,i)}}),T_=g({sparseFillEmptyRows_:function(e,t,n,r){let i=z(e,`indices`,`sparseFillEmptyRows`,`int32`),a=z(t,`values`,`sparseFillEmptyRows`),o=z(n,`denseShape`,`sparseFillEmptyRows`,`int32`),s=z(r,`defaultValue`,`sparseFillEmptyRows`,a.dtype);if(i.rank!==2)throw Error(`Indices should be Tensor2D but received shape
        ${i.shape}`);if(a.rank!==1)throw Error(`Values should be Tensor1D but received shape ${a.shape}`);if(o.rank!==1)throw Error(`Dense shape should be Tensor1D but received shape ${o.shape}`);if(s.rank!==0)throw Error(`Default value should be a scalar but received shape ${s.shape}`);let c={indices:i,values:a,denseShape:o,defaultValue:s},l=D.runKernel(ns,c);return{outputIndices:l[0],outputValues:l[1],emptyRowIndicator:l[2],reverseIndexMap:l[3]}}}),E_=g({sparseReshape_:function(e,t,n){let r=z(e,`inputIndices`,`sparseReshape`,`int32`),i=z(t,`inputShape`,`sparseReshape`,`int32`),a=z(n,`newShape`,`sparseReshape`,`int32`);if(r.rank!==2)throw Error(`Input indices should be Tensor2D but received shape
        ${r.shape}`);if(i.rank!==1)throw Error(`Input shape should be Tensor1D but received shape ${i.shape}`);if(a.rank!==1)throw Error(`New shape should be Tensor1D but received shape ${a.shape}`);let o={inputIndices:r,inputShape:i,newShape:a},s=D.runKernel(rs,o);return{outputIndices:s[0],outputShape:s[1]}}}),D_=g({sparseSegmentMean_:function(e,t,n){let r=z(e,`data`,`sparseSegmentMean`),i=z(t,`indices`,`sparseSegmentMean`,`int32`),a=z(n,`segmentIds`,`sparseSegmentMean`,`int32`);if(r.rank<1)throw Error(`Data should be at least 1 dimensional but received scalar`);if(i.rank!==1)throw Error(`Indices should be Tensor1D but received shape
          ${i.shape}`);if(a.rank!==1)throw Error(`Segment ids should be Tensor1D but received shape
          ${a.shape}`);let o={data:r,indices:i,segmentIds:a};return D.runKernel(is,o)}}),O_=g({sparseSegmentSum_:function(e,t,n){let r=z(e,`data`,`sparseSegmentSum`),i=z(t,`indices`,`sparseSegmentSum`,`int32`),a=z(n,`segmentIds`,`sparseSegmentSum`,`int32`);if(r.rank<1)throw Error(`Data should be at least 1 dimensional but received scalar`);if(i.rank!==1)throw Error(`Indices should be Tensor1D but received shape
         ${i.shape}`);if(a.rank!==1)throw Error(`Segment ids should be Tensor1D but received shape
         ${a.shape}`);let o={data:r,indices:i,segmentIds:a};return D.runKernel(as,o)}}),k_=g({stringNGrams_:function(e,t,n,r,i,a,o,s){let c=z(e,`data`,`stringNGrams`,`string`);if(c.dtype!==`string`)throw Error(`Data must be of datatype string`);if(c.shape.length!==1)throw Error(`Data must be a vector, saw: ${c.shape}`);let l=z(t,`dataSplits`,`stringNGrams`);if(l.dtype!==`int32`)throw Error(`Data splits must be of datatype int32`);let u={separator:n,nGramWidths:r,leftPad:i,rightPad:a,padWidth:o,preserveShortSequences:s},d={data:c,dataSplits:l},f=D.runKernel(ms,d,u);return{nGrams:f[0],nGramsSplits:f[1]}}}),A_=g({stringSplit_:function(e,t,n=!0){let r=z(e,`input`,`stringSplit`,`string`),i=z(t,`delimiter`,`stringSplit`,`string`);if(r.rank!==1)throw Error(`Input should be Tensor1D but received shape ${r.shape}`);if(i.rank!==0)throw Error(`Delimiter should be a scalar but received shape ${i.shape}`);let a={skipEmpty:n},o={input:r,delimiter:i},s=D.runKernel(hs,o,a);return{indices:s[0],values:s[1],shape:s[2]}}}),j_=g({stringToHashBucketFast_:function(e,t){let n=z(e,`input`,`stringToHashBucketFast`,`string`),r={numBuckets:t};if(t<=0)throw Error(`Number of buckets must be at least 1`);let i={input:n};return D.runKernel(gs,i,r)}}),M_=g({staticRegexReplace_:function(e,t,n,r=!0){let i=z(e,`input`,`staticRegexReplace`,`string`),a={pattern:t,rewrite:n,replaceGlobal:r};return D.runKernel(ds,{x:i},a)}}),N_={fft:jh,ifft:Mh,rfft:Fh,irfft:Nh},P_={hammingWindow:Ng,hannWindow:Pg,frame:Fg,stft:Ig},F_={flipLeftRight:Rg,grayscaleToRGB:zg,resizeNearestNeighbor:s_,resizeBilinear:o_,rgbToGrayscale:e_,rotateWithOffset:t_,cropAndResize:Lg,nonMaxSuppression:r_,nonMaxSuppressionAsync:async function(e,t,n,r=.5,i=-1/0){let a=z(e,`boxes`,`nonMaxSuppressionAsync`),o=z(t,`scores`,`nonMaxSuppressionAsync`),s=n_(a,o,n,r,i);n=s.maxOutputSize,r=s.iouThreshold,i=s.scoreThreshold;let c=await Promise.all([a.data(),o.data()]),l=c[0],u=c[1],{selectedIndices:d}=wu(l,u,n,r,i);return a!==e&&a.dispose(),o!==t&&o.dispose(),tg(d,`int32`)},nonMaxSuppressionWithScore:i_,nonMaxSuppressionWithScoreAsync:async function(e,t,n,r=.5,i=-1/0,a=0){let o=z(e,`boxes`,`nonMaxSuppressionAsync`),s=z(t,`scores`,`nonMaxSuppressionAsync`),c=n_(o,s,n,r,i,a);n=c.maxOutputSize,r=c.iouThreshold,i=c.scoreThreshold,a=c.softNmsSigma;let l=await Promise.all([o.data(),s.data()]),u=l[0],d=l[1],{selectedIndices:f,selectedScores:p}=id(u,d,n,r,i,a);return o!==e&&o.dispose(),s!==t&&s.dispose(),{selectedIndices:tg(f,`int32`),selectedScores:tg(p)}},nonMaxSuppressionPadded:a_,nonMaxSuppressionPaddedAsync:async function(e,t,n,r=.5,i=-1/0,a=!1){let o=z(e,`boxes`,`nonMaxSuppressionAsync`),s=z(t,`scores`,`nonMaxSuppressionAsync`),c=n_(o,s,n,r,i,null),l=c.maxOutputSize,u=c.iouThreshold,d=c.scoreThreshold,[f,p]=await Promise.all([o.data(),s.data()]),{selectedIndices:m,validOutputs:h}=Du(f,p,l,u,d,a);return o!==e&&o.dispose(),s!==t&&s.dispose(),{selectedIndices:tg(m,`int32`),validOutputs:H(h,`int32`)}},threshold:c_,transform:l_},I_={bandPart:u_,gramSchmidt:d_,qr:p_},L_={absoluteDifference:g_,computeWeightedLoss:h_,cosineDistance:__,hingeLoss:v_,huberLoss:y_,logLoss:b_,meanSquaredError:x_,sigmoidCrossEntropy:S_,softmaxCrossEntropy:w_},R_={sparseFillEmptyRows:T_,sparseReshape:E_,sparseSegmentMean:D_,sparseSegmentSum:O_},z_={stringNGrams:k_,stringSplit:A_,stringToHashBucketFast:j_,staticRegexReplace:M_},e1=`model`,t1=`.json`,n1=`.weights.bin`;function r1(e){return new Promise(e=>setTimeout(e)).then(e)}var i1=class e{constructor(t){if(!A().getBool(`IS_BROWSER`))throw Error(`browserDownloads() cannot proceed because the current environment is not a browser.`);t.startsWith(e.URL_SCHEME)&&(t=t.slice(e.URL_SCHEME.length)),(t==null||t.length===0)&&(t=e1),this.modelJsonFileName=t+t1,this.weightDataFileName=t+n1}async save(e){if(typeof document>`u`)throw Error("Browser downloads are not supported in this environment since `document` is not present");let t=wr.join(e.weightData),n=window.URL.createObjectURL(new Blob([t],{type:`application/octet-stream`}));if(e.modelTopology instanceof ArrayBuffer)throw Error(`BrowserDownloads.save() does not support saving model topology in binary formats yet.`);{let t=[{paths:[`./`+this.weightDataFileName],weights:e.weightSpecs}],r=tr(e,t),i=window.URL.createObjectURL(new Blob([JSON.stringify(r)],{type:`application/json`})),a=this.modelJsonAnchor==null?document.createElement(`a`):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=i,await r1(()=>a.dispatchEvent(new MouseEvent(`click`))),e.weightData!=null){let e=this.weightDataAnchor==null?document.createElement(`a`):this.weightDataAnchor;e.download=this.weightDataFileName,e.href=n,await r1(()=>e.dispatchEvent(new MouseEvent(`click`)))}return{modelArtifactsInfo:er(e)}}}};i1.URL_SCHEME=`downloads://`;var a1=class{constructor(e){if(e==null||e.length<1)throw Error(`When calling browserFiles, at least 1 file is required, but received ${e}`);this.jsonFile=e[0],this.weightsFiles=e.slice(1)}async load(){return new Promise((e,t)=>{let n=new FileReader;n.onload=n=>{let r=JSON.parse(n.target.result),i=r.modelTopology;i==null?t(Error(`modelTopology field is missing from file ${this.jsonFile.name}`)):r.weightsManifest==null?t(Error(`weightManifest field is missing from file ${this.jsonFile.name}`)):this.weightsFiles.length===0?e({modelTopology:i}):e(Tl(r,e=>this.loadWeights(e)))},n.onerror=e=>t(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),n.readAsText(this.jsonFile)})}loadWeights(e){let t=[],n=[];for(let r of e)t.push(...r.weights),n.push(...r.paths);let r=this.checkManifestAndWeightFiles(e),i=n.map(e=>this.loadWeightsFile(e,r[e]));return Promise.all(i).then(e=>[t,e])}loadWeightsFile(e,t){return new Promise((n,r)=>{let i=new FileReader;i.onload=e=>{n(e.target.result)},i.onerror=t=>r(`Failed to weights data from file of path '${e}'.`),i.readAsArrayBuffer(t)})}checkManifestAndWeightFiles(e){let t=[],n=this.weightsFiles.map(e=>Ls(e.name)),r={};for(let i of e)i.paths.forEach(e=>{let i=Ls(e);if(t.indexOf(i)!==-1)throw Error(`Duplicate file basename found in weights manifest: '${i}'`);if(t.push(i),n.indexOf(i)===-1)throw Error(`Weight file with basename '${i}' is not provided.`);r[e]=this.weightsFiles[n.indexOf(i)]});if(t.length!==this.weightsFiles.length)throw Error(`Mismatch in the number of files in weights manifest (${t.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return r}};cl.registerSaveRouter(e=>A().getBool(`IS_BROWSER`)&&!Array.isArray(e)&&e.startsWith(i1.URL_SCHEME)?o1(e.slice(i1.URL_SCHEME.length)):null);function o1(e=`model`){return new i1(e)}function s1(e){return new a1(e)}function c1(e,t,n,r){(function(e){O(e!=null&&Array.isArray(e)&&e.length>0,()=>`promises must be a none empty array`)})(e),n??=0,r??=1,function(e,t){O(e>=0&&e<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${e}`),O(t>=0&&t<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${t}`),O(t>=e,()=>`startFraction must be no more than endFraction, but got startFraction ${e} and endFraction ${t}`)}(n,r);let i=0;return Promise.all(e.map(a=>(a.then(a=>(t(n+ ++i/e.length*(r-n)),a)),a)))}async function l1(e,t){t??={};let n=t.fetchFunc==null?A().platform.fetch:t.fetchFunc,r=e.map(e=>n(e,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(r):await c1(r,t.onProgress,0,.5)).map(e=>e.arrayBuffer());return t.onProgress==null?await Promise.all(i):await c1(i,t.onProgress,.5,1)}async function u1(e,t=``,n,r){return d1(e=>l1(e,{requestInit:r}))(e,t,n)}function d1(e){return async(t,n=``,r)=>{let i=t.map(()=>!1),a={},o=r==null?[]:r.map(()=>!1),s=[];if(t.forEach((e,t)=>{let n=0;e.weights.forEach(e=>{let c=`quantization`in e?e.quantization.dtype:e.dtype,l=Tr[c]*L(e.shape),u=()=>{i[t]=!0,a[t]??(a[t]=[]),a[t].push({manifestEntry:e,groupOffset:n,sizeBytes:l})};r==null?u():r.forEach((t,n)=>{t===e.name&&(u(),o[n]=!0)}),s.push(e.name),n+=l})}),!o.every(e=>e)){let e=r.filter((e,t)=>!o[t]);throw Error(`Could not find weights in manifest with names: ${e.join(`, `)}. 
Manifest JSON has weights with names: ${s.join(`, `)}.`)}let c=i.reduce((e,t,n)=>(t&&e.push(n),e),[]),l=[];c.forEach(e=>{t[e].paths.forEach(e=>{let t=n+(n.endsWith(`/`)?``:`/`)+e;l.push(t)})});let u=await e(l),d={},f=0;return c.forEach(e=>{let n=t[e].paths.length,r=new wr(u.slice(f,f+n));a[e].forEach(e=>{let t=r.slice(e.groupOffset,e.groupOffset+e.sizeBytes),n=ul(t,[e.manifestEntry]);for(let e in n)d[e]=n[e]}),f+=n}),d}}var f1=`application/octet-stream`,p1=`application/json`,m1=class{constructor(e,t){if(this.DEFAULT_METHOD=`POST`,t??={},this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc==null?this.fetch=A().platform.fetch:(O(typeof t.fetchFunc==`function`,()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc),O(e!=null&&e.length>0,()=>`URL path for http must not be null, undefined or empty.`),Array.isArray(e)&&O(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw Error(`requestInit is expected to have no pre-existing body, but has one.`);this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw Error(`BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.`);let t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;let n=[{paths:[`./model.weights.bin`],weights:e.weightSpecs}],r=tr(e,n);if(t.body.append(`model.json`,new Blob([JSON.stringify(r)],{type:p1}),`model.json`),e.weightData!=null){let n=wr.join(e.weightData);t.body.append(`model.weights.bin`,new Blob([n],{type:f1}),`model.weights.bin`)}let i=await this.fetch(this.path,t);if(i.ok)return{modelArtifactsInfo:er(e),responses:[i]};throw Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${i.status}.`)}async loadModelJSON(){let e=await this.fetch(this.path,this.requestInit),t;if(!e.ok)throw Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);try{t=await e.json()}catch{let e=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(`.pb`)?e+=` Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.`:e+=` Please make sure the server is serving valid JSON for this request.`,Error(e)}let n=t.modelTopology,r=t.weightsManifest;if(n==null&&r==null)throw Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let e=await this.loadModelJSON();return Tl(e,e=>this.loadWeights(e))}async loadStream(){let e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),n=nr(e.weightsManifest);return Object.assign(Object.assign({},e),{weightSpecs:n,getWeightStream:()=>function(e,t){var n;let r=t.fetchFunc==null?A().platform.fetch:t.fetchFunc,i=0,a;return(n=t.onProgress)==null||n.call(t,0),new ReadableStream({pull:async n=>{for(var o;i<e.length;){a||=(await r(e[i],t.requestInit,{isBinary:!0})).body.getReader();let{done:s,value:c}=await a.read();if(s)i++,a=void 0,(o=t.onProgress)==null||o.call(t,i/e.length);else{n.enqueue(c);return}}n.close()}})}(t,this.loadOptions)})}async getWeightUrls(e){let[t,n]=function(e){let t=e.lastIndexOf(`/`),n=e.lastIndexOf(`?`),r=e.substring(0,t),i=n>t?e.substring(n):``;return[r+`/`,i]}(Array.isArray(this.path)?this.path[1]:this.path),r=this.weightPathPrefix||t,i=[],a=[];for(let t of e)for(let e of t.paths)this.weightUrlConverter==null?i.push(r+e+n):a.push(this.weightUrlConverter(e));return this.weightUrlConverter&&i.push(...await Promise.all(a)),i}async loadWeights(e){let t=await this.getWeightUrls(e);return[nr(e),await l1(t,this.loadOptions)]}};m1.URL_SCHEME_REGEX=/^https?:\/\//;function h1(e){return e.match(m1.URL_SCHEME_REGEX)!=null}var g1=(e,t)=>typeof fetch>`u`&&(t==null||t.fetchFunc==null)?null:(Array.isArray(e)?e.every(e=>h1(e)):h1(e))?_1(e,t):null;cl.registerSaveRouter(g1),cl.registerLoadRouter(g1);function _1(e,t){return new m1(e,t)}function v1(e,t){return _1(e,t)}var y1=class{constructor(e){this.modelArtifacts=e}load(){return this.modelArtifacts}},b1=class{constructor(e){this.saveHandler=e}save(e){return this.saveHandler(e)}},x1=class{constructor(e){e.load&&(this.load=()=>Promise.resolve(e.load())),e.save&&(this.save=t=>Promise.resolve(e.save(t)))}};function S1(e,t,n,r){return new x1(C1(...arguments))}function C1(e,t,n,r){return arguments.length===1?e.modelTopology!=null||e.weightSpecs!=null?new y1(e):(console.warn(`Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release.`),new y1({modelTopology:e})):(console.warn(`Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release.`),new y1({modelTopology:e,weightSpecs:t,weightData:n,trainingConfig:r}))}function w1(e){return new b1(e)}function T1(e){return new b1(e)}var E1=e({CompositeArrayBuffer:()=>wr,browserFiles:()=>s1,browserHTTPRequest:()=>v1,concatenateArrayBuffers:()=>pl,copyModel:()=>Rn,decodeWeights:()=>ul,decodeWeightsStream:()=>tn,encodeWeights:()=>_l,fromMemory:()=>S1,fromMemorySync:()=>C1,getLoadHandlers:()=>nd,getModelArtifactsForJSON:()=>Tl,getModelArtifactsForJSONSync:()=>o,getModelArtifactsInfoForJSON:()=>er,getSaveHandlers:()=>jr,getWeightSpecs:()=>nr,http:()=>_1,isHTTPScheme:()=>h1,listModels:()=>zn,loadWeights:()=>u1,moveModel:()=>S,registerLoadRouter:()=>Me,registerSaveRouter:()=>sl,removeModel:()=>Cr,weightsLoaderFactory:()=>d1,withSaveHandler:()=>w1,withSaveHandlerSync:()=>T1}),D1=g({confusionMatrix_:function(e,t,n){let r=z(e,`labels`,`confusionMatrix`),i=z(t,`predictions`,`confusionMatrix`);O(n==null||n>0&&Number.isInteger(n),()=>`If provided, numClasses must be a positive integer, but got ${n}`),O(r.rank===1,()=>`Expected the rank of labels to be 1, but got ${r.rank}`),O(i.rank===1,()=>`Expected the rank of predictions to be 1, but got ${i.rank}`),O(r.shape[0]===i.shape[0],()=>`Mismatch in the number of examples: ${r.shape[0]} vs. ${i.shape[0]}. Labels and predictions should have the same number of elements.`),O(n>0&&Number.isInteger(n),()=>`numClasses is required to be a positive integer, but got ${n}`);let a=im(E(r,`int32`),n),o=im(E(i,`int32`),n),s=W(G(a),o);return E(s,`int32`)}}),O1=e({confusionMatrix:()=>D1}),k1=e({draw:()=>I1,fromPixels:()=>L1,fromPixelsAsync:()=>N1,toPixels:()=>F1}),A1,j1=!1;function M1(e,t=3){if(t>4)throw Error(`Cannot construct Tensor with more than 4 channels from pixels.`);if(e==null)throw Error(`pixels passed to tf.browser.fromPixels() can not be null`);let n=!1,r=!1,i=!1,a=!1,o=!1,s=!1;if(e.data instanceof Uint8Array)n=!0;else if(typeof ImageData<`u`&&e instanceof ImageData)r=!0;else if(typeof HTMLVideoElement<`u`&&e instanceof HTMLVideoElement)i=!0;else if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement)a=!0;else if(e.getContext!=null)o=!0;else if(typeof ImageBitmap<`u`&&e instanceof ImageBitmap)s=!0;else throw Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${e.constructor.name}`);if(si(`FromPixels`,D.backendName)!=null){let n={pixels:e},r={numChannels:t};return D.runKernel(wa,n,r)}let[c,l]=i?[e.videoWidth,e.videoHeight]:[e.width,e.height],u,d;if(o)u=e.getContext(`2d`).getImageData(0,0,c,l).data;else if(r||n)u=e.data;else if(a||i||s){if(A1==null){if(typeof document>`u`){if(typeof OffscreenCanvas<`u`&&typeof OffscreenCanvasRenderingContext2D<`u`)A1=new OffscreenCanvas(1,1).getContext(`2d`);else throw Error(`Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.`)}else A1=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0})}A1.canvas.width=c,A1.canvas.height=l,A1.drawImage(e,0,0,c,l),u=A1.getImageData(0,0,c,l).data}if(t===4)d=new Int32Array(u);else{let e=c*l;d=new Int32Array(e*t);for(let n=0;n<e;n++)for(let e=0;e<t;++e)d[n*t+e]=u[n*4+e]}return rg(d,[l,c,t],`int32`)}async function N1(e,t=3){let n=null;if(A().getBool(`WRAP_TO_IMAGEBITMAP`)&&typeof window<`u`&&typeof ImageBitmap<`u`&&window.hasOwnProperty(`createImageBitmap`)&&!(e instanceof ImageBitmap)&&e!=null&&e.width!==0&&e.height!==0&&!(e!=null&&e.data instanceof Uint8Array)){let t;try{t=await createImageBitmap(e,{premultiplyAlpha:`none`})}catch{t=null}n=t!=null&&t.width===e.width&&t.height===e.height?t:e}else n=e;return M1(n,t)}function P1(e){if(e.rank!==2&&e.rank!==3)throw Error(`toPixels only supports rank 2 or 3 tensors, got rank ${e.rank}.`);let t=e.rank===2?1:e.shape[2];if(t>4||t===2)throw Error(`toPixels only supports depth of size 1, 3 or 4 but got ${t}`);if(e.dtype!==`float32`&&e.dtype!==`int32`)throw Error(`Unsupported type for toPixels: ${e.dtype}. Please use float32 or int32 tensors.`)}async function F1(e,t){let n=z(e,`img`,`toPixels`);if(!(e instanceof Et)){let e=n;n=E(e,`int32`),e.dispose()}P1(n);let[r,i]=n.shape.slice(0,2),a=n.rank===2?1:n.shape[2],o=await n.data(),s=n.dtype===`float32`?255:1,c=new Uint8ClampedArray(i*r*4);for(let e=0;e<r*i;++e){let t=[0,0,0,255];for(let r=0;r<a;r++){let i=o[e*a+r];if(n.dtype===`float32`){if(i<0||i>1)throw Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${i}.`)}else if(n.dtype===`int32`&&(i<0||i>255))throw Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${i}.`);a===1?(t[0]=i*s,t[1]=i*s,t[2]=i*s):t[r]=i*s}let r=e*4;c[r+0]=Math.round(t[0]),c[r+1]=Math.round(t[1]),c[r+2]=Math.round(t[2]),c[r+3]=Math.round(t[3])}if(t!=null){j1||si(`Draw`,D.backendName)!=null&&(console.warn(`tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead.`),j1=!0),t.width=i,t.height=r;let e=t.getContext(`2d`),n=new ImageData(c,i,r);e.putImageData(n,0,0)}return n!==e&&n.dispose(),c}function I1(e,t,n){let r=z(e,`img`,`draw`);if(!(e instanceof Et)){let e=r;r=E(e,`int32`),e.dispose()}P1(r),function(e){let t=e?.alpha||1;if(t>1||t<0)throw Error(`Alpha value ${t} is suppoed to be in range [0 - 1].`)}(n?.imageOptions);let i={image:r},a={canvas:t,options:n};D.runKernel(ua,i,a)}var L1=g({fromPixels_:M1}),R1=`4.22.0`,z1=class{static sgd(e){return new St(e)}static momentum(e,t,n=!1){return new xt(e,t,n)}static rmsprop(e,t=.9,n=0,r=null,i=!1){return new bt(e,t,n,r,i)}static adam(e=.001,t=.9,n=.999,r=null){return new wt(e,t,n,r)}static adadelta(e=.001,t=.95,n=null){return new xe(e,t,n)}static adamax(e=.002,t=.9,n=.999,r=null,i=0){return new se(e,t,n,r,i)}static adagrad(e,t=.1){return new Tt(e,t)}},e0=z1,t0=typeof requestAnimationFrame<`u`?requestAnimationFrame:typeof setImmediate<`u`?setImmediate:e=>e();function n0(){return new Promise(e=>t0(()=>e()))}var r0=e({nonMaxSuppressionV3Impl:()=>wu,nonMaxSuppressionV4Impl:()=>Du,nonMaxSuppressionV5Impl:()=>id,whereImpl:()=>hg}),i0={kernelName:`Abs`,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(e,zt(E(n,`float32`),-1))}}},a0={kernelName:hi,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>{let t=u(E(n,`float32`)),r=en(P(H(1),t));return yp(m(e,r))}}}},o0={kernelName:gi,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>{let t=en(P(u(E(n,`float32`)),1));return m(e,t)}}}},s0={kernelName:`Add`,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t,i=R(n.shape,r.shape);return{a:()=>{let t=e,r=mn(n.shape,i);return r.length>0&&(t=j(t,r)),I(t,n.shape)},b:()=>{let t=e,n=mn(r.shape,i);return n.length>0&&(t=j(t,n)),I(t,r.shape)}}}},c0={kernelName:vi,saveAllInputs:!0,gradFunc:(e,t)=>{let n={};return t.forEach((t,r)=>{n[r]=()=>e.clone()}),n}},l0={kernelName:xi,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>un(n)}}},u0={kernelName:Si,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>un(n)}}},d0={kernelName:ne,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>m(e,en(P(H(1),u(E(n,`float32`)))))}}},f0={kernelName:wi,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>{let t=en(k(H(1),u(E(n,`float32`))));return m(e,t)}}}},p0={kernelName:ge,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t,i=R(n.shape,r.shape);return{a:()=>{let t=k(u(n),u(r)),a=B(e,m(r,t)),o=mn(n.shape,i);return o.length>0&&(a=j(a,o)),I(a,n.shape)},b:()=>{let t=k(u(n),u(r)),a=yp(B(e,m(n,t))),o=mn(r.shape,i);return o.length>0&&(a=j(a,o)),I(a,r.shape)}}}},m0={kernelName:Ti,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>m(e,k(u(E(n,`float32`)),1))}}},h0={kernelName:le,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>m(e,P(H(1),u(E(n,`float32`))))}}},g0=g({avgPool3dGrad_:function(e,t,n,r,i,a){let o=z(e,`dy`,`avgPool3dGrad`),s=z(t,`input`,`avgPool3dGrad`),c=o,l=s,u=!1;s.rank===4&&(u=!0,c=I(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]]),l=I(s,[1,s.shape[0],s.shape[1],s.shape[2],s.shape[3]])),O(c.rank===5,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${c.rank}.`),O(l.rank===5,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${l.rank}.`),vn(`avgPool3dGrad`,i,a);let d={dy:c,input:l},f={filterSize:n,strides:r,pad:i,dimRoundingMode:a},m=D.runKernel(p,d,f);return u?I(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}}),_0={kernelName:ki,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{filterSize:i,strides:a,pad:o,dimRoundingMode:s}=n;return{x:()=>g0(e,r,i,a,o,s)}}},v0=g({avgPoolGrad_:function(e,t,n,r,i){let a=z(e,`dy`,`avgPoolGrad`),o=z(t,`input`,`avgPoolGrad`);O(o.rank===a.rank,()=>`Rank of input (${o.rank}) does not match rank of dy (${a.rank})`);let s=o,c=a,l=!1;o.rank===3&&(l=!0,s=I(o,[1,o.shape[0],o.shape[1],o.shape[2]]),c=I(a,[1,a.shape[0],a.shape[1],a.shape[2]])),O(c.rank===4,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${c.rank}.`),O(s.rank===4,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${s.rank}.`);let u={dy:c,input:s},d={filterSize:n,strides:r,pad:i},f=D.runKernel(ji,u,d);return l?I(f,[f.shape[1],f.shape[2],f.shape[3]]):f}}),y0={kernelName:Oi,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{filterSize:i,strides:a,pad:o}=n;return{x:()=>v0(e,r,i,a,o)}}},b0={kernelName:Mi,inputsToSave:[`a`,`b`],gradFunc:(e,t,n)=>{let[r,i]=t,{transposeA:a,transposeB:o}=n;return!a&&!o?{a:()=>W(e,i,!1,!0),b:()=>W(r,e,!0,!1)}:!a&&o?{a:()=>W(e,i,!1,!1),b:()=>W(e,r,!0,!1)}:a&&!o?{a:()=>W(i,e,!1,!0),b:()=>W(r,e,!1,!1)}:{a:()=>W(i,e,!0,!0),b:()=>W(e,r,!0,!0)}}},x0={kernelName:Ni,gradFunc:(e,t,n)=>{let{blockShape:r,crops:i}=n;return{x:()=>fm(e,r,i)}}},S0={kernelName:Li,gradFunc:(e,t,n)=>{let r=n.inputShape,i=n.shape,a=Array.from(i);for(let e=r.length-1;e>=0;e--)if(r[e]===i[e])a[e]=1;else if(r[e]!==1)throw Error(`broadcastTo(): [${r}] cannot be broadcast to [${i}].`);let o=[];for(let e=0;e<a.length;e++)a[e]>1&&o.push(e);return{x:()=>j(e,o,!0)}}},C0={kernelName:Ri,gradFunc:e=>({x:()=>e.clone()})},w0={kernelName:zi,gradFunc:e=>({x:()=>un(e)})},T0={kernelName:x,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{clipValueMin:i,clipValueMax:a}=n;return{x:()=>kf(wp(cp(r,i),mp(r,a)),e,un(e))}}},E0={kernelName:ze,inputsToSave:[`x`],gradFunc:i0.gradFunc},D0={kernelName:As,saveAllInputs:!0,gradFunc:(e,t,n)=>{let r=t.map(e=>e.shape),{axis:i}=n,a=V(i,t[0].shape)[0];return Ph(e,r.map(e=>e[a]),a).map(e=>()=>e)}},O0={kernelName:Ar,inputsToSave:[`x`,`filter`],gradFunc:(e,t,n)=>{let[r,i]=t,{dilations:a,strides:o,pad:s,dataFormat:c}=n;return O(ue(a),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${a}'`),{x:()=>mf(r.shape,e,i,o,s,c),filter:()=>Eg(r,e,i.shape,o,s,c)}}},k0={kernelName:Ct,inputsToSave:[`dy`,`filter`],gradFunc:(e,t,n)=>{let[r,i]=t,{strides:a,pad:o,dataFormat:s,dimRoundingMode:c}=n;return{dy:()=>ff(e,i,a,o,s,1,c),filter:()=>Eg(e,r,i.shape,a,o,s,c)}}},A0=g({conv3DBackpropFilter_:function(e,t,n,r,i){let a=e;e.rank===4&&(a=I(e,[1,e.shape[0],e.shape[1],e.shape[2],e.shape[3]]));let o=t;o.rank===4&&(o=I(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]])),O(a.rank===5,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${a.shape}.`),O(o.rank===5,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${o.shape}.`),O(n.length===5,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${n}.`),O(a.shape[4]===n[3],()=>`Error in conv3dDerFilter: depth of input ${a.shape[4]}) must match input depth in filter (${n[3]}.`),O(o.shape[4]===n[4],()=>`Error in conv3dDerFilter: depth of dy (${o.shape[4]}) must match output depth for filter (${n[4]}).`);let s={x:a,dy:o},c={strides:r,pad:i,filterShape:n};return D.runKernel(sc,s,c)}}),j0={kernelName:Su,inputsToSave:[`x`,`filter`],gradFunc:(e,t,n)=>{let{dilations:r,strides:i,pad:a}=n;O(ue(r),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${r}'`);let[o,s]=t;return{x:()=>_f(o.shape,e,s,i,a),filter:()=>A0(o,e,s.shape,i,a)}}},M0={kernelName:`Cos`,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(yp(wh(E(n,`float32`))),e)}}},N0={kernelName:tl,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(Th(E(n,`float32`)),e)}}},P0={kernelName:ea,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{axis:i,exclusive:a,reverse:o}=n;return{x:()=>{let t=on([i],r.rank),n=Sf(e,i,a,!o);return t!=null&&(n=G(n,t)),n}}}},F0={kernelName:ra,inputsToSave:[`x`,`filter`],gradFunc:(e,t,n)=>{let{dilations:r,strides:i,pad:a,dimRoundingMode:o}=n,s=r??[1,1];O(ue(s),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[c,l]=t;return O(c.rank===4,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${c.rank}.`),O(l.rank===4,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${l.rank}.`),O(c.shape[3]===l.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${c.shape[3]}) must match the inChannels dimension in filter ${l.shape[2]}.`),O(Tn(i,s),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${i} and dilations '${s}'.`),vn(`depthwiseConv2d`,a,o),{x:()=>kg(c.shape,e,l,i,a,s,o),filter:()=>Og(c,e,l.shape,i,a,s,o)}}},I0={kernelName:sa,inputsToSave:[`x`,`filter`],gradFunc:(e,t,n)=>{let[r,i]=t,a={x:r,filter:i,dy:e},o={x:r,filter:i,dy:e};return{x:()=>D.runKernel(la,a,n),filter:()=>D.runKernel(ca,o,n)}}},L0={kernelName:`Elu`,outputsToSave:[!0],gradFunc:(e,t)=>{let[n]=t,r={dy:e,y:n};return{x:()=>D.runKernel(pa,r)}}},R0={kernelName:`Erf`,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t,r=B(ep(yp(u(n))),2/Math.sqrt(Math.PI));return{x:()=>B(e,r)}}},z0={kernelName:`Exp`,outputsToSave:[!0],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(e,n)}}},ev={kernelName:_a,inputsToSave:[`input`],gradFunc:(e,t)=>{let[n]=t;return{input:()=>I(e,n.shape)}}},tv={kernelName:va,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(e,ep(n))}}},nv={kernelName:Sa,gradFunc:e=>({x:()=>un(e)})},rv={kernelName:te,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t,i=R(n.shape,r.shape);return{a:()=>{let t=m(e,E(r,`float32`)),a=mn(n.shape,i);return a.length>0?I(j(t,a),n.shape):t},b:()=>{let t=B(e,E(n,`float32`)),a=mn(r.shape,i);a.length>0&&(t=I(j(t,a),r.shape));let o=u(r);return yp(m(t,E(o,`float32`)))}}}},iv={kernelName:Ta,inputsToSave:[`x`,`mean`,`variance`,`scale`],gradFunc:(e,t,n)=>{let{varianceEpsilon:r}=n,[i,a,o,s]=t,c=s??H(1),l=mn(a.shape,i.shape),u=[];if(a.rank===1){for(let e=0;e<i.shape.length-1;++e)u.push(i.shape[e]);u.push(1)}let d=P(i,a),f=B(e,c),p=yh(k(o,H(r))),m=B(B(B(p,p),p),H(-.5));return{x:()=>a.rank===1?I(B(B(e,rp(I(p,[1,1,1,a.shape[0]]),u)),c),i.shape):I(B(B(e,p),c),i.shape),mean:()=>{let e=B(B(p,H(-1)),f);return a.rank===1&&(e=j(e,l)),I(e,a.shape)},variance:()=>{let e=B(B(m,d),f);return a.rank===1&&(e=j(e,l)),I(e,a.shape)},scale:()=>{let t=B(d,p),n=B(e,t);return a.rank===1&&(n=j(n,l)),I(n,a.shape)},offset:()=>{let t=e;return a.rank===1&&(t=j(t,l)),I(t,a.shape)}}}},av={kernelName:ka,inputsToSave:[`x`,`indices`],gradFunc:(e,t,n)=>{let[r,i]=t,{axis:a,batchDims:o}=n,s=V(a,r.shape)[0],c=(e,t,n)=>()=>{let r=e.shape,i=t.size,o=r.slice(0,s),c=o.length,l=r.slice(a,r.length).slice(1),u=l.length,d=ov(0,c),f=ov(c+1,c+1+u),p=sv([o,[i],l]),m=I(n,p),h=I(t,[i]),g=sv([[c],d,f]),_=dg(G(m,g),h,e.shape[s]),v=cn(g);return _=G(_,v)};if(o===1){let t=r.shape[0],n=r.split(t,0);return{x:()=>Rh(n.map((t,n)=>c(t,i.slice(n,1),e.slice(n,1))())).reshape(r.shape),indices:()=>i}}return{x:c(r,i,e),indices:()=>i}}};function ov(e,t){let n=[];for(let r=e;r<t;++r)n.push(r);return n}function sv(e){let t=[];for(let n=0;n<e.length;++n)for(let r=0;r<e[n].length;++r)t.push(e[n][r]);return t}var cv={kernelName:ja,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t;return{a:()=>un(n),b:()=>un(r)}}},lv={kernelName:Na,gradFunc:e=>({x:()=>E(e,`float32`)})},uv={kernelName:Ce,gradFunc:e=>({x:()=>un(e)})},dv={kernelName:Ia,gradFunc:e=>({x:()=>un(e)})},fv={kernelName:La,gradFunc:e=>({x:()=>un(e)})},pv={kernelName:b,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{alpha:i}=n,a=sp(r,0);return{x:()=>kf(a,e,B(e,i))}}},mv={kernelName:Ae,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>m(e,k(n,1))}}},hv={kernelName:`Log`,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>m(e,E(n,`float32`))}}},gv={kernelName:Lc,inputsToSave:[],outputsToSave:[!0],gradFunc:(e,t,n)=>{let[r]=t,{axis:i}=n;return{logits:()=>{let t=ep(r);return P(e,B(j(e,i,!0),t))}}}},_v=g({localResponseNormalizationBackprop_:function(e,t,n,r=5,i=1,a=1,o=.5){let s={x:e,y:t,dy:n},c={depthRadius:r,bias:i,alpha:a,beta:o};return D.runKernel(za,s,c)}}),vv={kernelName:`LRN`,inputsToSave:[`x`],outputsToSave:[!0],gradFunc:(e,t,n)=>{let[r,i]=t,{depthRadius:a,bias:o,alpha:s,beta:c}=n;return{x:()=>_v(r,i,e,a,o,s,c)}}};function yv(e,t,n,r){return t.rank<n.rank&&(t=I(t,an(t.shape,r))),e.rank<n.rank&&(e=I(e,an(e.shape,r))),{x:()=>B(e,E(Of(n,t),e.dtype))}}var bv={kernelName:`Max`,inputsToSave:[`x`],outputsToSave:[!0],gradFunc:(e,t,n)=>{let{reductionIndices:r}=n,i=t[0],a=yv(e,t[1],i,V(r,i.shape));return{x:()=>a.x()}}},xv={kernelName:ao,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t;return{a:()=>B(e,E(cp(n,r),`float32`)),b:()=>B(e,E(pp(n,r),`float32`))}}},Sv=g({maxPool3dGrad_:function(e,t,n,r,i,a,o){let s=z(e,`dy`,`maxPool3dGrad`),c=z(t,`input`,`maxPool3dGrad`),l=z(n,`output`,`maxPool3dGrad`),u=s,d=c,f=l,p=!1;c.rank===4&&(p=!0,u=I(s,[1,s.shape[0],s.shape[1],s.shape[2],s.shape[3]]),d=I(c,[1,c.shape[0],c.shape[1],c.shape[2],c.shape[3]]),f=I(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]])),O(u.rank===5,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${u.rank}.`),O(d.rank===5,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${d.rank}.`),O(f.rank===5,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${f.rank}.`),vn(`maxPool3dGrad`,a,o);let m={dy:u,input:d,output:f},h={filterSize:r,strides:i,pad:a,dimRoundingMode:o},g=D.runKernel(no,m,h);return p?I(g,[g.shape[1],g.shape[2],g.shape[3],g.shape[4]]):g}}),Cv={kernelName:to,inputsToSave:[`x`],outputsToSave:[!0],gradFunc:(e,t,n)=>{let[r,i]=t,{filterSize:a,strides:o,pad:s,dimRoundingMode:c}=n;return{x:()=>Sv(e,r,i,a,o,s,c)}}},wv=g({maxPoolGrad_:function(e,t,n,r,i,a,o){let s=z(e,`dy`,`maxPoolGrad`),c=z(t,`input`,`maxPoolGrad`),l=z(n,`output`,`maxPoolGrad`);O(c.rank===s.rank,()=>`Rank of input (${c.rank}) does not match rank of dy (${s.rank})`),O(s.rank===4,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${s.rank}.`),O(c.rank===4,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${c.rank}.`),vn(`maxPoolGrad`,a,o);let u={dy:s,input:c,output:l},d={filterSize:r,strides:i,pad:a,dimRoundingMode:o};return D.runKernel(ro,u,d)}}),Tv={kernelName:eo,inputsToSave:[`x`],outputsToSave:[!0],gradFunc:(e,t,n)=>{let[r,i]=t,{filterSize:a,strides:o,pad:s}=n;return{x:()=>wv(e,r,i,a,o,s)}}},Ev={kernelName:oo,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{axis:i}=n,a=V(i,r.shape),o=Ea(r.shape,a)[1],s=L(o);return{x:()=>{let t=r.shape.slice();a.forEach(e=>{t[e]=1});let n=I(e,t);return m(B(n,Fp(r.shape,`float32`)),s)}}}},Dv={kernelName:`Min`,inputsToSave:[`x`],outputsToSave:[!0],gradFunc:(e,t,n)=>{let{axis:r}=n,[i,a]=t,o=yv(e,a,i,V(r,i.shape));return{x:()=>o.x()}}},Ov={kernelName:co,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t;return{a:()=>B(e,E(mp(n,r),`float32`)),b:()=>B(e,E(sp(n,r),`float32`))}}},kv={kernelName:lo,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let r=t[0],{paddings:i}=n,a=i.map(e=>e[0]);return{x:()=>Pd(e,a,r.shape)}}},Av={kernelName:`Mod`,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t,i=R(n.shape,r.shape);return{a:()=>{let t=mn(n.shape,i);return t.length>0?I(j(e,t),n.shape):e},b:()=>{let t=B(e,yp(ap(m(n,r)))),a=mn(r.shape,i);return a.length>0?I(j(t,a),r.shape):t}}}},jv={kernelName:fo,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t,i=R(n.shape,r.shape);return{a:()=>{let t=B(e,E(r,`float32`)),a=mn(n.shape,i);return a.length>0?I(j(t,a),n.shape):t},b:()=>{let t=B(e,E(n,`float32`)),a=mn(r.shape,i);return a.length>0?I(j(t,a),r.shape):t}}}},Mv={kernelName:`Neg`,gradFunc:e=>({x:()=>yp(e)})},Nv={kernelName:vo,inputsToSave:[`indices`],gradFunc:(e,t)=>{let n=t[0];return{indices:()=>Ru(n.shape,`float32`)}}},Pv={kernelName:yo,gradFunc:e=>({x:()=>un(e)})},Fv={kernelName:bo,saveAllInputs:!0,gradFunc:(e,t,n)=>{let{axis:r}=n;return fg(e,r).map(e=>()=>e)}},Iv={kernelName:xo,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let r=t[0],{paddings:i}=n,a=i.map(e=>e[0]);return{x:()=>Pd(e,a,r.shape)}}},Lv={kernelName:`Pow`,inputsToSave:[`a`,`b`],outputsToSave:[!0],gradFunc:(e,t)=>{let[n,r,i]=t,a=n,o=r,s=R(a.shape,o.shape);return{a:()=>{let t=E(o,`float32`),n=B(e,B(t,nn(a,P(t,H(1))))),r=mn(a.shape,s);return r.length>0&&(n=j(n,r)),I(n,a.shape)},b:()=>{let t=kf(sp(a,0),_p(a),un(a)),n=B(e,B(i,t)),r=mn(o.shape,s);return r.length>0&&(n=j(n,r)),I(n,o.shape)}}}},Rv={kernelName:wo,inputsToSave:[`x`,`alpha`],gradFunc:(e,t)=>{let[n,r]=t,i=sp(n,0);return{x:()=>kf(i,e,B(e,r)),alpha:()=>{let t=kf(i,un(e),B(e,n)),a=mn(r.shape,e.shape);return a.length>0&&(t=j(t,a)),I(t,r.shape)}}}},zv={kernelName:To,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{axis:i}=n,a=[];return a=i==null?r.shape.map((e,t)=>t):typeof i==`number`?[i]:i,{x:()=>function(e,t,n){let r=e.shape.length,i=r-n.length,a=on(n,r),o=e;a!=null&&(o=G(e,a));let s=o.shape.slice(),c=s.splice(r-n.length,n.length).reduce((e,t)=>e*t,1);s.push(c);let l=function(e,t,n){let r=e.shape.slice();r[n]=1;let i=I(t,r),a=xf(e,n,!0,!1),o=xf(e,n,!0,!0),s=B(a,o);return B(i,s)}(o.reshape(s),t,i);if(l=l.reshape(o.shape),a!=null){let e=cn(a);l=G(l,e)}return l}(r,e,a)}}},ey={kernelName:jo,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t,i=R(n.shape,r.shape);return{a:()=>{let t=m(e,E(r,`float32`)),a=mn(n.shape,i);return a.length>0?I(j(t,a),n.shape):t},b:()=>{let t=B(e,E(n,`float32`)),a=mn(r.shape,i);a.length>0&&(t=I(j(t,a),r.shape));let o=u(r);return yp(m(t,E(o,`float32`)))}}}},ty={kernelName:Mo,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>m(e,yp(u(n)))}}},ny={kernelName:Po,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t,r=B(mp(n,6),zt(n));return{x:()=>B(e,E(r,`float32`))}}},ry={kernelName:No,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(e,E(zt(n),`float32`))}}},iy={kernelName:Fo,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>I(e,n.shape)}}},ay={kernelName:Io,inputsToSave:[`images`],gradFunc:(e,t,n)=>{let[r]=t,i={dy:e,images:r};return{images:()=>D.runKernel(Lo,i,n)}}},oy={kernelName:Ro,inputsToSave:[`images`],gradFunc:(e,t,n)=>{let[r]=t,i={dy:e,images:r};return{images:()=>D.runKernel(zo,i,n)}}},sy={kernelName:C,gradFunc:(e,t,n)=>{let{dims:r}=n,i=V(r,e.shape);return{x:()=>ph(e,i)}}},cy={kernelName:wc,gradFunc:e=>({x:()=>un(e)})},ly={kernelName:Sc,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>yp(m(e,B(nn(n,1.5),2)))}}},uy={kernelName:Da,inputsToSave:[`condition`],gradFunc:(e,t)=>{let[n]=t;return{condition:()=>E(un(n),`float32`),t:()=>B(e,E(n,e.dtype)),e:()=>B(e,E(Tp(n),e.dtype))}}},dy={kernelName:Fn,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>{let t=sp(n,H(0)),r=H(Ee),i=H(Di);return kf(t,B(e,i),B(B(e,r),ep(E(n,`float32`))))}}}},fy={kernelName:nl,outputsToSave:[!0],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(e,B(n,P(H(1),n)))}}},py={kernelName:Ca,gradFunc:e=>({x:()=>un(e)})},my={kernelName:`Sin`,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(yf(E(n,`float32`)),e)}}},hy={kernelName:Ai,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(bf(E(n,`float32`)),e)}}},gy={kernelName:kn,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{begin:i,size:a}=n,o=r.shape,[s,c]=ht(r,i,a),l=[];for(let t=0;t<e.rank;t++)l.push([s[t],o[t]-s[t]-c[t]]);return{x:()=>sm(e,l)}}},_y={kernelName:s,outputsToSave:[!0],gradFunc:(e,t,n)=>{let[r]=t,{dim:i}=n,a=B(e,r);return{logits:()=>P(a,B(j(a,[i],!0),r))}}},vy={kernelName:es,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(e,gn(n))}}},yy={kernelName:ts,gradFunc:(e,t,n)=>{let{blockShape:r,paddings:i}=n;return{x:()=>Ld(e,r,i)}}},by={kernelName:ss,gradFunc:(e,t,n)=>{let{axis:r}=n;return{x:()=>Nd(e,r)}}},xy=[i0,a0,o0,s0,c0,l0,u0,d0,f0,p0,m0,h0,_0,y0,b0,x0,S0,C0,w0,T0,E0,D0,k0,O0,j0,M0,N0,P0,F0,I0,ey,L0,R0,z0,ev,tv,rv,nv,iv,av,cv,lv,uv,dv,fv,pv,mv,hv,gv,vv,bv,bv,xv,Cv,Tv,Ev,Dv,Ov,kv,Av,jv,Mv,Nv,Pv,Fv,Iv,Iv,Lv,Rv,zv,ty,ny,ry,iy,ay,oy,sy,cy,ly,uy,dy,fy,py,my,hy,gy,_y,vy,yy,yy,by,by,{kernelName:cs,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>m(e,B(en(E(n,`float32`)),2))}}},{kernelName:us,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t,i=H(2);return{a:()=>B(e,B(i,P(n,r))),b:()=>B(e,B(i,P(r,n)))}}},{kernelName:ls,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(e,B(E(n,`float32`),2))}}},{kernelName:fs,gradFunc:e=>({x:()=>un(e)})},{kernelName:`Sub`,inputsToSave:[`a`,`b`],gradFunc:(e,t)=>{let[n,r]=t,i=R(n.shape,r.shape);return{a:()=>{let t=e,r=mn(n.shape,i);return r.length>0&&(t=j(t,r)),I(t,n.shape)},b:()=>{let t=e,n=mn(r.shape,i);return n.length>0&&(t=j(t,n)),I(yp(t),r.shape)}}}},{kernelName:`Sum`,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,i=r.shape.slice(),{axis:a}=n;V(a,r.shape).forEach(e=>{i[e]=1});let o=I(e,i),s=B(o,Fp(r.shape,`float32`));return{x:()=>s}}},{kernelName:`Tan`,inputsToSave:[`x`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>m(e,u(yf(n)))}}},{kernelName:bs,outputsToSave:[!0],gradFunc:(e,t)=>{let[n]=t;return{x:()=>B(P(H(1),u(n)),e)}}},{kernelName:Ss,inputsToSave:[`x`],gradFunc:(e,t,n)=>{let[r]=t,{reps:i}=n;return{x:()=>{let t=un(r);if(r.rank===1)for(let n=0;n<i[0];++n)t=k(t,Pd(e,[n*r.shape[0]],[r.shape[0]]));else if(r.rank===2)for(let n=0;n<i[0];++n)for(let a=0;a<i[1];++a)t=k(t,Pd(e,[n*r.shape[0],a*r.shape[1]],[r.shape[0],r.shape[1]]));else if(r.rank===3)for(let n=0;n<i[0];++n)for(let a=0;a<i[1];++a)for(let o=0;o<i[2];++o)t=k(t,Pd(e,[n*r.shape[0],a*r.shape[1],o*r.shape[2]],[r.shape[0],r.shape[1],r.shape[2]]));else if(r.rank===4)for(let n=0;n<i[0];++n)for(let a=0;a<i[1];++a)for(let o=0;o<i[2];++o)for(let s=0;s<i[3];++s)t=k(t,Pd(e,[n*r.shape[0],a*r.shape[1],o*r.shape[2],s*r.shape[3]],[r.shape[0],r.shape[1],r.shape[2],r.shape[3]]));else throw Error(`Gradient for tile operation is not implemented for rank-${r.rank} tensors yet.`);return t}}}},{kernelName:Ts,gradFunc:(e,t,n)=>{let{perm:r}=n,i=cn(r);return{x:()=>G(e,i)}}},{kernelName:pe,gradFunc:(e,t,n)=>{let{axis:r}=n;return{value:()=>Rh(e,r)}}},{kernelName:Os,inputsToSave:[`segmentIds`],gradFunc:(e,t)=>{let[n]=t;return{x:()=>function(e,t){let n=op(e,yl(t,un(t))),r=cp(t,H(0,`int32`)),i=n.rank-r.rank;for(let e=0;e<i;++e)r=tp(r,e+1);r=wp(r,Fp(n.shape,`bool`));let a=un(n);return kf(r,n,a)}(e,n)}}},{kernelName:_,gradFunc:e=>({x:()=>un(e)})}];for(let e of xy)li(e);F().prototype.abs=function(){return this.throwIfDisposed(),On(this)},F().prototype.acos=function(){return this.throwIfDisposed(),yd(this)},F().prototype.acosh=function(){return this.throwIfDisposed(),bd(this)},F().prototype.add=function(e){return this.throwIfDisposed(),k(this,e)},F().prototype.all=function(e,t){return this.throwIfDisposed(),Sd(this,e,t)},F().prototype.any=function(e,t){return this.throwIfDisposed(),Cd(this,e,t)},F().prototype.argMax=function(e){return this.throwIfDisposed(),wd(this,e)},F().prototype.argMin=function(e){return this.throwIfDisposed(),Td(this,e)},F().prototype.asScalar=function(){return this.throwIfDisposed(),O(this.size===1,()=>`The array must have only 1 element.`),I(this,[])},F().prototype.asType=function(e){return this.throwIfDisposed(),E(this,e)},F().prototype.as1D=function(){return this.throwIfDisposed(),I(this,[this.size])},F().prototype.as2D=function(e,t){return this.throwIfDisposed(),I(this,[e,t])},F().prototype.as3D=function(e,t,n){return this.throwIfDisposed(),I(this,[e,t,n])},F().prototype.as4D=function(e,t,n,r){return this.throwIfDisposed(),I(this,[e,t,n,r])},F().prototype.as5D=function(e,t,n,r,i){return this.throwIfDisposed(),I(this,[e,t,n,r,i])},F().prototype.asin=function(){return this.throwIfDisposed(),Ed(this)},F().prototype.asinh=function(){return this.throwIfDisposed(),Dd(this)},F().prototype.atan=function(){return this.throwIfDisposed(),Od(this)},F().prototype.atan2=function(e){return this.throwIfDisposed(),kd(this,e)},F().prototype.atanh=function(){return this.throwIfDisposed(),Ad(this)},F().prototype.avgPool=function(e,t,n,r){return this.throwIfDisposed(),jd(this,e,t,n,r)},F().prototype.batchToSpaceND=function(e,t){return this.throwIfDisposed(),Ld(this,e,t)},F().prototype.batchNorm=function(e,t,n,r,i){return this.throwIfDisposed(),Rd(this,e,t,n,r,i)},F().prototype.broadcastTo=function(e){return this.throwIfDisposed(),Au(this,e)},F().prototype.cast=function(e){return this.throwIfDisposed(),E(this,e)},F().prototype.ceil=function(){return this.throwIfDisposed(),of(this)},F().prototype.clipByValue=function(e,t){return this.throwIfDisposed(),sf(this,e,t)},F().prototype.concat=function(e,t){return this.throwIfDisposed(),e instanceof Et&&(e=[e]),Nd([this,...e],t)},F().prototype.conv1d=function(e,t,n,r,i,a){return this.throwIfDisposed(),pf(this,e,t,n,r,i,a)},F().prototype.conv2dTranspose=function(e,t,n,r,i){return this.throwIfDisposed(),hf(this,e,t,n,r,i)},F().prototype.conv2d=function(e,t,n,r,i,a){return this.throwIfDisposed(),ff(this,e,t,n,r,i,a)},F().prototype.cos=function(){return this.throwIfDisposed(),yf(this)},F().prototype.cosh=function(){return this.throwIfDisposed(),bf(this)},F().prototype.cumprod=function(e,t,n){return this.throwIfDisposed(),xf(this,e,t,n)},F().prototype.cumsum=function(e,t,n){return this.throwIfDisposed(),Sf(this,e,t,n)},F().prototype.depthToSpace=function(e,t){return this.throwIfDisposed(),wf(this,e,t)},F().prototype.depthwiseConv2d=function(e,t,n,r,i,a){return this.throwIfDisposed(),Tf(this,e,t,n,r,i,a)},F().prototype.dilation2d=function(e,t,n,r,i){return this.throwIfDisposed(),Df(this,e,t,n,r,i)},F().prototype.divNoNan=function(e){return this.throwIfDisposed(),Af(this,e)},F().prototype.div=function(e){return this.throwIfDisposed(),m(this,e)},F().prototype.dot=function(e){return this.throwIfDisposed(),jf(this,e)},F().prototype.elu=function(){return this.throwIfDisposed(),ln(this)},F().prototype.equal=function(e){return this.throwIfDisposed(),Of(this,e)},F().prototype.erf=function(){return this.throwIfDisposed(),Pf(this)},F().prototype.euclideanNorm=function(e,t){return this.throwIfDisposed(),zf(this,e,t)},F().prototype.exp=function(){return this.throwIfDisposed(),ep(this)},F().prototype.expandDims=function(e){return this.throwIfDisposed(),tp(this,e)},F().prototype.expm1=function(){return this.throwIfDisposed(),np(this)},F().prototype.fft=function(){return this.throwIfDisposed(),jh(this)},F().prototype.flatten=function(){return this.throwIfDisposed(),I(this,[this.size])},F().prototype.floor=function(){return this.throwIfDisposed(),ap(this)},F().prototype.floorDiv=function(e){return this.throwIfDisposed(),jn(this,e)},F().prototype.gather=function(e,t,n){return this.throwIfDisposed(),op(this,e,t,n)},F().prototype.greaterEqual=function(e){return this.throwIfDisposed(),cp(this,e)},F().prototype.greater=function(e){return this.throwIfDisposed(),sp(this,e)},F().prototype.ifft=function(){return this.throwIfDisposed(),Mh(this)},F().prototype.irfft=function(){return this.throwIfDisposed(),Nh(this)},F().prototype.isFinite=function(){return this.throwIfDisposed(),up(this)},F().prototype.isInf=function(){return this.throwIfDisposed(),dp(this)},F().prototype.isNaN=function(){return this.throwIfDisposed(),fp(this)},F().prototype.leakyRelu=function(e){return this.throwIfDisposed(),Fi(this,e)},F().prototype.lessEqual=function(e){return this.throwIfDisposed(),mp(this,e)},F().prototype.less=function(e){return this.throwIfDisposed(),pp(this,e)},F().prototype.localResponseNormalization=function(e,t,n,r){return this.throwIfDisposed(),gp(this,e,t,n,r)},F().prototype.logSigmoid=function(){return this.throwIfDisposed(),xp(this)},F().prototype.logSoftmax=function(e){return this.throwIfDisposed(),Sp(this,e)},F().prototype.logSumExp=function(e,t){return this.throwIfDisposed(),Cp(this,e,t)},F().prototype.log=function(){return this.throwIfDisposed(),_p(this)},F().prototype.log1p=function(){return this.throwIfDisposed(),vp(this)},F().prototype.logicalAnd=function(e){return this.throwIfDisposed(),wp(this,e)},F().prototype.logicalNot=function(){return this.throwIfDisposed(),Tp(this)},F().prototype.logicalOr=function(e){return this.throwIfDisposed(),Ep(this,e)},F().prototype.logicalXor=function(e){return this.throwIfDisposed(),Dp(this,e)},F().prototype.matMul=function(e,t,n){return this.throwIfDisposed(),W(this,e,t,n)},F().prototype.maxPool=function(e,t,n,r){return this.throwIfDisposed(),jp(this,e,t,n,r)},F().prototype.max=function(e,t){return this.throwIfDisposed(),Ff(this,e,t)},F().prototype.maximum=function(e){return this.throwIfDisposed(),yl(this,e)},F().prototype.mean=function(e,t){return this.throwIfDisposed(),Pp(this,e,t)},F().prototype.min=function(e,t){return this.throwIfDisposed(),If(this,e,t)},F().prototype.minimum=function(e){return this.throwIfDisposed(),Lp(this,e)},F().prototype.mirrorPad=function(e,t){return this.throwIfDisposed(),Rp(this,e,t)},F().prototype.mod=function(e){return this.throwIfDisposed(),zp(this,e)},F().prototype.mul=function(e){return this.throwIfDisposed(),B(this,e)},F().prototype.neg=function(){return this.throwIfDisposed(),yp(this)},F().prototype.norm=function(e,t,n){return this.throwIfDisposed(),Rf(this,e,t,n)},F().prototype.notEqual=function(e){return this.throwIfDisposed(),rm(this,e)},F().prototype.oneHot=function(e,t=1,n=0){return this.throwIfDisposed(),im(this,e,t,n)},F().prototype.onesLike=function(){return this.throwIfDisposed(),am(this)},F().prototype.pad=function(e,t){return this.throwIfDisposed(),sm(this,e,t)},F().prototype.pool=function(e,t,n,r,i,a){return this.throwIfDisposed(),pm(this,e,t,n,r,i,a)},F().prototype.pow=function(e){return this.throwIfDisposed(),nn(this,e)},F().prototype.prelu=function(e){return this.throwIfDisposed(),Mu(this,e)},F().prototype.prod=function(e,t){return this.throwIfDisposed(),mm(this,e,t)},F().prototype.reciprocal=function(){return this.throwIfDisposed(),fh(this)},F().prototype.relu=function(){return this.throwIfDisposed(),Dr(this)},F().prototype.relu6=function(){return this.throwIfDisposed(),ee(this)},F().prototype.reshapeAs=function(e){return this.throwIfDisposed(),I(this,e.shape)},F().prototype.reshape=function(e){return this.throwIfDisposed(),I(this,e)},F().prototype.resizeBilinear=function(e,t,n){return this.throwIfDisposed(),o_(this,e,t,n)},F().prototype.resizeNearestNeighbor=function(e,t,n){return this.throwIfDisposed(),s_(this,e,t,n)},F().prototype.reverse=function(e){return this.throwIfDisposed(),ph(this,e)},F().prototype.rfft=function(){return this.throwIfDisposed(),Fh(this)},F().prototype.round=function(){return this.throwIfDisposed(),vh(this)},F().prototype.rsqrt=function(){return this.throwIfDisposed(),yh(this)},F().prototype.selu=function(){return this.throwIfDisposed(),bh(this)},F().prototype.separableConv2d=function(e,t,n,r,i,a){return this.throwIfDisposed(),xh(this,e,t,n,r,i,a)},F().prototype.sigmoid=function(){return this.throwIfDisposed(),gn(this)},F().prototype.sign=function(){return this.throwIfDisposed(),Ch(this)},F().prototype.sin=function(){return this.throwIfDisposed(),wh(this)},F().prototype.sinh=function(){return this.throwIfDisposed(),Th(this)},F().prototype.slice=function(e,t){return this.throwIfDisposed(),Pd(this,e,t)},F().prototype.softmax=function(e){return this.throwIfDisposed(),Ah(this,e)},F().prototype.softplus=function(){return this.throwIfDisposed(),bp(this)},F().prototype.spaceToBatchND=function(e,t){return this.throwIfDisposed(),fm(this,e,t)},F().prototype.split=function(e,t){return this.throwIfDisposed(),Ph(this,e,t)},F().prototype.sqrt=function(){return this.throwIfDisposed(),en(this)},F().prototype.square=function(){return this.throwIfDisposed(),u(this)},F().prototype.squaredDifference=function(e){return this.throwIfDisposed(),Ih(this,e)},F().prototype.squeeze=function(e){return this.throwIfDisposed(),Lh(this,e)},F().prototype.stack=function(e,t){return this.throwIfDisposed(),Rh(e instanceof Et?[this,e]:[this,...e],t)},F().prototype.step=function(e){return this.throwIfDisposed(),zt(this,e)},F().prototype.stridedSlice=function(e,t,n,r,i,a,o,s){return this.throwIfDisposed(),zh(this,e,t,n,r,i,a,o,s)},F().prototype.sub=function(e){return this.throwIfDisposed(),P(this,e)},F().prototype.sum=function(e,t){return this.throwIfDisposed(),j(this,e,t)},F().prototype.tan=function(){return this.throwIfDisposed(),eg(this)},F().prototype.tanh=function(){return this.throwIfDisposed(),Fd(this)},F().prototype.tile=function(e){return this.throwIfDisposed(),rp(this,e)},F().prototype.toBool=function(){return this.throwIfDisposed(),E(this,`bool`)},F().prototype.toFloat=function(){return this.throwIfDisposed(),E(this,`float32`)},F().prototype.toInt=function(){return this.throwIfDisposed(),E(this,`int32`)},F().prototype.topk=function(e,t){return this.throwIfDisposed(),cg(this,e,t)},F().prototype.transpose=function(e){return this.throwIfDisposed(),G(this,e)},F().prototype.unique=function(e){return this.throwIfDisposed(),ug(this,e)},F().prototype.unsortedSegmentSum=function(e,t){return this.throwIfDisposed(),dg(this,e,t)},F().prototype.unstack=function(e){return this.throwIfDisposed(),fg(this,e)},F().prototype.where=function(e,t){return this.throwIfDisposed(),kf(e,this,t)},F().prototype.zerosLike=function(){return this.throwIfDisposed(),un(this)};var Sy=class e extends Error{constructor(t){super(t),Object.setPrototypeOf(this,e.prototype)}},Cy=class e extends Error{constructor(t){super(t),Object.setPrototypeOf(this,e.prototype)}},K=class e extends Error{constructor(t){super(t),Object.setPrototypeOf(this,e.prototype)}},q=class e extends Error{constructor(t){super(t),Object.setPrototypeOf(this,e.prototype)}},wy=class e extends Error{constructor(t){super(t),Object.setPrototypeOf(this,e.prototype)}},Ty=class{constructor(e){this.maxEntries=e||100,this.cache=new Map}get(e){let t;return this.cache.has(e)&&(t=this.cache.get(e),this.cache.delete(e),this.cache.set(e,t)),t}put(e,t){if(this.cache.has(e))this.cache.delete(e);else if(this.cache.size>=this.maxEntries){let e=this.cache.keys().next().value;this.cache.delete(e)}this.cache.set(e,t)}getMaxEntries(){return this.maxEntries}setMaxEntries(e){if(e<0)throw Error(`The maxEntries of LRU caches must be at least 0, but got ${e}.`);if(this.maxEntries>e)for(let t=0;t<this.maxEntries-e;t++){let e=this.cache.keys().next().value;this.cache.delete(e)}this.maxEntries=e}};function Ey(e,t){if(Array.isArray(e)){let n=[];for(let r=0;r<t;r++)n=n.concat(e);return n}{let n=Array(t);return n.fill(e),n}}function Dy(e,t){if(!e)throw new wy(t)}function Oy(e,t){let n=0;for(let r of e)r===t&&n++;return n}function ky(e){return e.length===1?e[0]:e}function Ay(e){return Array.isArray(e)?e:[e]}function jy(e){let t=e.replace(/(.)([A-Z][a-z0-9]+)/g,`$1_$2`).replace(/([a-z])([A-Z])/g,`$1_$2`).toLowerCase();return t[0]===`_`?`private`+t:t}function My(e){return e.length<=1||e.indexOf(`_`)===-1?e:e.replace(/[_]+(\w|$)/g,(e,t)=>t.toUpperCase())}var Ny={};function Py(e){if(e==null)return null;let t={};return t.className=e.getClassName(),t.config=e.getConfig(),t}function Fy(e){if(typeof e==`object`&&e){if(Array.isArray(e))e.forEach(e=>Fy(e));else{let t=Object.keys(e);for(let n of t){let t=e[n];typeof t==`object`&&t&&(!Array.isArray(t)&&t.type===`ndarray`&&typeof t.value==`number`?e[n]=t.value:Fy(t))}}}}function Iy(e,t={},n={},r=`object`,i=!1){if(typeof e==`string`){let i;if(e in n)i=n[e];else if(e in Ny)i=Ny[e];else if((i=t[e])==null)throw new K(`Unknown ${r}: ${e}. This may be due to one of the following reasons:
1. The ${r} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${r} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);return i}{if(e.className==null||e.config==null)throw new K(`${r}: Improper config format: ${JSON.stringify(e)}.
'className' and 'config' must set.`);let a=e.className,o,s;if(a in n?[o,s]=n[a]:a in Ny?[o,s]=Ny.className:a in t&&([o,s]=t[a]),o==null)throw new K(`Unknown ${r}: ${a}. This may be due to one of the following reasons:
1. The ${r} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${r} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);if(s!=null){let t={};for(let e of Object.keys(Ny))t[e]=Ny[e];for(let e of Object.keys(n))t[e]=n[e];let r=e.config;r.customObjects=t;let a=Object.assign({},Ny);for(let e of Object.keys(n))Ny[e]=n[e];Fy(e.config);let c=s(o,e.config,n,i);return Ny=Object.assign({},a),c}{let t=Object.assign({},Ny);for(let e of Object.keys(n))Ny[e]=n[e];let r=new o(e.config);return Ny=Object.assign({},t),r}}}function Ly(e,t){return-1*(e<t?-1:+(e>t))}function Ry(e){if(e==null)return e;let t=[];for(let n of e)t.indexOf(n)===-1&&t.push(n);return t}function zy(e){if(e==null)throw new K(`Invalid value in obj: ${JSON.stringify(e)}`);for(let t in e)if(e.hasOwnProperty(t))return!1;return!0}function e2(e,t,n){if(n!=null&&e.indexOf(n)<0)throw new K(`${n} is not a valid ${t}.  Valid values are ${e} or null/undefined.`)}function t2(e,t,n=0,r=1/0){return Dy(n>=0),Dy(r>=n),Array.isArray(e)&&e.length>=n&&e.length<=r&&e.every(e=>typeof e===t)}function n2(e,t){Array.isArray(e)?(O(e.length>0,()=>`${t} is unexpectedly an empty array.`),e.forEach((e,n)=>n2(e,`element ${n+1} of ${t}`))):O(Number.isInteger(e)&&e>0,()=>`Expected ${t} to be a positive integer, but got ${r2(e)}.`)}function r2(e){return e===null?`null`:Array.isArray(e)?`[`+e.map(e=>r2(e)).join(`,`)+`]`:typeof e==`string`?`"${e}"`:`${e}`}function i2(e){return e===`relu`?`relu`:e===`linear`?`linear`:e===`elu`?`elu`:null}var a2=0;function o2(){return a2++}var s2={};function c2(e=``){return e in s2||(s2[e]=0),s2[e]+=1,e+s2[e].toString()}var l2=[`channelsFirst`,`channelsLast`],u2=[`nearest`,`bilinear`],d2=[`valid`,`same`,`causal`],f2=[`max`,`avg`],p2=[`sum`,`mul`,`concat`,`ave`],m2=new Map;function h2(e){e2(l2,`DataFormat`,e)}function g2(e){e2(d2,`PaddingMode`,e)}function _2(e){e2(f2,`PoolMode`,e)}var v2=[],y2=`/`;function b2(e,t){v2.push(e);try{let e=t();return v2.pop(),e}catch(e){throw v2.pop(),e}}function x2(e){if(!w2(e))throw Error(`Not a valid tensor name: '`+e+`'`);return(v2.length===0?``:v2.join(y2)+y2)+e}function S2(e){if(!w2(e))throw Error(`Not a valid tensor name: '`+e+`'`);m2.has(e)||m2.set(e,0);let t=m2.get(e);if(m2.set(e,m2.get(e)+1),t>0){let n=`${e}_${t}`;return m2.set(n,1),n}return e}var C2=new RegExp(/^[A-Za-z0-9][-A-Za-z0-9\._\/]*$/);function w2(e){return!!e.match(C2)}function T2(e){return e===parseInt(e.toString(),10)}function E2(e,t,n){t??=0,n??=e.length;let r=1;for(let i=t;i<n;++i)r*=e[i];return r}function D2(e){if(e.length===0)return NaN;let t=1/0;for(let n=0;n<e.length;n++){let r=e[n];r<t&&(t=r)}return t}function O2(e){if(e.length===0)return NaN;let t=-1/0;for(let n=0;n<e.length;n++){let r=e[n];r>t&&(t=r)}return t}function k2(e,t){if(t<e)throw new K(`end (${t}) < begin (${e}) is forbidden.`);let n=[];for(let r=e;r<t;++r)n.push(r);return n}var A2;function j2(){return A2??=rr().epsilon()}function M2(){return`channelsLast`}function N2(e,t){return E(e,t)}function P2(e,t=-1){let n=e.shape.slice();return t<0&&(t=n.length+t+1),n.splice(t,0,1),I(e,n)}function F2(e,t,n){return M(()=>{switch(e.rank){case 1:return Eh(e,t,n);case 2:return Dh(e,[t,0],[n,e.shape[1]]);case 3:return Oh(e,[t,0,0],[n,e.shape[1],e.shape[2]]);case 4:return kh(e,[t,0,0,0],[n,e.shape[1],e.shape[2],e.shape[3]]);case 5:return Pd(e,[t,0,0,0,0],[n,e.shape[1],e.shape[2],e.shape[3],e.shape[4]]);case 6:return Pd(e,[t,0,0,0,0,0],[n,e.shape[1],e.shape[2],e.shape[3],e.shape[4],e.shape[5]]);default:throw new K(`sliceAlongFirstAxis() received an unsupported tensor rank: ${e.rank}`)}})}function I2(e,t,n){return M(()=>{switch(e.rank){case 1:return Eh(e,t,n);case 2:return Dh(e,[0,t],[e.shape[0],n]);case 3:return Oh(e,[0,0,t],[e.shape[0],e.shape[1],n]);case 4:return kh(e,[0,0,0,t],[e.shape[0],e.shape[1],e.shape[2],n]);default:throw new K(`sliceAlongLastAxis() received an unsupported tensor rank: ${e.rank}`)}})}function L2(e,t,n,r){return M(()=>{switch(e.rank){case 1:return Eh(e,t,n);case 2:switch(r){case 1:return F2(e,t,n);case 2:return I2(e,t,n);default:throw new K(`The axis is not within the rank of the tensor ${r}`)}case 3:switch(r){case 1:return F2(e,t,n);case 2:return Oh(e,[0,t,0],[e.shape[0],n,e.shape[2]]);case 3:return I2(e,t,n);default:throw new K(`The axis is not within the rank of the tensor ${r}`)}case 4:switch(r){case 1:return F2(e,t,n);case 2:return kh(e,[0,t,0,0],[e.shape[0],n,e.shape[2],e.shape[3]]);case 3:return kh(e,[0,0,t,0],[e.shape[0],e.shape[1],n,e.shape[3]]);case 4:return I2(e,t,n);default:throw new K(`The axis is not within the rank of the tensor ${r}`)}default:throw new K(`sliceAlongLastAxis() received an unsupported tensor rank: ${e.rank}`)}})}function R2(e,t=-1){let n;return t<0&&(n=e[0].rank,t=n===0?0:n),t===e[0].rank&&(t=-1),Nd(e,t)}function z2(e,t){switch(e.rank){case 1:return cf([e,t]);case 2:return lf([e,t],0);case 3:return uf([e,t],0);case 4:return df([e,t],0);default:throw new K(`concatAlongFirstAxis() received an unsupported tensor rank: ${e.rank}`)}}function e4(e,t){if(Array.isArray(t)||(t=[t]),e.rank!==t.length)throw new K(`The length of input n (${t.length}) does not match the number of dimensions in input x (${e.rank})`);return rp(e,t)}function t4(e,t=0,n=1,r,i){return oh(e,t,n,r,i)}function n4(e,t,n,r){if(e.rank<2||t.rank<2)throw new q(`dot requires both inputs to be rank >= 2 but got x shape = ${e.shape} and y shape = ${t.shape}`);if(t.rank>=3&&e.shape.slice(-1)[0]!==t.shape.slice(-2)[0])throw new q(`If rank y >= 3, then the second last dim of y must equal the last dim of x but got x shape = ${e.shape} and  y shape = ${t.shape}`);if(e.rank===2&&t.rank===2)return jg({a:e,b:t,transposeA:!1,transposeB:!1,bias:r?a4(e.rank,r,M2()):null,activation:n});{let i=e.shape.slice(),a=i.pop();e=I(e,[-1,a]);let o=t.shape.slice(),s=o.pop(),c=o.pop(),l=[...o,s],u=Array.from({length:t.rank},(e,n)=>n===0?t.rank-2:n<=t.rank-2?n-1:n);t=I(G(t,u),[c,-1]);let d=[...i,...l];return I(jg({a:e,b:t,transposeA:!1,transposeB:!1,bias:r?a4(e.rank,r,M2()):null,activation:n}),d)}}function r4(e,t,n){return M(()=>(t=Array.isArray(t)?tg(t,`int32`):E(t,`int32`),op(e,t,n)))}function i4(e){return B(e,e)}function a4(e,t,n){let r=t.shape;if(t.rank!==1&&t.rank!==e)throw new K(`Unexpected bias dimensions: ${t.rank}; expected it to be 1 or ${e}`);if(e===5){if(n===`channelsFirst`)return r.length===1?I(t,[1,r[0],1,1,1]):I(t,[1,r[3],r[0],r[1],r[2]]);if(n===`channelsLast`)return r.length===1?I(t,[1,1,1,1,r[0]]):I(t,[1].concat(r))}else if(e===4){if(n===`channelsFirst`)return r.length===1?I(t,[1,r[0],1,1]):I(t,[1,r[2],r[0],r[1]]);if(n===`channelsLast`)return r.length===1?I(t,[1,1,1,r[0]]):I(t,[1].concat(r))}else if(e===3){if(n===`channelsFirst`)return r.length===1?I(t,[1,r[0],1]):I(t,[1,r[1],r[0]]);if(n===`channelsLast`)return r.length===1?I(t,[1,1,r[0]]):I(t,[1].concat(r))}else if(e<3)return t;throw new K(`Unsupported input rank by biasAdd: ${t.rank}`)}function o4(e,t,n){return M(()=>(n??=M2(),h2(n),k(e,a4(e.rank,t,n))))}function s4(e,t=1){if(t!==1)throw new q(`Support for alpha values other than 1 (${t}) is not implemented yet.`);return ln(e)}function c4(e,t,n,r){return M(()=>Sg(e,t,n,r))}function l4(e,t,n=!1){return n?e():t()}var u4=[`fanIn`,`fanOut`,`fanAvg`],d4=[`normal`,`uniform`,`truncatedNormal`],f4=class extends Ot{fromConfigUsesCustomObjects(){return!1}getConfig(){return{}}},p4=class extends f4{apply(e,t){return Ru(e,t)}};p4.className=`Zeros`,v(p4);var m4=class extends f4{apply(e,t){return Fp(e,t)}};m4.className=`Ones`,v(m4);var h4=class extends f4{constructor(e){if(super(),typeof e!=`object`)throw new K(`Expected argument of type ConstantConfig but got ${e}`);if(e.value===void 0)throw new K(`config must have value set but got ${e}`);this.value=e.value}apply(e,t){return M(()=>B(H(this.value),Fp(e,t)))}getConfig(){return{value:this.value}}};h4.className=`Constant`,v(h4);var g4=class extends f4{constructor(e){super(),this.DEFAULT_MINVAL=-.05,this.DEFAULT_MAXVAL=.05,this.minval=e.minval||this.DEFAULT_MINVAL,this.maxval=e.maxval||this.DEFAULT_MAXVAL,this.seed=e.seed}apply(e,t){return ch(e,this.minval,this.maxval,t,this.seed)}getConfig(){return{minval:this.minval,maxval:this.maxval,seed:this.seed}}};g4.className=`RandomUniform`,v(g4);var _4=class extends f4{constructor(e){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=e.mean||this.DEFAULT_MEAN,this.stddev=e.stddev||this.DEFAULT_STDDEV,this.seed=e.seed}apply(e,t){if((t||=`float32`)!==`float32`&&t!==`int32`)throw new q(`randomNormal does not support dType ${t}.`);return t4(e,this.mean,this.stddev,t,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};_4.className=`RandomNormal`,v(_4);var v4=class extends f4{constructor(e){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=e.mean||this.DEFAULT_MEAN,this.stddev=e.stddev||this.DEFAULT_STDDEV,this.seed=e.seed}apply(e,t){if((t||=`float32`)!==`float32`&&t!==`int32`)throw new q(`truncatedNormal does not support dType ${t}.`);return lg(e,this.mean,this.stddev,t,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};v4.className=`TruncatedNormal`,v(v4);var y4=class extends f4{constructor(e){super(),this.gain=e.gain==null?1:e.gain}apply(e,t){return M(()=>{if(e.length!==2||e[0]!==e[1])throw new K(`Identity matrix initializer can only be used for 2D square matrices.`);return B(this.gain,ip(e[0]))})}getConfig(){return{gain:this.gain}}};y4.className=`Identity`,v(y4);function b4(e,t=`channelsLast`){let n,r;if(h2(t),e.length===2)n=e[0],r=e[1];else if([3,4,5].indexOf(e.length)!==-1){if(t===`channelsFirst`){let t=E2(e,2);n=e[1]*t,r=e[0]*t}else if(t===`channelsLast`){let t=E2(e,0,e.length-2);n=e[e.length-2]*t,r=e[e.length-1]*t}}else{let t=E2(e);n=Math.sqrt(t),r=Math.sqrt(t)}return[n,r]}var x4=class extends f4{constructor(e){if(super(),e.scale<0)throw new K(`scale must be a positive float. Got: ${e.scale}`);this.scale=e.scale==null?1:e.scale,this.mode=e.mode==null?`fanIn`:e.mode,function(e){e2(u4,`FanMode`,e)}(this.mode),this.distribution=e.distribution==null?`normal`:e.distribution,function(e){e2(d4,`Distribution`,e)}(this.distribution),this.seed=e.seed}apply(e,t){let n=b4(e),r=n[0],i=n[1],a=this.scale;if(this.mode===`fanIn`?a/=Math.max(1,r):this.mode===`fanOut`?a/=Math.max(1,i):a/=Math.max(1,(r+i)/2),this.distribution===`normal`){let n=Math.sqrt(a);if((t||=`float32`)!==`float32`&&t!==`int32`)throw new q(`${this.getClassName()} does not support dType ${t}.`);return lg(e,0,n,t,this.seed)}{let n=Math.sqrt(3*a);return ch(e,-n,n,t,this.seed)}}getConfig(){return{scale:this.scale,mode:this.mode,distribution:this.distribution,seed:this.seed}}};x4.className=`VarianceScaling`,v(x4);var S4=class extends x4{constructor(e){super({scale:1,mode:`fanAvg`,distribution:`uniform`,seed:e==null?null:e.seed})}getClassName(){return x4.className}};S4.className=`GlorotUniform`,v(S4);var C4=class extends x4{constructor(e){super({scale:1,mode:`fanAvg`,distribution:`normal`,seed:e==null?null:e.seed})}getClassName(){return x4.className}};C4.className=`GlorotNormal`,v(C4);var w4=class extends x4{constructor(e){super({scale:2,mode:`fanIn`,distribution:`normal`,seed:e==null?null:e.seed})}getClassName(){return x4.className}};w4.className=`HeNormal`,v(w4);var T4=class extends x4{constructor(e){super({scale:2,mode:`fanIn`,distribution:`uniform`,seed:e==null?null:e.seed})}getClassName(){return x4.className}};T4.className=`HeUniform`,v(T4);var E4=class extends x4{constructor(e){super({scale:1,mode:`fanIn`,distribution:`normal`,seed:e==null?null:e.seed})}getClassName(){return x4.className}};E4.className=`LeCunNormal`,v(E4);var D4=class extends x4{constructor(e){super({scale:1,mode:`fanIn`,distribution:`uniform`,seed:e==null?null:e.seed})}getClassName(){return x4.className}};D4.className=`LeCunUniform`,v(D4);var O4=class extends f4{constructor(e){super(),this.DEFAULT_GAIN=1,this.ELEMENTS_WARN_SLOW=2e3,this.gain=e.gain==null?this.DEFAULT_GAIN:e.gain,this.seed=e.seed}apply(e,t){return M(()=>{if(e.length<2)throw new q(`Shape must be at least 2D.`);if(t!==`int32`&&t!==`float32`&&t!==void 0)throw TypeError(`Unsupported data type ${t}.`);t=t;let n=L(e.slice(0,-1)),r=e[e.length-1],i=n*r;i>this.ELEMENTS_WARN_SLOW&&console.warn(`Orthogonal initializer is being called on a matrix with more than ${this.ELEMENTS_WARN_SLOW} (${i}) elements: Slowness may result.`);let a=t4([Math.max(r,n),Math.min(r,n)],0,1,t,this.seed),o=I_.qr(a,!1),s=o[0],c=o[1].flatten().stridedSlice([0],[Math.min(r,n)*Math.min(r,n)],[Math.min(r,n)+1]);return s=B(s,c.sign()),n<r&&(s=s.transpose()),B(H(this.gain),s.reshape(e))})}getConfig(){return{gain:this.gain,seed:this.seed}}};O4.className=`Orthogonal`,v(O4);var k4={constant:`Constant`,glorotNormal:`GlorotNormal`,glorotUniform:`GlorotUniform`,heNormal:`HeNormal`,heUniform:`HeUniform`,identity:`Identity`,leCunNormal:`LeCunNormal`,leCunUniform:`LeCunUniform`,ones:`Ones`,orthogonal:`Orthogonal`,randomNormal:`RandomNormal`,randomUniform:`RandomUniform`,truncatedNormal:`TruncatedNormal`,varianceScaling:`VarianceScaling`,zeros:`Zeros`};function A4(e,t={}){return Iy(e,kt.getMap().classNameMap,t,`initializer`)}function j4(e){return Py(e)}function M4(e){if(typeof e==`string`){let t=e in k4?k4[e]:e;if(t===`GlorotNormal`)return new C4;if(t===`GlorotUniform`)return new S4;if(t===`HeNormal`)return new w4;if(t===`HeUniform`)return new T4;if(t===`LeCunNormal`)return new E4;if(t===`LeCunUniform`)return new D4;{let e={};return e.className=t,e.config={},A4(e)}}return e instanceof f4?e:A4(e)}function N4(e){return Array.isArray(e)&&Array.isArray(e[0])}function P4(e){return e.length===0?[]:Array.isArray(e[0])?e:[e]}function J(e){let t;if(Array.isArray(e)){if(e.length!==1)throw new K(`Expected Tensor length to be 1; got ${e.length}`);t=e[0]}else t=e;return t}function F4(e){if(Array.isArray(e)&&Array.isArray(e[0])){if(e.length===1)return(e=e)[0];throw new K(`Expected exactly 1 Shape; got ${e.length}`)}return e}function I4(e){let t=0;for(let n of e)n.shape.length===0?t+=1:t+=n.shape.reduce((e,t)=>e*t);return t}var L4=`Variable`,R4=class{constructor(e,t=`float32`,n=L4,r=!0,i=null){this.dtype=t??`float32`,this.shape=e.shape,this.id=o2(),n??=L4,this.originalName=x2(n),this.name=S2(this.originalName),this.trainable_=r,this.constraint=i,this.val=mg(e,this.trainable_,this.name,this.dtype)}read(){return this.assertNotDisposed(),this.val}write(e){return this.assertNotDisposed(),function(e,t){if(e.shape.toString()!==t.shape.toString())throw Error(`Shape mismatch: `+JSON.stringify(e.shape)+` vs. `+JSON.stringify(t.shape))}(this.val,e),this.val.id!==e.id&&(this.val.assign(e),this.constraint!=null&&this.val.assign(this.constraint.apply(this.val))),this}dispose(){this.assertNotDisposed(),this.val.dispose()}assertNotDisposed(){if(this.val.isDisposed)throw Error(`LayersVariable ${this.name} is already disposed.`)}get trainable(){return this.trainable_}set trainable(e){this.trainable_=e,this.val.trainable=e}};function z4(e){return e.map(e=>e.read())}function e3(e){e.forEach(e=>{e[0].write(e[1])})}var t3=class{constructor(e){this.dtype=e.dtype,this.shape=e.shape,this.ndim=e.shape==null?e.ndim:e.shape.length,this.maxNDim=e.maxNDim,this.minNDim=e.minNDim,this.axes=e.axes||{}}},n3=class{constructor(e,t,n,r,i,a,o){this.dtype=e,this.shape=t,this.sourceLayer=n,this.inputs=r,this.callArgs=i,this.outputTensorIndex=o,this.id=o2(),a!=null&&(this.originalName=x2(a),this.name=S2(this.originalName)),this.rank=t.length}},r3=0,i3=class{constructor(e,t){this.callArgs=t,this.id=r3++,this.outboundLayer=e.outboundLayer,this.inboundLayers=e.inboundLayers,this.nodeIndices=e.nodeIndices,this.tensorIndices=e.tensorIndices,this.inputTensors=e.inputTensors,this.outputTensors=e.outputTensors,this.inputMasks=e.inputMasks,this.outputMasks=e.outputMasks,this.inputShapes=e.inputShapes,this.outputShapes=e.outputShapes;for(let t of e.inboundLayers)t?.outboundNodes.push(this);e.outboundLayer.inboundNodes.push(this)}getConfig(){let e=[];for(let t of this.inboundLayers)t==null?e.push(null):e.push(t.name);return{outboundLayer:this.outboundLayer?this.outboundLayer.name:null,inboundLayers:e,nodeIndices:this.nodeIndices,tensorIndices:this.tensorIndices}}},a3=0,Y=class extends Ot{constructor(e={}){super(),this._callHook=null,this._addedWeightNames=[],this._stateful=!1,this.id=a3++,this.activityRegularizer=null,this.inputSpec=null,this.supportsMasking=!1,this._trainableWeights=[],this._nonTrainableWeights=[],this._losses=[],this._updates=[],this._built=!1,this.inboundNodes=[],this.outboundNodes=[];let t=e.name;if(!t){let e=this.getClassName();t=jy(e)+`_`+c2(e)}if(this.name=t,this.trainable_=e.trainable==null||e.trainable,e.inputShape!=null||e.batchInputShape!=null){let t;if(e.batchInputShape!=null)t=e.batchInputShape;else if(e.inputShape!=null){let n=null;e.batchSize!=null&&(n=e.batchSize),t=[n].concat(e.inputShape)}this.batchInputShape=t;let n=e.dtype;n??=e.inputDType,n??=`float32`,this.dtype=n}this.initialWeights=e.weights==null?null:e.weights,this._refCount=null,this.fastWeightInitDuringBuild=!1}static nodeKey(e,t){return e.name+`_ib-`+t.toString()}getNodeAtIndex(e,t){if(this.inboundNodes.length===0)throw new Cy(`The layer has never been called and thus has no defined ${t}.`);if(this.inboundNodes.length<=e)throw new K(`Asked to get ${t} at node ${e}, but the layer has only ${this.inboundNodes.length} inbound nodes.`);return this.inboundNodes[e]}getInputAt(e){return ky(this.getNodeAtIndex(e,`input`).inputTensors)}getOutputAt(e){return ky(this.getNodeAtIndex(e,`output`).outputTensors)}get input(){if(this.inboundNodes.length>1)throw new Sy(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer input" is ill-defined. Use \`getInputAt(nodeIndex)\` instead.`);if(this.inboundNodes.length===0)throw new Sy(`Layer ${this.name} is not connected, no input to return.`);return ky(this.getNodeAtIndex(0,`input`).inputTensors)}get output(){if(this.inboundNodes.length===0)throw new Sy(`Layer ${this.name} has no inbound nodes.`);if(this.inboundNodes.length>1)throw new Sy(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer output" is ill-defined. Use \`getOutputAt(nodeIndex)\` instead.`);return ky(this.getNodeAtIndex(0,`output`).outputTensors)}get losses(){return this._losses}calculateLosses(){return this.losses.map(e=>e())}get updates(){return this._updates}get built(){return this._built}set built(e){this._built=e}get trainable(){return this.trainable_}set trainable(e){this._trainableWeights.forEach(t=>t.trainable=e),this.trainable_=e}get trainableWeights(){return this.trainable_?this._trainableWeights.filter(e=>e.trainable):[]}set trainableWeights(e){this._trainableWeights=e}get nonTrainableWeights(){return this.trainable?this._trainableWeights.filter(e=>!e.trainable).concat(this._nonTrainableWeights):this._trainableWeights.concat(this._nonTrainableWeights)}set nonTrainableWeights(e){this._nonTrainableWeights=e}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}get stateful(){return this._stateful}resetStates(){if(!this.stateful)throw Error(`Cannot call the resetStates() method of a non-stateful Layer object.`)}assertInputCompatibility(e){let t=Ay(e);if(this.inputSpec==null||this.inputSpec.length===0)return;let n=Ay(this.inputSpec);if(t.length!==n.length)throw new K(`Layer ${this.name} expects ${n.length} inputs, but it received ${t.length} input tensors. Input received: ${e}`);for(let e=0;e<t.length;e++){let r=t[e],i=n[e];if(i==null)continue;let a=r.rank;if(i.ndim!=null&&a!==i.ndim)throw new K(`Input ${e} is incompatible with layer ${this.name}: expected ndim=${i.ndim}, found ndim=${a}`);if(i.maxNDim!=null&&a>i.maxNDim)throw new K(`Input ${e} is incompatible with layer ${this.name}: expected max_ndim=${i.maxNDim}, found ndim=${a}`);if(i.minNDim!=null&&a<i.minNDim)throw new K(`Input ${e} is incompatible with layer ${this.name}: expected min_ndim=${i.minNDim}, found ndim=${a}.`);if(i.dtype!=null&&r.dtype!==i.dtype)throw new K(`Input ${e} is incompatible with layer ${this.name} : expected dtype=${i.dtype}, found dtype=${r.dtype}.`);if(i.axes){let t=r.shape;for(let n in i.axes){let r=Number(n),a=i.axes[n],o=r>=0?t[r]:t[t.length+r];if(a!=null&&[a,null].indexOf(o)===-1)throw new K(`Input ${e} is incompatible with layer ${this.name}: expected axis ${r} of input shape to have value ${a} but got shape ${t}.`)}}if(i.shape!=null)for(let t=0;t<i.shape.length;++t){let n=i.shape[t],a=r.shape[t];if(n!=null&&a!=null&&n!==a)throw new K(`Input ${e} is incompatible with layer ${this.name}: expected shape=${i.shape}, found shape=${r.shape}.`)}}}call(e,t){return e}invokeCallHook(e,t){this._callHook!=null&&this._callHook(e,t)}setCallHook(e){this._callHook=e}clearCallHook(){this._callHook=null}apply(e,t){t||={},this.assertNotDisposed();let n=Ay(e),r=function(e){let t=!0;for(let n of Ay(e))if(!(n instanceof n3)){t=!1;break}return t}(e),i=function(e){let t=!0;for(let n of Ay(e))if(n instanceof n3){t=!1;break}return t}(e);if(r===i)throw new K(`Arguments to apply() must be all SymbolicTensors or all Tensors`);return b2(this.name,()=>{if(!this.built){this.assertInputCompatibility(e);let t=[];for(let n of Ay(e))t.push(n.shape);this.build(ky(t)),this.built=!0,this.initialWeights&&this.setWeights(this.initialWeights),this._refCount===null&&i&&(this._refCount=1)}if(this.assertInputCompatibility(e),i){let r=this.call(e,t);this.supportsMasking&&this.setMaskMetadata(e,r);let i=Ay(r),a=[];for(let e of i)n.indexOf(e)!==-1&&(e=e.clone()),a.push(e);if(r=ky(a),this.activityRegularizer!=null)throw new q(`Layer invocation in the presence of activity regularizer(s) is not supported yet.`);return r}{let n=function(e){e=Ay(e);let t=[];for(let n of e)t.push(n.shape);return ky(t)}(e),r=this.computeOutputShape(n),i,a=`float32`;if(this.warnOnIncompatibleInputShape(Array.isArray(e)?n[0]:n),i=r!=null&&r.length>0&&Array.isArray(r[0])?r.map((n,r)=>new n3(a,n,this,Ay(e),t,this.name,r)):new n3(a,r,this,Ay(e),t,this.name),this.addInboundNode(e,i,null,null,n,r,t),this._refCount++,this.activityRegularizer!=null)throw new q(`Layer invocation in the presence of activity regularizer(s) is not supported yet.`);return i}})}warnOnIncompatibleInputShape(e){if(this.batchInputShape!=null){if(e.length!==this.batchInputShape.length)console.warn(`The rank of the input tensor provided (shape: ${JSON.stringify(e)}) does not match that of the batchInputShape (${JSON.stringify(this.batchInputShape)}) of the layer ${this.name}`);else{let t=!1;this.batchInputShape.forEach((n,r)=>{n!=null&&e[r]!=null&&e[r]!==n&&(t=!0)}),t&&console.warn(`The shape of the input tensor (${JSON.stringify(e)}) does not match the expectation of layer ${this.name}: ${JSON.stringify(this.batchInputShape)}`)}}}get outputShape(){if(this.inboundNodes==null||this.inboundNodes.length===0)throw new Sy(`The layer ${this.name} has never been called and thus has no defined output shape.`);let e=[];for(let t of this.inboundNodes){let n=JSON.stringify(t.outputShapes);e.indexOf(n)===-1&&e.push(n)}if(e.length===1){let e=this.inboundNodes[0].outputShapes;return Array.isArray(e)&&Array.isArray(e[0])&&e.length===1?e[0]:e}throw new Sy(`The layer ${this.name} has multiple inbound nodes with different output shapes. Hence the notion of "output shape" is ill-defined for the layer.`)}countParams(){if(!this.built)throw new Cy(`You tried to call countParams() on ${this.name}, but the layer is not built yet. Build it first by calling build(batchInputShape).`);return I4(this.weights)}build(e){this.built=!0}getWeights(e=!1){return z4(e?this.trainableWeights:this.weights)}setWeights(e){M(()=>{let t=this.weights;if(t.length!==e.length)throw new K(`You called setWeights(weights) on layer "${this.name}" with a weight list of length ${e.length}, but the layer was expecting ${t.length} weights. Provided weights: ${e}...`);if(t.length===0)return;let n=[],r=z4(t);for(let i=0;i<r.length;++i){let a=r[i],o=t[i],s=e[i];if(!Fs(a.shape,s.shape))throw new K(`Layer weight shape ${a.shape} not compatible with provided weight shape ${s.shape}`);n.push([o,s])}e3(n)})}addWeight(e,t,n,r,i,a,o,s){if(this._addedWeightNames.indexOf(e)!==-1)throw new K(`Duplicate weight name ${e} for layer ${this.name}`);this._addedWeightNames.push(e),n??=`float32`,this.fastWeightInitDuringBuild&&(r=s==null?M4(`zeros`):s());let c=r.apply(t,n),l=new R4(c,n,e,a,o);return c.dispose(),i!=null&&this.addLoss(()=>i.apply(l.read())),(a??=!0)?this._trainableWeights.push(l):this._nonTrainableWeights.push(l),l}setFastWeightInitDuringBuild(e){this.fastWeightInitDuringBuild=e}addLoss(e){e==null||Array.isArray(e)&&e.length===0||(e=Ay(e),this._losses!==void 0&&this._losses!==null&&this.losses.push(...e))}computeOutputShape(e){return e}computeMask(e,t){if(!this.supportsMasking){if(t!=null){if(Array.isArray(t))t.forEach(e=>{if(e!=null)throw TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)});else throw TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)}return null}return t}setMaskMetadata(e,t,n){if(!this.supportsMasking)return;let r=this.computeMask(e,n),i=Ay(t),a=Ay(r);if(i.length!==a.length)throw Error(`${this.name} outputs ${i.length} tensors but ${i.length} masks for those tensors`);for(let e=0;e<i.length;e++)i[e].kerasMask=a[e]}addInboundNode(e,t,n,r,i,a,o=null){let s=Ay(e);t=Ay(t),n=Ay(n),r=Ay(r),i=P4(i),a=P4(a);let c=[],l=[],u=[];for(let e of s)c.push(e.sourceLayer),l.push(e.nodeIndex),u.push(e.tensorIndex);new i3({outboundLayer:this,inboundLayers:c,nodeIndices:l,tensorIndices:u,inputTensors:s,outputTensors:t,inputMasks:n,outputMasks:r,inputShapes:i,outputShapes:a},o);for(let e=0;e<t.length;e++)t[e].sourceLayer=this,t[e].nodeIndex=this.inboundNodes.length-1,t[e].tensorIndex=e}getConfig(){let e={name:this.name,trainable:this.trainable};return this.batchInputShape!=null&&(e.batchInputShape=this.batchInputShape),this.dtype!=null&&(e.dtype=this.dtype),e}disposeWeights(){return this.weights.forEach(e=>e.dispose()),this.weights.length}assertNotDisposed(){if(this._refCount===0)throw Error(`Layer '${this.name}' is already disposed.`)}dispose(){if(!this.built)throw Error(`Cannot dispose Layer ${this.name} because it has not been built yet.`);if(this._refCount===null)throw Error(`Cannot dispose Layer ${this.name} because it has not been used yet.`);this.assertNotDisposed();let e=0;return--this._refCount===0&&(e=this.disposeWeights()),{refCountAfterDispose:this._refCount,numDisposedVariables:e}}};function o3(e,t,n){if((t==null||n!=null&&n>0)&&(t=e.sourceLayer,n=e.nodeIndex),t.inboundNodes.length===0)return[e];{let e=t.inboundNodes[n];if(e.inboundLayers.length===0)return e.inputTensors;{let t=[];for(let n=0;n<e.inboundLayers.length;n++){let r=o3(e.inputTensors[n],e.inboundLayers[n],e.nodeIndices[n]);for(let e of r)t.indexOf(e)===-1&&t.push(e)}return t}}}var s3=class extends Y{constructor(e){if(super({dtype:e.dtype,name:e.name==null?c2(`input`).toString():e.name}),e.batchSize??=null,e.sparse??=!1,this.trainable=!1,this.built=!0,this.sparse=e.sparse,e.inputShape!=null&&e.batchInputShape!=null)throw new K(`Only provide the inputShape OR batchInputShape argument to inputLayer, not both at the same time.`);let t=e.batchInputShape;if(t==null){if(e.inputShape==null)throw new K("An InputLayer should be passed either a `batchInputShape` or an `inputShape`.");t=[e.batchSize].concat(e.inputShape)}else if(e.batchSize!=null)throw new K(`Cannot specify batchSize if batchInputShape is specified when creating an InputLayer.`);let n=e.dtype||`float32`;this.batchInputShape=t,this.dtype=n,this.inputSpec=[{shape:t}];let r=new n3(this.dtype,this.batchInputShape,this,[],{},this.name);r.nodeIndex=0,r.tensorIndex=0,new i3({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:[r],outputTensors:[r],inputMasks:[null],outputMasks:[null],inputShapes:[t],outputShapes:[t]})}apply(e,t){throw new K(`Cannot pass any input to an InputLayer's apply() method. InputLayer name: ${this.name}`)}dispose(){return{refCountAfterDispose:this._refCount,numDisposedVariables:0}}getConfig(){return{batchInputShape:this.batchInputShape,dtype:this.dtype,sparse:this.sparse,name:this.name}}};s3.className=`InputLayer`,v(s3);function c3(e){if(e.batchShape==null&&e.shape==null)throw Error("Please provide to Input either a `shape` or a `batchShape` argument. Note that `shape` does not include the batch dimension.");if(e.batchShape!=null&&e.shape!=null)throw new K("Please provide either a `shape` or `batchShape` argument to Input, but not both.");let t=e.batchShape;e.shape!=null&&t==null&&(t=[null].concat(e.shape));let n=e.dtype;return n??=`float32`,new s3({batchInputShape:t,name:e.name,dtype:n,sparse:e.sparse}).inboundNodes[0].outputTensors[0]}var l3=class e{constructor(t){if(this.id2Value={},this.id2Mask={},this.name2Id={},t instanceof e)for(let e in t.id2Value)this.id2Value[e]=t.id2Value[e],e in t.id2Mask&&(this.id2Mask[e]=t.id2Mask[e]);else{if(t==null)return;for(let e of t)this.add(e.key,e.value)}}add(e,t,n){if(this.id2Value[e.id]==null)this.id2Value[e.id]=function(e,t){if(e.dtype==null||e.dtype===t.dtype)return t;try{return E(t,e.dtype)}catch{throw new K(`The dtype of the feed (${t.dtype}) can not be cast to the dtype of the key '${e.name}' (${e.dtype}).`)}}(e,t),this.name2Id[e.name]=e.id,n!=null&&(this.id2Mask[e.id]=n);else throw new K(`Duplicate key: name=${e.name}, id=${e.id}`);return this}addFeed(e){this.add(e.key,e.value)}hasKey(e){return this.id2Value[e.id]!=null}names(){return Object.keys(this.name2Id)}getValue(e){if(e instanceof n3){if(this.id2Value[e.id]==null)throw new K(`Nonexistent key: ${e.name}`);return this.id2Value[e.id]}{let t=this.name2Id[e];if(t==null)throw new K(`Feed dict has no SymbolicTensor name: ${e}`);return this.id2Value[t]}}getMask(e){if(e instanceof n3){if(this.id2Value[e.id]==null)throw new K(`Nonexistent key: ${e.name}`);return this.id2Mask[e.id]}{let t=this.name2Id[e];if(t==null)throw new K(`Feed dict has no SymbolicTensor name: ${e}`);return this.id2Mask[t]}}disposeMasks(){this.id2Mask!=null&&or(this.id2Mask)}},u3=new Ty,d3=new Ty;function f3(e,t,n,r){let i=n!=null&&n.training,a=Array.isArray(e),o=a?e:[e],s=o.map(e=>e.name),c=[],l=t.names();for(let e of s)l.indexOf(e)===-1?c.push(null):c.push(t.getValue(e));r!=null&&(r.maxNumTensors=-1/0,r.minNumTensors=1/0);let u=s.join(`,`)+`|`+t.names().sort().join(`,`),d=u3.get(u),f;if(d==null){let e=function(e,t){O(e!=null&&e.length>0,()=>`Expected at least one fetch, got none`);let n=[],r={};if(e.length===1){let i=p3(e[0],t);n=i.sorted,r=i.recipientMap}else{let i=new Set;for(let a of e){let{sorted:e,recipientMap:o}=p3(a,t);for(let t of e)i.has(t.name)||(n.push(t),i.add(t.name));for(let e in o)r[e]??(r[e]=new Set),o[e].forEach(t=>r[e].add(t))}}return{sorted:n,recipientCounts:function(e){let t={};for(let n in e)t[n]=e[n].size;return t}(r)}}(o,t);d=e.sorted,f=e.recipientCounts,u3.put(u,d),d3.put(u,f)}f={},i||Object.assign(f,d3.get(u));let p=new l3(t);for(let e=0;e<d.length;++e){if(r!=null){let e=hr().numTensors;e>r.maxNumTensors&&(r.maxNumTensors=e),e<r.minNumTensors&&(r.minNumTensors=e)}let a=d[e],o=a.sourceLayer;if(o instanceof s3)continue;let l=[],u=[],m=[],h=!1;for(let e of a.inputs){let n=p.getValue(e),r=p.getMask(e);l.push(n),u.push(r),r!=null&&(h=!0),i||(f[e.name]--,f[e.name]===0&&!t.hasKey(e)&&s.indexOf(e.name)===-1&&!n.isDisposed&&e.sourceLayer.stateful!==!0&&m.push(n))}h&&(n||={},n.mask=u[0]);let g=Ay(o.apply(l,n)),_=null;o.supportsMasking&&(_=o.computeMask(l,u));let v=m3(a),y=Array.isArray(v)?v:[v];for(let e=0;e<y.length;++e){p.hasKey(y[e])||p.add(y[e],g[e],Array.isArray(_)?_[0]:_);let t=s.indexOf(y[e].name);t!==-1&&(c[t]=g[e])}i||or(m)}return p.disposeMasks(),a?c:c[0]}function p3(e,t){let n=new Set,r=[],i={};for(let e of t.names())n.add(e);let a=[],o=[];for(a.push(e);a.length>0;){let e=a[a.length-1];if(n.has(e.name)){a.pop();continue}let t=o[o.length-1]===a.length-1;if(e.inputs.length===0||t)a.pop(),r.push(e),n.add(e.name),t&&o.pop();else{o.push(a.length-1);for(let t of e.inputs)i[t.name]??(i[t.name]=new Set),i[t.name].add(e.name),n.has(t.name)||a.push(t)}}return{sorted:r,recipientMap:i}}function m3(e){let t;if(e.sourceLayer.inboundNodes.length===1)t=e.sourceLayer.output;else{let n=null;for(let t=0;t<e.sourceLayer.inboundNodes.length;++t)for(let r of e.sourceLayer.inboundNodes[t].outputTensors)if(r.id===e.id){n=t;break}t=e.sourceLayer.getOutputAt(n)}return t}A().registerFlag(`TOPOLOGICAL_SORT_CACHE_MAX_ENTRIES`,()=>100,function(e){u3?.setMaxEntries(e),d3?.setMaxEntries(e)});function h3(e,t){return M(()=>en(j(B(e,e),t,!0)))}var g3=class extends Ot{getConfig(){return{}}},_3=class extends g3{constructor(e){super(),this.defaultMaxValue=2,this.defaultAxis=0,this.maxValue=e.maxValue==null?this.defaultMaxValue:e.maxValue,this.axis=e.axis==null?this.defaultAxis:e.axis}apply(e){return M(()=>{let t=h3(e,this.axis),n=sf(t,0,this.maxValue);return B(e,m(n,k(j2(),t)))})}getConfig(){return{maxValue:this.maxValue,axis:this.axis}}};_3.className=`MaxNorm`,v(_3);var v3=class extends g3{constructor(e){super(),this.defaultAxis=0,this.axis=e.axis==null?this.defaultAxis:e.axis}apply(e){return M(()=>m(e,k(j2(),h3(e,this.axis))))}getConfig(){return{axis:this.axis}}};v3.className=`UnitNorm`,v(v3);var y3=class extends g3{apply(e){return Dr(e)}};y3.className=`NonNeg`,v(y3);var b3=class extends g3{constructor(e){super(),this.defaultMinValue=0,this.defaultMaxValue=1,this.defaultRate=1,this.defaultAxis=0,this.minValue=e.minValue==null?this.defaultMinValue:e.minValue,this.maxValue=e.maxValue==null?this.defaultMaxValue:e.maxValue,this.rate=e.rate==null?this.defaultRate:e.rate,this.axis=e.axis==null?this.defaultAxis:e.axis}apply(e){return M(()=>{let t=h3(e,this.axis),n=k(B(this.rate,sf(t,this.minValue,this.maxValue)),B(1-this.rate,t));return B(e,m(n,k(j2(),t)))})}getConfig(){return{minValue:this.minValue,maxValue:this.maxValue,rate:this.rate,axis:this.axis}}};b3.className=`MinMaxNorm`,v(b3);var x3={maxNorm:`MaxNorm`,minMaxNorm:`MinMaxNorm`,nonNeg:`NonNeg`,unitNorm:`UnitNorm`};function S3(e){return Py(e)}function C3(e,t={}){return Iy(e,kt.getMap().classNameMap,t,`constraint`)}function w3(e){return e==null?null:typeof e==`string`?C3({className:e in x3?x3[e]:e,config:{}}):e instanceof g3?e:C3(e)}var T3=e({maxNorm:()=>E3,minMaxNorm:()=>k3,nonNeg:()=>O3,unitNorm:()=>D3});function E3(e){return new _3(e)}function D3(e){return new v3(e)}function O3(){return new y3}function k3(e){return new b3(e)}var A3=e({constant:()=>N3,glorotNormal:()=>e6,glorotUniform:()=>z3,heNormal:()=>t6,heUniform:()=>n6,identity:()=>L3,leCunNormal:()=>r6,leCunUniform:()=>i6,ones:()=>M3,orthogonal:()=>a6,randomNormal:()=>F3,randomUniform:()=>P3,truncatedNormal:()=>I3,varianceScaling:()=>R3,zeros:()=>j3});function j3(){return new p4}function M3(){return new m4}function N3(e){return new h4(e)}function P3(e){return new g4(e)}function F3(e){return new _4(e)}function I3(e){return new v4(e)}function L3(e){return new y4(e)}function R3(e){return new x4(e)}function z3(e){return new S4(e)}function e6(e){return new C4(e)}function t6(e){return new w4(e)}function n6(e){return new T4(e)}function r6(e){return new E4(e)}function i6(e){return new D4(e)}function a6(e){return new O4(e)}async function o6(e){if(e==null)return;let t=[],n=[],r=[];for(let i in e){let a=e[i];typeof a!=`number`&&(t.push(a.data()),n.push(i),r.push(a))}if(t.length>0){let i=await Promise.all(t);for(let t=0;t<i.length;++t)e[n[t]]=i[t][0];or(r)}}function s6(e){if(e!=null)for(let t in e){let n=e[t];typeof n!=`number`&&n.dispose()}}var c6;{let e=c6||={};e[e.SILENT=0]=`SILENT`,e[e.VERBOSE=1]=`VERBOSE`}var l6=class{constructor(){this.validationData=null}setParams(e){this.params=e}async onEpochBegin(e,t){}async onEpochEnd(e,t){}async onBatchBegin(e,t){}async onBatchEnd(e,t){}async onTrainBegin(e){}async onTrainEnd(e){}setModel(e){}},u6=class{constructor(e,t=10){e??=[],this.callbacks=e,this.queueLength=t}append(e){this.callbacks.push(e)}setParams(e){for(let t of this.callbacks)t.setParams(e)}setModel(e){for(let t of this.callbacks)t.setModel(e)}async onEpochBegin(e,t){t??={};for(let n of this.callbacks)await n.onEpochBegin(e,t)}async onEpochEnd(e,t){t??={};for(let n of this.callbacks)await n.onEpochEnd(e,t)}async onBatchBegin(e,t){t??={};for(let n of this.callbacks)await n.onBatchBegin(e,t)}async onBatchEnd(e,t){t??={};for(let n of this.callbacks)await n.onBatchEnd(e,t)}async onTrainBegin(e){e??={};for(let t of this.callbacks)await t.onTrainBegin(e)}async onTrainEnd(e){e??={};for(let t of this.callbacks)await t.onTrainEnd(e)}},d6=class extends l6{constructor(){super()}async onEpochBegin(e){this.seen=0,this.totals={}}async onBatchEnd(e,t){t??={};let n=t.size==null?0:t.size;this.seen+=n;for(let e in t){let r=t[e];if(typeof r==`number`)this.totals.hasOwnProperty(e)||(this.totals[e]=0),this.totals[e]=this.totals[e]+r*n;else{let t;e in this.totals?t=this.totals[e]:this.totals[e]=0;let i=M(()=>k(this.totals[e],B(r,n)));this.totals[e]=i,t?.dispose()}}}async onEpochEnd(e,t){if(t!=null)for(let e of this.params.metrics)this.totals[e]!=null&&(typeof this.totals[e]==`number`?t[e]=this.totals[e]/this.seen:M(()=>{let n=B(m(1,this.seen),this.totals[e]);t[e]=n,this.totals[e].dispose(),mr(t[e])}))}},f6=class extends l6{async onTrainBegin(e){this.epoch=[],this.history={}}async onEpochEnd(e,t){t??={},this.epoch.push(e);for(let e in t)this.history[e]??(this.history[e]=[]),this.history[e].push(t[e])}async syncData(){let e=[],t=[],n=[];for(let r in this.history){let i=this.history[r];for(let a=0;a<i.length;++a)if(typeof i[a]!=`number`){let o=i[a];e.push(o.data()),t.push(r),n.push(a)}}let r=await Promise.all(e);for(let e=0;e<r.length;++e)this.history[t[e]][n[e]].dispose(),this.history[t[e]][n[e]]=r[e][0]}},p6=class extends l6{constructor(e,t){if(super(),this.currentEpoch=0,this.nowFunc=e.nowFunc,this.nextFrameFunc=e.nextFrameFunc||n0,this.yieldEvery=t||`auto`,this.yieldEvery===`auto`&&(this.yieldEvery=125),this.yieldEvery===`never`&&e.onYield!=null)throw Error("yieldEvery is `never` but you provided an `onYield` callback. Either change `yieldEvery` or remove the callback");vl(this.yieldEvery)&&(this.maybeWait=function(e,t,n){let r=n==null?ni():n(),i;return(...a)=>{let o=n==null?ni():n();return o-r<t?i:(r=o,i=e(...a))}}(this.maybeWait.bind(this),this.yieldEvery,this.nowFunc)),this.trainBegin=e.onTrainBegin,this.trainEnd=e.onTrainEnd,this.epochBegin=e.onEpochBegin,this.epochEnd=e.onEpochEnd,this.batchBegin=e.onBatchBegin,this.batchEnd=e.onBatchEnd,this.yield=e.onYield}async maybeWait(e,t,n){let r=[];this.yield!=null&&(await o6(n),r.push(this.yield(e,t,n))),r.push(this.nextFrameFunc()),await Promise.all(r)}async onEpochBegin(e,t){this.currentEpoch=e,this.epochBegin!=null&&(await o6(t),await this.epochBegin(e,t))}async onEpochEnd(e,t){let n=[];this.epochEnd!=null&&(await o6(t),n.push(this.epochEnd(e,t))),this.yieldEvery===`epoch`&&n.push(this.nextFrameFunc()),await Promise.all(n)}async onBatchBegin(e,t){this.batchBegin!=null&&(await o6(t),await this.batchBegin(e,t))}async onBatchEnd(e,t){let n=[];this.batchEnd!=null&&(await o6(t),n.push(this.batchEnd(e,t))),this.yieldEvery===`batch`?n.push(this.nextFrameFunc()):vl(this.yieldEvery)&&n.push(this.maybeWait(this.currentEpoch,e,t)),await Promise.all(n)}async onTrainBegin(e){this.trainBegin!=null&&(await o6(e),await this.trainBegin(e))}async onTrainEnd(e){this.trainEnd!=null&&(await o6(e),await this.trainEnd(e))}};function m6(e,t){return(e??={})instanceof l6?[e]:Array.isArray(e)&&e[0]instanceof l6?e:Ay(e).map(e=>new p6(e,t))}var h6=class e{constructor(){}static registerCallbackConstructor(t,n){O(t>=0&&Number.isInteger(t),()=>`Verbosity level is expected to be an integer >= 0, but got ${t}`),e.checkForDuplicate(n),e.constructors[t]??(e.constructors[t]=[]),e.constructors[t].push(n)}static checkForDuplicate(t){for(let n in e.constructors)e.constructors[+n].forEach(e=>{if(e===t)throw new K(`Duplicate callback constructor.`)})}static clear(){e.constructors={}}static createCallbacks(t){let n=[];for(let r in e.constructors){let i=+r;t>=i&&n.push(...e.constructors[i])}return n.map(e=>new e)}};h6.constructors={};function g6(e,t,n,r,i,a,o,s,c){let l=new f6,u=[new d6,...h6.createCallbacks(t)];e!=null&&u.push(...e),u.push(l);let d=new u6(u);return d.setParams({epochs:n,initialEpoch:r,samples:i,steps:a,batchSize:o,verbose:t,doValidation:s,metrics:c}),{callbackList:d,history:l}}function _6(e,t={},n=!1){return Iy(e,kt.getMap().classNameMap,t,`layer`,n)}function v6(e,t){return M(()=>{e.dtype!==`float32`&&(e=E(e,`float32`));let n=j(i4(e),t,!0),r=hn(n.shape,j2()),i=en(yl(n,r));return m(e,i)})}function y6(e,t){return M(()=>Pp(i4(P(t,e)),-1))}function b6(e,t){return M(()=>Pp(On(P(t,e)),-1))}function x6(e,t){return M(()=>{let n=P(e,t),r=sf(On(e),j2(),Number.MAX_VALUE),i=On(m(n,r));return B(100,Pp(i,-1))})}function S6(e,t,n=!1){return M(()=>{if(n)t=Ah(t);else{let e=j(t,t.shape.length-1,!0);t=m(t,e)}return t=sf(t,j2(),1-j2()),yp(j(B(E(e,`float32`),_p(t)),t.shape.length-1))})}function C6(e,t,n=!1){return M(()=>{let r=E(ap(function(e){let t=[E2(e.shape)];return I(e,t)}(e)),`int32`);t=sf(t,j2(),1-j2());let i=t.shape;return S6(I(im(r,i[i.length-1]),i),t,n)})}function w6(e,t){return M(()=>{let n;return n=sf(t,j2(),1-j2()),n=_p(m(n,P(1,n))),Pp(function(e,t){if(!Fs(e.shape,t.shape))throw new K(`logits and labels must have the same shape, but got shapes ${JSON.stringify(e.shape)} and ${JSON.stringify(t.shape)}`);return M(()=>{let n=Dr(t),r=yp(On(t));return k(P(n,B(t,e)),vp(ep(r)))})}(e,n),-1)})}function T6(e,t){return M(()=>{let n=v6(e,-1),r=v6(t,-1),i=B(n,r);return yp(j(i,-1))})}var E6={meanSquaredError:y6,meanAbsoluteError:b6,meanAbsolutePercentageError:x6,meanSquaredLogarithmicError:function(e,t){return M(()=>{let n=sf(t,j2(),Number.MAX_VALUE),r=_p(k(1,n)),i=sf(e,j2(),Number.MAX_VALUE),a=_p(k(1,i));return Pp(i4(P(r,a)),-1)})},squaredHinge:function(e,t){return M(()=>Pp(i4(yl(0,P(1,B(e,t)))),-1))},hinge:function(e,t){return M(()=>Pp(yl(0,P(1,B(e,t))),-1))},categoricalHinge:function(e,t){return M(()=>{let n=j(B(e,t),-1),r=Ff(B(P(1,e),t),-1);return yl(0,k(1,P(r,n)))})},logcosh:function(e,t){return M(()=>{let n=Math.log(2),r=P(t,e);return Pp(P(k(r,bp(B(-2,r))),n),-1)})},categoricalCrossentropy:S6,sparseCategoricalCrossentropy:C6,binaryCrossentropy:w6,kullbackLeiblerDivergence:function(e,t){return M(()=>{let n=sf(e,j2(),1),r=sf(t,j2(),1);return j(B(e,_p(m(n,r))),-1)})},poisson:function(e,t){return M(()=>{let n=_p(k(j2(),t));return Pp(P(t,B(e,n)),-1)})},cosineProximity:T6};function D6(e){if(typeof e==`string`){if(e in E6)return E6[e];let t=`Unknown loss ${e}`;throw e.toLowerCase().includes(`softmaxcrossentropy`)&&(t=`Unknown loss ${e}. Use "categoricalCrossentropy" as the string name for tf.losses.softmaxCrossEntropy`),new K(t)}return e}function O6(e,t){return M(()=>Pp(Of(e,N2(sp(t,B(.5,am(t))),e.dtype)),-1))}function k6(e,t){return M(()=>N2(Of(wd(e,-1),wd(t,-1)),`float32`))}function A6(e,t){return M(()=>E(j(wp(Of(e,1),Of(t,1))),`float32`))}function j6(e,t){return M(()=>{let n=A6(e,t),r=function(e,t){return M(()=>E(j(wp(Of(e,0),Of(t,1))),`float32`))}(e,t),i=k(n,r);return E(kf(sp(i,0),m(n,i),0),`float32`)})}function M6(e,t){return w6(e,t)}function N6(e,t){return e.rank===t.rank&&(e=Lh(e,[e.rank-1])),(t=wd(t,-1)).dtype!==e.dtype&&(t=E(t,e.dtype)),E(Of(e,t),`float32`)}var P6=S6,F6=C6,I6={binaryAccuracy:O6,categoricalAccuracy:k6,precision:j6,categoricalCrossentropy:P6,sparseCategoricalCrossentropy:F6,mse:y6,MSE:y6,mae:b6,MAE:b6,mape:x6,MAPE:x6,cosine:T6};function L6(e){if(typeof e==`string`&&e in I6)return I6[e];if(typeof e!=`string`&&e!=null)return e;throw new K(`Unknown metric ${e}`)}function R6(e){if(Dy(e!==null,`Unknown LossOrMetricFn ${e}`),typeof e==`string`)return e;{let t;for(let n of Object.keys(E6))if(E6[n]===e){t=n;break}if(t!==void 0)return t;for(let n of Object.keys(I6))if(I6[n]===e){t=n;break}return t===void 0?e.name:t}}var z6=1048576;function eb(e,t,n=!1){if(typeof e!=`object`||!e||Object.getPrototypeOf(e)!==Object.prototype||!tb(e))throw Error(`User-defined metadata is expected to be a JSON object, but is not.`);if(n){let n=JSON.stringify(e);n.length>1048576&&console.warn(`User-defined metadata of model "${t}" is too large in size (length=${n.length} when serialized). It is not recommended to store such large objects in user-defined metadata. Please make sure its serialized length is <= ${z6}.`)}}function tb(e){if(e===null)return!0;if(typeof e==`object`){if(Object.getPrototypeOf(e)===Object.prototype){let t=Object.keys(e);for(let n of t)if(typeof n!=`string`||!tb(e[n]))return!1;return!0}if(Array.isArray(e)){for(let t of e)if(!tb(t))return!1;return!0}return!1}{let t=typeof e;return t===`string`||t===`number`||t===`boolean`}}function nb(e,t,n,r=console.log){let i=function(e){let t=!0,n=[],r=[];for(let t in e.nodesByDepth)n.push(e.nodesByDepth[t]);for(let e of n){if(e.length>1||e.length===1&&e[0].inboundLayers.length>1){t=!1;break}r.push(...e)}if(t)for(let n of e.layers){let e=!1;for(let i of n.inboundNodes)if(r.indexOf(i)!==-1){if(e){t=!1;break}e=!0}if(!t)break}return t}(e),a=[`Layer (type)`,`Input Shape`,`Output shape`,`Param #`],o;if(i?(t||=90,n||=[.32,.61,.89,1]):(t||=115,n||=[.24,.48,.7,.8,1]),n[n.length-1]<=1&&(n=n.map(e=>Math.floor(t*e))),!i){a.push(`Receives inputs`),o=[];for(let t in e.nodesByDepth)o.push(...e.nodesByDepth[t])}r(`_`.repeat(t)),rb(a,n,r),r(`=`.repeat(t));let s=e.layers;for(let e=0;e<s.length;++e)i?ib(s[e],n,r):ab(s[e],n,o,r),r((e===s.length-1?`=`:`_`).repeat(t));e.checkTrainableWeightsConsistency();let c=e.collectedTrainableWeights==null?I4(e.trainableWeights):I4(e.collectedTrainableWeights),l=I4(e.nonTrainableWeights);r(`Total params: ${c+l}`),r(`Trainable params: ${c}`),r(`Non-trainable params: ${l}`),r(`_`.repeat(t))}function rb(e,t,n=console.log){let r=``;for(let n=0;n<e.length;++n)n>0&&(r=r.slice(0,r.length-1)+` `),r+=e[n],r=r.slice(0,t[n]),r+=` `.repeat(t[n]-r.length);n(r)}function ib(e,t,n){let r,i;try{i=e.inboundNodes.map(e=>JSON.stringify(e.inputShapes)).join(`,`)}catch{i=`multiple`}try{r=JSON.stringify(e.outputShape)}catch{r=`multiple`}rb([`${e.name} (${e.getClassName()})`,i,r,e.countParams().toString()],t,n)}function ab(e,t,n,r){let i,a;try{a=e.inboundNodes.map(e=>JSON.stringify(e.inputShapes)).join(`,`)}catch{a=`multiple`}try{i=JSON.stringify(e.outputShape)}catch{i=`multiple`}let o=[];for(let t of e.inboundNodes)if(!(n!=null&&n.length>0&&n.indexOf(t)===-1))for(let e=0;e<t.inboundLayers.length;++e){let n=t.inboundLayers[e].name,r=t.nodeIndices[e],i=t.tensorIndices[e];o.push(`${n}[${r}][${i}]`)}let s=e.name,c=e.getClassName(),l=o.length===0?``:o[0];rb([`${s} (${c})`,a,i,e.countParams().toString(),l],t,r);for(let e=1;e<o.length;++e)rb([``,``,``,``,o[e]],t,r)}function ob(e,t,n){return(e===`inboundNodes`||e===`outputLayers`||e===`inputLayers`)&&t===0&&typeof n==`string`}function sb(e,t){if(e===null)return null;if(typeof e==`string`)return My(e);if(typeof e==`number`||typeof e==`boolean`)return e;if(e instanceof Array){let n=[],r=e.length;for(let i=0;i<r;++i){let r=e[i];ob(t,i,r)?n.push(r):n.push(sb(r,t))}return n}{let t={};for(let n of Object.keys(e)){let r=e[n];if(n===`name`&&typeof r==`string`)t[n]=r;else{let e=My(n);t[e]=sb(r,e)}}return t}}function cb(e,t){if(e==null)return null;if(typeof e==`string`)return jy(e);if(typeof e==`number`||typeof e==`boolean`)return e;if(e instanceof Array){let n=[],r=e.length;for(let i=0;i<r;++i){let r=e[i];ob(t,i,r)?n.push(r):n.push(cb(r,t))}return n}{let t={};for(let n of Object.keys(e)){let r=e[n],i=jy(n);t[i]=(n===`name`||n===`className`)&&typeof r==`string`?r:cb(r,n)}return t}}var lb=`4.22.0`,ub=e=>{let t=Object.keys(e);if(t.length===0)return!1;let n=t[0].split(`/`);return!isNaN(parseInt(n[n.length-1],10))},db=class e extends Y{constructor(t){if(super({}),this.containerNodes=new Set,this.name=t.name,this.name==null){let e=this.getClassName().toLowerCase();this.name=c2(e)}if(this.supportsMasking=!1,this.trainable_=!0,this.inputs=Array.isArray(t.inputs)?t.inputs.slice():[t.inputs],this.outputs=Array.isArray(t.outputs)?t.outputs.slice():[t.outputs],Ry(this.inputs).length!==this.inputs.length)throw new K(`The list of inputs passed to the model is redundant. All inputs should only appear once. Found: ${this.inputs.map(e=>e.name)}`);Ry(this.outputs).length!==this.outputs.length&&console.warn(`The list of outputs passed to the model is redundant. All outputs should only appear once. Found: ${this.outputs.map(e=>e.name)}`),this.inputLayers=[],this.inputLayersNodeIndices=[],this.inputLayersTensorIndices=[],this.outputLayers=[],this.outputLayersNodeIndices=[],this.outputLayersTensorIndices=[],this.layers=[],this.internalContainerRefs=[];for(let e of this.outputs){let t=e.sourceLayer,n=e.nodeIndex,r=e.tensorIndex;this.outputLayers.push(t),this.outputLayersNodeIndices.push(n),this.outputLayersTensorIndices.push(r)}for(let e of this.inputs){let t=e.sourceLayer,n=e.nodeIndex,r=e.tensorIndex;Dy(n===0,`input layer has >1 nodes`),Dy(r===0,`input layer has >1 tensors`),this.inputLayers.push(t),this.inputLayersNodeIndices.push(n),this.inputLayersTensorIndices.push(r)}this.inputNames=[],this.outputNames=[],this.feedInputShapes=[],this.feedInputNames=[],this.feedOutputNames=[];for(let e=0;e<this.inputLayers.length;e++){let n=this.inputLayers[e];if(!(n instanceof s3))throw TypeError(`Input layers to a LayersModel must be InputLayer objects. Received inputs: ${t.inputs}. Input ${e} (0-based) originates from layer type ${n.getClassName()}.`);this.inputNames.push(n.name),this.feedInputShapes.push(n.batchInputShape),this.feedInputNames.push(n.name)}for(let e of this.outputLayers)this.outputNames.push(e.name);this.internalInputShapes=this.inputs.map(e=>e.shape),this.internalOutputShapes=this.outputs.map(e=>e.shape);let n={},r={},i={},a={},o={},s=[],c=(t,n,r,i,a,l)=>{(i==null||a==null||l==null)&&(i=t.sourceLayer,a=t.nodeIndex,l=t.tensorIndex);let u=i.inboundNodes[a];if(r.indexOf(u)!==-1)throw new Cy(`The tensor ${t.name} at layer "${i.name}" is part of a cycle.`);if(n.indexOf(u)!==-1)return;this.containerNodes.add(e.nodeKey(i,a)),i.id in o||(o[i.id]=Object.keys(o).length),r.indexOf(u)===-1&&r.push(u);let d=u.inboundLayers.length;for(let e=0;e<d;e++){let t=u.inputTensors[e],i=u.inboundLayers[e],a=u.nodeIndices[e],o=u.tensorIndices[e];c(t,n,r,i,a,o)}for(n.push(u);r.indexOf(u)>=0;)r.splice(r.indexOf(u),1);s.push(u)},l=[],u=[];for(let e of this.outputs)c(e,l,u);let d=s.slice().reverse();for(let e of d){r[e.id]=e,e.id in n||(n[e.id]=0);let t=n[e.id],o=i[e.outboundLayer.id]==null?0:i[e.outboundLayer.id];t=Math.max(t,o),i[e.outboundLayer.id]=t,a[e.outboundLayer.id]=e.outboundLayer,n[e.id]=t;for(let i=0;i<e.inboundLayers.length;i++){let a=e.inboundLayers[i],o=e.nodeIndices[i],s=a.inboundNodes[o],c=n[s.id]==null?0:n[s.id];n[s.id]=Math.max(t+1,c),r[s.id]=s}}let f={};for(let e in n){let t=n[e];t in f||(f[t]=[]),f[t].push(r[e])}let p={};for(let e in i){let t=i[e];t in p||(p[t]=[]),p[t].push(a[e])}let m=Object.keys(p).map(e=>parseInt(e,10)).sort(Ly);this.layers=[];for(let t of m){let n=p[t];n.sort((e,t)=>{let n=o[e.id],r=o[t.id];return n<r?-1:+(n>r)});for(let t of n)t instanceof e&&this.internalContainerRefs.push(t),this.layers.push(t)}this.layersByDepth=p,m=Object.keys(f).map(e=>parseInt(e,10)).sort(Ly);let h=this.inputs.slice(),g=[];for(let e of m)for(let t of f[e]){let e=t.outboundLayer;if(e!=null){for(let n of t.inputTensors)if(h.indexOf(n)===-1)throw new Cy(`Graph disconnected: cannot obtain value for tensor ${n} at layer "${e.name}". The following previous layers were accessed without issue: ${g}`);for(let e of t.outputTensors)h.push(e);g.push(e.name)}}this.nodesByDepth=f;let _=this.layers.map(e=>e.name);for(let e of _){let t=_.filter(t=>t===e).length;if(t!==1)throw new Cy(`The name "${e}" is used ${t} times in the model. All layer names should be unique. Layer names: `+JSON.stringify(_))}this.outboundNodes=[],this.inboundNodes=[],new i3({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:this.inputs.map(e=>null),outputMasks:this.outputs.map(e=>null),inputShapes:this.inputs.map(e=>e.shape),outputShapes:this.outputs.map(e=>e.shape)}),this.built=!0,this._refCount=1}assertNotDisposed(){if(this._refCount===0)throw Error(`Container '${this.name}' is already disposed.`)}dispose(){this.assertNotDisposed();let e={refCountAfterDispose:null,numDisposedVariables:0};if(--this._refCount===0){for(let t of this.layers)e.numDisposedVariables+=t.dispose().numDisposedVariables;for(let t of this.internalContainerRefs)e.numDisposedVariables+=t.dispose().numDisposedVariables}return e.refCountAfterDispose=this._refCount,e}get trainable(){return this.trainable_}set trainable(e){this.layers.forEach(t=>{t._trainableWeights.forEach(t=>t.trainable=e)}),this.trainable_=e}get trainableWeights(){if(this._trainableWeights.length>0)throw new K(`Container instance unexpectedly contains _trainableWeights.The trainable weights of a Container are a union of the trainable weights of its consituent Layers. Its own _trainableWeights must remain an empty Array.`);if(!this.trainable)return[];let e=[];for(let t of this.layers)e=e.concat(t.trainableWeights);return e}get nonTrainableWeights(){let e=[];for(let t of this.layers)e.push(...t.nonTrainableWeights);if(!this.trainable){let t=[];for(let e of this.layers)t.push(...e.trainableWeights);return t.concat(e)}return e}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}loadWeights(e,t=!0){let n={},r=0,i=ub(e);i&&this.parseWeights(e);for(let e of this.layers)for(let[t,a]of e.weights.entries()){let e=i?`${a.name.split(`/`).slice(0,-1).join(`/`)+`/`}${t}`:a.originalName;if(n[e]!=null)throw new K(`Duplicate weight name: ${e}`);n[e]=a,r++}let a=[];for(let r in e){let i=r;if(n[r]==null){let e=r.split(`/`);i=e.slice(0,-2).concat([e[e.length-1]]).join(`/`)}if(n[i]!=null)a.push([n[i],e[r]]);else if(t)throw new K(`Provided weight data has no target variable: ${r}`);delete n[i]}if(t){let e=[];for(let t in n)e.push(t);if(e.length>0)throw new K(`${e.length} of ${r} weights are not set: ${e}`)}e3(a)}parseWeights(e){for(let t in Object.keys(e)){let n=t.split(`/`),r=[`vars`,`layer_checkpoint_dependencies`],i=n.map(e=>e.startsWith(`_`)?e.slice(1):e).filter(e=>!r.includes(e)).join(`/`);i!==t&&(e[i]=e[t],delete e[t])}}updatedConfig(){let e=this.getConfig(),t={};return t.className=this.getClassName(),t.config=e,t.kerasVersion=`tfjs-layers ${lb}`,t.backend=`TensorFlow.js`,t}toJSON(e,t=!0){let n=cb(this.updatedConfig());return t?JSON.stringify(n):n}call(e,t){return M(()=>{e=Ay(e);let n=new l3;for(let t=0;t<this.inputs.length;++t)n.add(this.inputs[t],e[t]);return f3(this.outputs,n,t)})}computeMask(e,t){return M(()=>{e=Ay(e);let n;return n=t==null?Ey(null,e.length):Ay(t),this.runInternalGraph(e,n)[1]})}computeOutputShape(e){let t=P4(e);if(t.length!==this.inputLayers.length)throw new K(`Invalid inputShape argument ${e}: model has ${this.inputLayers.length} tensor inputs.`);let n={};for(let e=0;e<t.length;e++){let r=this.inputLayers[e],i=t[e],a=r.name+`_0_0`;n[a]=i}let r=Object.keys(this.nodesByDepth).map(e=>parseInt(e,10)).sort(Ly);if(r.length>1)for(let e of r){let t=this.nodesByDepth[e];for(let e of t){let t=e.outboundLayer;if(this.inputLayers.map(e=>e.id).indexOf(t.id)!==-1)continue;let r=[];for(let t=0;t<e.inboundLayers.length;t++){let i=e.inboundLayers[t],a=e.nodeIndices[t],o=e.tensorIndices[t],s=n[`${i.name}_${a}_${o}`];r.push(s)}let i=P4(t.computeOutputShape(ky(r))),a=t.inboundNodes.indexOf(e);for(let e=0;e<i.length;e++){let r=`${t.name}_${a}_${e}`;n[r]=i[e]}}}let i=[],a=[];for(let e=0;e<this.outputLayers.length;e++){let t=this.outputLayers[e],n=this.outputLayersNodeIndices[e],r=this.outputLayersTensorIndices[e],i=`${t.name}_${n}_${r}`;a.push(i)}for(let e=0;e<a.length;e++){let t=a[e];Dy(t in n),i.push(n[t])}return ky(i)}runInternalGraph(e,t){t??=Ey(null,e.length);let n={};for(let r=0;r<this.inputs.length;++r){let i=this.inputs[r],a=e[r],o=t[r];n[i.id]=[a,o]}let r=Object.keys(this.nodesByDepth).map(e=>parseInt(e,10)).sort(Ly);for(let e of r){let t=this.nodesByDepth[e];for(let e of t){let t=e.outboundLayer,r=e.inputTensors,i=e.outputTensors,a=[];for(let e of r)e.id in n&&a.push(n[e.id]);if(a.length===r.length){let r={},o,s,c,l;if(e.callArgs!=null&&(r=e.callArgs),a.length===1){let[e,n]=a[0];r.mask??(r.mask=n),c=Ay(t.call(e,r)),l=Ay(t.computeMask(e,n)),o=[e],s=[n]}else o=a.map(e=>e[0]),s=a.map(e=>e[1]),r.mask??(r.mask=s),c=Ay(t.call(o,r)),l=Ay(t.computeMask(o,s));if(t.activityRegularizer)throw new q(`LayersModel invocation with concrete Tensor value(s) in the presence of activity regularizer(s) is not supported yet.`);for(let e=0;e<i.length;++e){let t=i[e],r=c[e],a=l[e];n[t.id]=[r,a]}}}}let i=[],a=[],o=[];for(let e of this.outputs){Dy(e.id in n,`Could not compute output ${e.name} : ${e.id}`);let[t,r]=n[e.id];o.push(t.shape),i.push(t),a.push(r)}return[i,a,o]}buildNodeConversionMap(t){let n={},r;for(let t of this.layers){r=+(t instanceof e);for(let i=0;i<t.inboundNodes.length;i++){let a=e.nodeKey(t,i);this.containerNodes.has(a)&&(n[a]=r,r+=1)}}return n}getLayer(e,t){if(t!=null)return this.findLayer(t);if(e==null)throw new K(`Provide either a layer name or layer index`);if(typeof e==`number`)return this.findLayer(e);for(let t of this.layers)if(t.name===e)return t;throw new K(`No such layer: ${e}`)}findLayer(e){if(this.layers.length<=e)throw new K(`Was asked to retrieve layer at index ${e}, but model only has ${this.layers.length} layer(s).`);return this.layers[e]}calculateLosses(){return M(()=>{let t=[];for(let n of this.layers)for(let r=0;r<n.inboundNodes.length;++r){let i=e.nodeKey(n,r);this.containerNodes.has(i)&&t.push(...n.calculateLosses())}return t})}getConfig(){let t={name:this.name},n=this.buildNodeConversionMap(this.layers),r=[];for(let t of this.layers){let i=t.getClassName(),a=t.getConfig(),o=[];for(let r=0;r<t.inboundNodes.length;r++){let i=t.inboundNodes[r],a=e.nodeKey(t,r),s={};if(this.containerNodes.has(a)){if(i.callArgs)try{JSON.stringify(i.callArgs),s=i.callArgs}catch{console.warn(`Layer ${t.name} was passed non-serializable keyword arguments: ${i.callArgs}. They will not be included in the serialized model (and thus will be missing at deserialization time).`),s={}}if(i.inboundLayers.length>0){let t=[];for(let r=0;r<i.inboundLayers.length;r++){let a=i.inboundLayers[r],o=i.nodeIndices[r],c=i.tensorIndices[r],l=n[e.nodeKey(a,o)];l??=0,t.push([a.name,l,c,s])}o.push(t)}}}let s={};s.name=t.name,s.className=i,s.config=a,s.inboundNodes=o,r.push(s)}t.layers=r;let i=[];for(let t=0;t<this.inputLayers.length;t++){let r=this.inputLayers[t],a=this.inputLayersNodeIndices[t],o=e.nodeKey(r,a);if(!this.containerNodes.has(o))continue;let s=n[o];s??=0;let c=this.inputLayersTensorIndices[t];i.push([r.name,s,c])}t.inputLayers=i;let a=[];for(let t=0;t<this.outputLayers.length;t++){let r=this.outputLayers[t],i=this.outputLayersNodeIndices[t],o=e.nodeKey(r,i);if(!this.containerNodes.has(o))continue;let s=n[o];s??=0;let c=this.outputLayersTensorIndices[t];a.push([r.name,s,c])}return t.outputLayers=a,t}static fromConfig(e,t,n={},r=!1){let i={},a={};function o(e,t){e.name in a?a[e.name].push(t):a[e.name]=[t]}function s(e,t){let n=[],r;for(let a of t){let s=a[0],c=a[1],l=a[2];if(r=a[3]==null?{}:a[3],!(s in i)){o(e,t);return}let u=i[s];if(u.inboundNodes.length<=c){o(e,t);return}let d=u.inboundNodes[c];n.push(d.outputTensors[l])}n.length>0&&e.apply(ky(n),r)}function c(e){let n=e.name,a=_6(e,t.customObjects==null?{}:t.customObjects);a.setFastWeightInitDuringBuild(r),i[n]=a,e.inboundNodes.forEach(e=>{if(!(e instanceof Array))throw new K(`Corrupted configuration, expected array for nodeData: ${e}`);o(a,e)})}let l=t.name,u=t.layers;for(let e of u)c(e);for(;!zy(a);)for(let e of u){let t=i[e.name];if(t.name in a){let e=a[t.name];delete a[t.name];for(let n of e)s(t,n)}}let d=[],f=[],p=t.inputLayers;for(let e of p){let t=e[0],n=e[1],r=e[2];Dy(t in i);let a=i[t].inboundNodes[n].outputTensors;d.push(a[r])}let m=t.outputLayers;for(let e of m){let t=e[0],n=e[1],r=e[2];Dy(t in i);let a=i[t].inboundNodes[n].outputTensors;f.push(a[r])}return new e({inputs:d,outputs:f,name:l})}get stateful(){if(this._stateful)throw new K(`Container instance unexpectedly has _stateful = true. The statefulness of a Container is determined by the Layers it contains. Its _stateful property must remain the default false.`);for(let e of this.layers)if(e.stateful)return!0;return!1}resetStates(){M(()=>{this.layers.forEach(e=>{e.stateful&&e.resetStates()})})}};function fb(e,t){return function(e,t,n){let r=t.length;if(e==null||Array.isArray(e)&&e.length===0)return t.map(e=>null);if(r===1)return Array.isArray(e)&&e.length===1?e:typeof e==`object`&&t[0]in e?[e[t[0]]]:[e];if(Array.isArray(e)){if(e.length!==r)throw Error(`Provided ${n} is an array of ${e.length} element(s), but the model has ${r} outputs. Make sure a set of weights is provided for each model output.`);return e}if(typeof e==`object`&&Object.keys(e).length>0&&typeof e[Object.keys(e)[0]]==`object`){let n=[];return t.forEach(t=>{t in e?n.push(e[t]):n.push(null)}),n}throw Error(`The model has multiple (${r}) outputs, so ${n} must be either an array with ${r} elements or an object with ${t} keys. Provided ${n} not understood: ${JSON.stringify(e)}`)}(e,t,`classWeight`)}async function pb(e,t,n,r){if(t!=null||r!=null)throw Error(`Support sampleWeight is not implemented yet`);if(n!=null){let t=M(()=>{if(e.shape.length===1)return Pn(e);if(e.shape.length===2){if(e.shape[1]>1)return wd(e,1);if(e.shape[1]===1)return I(e,[e.shape[0]]);throw Error(`Encountered unexpected last-dimension size (${e.shape[1]}) during handling of class weights. The size is expected to be >= 1.`)}throw Error(`Unexpected rank of target (y) tensor (${e.rank}) during handling of class weights. The rank is expected to be 1 or 2.`)}),r=Array.from(await t.data());or(t);let i=[];return r.forEach(e=>{if(n[e]==null)throw Error(`classWeight must contain all classes in the training data. The class ${e} exists in the data but not in classWeight`);i.push(n[e])}),tg(i,`float32`)}return null}function mb(e,t){return B(e,t)}var hb=32;function gb(e,t){let n,r;n=t.xs,r=t.ys,O(n!=null&&r!=null,()=>`A Dataset iterator for fitDataset() is expected to generate objects of the form \`{xs: xVal, ys: yVal}\`, where the two values may be \`tf.Tensor\`, an array of Tensors, or a map of string to Tensor.  The provided Dataset instead generates ${t}`);let i=_b(`input`,e.inputNames,n),a=_b(`output`,e.outputNames,r),o=i[0].shape[0];O(i.length===e.inputs.length,()=>`LayersModel has ${e.inputs.length} inputs, but the dataset provides ${i.length} inputs.  (Expected input keys: ${JSON.stringify(e.inputNames)})`),O(a.length===e.outputs.length,()=>`LayersModel has ${e.outputs.length} outputs, but the dataset provides ${a.length} outputs.  (Expected output keys: ${JSON.stringify(e.outputNames)})`);for(let t=0;t<i.length;t++)O(i[t].shape[0]===o,()=>`Batch size mismatch: input ${e.inputNames[t]} has ${i[t].shape[0]}; expected  ${o} based on input ${e.inputNames[0]}.`);for(let t=0;t<a.length;t++)O(a[t].shape[0]===o,()=>`Batch size mismatch: output ${e.outputNames[t]} has ${a[t].shape[0]}; expected  ${o} based on input ${e.inputNames[0]}.`);return{xs:i,ys:a}}function _b(e,t,n){if(n instanceof Et)return[n];if(Array.isArray(n))return O(n.length===t.length,()=>`Received an array of ${n.length} Tensors, but expected ${t.length} to match the ${e} keys ${t}.`),n;{let r=[];for(let i of t){if(n[i]==null)throw new K(`The feature data generated by the dataset lacks the required ${e} key '${i}'.`);r.push(n[i])}return r}}function vb(e){if(e.length===3)throw new q(`Validation with sample weights is not implemented yet.`);return{xs:e[0],ys:e[1]}}async function yb(e,t,n){let r=n.batchesPerEpoch!=null;if(O(e.optimizer!=null,()=>`You must compile a model before training/testing. Use LayersModel.compile(modelCompileConfig).`),O(n!=null,()=>`For fitDataset(), the 2nd argument (config) is required, but it is not provided in this call.`),O(n.epochs!=null&&n.epochs>0&&Number.isInteger(n.epochs),()=>`For fitDataset(), config.epochs is expected to be a positive integer, but got ${n.epochs}`),O(!r||n.batchesPerEpoch>0&&Number.isInteger(n.batchesPerEpoch),()=>`For fitDataset(), config.batchesPerEpoch is expected to be a positive integer if specified, but got ${n.batchesPerEpoch}`),O(n.validationSplit==null,()=>"`validationSplit` is not supported by `fitDataset()`. Use validationData instead."),e.isTraining)throw Error(`Cannot start training because another fit() call is ongoing.`);e.isTraining=!0;try{let i=n.validationData!=null,a,o;if(i){if(xb(n.validationData))O(n.validationBatches==null||n.validationBatches>0&&Number.isInteger(n.validationBatches),()=>`For fitDataset() with dataset-based validation, config.validationBatches is expected not to be provided, or to be a positive integer, but got ${n.validationBatches}`);else{let e=vb(n.validationData);a=e.xs,o=e.ys}}let s=e.makeTrainFunction(),c=e.getDedupedMetricsNames(),l;l=i?c.slice().concat(c.map(e=>`val_`+e)):c.slice();let{callbackList:u,history:d}=g6(m6(n.callbacks,n.yieldEvery),n.verbose==null?1:n.verbose,n.epochs,null,null,bb(t,n),null,i,l);u.setModel(e),e.history=d,await u.onTrainBegin(),e.stopTraining_=!1;let f=n.initialEpoch==null?0:n.initialEpoch,p=await t.iterator();for(;f<n.epochs;){let l={};await u.onEpochBegin(f);let d=0,m=0;for(r||(p=await t.iterator());!r||d<n.batchesPerEpoch;){let t=await p.next();if(r&&t.done){console.warn(`You provided \`batchesPerEpoch\` as ${n.batchesPerEpoch}, but your dataset iterator ran out of data after ${d} batches; interrupting training. Make sure that your dataset can generate at least \`batchesPerEpoch * epochs\` batches (in this case, ${n.batchesPerEpoch*n.epochs} batches). You may need to use the repeat() function when building your dataset.`);break}if(t.value!=null){let{xs:r,ys:i}=gb(e,t.value),a={};a.batch=m,a.size=r[0].shape[0],await u.onBatchBegin(m,a);let o=[];if(n.classWeight!=null){let t=fb(n.classWeight,e.outputNames);for(let e=0;e<t.length;++e)o.push(await pb(i[e],null,t[e]))}let l=r.concat(i).concat(o),f=s(l);or(l);for(let e=0;e<c.length;++e){let t=c[e],n=f[e];a[t]=n,mr(n)}await u.onBatchEnd(m,a),s6(a),m++,d++}if(r?d>=n.batchesPerEpoch:t.done){if(i){let t;t=xb(n.validationData)?Ay(await e.evaluateDataset(n.validationData,{batches:n.validationBatches})):Ay(e.evaluate(a,o,{batchSize:n.validationBatchSize==null?hb:n.validationBatchSize,verbose:0}));for(let n=0;n<e.metricsNames.length;++n)l[`val_${e.metricsNames[n]}`]=t[n]}break}if(e.stopTraining_)break}if(await u.onEpochEnd(f,l),f++,e.stopTraining_)break}return await u.onTrainEnd(),await e.history.syncData(),e.history}finally{e.isTraining=!1}}function bb(e,t){let n=null;return t.batchesPerEpoch==null?Number.isFinite(e.size)&&(n=e.size):n=t.batchesPerEpoch,n}function xb(e){return typeof e.iterator==`function`}async function Sb(e,t,n){n||={};let r=n.batches!=null,i=e.testFunction,a=[];if(n.verbose>0)throw new q(`Verbose mode is not implemented yet.`);O(!r||n.batches>0&&Number.isInteger(n.batches),()=>`Test loop expects \`batches\` to be a positive integer, but received ${JSON.stringify(n.batches)}`);let o=function(e){return typeof e.next==`function`}(t)?t:await t.iterator(),s=0,c=0;for(;!r||c<n.batches;){let t=await o.next();if(a=M(()=>{if(t.value){let{xs:n,ys:r}=gb(e,t.value),o=n.concat(r),l=M(()=>i(o));if(or(o),c===0)for(let e=0;e<l.length;++e)a.push(H(0));let u=o[0].shape[0];for(let e=0;e<l.length;++e){let t=l[e],n=a[e];a[e]=M(()=>k(a[e],B(u,t))),c>0&&or(n)}or(l),s+=u,++c}return a}),t.done){r&&console.warn(`Your dataset iterator ran out of data during evaluateDataset(). Interrupting evalution. Make sure that your dataset can generate at least \`batches\` batches (in this case, ${n.batches} batches). You may need to use the repeat() function when building your dataset.`);break}}for(let e=0;e<a.length;++e){let t=a[e];a[e]=m(a[e],s),or(t)}return ky(a)}function Cb(e){O(e>0&&Number.isInteger(e),()=>`batchSize is required to be a positive integer, but got ${e}`)}function wb(e,t,n){return e==null?[null]:Array.isArray(e)?e.map(e=>F2(e,t,n-t)):F2(e,t,n-t)}function Tb(e,t){return M(()=>e==null?null:Array.isArray(e)?e.map(e=>Tb(e,t)):r4(e,t.dtype===`int32`?t:E(t,`int32`)))}function Eb(e,t){let n=[],r=0,i=null;for(;r<e;)(i=r+t)>=e&&(i=e),n.push([r,i]),r=i;return n}function Db(e){let t=[];e instanceof Et&&(e=[e]);for(let n=0;n<e.length;++n){let r=e[n];if(r.rank===1)t.push(P2(r,1));else if(r.rank===0)throw Error(`Expected tensor to be at least 1D, but received a 0D tensor (scalar).`);else t.push(r)}return t}function Ob(e,t){if(e==null)return;let n=[];if(t instanceof Et)n.push(t.id);else if(Array.isArray(t))t.forEach(e=>n.push(e.id));else if(t!=null)for(let e in t){let r=t[e];n.push(r.id)}let r=[];if(e instanceof Et)n.indexOf(e.id)===-1&&r.push(e);else if(Array.isArray(e))e.forEach(e=>{n.indexOf(e.id)===-1&&r.push(e)});else if(e!=null)for(let t in e){let i=e[t];n.indexOf(i.id)===-1&&r.push(i)}r.forEach(e=>{e.isDisposed||e.dispose()})}function kb(e){return Array.isArray(e)}function Ab(e){return!(e instanceof Et)&&!kb(e)}function jb(e,t,n,r=!0,i=``){if(t==null||t.length===0){if(e!=null){let t=!1;if(kb(e)&&e.length>0)t=!0;else if(Ab(e)){for(let n in e)if(e.hasOwnProperty(n)){t=!0;break}}else t=!0;if(t)throw new K(`Error when checking model ${i} expected no data, but got ${e}`)}return[]}if(e==null)return t.map(e=>null);let a;if(Ab(e)){e=e,a=[];for(let n of t){if(e[n]==null)throw new K(`No data provided for "${n}". Need data for each key in: ${t}`);a.push(e[n])}}else if(kb(e)){if((e=e).length!==t.length)throw new K(`Error when checking model ${i}: the Array of Tensors that you are passing to your model is not the size the model expected. Expected to see ${t.length} Tensor(s), but instead got the following list of Tensor(s): ${e}`);a=e}else{if(e=e,t.length>1)throw new K(`The model ${i} expects ${t.length} Tensor(s), but only received one Tensor. Found: Tensor with shape ${e.shape}`);a=[e]}if(a=Db(a),n!=null)for(let e=0;e<t.length;++e){if(n[e]==null)continue;let o=a[e];if(o.shape.length!==n[e].length)throw new K(`Error when checking ${i}: expected ${t[e]} to have ${n[e].length} dimension(s). but got array with shape ${o.shape}`);for(let t=0;t<n[e].length;++t){if(t===0&&!r)continue;let a=o.shape[t],s=n[e][t];if(s!=null&&s>=0&&a!==s)throw new K(`${i} expected a batch of elements where each example has shape [${n[e].slice(1,n[e].length)}] (i.e.,tensor shape [*,${n[e].slice(1,n[e].length)}]) but the ${i} received an input with ${o.shape[0]} examples, each with shape [${o.shape.slice(1,o.shape.length)}] (tensor shape [${o.shape}])`)}}return a}function Mb(e,t,n,r=!0,i=``){let a;if(Array.isArray(e)){if(e.length!==t.length)throw new K(`Error when checking model ${i}: the Array of Tensors that you are passing to your model is not the size the the model expected. Expected to see ${t.length} Tensor(s), but instead got ${e.length} Tensors(s).`);a=e}else{if(t.length>1)throw new K(`The model expects ${t.length} ${i} Tensors, but only received one Tensor. Found: array with shape ${JSON.stringify(e.shape)}.`);a=[e]}if(n!=null)for(let e=0;e<t.length;++e){if(n[e]==null)continue;let o=a[e];if(o.shape.length!==n[e].length)throw new K(`Error when checking ${i}: expected ${t[e]} to have ${n[e].length} dimension(s), but got array with shape ${JSON.stringify(o.shape)}`);for(let a=0;a<n[e].length;++a){if(a===0&&!r)continue;let s=o.shape[a],c=n[e][a];if(c!=null&&c!==s)throw new K(`Error when checking ${i}: expected ${t[e]} to have shape ${JSON.stringify(n[e])} but got array with shape ${JSON.stringify(o.shape)}.`)}}}var Nb=`layers-model`,Pb=class extends db{constructor(e){super(e),this.isTraining=!1}summary(e,t,n=console.log){if(!this.built)throw new K(`This model has never been called, thus its weights have not been created yet. So no summary can be displayed. Build the model first (e.g., by calling it on some test data).`);nb(this,e,t,n)}compile(e){if(e.loss??=[],this.loss=e.loss,typeof e.optimizer==`string`)this.optimizer_=function(e){let t={Adagrad:()=>e0.adagrad(.01),Adadelta:()=>e0.adadelta(1,.95,j2()),Adam:()=>e0.adam(.001,.9,.999,j2()),Adamax:()=>e0.adamax(.002,.9,.999,j2(),0),RMSProp:()=>e0.rmsprop(.001,.9,0,j2()),SGD:()=>e0.sgd(.01)};if(t.adagrad=t.Adagrad,t.adadelta=t.Adadelta,t.adam=t.Adam,t.adamax=t.Adamax,t.rmsprop=t.RMSProp,t.sgd=t.SGD,e in t)return t[e]();throw new K(`Unknown Optimizer ${e}`)}(e.optimizer),this.isOptimizerOwned=!0;else{if(!(e.optimizer instanceof me))throw new K(`User-defined optimizer must be an instance of tf.Optimizer.`);this.optimizer_=e.optimizer,this.isOptimizerOwned=!1}let t=[];if(!Array.isArray(e.loss)&&typeof e.loss!=`string`&&typeof e.loss!=`function`){e.loss=e.loss;for(let t in e.loss)if(this.outputNames.indexOf(t)===-1)throw new K(`Unknown entry in loss dictionary: "${t}". Only expected the following keys: ${this.outputNames}`);for(let n of this.outputNames)e.loss[n]??console.warn(`Output "${n}" is missing from loss dictionary. We assume this was done on purpose, and we will not be expecting data to be passed to ${n} during training`),t.push(D6(e.loss[n]))}else if(Array.isArray(e.loss)){if(e.loss.length!==this.outputs.length)throw new K(`When passing an Array as loss, it should have one entry per model output. The model has ${this.outputs.length} output(s), but you passed loss=${e.loss}.`);t=e.loss.map(e=>D6(e))}else{let n=D6(e.loss);this.outputs.forEach(e=>{t.push(n)})}this.lossFunctions=t,this.feedOutputNames=[],this.feedOutputShapes=[],this.feedLossFns=[];for(let e=0;e<this.outputs.length;++e){let t=this.internalOutputShapes[e],n=this.outputNames[e];this.feedOutputNames.push(n),this.feedOutputShapes.push(t),this.feedLossFns.push(this.lossFunctions[e])}let n=[];this.metrics=e.metrics,this.metricsNames=[`loss`],this.metricsTensors=[],b2(`loss`,()=>{for(let e=0;e<this.outputs.length;++e){if(n.indexOf(e)!==-1)continue;let t=this.lossFunctions[e];this.outputs.length>1&&(this.metricsTensors.push([t,e]),this.metricsNames.push(this.outputNames[e]+`_loss`))}});let r=function(e,t){if(e==null||Array.isArray(e)&&e.length===0)return t.map(e=>[]);let n;if(typeof e==`string`||typeof e==`function`)n=[e];else if(Array.isArray(e)||typeof e==`object`)n=e;else throw TypeError(`Type of metrics argument not understood. Expected an string,function, Array, or Object, found: ${e}`);if(Array.isArray(n))return t.map(e=>n);{let e=[];for(let r of t){let t=n.hasOwnProperty(r)?n[r]:[];Array.isArray(t)||(t=[t]),e.push(t)}return e}}(e.metrics,this.outputNames),i=(e,t,n)=>{this.outputNames.length>1&&(t=this.outputNames[e]+`_`+t),this.metricsNames.push(t),this.metricsTensors.push([n,e])};b2(`metric`,()=>{for(let e=0;e<this.outputs.length;++e)if(n.indexOf(e)===-1){let t=r[e],n,a,o;for(let r of t){if(typeof r==`string`&&[`accuracy`,`acc`,`crossentropy`,`ce`].indexOf(r)!==-1){let t=this.internalOutputShapes[e],i;t[t.length-1]===1||this.lossFunctions[e]===w6?[`accuracy`,`acc`].indexOf(r)===-1?[`crossentropy`,`ce`].indexOf(r)!==-1&&(a=M6):a=O6:this.lossFunctions[e]===C6?[`accuracy`,`acc`].indexOf(r)===-1?[`crossentropy`,`ce`].indexOf(r)!==-1&&(a=F6):a=N6:[`accuracy`,`acc`].indexOf(r)===-1?[`crossentropy`,`ce`].indexOf(r)!==-1&&(a=P6):a=k6,[`accuracy`,`acc`].indexOf(r)===-1?[`crossentropy`,`ce`].indexOf(r)!==-1&&(i=`ce`):i=`acc`,o=a,n=``+i}else o=L6(r),n=``+R6(r);let t;b2(n,()=>{t=o}),i(e,n,t)}}}),this.collectedTrainableWeights=this.trainableWeights}checkTrainableWeightsConsistency(){this.collectedTrainableWeights!=null&&this.trainableWeights.length!==this.collectedTrainableWeights.length&&console.warn("Discrepancy between trainableweights and collected trainable weights. Did you set `model.trainable` without calling `model.compile()` afterwards?")}evaluate(e,t,n={}){let r=n.batchSize==null?32:n.batchSize;Cb(r);let i=this.standardizeUserDataXY(e,t,!0,r);try{let e=i[0].concat(i[1]);this.makeTestFunction();let t=this.testFunction;return ky(this.testLoop(t,e,r,n.verbose,n.steps))}finally{Ob(i[0],e),Ob(i[1],t)}}async evaluateDataset(e,t){return this.makeTestFunction(),Sb(this,e,t)}checkNumSamples(e,t,n,r=`steps`){let i;if(n!=null){if(i=null,t!=null)throw new K(`If ${r} is set, batchSize must be null or undefined.Got batchSize = ${t}`)}else if(e!=null)i=Array.isArray(e)?e[0].shape[0]:e.shape[0];else throw new K(`Either the input data should have a defined shape, or ${r} shoud be specified.`);return i}execute(e,t){if(Array.isArray(t)&&t.length===0)throw new K("`outputs` is an empty Array, which is not allowed.");let n=Array.isArray(t),r=n?t:[t],i=this.retrieveSymbolicTensors(r),a=new l3;if(e instanceof Et&&(e=[e]),Array.isArray(e)){if(e.length!==this.inputs.length)throw new K(`The number of inputs provided (${e.length}) does not match the number of inputs of this model (${this.inputs.length}).`);for(let t=0;t<this.inputs.length;++t)a.add(this.inputs[t],e[t])}else for(let t of this.inputs){let n=e[t.name];if(n==null)throw new K(`No value is provided for the model's input ${t.name}`);a.add(t,n)}let o=f3(i,a);return n?o:o[0]}retrieveSymbolicTensors(e){let t=Ey(null,e.length),n=e.length;for(let r of this.layers){let i=Array.isArray(r.output)?r.output:[r.output],a=i.map(e=>e.name);for(let r=0;r<e.length;++r){let o=a.indexOf(e[r]);if(o!==-1&&(t[r]=i[o],n--),n===0)break}if(n===0)break}if(n>0){let n=[];throw t.forEach((t,r)=>{t??n.push(e[r])}),new K(`Cannot find SymbolicTensors for output name(s): ${JSON.stringify(n)}`)}return t}predictLoop(e,t=32,n=!1){return M(()=>{let r=this.checkNumSamples(e);if(n)throw new q(`Verbose predictLoop() is not implemented yet.`);let i=Eb(r,t),a=this.outputs.map(e=>[]);for(let t=0;t<i.length;++t)M(()=>{let n=wb(e,i[t][0],i[t][1]),r=[];if(Array.isArray(n))for(let e=0;e<n.length;++e)r.push({key:this.inputs[e],value:n[e]});else r.push({key:this.inputs[0],value:n});let a=new l3(r);return f3(this.outputs,a)}).forEach((e,t)=>a[t].push(e));return ky(a.map(e=>Nd(e,0)))})}predict(e,t={}){let n=Db(e);Mb(n,this.inputNames,this.feedInputShapes,!1);try{let e=t.batchSize==null?32:t.batchSize;return Cb(e),this.predictLoop(n,e)}finally{Ob(n,e)}}predictOnBatch(e){Mb(e,this.inputNames,this.feedInputShapes,!0);let t=(Array.isArray(e)?e[0]:e).shape[0];return this.predictLoop(e,t)}standardizeUserDataXY(e,t,n=!0,r){if(this.optimizer_==null)throw new Cy(`You must compile a model before training/testing. Use LayersModel.compile(modelCompileArgs).`);let i=[];for(let e=0;e<this.feedOutputShapes.length;++e){let t=this.feedOutputShapes[e];this.feedLossFns[e]===C6?i.push(t.slice(0,t.length-1).concat([1])):i.push(t)}if(e=jb(e,this.feedInputNames,this.feedInputShapes,!1,`input`),t=jb(t,this.feedOutputNames,i,!1,`target`),function(e,t,n){let r=Ry(e.map(e=>e.shape[0]));r.sort();let i=Ry(t.map(e=>e.shape[0]));if(i.sort(),r.length>1)throw new K(`All input Tensors (x) should have the same number of samples. Got array shapes: ${JSON.stringify(e.map(e=>e.shape))}`);if(i.length>1)throw new K(`All target Tensors (y) should have the same number of samples. Got array shapes: ${JSON.stringify(t.map(e=>e.shape))}`);if(r.length>0&&i.length>0&&!Fs(r,i))throw new K(`Input Tensors should have the same number of samples as target Tensors. Found ${r[0]} input sample(s) and ${i[0]} target sample(s).`)}(e,t,null),function(e,t,n){let r=[y6,w6,S6];for(let i=0;i<e.length;++i){let a=e[i],o=t[i],s=n[i];if(o!=null){if(o===S6&&a.shape[a.shape.length-1]===1)throw new K(`You are passing a target array of shape ${a.shape} while using a loss 'categorical_crossentropy'. 'categorical_crossentropy'expects targets to be binary matrices (1s and 0s) of shape [samples, classes].`);if(r.indexOf(o)!==-1){let e=a.shape.slice(1),t=s.slice(1);for(let n=0;n<e.length;++n){let r=e[n],i=t[n];if(i!=null&&r!==i)throw new K(`A target Tensor with shape ${a.shape} was passed for an output of shape ${s}, while using a loss function that expects targets to have the same shape as the output.`)}}}}}(t,this.feedLossFns,this.feedOutputShapes),this.stateful&&r!=null&&r>0&&e[0].shape[0]%r!==0)throw new K(`In a stateful network, you should only pass inputs with a number of samples that is divisible by the batch size ${r}. Found: ${e[0].shape[0]} sample(s).`);return[e,t]}async standardizeUserData(e,t,n,r,i=!0,a){let[o,s]=this.standardizeUserDataXY(e,t,i,a);if(n!=null)throw Error(`sample weight is not supported yet.`);let c=null;if(r!=null){let e=fb(r,this.outputNames);c=[];for(let t=0;t<e.length;++t)c.push(await pb(s[t],null,e[t]))}return[o,s,c]}testLoop(e,t,n,r=0,i){return M(()=>{let a=this.checkNumSamples(t,n,i,`steps`),o=[];if(r>0)throw new q(`Verbose mode is not implemented yet.`);if(i!=null)throw new q(`steps mode in testLoop() is not implemented yet`);{let r=Eb(a,n),i=tg(k2(0,a));for(let n=0;n<r.length;++n){let a=r[n][0],s=r[n][1],c=e(Tb(t,F2(i,a,s-a)));if(n===0)for(let e=0;e<c.length;++e)o.push(H(0));for(let e=0;e<c.length;++e){let t=c[e];o[e]=k(o[e],B(s-a,t))}}for(let e=0;e<o.length;++e)o[e]=m(o[e],a)}return o})}getDedupedMetricsNames(){let e=this.metricsNames,t=[];for(let n=0;n<e.length;++n){let r=e[n],i=r;if(Oy(e,r)>1){let t=Oy(e.slice(0,n),r);i+=`_${t}`}t.push(i)}return t}makeTrainFunction(){return e=>{let t=[],n=e.slice(0,this.inputs.length),r=e.slice(this.inputs.length,this.inputs.length+this.outputs.length),i=e.slice(this.inputs.length+this.outputs.length,this.inputs.length+this.outputs.length*2),a=[],o=()=>{let e=[];for(let t=0;t<this.inputs.length;++t)e.push({key:this.inputs[t],value:n[t]});let o=new l3(e),s=f3(this.outputs,o,{training:!0}),c;for(let e=0;e<this.lossFunctions.length;++e){let n=(0,this.lossFunctions[e])(r[e],s[e]);i[e]!=null&&(n=mb(n,i[e]));let a=Pp(n);t.push(a),c=e===0?n:k(c,n)}for(let e=0;e<this.metricsTensors.length;++e){let n;if(this.outputs.length>1&&e<this.outputs.length)n=t[e];else{let t=this.metricsTensors[e][0],i=this.metricsTensors[e][1];n=Pp(t(r[i],s[i]))}mr(n),a.push(n)}return c=Pp(c),this.calculateLosses().forEach(e=>{c=k(c,e)}),c},s=this.collectedTrainableWeights.map(e=>e.read());return[this.optimizer_.minimize(o,!0,s)].concat(a)}}makeTestFunction(){this.testFunction=e=>M(()=>{let t=[],n,r=e.slice(0,this.inputs.length),i=e.slice(this.inputs.length,this.inputs.length+this.outputs.length),a=[];for(let e=0;e<this.inputs.length;++e)a.push({key:this.inputs[e],value:r[e]});let o=new l3(a),s=f3(this.outputs,o);for(let e=0;e<this.lossFunctions.length;++e){let r=Pp((0,this.lossFunctions[e])(i[e],s[e]));n=e===0?r:k(n,r),t.push(n)}for(let e=0;e<this.metricsTensors.length;++e){let n=this.metricsTensors[e][0],r=this.metricsTensors[e][1],a=Pp(n(i[r],s[r]));t.push(a)}return t})}async fit(e,t,n={}){if(this.isTraining)throw Error(`Cannot start training because another fit() call is ongoing.`);this.isTraining=!0;let r,i,a,o,s,c,l,u,d;try{let f=n.batchSize==null?32:n.batchSize;Cb(f);let p=await this.standardizeUserData(e,t,n.sampleWeight,n.classWeight,!1,f);r=p[0],i=p[1],d=p[2];let m=!1,h;if(n.validationData!=null&&n.validationData.length>0){if(m=!0,n.validationData.length===2)s=n.validationData[0],c=n.validationData[1];else if(n.validationData.length===3)throw new q(`validationData including sample weights is not supported yet.`);else throw new K(`When passing validation data, it must contain 2 (valX, valY) or 3 (valX, valY, valSampleWeight) items; ${n.validationData} is invalid.`);let e=await this.standardizeUserData(s,c,null,null,!0,f);l=e[0],u=e[1],h=l.concat(u)}else if(n.validationSplit!=null&&n.validationSplit>0&&n.validationSplit<1){m=!0;let e=Math.floor(r[0].shape[0]*(1-n.validationSplit)),t=r[0].shape[0];l=wb(r,e,t),a=r,r=wb(r,0,e),u=wb(i,e,t),o=i,i=wb(i,0,e),h=l.concat(u)}else n.validationSteps!=null&&(m=!0);let g=r.concat(i).concat(d);this.checkTrainableWeightsConsistency();let _=this.makeTrainFunction(),v=this.getDedupedMetricsNames(),y,b;m?(this.makeTestFunction(),y=this.testFunction,b=v.slice().concat(v.map(e=>`val_`+e))):(y=null,h=[],b=v.slice());let x=m6(n.callbacks,n.yieldEvery);return await this.fitLoop(_,g,v,f,n.epochs,n.verbose,x,y,h,n.shuffle,b,n.initialEpoch,null,null)}finally{this.isTraining=!1,Ob(r,e),Ob(i,t),Ob(a,e),Ob(o,t),Ob(l,s),Ob(u,c),d!=null&&or(d)}}async fitLoop(e,t,n,r,i,a,o,s,c,l,u,d,f,p){r??=32,i??=1,l??=!0,d??=0;let m=!1;if(s!=null&&c!=null&&(m=!0),p!=null&&(m=!0,f==null))throw new K("Can only use `validationSteps` when doing step-wise training, i.e., `stepsPerEpoch` must be set.");let h=this.checkNumSamples(t,r,f,`steps_per_epoch`),g;h!=null&&(g=k2(0,h)),a??=1;let{callbackList:_,history:v}=g6(o,a,i,d,h,f,r,m,u);_.setModel(this),this.history=v,await _.onTrainBegin(),this.stopTraining_=!1;for(let a=d;a<i;++a){await _.onEpochBegin(a);let i={};if(f!=null)throw new q(`stepsPerEpoch mode is not implemented yet.`);{if(l===`batch`)throw new q(`batch shuffling is not implemneted yet`);l&&uc(g);let a=tg(g),o=Eb(h,r);for(let l=0;l<o.length;++l){let u={};if(await _.onBatchBegin(l,u),M(()=>{let d=o[l][0],f=o[l][1],p=F2(a,d,f-d);u.batch=l,u.size=f-d;let h=e(Tb(t,p));for(let e=0;e<n.length;++e){let t=n[e],r=h[e];u[t]=r,mr(r)}if(l===o.length-1&&m){let e=this.testLoop(s,c,r);for(let t=0;t<n.length;++t){let r=n[t],a=e[t];mr(a),i[`val_`+r]=a}}}),await _.onBatchEnd(l,u),s6(u),this.stopTraining_)break}a.dispose()}if(await _.onEpochEnd(a,i),this.stopTraining_)break}return await _.onTrainEnd(),await this.history.syncData(),this.history}async fitDataset(e,t){return yb(this,e,t)}async trainOnBatch(e,t){let n=await this.standardizeUserData(e,t),r=n[0],i=n[1],a=this.makeTrainFunction()(r.concat(i)),o=[];for(let e of a){let t=await e.data();o.push(t[0])}return or(a),Ob(n[0],e),Ob(n[1],t),ky(o)}getNamedWeights(e){let t=[],n=e!=null&&e.trainableOnly,r=n?this.trainableWeights:this.weights,i=this.getWeights(n);for(let e=0;e<r.length;++e)(!n||r[e].trainable)&&t.push({name:r[e].originalName,tensor:i[e]});return t}set stopTraining(e){this.stopTraining_=e}get stopTraining(){return this.stopTraining_}get optimizer(){return this.optimizer_}set optimizer(e){this.optimizer_!==e&&(this.optimizer_=e,this.isOptimizerOwned=!1)}dispose(){let e=super.dispose();if(e.refCountAfterDispose===0&&this.optimizer!=null&&this.isOptimizerOwned){let t=hr().numTensors;this.optimizer_.dispose(),e.numDisposedVariables+=t-hr().numTensors}return e}getLossIdentifiers(){let e;if(typeof this.loss==`string`)e=jy(this.loss);else if(Array.isArray(this.loss)){for(let e of this.loss)if(typeof e!=`string`)throw Error(`Serialization of non-string loss is not supported.`);e=this.loss.map(e=>jy(e))}else{let t=Object.keys(this.loss);e={};let n=this.loss;for(let r of t)if(typeof n[r]==`string`)e[r]=jy(n[r]);else throw Error(`Serialization of non-string loss is not supported.`)}return e}getMetricIdentifiers(){if(typeof this.metrics==`string`||typeof this.metrics==`function`)return[jy(R6(this.metrics))];if(Array.isArray(this.metrics))return this.metrics.map(e=>jy(R6(e)));{let e={};for(let t in this.metrics)e[t]=jy(R6(this.metrics[t]));return e}}getTrainingConfig(){return{loss:this.getLossIdentifiers(),metrics:this.getMetricIdentifiers(),optimizer_config:{class_name:this.optimizer.getClassName(),config:this.optimizer.getConfig()}}}loadTrainingConfig(e){if(e.weighted_metrics!=null)throw Error(`Loading weight_metrics is not supported yet.`);if(e.loss_weights!=null)throw Error(`Loading loss_weights is not supported yet.`);if(e.sample_weight_mode!=null)throw Error(`Loading sample_weight_mode is not supported yet.`);let t=_6(sb(e.optimizer_config)),n,r;if(typeof e.loss==`string`)n=My(e.loss);else if(Array.isArray(e.loss))n=e.loss.map(e=>My(e));else if(e.loss!=null){n={};for(let t in e.loss)n[t]=My(e.loss[t])}if(Array.isArray(e.metrics))r=e.metrics.map(e=>My(e));else if(e.metrics!=null){r={};for(let t in e.metrics)r[t]=My(e.metrics[t])}this.compile({loss:n,metrics:r,optimizer:t})}async save(e,t){if(typeof e==`string`){let t=jr(e);if(t.length===0)throw new K(`Cannot find any save handlers for URL '${e}'`);if(t.length>1)throw new K(`Found more than one (${t.length}) save handlers for URL '${e}'`);e=t[0]}if(e.save==null)throw new K("LayersModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");let n=await _l(this.getNamedWeights(t)),r={modelTopology:this.toJSON(null,!1),format:Nb,generatedBy:`TensorFlow.js tfjs-layers v${lb}`,convertedBy:null};if(t!=null&&t.includeOptimizer&&this.optimizer!=null){r.trainingConfig=this.getTrainingConfig();let{data:e,specs:t}=await _l(await this.optimizer.getWeights(),`optimizer`);n.specs.push(...t),n.data=pl([n.data,e])}return this.userDefinedMetadata!=null&&(eb(this.userDefinedMetadata,this.name,!0),r.userDefinedMetadata=this.userDefinedMetadata),r.weightData=n.data,r.weightSpecs=n.specs,e.save(r)}setUserDefinedMetadata(e){eb(e,this.name),this.userDefinedMetadata=e}getUserDefinedMetadata(){return this.userDefinedMetadata}};Pb.className=`Model`,v(Pb);var Fb=class extends Pb{};Fb.className=`Functional`,v(Fb);async function Ib(e,t){`modelTopology`in e||(e={modelTopology:e}),e=e;let n=e.modelTopology;n.model_config!=null&&(n=n.model_config);let r=_6(sb(n),t);if(e.weightsManifest!=null){let t=await u1(e.weightsManifest,e.pathPrefix,r.weights.map(e=>e.originalName)),n={};for(let e of r.weights)n[e.originalName]=t[e.originalName];r.loadWeights(n),or(t)}return r}async function Lb(e,t){if(t??={},typeof e==`string`){let n=nd(e,t);if(n.length===0)n.push(v1(e,t));else if(n.length>1)throw new K(`Found more than one (${n.length}) load handlers for URL '${e}'`);e=n[0]}return Rb(e,void 0,t)}async function Rb(e,t,n){if(n??={},e.load==null)throw new K("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let r=await e.load(),i=r.modelTopology;i.model_config!=null&&(i=i.model_config);let a=n.strict==null||n.strict,o=r.weightData!=null&&r.weightSpecs!=null&&a,s=_6(sb(i),t,o),c=r.trainingConfig;if(c!=null&&s.loadTrainingConfig(c),r.userDefinedMetadata!=null&&s.setUserDefinedMetadata(r.userDefinedMetadata),r.weightData!=null){if(r.weightSpecs==null)throw new K(`LayersModel artifacts contains weight data, but not weight specs. Therefore loading of weights cannot proceed.`);let{modelWeights:e,optimizerWeights:t}=function(e,t){let n=ul(e,t),r={},i=[];return t.forEach(e=>{e.group===`optimizer`?i.push({name:e.name,tensor:n[e.name]}):r[e.name]=n[e.name]}),{modelWeights:r,optimizerWeights:i}}(r.weightData,r.weightSpecs);s.loadWeights(e,a),s.optimizer!=null&&t.length>0&&await s.optimizer.setWeights(t),or(e),or(t.map(e=>e.tensor))}return s}var zb=class e extends Pb{constructor(e){if(super({inputs:[],outputs:[]}),e||={},this.trainable=!0,this.built=!1,this.name=e.name==null?c2(`sequential_`):e.name,e.layers!=null)for(let t of e.layers)this.add(t)}checkShape(e){if(e.inboundNodes[0].outputTensors[0].shape.some(e=>e<0))throw new K(`Negative dimension size caused by adding layer ${e.name} with input shape [${e.inboundNodes[0].inputTensors[0].shape}]`)}add(t){let n=t instanceof e||t instanceof Pb,r;if(n){if((r=t).outputs.length!==1)throw new K(`All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.`);if(r.inputs.length!==1)throw new K(`All layers in a Sequential model should have a single input tensor. For multi-input layers, use the functional API.`)}if(this.outputs.length===0){if(t.inboundNodes.length===0){if(t.batchInputShape==null)throw new K("The first layer in a Sequential model must get an `inputShape` or `batchInputShape` argument.");let e=c3({batchShape:t.batchInputShape,dtype:t.dtype,name:t.name+`_input`});t.apply(e)}if(n)this.outputs=r.outputs,this.inputs=r.inputs;else{if(t.inboundNodes.length!==1)throw new K(`A layer added to a Sequential model must not already be connected somewhere else. LayersModel received layer ${t.name} which has ${t.inboundNodes.length} pre-existing inbound connections.`);if(t.inboundNodes[0].outputTensors.length!==1)throw new K(`All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.`);this.checkShape(t),this.outputs=[t.inboundNodes[0].outputTensors[0]],this.inputs=o3(this.outputs[0])}this.inboundNodes=[],new i3({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:Ey(null,this.inputs.length),outputMasks:[null],inputShapes:this.inputs.map(e=>e.shape),outputShapes:this.outputs[0].shape})}else{let e=t.apply(this.outputs[0]);if(Array.isArray(e))throw TypeError(`All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.`);this.checkShape(t),this.outputs=[e],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}this.layers.push(t),this.built=!1}pop(){if(this.layers.length===0)throw TypeError(`There are no layers in the model.`);if(this.layers.pop(),this.layers.length===0)this.outputs=[],this.inboundNodes=[],this.outboundNodes=[];else{let e=this.layers.length-1;this.layers[e].outboundNodes=[],this.outputs=[this.layers[e].output],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}}call(e,t){return this.model??this.build(),this.model.call(e,t)}build(e){if(F4(e),this.inputs.length===0||this.outputs.length===0)throw TypeError(`Sequential model cannot be built: model is empty. Add some layers first.`);this.model=new Pb({inputs:this.inputs,outputs:this.outputs[0],name:this.name+`_model`}),this.model.trainable=this.trainable,this.supportsMasking=this.model.supportsMasking,this.inputLayers=this.model.inputLayers,this.inputLayersNodeIndices=this.model.inputLayersNodeIndices,this.inputLayersTensorIndices=this.model.inputLayersTensorIndices,this.outputLayers=this.model.outputLayers,this.outputLayersNodeIndices=this.model.outputLayersNodeIndices,this.outputLayersTensorIndices=this.model.outputLayersTensorIndices,this.nodesByDepth=this.model.nodesByDepth,this.containerNodes=this.model.containerNodes,this.outputNames=this.model.outputNames,this.inputNames=this.model.inputNames,this.built=!0}countParams(){return this.built||this.build(),super.countParams()}summary(e,t,n=console.log){this.built||this.build(),super.summary(e,t,n)}setWeights(e){this.model??this.build(),this.model.setWeights(e)}evaluate(e,t,n={}){if(!this.built)throw new Cy(`The model needs to be compiled before being used.`);return this.model.evaluate(e,t,n)}async evaluateDataset(e,t){if(!this.built)throw new Cy(`The model needs to be compiled before being used.`);return this.model.evaluateDataset(e,t)}predict(e,t={}){return this.model??this.build(),this.model.predict(e,t)}predictOnBatch(e){return this.model??this.build(),this.model.predictOnBatch(e)}compile(e){this.build(),this.model.compile(e),this.optimizer_=this.model.optimizer,this.isOptimizerOwned=this.model.isOptimizerOwned,this.loss=this.model.loss,this.metrics=this.model.metrics,this.metricsTensors=this.model.metricsTensors,this.metricsNames=this.model.metricsNames}get optimizer(){return this.model==null?void 0:this.model.optimizer}set optimizer(e){this.model.optimizer=e}async fit(e,t,n={}){if(!this.built)throw new Cy(`The model needs to be compiled before being used.`);return this.model.fit(e,t,n)}async fitDataset(e,t){if(!this.built)throw new Cy(`The model needs to be compiled before being used.`);return this.model.fitDataset(e,t)}async trainOnBatch(e,t){return this.model.trainOnBatch(e,t)}static fromConfig(t,n,r={},i=!1){let a,o={};if(n instanceof Array){if(n[0].className==null||n[0].className===`Merge`)throw new K(`Legacy serialization format not supported yet.`);a=n}else O(n.layers!=null,()=>`When the config data for a Sequential model is not an Array, it must be an Object that contains the 'layers' field.`),a=n.layers,delete n.layers,o=n;let s=new t(o);if(!(s instanceof e))throw new q(`Sequential.fromConfig called on non-Sequential input: ${s}`);for(let e of a){let t=_6(e,void 0,i);i&&t.setFastWeightInitDuringBuild(!0),s.add(t)}return s}set stopTraining(e){if(this.model==null)throw new K(`Cannot set the stopTraining property of a sequential model before it is compiled.`);this.model.stopTraining=e}get stopTraining(){if(this.model==null)throw new K(`Cannot get the stopTraining property of a sequential model before it is compiled.`);return this.model.stopTraining}getConfig(){let e=[];for(let t of this.layers){let n={};n.className=t.getClassName(),n.config=t.getConfig(),e.push(n)}return{name:this.name,layers:e}}};zb.className=`Sequential`,v(zb);function e8(e){return new Pb(e)}function t8(e){return new zb(e)}function n8(e){return c3(e)}function r8(e,t){h6.registerCallbackConstructor(e,t)}var i8=class extends Ot{getConfig(){return{}}},a8=class extends i8{apply(e,t=1){return s4(e,t)}};a8.className=`elu`,v(a8);var o8=class extends i8{apply(e){return bh(e)}};o8.className=`selu`,v(o8);var s8=class extends i8{apply(e){return Dr(e)}};s8.className=`relu`,v(s8);var c8=class extends i8{apply(e){return M(()=>Lp(6,Dr(e)))}};c8.className=`relu6`,v(c8);var l8=class extends i8{apply(e){return e}};l8.className=`linear`,v(l8);var u8=class extends i8{apply(e){return gn(e)}};u8.className=`sigmoid`,v(u8);var d8=class extends i8{apply(e){return function(e){return M(()=>sf(k(.5,B(.2,e)),0,1))}(e)}};d8.className=`hardSigmoid`,v(d8);var f8=class extends i8{apply(e){return bp(e)}};f8.className=`softplus`,v(f8);var p8=class extends i8{apply(e){return function(e){return M(()=>m(e,k(On(e),1)))}(e)}};p8.className=`softsign`,v(p8);var m8=class extends i8{apply(e){return Fd(e)}};m8.className=`tanh`,v(m8);var h8=class extends i8{apply(e,t=-1){return Ah(e,t)}};h8.className=`softmax`,v(h8);var g8=class extends i8{apply(e,t=-1){return Sp(e,t)}};g8.className=`logSoftmax`,v(g8);var _8=class extends i8{apply(e){return M(()=>M(()=>{let t=B(.5,k(1,Pf(m(e,Math.sqrt(2)))));return B(e,t)}))}};_8.className=`gelu`,v(_8);var v8=class extends i8{apply(e){return M(()=>B(.5,B(e,k(1,Fd(B(en(m(2,Math.PI)),k(e,B(.044715,nn(e,3)))))))))}};v8.className=`gelu_new`,v(v8);var y8=class extends i8{apply(e){return M(()=>B(e,Fd(bp(e))))}};y8.className=`mish`,v(y8);var b8=class extends i8{apply(e,t=1){return M(()=>B(gn(B(e,t)),e))}};b8.className=`swish`,v(b8);function x8(e){return e.getClassName()}function S8(e,t={}){return Iy(e,kt.getMap().classNameMap,t,`activation`)}function C8(e){if(e==null){let e={};return e.className=`linear`,e.config={},S8(e)}if(typeof e==`string`){let t={};return t.className=e,t.config={},S8(t)}return e instanceof i8?e:S8(e)}function w8(e){if(e!=null&&typeof e!=`object`)throw Error(`Argument to L1L2 regularizer's constructor is expected to be an object, but received: ${e}`)}var T8=class extends Ot{},E8=class extends T8{constructor(e){super(),w8(e),this.l1=e==null||e.l1==null?.01:e.l1,this.l2=e==null||e.l2==null?.01:e.l2,this.hasL1=this.l1!==0,this.hasL2=this.l2!==0}apply(e){return M(()=>{let t=Ru([1]);return this.hasL1&&(t=k(t,j(B(this.l1,On(e))))),this.hasL2&&(t=k(t,j(B(this.l2,i4(e))))),I(t,[])})}getConfig(){return{l1:this.l1,l2:this.l2}}static fromConfig(e,t){return new e({l1:t.l1,l2:t.l2})}};E8.className=`L1L2`,v(E8);var D8={l1l2:`L1L2`};function O8(e){return Py(e)}function k8(e,t={}){return Iy(e,kt.getMap().classNameMap,t,`regularizer`)}function A8(e){return e==null?null:typeof e==`string`?k8({className:e in D8?D8[e]:e,config:{}}):e instanceof T8?e:k8(e)}var j8=class extends Y{constructor(e){super(e??{}),this.supportsMasking=!0,e!=null&&(this.maxValue=e.maxValue)}call(e,t){e=J(e);let n=Dr(e);return this.maxValue!=null&&(n=sf(n,0,this.maxValue)),n}computeOutputShape(e){return e}getConfig(){let e={maxValue:this.maxValue},t=super.getConfig();return Object.assign(e,t),e}};j8.className=`ReLU`,v(j8);var M8=class extends Y{constructor(e){super(e??{}),this.DEFAULT_ALPHA=.3,e??={},this.alpha=e.alpha==null?this.DEFAULT_ALPHA:e.alpha}call(e,t){let n=J(e);return Fi(n,this.alpha)}computeOutputShape(e){return e}getConfig(){let e={alpha:this.alpha},t=super.getConfig();return Object.assign(e,t),e}};M8.className=`LeakyReLU`,v(M8);var N8=class extends Y{constructor(e){if(super(e??{}),this.DEFAULT_ALPHA_INITIALIZER=`zeros`,e??={},this.supportsMasking=!0,this.alphaInitializer=M4(e.alphaInitializer||this.DEFAULT_ALPHA_INITIALIZER),this.alphaRegularizer=A8(e.alphaRegularizer),this.alphaConstraint=w3(e.alphaConstraint),e.sharedAxes==null)this.sharedAxes=null;else if(Array.isArray(e.sharedAxes))this.sharedAxes=e.sharedAxes;else if(typeof e.sharedAxes==`number`)this.sharedAxes=[e.sharedAxes];else throw new K(`Expected sharedAxes to be a number or an array of numbers, but got ${e.sharedAxes}`)}build(e){e=F4(e);let t=e.slice(1);if(this.sharedAxes!=null)for(let e of this.sharedAxes)t[e-1]=1;this.alpha=this.addWeight(`alpha`,t,`float32`,this.alphaInitializer,this.alphaRegularizer,!0,this.alphaConstraint);let n={};if(this.sharedAxes!=null)for(let t=1;t<e.length;++t)n[t]=e[t];this.inputSpec=[new t3({ndim:e.length,axes:n})],this.built=!0}call(e,t){return e=J(e),Mu(e,this.alpha.read())}getConfig(){let e={alphaInitializer:j4(this.alphaInitializer),alphaRegularizer:O8(this.alphaRegularizer),alphaConstraint:S3(this.alphaConstraint),sharedAxes:this.sharedAxes},t=super.getConfig();return Object.assign(e,t),e}};N8.className=`PReLU`,v(N8);var P8=class extends Y{constructor(e){if(super(e??{}),this.DEFAULT_ALPHA=1,(e??={}).alpha!=null&&e.alpha!==this.DEFAULT_ALPHA)throw new q(`Non-default alpha value (${e.alpha}) is not supported by the ELU layer yet.`);this.alpha=e.alpha==null?this.DEFAULT_ALPHA:e.alpha}call(e,t){let n=J(e);return ln(n)}computeOutputShape(e){return e}getConfig(){let e={alpha:this.alpha},t=super.getConfig();return Object.assign(e,t),e}};P8.className=`ELU`,v(P8);var F8=class extends Y{constructor(e){super(e??{}),this.DEFAULT_THETA=1,e??={},this.theta=e.theta==null?this.DEFAULT_THETA:e.theta}call(e,t){let n=J(e);return B(n,E(sp(n,this.theta),`float32`))}computeOutputShape(e){return e}getConfig(){let e={theta:this.theta},t=super.getConfig();return Object.assign(e,t),e}};F8.className=`ThresholdedReLU`,v(F8);var I8=class extends Y{constructor(e){super(e??{}),this.DEFAULT_AXIS=1,e??={},this.softmax=new h8().apply,this.axis=e.axis==null?this.DEFAULT_AXIS:e.axis}call(e,t){return M(()=>{let n=J(e),r=t.mask;if(r!=null){let e=B(P(Fp(n.shape),E(r,n.dtype)),H(-1e9));n=k(n,e)}return this.axis instanceof Array?this.axis.length>1?ep(P(n,Cp(n,this.axis,!0))):this.softmax(n,this.axis[0]):this.softmax(n,this.axis)})}computeOutputShape(e){return e}getConfig(){let e={axis:this.axis},t=super.getConfig();return Object.assign(e,t),e}};I8.className=`Softmax`,v(I8);function L8(e,t,n){if(typeof e==`number`)return Ey(e,t);if(e.length!==t)throw new K(`The ${n} argument must be an integer or tuple of ${t} integers. Received: ${e.length} elements.`);for(let r=0;r<t;++r){let i=e[r];if(!T2(i))throw new K(`The ${n} argument must be an integer or tuple of ${t} integers. Received: ${JSON.stringify(e)} including a non-integer number ${i}`)}return e}function R8(e,t,n,r,i=1){if(e==null)return e;let a=t+(t-1)*(i-1),o;return o=n===`same`?e:e-a+1,Math.floor((o+r-1)/r)}function z8(e,t,n,r){if(e==null)return null;if(r===`valid`)e=e*t+O2([n-t,0]);else if(r===`same`)e*=t;else throw new K(`Unsupport padding mode: ${r}.`);return e}function ex(e,t){return M(()=>(h2(t),t===`channelsFirst`?G(e,[0,2,3,1]):e))}function tx(e,t){return M(()=>(h2(t),t===`channelsFirst`?G(e,[0,2,3,4,1]):e))}function nx(e,t,n,r=1,i=`valid`,a,o=1){return M(()=>{if(a??=M2(),h2(a),e.shape.length!==3)throw new K(`The input of a conv1dWithBias operation should be 3, but is ${e.shape.length} instead.`);if(t.shape.length!==3)throw new K(`The kernel for a conv1dWithBias operation should be 3, but is ${t.shape.length} instead`);if(n!=null&&n.shape.length!==1)throw new K(`The bias for a conv1dWithBias operation should be 1, but is ${n.shape.length} instead`);if(a===`channelsFirst`&&(e=G(e,[0,2,1])),i===`causal`)throw new q(`The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.`);let s=pf(e,t,r,i===`same`?`same`:`valid`,`NWC`,o);return n!=null&&(s=o4(s,n)),s})}function rx(e,t,n,r=[1,1],i=`valid`,a,o,s=null){return M(()=>{if(a??=M2(),h2(a),e.rank!==3&&e.rank!==4)throw new K(`conv2dWithBiasActivation expects input to be of rank 3 or 4, but received ${e.rank}.`);if(t.rank!==3&&t.rank!==4)throw new K(`conv2dWithBiasActivation expects kernel to be of rank 3 or 4, but received ${e.rank}.`);let c=ex(e,a);if(i===`causal`)throw new q(`The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.`);return c=Dg({x:c,filter:t,strides:r,pad:i===`same`?`same`:`valid`,dilations:o,dataFormat:`NHWC`,bias:n,activation:s}),a===`channelsFirst`&&(c=G(c,[0,3,1,2])),c})}function ix(e,t,n,r=[1,1,1],i=`valid`,a,o){return M(()=>{if(a??=M2(),h2(a),e.rank!==4&&e.rank!==5)throw new K(`conv3dWithBias expects input to be of rank 4 or 5, but received ${e.rank}.`);if(t.rank!==4&&t.rank!==5)throw new K(`conv3dWithBias expects kernel to be of rank 4 or 5, but received ${e.rank}.`);let s=tx(e,a);if(i===`causal`)throw new q(`The support for CAUSAL padding mode in conv3dWithBias is not implemented yet.`);return s=gf(s,t,r,i===`same`?`same`:`valid`,`NDHWC`,o),n!=null&&(s=o4(s,n)),a===`channelsFirst`&&(s=G(s,[0,4,1,2,3])),s})}var ax=class e extends Y{constructor(t,n){if(super(n),this.bias=null,this.DEFAULT_KERNEL_INITIALIZER=`glorotNormal`,this.DEFAULT_BIAS_INITIALIZER=`zeros`,e.verifyArgs(n),this.rank=t,n2(this.rank,`rank`),this.rank!==1&&this.rank!==2&&this.rank!==3)throw new q(`Convolution layer for rank other than 1, 2, or 3 (${this.rank}) is not implemented yet.`);if(this.kernelSize=L8(n.kernelSize,t,`kernelSize`),this.strides=L8(n.strides==null?1:n.strides,t,`strides`),this.padding=n.padding==null?`valid`:n.padding,g2(this.padding),this.dataFormat=n.dataFormat==null?`channelsLast`:n.dataFormat,h2(this.dataFormat),this.activation=C8(n.activation),this.useBias=n.useBias==null||n.useBias,this.biasInitializer=M4(n.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.biasConstraint=w3(n.biasConstraint),this.biasRegularizer=A8(n.biasRegularizer),this.activityRegularizer=A8(n.activityRegularizer),this.dilationRate=L8(n.dilationRate==null?1:n.dilationRate,t,`dilationRate`),this.rank===1&&Array.isArray(this.dilationRate)&&this.dilationRate.length!==1)throw new K(`dilationRate must be a number or an array of a single number for 1D convolution, but received ${JSON.stringify(this.dilationRate)}`);if(this.rank===2){if(typeof this.dilationRate==`number`)this.dilationRate=[this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==2)throw new K(`dilationRate must be a number or array of two numbers for 2D convolution, but received ${JSON.stringify(this.dilationRate)}`)}else if(this.rank===3){if(typeof this.dilationRate==`number`)this.dilationRate=[this.dilationRate,this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==3)throw new K(`dilationRate must be a number or array of three numbers for 3D convolution, but received ${JSON.stringify(this.dilationRate)}`)}}static verifyArgs(e){if(Dy(`kernelSize`in e,`required key 'kernelSize' not in config`),typeof e.kernelSize!=`number`&&!t2(e.kernelSize,`number`,1,3))throw new K(`BaseConv expects config.kernelSize to be number or number[] with length 1, 2, or 3, but received ${JSON.stringify(e.kernelSize)}.`)}getConfig(){let e={kernelSize:this.kernelSize,strides:this.strides,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,activation:x8(this.activation),useBias:this.useBias,biasInitializer:j4(this.biasInitializer),biasRegularizer:O8(this.biasRegularizer),activityRegularizer:O8(this.activityRegularizer),biasConstraint:S3(this.biasConstraint)},t=super.getConfig();return Object.assign(e,t),e}},ox=class e extends ax{constructor(t,n){super(t,n),this.kernel=null,e.verifyArgs(n),this.filters=n.filters,n2(this.filters,`filters`),this.kernelInitializer=M4(n.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.kernelConstraint=w3(n.kernelConstraint),this.kernelRegularizer=A8(n.kernelRegularizer)}build(e){e=F4(e);let t=this.dataFormat===`channelsFirst`?1:e.length-1;if(e[t]==null)throw new K(`The channel dimension of the input should be defined. Found ${e[t]}`);let n=e[t],r=this.kernelSize.concat([n,this.filters]);this.kernel=this.addWeight(`kernel`,r,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight(`bias`,[this.filters],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[{ndim:this.rank+2,axes:{[t]:n}}],this.built=!0}call(e,t){return M(()=>{e=J(e);let t,n=this.bias==null?null:this.bias.read(),r=i2(this.activation.getClassName());if(r!=null&&this.rank===2)t=rx(e,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate,r);else{if(this.rank===1)t=nx(e,this.kernel.read(),n,this.strides[0],this.padding,this.dataFormat,this.dilationRate[0]);else if(this.rank===2)t=rx(e,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else if(this.rank===3)t=ix(e,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else throw new q(`convolutions greater than 3D are not implemented yet.`);this.activation!=null&&(t=this.activation.apply(t))}return t})}computeOutputShape(e){e=F4(e);let t=[],n=this.dataFormat===`channelsLast`?e.slice(1,e.length-1):e.slice(2);for(let e=0;e<n.length;++e){let r=R8(n[e],this.kernelSize[e],this.padding,this.strides[e],typeof this.dilationRate==`number`?this.dilationRate:this.dilationRate[e]);t.push(r)}let r=[e[0]];return this.dataFormat===`channelsLast`?(r=r.concat(t)).push(this.filters):(r.push(this.filters),r=r.concat(t)),r}getConfig(){let e={filters:this.filters,kernelInitializer:j4(this.kernelInitializer),kernelRegularizer:O8(this.kernelRegularizer),kernelConstraint:S3(this.kernelConstraint)},t=super.getConfig();return Object.assign(e,t),e}static verifyArgs(e){if(!(`filters`in e)||typeof e.filters!=`number`||e.filters<1)throw new K(`Convolution layer expected config.filters to be a 'number' > 0 but got ${JSON.stringify(e.filters)}`)}},sx=class e extends ox{constructor(t){super(2,t),e.verifyArgs(t)}getConfig(){let e=super.getConfig();return delete e.rank,e}static verifyArgs(e){if(typeof e.kernelSize!=`number`&&!t2(e.kernelSize,`number`,1,2))throw new K(`Conv2D expects config.kernelSize to be number or number[] with length 1 or 2, but received ${JSON.stringify(e.kernelSize)}.`)}};sx.className=`Conv2D`,v(sx);var cx=class e extends ox{constructor(t){super(3,t),e.verifyArgs(t)}getConfig(){let e=super.getConfig();return delete e.rank,e}static verifyArgs(e){if(typeof e.kernelSize!=`number`&&(!Array.isArray(e.kernelSize)||e.kernelSize.length!==1&&e.kernelSize.length!==3))throw new K(`Conv3D expects config.kernelSize to be number or [number, number, number], but received ${JSON.stringify(e.kernelSize)}.`)}};cx.className=`Conv3D`,v(cx);var lx=class extends sx{constructor(e){if(super(e),this.inputSpec=[new t3({ndim:4})],this.padding!==`same`&&this.padding!==`valid`)throw new K(`Conv2DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(e){if((e=F4(e)).length!==4)throw new K(`Input should have rank 4; Received input shape: `+JSON.stringify(e));let t=this.dataFormat===`channelsFirst`?1:e.length-1;if(e[t]==null)throw new K("The channel dimension of the inputs should be defined. Found `None`.");let n=e[t],r=this.kernelSize.concat([this.filters,n]);this.kernel=this.addWeight(`kernel`,r,`float32`,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight(`bias`,[this.filters],`float32`,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new t3({ndim:4,axes:{[t]:n}})],this.built=!0}call(e,t){return M(()=>{let t=J(e);if(t.shape.length!==4)throw new K(`Conv2DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${t.shape.length}`);let n=t.shape,r=n[0],i,a;this.dataFormat===`channelsFirst`?(i=2,a=3):(i=1,a=2);let o=n[i],s=n[a],c=this.kernelSize[0],l=this.kernelSize[1],u=this.strides[0],d=this.strides[1],f=[r,z8(o,u,c,this.padding),z8(s,d,l,this.padding),this.filters];this.dataFormat!==`channelsLast`&&(t=G(t,[0,2,3,1]));let p=hf(t,this.kernel.read(),f,this.strides,this.padding);return this.dataFormat!==`channelsLast`&&(p=G(p,[0,3,1,2])),this.bias!=null&&(p=o4(p,this.bias.read(),this.dataFormat)),this.activation!=null&&(p=this.activation.apply(p)),p})}computeOutputShape(e){e=F4(e);let t=e.slice(),n,r,i;this.dataFormat===`channelsFirst`?(n=1,r=2,i=3):(n=3,r=1,i=2);let a=this.kernelSize[0],o=this.kernelSize[1],s=this.strides[0],c=this.strides[1];return t[n]=this.filters,t[r]=z8(t[r],s,a,this.padding),t[i]=z8(t[i],c,o,this.padding),t}getConfig(){let e=super.getConfig();return delete e.dilationRate,e}};lx.className=`Conv2DTranspose`,v(lx);var ux=class extends cx{constructor(e){if(super(e),this.inputSpec=[new t3({ndim:5})],this.padding!==`same`&&this.padding!==`valid`)throw new K(`Conv3DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(e){if((e=F4(e)).length!==5)throw new K(`Input should have rank 5; Received input shape: `+JSON.stringify(e));let t=this.dataFormat===`channelsFirst`?1:e.length-1;if(e[t]==null)throw new K("The channel dimension of the inputs should be defined. Found `None`.");let n=e[t],r=this.kernelSize.concat([this.filters,n]);this.kernel=this.addWeight(`kernel`,r,`float32`,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight(`bias`,[this.filters],`float32`,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new t3({ndim:5,axes:{[t]:n}})],this.built=!0}call(e,t){return M(()=>{let t=J(e);if(t.shape.length!==5)throw new K(`Conv3DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${t.shape.length}`);let n=t.shape,r=n[0],i,a,o;this.dataFormat===`channelsFirst`?(o=2,i=3,a=4):(o=1,i=2,a=3);let s=n[o],c=n[i],l=n[a],u=this.kernelSize[0],d=this.kernelSize[1],f=this.kernelSize[2],p=this.strides[0],m=this.strides[1],h=this.strides[2],g=[r,z8(s,p,u,this.padding),z8(c,m,d,this.padding),z8(l,h,f,this.padding),this.filters];this.dataFormat!==`channelsLast`&&(t=G(t,[0,2,3,4,1]));let _=vf(t,this.kernel.read(),g,this.strides,this.padding);return this.dataFormat!==`channelsLast`&&(_=G(_,[0,4,1,2,3])),this.bias!==null&&(_=o4(_,this.bias.read(),this.dataFormat)),this.activation!==null&&(_=this.activation.apply(_)),_})}computeOutputShape(e){e=F4(e);let t=e.slice(),n,r,i,a;this.dataFormat===`channelsFirst`?(n=1,r=2,i=3,a=4):(n=4,r=1,i=2,a=3);let o=this.kernelSize[0],s=this.kernelSize[1],c=this.kernelSize[2],l=this.strides[0],u=this.strides[1],d=this.strides[2];return t[n]=this.filters,t[r]=z8(t[r],l,o,this.padding),t[i]=z8(t[i],u,s,this.padding),t[a]=z8(t[a],d,c,this.padding),t}getConfig(){let e=super.getConfig();return delete e.dilationRate,e}};ux.className=`Conv3DTranspose`,v(ux);var dx=class extends ox{constructor(e,t){if(super(e,t),this.DEFAULT_DEPTHWISE_INITIALIZER=`glorotUniform`,this.DEFAULT_POINTWISE_INITIALIZER=`glorotUniform`,this.depthwiseKernel=null,this.pointwiseKernel=null,t.filters==null)throw new K("The `filters` configuration field is required by SeparableConv, but is unspecified.");if(t.kernelInitializer!=null||t.kernelRegularizer!=null||t.kernelConstraint!=null)throw new K(`Fields kernelInitializer, kernelRegularizer and kernelConstraint are invalid for SeparableConv2D. Use depthwiseInitializer, depthwiseRegularizer, depthwiseConstraint, pointwiseInitializer, pointwiseRegularizer and pointwiseConstraint instead.`);if(t.padding!=null&&t.padding!==`same`&&t.padding!==`valid`)throw new K(`SeparableConv${this.rank}D supports only padding modes: 'same' and 'valid', but received ${JSON.stringify(t.padding)}`);this.depthMultiplier=t.depthMultiplier==null?1:t.depthMultiplier,this.depthwiseInitializer=M4(t.depthwiseInitializer||this.DEFAULT_DEPTHWISE_INITIALIZER),this.depthwiseRegularizer=A8(t.depthwiseRegularizer),this.depthwiseConstraint=w3(t.depthwiseConstraint),this.pointwiseInitializer=M4(t.depthwiseInitializer||this.DEFAULT_POINTWISE_INITIALIZER),this.pointwiseRegularizer=A8(t.pointwiseRegularizer),this.pointwiseConstraint=w3(t.pointwiseConstraint)}build(e){if((e=F4(e)).length<this.rank+2)throw new K(`Inputs to SeparableConv${this.rank}D should have rank ${this.rank+2}, but received input shape: ${JSON.stringify(e)}`);let t=this.dataFormat===`channelsFirst`?1:e.length-1;if(e[t]==null||e[t]<0)throw new K(`The channel dimension of the inputs should be defined, but found ${JSON.stringify(e[t])}`);let n=e[t],r=this.kernelSize.concat([n,this.depthMultiplier]),i=[];for(let e=0;e<this.rank;++e)i.push(1);i.push(n*this.depthMultiplier,this.filters),this.depthwiseKernel=this.addWeight(`depthwise_kernel`,r,`float32`,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.pointwiseKernel=this.addWeight(`pointwise_kernel`,i,`float32`,this.pointwiseInitializer,this.pointwiseRegularizer,!0,this.pointwiseConstraint),this.bias=this.useBias?this.addWeight(`bias`,[this.filters],`float32`,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):null,this.inputSpec=[new t3({ndim:this.rank+2,axes:{[t]:n}})],this.built=!0}call(e,t){return M(()=>{e=J(e);let t;if(this.rank===1)throw new q(`1D separable convolution is not implemented yet.`);return this.rank===2&&(this.dataFormat===`channelsFirst`&&(e=G(e,[0,2,3,1])),t=xh(e,this.depthwiseKernel.read(),this.pointwiseKernel.read(),this.strides,this.padding,this.dilationRate,`NHWC`)),this.useBias&&(t=o4(t,this.bias.read(),this.dataFormat)),this.activation!=null&&(t=this.activation.apply(t)),this.dataFormat===`channelsFirst`&&(t=G(t,[0,3,1,2])),t})}getConfig(){let e=super.getConfig();return delete e.rank,delete e.kernelInitializer,delete e.kernelRegularizer,delete e.kernelConstraint,e.depthwiseInitializer=j4(this.depthwiseInitializer),e.pointwiseInitializer=j4(this.pointwiseInitializer),e.depthwiseRegularizer=O8(this.depthwiseRegularizer),e.pointwiseRegularizer=O8(this.pointwiseRegularizer),e.depthwiseConstraint=S3(this.depthwiseConstraint),e.pointwiseConstraint=S3(this.pointwiseConstraint),e}};dx.className=`SeparableConv`;var fx=class extends dx{constructor(e){super(2,e)}};fx.className=`SeparableConv2D`,v(fx);var px=class e extends ox{constructor(t){super(1,t),e.verifyArgs(t),this.inputSpec=[{ndim:3}]}getConfig(){let e=super.getConfig();return delete e.rank,delete e.dataFormat,e}static verifyArgs(e){if(typeof e.kernelSize!=`number`&&!t2(e.kernelSize,`number`,1,1))throw new K(`Conv1D expects config.kernelSize to be number or number[] with length 1, but received ${JSON.stringify(e.kernelSize)}.`)}};px.className=`Conv1D`,v(px);var mx=class extends Y{constructor(e){super(e),this.cropping=typeof e.cropping==`number`?[[e.cropping,e.cropping],[e.cropping,e.cropping]]:typeof e.cropping[0]==`number`?[[e.cropping[0],e.cropping[0]],[e.cropping[1],e.cropping[1]]]:e.cropping,this.dataFormat=e.dataFormat===void 0?`channelsLast`:e.dataFormat,this.inputSpec=[{ndim:4}]}computeOutputShape(e){return this.dataFormat===`channelsFirst`?[e[0],e[1],e[2]-this.cropping[0][0]-this.cropping[0][1],e[3]-this.cropping[1][0]-this.cropping[1][1]]:[e[0],e[1]-this.cropping[0][0]-this.cropping[0][1],e[2]-this.cropping[1][0]-this.cropping[1][1],e[3]]}call(e,t){return M(()=>(e=J(e),this.dataFormat===`channelsLast`?L2(L2(e,this.cropping[0][0],e.shape[1]-this.cropping[0][0]-this.cropping[0][1],2),this.cropping[1][0],e.shape[2]-this.cropping[1][1]-this.cropping[1][0],3):L2(L2(e,this.cropping[0][0],e.shape[2]-this.cropping[0][0]-this.cropping[0][1],3),this.cropping[1][0],e.shape[3]-this.cropping[1][1]-this.cropping[1][0],4)))}getConfig(){let e={cropping:this.cropping,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}};mx.className=`Cropping2D`,v(mx);var hx=class extends Y{constructor(e){super(e),this.DEFAULT_SIZE=[2,2],this.inputSpec=[{ndim:4}],this.size=e.size==null?this.DEFAULT_SIZE:e.size,this.dataFormat=e.dataFormat==null?`channelsLast`:e.dataFormat,h2(this.dataFormat),this.interpolation=e.interpolation==null?`nearest`:e.interpolation,function(e){e2(u2,`InterpolationFormat`,e)}(this.interpolation)}computeOutputShape(e){if(this.dataFormat===`channelsFirst`){let t=e[2]==null?null:this.size[0]*e[2],n=e[3]==null?null:this.size[1]*e[3];return[e[0],e[1],t,n]}{let t=e[1]==null?null:this.size[0]*e[1],n=e[2]==null?null:this.size[1]*e[2];return[e[0],t,n,e[3]]}}call(e,t){return M(()=>{let t=J(e),n=t.shape;if(this.dataFormat===`channelsFirst`){t=G(t,[0,2,3,1]);let e=this.size[0]*n[2],r=this.size[1]*n[3];return G(this.interpolation===`nearest`?F_.resizeNearestNeighbor(t,[e,r]):F_.resizeBilinear(t,[e,r]),[0,3,1,2])}{let e=this.size[0]*n[1],r=this.size[1]*n[2];return this.interpolation===`nearest`?F_.resizeNearestNeighbor(t,[e,r]):F_.resizeBilinear(t,[e,r])}})}getConfig(){let e={size:this.size,dataFormat:this.dataFormat,interpolation:this.interpolation},t=super.getConfig();return Object.assign(e,t),e}};hx.className=`UpSampling2D`,v(hx);function gx(e,t,n=[1,1],r=`valid`,i,a){return M(()=>{i??=M2(),h2(i);let o=ex(e,i);if(e.rank!==4)throw new K(`Input for depthwiseConv2d is required to be 4-D, but is instead ${e.rank}-D`);if(t.rank!==4)throw new K(`depthwiseKernel is required to be 4-D, but is instead ${t.rank}-D`);return o=Tf(o,t,n,r===`same`?`same`:`valid`,`NHWC`,a),i===`channelsFirst`&&(o=G(o,[0,3,1,2])),o})}var _x=class extends ax{constructor(e){super(2,e),this.depthwiseKernel=null,this.depthMultiplier=e.depthMultiplier==null?1:e.depthMultiplier,this.depthwiseInitializer=M4(e.depthwiseInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.depthwiseConstraint=w3(e.depthwiseConstraint),this.depthwiseRegularizer=A8(e.depthwiseRegularizer)}build(e){if((e=F4(e)).length<4)throw new K(`Inputs to DepthwiseConv2D should have rank 4. Received input shape: ${JSON.stringify(e)}.`);let t=this.dataFormat===`channelsFirst`?1:3;if(e[t]==null||e[t]<0)throw new K(`The channel dimension of the inputs to DepthwiseConv2D should be defined, but is not (${e[t]}).`);let n=e[t],r=[this.kernelSize[0],this.kernelSize[1],n,this.depthMultiplier];this.depthwiseKernel=this.addWeight(`depthwise_kernel`,r,null,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.bias=this.useBias?this.addWeight(`bias`,[n*this.depthMultiplier],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):null,this.built=!0}call(e,t){return M(()=>{e=J(e);let t=gx(e,this.depthwiseKernel.read(),this.strides,this.padding,this.dataFormat,null);return this.useBias&&(t=o4(t,this.bias.read(),this.dataFormat)),this.activation!=null&&(t=this.activation.apply(t)),t})}computeOutputShape(e){e=F4(e);let t=this.dataFormat===`channelsFirst`?e[2]:e[1],n=this.dataFormat===`channelsFirst`?e[3]:e[2],r=this.dataFormat===`channelsFirst`?e[1]*this.depthMultiplier:e[3]*this.depthMultiplier,i=R8(t,this.kernelSize[0],this.padding,this.strides[0]),a=R8(n,this.kernelSize[1],this.padding,this.strides[1]);return this.dataFormat===`channelsFirst`?[e[0],r,i,a]:[e[0],i,a,r]}getConfig(){let e=super.getConfig();return e.depthMultiplier=this.depthMultiplier,e.depthwiseInitializer=j4(this.depthwiseInitializer),e.depthwiseRegularizer=O8(this.depthwiseRegularizer),e.depthwiseConstraint=S3(this.depthwiseRegularizer),e}};_x.className=`DepthwiseConv2D`,v(_x);function vx(e,t,n,r){if(Array.isArray(e)){if(t!=null||n!=null)throw new K(`When inputs is an array, neither initialState or constants should be provided`);r!=null&&(n=e.slice(e.length-r,e.length),e=e.slice(0,e.length-r)),e.length>1&&(t=e.slice(1,e.length)),e=e[0]}function i(e){return e==null||Array.isArray(e)?e:[e]}return t=i(t),n=i(n),{inputs:e,initialState:t,constants:n}}function yx(e,t,n,r=!1,i,a,o=!1,s=!1){return M(()=>{let c=t.shape.length;if(c<3)throw new K(`Input should be at least 3D, but is ${c}D.`);let l=[1,0].concat(k2(2,c));if(t=G(t,l),a!=null)throw new q(`The rnn() functoin of the deeplearn.js backend does not support constants yet.`);o&&console.warn(`Backend rnn(): the unroll = true option is not applicable to the imperative deeplearn.js backend.`),i!=null&&((i=E(E(i,`bool`),`float32`)).rank===c-1&&(i=tp(i,-1)),i=G(i,l)),r&&(t=ph(t,0),i!=null&&(i=ph(i,0)));let u=[],d,f=n,p=t.shape[0],m=fg(t),h,g;i!=null&&(h=fg(i));for(let t=0;t<p;++t){let n=m[t],r=M(()=>e(n,f));if(i==null)d=r[0],f=r[1];else{let e=M(()=>{let e=h[t],n=P(am(e),e);return{output:k(B(r[0],e),B(f[0],n)),newStates:f.map((t,i)=>k(B(r[1][i],e),B(t,n)))}});d=e.output,f=e.newStates}s&&u.push(d)}return s&&(g=Rh(u,1)),[d,g,f]})}var bx=class e extends Y{constructor(e){super(e);let t;if(e.cell==null)throw new K(`cell property is missing for the constructor of RNN.`);if((t=Array.isArray(e.cell)?new Ox({cells:e.cell}):e.cell).stateSize==null)throw new K("The RNN cell should have an attribute `stateSize` (tuple of integers, one integer per RNN state).");this.cell=t,this.returnSequences=e.returnSequences!=null&&e.returnSequences,this.returnState=e.returnState!=null&&e.returnState,this.goBackwards=e.goBackwards!=null&&e.goBackwards,this._stateful=e.stateful!=null&&e.stateful,this.unroll=e.unroll!=null&&e.unroll,this.supportsMasking=!0,this.inputSpec=[new t3({ndim:3})],this.stateSpec=null,this.states_=null,this.numConstants=null,this.keptStates=[]}getStates(){return this.states_==null?k2(0,Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1).map(e=>null):this.states_}setStates(e){this.states_=e}computeOutputShape(e){N4(e)&&(e=e[0]),e=e;let t=this.cell.stateSize;Array.isArray(t)||(t=[t]);let n=t[0],r;if(r=this.returnSequences?[e[0],e[1],n]:[e[0],n],this.returnState){let n=[];for(let r of t)n.push([e[0],r]);return[r].concat(n)}return r}computeMask(e,t){return M(()=>{Array.isArray(t)&&(t=t[0]);let e=this.returnSequences?t:null;if(this.returnState){let t=this.states.map(e=>null);return[e].concat(t)}return e})}get states(){if(this.states_==null){let e=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1,t=[];for(let n=0;n<e;++n)t.push(null);return t}return this.states_}set states(e){this.states_=e}build(e){if(this.numConstants!=null)throw new q(`Constants support is not implemented in RNN yet.`);N4(e)&&(e=e[0]),e=e;let t=this.stateful?e[0]:null,n=e.slice(2);this.inputSpec[0]=new t3({shape:[t,null,...n]});let r=[e[0]].concat(e.slice(2)),i;if(this.cell.build(r),i=Array.isArray(this.cell.stateSize)?this.cell.stateSize:[this.cell.stateSize],this.stateSpec!=null){if(!Fs(this.stateSpec.map(e=>e.shape[e.shape.length-1]),i))throw new K(`An initialState was passed that is not compatible with cell.stateSize. Received stateSpec=${this.stateSpec}; However cell.stateSize is ${this.cell.stateSize}`)}else this.stateSpec=i.map(e=>new t3({shape:[null,e]}));this.stateful&&this.resetStates()}resetStates(e,t=!1){M(()=>{if(!this.stateful)throw new Sy(`Cannot call resetStates() on an RNN Layer that is not stateful.`);let n=this.inputSpec[0].shape[0];if(n==null)throw new K("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.states_==null)this.states_=Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(e=>Ru([n,e])):[Ru([n,this.cell.stateSize])];else if(e==null)or(this.states_),this.keptStates!=null&&(or(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(e=>Ru([n,e])):this.states_[0]=Ru([n,this.cell.stateSize]);else{if(Array.isArray(e)||(e=[e]),e.length!==this.states_.length)throw new K(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${e.length} state value(s). Input received: ${e}`);t===!0?this.keptStates.push(this.states_.slice()):or(this.states_);for(let t=0;t<this.states_.length;++t){let r=e[t],i=[n,Array.isArray(this.cell.stateSize)?this.cell.stateSize[t]:this.cell.stateSize];if(!Fs(r.shape,i))throw new K(`State ${t} is incompatible with layer ${this.name}: expected shape=${i}, received shape=${r.shape}`);this.states_[t]=r}}this.states_=this.states_.map(e=>mr(e.clone()))})}apply(e,t){let n=t==null?null:t.initialState,r=t==null?null:t.constants;t??={};let i=vx(e,n,r,this.numConstants);e=i.inputs,n=i.initialState,r=i.constants;let a=[],o=[];if(n!=null){t.initialState=n,a=a.concat(n),this.stateSpec=[];for(let e of n)this.stateSpec.push(new t3({shape:e.shape}));o=o.concat(this.stateSpec)}if(r!=null&&(t.constants=r,a=a.concat(r),this.numConstants=r.length),a[0]instanceof n3){let n=[e].concat(a),r=this.inputSpec.concat(o),i=this.inputSpec;this.inputSpec=r;let s=super.apply(n,t);return this.inputSpec=i,s}return super.apply(e,t)}call(e,t){return M(()=>{let n=t==null?null:t.mask,r=t==null?null:t.training,i=t==null?null:t.initialState;e=J(e),i??=this.stateful?this.states_:this.getInitialState(e);let a=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;if(i.length!==a)throw new K(`RNN Layer has ${a} state(s) but was passed ${i.length} initial state(s).`);this.unroll&&console.warn(`Ignoring unroll = true for RNN layer, due to imperative backend.`);let o={training:r},s=yx((e,t)=>{let n=this.cell.call([e].concat(t),o);return[n[0],n.slice(1)]},e,i,this.goBackwards,n,null,this.unroll,this.returnSequences),c=s[0],l=s[1],u=s[2];this.stateful&&this.resetStates(u,r);let d=this.returnSequences?l:c;return this.returnState?[d].concat(u):d})}getInitialState(e){return M(()=>{let t=Ru(e.shape);return t=j(t,[1,2]),t=P2(t),Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(e=>e>1?e4(t,[1,e]):t):this.cell.stateSize>1?[e4(t,[1,this.cell.stateSize])]:[t]})}get trainableWeights(){return this.trainable?this.cell.trainableWeights:[]}get nonTrainableWeights(){return this.trainable?this.cell.nonTrainableWeights:this.cell.weights}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),this.cell!=null&&this.cell.setFastWeightInitDuringBuild(e)}getConfig(){let t=super.getConfig(),n={returnSequences:this.returnSequences,returnState:this.returnState,goBackwards:this.goBackwards,stateful:this.stateful,unroll:this.unroll};this.numConstants!=null&&(n.numConstants=this.numConstants);let r=this.cell.getConfig();return this.getClassName()===e.className&&(n.cell={className:this.cell.getClassName(),config:r}),Object.assign(Object.assign(Object.assign({},r),t),n)}static fromConfig(e,t,n={}){let r=_6(t.cell,n);return new e(Object.assign(t,{cell:r}))}};bx.className=`RNN`,v(bx);var xx=class extends Y{},Sx=class extends xx{constructor(e){super(e),this.DEFAULT_ACTIVATION=`tanh`,this.DEFAULT_KERNEL_INITIALIZER=`glorotNormal`,this.DEFAULT_RECURRENT_INITIALIZER=`orthogonal`,this.DEFAULT_BIAS_INITIALIZER=`zeros`,this.units=e.units,n2(this.units,`units`),this.activation=C8(e.activation==null?this.DEFAULT_ACTIVATION:e.activation),this.useBias=e.useBias==null||e.useBias,this.kernelInitializer=M4(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=M4(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=M4(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=A8(e.kernelRegularizer),this.recurrentRegularizer=A8(e.recurrentRegularizer),this.biasRegularizer=A8(e.biasRegularizer),this.kernelConstraint=w3(e.kernelConstraint),this.recurrentConstraint=w3(e.recurrentConstraint),this.biasConstraint=w3(e.biasConstraint),this.dropout=D2([1,O2([0,e.dropout==null?0:e.dropout])]),this.recurrentDropout=D2([1,O2([0,e.recurrentDropout==null?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){e=F4(e),this.kernel=this.addWeight(`kernel`,[e[e.length-1],this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight(`recurrent_kernel`,[this.units,this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.bias=this.useBias?this.addWeight(`bias`,[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):null,this.built=!0}call(e,t){return M(()=>{if((e=e).length!==2)throw new K(`SimpleRNNCell expects 2 input Tensors, got ${e.length}.`);let n=e[1];e=e[0];let r=t.training!=null&&t.training;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=kx({ones:()=>am(e),rate:this.dropout,training:r,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=kx({ones:()=>am(n),rate:this.recurrentDropout,training:r,dropoutFunc:this.dropoutFunc}));let i,a=this.dropoutMask,o=this.recurrentDropoutMask;i=n4(a==null?e:B(e,a),this.kernel.read()),this.bias!=null&&(i=o4(i,this.bias.read())),o!=null&&(n=B(n,o));let s=k(i,n4(n,this.recurrentKernel.read()));return this.activation!=null&&(s=this.activation.apply(s)),[s,s]})}getConfig(){let e=super.getConfig(),t={units:this.units,activation:x8(this.activation),useBias:this.useBias,kernelInitializer:j4(this.kernelInitializer),recurrentInitializer:j4(this.recurrentInitializer),biasInitializer:j4(this.biasInitializer),kernelRegularizer:O8(this.kernelRegularizer),recurrentRegularizer:O8(this.recurrentRegularizer),biasRegularizer:O8(this.biasRegularizer),activityRegularizer:O8(this.activityRegularizer),kernelConstraint:S3(this.kernelConstraint),recurrentConstraint:S3(this.recurrentConstraint),biasConstraint:S3(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout};return Object.assign(Object.assign({},e),t)}};Sx.className=`SimpleRNNCell`,v(Sx);var Cx=class extends bx{constructor(e){e.cell=new Sx(e),super(e)}call(e,t){return M(()=>{this.cell.dropoutMask!=null&&(or(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(or(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let n=t==null?null:t.mask,r=t==null?null:t.training,i=t==null?null:t.initialState;return super.call(e,{mask:n,training:r,initialState:i})})}static fromConfig(e,t){return new e(t)}};Cx.className=`SimpleRNN`,v(Cx);var wx=class extends xx{constructor(e){if(super(e),this.DEFAULT_ACTIVATION=`tanh`,this.DEFAULT_RECURRENT_ACTIVATION=`hardSigmoid`,this.DEFAULT_KERNEL_INITIALIZER=`glorotNormal`,this.DEFAULT_RECURRENT_INITIALIZER=`orthogonal`,this.DEFAULT_BIAS_INITIALIZER=`zeros`,e.resetAfter)throw new K(`GRUCell does not support reset_after parameter set to true.`);this.units=e.units,n2(this.units,`units`),this.activation=C8(e.activation===void 0?this.DEFAULT_ACTIVATION:e.activation),this.recurrentActivation=C8(e.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:e.recurrentActivation),this.useBias=e.useBias==null||e.useBias,this.kernelInitializer=M4(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=M4(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=M4(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=A8(e.kernelRegularizer),this.recurrentRegularizer=A8(e.recurrentRegularizer),this.biasRegularizer=A8(e.biasRegularizer),this.kernelConstraint=w3(e.kernelConstraint),this.recurrentConstraint=w3(e.recurrentConstraint),this.biasConstraint=w3(e.biasConstraint),this.dropout=D2([1,O2([0,e.dropout==null?0:e.dropout])]),this.recurrentDropout=D2([1,O2([0,e.recurrentDropout==null?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.implementation=e.implementation,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){e=F4(e);let t=e[e.length-1];this.kernel=this.addWeight(`kernel`,[t,this.units*3],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight(`recurrent_kernel`,[this.units,this.units*3],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.bias=this.useBias?this.addWeight(`bias`,[this.units*3],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):null,this.built=!0}call(e,t){return M(()=>{if((e=e).length!==2)throw new K(`GRUCell expects 2 input Tensors (inputs, h, c), got ${e.length}.`);let n=t.training!=null&&t.training,r=e[1];e=e[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=kx({ones:()=>am(e),rate:this.dropout,training:n,count:3,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=kx({ones:()=>am(r),rate:this.recurrentDropout,training:n,count:3,dropoutFunc:this.dropoutFunc}));let i=this.dropoutMask,a=this.recurrentDropoutMask,o,s,c;0<this.dropout&&this.dropout<1&&(e=B(e,i[0]));let l=n4(e,this.kernel.read());this.useBias&&(l=o4(l,this.bias.read())),0<this.recurrentDropout&&this.recurrentDropout<1&&(r=B(r,a[0]));let u=this.recurrentKernel.read(),[d,f]=Ph(u,[2*this.units,this.units],u.rank-1),p=n4(r,d),[m,h,g]=Ph(l,3,l.rank-1),[_,v]=Ph(p,2,p.rank-1);o=this.recurrentActivation.apply(k(m,_)),s=this.recurrentActivation.apply(k(h,v));let y=n4(B(s,r),f);c=this.activation.apply(k(g,y));let b=k(B(o,r),B(k(1,yp(o)),c));return[b,b]})}getConfig(){let e=super.getConfig(),t={units:this.units,activation:x8(this.activation),recurrentActivation:x8(this.recurrentActivation),useBias:this.useBias,kernelInitializer:j4(this.kernelInitializer),recurrentInitializer:j4(this.recurrentInitializer),biasInitializer:j4(this.biasInitializer),kernelRegularizer:O8(this.kernelRegularizer),recurrentRegularizer:O8(this.recurrentRegularizer),biasRegularizer:O8(this.biasRegularizer),activityRegularizer:O8(this.activityRegularizer),kernelConstraint:S3(this.kernelConstraint),recurrentConstraint:S3(this.recurrentConstraint),biasConstraint:S3(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation,resetAfter:!1};return Object.assign(Object.assign({},e),t)}};wx.className=`GRUCell`,v(wx);var Tx=class extends bx{constructor(e){e.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),e.cell=new wx(e),super(e)}call(e,t){return M(()=>{this.cell.dropoutMask!=null&&(or(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(or(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let n=t==null?null:t.mask,r=t==null?null:t.training,i=t==null?null:t.initialState;return super.call(e,{mask:n,training:r,initialState:i})})}static fromConfig(e,t){return t.implmentation===0&&(t.implementation=1),new e(t)}};Tx.className=`GRU`,v(Tx);var Ex=class extends xx{constructor(e){super(e),this.DEFAULT_ACTIVATION=`tanh`,this.DEFAULT_RECURRENT_ACTIVATION=`hardSigmoid`,this.DEFAULT_KERNEL_INITIALIZER=`glorotNormal`,this.DEFAULT_RECURRENT_INITIALIZER=`orthogonal`,this.DEFAULT_BIAS_INITIALIZER=`zeros`,this.units=e.units,n2(this.units,`units`),this.activation=C8(e.activation===void 0?this.DEFAULT_ACTIVATION:e.activation),this.recurrentActivation=C8(e.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:e.recurrentActivation),this.useBias=e.useBias==null||e.useBias,this.kernelInitializer=M4(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=M4(e.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=M4(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.unitForgetBias=e.unitForgetBias,this.kernelRegularizer=A8(e.kernelRegularizer),this.recurrentRegularizer=A8(e.recurrentRegularizer),this.biasRegularizer=A8(e.biasRegularizer),this.kernelConstraint=w3(e.kernelConstraint),this.recurrentConstraint=w3(e.recurrentConstraint),this.biasConstraint=w3(e.biasConstraint),this.dropout=D2([1,O2([0,e.dropout==null?0:e.dropout])]),this.recurrentDropout=D2([1,O2([0,e.recurrentDropout==null?0:e.recurrentDropout])]),this.dropoutFunc=e.dropoutFunc,this.implementation=e.implementation,this.stateSize=[this.units,this.units],this.dropoutMask=null,this.recurrentDropoutMask=null}build(e){var t;e=F4(e);let n=e[e.length-1],r;if(this.kernel=this.addWeight(`kernel`,[n,this.units*4],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight(`recurrent_kernel`,[this.units,this.units*4],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){if(this.unitForgetBias){let e=this.biasInitializer,n=this.units;r=new(t=class extends f4{apply(t,r){let i=e.apply([n]),a=new m4().apply([n]),o=e.apply([n*2]);return z2(z2(i,a),o)}},t.className=`CustomInit`,t)}else r=this.biasInitializer;this.bias=this.addWeight(`bias`,[this.units*4],null,r,this.biasRegularizer,!0,this.biasConstraint)}else this.bias=null;this.built=!0}call(e,t){return M(()=>{let n=t.training!=null&&t.training;if((e=e).length!==3)throw new K(`LSTMCell expects 3 input Tensors (inputs, h, c), got ${e.length}.`);let r=e[1],i=e[2];e=e[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=kx({ones:()=>am(e),rate:this.dropout,training:n,count:4,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=kx({ones:()=>am(r),rate:this.recurrentDropout,training:n,count:4,dropoutFunc:this.dropoutFunc}));let a=this.dropoutMask,o=this.recurrentDropoutMask,s,c,l,u;0<this.dropout&&this.dropout<1&&(e=B(e,a[0]));let d=n4(e,this.kernel.read());0<this.recurrentDropout&&this.recurrentDropout<1&&(r=B(r,o[0])),d=k(d,n4(r,this.recurrentKernel.read())),this.useBias&&(d=o4(d,this.bias.read()));let[f,p,m,h]=Ph(d,4,d.rank-1);s=this.recurrentActivation.apply(f),c=this.recurrentActivation.apply(p),l=k(B(c,i),B(s,this.activation.apply(m))),u=this.recurrentActivation.apply(h);let g=B(u,this.activation.apply(l));return[g,g,l]})}getConfig(){let e=super.getConfig(),t={units:this.units,activation:x8(this.activation),recurrentActivation:x8(this.recurrentActivation),useBias:this.useBias,kernelInitializer:j4(this.kernelInitializer),recurrentInitializer:j4(this.recurrentInitializer),biasInitializer:j4(this.biasInitializer),unitForgetBias:this.unitForgetBias,kernelRegularizer:O8(this.kernelRegularizer),recurrentRegularizer:O8(this.recurrentRegularizer),biasRegularizer:O8(this.biasRegularizer),activityRegularizer:O8(this.activityRegularizer),kernelConstraint:S3(this.kernelConstraint),recurrentConstraint:S3(this.recurrentConstraint),biasConstraint:S3(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation};return Object.assign(Object.assign({},e),t)}};Ex.className=`LSTMCell`,v(Ex);var Dx=class extends bx{constructor(e){e.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),e.cell=new Ex(e),super(e)}call(e,t){return M(()=>{this.cell.dropoutMask!=null&&(or(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(or(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let n=t==null?null:t.mask,r=t==null?null:t.training,i=t==null?null:t.initialState;return super.call(e,{mask:n,training:r,initialState:i})})}static fromConfig(e,t){return t.implmentation===0&&(t.implementation=1),new e(t)}};Dx.className=`LSTM`,v(Dx);var Ox=class extends xx{constructor(e){super(e),this.cells=e.cells}get stateSize(){let e=[];for(let t of this.cells.slice().reverse())Array.isArray(t.stateSize)?e.push(...t.stateSize):e.push(t.stateSize);return e}call(e,t){return M(()=>{e=e;let n=e.slice(1),r=[];for(let e of this.cells.slice().reverse())Array.isArray(e.stateSize)?r.push(n.splice(0,e.stateSize.length)):r.push(n.splice(0,1));r.reverse();let i=[],a;for(let o=0;o<this.cells.length;++o){let s=this.cells[o];n=r[o],a=o===0?[e[0]].concat(n):[a[0]].concat(n),a=s.call(a,t),i.push(a.slice(1))}n=[];for(let e of i.slice().reverse())n.push(...e);return[a[0]].concat(n)})}build(e){N4(e)&&(e=e[0]),e=e;let t;this.cells.forEach((n,r)=>{b2(`RNNCell_${r}`,()=>{n.build(e),t=Array.isArray(n.stateSize)?n.stateSize[0]:n.stateSize,e=[e[0],t]})}),this.built=!0}getConfig(){let e=super.getConfig(),t={cells:this.cells.map(e=>({className:e.getClassName(),config:e.getConfig()}))};return Object.assign(Object.assign({},e),t)}static fromConfig(e,t,n={}){let r=[];for(let e of t.cells)r.push(_6(e,n));return new e({cells:r})}get trainableWeights(){if(!this.trainable)return[];let e=[];for(let t of this.cells)e.push(...t.trainableWeights);return e}get nonTrainableWeights(){let e=[];for(let t of this.cells)e.push(...t.nonTrainableWeights);if(!this.trainable){let t=[];for(let e of this.cells)t.push(...e.trainableWeights);return t.concat(e)}return e}getWeights(){let e=[];for(let t of this.cells)e.push(...t.weights);return z4(e)}setWeights(e){let t=[];for(let n of this.cells){let r=n.weights.length,i=e.splice(r);for(let e=0;e<n.weights.length;++e)t.push([n.weights[e],i[e]])}e3(t)}};Ox.className=`StackedRNNCells`,v(Ox);function kx(e){let{ones:t,rate:n,training:r=!1,count:i=1,dropoutFunc:a}=e,o=()=>a==null?c4(t(),n):a(t(),n),s=()=>l4(o,t,r);return!i||i<=1?mr(s().clone()):Array(i).fill(void 0).map(s).map(e=>mr(e.clone()))}var Ax=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n},jx=class extends bx{constructor(e){if(e.unroll)throw new q(`Unrolling is not possible with convolutional RNNs.`);if(Array.isArray(e.cell))throw new q(`It is not possible at the moment to stack convolutional cells.`);super(e),this.inputSpec=[new t3({ndim:5})]}call(e,t){return M(()=>{if(this.cell.dropoutMask!=null&&(or(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(or(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null),t&&t.constants)throw new K(`ConvRNN2D cell does not support constants`);let n=t==null?null:t.mask,r=t==null?null:t.training,i=t==null?null:t.initialState;return super.call(e,{mask:n,training:r,initialState:i})})}computeOutputShape(e){let t=this.computeSingleOutputShape(e);return this.returnSequences||(t=[t[0],...t.slice(2)]),this.returnState&&(t=[t,...[,,].fill([e[0],...t.slice(-3)])]),t}getInitialState(e){return M(()=>{let{stateSize:t}=this.cell,n=e.shape,r=this.computeSingleOutputShape(n),i=[r[0],...r.slice(2)],a=Ru(i);return Array.isArray(t)?Array(t.length).fill(a):[a]})}resetStates(e,t=!1){M(()=>{if(!this.stateful)throw new Sy(`Cannot call resetStates() on an RNN Layer that is not stateful.`);let n=this.inputSpec[0].shape,r=this.computeSingleOutputShape(n),i=[r[0],...r.slice(2)];if(n[0]==null)throw new K("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.getStates()==null)this.states_=Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(()=>Ru(i)):[Ru(i)];else if(e==null)or(this.states_),this.keptStates!=null&&(or(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>Ru(i)):this.states_[0]=Ru(i);else{if(Array.isArray(e)||(e=[e]),e.length!==this.states_.length)throw new K(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${e.length} state value(s). Input received: ${e}`);t?this.keptStates.push(this.states_.slice()):or(this.states_);for(let t=0;t<this.states_.length;++t){let n=e[t];if(!Fs(n.shape,i))throw new K(`State ${t} is incompatible with layer ${this.name}: expected shape=${i}, received shape=${n.shape}`);this.states_[t]=n}}this.states_=this.states_.map(e=>mr(e.clone()))})}computeSingleOutputShape(e){let{dataFormat:t,filters:n,kernelSize:r,padding:i,strides:a,dilationRate:o}=this.cell,s=t===`channelsFirst`,c=e[s?3:2],l=e[s?4:3],u=R8(c,r[0],i,a[0],o[0]),d=R8(l,r[1],i,a[1],o[1]);return[...e.slice(0,2),...s?[n,u,d]:[u,d,n]]}};jx.className=`ConvRNN2D`;var Mx=class extends Ex{constructor(e){let{filters:t,kernelSize:n,strides:r,padding:i,dataFormat:a,dilationRate:o}=e;super(Object.assign(Object.assign({},e),{units:t})),this.filters=t,n2(this.filters,`filters`),this.kernelSize=L8(n,2,`kernelSize`),this.kernelSize.forEach(e=>n2(e,`kernelSize`)),this.strides=L8(r||1,2,`strides`),this.strides.forEach(e=>n2(e,`strides`)),this.padding=i||`valid`,g2(this.padding),this.dataFormat=a||`channelsLast`,h2(this.dataFormat),this.dilationRate=L8(o||1,2,`dilationRate`),this.dilationRate.forEach(e=>n2(e,`dilationRate`))}build(e){var t;e=F4(e);let n=this.dataFormat===`channelsFirst`?1:e.length-1;if(e[n]==null)throw new K(`The channel dimension of the input should be defined. Found ${e[n]}`);let r=e[n],i=this.kernelSize.concat([r,this.filters*4]);this.kernel=this.addWeight(`kernel`,i,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint);let a=this.kernelSize.concat([this.filters,this.filters*4]);if(this.recurrentKernel=this.addWeight(`recurrent_kernel`,a,null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){let e;if(this.unitForgetBias){let n=this.biasInitializer,r=this.filters;e=new(t=class extends f4{apply(e,t){return R2([n.apply([r]),Fp([r]),n.apply([r*2])])}},t.className=`CustomInit`,t)}else e=this.biasInitializer;this.bias=this.addWeight(`bias`,[this.filters*4],null,e,this.biasRegularizer,!0,this.biasConstraint)}this.built=!0}call(e,t){return M(()=>{if(e.length!==3)throw new K(`ConvLSTM2DCell expects 3 input Tensors (inputs, h, c), got ${e.length}.`);let n=t.training||!1,r=e[0],i=e[1],a=e[2];0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=kx({ones:()=>am(r),rate:this.dropout,training:n,count:4,dropoutFunc:this.dropoutFunc}));let o=this.dropoutMask,s=(e,t,n)=>!t||!t[n]?e:B(t[n],e),c=s(r,o,0),l=s(r,o,1),u=s(r,o,2),d=s(r,o,3);0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=kx({ones:()=>am(i),rate:this.recurrentDropout,training:n,count:4,dropoutFunc:this.dropoutFunc}));let f=this.recurrentDropoutMask,p=s(i,f,0),m=s(i,f,1),h=s(i,f,2),g=s(i,f,3),[_,v,y,b]=Ph(this.kernel.read(),4,3),[x,S,C,w]=this.useBias?Ph(this.bias.read(),4):[null,null,null,null];c=this.inputConv(c,_,x,this.padding),l=this.inputConv(l,v,S,this.padding),u=this.inputConv(u,y,C,this.padding),d=this.inputConv(d,b,w,this.padding);let[T,ee,te,ne]=Ph(this.recurrentKernel.read(),4,3);p=this.recurrentConv(p,T),m=this.recurrentConv(m,ee),h=this.recurrentConv(h,te),g=this.recurrentConv(g,ne);let re=this.recurrentActivation.apply(k(c,p)),ie=this.recurrentActivation.apply(k(l,m)),ae=k(B(ie,a),B(re,this.activation.apply(k(u,h)))),oe=B(this.recurrentActivation.apply(k(d,g)),this.activation.apply(ae));return[oe,oe,ae]})}getConfig(){let e=super.getConfig(),{units:t}=e,n=Ax(e,[`units`]),r={filters:this.filters,kernelSize:this.kernelSize,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,strides:this.strides};return Object.assign(Object.assign({},n),r)}inputConv(e,t,n,r){let i=ff(e,t,this.strides,r||`valid`,this.dataFormat===`channelsFirst`?`NCHW`:`NHWC`,this.dilationRate);return n?o4(i,n,this.dataFormat):i}recurrentConv(e,t){return ff(e,t,1,`same`,this.dataFormat===`channelsFirst`?`NCHW`:`NHWC`)}};Mx.className=`ConvLSTM2DCell`,v(Mx);var Nx=class extends jx{constructor(e){let t=new Mx(e);super(Object.assign(Object.assign({},e),{cell:t}))}static fromConfig(e,t){return new e(t)}};Nx.className=`ConvLSTM2D`,v(Nx);var Px=class extends Y{constructor(e){super(e),this.rate=Math.max(Math.min(e.rate,1),0),this.noiseShape=e.noiseShape,this.seed=e.seed,this.supportsMasking=!0}getNoiseShape(e){if(this.noiseShape==null)return this.noiseShape;let t=e.shape,n=[];for(let e=0;e<this.noiseShape.length;++e)n.push(this.noiseShape[e]==null?t[e]:this.noiseShape[e]);return n}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e);if(0<this.rate&&this.rate<1){let e=t.training!=null&&t.training,r=this.getNoiseShape(n);return l4(()=>c4(n,this.rate,r,this.seed),()=>n,e)}return e})}getConfig(){let e={rate:this.rate,noiseShape:this.noiseShape,seed:this.seed},t=super.getConfig();return Object.assign(e,t),e}dispose(){return super.dispose()}};Px.className=`Dropout`,v(Px);var Fx=class extends Px{constructor(e){super(e),this.inputSpec=[{ndim:3}]}getNoiseShape(e){let t=e.shape;return[t[0],1,t[2]]}};Fx.className=`SpatialDropout1D`,v(Fx);var Ix=class extends Y{constructor(e){if(super(e),this.activation=null,this.useBias=!0,this.kernel=null,this.bias=null,this.DEFAULT_KERNEL_INITIALIZER=`glorotNormal`,this.DEFAULT_BIAS_INITIALIZER=`zeros`,e.batchInputShape==null&&e.inputShape==null&&e.inputDim!=null){let t=null;e.batchSize!=null&&(t=e.batchSize),this.batchInputShape=[t,e.inputDim]}this.units=e.units,n2(this.units,`units`),this.activation=C8(e.activation),e.useBias!=null&&(this.useBias=e.useBias),this.kernelInitializer=M4(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.biasInitializer=M4(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelConstraint=w3(e.kernelConstraint),this.biasConstraint=w3(e.biasConstraint),this.kernelRegularizer=A8(e.kernelRegularizer),this.biasRegularizer=A8(e.biasRegularizer),this.activityRegularizer=A8(e.activityRegularizer),this.supportsMasking=!0,this.inputSpec=[{minNDim:2}]}build(e){e=F4(e);let t=e[e.length-1];this.kernel??(this.kernel=this.addWeight(`kernel`,[t,this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight(`bias`,[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint))),this.inputSpec=[{minNDim:2,axes:{[-1]:t}}],this.built=!0}computeOutputShape(e){e=F4(e);let t=e.slice();return t[t.length-1]=this.units,t}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e),r=i2(this.activation.getClassName()),i;return r==null?(i=n4(n,this.kernel.read()),this.bias!=null&&(i=o4(i,this.bias.read())),this.activation!=null&&(i=this.activation.apply(i))):i=n4(n,this.kernel.read(),r,this.bias?this.bias.read():null),i})}getConfig(){let e={units:this.units,activation:x8(this.activation),useBias:this.useBias,kernelInitializer:j4(this.kernelInitializer),biasInitializer:j4(this.biasInitializer),kernelRegularizer:O8(this.kernelRegularizer),biasRegularizer:O8(this.biasRegularizer),activityRegularizer:O8(this.activityRegularizer),kernelConstraint:S3(this.kernelConstraint),biasConstraint:S3(this.biasConstraint)},t=super.getConfig();return Object.assign(e,t),e}};Ix.className=`Dense`,v(Ix);var Lx=class extends Y{constructor(e){e||={},super(e),this.inputSpec=[{minNDim:3}],this.dataFormat=e.dataFormat}computeOutputShape(e){e=F4(e);for(let t of e.slice(1))if(t==null)throw new K(`The shape of the input to "Flatten" is not fully defined (got ${e.slice(1)}). Make sure to pass a complete "input_shape" or "batch_input_shape" argument to the first layer in your model.`);return[e[0],E2(e,1)]}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e);if(this.dataFormat===`channelsFirst`&&n.rank>1){let e=[0];for(let t=2;t<n.rank;++t)e.push(t);e.push(1),n=G(n,e)}return function(e){if(e.rank<=1)throw new K(`batchFlatten requires a minimum rank of 2. Got rank: ${e.rank}.`);let t=[e.shape[0],E2(e.shape,1)];return I(e,t)}(n)})}getConfig(){let e={};this.dataFormat!=null&&(e.dataFormat=this.dataFormat);let t=super.getConfig();return Object.assign(e,t),e}};Lx.className=`Flatten`,v(Lx);var Rx=class extends Y{constructor(e){super(e),this.supportsMasking=!0,this.activation=C8(e.activation)}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e);return this.activation.apply(n)})}getConfig(){let e={activation:x8(this.activation)},t=super.getConfig();return Object.assign(e,t),e}};Rx.className=`Activation`,v(Rx);var zx=class extends Y{constructor(e){super(e),this.n=e.n,this.inputSpec=[{ndim:2}]}computeOutputShape(e){return[e[0],this.n,e[1]]}call(e,t){return M(()=>(e=J(e),function(e,t){return M(()=>{if(e.shape.length!==2)throw new K(`repeat() expects a rank-2 tensor, but received a rank-${e.shape.length} tensor.`);return e4(P2(e,1),[1,t,1])})}(e,this.n)))}getConfig(){let e={n:this.n},t=super.getConfig();return Object.assign(e,t),e}};zx.className=`RepeatVector`,v(zx);var e5=class extends Y{constructor(e){super(e),this.targetShape=e.targetShape;for(let e=0;e<this.targetShape.length;++e)this.isUnknown(this.targetShape[e])&&(this.targetShape[e]=null)}isUnknown(e){return e<0||e==null}fixUnknownDimension(e,t){let n=`Total size of new array must be unchanged.`,r=t.slice(),i=1,a=null;for(let e=0;e<r.length;++e){let t=r[e];if(this.isUnknown(t)){if(a===null)a=e;else throw new K(`Can only specifiy one unknown dimension.`)}else i*=t}let o=E2(e);if(a!==null){if(i===0||o%i!==0)throw new K(n);r[a]=o/i}else if(o!==i)throw new K(n);return r}computeOutputShape(e){let t=!1;for(let n=0;n<e.length;++n)if(this.isUnknown(e[n])){t=!0;break}return t?e.slice(0,1).concat(this.targetShape):e.slice(0,1).concat(this.fixUnknownDimension(e.slice(1),this.targetShape))}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e),r=n.shape,i=r.slice(0,1).concat(this.fixUnknownDimension(r.slice(1),this.targetShape));return I(n,i)})}getConfig(){let e={targetShape:this.targetShape},t=super.getConfig();return Object.assign(e,t),e}};e5.className=`Reshape`,v(e5);var t5=class extends Y{constructor(e){if(super(e),e.dims==null)throw Error("Required configuration field `dims` is missing during Permute constructor call.");if(!Array.isArray(e.dims))throw Error(`Permute constructor requires \`dims\` to be an Array, but received ${e.dims} instead.`);let t=k2(1,e.dims.length+1);if(!Fs(e.dims.slice().sort(),t))throw Error("Invalid permutation `dims`: "+JSON.stringify(e.dims)+" `dims` must contain consecutive integers starting from 1.");this.dims=e.dims,this.dimsIncludingBatch=[0].concat(this.dims),this.inputSpec=[new t3({ndim:this.dims.length+1})]}computeOutputShape(e){e=F4(e);let t=e.slice();return this.dims.forEach((n,r)=>{t[r+1]=e[n]}),t}call(e,t){return G(J(e),this.dimsIncludingBatch)}getConfig(){let e={dims:this.dims},t=super.getConfig();return Object.assign(e,t),e}};t5.className=`Permute`,v(t5);var n5=class extends Y{constructor(e){super(e??{}),this.supportsMasking=!0,this.maskValue=e==null||e.maskValue==null?0:e.maskValue}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={maskValue:this.maskValue};return Object.assign(t,e),t}computeMask(e,t){return Cd(rm(J(e),this.maskValue),-1)}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e),r=Cd(rm(n,this.maskValue),-1,!0);return B(n,E(r,n.dtype))})}};n5.className=`Masking`,v(n5);var r5=class extends Y{constructor(e){if(super(e),this.embeddings=null,this.DEFAULT_EMBEDDINGS_INITIALIZER=`randomUniform`,e.batchInputShape==null&&e.inputShape==null){let t=null;e.batchSize!=null&&(t=e.batchSize),this.batchInputShape=e.inputLength==null?[t,null]:[t].concat(Ay(e.inputLength))}this.inputDim=e.inputDim,n2(this.inputDim,`inputDim`),this.outputDim=e.outputDim,n2(this.outputDim,`outputDim`),this.embeddingsInitializer=M4(e.embeddingsInitializer||this.DEFAULT_EMBEDDINGS_INITIALIZER),this.embeddingsRegularizer=A8(e.embeddingsRegularizer),this.activityRegularizer=A8(e.activityRegularizer),this.embeddingsConstraint=w3(e.embeddingsConstraint),this.maskZero=e.maskZero,this.supportsMasking=e.maskZero,this.inputLength=e.inputLength}build(e){this.embeddings=this.addWeight(`embeddings`,[this.inputDim,this.outputDim],this.dtype,this.embeddingsInitializer,this.embeddingsRegularizer,!0,this.embeddingsConstraint),this.built=!0}warnOnIncompatibleInputShape(e){}computeMask(e,t){return M(()=>this.maskZero?(e=J(e),rm(e,un(e))):null)}computeOutputShape(e){if(e=F4(e),this.inputLength==null)return[...e,this.outputDim];let t=Ay(this.inputLength);if(t.length!==e.length-1)throw new K(`"inputLength" is ${this.inputLength}, but received input shape has shape ${e}`);{let n=0;for(let r=0;r<t.length;++r){let i=t[r],a=e[r+1];if(i!=null&&a!=null&&i!==a)throw new K(`"inputLength" is ${this.inputLength}, but received input shape has shape ${e}`);i??(t[n]=a),n++}}return[e[0],...t,this.outputDim]}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e);n.dtype!==`int32`&&(n=N2(n,`int32`));let r=r4(this.embeddings.read(),I(n,[n.size]));return I(r,F4(this.computeOutputShape(n.shape)))})}getConfig(){let e={inputDim:this.inputDim,outputDim:this.outputDim,embeddingsInitializer:j4(this.embeddingsInitializer),embeddingsRegularizer:O8(this.embeddingsRegularizer),activityRegularizer:O8(this.activityRegularizer),embeddingsConstraint:S3(this.embeddingsConstraint),maskZero:this.maskZero,inputLength:this.inputLength},t=super.getConfig();return Object.assign(e,t),e}};r5.className=`Embedding`,v(r5);var i5=class extends Y{constructor(e){super(e||{}),this.supportsMasking=!0}mergeFunction(e){throw new q}computeElementwiseOpOutputShape(e,t){if(e==null||t==null)return null;if(e.length<t.length)return this.computeElementwiseOpOutputShape(t,e);if(t.length===0)return e;let n=e.slice(0,e.length-t.length);for(let r=0;r<t.length;++r){let i=e[e.length-t.length+r],a=t[r];if(i==null||a==null||i<0||a<0)n.push(null);else if(i===1)n.push(a);else if(a===1)n.push(i);else{if(i!==a)throw new K(`Operands could not be broadcast together with shapes `+JSON.stringify(e)+` `+JSON.stringify(t));n.push(i)}}return n}build(e){if(Array.isArray(e)&&!Array.isArray(e[0])&&(e=[F4(e)]),(e=e).length<2)throw new K(`A merge layer should be called on an Array of at least 2 inputs. Got ${e.length} input(s).`);let t=[];for(let n of e)n!=null&&n[0]!==null&&t.push(n[0]);if((t=Ry(t)).length>1)throw new K(`Can not merge tensors with different batch sizes. Got tensors with shapes: ${JSON.stringify(e)}.`);let n=e[0]==null?null:e[0].slice(1);for(let t=1;t<e.length;++t){let r=e[t]==null?null:e[t].slice(1);n=this.computeElementwiseOpOutputShape(n,r)}let r=e.map(e=>e.length);this.reshapeRequired=e.indexOf(null)!==-1||Ry(r).length!==1}call(e,t){return M(()=>{if(e=e,this.reshapeRequired){let t=[],n=e.map(e=>e.rank);if(n.indexOf(null)===-1){let r=O2(n);for(let n of e){let e=n.rank;for(let t=0;t<r-e;++t)n=P2(n,1);t.push(n)}return this.mergeFunction(t)}{let n=!1;for(let r of e){let e=r.rank;if(e==null){let e=r.shape,i=e[0],a=e.slice(1).concat([i]),o=I(r,[i].concat(E2(e.slice(1))));o=G(o,[1,0]),o=I(o,a),t.push(o),n=!0}else if(e>1){let i=k2(1,e).concat([0]);t.push(G(r,i)),n=!0}else t.push(r)}let r=this.mergeFunction(t),i=r.rank;if(n){if(i==null){let e=r.shape,t=e[e.length-1],n=[t].concat(e.slice(0,e.length-1));r=I(G(I(r,[-1,t]),[1,0]),n)}else if(i>1){let e=[i-1].concat(k2(0,i-1));r=G(r,e)}}return r}}return this.mergeFunction(e)})}computeOutputShape(e){e=e;let t;t=e[0]==null?null:e[0].slice(1);for(let n=1;n<e.length;++n){let r=e[n]==null?null:e[n].slice(1);t=this.computeElementwiseOpOutputShape(t,r)}let n=[];for(let t of e)t!=null&&t[0]!==null&&n.push(t[0]);return n=Ry(n),t=n.length===1?n.concat(t):[null].concat(t)}computeMask(e,t){return M(()=>{if(t==null)return null;if(!Array.isArray(t))throw new K("`mask` should be an Array");if(!Array.isArray(e))throw new K("`inputs` should be an Array");if(t.length!==e.length)throw new K(`The Array 'inputs' and 'mask' are expected to have the same length, but have different lengths (${e.length} vs ${t.length})`);if(t.every(e=>e==null))return null;t=t.map(e=>e==null?e:tp(e,0));let n=t[0];for(let e=1;e<t.length-1;++e)n=wp(n,t[e]);return n})}},a5=class extends i5{constructor(e){super(e)}mergeFunction(e){return M(()=>{let t=e[0].clone();for(let n=1;n<e.length;++n)t=k(t,e[n]);return t})}};a5.className=`Add`,v(a5);var o5=class extends i5{constructor(e){super(e)}mergeFunction(e){return M(()=>{let t=e[0].clone();for(let n=1;n<e.length;++n)t=B(t,e[n]);return t})}};o5.className=`Multiply`,v(o5);var s5=class extends i5{constructor(e){super(e)}mergeFunction(e){return M(()=>{let t=e[0].clone();for(let n=1;n<e.length;++n)t=k(t,e[n]);return B(1/e.length,t)})}};s5.className=`Average`,v(s5);var c5=class extends i5{constructor(e){super(e)}mergeFunction(e){return M(()=>{let t=e[0];for(let n=1;n<e.length;++n)t=yl(t,e[n]);return t})}};c5.className=`Maximum`,v(c5);var l5=class extends i5{constructor(e){super(e)}mergeFunction(e){return M(()=>{let t=e[0];for(let n=1;n<e.length;++n)t=Lp(t,e[n]);return t})}};l5.className=`Minimum`,v(l5);var u5=class extends i5{constructor(e){super(e),this.DEFAULT_AXIS=-1,e??={},this.axis=e.axis==null?this.DEFAULT_AXIS:e.axis,this.supportsMasking=!0,this.reshapeRequired=!1}build(e){if(!(Array.isArray(e)&&Array.isArray(e[0]))||e.length===1)throw new K("A `Concatenate` layer should be called on a list of at least 2 inputs");e=e;let t=!0;for(let n of e)if(n!=null){t=!1;break}if(t)return;let n=[];for(let t=0;t<e.length;++t){let r=e[t].slice();r.splice(this.axis,1);let i=!1;for(let e of n)if(Fs(e,r)){i=!0;break}i||n.push(r)}if(n.length>1)throw new K("A `Concatenate` layer requires inputs with matching shapes except for the concat axis. Got input shapes: "+JSON.stringify(e))}mergeFunction(e){return M(()=>R2(e,this.axis))}computeOutputShape(e){if(!(Array.isArray(e)&&Array.isArray(e[0])))throw new K("A `Concatenate` layer should be called on a list of inputs.");let t=e[0].slice(),n=this.axis<0?t.length+this.axis:this.axis;for(let r of e.slice(1)){if(t[n]==null||r[n]==null){t[n]=null;break}t[n]+=r[n]}return t}computeMask(e,t){if(t==null)return null;if(!Array.isArray(t))throw new K("`mask` should be an array for Concatenate");if(!Array.isArray(e))throw new K("`inputs` should be an array for Concatenate");if(t.length!==e.length)throw new K(`Mismatch in the length of mask (${t.length}) and the legnth of inputs (${e.length})`);return M(()=>{let n=!0;if(t.forEach(e=>{e!=null&&(n=!1)}),n)return null;let r=[];for(let n=0;n<e.length;++n)t[n]==null?r.push(E(am(e[n]),`bool`)):t[n].rank<e[n].rank?r.push(tp(t[n],-1)):r.push(t[n]);return Sd(Nd(r,this.axis),-1,!1)})}getConfig(){let e={axis:this.axis},t=super.getConfig();return Object.assign(e,t),e}};u5.className=`Concatenate`,v(u5);function d5(e,t){for(;e<0;)e+=t;return e}var f5=class extends i5{constructor(e){super(e),this.axes=e.axes,this.normalize=e.normalize!=null&&e.normalize,this.supportsMasking=!0,this.reshapeRequired=!1}build(e){O(Array.isArray(e)&&e.length===2&&Array.isArray(e[0])&&Array.isArray(e[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let t=e[0],n=e[1];if(t.length>3||n.length>3)throw new q(`Dot layer does not support tensors of 4D or higher rank yet.`);let r=this.interpretAxes(t,n);if(t[r[0]]!==n[r[1]])throw new K(`Dimension incompatibility: ${t[r[0]]} !== ${n[r[1]]}`)}mergeFunction(e){if(e.length!==2)throw new K(`A \`Dot\` layer must be called on exactly 2 inputs, but received ${e.length} input(s).`);let t=e[0],n=e[1],r;return r=Array.isArray(this.axes)?this.axes.map((t,n)=>d5(t,e[n].shape.length)):[d5(this.axes,t.shape.length),d5(this.axes,n.shape.length)],this.normalize&&(t=v6(t,r[0]),n=v6(n,r[1])),function(e,t,n){if(e.shape.length>3||t.shape.length>3)throw new q(`batchDot is not implemented for tensors of 4D or higher rank yet`);if(O(e.shape.length>=2,()=>`batchDot requires the rank of x to be >= 2, but got ${e.shape.length}`),O(e.shape.length>=2,()=>`batchDot requires the rank of y to be >= 2, but got ${t.shape.length}`),typeof n==`number`&&(n=[n,n]),e.dtype===`complex64`||t.dtype===`complex64`)throw new q(`batchDot is not implemented for complex64-type Tensors yet.`);let r=e.shape.length,i=t.shape.length;n??=[r-1,i-2];let a=n;return M(()=>{let n,o;if(r>i){n=r-i;let e=[];for(let t=0;t<n;++t)e.push(1);t=I(t,t.shape.concat(e))}else if(i>r){n=i-r;let t=[];for(let e=0;e<n;++e)t.push(1);e=I(e,e.shape.concat(t))}else n=0;if(e.shape.length===2&&t.shape.length===2)o=a[0]===a[1]?j(B(e,t),a[0]):j(B(G(e,[1,0]),t),a[1]);else{let n=a[0]!==e.shape.length-1,r=a[1]===t.shape.length-1;o=W(e,t,n,r)}if(n>0){let e;e=r>i?r+i-3:r-1;let t=[];for(let r=e;r<e+n;++r)t.push(r);o=Lh(o,t)}return o.shape.length===1&&(o=tp(o,1)),o})}(t,n,r)}interpretAxes(e,t){return Array.isArray(this.axes)?this.axes:[d5(this.axes,e.length),d5(this.axes,t.length)]}computeOutputShape(e){O(Array.isArray(e)&&e.length===2&&Array.isArray(e[0])&&Array.isArray(e[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let t=e[0].slice(),n=e[1].slice();if(t.length>3||n.length>3)throw new q(`Dot layer does not support tensors of 4D or higher rank yet.`);let r=this.interpretAxes(t,n);t.splice(r[0],1),n.splice(r[1],1),n.splice(0,1);let i=t.concat(n);return i.length===1&&i.push(1),i}computeMask(e,t){return null}getConfig(){let e={axes:this.axes,normalize:this.normalize},t=super.getConfig();return Object.assign(e,t),e}};f5.className=`Dot`,v(f5);var p5=class extends Y{constructor(e){super(e),this.supportsMasking=!0,this.stddev=e.stddev}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={stddev:this.stddev};return Object.assign(t,e),t}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e);return l4(()=>k(t4(n.shape,0,this.stddev),n),()=>n,t.training||!1)})}};p5.className=`GaussianNoise`,v(p5);var m5=class extends Y{constructor(e){super(e),this.supportsMasking=!0,this.rate=e.rate}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={rate:this.rate};return Object.assign(t,e),t}call(e,t){return M(()=>{this.invokeCallHook(e,t);let n=J(e);return this.rate>0&&this.rate<1?l4(()=>{let e=Math.sqrt(this.rate/(1-this.rate));return B(n,t4(n.shape,1,e))},()=>n,t.training||!1):n})}};m5.className=`GaussianDropout`,v(m5);var h5=class extends Y{constructor(e){super(e),this.supportsMasking=!0,this.rate=e.rate,this.noiseShape=e.noiseShape}_getNoiseShape(e){return this.noiseShape||J(e).shape}computeOutputShape(e){return e}getConfig(){let e=super.getConfig(),t={rate:this.rate};return Object.assign(t,e),t}call(e,t){return M(()=>{if(this.rate<1&&this.rate>0){let n=this._getNoiseShape(e);return l4(()=>{let t=J(e),r=-1.7580993408473766,i=cp(ch(n),this.rate);i=N2(i,`float32`);let a=((1-this.rate)*(1+this.rate*r**2))**-.5,o=-a*r*this.rate,s=k(B(t,i),B(k(i,-1),r));return k(B(s,a),o)},()=>J(e),t.training||!1)}return e})}};h5.className=`AlphaDropout`,v(h5);function g5(e,t,n,r,i,a=.001){let o;if(e.rank===2)o=zd(e,t,n,r,i,a);else if(e.rank===3)o=ef(e,t,n,r,i,a);else if(e.rank===4)o=tf(e,t,n,r,i,a);else throw new q(`batchNormalization is not implemented for array of rank ${e.rank} yet`);return o}function _5(e,t,n,r,i=.001){return M(()=>{let a=em(e,r),o=a.mean,s=a.variance;return[g5(e,o,s,n,t,i),o,s]})}function v5(e,t,n,r,i=.001){return M(()=>{let a=em(e,r),o=a.mean,s=a.variance,c=[];for(let t of k2(0,e.rank))r.indexOf(t)===-1?c.push(e.shape[t]):c.push(1);let l=I(o,c),u=I(s,c),d=t==null?null:I(t,c);return[g5(e,l,u,n==null?null:I(n,c),d,i),o,s]})}function y5(e,t,n,r,i=.001){return Fs(r.slice().sort(),k2(0,e.rank-1))?_5(e,t,n,r,i):v5(e,t,n,r,i)}var b5=class extends Y{constructor(e){e??={},super(e),this.supportsMasking=!0,this.axis=e.axis==null?-1:e.axis,this.momentum=e.momentum==null?.99:e.momentum,this.epsilon=e.epsilon==null?.001:e.epsilon,this.center=e.center==null||e.center,this.scale=e.scale==null||e.scale,this.betaInitializer=M4(e.betaInitializer||`zeros`),this.gammaInitializer=M4(e.gammaInitializer||`ones`),this.movingMeanInitializer=M4(e.movingMeanInitializer||`zeros`),this.movingVarianceInitializer=M4(e.movingVarianceInitializer||`ones`),this.betaConstraint=w3(e.betaConstraint),this.gammaConstraint=w3(e.gammaConstraint),this.betaRegularizer=A8(e.betaRegularizer),this.gammaRegularizer=A8(e.gammaRegularizer)}build(e){e=F4(e);let t=this.axis>=0?this.axis:this.axis+e.length,n=e[t];if(n==null)throw new K(`Axis ${t} of input tensor should have a defined dimension but the layer received an input with shape ${JSON.stringify(e)}.`);this.inputSpec=[new t3({ndim:e.length,axes:{[t]:n}})];let r=[n];this.scale&&(this.gamma=this.addWeight(`gamma`,r,null,this.gammaInitializer,this.gammaRegularizer,!0,this.gammaConstraint)),this.center&&(this.beta=this.addWeight(`beta`,r,null,this.betaInitializer,this.betaRegularizer,!0,this.betaConstraint)),this.movingMean=this.addWeight(`moving_mean`,r,null,this.movingMeanInitializer,null,!1),this.movingVariance=this.addWeight(`moving_variance`,r,null,this.movingVarianceInitializer,null,!1),this.built=!0}call(e,t){return M(()=>{let n=t.training!=null&&t.training,r=J(e),i=r.shape,a=i.length,o=k2(0,a),s=this.axis>=0?this.axis:this.axis+a;o.splice(s,1);let c=Ey(1,a);c[s]=i[s];let l=o.slice();l.sort();let u=!Fs(l,k2(0,a).slice(0,a-1)),d=()=>{if(u){let e=I(this.movingMean.read(),c),t=I(this.movingVariance.read(),c),n=this.center?I(this.beta.read(),c):null,i=this.scale?I(this.gamma.read(),c):null;return g5(r,e,t,n,i,this.epsilon)}return g5(r,this.movingMean.read(),this.movingVariance.read(),this.beta==null?null:this.beta.read(),this.gamma==null?null:this.gamma.read(),this.epsilon)};if(!n)return d();let[f,p,m]=y5(r,this.gamma.read(),this.beta.read(),o,this.epsilon),h=(e,t,n)=>{M(()=>{let r=1-n,i=e.read(),a=B(P(i,t),r);e.write(P(i,a))})};return h(this.movingMean,p,this.momentum),h(this.movingVariance,m,this.momentum),f})}getConfig(){let e={axis:this.axis,momentum:this.momentum,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:j4(this.betaInitializer),gammaInitializer:j4(this.gammaInitializer),movingMeanInitializer:j4(this.movingMeanInitializer),movingVarianceInitializer:j4(this.movingVarianceInitializer),betaRegularizer:O8(this.betaRegularizer),gammaRegularizer:O8(this.gammaRegularizer),betaConstraint:S3(this.betaConstraint),gammaConstraint:S3(this.gammaConstraint)},t=super.getConfig();return Object.assign(e,t),e}};b5.className=`BatchNormalization`,v(b5);var x5=class extends Y{constructor(e){if(e??={},super(e),this.axis=e.axis==null?-1:e.axis,typeof this.axis==`number`){if(!Number.isInteger(this.axis))throw Error(`Expected axis to be an integer, but received ${this.axis}`)}else if(Array.isArray(this.axis)){for(let e of this.axis)if(!Number.isInteger(e))throw Error(`Expected axis to be an array of integers, but received ${JSON.stringify(this.axis)}`)}else throw Error(`Expected axis to be an integer or an array of integers, but received ${JSON.stringify(this.axis)}`);this.epsilon=e.epsilon==null?.001:e.epsilon,this.center=e.center==null||e.center,this.scale=e.scale==null||e.scale,this.betaInitializer=M4(e.betaInitializer||`zeros`),this.gammaInitializer=M4(e.gammaInitializer||`ones`),this.betaRegularizer=A8(e.betaRegularizer),this.gammaRegularizer=A8(e.gammaRegularizer),this.supportsMasking=!0}build(e){e=F4(e);let t=e.length;typeof this.axis==`number`&&(this.axis=[this.axis]);for(let e=0;e<this.axis.length;++e)this.axis[e]<0&&(this.axis[e]+=t);for(let e of this.axis)if(e<0||e>=t)throw Error(`Invalid axis: ${e}`);if(this.axis.length!==Ry(this.axis).length)throw Error(`Found duplicate axes in: ${this.axis}`);let n=this.axis.map(t=>e[t]);this.gamma=this.scale?this.addWeight(`gamma`,n,`float32`,this.gammaInitializer,this.gammaRegularizer,!0):null,this.beta=this.center?this.addWeight(`beta`,n,`float32`,this.betaInitializer,this.betaRegularizer,!0):null,this.built=!0}call(e,t){let n=J(e),r=n.shape,i=r.length;return M(()=>{let{mean:e,variance:t}=em(n,this.axis,!0),a=Ey(1,i);for(let e of this.axis)a[e]=r[e];let o=e=>e!=null&&e.shape.length!==i?I(e,a):e,s=this.scale?o(this.gamma.read()):null,c=this.center?o(this.beta.read()):null,l=[],u=[];for(let e=0;e<i;++e)this.axis.indexOf(e)===-1?(l.push(1),u.push(r[e])):(l.push(r[e]),u.push(1));return e=rp(e,l),t=rp(t,l),s!=null&&(s=rp(s,u)),c!=null&&(c=rp(c,u)),g5(n,e,t,c,s,this.epsilon)})}getConfig(){let e={axis:this.axis,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:j4(this.betaInitializer),gammaInitializer:j4(this.gammaInitializer),betaRegularizer:O8(this.betaRegularizer),gammaRegularizer:O8(this.gammaRegularizer)},t=super.getConfig();return Object.assign(e,t),e}};x5.className=`LayerNormalization`,v(x5);var S5=class extends Y{constructor(e){if(e??={},super(e),this.dataFormat=e.dataFormat==null?M2():e.dataFormat,e.padding==null)this.padding=[[1,1],[1,1]];else if(typeof e.padding==`number`)this.padding=[[e.padding,e.padding],[e.padding,e.padding]];else{if(e.padding=e.padding,e.padding.length!==2)throw new K(`ZeroPadding2D expects padding to be a length-2 array, but received a length-${e.padding.length} array.`);let t,n;if(typeof e.padding[0]==`number`)t=[e.padding[0],e.padding[0]],n=[e.padding[1],e.padding[1]];else{if(e.padding=e.padding,e.padding[0].length!==2)throw new K(`ZeroPadding2D expects height padding to be a length-2 array, but received a length-${e.padding[0].length} array.`);if(t=e.padding[0],e.padding[1].length!==2)throw new K(`ZeroPadding2D expects width padding to be a length-2 array, but received a length-${e.padding[1].length} array.`);n=e.padding[1]}this.padding=[t,n]}this.inputSpec=[new t3({ndim:4})]}computeOutputShape(e){e=F4(e);let t,n;return this.dataFormat===`channelsFirst`?(t=e[2]!=null&&e[2]>=0?e[2]+this.padding[0][0]+this.padding[0][1]:null,n=e[3]!=null&&e[3]>=0?e[3]+this.padding[1][0]+this.padding[1][1]:null,[e[0],e[1],t,n]):(t=e[1]!=null&&e[1]>=0?e[1]+this.padding[0][0]+this.padding[0][1]:null,n=e[2]!=null&&e[2]>=0?e[2]+this.padding[1][0]+this.padding[1][1]:null,[e[0],t,n,e[3]])}call(e,t){return M(()=>function(e,t,n){return M(()=>{if(e.rank!==4)throw new K(`temporalPadding expects input tensor to be 4-D, but received a ${e.rank}-D tensor.`);if((t??=[[1,1],[1,1]]).length!==2||t[0].length!==2||t[1].length!==2)throw new K("spatial2dPadding expects `padding` to be an Array of two Arrays, each of which is an Array of two integers.");if((n??=M2())!==`channelsLast`&&n!==`channelsFirst`)throw new K(`Unknown data format: ${n}. Supported data formats are 'channelsLast' and 'channelsFirst.`);let r;return r=n===`channelsFirst`?[[0,0],[0,0],t[0],t[1]]:[[0,0],t[0],t[1],[0,0]],sm(e,r)})}(J(e),this.padding,this.dataFormat))}getConfig(){let e={padding:this.padding,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}};S5.className=`ZeroPadding2D`,v(S5);function C5(e,t,n,r,i,a){return M(()=>{h2(i),_2(a),g2(r),n??=[1,1],r??=`valid`,i??=M2(),a??=`max`,e=ex(e,i);let o,s=r===`same`?`same`:`valid`;return o=a===`max`?jp(e,t,n,s):jd(e,t,n,s),i===`channelsFirst`&&(o=G(o,[0,3,1,2])),o})}function w5(e,t,n,r,i,a){return M(()=>{h2(i),_2(a),g2(r),n??=[1,1,1],r??=`valid`,i??=M2(),a??=`max`,e=tx(e,i);let o,s=r===`same`?`same`:`valid`;return o=a===`max`?Mp(e,t,n,s):Md(e,t,n,s),i===`channelsFirst`&&(o=G(o,[0,4,1,2,3])),o})}var T5=class extends Y{constructor(e){if(e.poolSize??=2,super(e),typeof e.poolSize==`number`)this.poolSize=[e.poolSize];else if(Array.isArray(e.poolSize)&&e.poolSize.length===1&&typeof e.poolSize[0]==`number`)this.poolSize=e.poolSize;else throw new K(`poolSize for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(e.poolSize)}`);if(n2(this.poolSize,`poolSize`),e.strides==null)this.strides=this.poolSize;else if(typeof e.strides==`number`)this.strides=[e.strides];else if(Array.isArray(e.strides)&&e.strides.length===1&&typeof e.strides[0]==`number`)this.strides=e.strides;else throw new K(`strides for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(e.strides)}`);n2(this.strides,`strides`),this.padding=e.padding==null?`valid`:e.padding,g2(this.padding),this.inputSpec=[new t3({ndim:3})]}computeOutputShape(e){e=F4(e);let t=R8(e[1],this.poolSize[0],this.padding,this.strides[0]);return[e[0],t,e[2]]}call(e,t){return M(()=>(this.invokeCallHook(e,t),e=P2(J(e),2),Lh(this.poolingFunction(J(e),[this.poolSize[0],1],[this.strides[0],1],this.padding,`channelsLast`),[2])))}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides},t=super.getConfig();return Object.assign(e,t),e}},E5=class extends T5{constructor(e){super(e)}poolingFunction(e,t,n,r,i){return h2(i),g2(r),C5(e,t,n,r,i,`max`)}};E5.className=`MaxPooling1D`,v(E5);var D5=class extends T5{constructor(e){super(e)}poolingFunction(e,t,n,r,i){return h2(i),g2(r),C5(e,t,n,r,i,`avg`)}};D5.className=`AveragePooling1D`,v(D5);var O5=class extends Y{constructor(e){if(e.poolSize??=[2,2],super(e),this.poolSize=Array.isArray(e.poolSize)?e.poolSize:[e.poolSize,e.poolSize],e.strides==null)this.strides=this.poolSize;else if(Array.isArray(e.strides)){if(e.strides.length!==2)throw new K(`If the strides property of a 2D pooling layer is an Array, it is expected to have a length of 2, but received length ${e.strides.length}.`);this.strides=e.strides}else this.strides=[e.strides,e.strides];n2(this.poolSize,`poolSize`),n2(this.strides,`strides`),this.padding=e.padding==null?`valid`:e.padding,this.dataFormat=e.dataFormat==null?`channelsLast`:e.dataFormat,h2(this.dataFormat),g2(this.padding),this.inputSpec=[new t3({ndim:4})]}computeOutputShape(e){e=F4(e);let t=this.dataFormat===`channelsFirst`?e[2]:e[1],n=this.dataFormat===`channelsFirst`?e[3]:e[2];return t=R8(t,this.poolSize[0],this.padding,this.strides[0]),n=R8(n,this.poolSize[1],this.padding,this.strides[1]),this.dataFormat===`channelsFirst`?[e[0],e[1],t,n]:[e[0],t,n,e[3]]}call(e,t){return M(()=>(this.invokeCallHook(e,t),this.poolingFunction(J(e),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}},k5=class extends O5{constructor(e){super(e)}poolingFunction(e,t,n,r,i){return h2(i),g2(r),C5(e,t,n,r,i,`max`)}};k5.className=`MaxPooling2D`,v(k5);var A5=class extends O5{constructor(e){super(e)}poolingFunction(e,t,n,r,i){return h2(i),g2(r),C5(e,t,n,r,i,`avg`)}};A5.className=`AveragePooling2D`,v(A5);var j5=class extends Y{constructor(e){if(e.poolSize??=[2,2,2],super(e),this.poolSize=Array.isArray(e.poolSize)?e.poolSize:[e.poolSize,e.poolSize,e.poolSize],e.strides==null)this.strides=this.poolSize;else if(Array.isArray(e.strides)){if(e.strides.length!==3)throw new K(`If the strides property of a 3D pooling layer is an Array, it is expected to have a length of 3, but received length ${e.strides.length}.`);this.strides=e.strides}else this.strides=[e.strides,e.strides,e.strides];n2(this.poolSize,`poolSize`),n2(this.strides,`strides`),this.padding=e.padding==null?`valid`:e.padding,this.dataFormat=e.dataFormat==null?`channelsLast`:e.dataFormat,h2(this.dataFormat),g2(this.padding),this.inputSpec=[new t3({ndim:5})]}computeOutputShape(e){e=F4(e);let t=this.dataFormat===`channelsFirst`?e[2]:e[1],n=this.dataFormat===`channelsFirst`?e[3]:e[2],r=this.dataFormat===`channelsFirst`?e[4]:e[3];return t=R8(t,this.poolSize[0],this.padding,this.strides[0]),n=R8(n,this.poolSize[1],this.padding,this.strides[1]),r=R8(r,this.poolSize[2],this.padding,this.strides[2]),this.dataFormat===`channelsFirst`?[e[0],e[1],t,n,r]:[e[0],t,n,r,e[4]]}call(e,t){return M(()=>(this.invokeCallHook(e,t),this.poolingFunction(J(e),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let e={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}},M5=class extends j5{constructor(e){super(e)}poolingFunction(e,t,n,r,i){return h2(i),g2(r),w5(e,t,n,r,i,`max`)}};M5.className=`MaxPooling3D`,v(M5);var N5=class extends j5{constructor(e){super(e)}poolingFunction(e,t,n,r,i){return h2(i),g2(r),w5(e,t,n,r,i,`avg`)}};N5.className=`AveragePooling3D`,v(N5);var P5=class extends Y{constructor(e){super(e),this.inputSpec=[new t3({ndim:3})]}computeOutputShape(e){return[e[0],e[2]]}call(e,t){throw new q}},F5=class extends P5{constructor(e){super(e||{})}call(e,t){return M(()=>Pp(J(e),1))}};F5.className=`GlobalAveragePooling1D`,v(F5);var I5=class extends P5{constructor(e){super(e||{})}call(e,t){return M(()=>Ff(J(e),1))}};I5.className=`GlobalMaxPooling1D`,v(I5);var L5=class extends Y{constructor(e){super(e),this.dataFormat=e.dataFormat==null?`channelsLast`:e.dataFormat,h2(this.dataFormat),this.inputSpec=[new t3({ndim:4})]}computeOutputShape(e){return e=e,this.dataFormat===`channelsLast`?[e[0],e[3]]:[e[0],e[1]]}call(e,t){throw new q}getConfig(){let e={dataFormat:this.dataFormat},t=super.getConfig();return Object.assign(e,t),e}},R5=class extends L5{call(e,t){return M(()=>{let t=J(e);return this.dataFormat===`channelsLast`?Pp(t,[1,2]):Pp(t,[2,3])})}};R5.className=`GlobalAveragePooling2D`,v(R5);var z5=class extends L5{call(e,t){return M(()=>{let t=J(e);return this.dataFormat===`channelsLast`?Ff(t,[1,2]):Ff(t,[2,3])})}};z5.className=`GlobalMaxPooling2D`,v(z5);var e7=class extends Y{constructor(e){super(e),this.layer=e.layer}build(e){this.built=!0}get trainable(){return this.layer!=null&&this.layer.trainable}set trainable(e){this.layer!=null&&(this.layer.trainable=e)}get trainableWeights(){return this.layer.trainableWeights}get nonTrainableWeights(){return this.layer.nonTrainableWeights}get updates(){return this.layer._updates}get losses(){return this.layer.losses}getWeights(){return this.layer.getWeights()}setWeights(e){this.layer.setWeights(e)}getConfig(){let e={layer:{className:this.layer.getClassName(),config:this.layer.getConfig()}},t=super.getConfig();return Object.assign(e,t),e}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),this.layer!=null&&this.layer.setFastWeightInitDuringBuild(e)}static fromConfig(e,t,n={}){let r=_6(t.layer,n);delete t.layer;let i={layer:r};return Object.assign(i,t),new e(i)}},t7=class extends e7{constructor(e){super(e),this.supportsMasking=!0}build(e){if((e=F4(e)).length<3)throw new K(`TimeDistributed layer expects an input shape >= 3D, but received input shape ${JSON.stringify(e)}`);this.inputSpec=[{shape:e}];let t=[e[0]].concat(e.slice(2));this.layer.built||(this.layer.build(t),this.layer.built=!0),super.build(e)}computeOutputShape(e){e=F4(e);let t=[e[0]].concat(e.slice(2)),n=this.layer.computeOutputShape(t),r=e[1];return[n[0],r].concat(n.slice(1))}call(e,t){return M(()=>(e=J(e),yx((e,n)=>[J(this.layer.call(e,t)),[]],e,[],!1,null,null,!1,!0)[1]))}};t7.className=`TimeDistributed`,v(t7);var n7=`concat`,r7=class extends e7{constructor(e){super(e);let t=e.layer.getConfig(),n={};n.className=e.layer.getClassName(),n.config=t,this.forwardLayer=_6(n),t.goBackwards=t.goBackwards!==!0;let r={};if(r.className=e.layer.getClassName(),r.config=t,this.backwardLayer=_6(r),this.forwardLayer.name=`forward_`+this.forwardLayer.name,this.backwardLayer.name=`backward_`+this.backwardLayer.name,this.mergeMode=e.mergeMode===void 0?n7:e.mergeMode,function(e){e2(p2,`BidirectionalMergeMode`,e)}(this.mergeMode),e.weights)throw new q(`weights support is not implemented for Bidirectional layer yet.`);this._stateful=e.layer.stateful,this.returnSequences=e.layer.returnSequences,this.returnState=e.layer.returnState,this.supportsMasking=!0,this._trainable=!0,this.inputSpec=e.layer.inputSpec,this.numConstants=null}get trainable(){return this._trainable}set trainable(e){this._trainable=e,this.forwardLayer!=null&&(this.forwardLayer.trainable=e),this.backwardLayer!=null&&(this.backwardLayer.trainable=e)}getWeights(){return this.forwardLayer.getWeights().concat(this.backwardLayer.getWeights())}setWeights(e){let t=e.length,n=Math.floor(t/2);this.forwardLayer.setWeights(e.slice(0,n)),this.backwardLayer.setWeights(e.slice(n))}computeOutputShape(e){let t=this.forwardLayer.computeOutputShape(e),n,r,i;return Array.isArray(t)&&Array.isArray(t[0])||(t=[t]),t=t,this.returnState&&(i=t.slice(1)),n=t[0],n=n,this.mergeMode===`concat`?(n[n.length-1]*=2,r=[n]):r=this.mergeMode==null?[n,n.slice()]:[n],this.returnState?this.mergeMode==null?r.concat(i).concat(i.slice()):[n].concat(i).concat(i.slice()):ky(r)}apply(e,t){let n=t==null?null:t.initialState,r=t==null?null:t.constants;t??={};let i=vx(e,n,r,this.numConstants);if(e=i.inputs,n=i.initialState,r=i.constants,Array.isArray(e)&&(n=e.slice(1),e=e[0]),(n==null||n.length===0)&&r==null)return super.apply(e,t);let a=[],o=[];if(n!=null){let e=n.length;if(e%2>0)throw new K("When passing `initialState` to a Bidrectional RNN, the state should be an Array containing the states of the underlying RNNs.");t.initialState=n,a.push(...n);let r=n.map(e=>new t3({shape:e.shape}));this.forwardLayer.stateSpec=r.slice(0,e/2),this.backwardLayer.stateSpec=r.slice(e/2),o.push(...r)}if(r!=null)throw new q(`Support for constants in Bidirectional layers is not implemented yet.`);let s=a[0]instanceof n3;for(let e of a)if(e instanceof n3!==s)throw new K(`The initial state of a Bidirectional layer cannot be specified as a mix of symbolic and non-symbolic tensors`);if(s){let n=[e].concat(a),r=this.inputSpec.concat(o),i=this.inputSpec;this.inputSpec=r;let s=super.apply(n,t);return this.inputSpec=i,s}return super.apply(e,t)}call(e,t){return M(()=>{let n=t.initialState,r,i,a,o;if(n==null)r=this.forwardLayer.call(e,t),i=this.backwardLayer.call(e,t);else{let a=n.slice(0,n.length/2),o=n.slice(n.length/2);r=this.forwardLayer.call(e,Object.assign(t,{initialState:a})),i=this.backwardLayer.call(e,Object.assign(t,{initialState:o}))}return this.returnState&&(Array.isArray(r)&&(a=r.slice(1).concat(i.slice(1))),r=r[0],i=i[0]),this.returnSequences&&(i=ph(i,1)),this.mergeMode===`concat`?o=R2([r,i]):this.mergeMode===`sum`?o=k(r,i):this.mergeMode===`ave`?o=B(.5,k(r,i)):this.mergeMode===`mul`?o=B(r,i):this.mergeMode??(o=[r,i]),this.returnState?this.mergeMode==null?o.concat(a):[o].concat(a):o})}resetStates(e){this.forwardLayer.resetStates(),this.backwardLayer.resetStates()}build(e){b2(this.forwardLayer.name,()=>{this.forwardLayer.build(e)}),b2(this.backwardLayer.name,()=>{this.backwardLayer.build(e)}),this.built=!0}computeMask(e,t){Array.isArray(t)&&(t=t[0]);let n;if(n=this.returnSequences?this.mergeMode==null?[t,t]:t:this.mergeMode==null?[null,null]:null,this.returnState){let e=this.forwardLayer.states.map(e=>null);return Array.isArray(n)?n.concat(e).concat(e):[n].concat(e,e)}return n}get trainableWeights(){return this.forwardLayer.trainableWeights.concat(this.backwardLayer.trainableWeights)}get nonTrainableWeights(){return this.forwardLayer.nonTrainableWeights.concat(this.backwardLayer.nonTrainableWeights)}setFastWeightInitDuringBuild(e){super.setFastWeightInitDuringBuild(e),this.forwardLayer!=null&&this.forwardLayer.setFastWeightInitDuringBuild(e),this.backwardLayer!=null&&this.backwardLayer.setFastWeightInitDuringBuild(e)}getConfig(){let e={mergeMode:this.mergeMode},t=super.getConfig();return Object.assign(e,t),e}static fromConfig(e,t){let n=_6(t.layer);if(delete t.layer,t.numConstants!=null)throw new q(`Deserialization of a Bidirectional layer with numConstants present is not supported yet.`);return t.layer=n,new e(t)}};r7.className=`Bidirectional`,v(r7);var i7=class extends Y{constructor(e){super(e),this.scale=e.scale,this.offset=e.offset?e.offset:0}getConfig(){let e={scale:this.scale,offset:this.offset},t=super.getConfig();return Object.assign(e,t),e}call(e,t){return M(()=>((e=J(e)).dtype!==`float32`&&(e=N2(e,`float32`)),k(B(e,this.scale),this.offset)))}};i7.className=`Rescaling`,v(i7);var{resizeBilinear:a7,cropAndResize:o7}=F_,s7=class extends Y{constructor(e){super(e),this.height=e.height,this.width=e.width}centerCrop(e,t,n,r,i,a,o,s){return M(()=>{let c,l=!1,u=[t/a,n/o,(r+t)/a,(i+n)/o],d=[];e.rank===3?(l=!0,c=Rh([e])):c=e;for(let e=0;e<c.shape[0];e++)d.push(u);let f=ye(d,[d.length,4]),p=uh(0,d.length,1,`int32`),m=o7(c,f,p,[r,i],`nearest`);return N2(l?J(fg(m)):m,s)})}upsize(e,t,n,r){return M(()=>N2(a7(e,[t,n]),r))}call(e,t){return M(()=>{let t=J(e),n=t.dtype,r=t.shape,i=r[r.length-3],a=r[r.length-2],o=0;i!==this.height&&(o=Math.floor((i-this.height)/2));let s=0;return a!==this.width&&(s=Math.floor((a-this.width)/2))===0&&(s=1),o>=0&&s>=0?this.centerCrop(t,o,s,this.height,this.width,i,a,n):this.upsize(e,this.height,this.width,n)})}getConfig(){let e={height:this.height,width:this.width},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){e=F4(e);let t=e.length-3,n=e.length-2;return e[t]=this.height,e[n]=this.width,e}};s7.className=`CenterCrop`,v(s7);var c7=class extends Y{constructor(e){super(e),this.numTokens=e.numTokens,this.outputMode=e.outputMode?e.outputMode:`multiHot`}getConfig(){let e={numTokens:this.numTokens,outputMode:this.outputMode},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){return(e=F4(e))==null?[this.numTokens]:(this.outputMode===`oneHot`&&e[e.length-1]!==1?e.push(this.numTokens):e[e.length-1]=this.numTokens,e)}call(e,t){return M(()=>{(e=J(e)).dtype!==`int32`&&(e=N2(e,`int32`));let n;if(t.countWeights!==void 0){if(this.outputMode!==`count`)throw new K(`countWeights is not used when outputMode !== count.
              Received countWeights=${t.countWeights}`);n=J(t.countWeights)}let r=Ff(e),i=If(e),a=sp(this.numTokens,r).bufferSync().get(0),o=cp(i,0).bufferSync().get(0);if(!(a&&o))throw new K(`Input values must be between 0 < values <= numTokens with numTokens=${this.numTokens}`);return function(e,t,n,r){let i=J(e);if(i.dtype!==`int32`&&(i=N2(i,`int32`)),t===`int`)return i;let a=i.shape;if(i.rank===0&&(i=tp(i,-1)),t===`oneHot`&&i.shape[i.shape.length-1]!==1&&(i=tp(i,-1)),i.rank>2)throw new K(`When outputMode is not int, maximum output rank is 2 Received outputMode ${t} and input shape ${a} which would result in output rank ${i.rank}.`);let o=[`multiHot`,`oneHot`].includes(t),s=i,c;if(c=r!==void 0&&t===`count`?Cf(s,r,n,o):Cf(s,[],n,o),t!==`tfIdf`)return c;if(r)return B(c,r);throw new K(`When outputMode is 'tfIdf', weights must be provided.`)}(e,this.outputMode,this.numTokens,n)})}};c7.className=`CategoryEncoding`,v(c7);var l7=new Set([`bilinear`,`nearest`]),u7=class extends Y{constructor(e){if(super(e),this.height=e.height,this.width=e.width,e.interpolation){if(l7.has(e.interpolation))this.interpolation=e.interpolation;else throw new K(`Invalid interpolation parameter: ${e.interpolation} is not implemented`)}else this.interpolation=`bilinear`;this.cropToAspectRatio=!!e.cropToAspectRatio}computeOutputShape(e){e=F4(e);let t=e[2];return[this.height,this.width,t]}getConfig(){let e={height:this.height,width:this.width,interpolation:this.interpolation,cropToAspectRatio:this.cropToAspectRatio},t=super.getConfig();return Object.assign(e,t),e}call(e,t){return M(()=>{let t=[this.height,this.width];if(this.interpolation===`bilinear`)return F_.resizeBilinear(e,t,!this.cropToAspectRatio);if(this.interpolation===`nearest`)return F_.resizeNearestNeighbor(e,t,!this.cropToAspectRatio);throw Error(`Interpolation is ${this.interpolation} but only ${[...l7]} are supported`)})}};u7.className=`Resizing`,v(u7);var d7=class{constructor(e){this.seed=e}next(){if(this.seed!==void 0)return this.seed++}};d7.className=`RandomSeed`;var f7=class extends Y{constructor(e){super(e),this.randomGenerator=new d7(e.seed)}getConfig(){let e={seed:this.randomGenerator.seed},t=super.getConfig();return Object.assign(e,t),e}};f7.className=`BaseRandomLayer`;var p7=new Set([`bilinear`,`nearest`]),m7=class extends f7{constructor(e){super(e);let{factor:t,interpolation:n=`bilinear`}=e;if(this.factor=t,Array.isArray(this.factor)&&this.factor.length===2)this.widthLower=this.factor[0],this.widthUpper=this.factor[1];else if(!Array.isArray(this.factor)&&this.factor>0)this.widthLower=-this.factor,this.widthUpper=this.factor;else throw new K(`Invalid factor: ${this.factor}. Must be positive number or tuple of 2 numbers`);if(this.widthLower<-1||this.widthUpper<-1)throw new K(`factor must have values larger than -1. Got: ${this.factor}`);if(this.widthUpper<this.widthLower)throw new K(`factor cannot have upper bound less than lower bound.
        Got upper bound: ${this.widthUpper}.
        Got lower bound: ${this.widthLower}
      `);if(n){if(p7.has(n))this.interpolation=n;else throw new K(`Invalid interpolation parameter: ${n} is not implemented`)}}getConfig(){let e={factor:this.factor,interpolation:this.interpolation},t=super.getConfig();return Object.assign(e,t),e}computeOutputShape(e){e=F4(e);let t=e[2];return[this.imgHeight,-1,t]}call(e,t){return M(()=>{let t=J(e);this.imgHeight=t.shape[t.shape.length-3];let n=t.shape[t.shape.length-2];this.widthFactor=ch([1],1+this.widthLower,1+this.widthUpper,`float32`,this.randomGenerator.next());let r=this.widthFactor.dataSync()[0]*n;r=Math.round(r);let i=[this.imgHeight,r];switch(this.interpolation){case`bilinear`:return F_.resizeBilinear(e,i);case`nearest`:return F_.resizeNearestNeighbor(e,i);default:throw Error(`Interpolation is ${this.interpolation}
          but only ${[...p7]} are supported`)}})}};m7.className=`RandomWidth`,v(m7);var h7=e({Layer:()=>Y,RNN:()=>bx,RNNCell:()=>xx,activation:()=>M7,add:()=>t9,alphaDropout:()=>aS,average:()=>n9,averagePooling1d:()=>d9,averagePooling2d:()=>m9,averagePooling3d:()=>_9,avgPool1d:()=>f9,avgPool2d:()=>h9,avgPool3d:()=>v9,avgPooling1d:()=>p9,avgPooling2d:()=>g9,avgPooling3d:()=>y9,batchNormalization:()=>c9,bidirectional:()=>L9,categoryEncoding:()=>uS,centerCrop:()=>cS,concatenate:()=>r9,conv1d:()=>C7,conv2d:()=>w7,conv2dTranspose:()=>T7,conv3d:()=>E7,conv3dTranspose:()=>D7,convLstm2d:()=>N9,convLstm2dCell:()=>P9,cropping2D:()=>k7,dense:()=>N7,depthwiseConv2d:()=>j7,dot:()=>s9,dropout:()=>P7,elu:()=>_7,embedding:()=>e9,flatten:()=>I7,gaussianDropout:()=>iS,gaussianNoise:()=>rS,globalAveragePooling1d:()=>b9,globalAveragePooling2d:()=>x9,globalMaxPool1d:()=>z9,globalMaxPool2d:()=>eS,globalMaxPooling1d:()=>S9,globalMaxPooling2d:()=>C9,gru:()=>D9,gruCell:()=>O9,input:()=>n8,inputLayer:()=>g7,layerNormalization:()=>l9,leakyReLU:()=>y7,lstm:()=>k9,lstmCell:()=>A9,masking:()=>oS,maxPool1d:()=>tS,maxPool2d:()=>nS,maxPooling1d:()=>w9,maxPooling2d:()=>T9,maxPooling3d:()=>E9,maximum:()=>i9,minimum:()=>a9,multiply:()=>o9,permute:()=>z7,prelu:()=>b7,randomWidth:()=>dS,reLU:()=>v7,repeatVector:()=>L7,rescaling:()=>sS,reshape:()=>R7,resizing:()=>lS,rnn:()=>F9,separableConv2d:()=>O7,simpleRNN:()=>j9,simpleRNNCell:()=>M9,softmax:()=>x7,spatialDropout1d:()=>F7,stackedRNNCells:()=>I9,thresholdedReLU:()=>S7,timeDistributed:()=>R9,upSampling2d:()=>A7,zeroPadding2d:()=>u9});function g7(e){return new s3(e)}function _7(e){return new P8(e)}function v7(e){return new j8(e)}function y7(e){return new M8(e)}function b7(e){return new N8(e)}function x7(e){return new I8(e)}function S7(e){return new F8(e)}function C7(e){return new px(e)}function w7(e){return new sx(e)}function T7(e){return new lx(e)}function E7(e){return new cx(e)}function D7(e){return new ux(e)}function O7(e){return new fx(e)}function k7(e){return new mx(e)}function A7(e){return new hx(e)}function j7(e){return new _x(e)}function M7(e){return new Rx(e)}function N7(e){return new Ix(e)}function P7(e){return new Px(e)}function F7(e){return new Fx(e)}function I7(e){return new Lx(e)}function L7(e){return new zx(e)}function R7(e){return new e5(e)}function z7(e){return new t5(e)}function e9(e){return new r5(e)}function t9(e){return new a5(e)}function n9(e){return new s5(e)}function r9(e){return new u5(e)}function i9(e){return new c5(e)}function a9(e){return new l5(e)}function o9(e){return new o5(e)}function s9(e){return new f5(e)}function c9(e){return new b5(e)}function l9(e){return new x5(e)}function u9(e){return new S5(e)}function d9(e){return new D5(e)}function f9(e){return d9(e)}function p9(e){return d9(e)}function m9(e){return new A5(e)}function h9(e){return m9(e)}function g9(e){return m9(e)}function _9(e){return new N5(e)}function v9(e){return _9(e)}function y9(e){return _9(e)}function b9(e){return new F5(e)}function x9(e){return new R5(e)}function S9(e){return new I5(e)}function C9(e){return new z5(e)}function w9(e){return new E5(e)}function T9(e){return new k5(e)}function E9(e){return new M5(e)}function D9(e){return new Tx(e)}function O9(e){return new wx(e)}function k9(e){return new Dx(e)}function A9(e){return new Ex(e)}function j9(e){return new Cx(e)}function M9(e){return new Sx(e)}function N9(e){return new Nx(e)}function P9(e){return new Mx(e)}function F9(e){return new bx(e)}function I9(e){return new Ox(e)}function L9(e){return new r7(e)}function R9(e){return new t7(e)}var z9=S9,eS=C9,tS=w9,nS=T9;function rS(e){return new p5(e)}function iS(e){return new m5(e)}function aS(e){return new h5(e)}function oS(e){return new n5(e)}function sS(e){return new i7(e)}function cS(e){return new s7(e)}function lS(e){return new u7(e)}function uS(e){return new c7(e)}function dS(e){return new m7(e)}var fS=e({MAPE:()=>CS,MSE:()=>ES,binaryAccuracy:()=>pS,binaryCrossentropy:()=>mS,categoricalAccuracy:()=>gS,categoricalCrossentropy:()=>_S,cosineProximity:()=>bS,mape:()=>wS,meanAbsoluteError:()=>xS,meanAbsolutePercentageError:()=>SS,meanSquaredError:()=>TS,mse:()=>DS,precision:()=>vS,r2Score:()=>OS,recall:()=>yS,sparseCategoricalAccuracy:()=>hS});function pS(e,t){return O6(e,t)}function mS(e,t){return M6(e,t)}function hS(e,t){return N6(e,t)}function gS(e,t){return k6(e,t)}function _S(e,t){return P6(e,t)}function vS(e,t){return j6(e,t)}function yS(e,t){return function(e,t){return M(()=>{let n=A6(e,t),r=function(e,t){return M(()=>E(j(wp(Of(e,1),Of(t,0))),`float32`))}(e,t),i=k(n,r);return E(kf(sp(i,0),m(n,i),0),`float32`)})}(e,t)}function bS(e,t){return T6(e,t)}function xS(e,t){return b6(e,t)}function SS(e,t){return x6(e,t)}function CS(e,t){return x6(e,t)}function wS(e,t){return x6(e,t)}function TS(e,t){return y6(e,t)}function ES(e,t){return y6(e,t)}function DS(e,t){return y6(e,t)}function OS(e,t){return function(e,t){return M(()=>{let n=e.sub(t).square().sum(),r=e.sub(e.mean()).square().sum();return H(1).sub(n.div(r))})}(e,t)}var kS=e({modelFromJSON:()=>Ib}),AS=e({l1:()=>MS,l1l2:()=>jS,l2:()=>NS});function jS(e){return new E8(e)}function MS(e){return w8(e),new E8({l1:e==null?null:e.l1,l2:0})}function NS(e){return w8(e),new E8({l2:e==null?null:e.l2,l1:0})}var PS=class extends l6{constructor(){super(...arguments),this.model=null}setModel(e){if(!(e instanceof Pb))throw Error(`model must be a LayersModel, not some other Container`);this.model=e}};function FS(e,t){return e<t}function IS(e,t){return e>t}var LS=class extends PS{constructor(e){if(super(),(e??={}).restoreBestWeights)throw new q(`restoreBestWeights = True is not implemented in EarlyStopping yet.`);this.monitor=e.monitor||`val_loss`,this.minDelta=Math.abs(e.minDelta||0),this.patience=e.patience||0,this.verbose=e.verbose||0,this.mode=e.mode||`auto`,this.baseline=e.baseline,[`auto`,`min`,`max`].indexOf(this.mode)===-1&&(console.warn(`EarlyStopping mode '${this.mode}' is invalid. Falling back to mode 'auto'.`),this.mode=`auto`),this.monitorFunc=this.mode===`min`?FS:this.mode===`max`?IS:this.monitor.indexOf(`acc`)===-1?FS:IS,this.monitorFunc===FS&&(this.minDelta*=-1)}async onTrainBegin(e){this.wait=0,this.stoppedEpoch=0,this.best=this.baseline==null?this.monitorFunc===FS?1/0:-1/0:this.baseline}async onEpochEnd(e,t){await o6(t);let n=this.getMonitorValue(t);n!=null&&(this.monitorFunc(n-this.minDelta,this.best)?(this.best=n,this.wait=0):(this.wait++,this.wait>=this.patience&&(this.stoppedEpoch=e,this.model.stopTraining=!0)))}async onTrainEnd(e){this.stoppedEpoch>0&&this.verbose&&console.log(`Epoch ${this.stoppedEpoch}: early stopping.`)}getMonitorValue(e){e??={};let t=e[this.monitor];return t??console.warn(`Metric for EarlyStopping ${this.monitor} is not available. Available metrics are: ${Object.keys(e)}`),t}},RS={earlyStopping:function(e){return new LS(e)}};A().registerFlag(`KEEP_INTERMEDIATE_TENSORS`,()=>!1,e=>{e&&console.warn(`Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.`)});var zS;{let e=zS||={};e[e.DT_INVALID=0]=`DT_INVALID`,e[e.DT_FLOAT=1]=`DT_FLOAT`,e[e.DT_DOUBLE=2]=`DT_DOUBLE`,e[e.DT_INT32=3]=`DT_INT32`,e[e.DT_UINT8=4]=`DT_UINT8`,e[e.DT_INT16=5]=`DT_INT16`,e[e.DT_INT8=6]=`DT_INT8`,e[e.DT_STRING=7]=`DT_STRING`,e[e.DT_COMPLEX64=8]=`DT_COMPLEX64`,e[e.DT_INT64=9]=`DT_INT64`,e[e.DT_BOOL=10]=`DT_BOOL`,e[e.DT_QINT8=11]=`DT_QINT8`,e[e.DT_QUINT8=12]=`DT_QUINT8`,e[e.DT_QINT32=13]=`DT_QINT32`,e[e.DT_BFLOAT16=14]=`DT_BFLOAT16`,e[e.DT_QINT16=15]=`DT_QINT16`,e[e.DT_QUINT16=16]=`DT_QUINT16`,e[e.DT_UINT16=17]=`DT_UINT16`,e[e.DT_COMPLEX128=18]=`DT_COMPLEX128`,e[e.DT_HALF=19]=`DT_HALF`,e[e.DT_RESOURCE=20]=`DT_RESOURCE`,e[e.DT_VARIANT=21]=`DT_VARIANT`,e[e.DT_UINT32=22]=`DT_UINT32`,e[e.DT_UINT64=23]=`DT_UINT64`,e[e.DT_FLOAT_REF=101]=`DT_FLOAT_REF`,e[e.DT_DOUBLE_REF=102]=`DT_DOUBLE_REF`,e[e.DT_INT32_REF=103]=`DT_INT32_REF`,e[e.DT_UINT8_REF=104]=`DT_UINT8_REF`,e[e.DT_INT16_REF=105]=`DT_INT16_REF`,e[e.DT_INT8_REF=106]=`DT_INT8_REF`,e[e.DT_STRING_REF=107]=`DT_STRING_REF`,e[e.DT_COMPLEX64_REF=108]=`DT_COMPLEX64_REF`,e[e.DT_INT64_REF=109]=`DT_INT64_REF`,e[e.DT_BOOL_REF=110]=`DT_BOOL_REF`,e[e.DT_QINT8_REF=111]=`DT_QINT8_REF`,e[e.DT_QUINT8_REF=112]=`DT_QUINT8_REF`,e[e.DT_QINT32_REF=113]=`DT_QINT32_REF`,e[e.DT_BFLOAT16_REF=114]=`DT_BFLOAT16_REF`,e[e.DT_QINT16_REF=115]=`DT_QINT16_REF`,e[e.DT_QUINT16_REF=116]=`DT_QUINT16_REF`,e[e.DT_UINT16_REF=117]=`DT_UINT16_REF`,e[e.DT_COMPLEX128_REF=118]=`DT_COMPLEX128_REF`,e[e.DT_HALF_REF=119]=`DT_HALF_REF`,e[e.DT_RESOURCE_REF=120]=`DT_RESOURCE_REF`,e[e.DT_VARIANT_REF=121]=`DT_VARIANT_REF`,e[e.DT_UINT32_REF=122]=`DT_UINT32_REF`,e[e.DT_UINT64_REF=123]=`DT_UINT64_REF`}var eC;{let e=eC||={};{let t=e.CheckpointFormatVersion||={};t[t.LEGACY=0]=`LEGACY`,t[t.V1=1]=`V1`,t[t.V2=2]=`V2`}}var tC={};function nC(e,t){tC[e]={tfOpName:e,category:`custom`,inputs:[],attrs:[],customExecutor:t}}function rC(e){return tC[e]}function iC(e){delete tC[e]}function X(e,t,n,r,i){let a=t.inputParams[e];if(a&&a.inputIndexStart!==void 0){let e=a.inputIndexStart,o=a.inputIndexEnd===0?void 0:a.inputIndexEnd===void 0?e+1:a.inputIndexEnd,s=e<0?t.inputNames.length+e:e;if(a.type===`tensor`)return aC(t.inputNames[s],n,r,i);if(a.type===`tensors`){let a=t.inputs.slice(e,o);return t.inputNames.slice(e,o).filter((e,t)=>a[t]?.op!==`NoOp`).map(e=>aC(e,n,r,i))}let c=aC(t.inputNames[s],n,r,i),l=c.dataSync();return a.type===`number`?l[0]:gc(c.shape,l)}let o=t.attrParams[e];return o&&o.value}function aC(e,t,n,r){let[i,a]=lC(e,n);if(r!=null){let e=r.getHashTableHandleByName(i);if(e!=null)return e}let o=n.currentContextIds.find(e=>!!t[cC(i,e)]);return o===void 0?void 0:t[cC(i,o)][a]}function oC(e,t,n){return t[cC(e,n.currentContextId)]}function sC(e,t){let[n,r,i]=lC(e,t);return[cC(n,t&&t.currentContextId),r,i]}function cC(e,t){return t?`${e}-${t}`:e}function lC(e,t){if(e===``)return[``,0,void 0];let n=t!=null&&t.parseNodeNameCache!=null;if(n){let n=t.parseNodeNameCache.get(e);if(n!=null)return n}let r=e.split(`:`),i;if(r.length===1)i=[e,0,void 0];else{let e=r[0],t=r.length===3?r[1]:void 0;i=[e,Number(r[r.length-1]),t]}return n&&t.parseNodeNameCache.set(e,i),i}function uC(e,t,n){let r=X(`pad`,e,t,n);if(r===`explicit`){r=X(`explicitPaddings`,e,t,n);let i=[[0,0],[0,0],[0,0],[0,0]];for(let e=0;e<4;e++)i[e][0]=r[e*2],i[e][1]=r[e*2+1];return i}return r}function dC(e){return e.kept?e:Pn(e)}var fC=e({json:()=>pC}),pC=[{tfOpName:`Add`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`AddV2`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`AddN`,category:`arithmetic`,inputs:[{start:0,end:0,name:`tensors`,type:`tensors`}]},{tfOpName:`BiasAdd`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0}]},{tfOpName:`Sub`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`RealDiv`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Div`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`DivNoNan`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`FloorDiv`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Mul`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Maximum`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Minimum`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Pow`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`SquaredDifference`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Mod`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`FloorMod`,category:`arithmetic`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]}],mC=e({json:()=>hC}),hC=[{tfOpName:`Abs`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Acos`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Asin`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Atan`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Atan2`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`y`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Ceil`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`ClipByValue`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`clipValueMin`,type:`number`},{start:2,name:`clipValueMax`,type:`number`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Complex`,category:`basic_math`,inputs:[{start:0,name:`real`,type:`tensor`},{start:1,name:`imag`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`ComplexAbs`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Cos`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Cosh`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Elu`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Exp`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Floor`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Log`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Imag`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`Tout`,name:`outputType`,type:`dtype`,notSupported:!0}]},{tfOpName:`Neg`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Real`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`Tout`,name:`outputType`,type:`dtype`,notSupported:!0}]},{tfOpName:`Prelu`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`alpha`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Relu`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Relu6`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Selu`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Sigmoid`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Sin`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Sinh`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Sqrt`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Rsqrt`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Square`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Tan`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Tanh`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Sign`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Round`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Expm1`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Log1p`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Reciprocal`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Softplus`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Asinh`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Acosh`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Atanh`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Erf`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`LeakyRelu`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`alpha`,name:`alpha`,type:`number`,defaultValue:.2},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`IsNan`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`IsFinite`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`IsInf`,category:`basic_math`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]}],gC=e({json:()=>_C}),_C=[{tfOpName:`EmptyTensorList`,category:`control`,inputs:[{start:0,name:`elementShape`,type:`shape`},{start:1,name:`maxNumElements`,type:`number`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`LoopCond`,category:`control`,inputs:[{start:0,name:`pred`,type:`tensor`}]},{tfOpName:`Switch`,category:`control`,inputs:[{start:0,name:`data`,type:`tensor`},{start:1,name:`pred`,type:`tensor`}]},{tfOpName:`Merge`,category:`control`,inputs:[{start:0,end:0,name:`tensors`,type:`tensors`}]},{tfOpName:`Enter`,category:`control`,inputs:[{start:0,name:`tensor`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`frame_name`,name:`frameName`,type:`string`},{tfName:`is_constant`,name:`isConstant`,type:`bool`}]},{tfOpName:`Exit`,category:`control`,inputs:[{start:0,name:`tensor`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`NextIteration`,category:`control`,inputs:[{start:0,name:`tensor`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`TensorArrayV3`,category:`control`,inputs:[{start:0,name:`size`,type:`number`}],attrs:[{tfName:`dtype`,name:`dtype`,type:`dtype`},{tfName:`element_shape`,name:`elementShape`,type:`shape`},{tfName:`dynamic_size`,name:`dynamicSize`,type:`bool`},{tfName:`clear_after_read`,name:`clearAfterRead`,type:`bool`},{tfName:`identical_element_shapes`,name:`identicalElementShapes`,type:`bool`},{tfName:`tensor_array_name`,name:`name`,type:`string`}]},{tfOpName:`TensorArrayWriteV3`,category:`control`,inputs:[{start:0,name:`tensorArrayId`,type:`tensor`},{start:1,name:`index`,type:`number`},{start:2,name:`tensor`,type:`tensor`},{start:3,name:`flowIn`,type:`number`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`TensorArrayReadV3`,category:`control`,inputs:[{start:0,name:`tensorArrayId`,type:`tensor`},{start:1,name:`index`,type:`number`},{start:2,name:`flowIn`,type:`number`}],attrs:[{tfName:`dtype`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`TensorArrayGatherV3`,category:`control`,inputs:[{start:0,name:`tensorArrayId`,type:`tensor`},{start:1,name:`indices`,type:`number[]`},{start:2,name:`flowIn`,type:`number`}],attrs:[{tfName:`dtype`,name:`dtype`,type:`dtype`},{tfName:`element_shape`,name:`elementShape`,type:`shape`}]},{tfOpName:`TensorArrayScatterV3`,category:`control`,inputs:[{start:0,name:`tensorArrayId`,type:`tensor`},{start:1,name:`indices`,type:`number[]`},{start:2,name:`tensor`,type:`tensor`},{start:3,name:`flowIn`,type:`number`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`}]},{tfOpName:`TensorArrayConcatV3`,category:`control`,inputs:[{start:0,name:`tensorArrayId`,type:`tensor`},{start:1,name:`flowIn`,type:`number`}],attrs:[{tfName:`dtype`,name:`dtype`,type:`dtype`},{tfName:`element_shape_except0`,name:`elementShapeExcept0`,type:`shape`,notSupported:!0}]},{tfOpName:`TensorArraySplitV3`,category:`control`,inputs:[{start:0,name:`tensorArrayId`,type:`tensor`},{start:1,name:`tensor`,type:`tensor`},{start:2,name:`lengths`,type:`number[]`},{start:3,name:`flowIn`,type:`number`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`}]},{tfOpName:`TensorArraySizeV3`,category:`control`,inputs:[{start:0,name:`tensorArrayId`,type:`tensor`},{start:1,name:`flowIn`,type:`number`}]},{tfOpName:`TensorArrayCloseV3`,category:`control`,inputs:[{start:0,name:`tensorArrayId`,type:`tensor`}]},{tfOpName:`StatelessIf`,category:`control`,inputs:[{start:0,name:`cond`,type:`tensor`},{start:1,end:0,name:`args`,type:`tensors`}],attrs:[{tfName:`then_branch`,name:`thenBranch`,type:`func`},{tfName:`else_branch`,name:`elseBranch`,type:`func`}]},{tfOpName:`If`,category:`control`,inputs:[{start:0,name:`cond`,type:`tensor`},{start:1,end:0,name:`args`,type:`tensors`}],attrs:[{tfName:`then_branch`,name:`thenBranch`,type:`func`},{tfName:`else_branch`,name:`elseBranch`,type:`func`}]},{tfOpName:`StatelessWhile`,category:`control`,inputs:[{start:0,end:0,name:`args`,type:`tensors`}],attrs:[{tfName:`cond`,name:`cond`,type:`func`},{tfName:`body`,name:`body`,type:`func`}]},{tfOpName:`While`,category:`control`,inputs:[{start:0,end:0,name:`args`,type:`tensors`}],attrs:[{tfName:`cond`,name:`cond`,type:`func`},{tfName:`body`,name:`body`,type:`func`}]},{tfOpName:`TensorListScatter`,category:`control`,inputs:[{start:0,name:`tensor`,type:`tensor`},{start:1,name:`indices`,type:`number[]`},{start:2,name:`elementShape`,type:`shape`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListScatterV2`,category:`control`,inputs:[{start:0,name:`tensor`,type:`tensor`},{start:1,name:`indices`,type:`number[]`},{start:2,name:`elementShape`,type:`shape`},{start:3,name:`numElements`,type:`number`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListGather`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`},{start:1,name:`indices`,type:`number[]`},{start:2,name:`elementShape`,type:`shape`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListGetItem`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`},{start:1,name:`index`,type:`number`},{start:2,name:`elementShape`,type:`shape`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListSetItem`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`},{start:1,name:`index`,type:`number`},{start:2,name:`tensor`,type:`tensor`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListReserve`,category:`control`,inputs:[{start:0,name:`elementShape`,type:`shape`},{start:1,name:`numElements`,type:`number`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListFromTensor`,category:`control`,inputs:[{start:0,name:`tensor`,type:`tensor`},{start:1,name:`elementShape`,type:`shape`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListStack`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`},{start:1,name:`elementShape`,type:`shape`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`},{tfName:`num_elements`,name:`numElements`,type:`dtype`}]},{tfOpName:`TensorListSplit`,category:`control`,inputs:[{start:0,name:`tensor`,type:`tensor`},{start:1,name:`elementShape`,type:`shape`},{start:2,name:`lengths`,type:`number[]`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListConcat`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`}],attrs:[{tfName:`element_shape`,name:`elementShape`,type:`shape`},{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListConcatV2`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`}],attrs:[{tfName:`element_shape`,name:`elementShape`,type:`shape`},{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListPopBack`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`},{start:1,name:`elementShape`,type:`shape`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListPushBack`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`},{start:1,name:`tensor`,type:`tensor`}],attrs:[{tfName:`element_dtype`,name:`elementDType`,type:`dtype`}]},{tfOpName:`TensorListLength`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`}]},{tfOpName:`TensorListResize`,category:`control`,inputs:[{start:0,name:`tensorListId`,type:`tensor`},{start:1,name:`size`,type:`number`}]}],vC=e({json:()=>yC}),yC=[{tfOpName:`AvgPool`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0},{tfName:`ksize`,name:`kernelSize`,type:`number[]`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`MaxPool`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0},{tfName:`ksize`,name:`kernelSize`,type:`number[]`},{tfName:`explicit_paddings`,name:`explicitPaddings`,type:`number[]`,defaultValue:[],notSupported:!0},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`MaxPoolWithArgmax`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`ksize`,name:`kernelSize`,type:`number[]`},{tfName:`include_batch_in_index`,name:`includeBatchInIndex`,type:`bool`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`AvgPool3D`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0},{tfName:`ksize`,name:`kernelSize`,type:`number[]`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`MaxPool3D`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0},{tfName:`ksize`,name:`kernelSize`,type:`number[]`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Conv1D`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`filter`,type:`tensor`}],attrs:[{tfName:`stride`,name:`stride`,type:`number`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,defaultValue:`NWC`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`dilation`,name:`dilation`,type:`number`,defaultValue:1}]},{tfOpName:`Conv2D`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`filter`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`useCudnnOnGpu`,name:`useCudnnOnGpu`,type:`bool`},{tfName:`data_format`,name:`dataFormat`,type:`string`,defaultValue:`NHWC`},{tfName:`explicit_paddings`,name:`explicitPaddings`,type:`number[]`,defaultValue:[]},{tfName:`dilations`,name:`dilations`,type:`number[]`}]},{tfOpName:`_FusedConv2D`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`filter`,type:`tensor`},{start:2,end:0,name:`args`,type:`tensors`}],attrs:[{tfName:`num_args`,name:`numArgs`,type:`number`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`explicit_paddings`,name:`explicitPaddings`,type:`number[]`,defaultValue:[]},{tfName:`use_cudnn_on_gpu`,name:`useCudnnOnGpu`,type:`bool`,defaultValue:!0},{tfName:`data_format`,name:`dataFormat`,type:`string`,defaultValue:`NHWC`},{tfName:`dilations`,name:`dilations`,type:`number[]`,defaultValue:[1,1,1,1]},{tfName:`fused_ops`,name:`fusedOps`,type:`string[]`,defaultValue:[]},{tfName:`epsilon`,name:`epsilon`,type:`number`,defaultValue:1e-4},{tfName:`leakyrelu_alpha`,name:`leakyreluAlpha`,type:`number`,defaultValue:.2}]},{tfOpName:`Conv2DBackpropInput`,category:`convolution`,inputs:[{start:2,name:`x`,type:`tensor`},{start:1,name:`filter`,type:`tensor`},{start:0,name:`outputShape`,type:`number[]`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0},{tfName:`explicit_paddings`,name:`explicitPaddings`,type:`number[]`,defaultValue:[]},{tfName:`dilations`,name:`dilations`,type:`number[]`,notSupported:!0}]},{tfOpName:`DepthwiseConv2d`,category:`convolution`,inputs:[{start:0,name:`input`,type:`tensor`},{start:1,name:`filter`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,defaultValue:`NHWC`},{tfName:`explicit_paddings`,name:`explicitPaddings`,type:`number[]`,defaultValue:[]},{tfName:`dilations`,name:`dilations`,type:`number[]`}]},{tfOpName:`DepthwiseConv2dNative`,category:`convolution`,inputs:[{start:0,name:`input`,type:`tensor`},{start:1,name:`filter`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,defaultValue:`NHWC`},{tfName:`explicit_paddings`,name:`explicitPaddings`,type:`number[]`,defaultValue:[]},{tfName:`dilations`,name:`dilations`,type:`number[]`}]},{tfOpName:`FusedDepthwiseConv2dNative`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`filter`,type:`tensor`},{start:2,end:0,name:`args`,type:`tensors`}],attrs:[{tfName:`num_args`,name:`numArgs`,type:`number`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,defaultValue:`NHWC`},{tfName:`dilations`,name:`dilations`,type:`number[]`,defaultValue:[1,1,1,1]},{tfName:`fused_ops`,name:`fusedOps`,type:`string[]`,defaultValue:[]},{tfName:`explicit_paddings`,name:`explicitPaddings`,type:`number[]`,defaultValue:[]}]},{tfOpName:`Conv3D`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`filter`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`},{tfName:`data_format`,name:`dataFormat`,type:`string`,defaultValue:`NHWC`},{tfName:`dilations`,name:`dilations`,type:`number[]`}]},{tfOpName:`Dilation2D`,category:`convolution`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`filter`,type:`tensor`}],attrs:[{tfName:`strides`,name:`strides`,type:`number[]`},{tfName:`rates`,name:`dilations`,type:`number[]`},{tfName:`padding`,name:`pad`,type:`string`}]}],bC=e({json:()=>xC}),xC=[{tfOpName:`Fill`,category:`creation`,inputs:[{start:0,name:`shape`,type:`number[]`},{start:1,name:`value`,type:`number`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`}]},{tfOpName:`LinSpace`,category:`creation`,inputs:[{start:0,name:`start`,type:`number`},{start:1,name:`stop`,type:`number`},{start:2,name:`num`,type:`number`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`OneHot`,category:`creation`,inputs:[{start:0,name:`indices`,type:`tensor`},{start:1,name:`depth`,type:`number`},{start:2,name:`onValue`,type:`number`,defaultValue:1},{start:3,name:`offValue`,type:`number`,defaultValue:0}],attrs:[{tfName:`axis`,name:`axis`,type:`number`,notSupported:!0},{tfName:`T`,name:`dtype`,type:`dtype`}]},{tfOpName:`Ones`,category:`creation`,inputs:[{start:0,name:`shape`,type:`number[]`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`}]},{tfOpName:`OnesLike`,category:`creation`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`dtype`,name:`dtype`,type:`dtype`}]},{tfOpName:`RandomStandardNormal`,category:`creation`,inputs:[{start:0,name:`shape`,type:`number[]`}],attrs:[{tfName:`seed`,name:`seed`,type:`number`,defaultValue:0},{tfName:`seed2`,name:`seed2`,type:`number`,defaultValue:0,notSupported:!0},{tfName:`dtype`,name:`dtype`,type:`dtype`},{tfName:`T`,name:`T`,type:`number`,notSupported:!0}]},{tfOpName:`RandomUniform`,category:`creation`,inputs:[{start:0,name:`shape`,type:`number[]`}],attrs:[{tfName:`minval`,name:`minval`,type:`number`,defaultValue:0},{tfName:`maxval`,name:`maxval`,type:`number`,defaultValue:1},{tfName:`dtype`,name:`dtype`,type:`dtype`},{tfName:`seed`,name:`seed`,type:`number`,defaultValue:0},{tfName:`seed2`,name:`seed2`,type:`number`,defaultValue:0,notSupported:!0},{tfName:`T`,name:`T`,type:`number`,notSupported:!0}]},{tfOpName:`RandomUniformInt`,category:`creation`,inputs:[{start:0,name:`shape`,type:`number[]`}],attrs:[{tfName:`minval`,name:`minval`,type:`number`},{tfName:`maxval`,name:`maxval`,type:`number`},{tfName:`seed`,name:`seed`,type:`number`,defaultValue:0},{tfName:`seed2`,name:`seed2`,type:`number`,defaultValue:0,notSupported:!0}]},{tfOpName:`Range`,category:`creation`,inputs:[{start:0,name:`start`,type:`number`},{start:1,name:`stop`,type:`number`},{start:2,name:`step`,type:`number`,defaultValue:0}],attrs:[{tfName:`Tidx`,name:`dtype`,type:`dtype`}]},{tfOpName:`TruncatedNormal`,category:`creation`,inputs:[{start:0,name:`shape`,type:`number[]`}],attrs:[{tfName:`means`,name:`mean`,type:`number`,defaultValue:0},{tfName:`stddev`,name:`stdDev`,type:`number`,defaultValue:1},{tfName:`seed`,name:`seed`,type:`number`},{tfName:`seed2`,name:`seed2`,type:`number`,defaultValue:0,notSupported:!0},{tfName:`dtype`,name:`dtype`,type:`dtype`},{tfName:`T`,name:`T`,type:`number`,notSupported:!0}]},{tfOpName:`Zeros`,category:`creation`,inputs:[{start:0,name:`shape`,type:`number[]`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`}]},{tfOpName:`ZerosLike`,category:`creation`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`}]},{tfOpName:`Multinomial`,category:`creation`,inputs:[{start:0,name:`logits`,type:`tensor`},{start:1,name:`numSamples`,type:`number`}],attrs:[{tfName:`seed`,name:`seed`,type:`number`},{tfName:`seed2`,name:`seed2`,type:`number`},{tfName:`T`,name:`dtype`,type:`dtype`},{tfName:`output_dtype`,name:`output_dtype`,type:`dtype`}]}],SC=e({json:()=>CC}),CC=[{tfOpName:`NonMaxSuppressionV2`,category:`dynamic`,inputs:[{start:0,name:`boxes`,type:`tensor`},{start:1,name:`scores`,type:`tensor`},{start:2,name:`maxOutputSize`,type:`number`},{start:3,name:`iouThreshold`,type:`number`}]},{tfOpName:`NonMaxSuppressionV3`,category:`dynamic`,inputs:[{start:0,name:`boxes`,type:`tensor`},{start:1,name:`scores`,type:`tensor`},{start:2,name:`maxOutputSize`,type:`number`},{start:3,name:`iouThreshold`,type:`number`},{start:4,name:`scoreThreshold`,type:`number`}]},{tfOpName:`NonMaxSuppressionV4`,category:`dynamic`,inputs:[{start:0,name:`boxes`,type:`tensor`},{start:1,name:`scores`,type:`tensor`},{start:2,name:`maxOutputSize`,type:`number`},{start:3,name:`iouThreshold`,type:`number`},{start:4,name:`scoreThreshold`,type:`number`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0},{tfName:`T_threshold`,name:`threshold`,type:`dtype`,notSupported:!0},{tfName:`pad_to_max_output_size`,name:`padToMaxOutputSize`,type:`bool`}]},{tfOpName:`NonMaxSuppressionV5`,category:`dynamic`,inputs:[{start:0,name:`boxes`,type:`tensor`},{start:1,name:`scores`,type:`tensor`},{start:2,name:`maxOutputSize`,type:`number`},{start:3,name:`iouThreshold`,type:`number`},{start:4,name:`scoreThreshold`,type:`number`},{start:5,name:`softNmsSigma`,type:`number`}]},{tfOpName:`Where`,category:`dynamic`,inputs:[{start:0,name:`condition`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`ListDiff`,category:`dynamic`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`y`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]}],wC=e({json:()=>TC}),TC=[{tfOpName:`LowerBound`,category:`evaluation`,inputs:[{start:0,name:`sortedSequence`,type:`tensor`},{start:1,name:`values`,type:`tensor`}]},{tfOpName:`TopKV2`,category:`evaluation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`k`,type:`number`}],attrs:[{tfName:`sorted`,name:`sorted`,type:`bool`}]},{tfOpName:`UpperBound`,category:`evaluation`,inputs:[{start:0,name:`sortedSequence`,type:`tensor`},{start:1,name:`values`,type:`tensor`}]},{tfOpName:`Unique`,category:`evaluation`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`UniqueV2`,category:`evaluation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number`}]}],EC=e({json:()=>DC}),DC=[{tfOpName:`PlaceholderWithDefault`,category:`graph`,inputs:[{start:0,name:`default`,type:`tensor`}],attrs:[{tfName:`shape`,name:`shape`,type:`shape`},{tfName:`dtype`,name:`dtype`,type:`dtype`}]},{tfOpName:`Placeholder`,category:`graph`,attrs:[{tfName:`shape`,name:`shape`,type:`shape`},{tfName:`dtype`,name:`dtype`,type:`dtype`}]},{tfOpName:`Const`,category:`graph`},{tfOpName:`Identity`,category:`graph`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`IdentityN`,category:`graph`,inputs:[{start:0,end:0,name:`x`,type:`tensors`}]},{tfOpName:`Snapshot`,category:`graph`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`Rank`,category:`graph`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`Size`,category:`graph`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`Shape`,category:`graph`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`ShapeN`,category:`graph`,inputs:[{start:0,end:0,name:`x`,type:`tensors`}]},{tfOpName:`Print`,category:`graph`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`data`,type:`tensors`}],attrs:[{tfName:`message`,name:`message`,type:`string`},{tfName:`first_n`,name:`firstN`,type:`number`,notSupported:!0},{tfName:`summarize`,name:`summarize`,type:`number`,defaultValue:3}]},{tfOpName:`NoOp`,category:`graph`,inputs:[]},{tfOpName:`StopGradient`,category:`graph`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`FakeQuantWithMinMaxVars`,category:`graph`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`min`,name:`min`,type:`number`},{tfName:`max`,name:`max`,type:`number`}]}],OC=e({json:()=>kC}),kC=[{tfOpName:`HashTable`,category:`hash_table`,inputs:[],attrs:[{tfName:`shared_name`,name:`sharedName`,type:`string`},{tfName:`use_node_name_sharing`,name:`useNodeNameSharing`,type:`bool`},{tfName:`key_dtype`,name:`keyDType`,type:`dtype`},{tfName:`value_dtype`,name:`valueDType`,type:`dtype`}]},{tfOpName:`HashTableV2`,category:`hash_table`,inputs:[],attrs:[{tfName:`shared_name`,name:`sharedName`,type:`string`},{tfName:`use_node_name_sharing`,name:`useNodeNameSharing`,type:`bool`},{tfName:`key_dtype`,name:`keyDType`,type:`dtype`},{tfName:`value_dtype`,name:`valueDType`,type:`dtype`}]},{tfOpName:`LookupTableImport`,category:`hash_table`,inputs:[{start:0,name:`tableHandle`,type:`tensor`},{start:1,name:`keys`,type:`tensor`},{start:2,name:`values`,type:`tensor`}],attrs:[{tfName:`Tin`,name:`tIn`,type:`dtype`,notSupported:!0},{tfName:`Tout`,name:`tOut`,type:`dtype`,notSupported:!0}]},{tfOpName:`LookupTableImportV2`,category:`hash_table`,inputs:[{start:0,name:`tableHandle`,type:`tensor`},{start:1,name:`keys`,type:`tensor`},{start:2,name:`values`,type:`tensor`}],attrs:[{tfName:`Tin`,name:`tIn`,type:`dtype`,notSupported:!0},{tfName:`Tout`,name:`tOut`,type:`dtype`,notSupported:!0}]},{tfOpName:`LookupTableFind`,category:`hash_table`,inputs:[{start:0,name:`tableHandle`,type:`tensor`},{start:1,name:`keys`,type:`tensor`},{start:2,name:`defaultValue`,type:`tensor`}],attrs:[{tfName:`Tin`,name:`tIn`,type:`dtype`,notSupported:!0},{tfName:`Tout`,name:`tOut`,type:`dtype`,notSupported:!0}]},{tfOpName:`LookupTableFindV2`,category:`hash_table`,inputs:[{start:0,name:`tableHandle`,type:`tensor`},{start:1,name:`keys`,type:`tensor`},{start:2,name:`defaultValue`,type:`tensor`}],attrs:[{tfName:`Tin`,name:`tIn`,type:`dtype`,notSupported:!0},{tfName:`Tout`,name:`tOut`,type:`dtype`,notSupported:!0}]},{tfOpName:`LookupTableSize`,category:`hash_table`,inputs:[{start:0,name:`tableHandle`,type:`tensor`}]},{tfOpName:`LookupTableSizeV2`,category:`hash_table`,inputs:[{start:0,name:`tableHandle`,type:`tensor`}]},{tfOpName:`InitializeTable`,category:`hash_table`,inputs:[{start:0,name:`tableHandle`,type:`tensor`},{start:1,name:`keys`,type:`tensor`},{start:2,name:`values`,type:`tensor`}]},{tfOpName:`InitializeTableV2`,category:`hash_table`,inputs:[{start:0,name:`tableHandle`,type:`tensor`},{start:1,name:`keys`,type:`tensor`},{start:2,name:`values`,type:`tensor`}]}],AC=e({json:()=>jC}),jC=[{tfOpName:`ResizeBilinear`,category:`image`,inputs:[{start:0,name:`images`,type:`tensor`},{start:1,name:`size`,type:`number[]`}],attrs:[{tfName:`align_corners`,name:`alignCorners`,type:`bool`},{tfName:`half_pixel_centers`,name:`halfPixelCenters`,type:`bool`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`ResizeNearestNeighbor`,category:`image`,inputs:[{start:0,name:`images`,type:`tensor`},{start:1,name:`size`,type:`number[]`}],attrs:[{tfName:`align_corners`,name:`alignCorners`,type:`bool`},{tfName:`half_pixel_centers`,name:`halfPixelCenters`,type:`bool`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`CropAndResize`,category:`image`,inputs:[{start:0,name:`image`,type:`tensor`},{start:1,name:`boxes`,type:`tensor`},{start:2,name:`boxInd`,type:`tensor`},{start:3,name:`cropSize`,type:`number[]`}],attrs:[{tfName:`method`,name:`method`,type:`string`},{tfName:`extrapolation_value`,name:`extrapolationValue`,type:`number`}]},{tfOpName:`ImageProjectiveTransformV3`,category:`image`,inputs:[{start:0,name:`images`,type:`tensor`},{start:1,name:`transforms`,type:`tensor`},{start:2,name:`outputShape`,type:`number[]`},{start:3,name:`fillValue`,type:`number`}],attrs:[{tfName:`interpolation`,name:`interpolation`,type:`string`},{tfName:`fill_mode`,name:`fillMode`,type:`string`}]}],MC=e({json:()=>NC}),NC=[{tfOpName:`Equal`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`NotEqual`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Greater`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`GreaterEqual`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Less`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`LessEqual`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`LogicalAnd`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`LogicalNot`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`LogicalOr`,category:`logical`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Select`,category:`logical`,inputs:[{start:0,name:`condition`,type:`tensor`},{start:1,name:`a`,type:`tensor`},{start:2,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`SelectV2`,category:`logical`,inputs:[{start:0,name:`condition`,type:`tensor`},{start:1,name:`a`,type:`tensor`},{start:2,name:`b`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`BitwiseAnd`,category:`logical`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`y`,type:`tensor`}]}],PC=e({json:()=>FC}),FC=[{tfOpName:`_FusedMatMul`,category:`matrices`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`},{start:2,end:0,name:`args`,type:`tensors`}],attrs:[{tfName:`num_args`,name:`numArgs`,type:`number`},{tfName:`fused_ops`,name:`fusedOps`,type:`string[]`,defaultValue:[]},{tfName:`epsilon`,name:`epsilon`,type:`number`,defaultValue:1e-4},{tfName:`transpose_a`,name:`transposeA`,type:`bool`,defaultValue:!1},{tfName:`transpose_b`,name:`transposeB`,type:`bool`,defaultValue:!1},{tfName:`leakyrelu_alpha`,name:`leakyreluAlpha`,type:`number`,defaultValue:.2},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`MatMul`,category:`matrices`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`transpose_a`,name:`transposeA`,type:`bool`,defaultValue:!1},{tfName:`transpose_b`,name:`transposeB`,type:`bool`,defaultValue:!1},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`BatchMatMul`,category:`matrices`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`adj_x`,name:`transposeA`,type:`bool`,defaultValue:!1},{tfName:`adj_y`,name:`transposeB`,type:`bool`,defaultValue:!1},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`BatchMatMulV2`,category:`matrices`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`b`,type:`tensor`}],attrs:[{tfName:`adj_x`,name:`transposeA`,type:`bool`,defaultValue:!1},{tfName:`adj_y`,name:`transposeB`,type:`bool`,defaultValue:!1},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Transpose`,category:`matrices`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`perm`,type:`number[]`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Einsum`,category:`matrices`,inputs:[{start:0,end:0,name:`tensors`,type:`tensors`}],attrs:[{tfName:`equation`,name:`equation`,type:`string`},{tfName:`N`,name:`n`,type:`number`,defaultValue:2},{tfName:`T`,name:`dtype`,type:`dtype`}]},{tfOpName:`MatrixBandPart`,category:`matrices`,inputs:[{start:0,name:`a`,type:`tensor`},{start:1,name:`numLower`,type:`tensor`},{start:1,name:`numUpper`,type:`tensor`}]}],IC=e({json:()=>LC}),LC=[{tfOpName:`EuclideanNorm`,category:`normalization`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}],attrs:[{tfName:`keep_dims`,name:`keepDims`,type:`bool`,defaultValue:!1}]},{tfOpName:`FusedBatchNorm`,category:`normalization`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`scale`,type:`tensor`},{start:2,name:`offset`,type:`tensor`},{start:3,name:`mean`,type:`tensor`},{start:4,name:`variance`,type:`tensor`}],attrs:[{tfName:`epsilon`,name:`epsilon`,type:`number`,defaultValue:.001},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0}]},{tfOpName:`FusedBatchNormV2`,category:`normalization`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`scale`,type:`tensor`},{start:2,name:`offset`,type:`tensor`},{start:3,name:`mean`,type:`tensor`},{start:4,name:`variance`,type:`tensor`}],attrs:[{tfName:`epsilon`,name:`epsilon`,type:`number`,defaultValue:.001},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0}]},{tfOpName:`FusedBatchNormV3`,category:`normalization`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`scale`,type:`tensor`},{start:2,name:`offset`,type:`tensor`},{start:3,name:`mean`,type:`tensor`},{start:4,name:`variance`,type:`tensor`}],attrs:[{tfName:`epsilon`,name:`epsilon`,type:`number`,defaultValue:.001},{tfName:`data_format`,name:`dataFormat`,type:`string`,notSupported:!0}]},{tfOpName:`LRN`,category:`normalization`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`depth_radius`,name:`radius`,type:`number`,defaultValue:5},{tfName:`bias`,name:`bias`,type:`number`,defaultValue:1},{tfName:`alpha`,name:`alpha`,type:`number`,defaultValue:1},{tfName:`beta`,name:`beta`,type:`number`,defaultValue:.5}]},{tfOpName:`Softmax`,category:`normalization`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`LogSoftmax`,category:`normalization`,inputs:[{start:0,name:`x`,type:`tensor`}]}],RC=e({json:()=>zC}),zC=[{tfOpName:`Bincount`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`size`,type:`number`},{start:2,name:`weights`,type:`tensor`}]},{tfOpName:`DenseBincount`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`size`,type:`number`},{start:2,name:`weights`,type:`tensor`}],attrs:[{tfName:`binary_output`,name:`binaryOutput`,type:`bool`}]},{tfOpName:`Max`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}],attrs:[{tfName:`keep_dims`,name:`keepDims`,type:`bool`}]},{tfOpName:`Mean`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}],attrs:[{tfName:`keep_dims`,name:`keepDims`,type:`bool`}]},{tfOpName:`Min`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}],attrs:[{tfName:`keep_dims`,name:`keepDims`,type:`bool`}]},{tfOpName:`Sum`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}],attrs:[{tfName:`keep_dims`,name:`keepDims`,type:`bool`}]},{tfOpName:`All`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}],attrs:[{tfName:`keep_dims`,name:`keepDims`,type:`bool`}]},{tfOpName:`Any`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}],attrs:[{tfName:`keep_dims`,name:`keepDims`,type:`bool`}]},{tfOpName:`ArgMax`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number`}]},{tfOpName:`ArgMin`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number`}]},{tfOpName:`Prod`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}],attrs:[{tfName:`keep_dims`,name:`keepDims`,type:`bool`},{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`Cumprod`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number`}],attrs:[{tfName:`exclusive`,name:`exclusive`,type:`bool`},{tfName:`reverse`,name:`reverse`,type:`bool`}]},{tfOpName:`Cumsum`,category:`reduction`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number`}],attrs:[{tfName:`exclusive`,name:`exclusive`,type:`bool`},{tfName:`reverse`,name:`reverse`,type:`bool`}]}],ew=e({json:()=>tw}),tw=[{tfOpName:`ConcatV2`,category:`slice_join`,inputs:[{start:0,end:-1,name:`tensors`,type:`tensors`},{start:-1,name:`axis`,type:`number`}],attrs:[{tfName:`N`,name:`n`,type:`number`,defaultValue:2}]},{tfOpName:`Concat`,category:`slice_join`,inputs:[{start:1,end:0,name:`tensors`,type:`tensors`},{start:0,name:`axis`,type:`number`}],attrs:[{tfName:`N`,name:`n`,type:`number`,defaultValue:2}]},{tfOpName:`GatherV2`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`indices`,type:`tensor`},{start:2,name:`axis`,type:`number`,defaultValue:0}],attrs:[{tfName:`batch_dims`,name:`batchDims`,type:`number`,defaultValue:0}]},{tfOpName:`Gather`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`indices`,type:`tensor`}],attrs:[{tfName:`validate_indices`,name:`validateIndices`,type:`bool`,notSupported:!0}]},{tfOpName:`Reverse`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`dims`,type:`bool[]`}]},{tfOpName:`ReverseV2`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number[]`}]},{tfOpName:`Slice`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`begin`,type:`number[]`},{start:2,name:`size`,type:`number[]`}]},{tfOpName:`StridedSlice`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`begin`,type:`number[]`},{start:2,name:`end`,type:`number[]`},{start:3,name:`strides`,type:`number[]`}],attrs:[{tfName:`begin_mask`,name:`beginMask`,type:`number`,defaultValue:0},{tfName:`end_mask`,name:`endMask`,type:`number`,defaultValue:0},{tfName:`new_axis_mask`,name:`newAxisMask`,type:`number`,defaultValue:0},{tfName:`ellipsis_mask`,name:`ellipsisMask`,type:`number`,defaultValue:0},{tfName:`shrink_axis_mask`,name:`shrinkAxisMask`,type:`number`,defaultValue:0}]},{tfOpName:`Pack`,category:`slice_join`,inputs:[{start:0,end:0,name:`tensors`,type:`tensors`}],attrs:[{tfName:`axis`,name:`axis`,type:`number`,defaultValue:0}]},{tfOpName:`Unpack`,category:`slice_join`,inputs:[{start:0,name:`tensor`,type:`tensor`}],attrs:[{tfName:`axis`,name:`axis`,type:`number`,defaultValue:0},{tfName:`num`,name:`num`,type:`number`,defaultValue:0,notSupported:!0}]},{tfOpName:`Tile`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`reps`,type:`number[]`}]},{tfOpName:`Split`,category:`slice_join`,inputs:[{start:0,name:`axis`,type:`number`,defaultValue:0},{start:1,name:`x`,type:`tensor`}],attrs:[{tfName:`num_split`,name:`numOrSizeSplits`,type:`number`,defaultValue:1}]},{tfOpName:`SplitV`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`numOrSizeSplits`,type:`number[]`},{start:2,name:`axis`,type:`number`,defaultValue:0}]},{tfOpName:`ScatterNd`,category:`slice_join`,inputs:[{start:0,name:`indices`,type:`tensor`},{start:1,name:`values`,type:`tensor`},{start:2,name:`shape`,type:`number[]`}]},{tfOpName:`GatherNd`,category:`slice_join`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`indices`,type:`tensor`}]},{tfOpName:`SparseToDense`,category:`slice_join`,inputs:[{start:0,name:`sparseIndices`,type:`tensor`},{start:1,name:`outputShape`,type:`number[]`},{start:2,name:`sparseValues`,type:`tensor`},{start:3,name:`defaultValue`,type:`tensor`}],attrs:[{tfName:`validate_indices`,name:`validateIndices`,type:`bool`,defaultValue:!1,notSupported:!0}]},{tfOpName:`TensorScatterUpdate`,category:`slice_join`,inputs:[{start:0,name:`tensor`,type:`tensor`},{start:1,name:`indices`,type:`tensor`},{start:2,name:`values`,type:`tensor`}]}],nw=e({json:()=>rw}),rw=[{tfOpName:`SparseFillEmptyRows`,category:`sparse`,inputs:[{start:0,name:`indices`,type:`tensor`},{start:1,name:`values`,type:`tensor`},{start:2,name:`denseShape`,type:`tensor`},{start:3,name:`defaultValue`,type:`tensor`}]},{tfOpName:`SparseReshape`,category:`sparse`,inputs:[{start:0,name:`inputIndices`,type:`tensor`},{start:1,name:`inputShape`,type:`tensor`},{start:2,name:`newShape`,type:`tensor`}],attrs:[{tfName:`T`,name:`dtype`,type:`dtype`,notSupported:!0}]},{tfOpName:`SparseSegmentMean`,category:`sparse`,inputs:[{start:0,name:`data`,type:`tensor`},{start:1,name:`indices`,type:`tensor`},{start:2,name:`segmentIds`,type:`tensor`}]},{tfOpName:`SparseSegmentSum`,category:`sparse`,inputs:[{start:0,name:`data`,type:`tensor`},{start:1,name:`indices`,type:`tensor`},{start:2,name:`segmentIds`,type:`tensor`}]}],iw=e({json:()=>aw}),aw=[{tfOpName:`FFT`,category:`spectral`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`IFFT`,category:`spectral`,inputs:[{start:0,name:`x`,type:`tensor`}]},{tfOpName:`RFFT`,category:`spectral`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`fft_length`,type:`number`,notSupported:!0}]},{tfOpName:`IRFFT`,category:`spectral`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`fft_length`,type:`number`,notSupported:!0}]}],ow=e({json:()=>sw}),sw=[{tfOpName:`StaticRegexReplace`,category:`string`,inputs:[{start:0,name:`input`,type:`tensor`}],attrs:[{tfName:`pattern`,name:`pattern`,type:`string`},{tfName:`rewrite`,name:`rewrite`,type:`string`},{tfName:`replace_global`,name:`replaceGlobal`,type:`bool`}]},{tfOpName:`StringNGrams`,category:`string`,inputs:[{start:0,name:`data`,type:`tensor`},{start:1,name:`dataSplits`,type:`tensor`}],attrs:[{tfName:`separator`,name:`separator`,type:`string`},{tfName:`ngram_widths`,name:`nGramWidths`,type:`number[]`},{tfName:`left_pad`,name:`leftPad`,type:`string`},{tfName:`right_pad`,name:`rightPad`,type:`string`},{tfName:`pad_width`,name:`padWidth`,type:`number`},{tfName:`preserve_short_sequences`,name:`preserveShortSequences`,type:`bool`}],outputs:[`ngrams`,`ngrams_splits`]},{tfOpName:`StringSplit`,category:`string`,inputs:[{start:0,name:`input`,type:`tensor`},{start:1,name:`delimiter`,type:`tensor`}],attrs:[{tfName:`skip_empty`,name:`skipEmpty`,type:`bool`}],outputs:[`indices`,`values`,`shape`]},{tfOpName:`StringToHashBucketFast`,category:`string`,inputs:[{start:0,name:`input`,type:`tensor`}],attrs:[{tfName:`num_buckets`,name:`numBuckets`,type:`number`}]}],cw=e({json:()=>lw}),lw=[{tfOpName:`Cast`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`SrcT`,name:`sdtype`,type:`dtype`,notSupported:!0},{tfName:`DstT`,name:`dtype`,type:`dtype`}]},{tfOpName:`ExpandDims`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`axis`,type:`number`}]},{tfOpName:`MirrorPad`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`padding`,type:`number[]`}],attrs:[{tfName:`mode`,name:`mode`,type:`string`}]},{tfOpName:`Pad`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`padding`,type:`number[]`}],attrs:[{tfName:`constant_value`,name:`constantValue`,type:`number`,defaultValue:0}]},{tfOpName:`PadV2`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`padding`,type:`number[]`},{start:2,name:`constantValue`,type:`number`,defaultValue:0}]},{tfOpName:`Reshape`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`shape`,type:`number[]`}]},{tfOpName:`EnsureShape`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`shape`,type:`number[]`}]},{tfOpName:`Squeeze`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`axis`,tfDeprecatedName:`squeeze_dims`,name:`axis`,type:`number[]`}]},{tfOpName:`SpaceToBatchND`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`blockShape`,type:`number[]`},{start:2,name:`paddings`,type:`number[]`}]},{tfOpName:`BatchToSpaceND`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`blockShape`,type:`number[]`},{start:2,name:`crops`,type:`number[]`}]},{tfOpName:`DepthToSpace`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`}],attrs:[{tfName:`block_size`,name:`blockSize`,type:`number`},{tfName:`data_format`,name:`dataFormat`,type:`string`}]},{tfOpName:`BroadcastTo`,category:`transformation`,inputs:[{start:0,name:`x`,type:`tensor`},{start:1,name:`shape`,type:`number[]`}],attrs:[]},{tfOpName:`BroadcastArgs`,category:`transformation`,inputs:[{start:0,name:`s0`,type:`tensor`},{start:1,name:`s1`,type:`tensor`}],attrs:[]}],uw=class{static get Instance(){return this._instance||=new this}constructor(){let e=[fC,mC,gC,vC,bC,SC,wC,EC,OC,AC,MC,PC,IC,RC,ew,nw,iw,ow,cw],t=[].concat(...e.map(e=>e.json));this.opMappers=t.reduce((e,t)=>(e[t.tfOpName]=t,e),{})}transformGraph(e,t={}){let n=e.node,r=[],i=[],a=[],o=n.reduce((e,t)=>(e[t.name]=this.mapNode(t),t.op.startsWith(`Placeholder`)?r.push(e[t.name]):t.op===`Const`?i.push(e[t.name]):(t.input==null||t.input.length===0)&&a.push(e[t.name]),e),{}),s=[],c=[],l={},u={};t!=null&&(l=this.mapSignatureEntries(t.inputs),u=this.mapSignatureEntries(t.outputs));let d=Object.keys(o);d.forEach(e=>{let t=o[e];t.inputNames.forEach((e,n)=>{let[r,,i]=sC(e),a=o[r];if(a.outputs!=null){let e=a.outputs.indexOf(i);if(e!==-1){let i=`${r}:${e}`;t.inputNames[n]=i}}t.inputs.push(a),a.children.push(t)})}),Object.keys(u).length===0?d.forEach(e=>{let t=o[e];t.children.length===0&&c.push(t)}):Object.keys(u).forEach(e=>{let[t]=sC(e),n=o[t];n!=null&&(n.signatureKey=u[e],c.push(n))}),Object.keys(l).length>0?Object.keys(l).forEach(e=>{let[t]=sC(e),n=o[t];n&&(n.signatureKey=l[e],s.push(n))}):s=r;let f={};e.library!=null&&e.library.function!=null&&(f=e.library.function.reduce((e,t)=>(e[t.signature.name]=this.mapFunction(t),e),{}));let p={nodes:o,inputs:s,outputs:c,weights:i,placeholders:r,signature:t,functions:f};return a.length>0&&(p.initNodes=a),p}mapSignatureEntries(e){return Object.keys(e||{}).reduce((t,n)=>(t[e[n].name]=n,t),{})}mapNode(e){let t=rC(e.op)||this.opMappers[e.op]||{};e.attr??={};let n={name:e.name,op:e.op,category:t.category,inputNames:(e.input||[]).map(e=>e.startsWith(`^`)?e.slice(1):e),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:e.attr,outputs:t.outputs};return t.inputs!=null&&(n.inputParams=t.inputs.reduce((e,t)=>(e[t.name]={type:t.type,inputIndexStart:t.start,inputIndexEnd:t.end},e),{})),t.attrs!=null&&(n.attrParams=t.attrs.reduce((t,n)=>{let r=n.type,i;switch(n.type){case`string`:(i=fw(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=fw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`string[]`:(i=Sw(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=Sw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`number`:(i=mw(e.attr,n.tfName,n.defaultValue||0))===void 0&&n.tfDeprecatedName&&(i=mw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`number[]`:(i=xw(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=xw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`bool`:(i=pw(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=pw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`bool[]`:(i=ww(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=ww(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`shape`:(i=bw(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=bw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`shape[]`:(i=Cw(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=Cw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`dtype`:(i=_w(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=_w(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`dtype[]`:(i=vw(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=vw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`func`:(i=gw(e.attr,n.tfName,n.defaultValue))===void 0&&n.tfDeprecatedName&&(i=gw(e.attr,n.tfDeprecatedName,n.defaultValue));break;case`tensor`:case`tensors`:break;default:throw Error(`Unsupported param type: ${n.type} for op: ${e.op}`)}return t[n.name]={value:i,type:r},t},{})),n}mapFunction(e){let t=e.nodeDef,n=[],r=[],i={};t!=null&&(i=t.reduce((e,t)=>(e[t.name]=this.mapNode(t),t.op===`Const`&&r.push(e[t.name]),e),{}));let a=[],o=[];e.signature.inputArg.forEach(e=>{let[t]=sC(e.name),n={name:t,op:`Placeholder`,inputs:[],inputNames:[],category:`graph`,inputParams:{},attrParams:{dtype:{value:hw(e.type),type:`dtype`}},children:[]};n.signatureKey=e.name,a.push(n),i[t]=n}),Object.keys(i).forEach(e=>{let t=i[e];t.inputNames.forEach((e,n)=>{let[r,,a]=sC(e),o=i[r];if(o.outputs!=null){let e=o.outputs.indexOf(a);if(e!==-1){let i=`${r}:${e}`;t.inputNames[n]=i}}t.inputs.push(o),o.children.push(t)})});let s=e.ret;e.signature.outputArg.forEach(e=>{let[t,n]=sC(s[e.name]),r=i[t];r!=null&&(r.defaultOutput=n,o.push(r))});let c=this.mapArgsToSignature(e);return{nodes:i,inputs:a,outputs:o,weights:r,placeholders:n,signature:c}}mapArgsToSignature(e){return{methodName:e.signature.name,inputs:e.signature.inputArg.reduce((e,t)=>(e[t.name]=this.mapArgToTensorInfo(t),e),{}),outputs:e.signature.outputArg.reduce((t,n)=>(t[n.name]=this.mapArgToTensorInfo(n,e.ret),t),{})}}mapArgToTensorInfo(e,t){let n=e.name;return t!=null&&(n=t[n]),{name:n,dtype:e.type}}};function dw(e,t){let n=Array.isArray(e)?String.fromCharCode.apply(null,e):function(e){let t=A().global;if(t.atob!==void 0)return t.atob(e);if(typeof Buffer<`u`)return new Buffer(e,`base64`).toString();throw Error(`Unable to decode base64 in this environment. Missing built-in atob() or Buffer()`)}(e);return t?n:n.toLowerCase()}function fw(e,t,n,r=!1){let i=e[t];return i==null?n:dw(i.s,r)}function pw(e,t,n){let r=e[t];return r?r.b:n}function mw(e,t,n){let r=e[t]||{},i=r.i==null?r.f==null?n:r.f:r.i;return typeof i==`number`?i:parseInt(i,10)}function hw(e){switch(typeof e==`string`&&(e=zS[e]),e){case zS.DT_FLOAT:case zS.DT_HALF:return`float32`;case zS.DT_INT32:case zS.DT_INT64:case zS.DT_INT8:case zS.DT_UINT8:return`int32`;case zS.DT_BOOL:return`bool`;case zS.DT_DOUBLE:return`float32`;case zS.DT_STRING:return`string`;case zS.DT_COMPLEX64:case zS.DT_COMPLEX128:return`complex64`;default:return null}}function gw(e,t,n){let r=e[t];return r&&r.func?r.func.name:n}function _w(e,t,n){let r=e[t];return r&&r.type?hw(r.type):n}function vw(e,t,n){let r=e[t];return r&&r.list&&r.list.type?r.list.type.map(e=>hw(e)):n}function yw(e){if(!e.unknownRank)return e.dim==null?[]:e.dim.map(e=>typeof e.size==`number`?e.size:parseInt(e.size,10))}function bw(e,t,n){let r=e[t];return r&&r.shape?yw(r.shape):n}function xw(e,t,n){let r=e[t];return r?((r.list.f&&r.list.f.length?r.list.f:r.list.i)||[]).map(e=>typeof e==`number`?e:parseInt(e,10)):n}function Sw(e,t,n,r=!1){let i=e[t];return i&&i.list&&i.list.s?i.list.s.map(e=>dw(e,r)):n}function Cw(e,t,n){let r=e[t];return r&&r.list&&r.list.shape?r.list.shape.map(e=>yw(e)):n}function ww(e,t,n){let r=e[t];return r&&r.list&&r.list.b?r.list.b:n}var Tw=class{constructor(e,t,n){this.node=e,this.tensorMap=t,this.context=n,this.inputs=[],this.attrs={},this.inputs=e.inputNames.map(e=>this.getInput(e)),e.rawAttrs!=null&&(this.attrs=Object.keys(e.rawAttrs).reduce((e,t)=>(e[t]=this.getAttr(t),e),{}))}getInput(e){return aC(e,this.tensorMap,this.context)}getAttr(e,t){let n=this.node.rawAttrs[e];if(n.tensor!=null)return aC(e,this.tensorMap,this.context);if(n.i!=null||n.f!=null)return mw(this.node.rawAttrs,e,t);if(n.s!=null)return fw(this.node.rawAttrs,e,t);if(n.b!=null)return pw(this.node.rawAttrs,e,t);if(n.shape!=null)return bw(this.node.rawAttrs,e,t);if(n.type!=null)return _w(this.node.rawAttrs,e,t);if(n.list!=null){if(n.list.i!=null||n.list.f!=null)return xw(this.node.rawAttrs,e,t);if(n.list.s!=null)return Sw(this.node.rawAttrs,e,t);if(n.list.shape!=null)return Cw(this.node.rawAttrs,e,t);if(n.list.b!=null)return ww(this.node.rawAttrs,e,t);if(n.list.type!=null)return vw(this.node.rawAttrs,e,t)}return t}},Ew=e({OP_SCOPE_SUFFIX:()=>kr,abs:()=>On,acos:()=>yd,acosh:()=>bd,add:()=>k,addN:()=>xd,all:()=>Sd,any:()=>Cd,argMax:()=>wd,argMin:()=>Td,asin:()=>Ed,asinh:()=>Dd,atan:()=>Od,atan2:()=>kd,atanh:()=>Ad,avgPool:()=>jd,avgPool3d:()=>Md,basicLSTMCell:()=>Id,batchNorm:()=>Rd,batchNorm2d:()=>zd,batchNorm3d:()=>ef,batchNorm4d:()=>tf,batchToSpaceND:()=>Ld,bincount:()=>nf,bitwiseAnd:()=>rf,booleanMaskAsync:()=>_g,broadcastArgs:()=>af,broadcastTo:()=>Au,buffer:()=>In,cast:()=>E,ceil:()=>of,clipByValue:()=>sf,clone:()=>Pn,complex:()=>Or,concat:()=>Nd,concat1d:()=>cf,concat2d:()=>lf,concat3d:()=>uf,concat4d:()=>df,conv1d:()=>pf,conv2d:()=>ff,conv2dTranspose:()=>hf,conv3d:()=>gf,conv3dTranspose:()=>vf,cos:()=>yf,cosh:()=>bf,cosineWindow:()=>wg,cumprod:()=>xf,cumsum:()=>Sf,denseBincount:()=>Cf,depthToSpace:()=>wf,depthwiseConv2d:()=>Tf,diag:()=>Ef,dilation2d:()=>Df,div:()=>m,divNoNan:()=>Af,dot:()=>jf,dropout:()=>Sg,einsum:()=>Mf,elu:()=>ln,enclosingPowerOfTwo:()=>Cg,ensureShape:()=>Nf,equal:()=>Of,erf:()=>Pf,euclideanNorm:()=>zf,exp:()=>ep,expandDims:()=>tp,expm1:()=>np,eye:()=>ip,fft:()=>jh,fill:()=>hn,floor:()=>ap,floorDiv:()=>jn,fused:()=>Mg,gather:()=>op,gatherND:()=>xg,greater:()=>sp,greaterEqual:()=>cp,ifft:()=>Mh,imag:()=>lp,image:()=>F_,inTopKAsync:()=>Tg,irfft:()=>Nh,isFinite:()=>up,isInf:()=>dp,isNaN:()=>fp,leakyRelu:()=>Fi,less:()=>pp,lessEqual:()=>mp,linalg:()=>I_,linspace:()=>hp,localResponseNormalization:()=>gp,log:()=>_p,log1p:()=>vp,logSigmoid:()=>xp,logSoftmax:()=>Sp,logSumExp:()=>Cp,logicalAnd:()=>wp,logicalNot:()=>Tp,logicalOr:()=>Ep,logicalXor:()=>Dp,losses:()=>L_,lowerBound:()=>Ap,matMul:()=>W,max:()=>Ff,maxPool:()=>jp,maxPool3d:()=>Mp,maxPoolWithArgmax:()=>Np,maximum:()=>yl,mean:()=>Pp,meshgrid:()=>Ip,min:()=>If,minimum:()=>Lp,mirrorPad:()=>Rp,mod:()=>zp,moments:()=>em,movingAverage:()=>vg,mul:()=>B,multiRNNCell:()=>tm,multinomial:()=>nm,neg:()=>yp,norm:()=>Rf,notEqual:()=>rm,oneHot:()=>im,ones:()=>Fp,onesLike:()=>am,op:()=>g,outerProduct:()=>om,pad:()=>sm,pad1d:()=>cm,pad2d:()=>lm,pad3d:()=>um,pad4d:()=>dm,pool:()=>pm,pow:()=>nn,prelu:()=>Mu,print:()=>Nn,prod:()=>mm,raggedGather:()=>hm,raggedRange:()=>gm,raggedTensorToTensor:()=>_m,rand:()=>vm,randomGamma:()=>ah,randomNormal:()=>oh,randomStandardNormal:()=>sh,randomUniform:()=>ch,randomUniformInt:()=>lh,range:()=>uh,real:()=>dh,reciprocal:()=>fh,relu:()=>Dr,relu6:()=>ee,reshape:()=>I,reverse:()=>ph,reverse1d:()=>mh,reverse2d:()=>hh,reverse3d:()=>gh,reverse4d:()=>_h,rfft:()=>Fh,round:()=>vh,rsqrt:()=>yh,scalar:()=>H,scatterND:()=>yg,searchSorted:()=>kp,selu:()=>bh,separableConv2d:()=>xh,setdiff1dAsync:()=>Sh,sigmoid:()=>gn,sign:()=>Ch,signal:()=>P_,sin:()=>wh,sinh:()=>Th,slice:()=>Pd,slice1d:()=>Eh,slice2d:()=>Dh,slice3d:()=>Oh,slice4d:()=>kh,softmax:()=>Ah,softplus:()=>bp,spaceToBatchND:()=>fm,sparse:()=>R_,sparseToDense:()=>bg,spectral:()=>N_,split:()=>Ph,sqrt:()=>en,square:()=>u,squaredDifference:()=>Ih,squeeze:()=>Lh,stack:()=>Rh,step:()=>zt,stridedSlice:()=>zh,string:()=>z_,sub:()=>P,sum:()=>j,tan:()=>eg,tanh:()=>Fd,tensor:()=>ye,tensor1d:()=>tg,tensor2d:()=>ng,tensor3d:()=>rg,tensor4d:()=>ig,tensor5d:()=>ag,tensor6d:()=>og,tensorScatterUpdate:()=>sg,tile:()=>rp,topk:()=>cg,transpose:()=>G,truncatedNormal:()=>lg,unique:()=>ug,unsortedSegmentSum:()=>dg,unstack:()=>fg,upperBound:()=>pg,variable:()=>mg,where:()=>kf,whereAsync:()=>gg,zeros:()=>Ru,zerosLike:()=>un}),Dw=(e,t,n,r=Ew)=>{switch(e.op){case`BiasAdd`:case`AddV2`:case`Add`:return[r.add(X(`a`,e,t,n),X(`b`,e,t,n))];case`AddN`:return[r.addN(X(`tensors`,e,t,n))];case`FloorMod`:case`Mod`:return[r.mod(X(`a`,e,t,n),X(`b`,e,t,n))];case`Mul`:return[r.mul(X(`a`,e,t,n),X(`b`,e,t,n))];case`RealDiv`:case`Div`:return[r.div(X(`a`,e,t,n),X(`b`,e,t,n))];case`DivNoNan`:return[r.divNoNan(X(`a`,e,t,n),X(`b`,e,t,n))];case`FloorDiv`:return[r.floorDiv(X(`a`,e,t,n),X(`b`,e,t,n))];case`Sub`:return[r.sub(X(`a`,e,t,n),X(`b`,e,t,n))];case`Minimum`:return[r.minimum(X(`a`,e,t,n),X(`b`,e,t,n))];case`Maximum`:return[r.maximum(X(`a`,e,t,n),X(`b`,e,t,n))];case`Pow`:return[r.pow(X(`a`,e,t,n),X(`b`,e,t,n))];case`SquaredDifference`:return[r.squaredDifference(X(`a`,e,t,n),X(`b`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}},Ow=(e,t,n,r=Ew)=>{switch(e.op){case`Abs`:case`ComplexAbs`:return[r.abs(X(`x`,e,t,n))];case`Acos`:return[r.acos(X(`x`,e,t,n))];case`Acosh`:return[r.acosh(X(`x`,e,t,n))];case`Asin`:return[r.asin(X(`x`,e,t,n))];case`Asinh`:return[r.asinh(X(`x`,e,t,n))];case`Atan`:return[r.atan(X(`x`,e,t,n))];case`Atan2`:return[r.atan2(X(`x`,e,t,n),X(`y`,e,t,n))];case`Atanh`:return[r.atanh(X(`x`,e,t,n))];case`Ceil`:return[r.ceil(X(`x`,e,t,n))];case`Complex`:return[r.complex(X(`real`,e,t,n),X(`imag`,e,t,n))];case`Cos`:return[r.cos(X(`x`,e,t,n))];case`Cosh`:return[r.cosh(X(`x`,e,t,n))];case`Elu`:return[r.elu(X(`x`,e,t,n))];case`Erf`:return[r.erf(X(`x`,e,t,n))];case`Exp`:return[r.exp(X(`x`,e,t,n))];case`Expm1`:return[r.expm1(X(`x`,e,t,n))];case`Floor`:return[r.floor(X(`x`,e,t,n))];case`Log`:return[r.log(X(`x`,e,t,n))];case`Log1p`:return[r.log1p(X(`x`,e,t,n))];case`Imag`:return[r.imag(X(`x`,e,t,n))];case`Neg`:return[r.neg(X(`x`,e,t,n))];case`Reciprocal`:return[r.reciprocal(X(`x`,e,t,n))];case`Real`:return[r.real(X(`x`,e,t,n))];case`Relu`:return[r.relu(X(`x`,e,t,n))];case`Round`:return[r.round(X(`x`,e,t,n))];case`Selu`:return[r.selu(X(`x`,e,t,n))];case`Sigmoid`:return[r.sigmoid(X(`x`,e,t,n))];case`Sin`:return[r.sin(X(`x`,e,t,n))];case`Sign`:return[r.sign(X(`x`,e,t,n))];case`Sinh`:return[r.sinh(X(`x`,e,t,n))];case`Softplus`:return[r.softplus(X(`x`,e,t,n))];case`Sqrt`:return[r.sqrt(X(`x`,e,t,n))];case`Square`:return[r.square(X(`x`,e,t,n))];case`Tanh`:return[r.tanh(X(`x`,e,t,n))];case`Tan`:return[r.tan(X(`x`,e,t,n))];case`ClipByValue`:return[r.clipByValue(X(`x`,e,t,n),X(`clipValueMin`,e,t,n),X(`clipValueMax`,e,t,n))];case`Relu6`:return[r.relu6(X(`x`,e,t,n))];case`Rsqrt`:return[r.rsqrt(aC(e.inputNames[0],t,n))];case`LeakyRelu`:return[r.leakyRelu(X(`x`,e,t,n),X(`alpha`,e,t,n))];case`Prelu`:return[r.prelu(X(`x`,e,t,n),X(`alpha`,e,t,n))];case`IsNan`:return[r.isNaN(aC(e.inputNames[0],t,n))];case`IsInf`:return[r.isInf(aC(e.inputNames[0],t,n))];case`IsFinite`:return[r.isFinite(aC(e.inputNames[0],t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}};function kw(e,t,n=``){if(typeof e!=`number`&&typeof t!=`number`){O(e.length===t.length,()=>n+` Shapes ${e} and ${t} must match`);for(let r=0;r<e.length;r++){let i=e[r],a=t[r];O(i<0||a<0||i===a,()=>n+` Shapes ${e} and ${t} must match`)}}}function Aw(e){return!(typeof e==`number`||e.some(e=>e<0))}function jw(e,t,n){let r=Mw(e,n),i=!Aw(r);if(i&&t.length===0)throw Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${r}`);if(i&&t.forEach(e=>{r=Mw(e.shape,r)}),!Aw(r))throw Error(`Non-fully-defined elementShape: ${r}`);return r}function Mw(e,t){if(typeof e==`number`)return t;if(typeof t==`number`)return e;if(e.length!==t.length)throw Error(`Incompatible ranks during merge: ${e} vs. ${t}`);let n=[];for(let r=0;r<e.length;++r){let i=e[r],a=t[r];if(i>=0&&a>=0&&i!==a)throw Error(`Incompatible shape during merge: ${e} vs. ${t}`);n[r]=i>=0?i:a}return n}var Nw=class{constructor(e,t,n,r,i,a,o){this.name=e,this.dtype=t,this.maxSize=n,this.elementShape=r,this.identicalElementShapes=i,this.dynamicSize=a,this.clearAfterRead=o,this.tensors=[],this.closed_=!1,this.idTensor=H(0),mr(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(e){this.tensors.forEach(t=>{e!=null&&e.has(t.tensor.id)||t.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(e){if(this.closed_)throw Error(`TensorArray ${this.name} has already been closed.`);if(e<0||e>=this.size())throw Error(`Tried to read from index ${e}, but array size is: ${this.size()}`);let t=this.tensors[e];if(t.cleared)throw Error(`TensorArray ${this.name}: Could not read index ${e} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(t.cleared=!0),t.read=!0,t.tensor}readMany(e){return e.map(e=>this.read(e))}write(e,t){if(this.closed_)throw Error(`TensorArray ${this.name} has already been closed.`);if(e<0||!this.dynamicSize&&e>=this.maxSize)throw Error(`Tried to write to index ${e}, but array is not resizeable and size is: ${this.maxSize}`);let n=this.tensors[e]||{};if(t.dtype!==this.dtype)throw Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e},
          because the value dtype is ${t.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=t.shape),kw(this.elementShape,t.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${e}.`),n.read)throw Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been read.`);if(n.written)throw Error(`TensorArray ${this.name}: Could not write to TensorArray index ${e}, because it has already been written.`);n.tensor=t,mr(t),n.written=!0,this.tensors[e]=n}writeMany(e,t){if(e.length!==t.length)throw Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${e.length} is not the same as tensors size: ${t.length}.`);e.forEach((e,n)=>this.write(e,t[n]))}gather(e,t){if(t&&t!==this.dtype)throw Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${t}`);if(e)e=e.slice(0,this.size());else{e=[];for(let t=0;t<this.size();t++)e.push(t)}if(e.length===0)return ye([],[0].concat(this.elementShape));let n=this.readMany(e);return kw(this.elementShape,n[0].shape,`TensorArray shape mismatch: `),Rh(n,0)}concat(e){if(e&&e!==this.dtype)throw Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${e}`);if(this.size()===0)return ye([],[0].concat(this.elementShape));let t=[];for(let e=0;e<this.size();e++)t.push(e);let n=this.readMany(t);return kw(this.elementShape,n[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${n[0].shape})`),Nd(n,0)}scatter(e,t){if(t.dtype!==this.dtype)throw Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);if(e.length!==t.shape[0])throw Error(`Expected len(indices) == tensor.shape[0], but saw: ${e.length} vs. ${t.shape[0]}`);let n=Math.max(...e);if(!this.dynamicSize&&n>=this.maxSize)throw Error(`Max index must be < array size (${n}  vs. ${this.maxSize})`);this.writeMany(e,fg(t,0))}split(e,t){if(t.dtype!==this.dtype)throw Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${t.dtype}`);let n=0,r=e.map(e=>n+=e);if(n!==t.shape[0])throw Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${n}, and tensor's shape is: ${t.shape}`);if(!this.dynamicSize&&e.length!==this.maxSize)throw Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${e.length}), and the TensorArray is not marked as dynamically resizeable`);let i=n===0?0:t.size/n,a=[];M(()=>{t=I(t,[1,n,i]);for(let n=0;n<e.length;++n){let o=[0,n===0?0:r[n-1],0],s=[1,e[n],i];a[n]=I(Pd(t,o,s),this.elementShape)}return a});let o=[];for(let t=0;t<e.length;t++)o[t]=t;this.writeMany(o,a)}},Pw=class e{get id(){return this.idTensor.id}constructor(e,t,n,r=-1){this.tensors=e,this.elementShape=t,this.elementDtype=n,e?.forEach(e=>{if(n!==e.dtype)throw Error(`Invalid data types; op elements ${n}, but list elements ${e.dtype}`);kw(t,e.shape,`TensorList shape mismatch: `),mr(e)}),this.idTensor=H(0),this.maxNumElements=r,mr(this.idTensor)}copy(){return new e([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(e){this.tensors.forEach(t=>{e!=null&&e.has(t.id)||t.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(e,t,n=-1){if(t!==this.elementDtype)throw Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(n!==-1&&this.tensors.length!==n)throw Error(`Operation expected a list with ${n} elements but got a list with ${this.tensors.length} elements.`);kw(e,this.elementShape,`TensorList shape mismatch: `);let r=jw(this.elementShape,this.tensors,e);return M(()=>Rh(this.tensors.map(e=>I(e,r)),0))}popBack(e,t){if(t!==this.elementDtype)throw Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);if(this.size()===0)throw Error(`Trying to pop from an empty list.`);let n=jw(this.elementShape,this.tensors,e),r=this.tensors.pop();return r.kept=!1,kw(r.shape,e,`TensorList shape mismatch: `),I(r,n)}pushBack(e){if(e.dtype!==this.elementDtype)throw Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(kw(e.shape,this.elementShape,`TensorList shape mismatch: `),this.maxNumElements===this.size())throw Error(`Trying to push element into a full list.`);mr(e),this.tensors.push(e)}resize(t){if(t<0)throw Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let n=new e([],this.elementShape,this.elementDtype,this.maxNumElements);n.tensors.length=t;for(let e=0;e<Math.min(this.tensors.length,t);++e)n.tensors[e]=this.tensors[e];return n}getItem(e,t,n){if(n!==this.elementDtype)throw Error(`Invalid data types; op elements ${n}, but list elements ${this.elementDtype}`);if(e<0||e>this.tensors.length)throw Error(`Trying to access element ${e} in a list with ${this.tensors.length} elements.`);if(this.tensors[e]==null)throw Error(`element at index ${e} is null.`);kw(this.tensors[e].shape,t,`TensorList shape mismatch: `);let r=jw(this.elementShape,this.tensors,t);return I(this.tensors[e],r)}setItem(e,t){if(t.dtype!==this.elementDtype)throw Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(e<0||this.maxNumElements!==-1&&e>=this.maxNumElements)throw Error(`Trying to set element ${e} in a list with max ${this.maxNumElements} elements.`);kw(this.elementShape,t.shape,`TensorList shape mismatch: `),mr(t),this.tensors[e]!=null&&(this.tensors[e].kept=!1),this.tensors[e]=t}gather(e,t,n){if(t!==this.elementDtype)throw Error(`Invalid data types; op elements ${t}, but list elements ${this.elementDtype}`);kw(this.elementShape,n,`TensorList shape mismatch: `),e=e.slice(0,this.size());let r=jw(this.elementShape,this.tensors,n);return e.length===0?ye([],[0].concat(r)):M(()=>Rh(e.map(e=>I(this.tensors[e],r)),0))}concat(e,t){if(e&&e!==this.elementDtype)throw Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${e}`);kw(this.elementShape,t,`TensorList shape mismatch: `);let n=jw(this.elementShape,this.tensors,t);return this.size()===0?ye([],[0].concat(n)):M(()=>Nd(this.tensors.map(e=>I(e,n)),0))}};function Fw(e,t,n){let r=e.dtype;if(e.shape.length<1)throw Error(`Tensor must be at least a vector, but saw shape: ${e.shape}`);if(e.dtype!==n)throw Error(`Invalid data types; op elements ${e.dtype}, but list elements ${n}`);return kw(e.shape.slice(1),t,`TensorList shape mismatch: `),new Pw(fg(e),t,r)}function Iw(e,t,n,r){return new Pw([],e,t,r)}function Lw(e,t,n,r){if(t.length!==e.shape[0])throw Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let i=Math.max(...t);if(r!=null&&r!==-1&&i>=r)throw Error(`Max index must be < array size (${i}  vs. ${r})`);let a=new Pw([],n,e.dtype,r),o=fg(e,0);return t.forEach((e,t)=>{a.setItem(e,o[t])}),a}function Rw(e,t,n){let r=0,i=t.map(e=>r+=e);if(r!==e.shape[0])throw Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${r}, and tensor's shape is: ${e.shape}`);let a=Mw(e.shape.slice(1),n),o=r===0?0:e.size/r,s=M(()=>{let n=[];e=I(e,[1,r,o]);for(let r=0;r<t.length;++r){let s=[0,r===0?0:i[r-1],0],c=[1,t[r],o];n[r]=I(Pd(e,s,c),a)}return e.dispose(),n}),c=new Pw([],n,e.dtype,t.length);for(let e=0;e<s.length;e++)c.setItem(e,s[e]);return c}var zw=async(e,t,n)=>{switch(e.op){case`If`:case`StatelessIf`:{let r=X(`thenBranch`,e,t,n),i=X(`elseBranch`,e,t,n),a=X(`cond`,e,t,n),o=X(`args`,e,t,n);return(await a.data())[0]?n.functionMap[r].executeFunctionAsync(o,n.tensorArrayMap,n.tensorListMap):n.functionMap[i].executeFunctionAsync(o,n.tensorArrayMap,n.tensorListMap)}case`While`:case`StatelessWhile`:{let r=X(`body`,e,t,n),i=X(`cond`,e,t,n),a=X(`args`,e,t,n),o=await n.functionMap[i].executeFunctionAsync(a,n.tensorArrayMap,n.tensorListMap),s=a.map(e=>e.id),c=await o[0].data();o.forEach(e=>{!e.kept&&s.indexOf(e.id)===-1&&e.dispose()});let l=a;for(;c[0];){let e=l;l=await n.functionMap[r].executeFunctionAsync(l,n.tensorArrayMap,n.tensorListMap);let t=l.map(e=>e.id);e.forEach(e=>{!e.kept&&s.indexOf(e.id)===-1&&t.indexOf(e.id)===-1&&e.dispose()});let a=await n.functionMap[i].executeFunctionAsync(l,n.tensorArrayMap,n.tensorListMap);c=await a[0].data(),a.forEach(e=>{!e.kept&&s.indexOf(e.id)===-1&&t.indexOf(e.id)===-1&&e.dispose()})}return l}case`LoopCond`:return[dC(X(`pred`,e,t,n))];case`Switch`:{let r=X(`pred`,e,t,n),i=X(`data`,e,t,n);return i.kept||(i=dC(i)),(await r.data())[0]?[void 0,i]:[i,void 0]}case`Merge`:{let r=e.inputNames.find(e=>aC(e,t,n)!==void 0);return r?[dC(aC(r,t,n))]:void 0}case`Enter`:{let r=X(`frameName`,e,t,n),i=X(`tensor`,e,t,n);return n.enterFrame(r),[dC(i)]}case`Exit`:{let r=X(`tensor`,e,t,n);return n.exitFrame(),[dC(r)]}case`NextIteration`:{let r=X(`tensor`,e,t,n);return n.nextIteration(),[dC(r)]}case`TensorArrayV3`:{let r=X(`size`,e,t,n),i=X(`dtype`,e,t,n),a=X(`elementShape`,e,t,n),o=X(`dynamicSize`,e,t,n),s=X(`clearAfterRead`,e,t,n),c=X(`identicalElementShapes`,e,t,n),l=new Nw(X(`name`,e,t,n),i,r,a,c,o,s);return n.addTensorArray(l),[l.idTensor,H(1)]}case`TensorArrayWriteV3`:{let r=X(`tensorArrayId`,e,t,n),i=X(`index`,e,t,n),a=X(`tensor`,e,t,n),o=n.getTensorArray(r.id);return o.write(i,a),[o.idTensor]}case`TensorArrayReadV3`:{let r=X(`tensorArrayId`,e,t,n),i=X(`index`,e,t,n);return[n.getTensorArray(r.id).read(i)]}case`TensorArrayGatherV3`:{let r=X(`tensorArrayId`,e,t,n),i=X(`indices`,e,t,n),a=X(`dtype`,e,t,n);return[n.getTensorArray(r.id).gather(i,a)]}case`TensorArrayScatterV3`:{let r=X(`tensorArrayId`,e,t,n),i=X(`indices`,e,t,n),a=X(`tensor`,e,t,n),o=n.getTensorArray(r.id);return o.scatter(i,a),[o.idTensor]}case`TensorArrayConcatV3`:{let r=X(`tensorArrayId`,e,t,n),i=n.getTensorArray(r.id),a=X(`dtype`,e,t,n);return[i.concat(a)]}case`TensorArraySplitV3`:{let r=X(`tensorArrayId`,e,t,n),i=X(`tensor`,e,t,n),a=X(`lengths`,e,t,n),o=n.getTensorArray(r.id);return o.split(a,i),[o.idTensor]}case`TensorArraySizeV3`:{let r=X(`tensorArrayId`,e,t,n),i=n.getTensorArray(r.id);return[H(i.size(),`int32`)]}case`TensorArrayCloseV3`:{let r=X(`tensorArrayId`,e,t,n),i=n.getTensorArray(r.id);return i.clearAndClose(),[i.idTensor]}case`TensorListSetItem`:{let r=X(`tensorListId`,e,t,n),i=X(`index`,e,t,n),a=X(`tensor`,e,t,n),o=n.getTensorList(r.id);return o.setItem(i,a),[o.idTensor]}case`TensorListGetItem`:{let r=X(`tensorListId`,e,t,n),i=X(`index`,e,t,n),a=X(`elementShape`,e,t,n),o=X(`elementDType`,e,t,n);return[n.getTensorList(r.id).getItem(i,a,o)]}case`TensorListScatterV2`:case`TensorListScatter`:{let r=X(`indices`,e,t,n),i=Lw(X(`tensor`,e,t,n),r,X(`elementShape`,e,t,n),X(`numElements`,e,t,n));return n.addTensorList(i),[i.idTensor]}case`TensorListReserve`:case`EmptyTensorList`:{let r=X(`elementShape`,e,t,n),i=X(`elementDType`,e,t,n),a;a=e.op===`TensorListReserve`?`numElements`:`maxNumElements`;let o=X(a,e,t,n),s=Iw(r,i,o,e.op===`TensorListReserve`?-1:o);return n.addTensorList(s),[s.idTensor]}case`TensorListGather`:{let r=X(`tensorListId`,e,t,n),i=X(`indices`,e,t,n),a=X(`elementShape`,e,t,n),o=X(`elementDType`,e,t,n);return[n.getTensorList(r.id).gather(i,o,a)]}case`TensorListStack`:{let r=X(`tensorListId`,e,t,n),i=X(`elementShape`,e,t,n),a=X(`elementDType`,e,t,n),o=X(`numElements`,e,t,n);return[n.getTensorList(r.id).stack(i,a,o)]}case`TensorListFromTensor`:{let r=Fw(X(`tensor`,e,t,n),X(`elementShape`,e,t,n),X(`elementDType`,e,t,n));return n.addTensorList(r),[r.idTensor]}case`TensorListConcat`:case`TensorListConcatV2`:{let r=X(`tensorListId`,e,t,n),i=n.getTensorList(r.id),a=X(`dtype`,e,t,n),o=X(`elementShape`,e,t,n);return[i.concat(a,o)]}case`TensorListPushBack`:{let r=X(`tensorListId`,e,t,n),i=X(`tensor`,e,t,n),a=n.getTensorList(r.id);return a.pushBack(i),[a.idTensor]}case`TensorListPopBack`:{let r=X(`tensorListId`,e,t,n),i=X(`elementShape`,e,t,n),a=X(`elementDType`,e,t,n);return[n.getTensorList(r.id).popBack(i,a)]}case`TensorListSplit`:{let r=X(`tensor`,e,t,n),i=X(`elementShape`,e,t,n),a=Rw(r,X(`lengths`,e,t,n),i);return n.addTensorList(a),[a.idTensor]}case`TensorListLength`:{let r=X(`tensorListId`,e,t,n),i=n.getTensorList(r.id);return[H(i.size(),`int32`)]}case`TensorListResize`:{let r=X(`tensorListId`,e,t,n),i=X(`size`,e,t,n),a=n.getTensorList(r.id).resize(i);return n.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${e.op} is not implemented`)}};function eT(e,t,n){let[r,i]=X(`fusedOps`,e,t,n),a=r===`biasadd`,o=!a,s=i===`prelu`,c=r===`fusedbatchnorm`,l=X(`numArgs`,e,t,n);if(a){if(s&&l!==2)throw Error(`FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.`);if(!s&&a&&l!==1)throw Error(`FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.`)}if(c)throw Error(`FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported`);let u=X(`strides`,e,t,n),d=uC(e,t,n),f=X(`dataFormat`,e,t,n).toUpperCase(),p=X(`dilations`,e,t,n),[m,h]=X(`args`,e,t,n);o&&(h=m,m=void 0);let g=X(`leakyreluAlpha`,e,t,n);return{stride:u,pad:d,dataFormat:f,dilations:p,biasArg:m,preluArg:h,activationFunc:i,leakyreluAlpha:g}}var tT=(e,t,n,r=Ew)=>{switch(e.op){case`Conv1D`:{let i=X(`stride`,e,t,n),a=X(`pad`,e,t,n),o=X(`dataFormat`,e,t,n).toUpperCase(),s=X(`dilation`,e,t,n);return[r.conv1d(X(`x`,e,t,n),X(`filter`,e,t,n),i,a,o,s)]}case`Conv2D`:{let i=X(`strides`,e,t,n),a=uC(e,t,n),o=X(`dataFormat`,e,t,n).toUpperCase(),s=X(`dilations`,e,t,n);return[r.conv2d(X(`x`,e,t,n),X(`filter`,e,t,n),[i[1],i[2]],a,o,[s[1],s[2]])]}case`_FusedConv2D`:{let{stride:i,pad:a,dataFormat:o,dilations:s,biasArg:c,preluArg:l,activationFunc:u,leakyreluAlpha:d}=eT(e,t,n);return[r.fused.conv2d({x:X(`x`,e,t,n),filter:X(`filter`,e,t,n),strides:[i[1],i[2]],pad:a,dataFormat:o,dilations:[s[1],s[2]],bias:c,activation:u,preluActivationWeights:l,leakyreluAlpha:d})]}case`FusedDepthwiseConv2dNative`:{let{stride:i,pad:a,dataFormat:o,dilations:s,biasArg:c,preluArg:l,activationFunc:u,leakyreluAlpha:d}=eT(e,t,n);return[r.fused.depthwiseConv2d({x:X(`x`,e,t,n),filter:X(`filter`,e,t,n),strides:[i[1],i[2]],pad:a,dataFormat:o,dilations:[s[1],s[2]],bias:c,activation:u,preluActivationWeights:l,leakyreluAlpha:d})]}case`Conv2DBackpropInput`:case`Conv2dTranspose`:{let i=X(`outputShape`,e,t,n),a=X(`strides`,e,t,n),o=uC(e,t,n);return[r.conv2dTranspose(X(`x`,e,t,n),X(`filter`,e,t,n),i,[a[1],a[2]],o)]}case`DepthwiseConv2dNative`:case`DepthwiseConv2d`:{let i=X(`strides`,e,t,n),a=uC(e,t,n),o=X(`dilations`,e,t,n),s=X(`dataFormat`,e,t,n).toUpperCase();return[r.depthwiseConv2d(X(`input`,e,t,n),X(`filter`,e,t,n),[i[1],i[2]],a,s,[o[1],o[2]])]}case`Conv3D`:{let i=X(`strides`,e,t,n),a=X(`pad`,e,t,n),o=X(`dataFormat`,e,t,n).toUpperCase(),s=X(`dilations`,e,t,n);return[r.conv3d(X(`x`,e,t,n),X(`filter`,e,t,n),[i[1],i[2],i[3]],a,o,[s[1],s[2],s[3]])]}case`AvgPool`:{let i=X(`strides`,e,t,n),a=X(`pad`,e,t,n),o=X(`kernelSize`,e,t,n);return[r.avgPool(X(`x`,e,t,n),[o[1],o[2]],[i[1],i[2]],a)]}case`MaxPool`:{let i=X(`strides`,e,t,n),a=X(`pad`,e,t,n),o=X(`kernelSize`,e,t,n);return[r.maxPool(X(`x`,e,t,n),[o[1],o[2]],[i[1],i[2]],a)]}case`MaxPoolWithArgmax`:{let i=X(`strides`,e,t,n),a=X(`pad`,e,t,n),o=X(`kernelSize`,e,t,n),s=X(`includeBatchInIndex`,e,t,n),{result:c,indexes:l}=r.maxPoolWithArgmax(X(`x`,e,t,n),[o[1],o[2]],[i[1],i[2]],a,s);return[c,l]}case`AvgPool3D`:{let i=X(`strides`,e,t,n),a=X(`pad`,e,t,n),o=X(`kernelSize`,e,t,n);return[r.avgPool3d(X(`x`,e,t,n),[o[1],o[2],o[3]],[i[1],i[2],i[3]],a)]}case`MaxPool3D`:{let i=X(`strides`,e,t,n),a=X(`pad`,e,t,n),o=X(`kernelSize`,e,t,n);return[r.maxPool3d(X(`x`,e,t,n),[o[1],o[2],o[3]],[i[1],i[2],i[3]],a)]}case`Dilation2D`:{let i=X(`strides`,e,t,n),a=X(`pad`,e,t,n),o=X(`dilations`,e,t,n),s=i[1],c=i[2],l=o[1],u=o[2];return[r.dilation2d(X(`x`,e,t,n),X(`filter`,e,t,n),[s,c],a,[l,u],`NHWC`)]}default:throw TypeError(`Node type ${e.op} is not implemented`)}},nT=(e,t,n,r=Ew)=>{switch(e.op){case`Fill`:{let i=X(`shape`,e,t,n),a=X(`dtype`,e,t,n),o=X(`value`,e,t,n);return[r.fill(i,o,a)]}case`LinSpace`:{let i=X(`start`,e,t,n),a=X(`stop`,e,t,n),o=X(`num`,e,t,n);return[r.linspace(i,a,o)]}case`Multinomial`:{let i=X(`logits`,e,t,n),a=X(`numSamples`,e,t,n),o=X(`seed`,e,t,n);return[r.multinomial(i,a,o)]}case`OneHot`:{let i=X(`indices`,e,t,n),a=X(`depth`,e,t,n),o=X(`onValue`,e,t,n),s=X(`offValue`,e,t,n),c=X(`dtype`,e,t,n);return[r.oneHot(i,a,o,s,c)]}case`Ones`:return[r.ones(X(`shape`,e,t,n),X(`dtype`,e,t,n))];case`OnesLike`:return[r.onesLike(X(`x`,e,t,n))];case`RandomStandardNormal`:return[r.randomStandardNormal(X(`shape`,e,t,n),X(`dtype`,e,t,n),X(`seed`,e,t,n))];case`RandomUniform`:return[r.randomUniform(X(`shape`,e,t,n),X(`minval`,e,t,n),X(`maxval`,e,t,n),X(`dtype`,e,t,n))];case`RandomUniformInt`:return[r.randomUniformInt(X(`shape`,e,t,n),X(`minval`,e,t,n),X(`maxval`,e,t,n),X(`seed`,e,t,n))];case`Range`:{let i=X(`start`,e,t,n),a=X(`stop`,e,t,n),o=X(`step`,e,t,n);return[r.range(i,a,o,X(`dtype`,e,t,n))]}case`TruncatedNormal`:{let i=X(`shape`,e,t,n),a=X(`mean`,e,t,n),o=X(`stdDev`,e,t,n),s=X(`seed`,e,t,n);return[r.truncatedNormal(i,a,o,X(`dtype`,e,t,n),s)]}case`Zeros`:return[r.zeros(X(`shape`,e,t,n),X(`dtype`,e,t,n))];case`ZerosLike`:return[r.zerosLike(X(`x`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}};function rT(e,t,n){return{boxes:X(`boxes`,e,t,n),scores:X(`scores`,e,t,n),maxOutputSize:X(`maxOutputSize`,e,t,n),iouThreshold:X(`iouThreshold`,e,t,n),scoreThreshold:X(`scoreThreshold`,e,t,n),softNmsSigma:X(`softNmsSigma`,e,t,n)}}var iT=async(e,t,n,r,i=Ew)=>{switch(e.op){case`NonMaxSuppressionV5`:{let{boxes:r,scores:a,maxOutputSize:o,iouThreshold:s,scoreThreshold:c,softNmsSigma:l}=rT(e,t,n),u=await i.image.nonMaxSuppressionWithScoreAsync(r,a,o,s,c,l);return[u.selectedIndices,u.selectedScores]}case`NonMaxSuppressionV4`:{let{boxes:r,scores:a,maxOutputSize:o,iouThreshold:s,scoreThreshold:c}=rT(e,t,n),l=X(`padToMaxOutputSize`,e,t,n),u=await i.image.nonMaxSuppressionPaddedAsync(r,a,o,s,c,l);return[u.selectedIndices,u.validOutputs]}case`NonMaxSuppressionV3`:case`NonMaxSuppressionV2`:{let{boxes:r,scores:a,maxOutputSize:o,iouThreshold:s,scoreThreshold:c}=rT(e,t,n);return[await i.image.nonMaxSuppressionAsync(r,a,o,s,c)]}case`Where`:{let r=i.cast(X(`condition`,e,t,n),`bool`),a=[await i.whereAsync(r)];return r.dispose(),a}case`ListDiff`:return i.setdiff1dAsync(X(`x`,e,t,n),X(`y`,e,t,n));default:throw TypeError(`Node type ${e.op} is not implemented`)}},aT=(e,t,n,r=Ew)=>{switch(e.op){case`LowerBound`:{let i=X(`sortedSequence`,e,t,n),a=X(`values`,e,t,n);return[r.lowerBound(i,a)]}case`TopKV2`:{let i=X(`x`,e,t,n),a=X(`k`,e,t,n),o=X(`sorted`,e,t,n),s=r.topk(i,a,o);return[s.values,s.indices]}case`UpperBound`:{let i=X(`sortedSequence`,e,t,n),a=X(`values`,e,t,n);return[r.upperBound(i,a)]}case`Unique`:{let i=X(`x`,e,t,n),a=r.unique(i);return[a.values,a.indices]}case`UniqueV2`:{let i=X(`x`,e,t,n),a=X(`axis`,e,t,n),o=r.unique(i,a);return[o.values,o.indices]}default:throw TypeError(`Node type ${e.op} is not implemented`)}},oT=(e,t,n,r=Ew)=>{switch(e.op){case`Const`:return t[e.name];case`PlaceholderWithDefault`:let i=X(`default`,e,t,n);return[aC(e.name,t,n)||i];case`Placeholder`:return[aC(e.name,t,n)];case`Identity`:case`StopGradient`:case`FakeQuantWithMinMaxVars`:return[dC(X(`x`,e,t,n))];case`IdentityN`:return X(`x`,e,t,n).map(e=>dC(e));case`Snapshot`:return[dC(X(`x`,e,t,n))];case`Shape`:return[r.tensor1d(X(`x`,e,t,n).shape,`int32`)];case`ShapeN`:return X(`x`,e,t,n).map(e=>r.tensor1d(e.shape));case`Size`:return[r.scalar(X(`x`,e,t,n).size,`int32`)];case`Rank`:return[r.scalar(X(`x`,e,t,n).rank,`int32`)];case`NoOp`:return[r.scalar(1)];case`Print`:let a=X(`x`,e,t,n),o=X(`data`,e,t,n),s=X(`message`,e,t,n),c=X(`summarize`,e,t,n);console.warn(`The graph has a tf.print() operation,usually used for debugging, which slows down performance.`),console.log(s);for(let e=0;e<o.length;e++)console.log(Array.prototype.slice.call(o[e].dataSync()).slice(0,c));return[a];default:throw TypeError(`Node type ${e.op} is not implemented`)}},sT=class{get id(){return this.handle.id}constructor(e,t){this.keyDType=e,this.valueDType=t,this.handle=H(0),this.tensorMap=new Map,mr(this.handle)}clearAndClose(){this.tensorMap.forEach(e=>e.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return H(this.size(),`int32`)}async import(e,t){this.checkKeyAndValueTensor(e,t);let n=await e.data();return this.tensorMap.forEach(e=>e.dispose()),this.tensorMap.clear(),M(()=>{let e=fg(t),r=n.length,i=e.length;O(r===i,()=>`The number of elements doesn't match, keys has ${r} elements, the values has ${i} elements.`);for(let t=0;t<r;t++){let r=n[t],i=e[t];mr(i),this.tensorMap.set(r,i)}return this.handle})}async find(e,t){this.checkKeyAndValueTensor(e,t);let n=await e.data();return M(()=>{let e=[];for(let r=0;r<n.length;r++){let i=n[r],a=this.findWithDefault(i,t);e.push(a)}return Rh(e)})}findWithDefault(e,t){return this.tensorMap.get(e)??t}checkKeyAndValueTensor(e,t){if(e.dtype!==this.keyDType)throw Error(`Expect key dtype ${this.keyDType}, but got ${e.dtype}`);if(t.dtype!==this.valueDType)throw Error(`Expect value dtype ${this.valueDType}, but got ${t.dtype}`)}},cT=async(e,t,n,r)=>{switch(e.op){case`HashTable`:case`HashTableV2`:{let i=r.getHashTableHandleByName(e.name);if(i!=null)return[i];{let i=new sT(X(`keyDType`,e,t,n),X(`valueDType`,e,t,n));return r.addHashTable(e.name,i),[i.handle]}}case`InitializeTable`:case`InitializeTableV2`:case`LookupTableImport`:case`LookupTableImportV2`:{let i=X(`tableHandle`,e,t,n,r),a=X(`keys`,e,t,n),o=X(`values`,e,t,n);return[await r.getHashTableById(i.id).import(a,o)]}case`LookupTableFind`:case`LookupTableFindV2`:{let i=X(`tableHandle`,e,t,n,r),a=X(`keys`,e,t,n),o=X(`defaultValue`,e,t,n);return[await r.getHashTableById(i.id).find(a,o)]}case`LookupTableSize`:case`LookupTableSizeV2`:{let i=X(`tableHandle`,e,t,n,r);return[r.getHashTableById(i.id).tensorSize()]}default:throw TypeError(`Node type ${e.op} is not implemented`)}},lT=(e,t,n,r=Ew)=>{switch(e.op){case`ResizeBilinear`:{let i=X(`images`,e,t,n),a=X(`size`,e,t,n),o=X(`alignCorners`,e,t,n),s=X(`halfPixelCenters`,e,t,n);return[r.image.resizeBilinear(i,[a[0],a[1]],o,s)]}case`ResizeNearestNeighbor`:{let i=X(`images`,e,t,n),a=X(`size`,e,t,n),o=X(`alignCorners`,e,t,n),s=X(`halfPixelCenters`,e,t,n);return[r.image.resizeNearestNeighbor(i,[a[0],a[1]],o,s)]}case`CropAndResize`:{let i=X(`image`,e,t,n),a=X(`boxes`,e,t,n),o=X(`boxInd`,e,t,n),s=X(`cropSize`,e,t,n),c=X(`method`,e,t,n),l=X(`extrapolationValue`,e,t,n);return[r.image.cropAndResize(i,a,o,s,c,l)]}case`ImageProjectiveTransformV3`:{let i=X(`images`,e,t,n),a=X(`transforms`,e,t,n),o=X(`outputShape`,e,t,n),s=X(`fillValue`,e,t,n),c=X(`interpolation`,e,t,n),l=X(`fillMode`,e,t,n);return[r.image.transform(i,a,c.toLowerCase(),l.toLowerCase(),s,o)]}default:throw TypeError(`Node type ${e.op} is not implemented`)}},uT=(e,t,n,r=Ew)=>{switch(e.op){case`Equal`:return[r.equal(X(`a`,e,t,n),X(`b`,e,t,n))];case`NotEqual`:return[r.notEqual(X(`a`,e,t,n),X(`b`,e,t,n))];case`Greater`:return[r.greater(X(`a`,e,t,n),X(`b`,e,t,n))];case`GreaterEqual`:return[r.greaterEqual(X(`a`,e,t,n),X(`b`,e,t,n))];case`Less`:return[r.less(X(`a`,e,t,n),X(`b`,e,t,n))];case`LessEqual`:return[r.lessEqual(X(`a`,e,t,n),X(`b`,e,t,n))];case`LogicalAnd`:return[r.logicalAnd(X(`a`,e,t,n),X(`b`,e,t,n))];case`LogicalNot`:return[r.logicalNot(X(`a`,e,t,n))];case`LogicalOr`:return[r.logicalOr(X(`a`,e,t,n),X(`b`,e,t,n))];case`Select`:case`SelectV2`:return[r.where(X(`condition`,e,t,n),X(`a`,e,t,n),X(`b`,e,t,n))];case`BitwiseAnd`:return[r.bitwiseAnd(X(`a`,e,t,n),X(`b`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}},dT=(e,t,n,r=Ew)=>{switch(e.op){case`BatchMatMul`:case`BatchMatMulV2`:case`MatMul`:return[r.matMul(X(`a`,e,t,n),X(`b`,e,t,n),X(`transposeA`,e,t,n),X(`transposeB`,e,t,n))];case`Einsum`:return[r.einsum(X(`equation`,e,t,n),...X(`tensors`,e,t,n))];case`Transpose`:return[r.transpose(X(`x`,e,t,n),X(`perm`,e,t,n))];case`_FusedMatMul`:let[i,a]=X(`fusedOps`,e,t,n),o=i===`biasadd`,s=a===`prelu`,c=X(`numArgs`,e,t,n),l=X(`leakyreluAlpha`,e,t,n);if(o){if(s&&c!==2)throw Error(`Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.`);if(!s&&c!==1)throw Error(`Fused MatMul with BiasAdd must have one extra argument: bias.`)}let[u,d]=X(`args`,e,t,n);return[r.fused.matMul({a:X(`a`,e,t,n),b:X(`b`,e,t,n),transposeA:X(`transposeA`,e,t,n),transposeB:X(`transposeB`,e,t,n),bias:u,activation:a,preluActivationWeights:d,leakyreluAlpha:l})];case`MatrixBandPart`:return[r.linalg.bandPart(X(`a`,e,t,n),X(`numLower`,e,t,n),X(`numUpper`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}},fT=(e,t,n,r=Ew)=>{switch(e.op){case`EuclideanNorm`:return[r.euclideanNorm(X(`x`,e,t,n),X(`axis`,e,t,n),X(`keepDims`,e,t,n))];case`FusedBatchNorm`:case`FusedBatchNormV2`:case`FusedBatchNormV3`:return[r.batchNorm(X(`x`,e,t,n),X(`mean`,e,t,n),X(`variance`,e,t,n),X(`offset`,e,t,n),X(`scale`,e,t,n),X(`epsilon`,e,t,n))];case`LRN`:return[r.localResponseNormalization(X(`x`,e,t,n),X(`radius`,e,t,n),X(`bias`,e,t,n),X(`alpha`,e,t,n),X(`beta`,e,t,n))];case`Softmax`:return[r.softmax(X(`x`,e,t,n))];case`LogSoftmax`:return[r.logSoftmax(X(`x`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}},pT=(e,t,n,r=Ew)=>{switch(e.op){case`RaggedGather`:{let{outputNestedSplits:i,outputDenseValues:a}=r.raggedGather(X(`paramsNestedSplits`,e,t,n),X(`paramsDenseValues`,e,t,n),X(`indices`,e,t,n),X(`outputRaggedRank`,e,t,n));return i.concat(a)}case`RaggedRange`:{let{rtNestedSplits:i,rtDenseValues:a}=r.raggedRange(X(`starts`,e,t,n),X(`limits`,e,t,n),X(`splits`,e,t,n));return[i,a]}case`RaggedTensorToTensor`:return[r.raggedTensorToTensor(X(`shape`,e,t,n),X(`values`,e,t,n),X(`defaultValue`,e,t,n),X(`rowPartitionTensors`,e,t,n),X(`rowPartitionTypes`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}},mT=(e,t,n,r=Ew)=>{switch(e.op){case`Max`:{let i=X(`axis`,e,t,n),a=X(`keepDims`,e,t,n);return[r.max(X(`x`,e,t,n),i,a)]}case`Mean`:{let i=X(`axis`,e,t,n),a=X(`keepDims`,e,t,n);return[r.mean(X(`x`,e,t,n),i,a)]}case`Min`:{let i=X(`axis`,e,t,n),a=X(`keepDims`,e,t,n);return[r.min(X(`x`,e,t,n),i,a)]}case`Sum`:{let i=X(`axis`,e,t,n),a=X(`keepDims`,e,t,n);return[r.sum(X(`x`,e,t,n),i,a)]}case`All`:{let i=X(`axis`,e,t,n),a=X(`keepDims`,e,t,n);return[r.all(X(`x`,e,t,n),i,a)]}case`Any`:{let i=X(`axis`,e,t,n),a=X(`keepDims`,e,t,n);return[r.any(X(`x`,e,t,n),i,a)]}case`ArgMax`:{let i=X(`axis`,e,t,n);return[r.argMax(X(`x`,e,t,n),i)]}case`ArgMin`:{let i=X(`axis`,e,t,n);return[r.argMin(X(`x`,e,t,n),i)]}case`Prod`:{let i=X(`axis`,e,t,n),a=X(`keepDims`,e,t,n);return[r.prod(X(`x`,e,t,n),i,a)]}case`Cumprod`:{let i=X(`axis`,e,t,n),a=X(`exclusive`,e,t,n),o=X(`reverse`,e,t,n);return[r.cumprod(X(`x`,e,t,n),i,a,o)]}case`Cumsum`:{let i=X(`axis`,e,t,n),a=X(`exclusive`,e,t,n),o=X(`reverse`,e,t,n);return[r.cumsum(X(`x`,e,t,n),i,a,o)]}case`Bincount`:let i=X(`x`,e,t,n),a=X(`weights`,e,t,n),o=X(`size`,e,t,n);return[r.bincount(i,a,o)];case`DenseBincount`:{let i=X(`x`,e,t,n),a=X(`weights`,e,t,n),o=X(`size`,e,t,n),s=X(`binaryOutput`,e,t,n);return[r.denseBincount(i,a,o,s)]}default:throw TypeError(`Node type ${e.op} is not implemented`)}},hT=(e,t,n,r=Ew)=>{switch(e.op){case`ConcatV2`:case`Concat`:{let i=X(`n`,e,t,n),a=X(`axis`,e,t,n),o=X(`tensors`,e,t,n);return o=o.slice(0,i),[r.concat(o,a)]}case`Gather`:{let i=X(`x`,e,t,n),a=X(`indices`,e,t,n);return[r.gather(i,r.cast(a,`int32`),0)]}case`GatherV2`:{let i=X(`axis`,e,t,n),a=X(`batchDims`,e,t,n),o=X(`x`,e,t,n),s=X(`indices`,e,t,n);return[r.gather(o,r.cast(s,`int32`),i,a)]}case`Reverse`:{let i=X(`dims`,e,t,n),a=[];for(let e=0;e<i.length;e++)i[e]&&a.push(e);let o=X(`x`,e,t,n);return[r.reverse(o,a)]}case`ReverseV2`:{let i=X(`axis`,e,t,n),a=X(`x`,e,t,n);return[r.reverse(a,i)]}case`Slice`:{let i=X(`begin`,e,t,n),a=X(`size`,e,t,n);return[r.slice(X(`x`,e,t,n),i,a)]}case`StridedSlice`:{let i=X(`begin`,e,t,n),a=X(`end`,e,t,n),o=X(`strides`,e,t,n),s=X(`beginMask`,e,t,n),c=X(`endMask`,e,t,n),l=X(`ellipsisMask`,e,t,n),u=X(`newAxisMask`,e,t,n),d=X(`shrinkAxisMask`,e,t,n),f=X(`x`,e,t,n);return[r.stridedSlice(f,i,a,o,s,c,l,u,d)]}case`Pack`:return M(()=>{let i=X(`axis`,e,t,n),a=X(`tensors`,e,t,n),o=a[0].shape,s=r.squeeze(a[0]).shape,c=a.map(e=>{let t=Fs(e.shape,o);if(!t&&!Fs(r.squeeze(e).shape,s))throw Error(`the input tensors shape does not match`);return t?e:r.reshape(e,o)});return[r.stack(c,i)]});case`Unpack`:{let i=X(`axis`,e,t,n),a=X(`tensor`,e,t,n);return r.unstack(a,i)}case`Tile`:{let i=X(`reps`,e,t,n);return[r.tile(X(`x`,e,t,n),i)]}case`Split`:case`SplitV`:{let i=X(`axis`,e,t,n),a=X(`numOrSizeSplits`,e,t,n),o=X(`x`,e,t,n);return r.split(o,a,i)}case`ScatterNd`:{let i=X(`indices`,e,t,n),a=X(`values`,e,t,n),o=X(`shape`,e,t,n);return[r.scatterND(i,a,o)]}case`GatherNd`:{let i=X(`x`,e,t,n),a=X(`indices`,e,t,n);return[r.gatherND(i,a)]}case`SparseToDense`:{let i=X(`sparseIndices`,e,t,n),a=X(`outputShape`,e,t,n),o=X(`sparseValues`,e,t,n),s=X(`defaultValue`,e,t,n);return[r.sparseToDense(i,o,a,o.dtype===s.dtype?s:r.cast(s,o.dtype))]}case`TensorScatterUpdate`:{let i=X(`indices`,e,t,n),a=X(`values`,e,t,n),o=X(`tensor`,e,t,n);return[r.tensorScatterUpdate(o,i,a)]}default:throw TypeError(`Node type ${e.op} is not implemented`)}},gT=(e,t,n,r=Ew)=>{switch(e.op){case`SparseFillEmptyRows`:{let{outputIndices:i,outputValues:a,emptyRowIndicator:o,reverseIndexMap:s}=r.sparse.sparseFillEmptyRows(X(`indices`,e,t,n),X(`values`,e,t,n),X(`denseShape`,e,t,n),X(`defaultValue`,e,t,n));return[i,a,o,s]}case`SparseReshape`:{let{outputIndices:i,outputShape:a}=r.sparse.sparseReshape(X(`inputIndices`,e,t,n),X(`inputShape`,e,t,n),X(`newShape`,e,t,n));return[i,a]}case`SparseSegmentMean`:return[r.sparse.sparseSegmentMean(X(`data`,e,t,n),X(`indices`,e,t,n),X(`segmentIds`,e,t,n))];case`SparseSegmentSum`:return[r.sparse.sparseSegmentSum(X(`data`,e,t,n),X(`indices`,e,t,n),X(`segmentIds`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}},_T=(e,t,n,r=Ew)=>{switch(e.op){case`FFT`:return[r.fft(X(`x`,e,t,n))];case`IFFT`:return[r.ifft(X(`x`,e,t,n))];case`RFFT`:return[r.rfft(X(`x`,e,t,n))];case`IRFFT`:return[r.irfft(X(`x`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}},vT=(e,t,n,r=Ew)=>{switch(e.op){case`StaticRegexReplace`:return[r.string.staticRegexReplace(X(`input`,e,t,n),X(`pattern`,e,t,n),X(`rewrite`,e,t,n),X(`replaceGlobal`,e,t,n))];case`StringNGrams`:{let{nGrams:i,nGramsSplits:a}=r.string.stringNGrams(X(`data`,e,t,n),X(`dataSplits`,e,t,n),X(`separator`,e,t,n),X(`nGramWidths`,e,t,n),X(`leftPad`,e,t,n),X(`rightPad`,e,t,n),X(`padWidth`,e,t,n),X(`preserveShortSequences`,e,t,n));return[i,a]}case`StringSplit`:{let{indices:i,values:a,shape:o}=r.string.stringSplit(X(`input`,e,t,n),X(`delimiter`,e,t,n),X(`skipEmpty`,e,t,n));return[i,a,o]}case`StringToHashBucketFast`:return[r.string.stringToHashBucketFast(X(`input`,e,t,n),X(`numBuckets`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}},yT=(e,t,n,r=Ew)=>{switch(e.op){case`Cast`:return[r.cast(X(`x`,e,t,n),X(`dtype`,e,t,n))];case`ExpandDims`:{let i=X(`axis`,e,t,n);return[r.expandDims(X(`x`,e,t,n),i)]}case`Squeeze`:{let i=X(`axis`,e,t,n);return[r.squeeze(X(`x`,e,t,n),i)]}case`Reshape`:return[r.reshape(X(`x`,e,t,n),X(`shape`,e,t,n))];case`EnsureShape`:return[r.ensureShape(X(`x`,e,t,n),X(`shape`,e,t,n))];case`MirrorPad`:return[r.mirrorPad(X(`x`,e,t,n),X(`padding`,e,t,n),X(`mode`,e,t,n))];case`PadV2`:case`Pad`:return[r.pad(X(`x`,e,t,n),X(`padding`,e,t,n),X(`constantValue`,e,t,n))];case`SpaceToBatchND`:{let i=X(`blockShape`,e,t,n),a=X(`paddings`,e,t,n);return[r.spaceToBatchND(X(`x`,e,t,n),i,a)]}case`BatchToSpaceND`:{let i=X(`blockShape`,e,t,n),a=X(`crops`,e,t,n);return[r.batchToSpaceND(X(`x`,e,t,n),i,a)]}case`DepthToSpace`:{let i=X(`blockSize`,e,t,n),a=X(`dataFormat`,e,t,n).toUpperCase();return[r.depthToSpace(X(`x`,e,t,n),i,a)]}case`BroadcastTo`:return[r.broadcastTo(X(`x`,e,t,n),X(`shape`,e,t,n))];case`BroadcastArgs`:return[r.broadcastArgs(X(`s0`,e,t,n),X(`s1`,e,t,n))];default:throw TypeError(`Node type ${e.op} is not implemented`)}};function bT(e,t,n,r,i=M){let a=((e,t,n)=>{switch(e.category){case`arithmetic`:return i(()=>Dw(e,t,n));case`basic_math`:return i(()=>Ow(e,t,n));case`control`:return zw(e,t,n);case`convolution`:return i(()=>tT(e,t,n));case`creation`:return i(()=>nT(e,t,n));case`dynamic`:return iT(e,t,n);case`evaluation`:return i(()=>aT(e,t,n));case`image`:return i(()=>lT(e,t,n));case`graph`:return i(()=>oT(e,t,n));case`logical`:return i(()=>uT(e,t,n));case`matrices`:return i(()=>dT(e,t,n));case`normalization`:return i(()=>fT(e,t,n));case`ragged`:return i(()=>pT(e,t,n));case`reduction`:return i(()=>mT(e,t,n));case`slice_join`:return i(()=>hT(e,t,n));case`sparse`:return i(()=>gT(e,t,n));case`spectral`:return i(()=>_T(e,t,n));case`string`:return i(()=>vT(e,t,n));case`transformation`:return i(()=>yT(e,t,n));case`hash_table`:return cT(e,t,n,r);case`custom`:let a=rC(e.op);if(a&&a.customExecutor)return a.customExecutor(new Tw(e,t,n));throw TypeError(`Custom op ${e.op} is not registered.`);default:throw TypeError(`Unknown op '${e.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(e,t,n);return l(a)?a.then(e=>[].concat(e)):[].concat(a)}var xT=class{constructor(e={},t={},n={},r={},i){this.weightMap=e,this.tensorArrayMap=t,this.tensorListMap=n,this.functionMap=r,this.parseNodeNameCache=i,this.rootContext={id:0,frameName:``,iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(e,t){return{id:e,frameName:t,iterationId:0}}set currentContext(e){this.contexts!==e&&(this.contexts=e,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let e=[];for(let t=0;t<this.contexts.length-1;t++){let n=this.contexts.slice(0,this.contexts.length-t);e.push(this.contextIdforContexts(n))}e.push(``),this._currentContextIds=e}contextIdforContexts(e){return e?e.map(e=>e.id===0&&e.iterationId===0?``:`${e.frameName}-${e.iterationId}`).join(`/`):``}enterFrame(e){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,e)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw Error(`Cannot exit frame, the context is empty`)}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let e=Object.assign({},this.contexts[this.contexts.length-1]);e.iterationId+=1,e.id=this.lastId,this.contexts.splice(-1,1,e),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw Error(`Cannot increase frame iteration, the context is empty`)}getWeight(e){return this.weightMap[e]}addTensorArray(e){this.tensorArrayMap[e.id]=e}getTensorArray(e){return this.tensorArrayMap[e]}addTensorList(e){this.tensorListMap[e.id]=e}getTensorList(e){return this.tensorListMap[e]}dispose(e){for(let t in this.tensorArrayMap)this.tensorArrayMap[t].clearAndClose(e);for(let t in this.tensorListMap)this.tensorListMap[t].clearAndClose(e)}};function ST(e,t,n,r){let i=new Set,a=[],o=null,s=null,c=new Set,l=new Set(Object.keys(e).map(e=>lC(e)[0]));r||=[];let u=new Set(r.map(e=>lC(e.name)[0])),d=[...t];for(;d.length>0;){let e=d.pop();(DT(e)||OT(e)||kT(e))&&(o??(o=e,s=o.children.map(e=>e.name).filter(e=>i.has(e)))),i.add(e.name),n[e.name]??(l.has(e.name)||u.has(e.name)||(e.inputs.length===0?a.push(e.name):e.inputs.forEach(e=>{c.has(e.name)||(c.add(e.name),d.push(e))})))}return{inputs:e,outputs:t,usedNodes:i,missingInputs:a,dynamicNode:o,syncInputs:s}}var CT=class extends Error{constructor(e){super(`NodesExecutionOrderError: ${e}`)}},wT=new Set([`Switch`,`Merge`,`Enter`,`Exit`,`NextIteration`,`StatelessIf`,`StatelessWhile`,`if`,`While`]),TT=new Set([`NonMaxSuppressionV2`,`NonMaxSuppressionV3`,`NonMaxSuppressionV5`,`Where`]),ET=new Set([`HashTable`,`HashTableV2`,`LookupTableImport`,`LookupTableImportV2`,`LookupTableFind`,`LookupTableFindV2`,`LookupTableSize`,`LookupTableSizeV2`]);function DT(e){return wT.has(e.op)}function OT(e){return TT.has(e.op)}function kT(e){return ET.has(e.op)}var AT=class e{get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(e){let t=Object.keys(e).map(t=>e[t].map(e=>e.id));this._weightIds=[].concat(...t),this._weightMap=e}set resourceManager(e){this._resourceManager=e}get inputs(){return this._inputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(e=>({name:e.name,shape:e.attrParams.shape?e.attrParams.shape.value:void 0,dtype:e.attrParams.dtype?e.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(e=>e.signatureKey||e.name)}get outputNodes(){return this._outputs.map(e=>{let t=e.signatureKey||e.name;return e.defaultOutput?`${t}:${e.defaultOutput}`:t})}get functions(){return Object.keys(this._functions).reduce((e,t)=>(e[t]=this._functions[t].signature,e),{})}constructor(t,n){this.graph=t,this.parent=n,this.compiledMap=new Map,this.parseNodeNameCache=new Map,this._weightMap={},this.SEPARATOR=`,`,this._functions={},this._functionExecutorMap={},this.keepIntermediateTensors=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(n=>{this._functionExecutorMap[n]=new e(t.functions[n],this)})}getCompilationKey(e,t){let n=e.map(e=>e.name).sort(),r=t.map(e=>e.name).sort();return n.join(this.SEPARATOR)+`--`+r.join(this.SEPARATOR)}compile(e,t){let n=ST(e,t,this.weightMap,this._initNodes),{missingInputs:r,dynamicNode:i,syncInputs:a}=n;if(i!=null)throw Error(`This execution contains the node '${i.name}', which has the dynamic op '${i.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(r.length>0){let n=t.map(e=>e.name),i=Object.keys(e);throw Error(`Cannot compute the outputs [${n}] from the provided inputs [${i}]. Missing the following inputs: [${r}]`)}let o=function(e,t){let{usedNodes:n,inputs:r}=t,i=Object.keys(r).map(e=>lC(e)[0]).map(t=>e.nodes[t]),a=e.initNodes||[],o=e=>n.has(typeof e==`string`?e:e.name);function s(e){return[...new Map(e.map(e=>[e.name,e])).values()]}let c=s([...i,...e.weights,...a]).filter(o),l=s([...c,...Object.values(e.nodes)]).filter(o),u=new Map(l.map(e=>[e.name,e])),d={};for(let e of l){d[e.name]=d[e.name]||0;for(let t of e.children)o(t)||(d[t.name]=1/0),d[t.name]=(d[t.name]||0)+1}let f=Object.entries(d).filter(([,e])=>e===0).map(([e])=>e),p=[...f];for(;f.length>0;){let e=f.pop(),t=u.get(e);for(let e of t.children.filter(o))--d[e.name]===0&&(p.push(e.name),f.push(e.name))}let m=function(e,t){let n=new Map(e.map(e=>[e.name,e])),r=t.map(e=>e.name),i=new Set(r);for(;r.length>0;){let e=r.pop(),t=n.get(e);for(let e of t.children)n.has(e.name)&&!i.has(e.name)&&(i.add(e.name),r.push(e.name))}return e.filter(e=>i.has(e.name))}(p.map(e=>u.get(e)),c);return function(e,t){let n=new Map(e.map((e,t)=>[e.name,t])),r=new Set(t.map(e=>e.name)),i=e=>r.has(typeof e==`string`?e:e.name),a=new Set(e.map(e=>e.name)),o=e=>a.has(typeof e==`string`?e:e.name);for(let t of e){for(let e of t.children.filter(o)){if(!n.has(e.name))throw new CT(`Child ${e.name} of node ${t.name} is unreachable.`);if(n.get(t.name)>n.get(e.name))throw new CT(`Node ${t.name} is scheduled to run after its child ${e.name}.`)}if(!i(t))for(let e of t.inputs){if(!n.has(e.name))throw new CT(`Input ${e.name} of node ${t.name} is unreachable.`);if(n.get(e.name)>n.get(t.name))throw new CT(`Node ${t.name} is scheduled to run before its input ${e.name}.`)}}}(m,c),m}(this.graph,n);return{orderedNodes:o,nodeLiveUntilMap:function(e){let t=new Map(e.map((e,t)=>[e.name,t])),n=2**53-1,r=e.map((e,t)=>DT(e)?n:t),i=e=>r[t.get(e.name)]??-1,a=e.map((e,t)=>e.children.map(i).reduce((e,t)=>Math.max(e,t),r[t])),o=new Map;for(let t=0;t<e.length;++t){let r=a[t];if(r===n)continue;let i=e[t],s=e[r];o.has(s.name)||o.set(s.name,[]),o.get(s.name).push(i)}return o}(o)}}cloneAndKeepTensor(e){if(e==null)return null;let t=e.clone();return mr(t),t}cloneTensorList(e){return e?e.map(e=>this.cloneAndKeepTensor(e)):null}cloneTensorMap(e){return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,this.cloneTensorList(t)]))}execute(e,t){this.disposeIntermediateTensors(),e=this.mapInputs(e);let n=Object.keys(e).sort();this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t);let r=n.map(e=>this.graph.nodes[lC(e)[0]]),i=t.map(e=>lC(e)[0]),a=new Set(i),o=i.map(e=>this.graph.nodes[e]);o.length===0&&(o=this._outputs);let s=this.getCompilationKey(r,o),c=this.compiledMap.get(s);c??(c=this.compile(e,o),this.compiledMap.set(s,c));try{this.keepIntermediateTensors=A().getBool(`KEEP_INTERMEDIATE_TENSORS`)}catch(e){this.keepIntermediateTensors=!1,console.warn(e.message)}let u={},d={};return M(()=>{let n=new xT(this.weightMap,u,d,this.functionExecutorMap,this.parseNodeNameCache),r=Object.assign({},this.weightMap);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap)),Object.keys(e).forEach(t=>{let[i,a]=lC(t,n),o=[];o[a]=e[t],r[i]=o,this.keepIntermediateTensors&&(this.clonedTensorsMap[i]=this.cloneTensorList(o))});let i=this.getFrozenTensorIds(r),{orderedNodes:o,nodeLiveUntilMap:s}=c;for(let e of o){if(r[e.name])continue;let t=bT(e,r,n,this._resourceManager);if(l(t))throw Error(`The execution of the op '${e.op}' returned a promise. Please use model.executeAsync() instead.`);r[e.name]=t,this.keepIntermediateTensors&&(this.clonedTensorsMap[e.name]=this.cloneTensorList(t)),this.checkTensorForDisposalWithNodeLiveUntilInfo(e,r,n,i,a,s.get(e.name))}return this.parent??n.dispose(i),t.map(e=>aC(e,r,n))})}getFrozenTensorIds(e){let t=[].concat.apply([],Object.keys(e).map(t=>e[t]).map(e=>e.map(e=>e.id)));return new Set(t)}checkTensorForDisposal(e,t,n,r,i,a,o){if(!(DT(t)||a.has(e))){for(let r of n[e])r!=null&&(o[r.id]=(o[r.id]||0)+t.children.length);for(let e of t.inputs){if(DT(e))continue;let t=oC(e.name,n,r);if(t!=null)for(let e of t){if(!e||e.kept||i.has(e.id))continue;let t=o[e.id];t===1?(e.dispose(),delete o[e.id]):t!=null&&o[e.id]--}}}}checkTensorForDisposalWithNodeLiveUntilInfo(e,t,n,r,i,a){function o(e){return DT(e)||i.has(e.name)}if(!(DT(e)||a==null))for(let e of a){if(o(e))continue;let i=oC(e.name,t,n);for(let e of i)!e||e.kept||r.has(e.id)||e.dispose()}}async executeAsync(e,t){return this._executeAsync(e,t)}disposeIntermediateTensors(){this.clonedTensorsMap&&=(Object.values(this.clonedTensorsMap).forEach(e=>{for(let t of e)t&&!t.isDisposed&&t.dispose()}),null)}getIntermediateTensors(){return this.clonedTensorsMap}async _executeAsync(e,t,n=!1,r={},i={}){this.disposeIntermediateTensors(),n||(e=this.mapInputs(e),this.checkInputs(e),this.checkInputShapeAndType(e),t=this.mapOutputs(t),this.checkOutputs(t));try{this.keepIntermediateTensors=A().getBool(`KEEP_INTERMEDIATE_TENSORS`)}catch(e){this.keepIntermediateTensors=!1,console.warn(e.message)}let a=new xT(this.weightMap,r,i,this.functionExecutorMap,this.parseNodeNameCache);this.keepIntermediateTensors&&(this.clonedTensorsMap=this.cloneTensorMap(this.weightMap));let o=await this.executeWithControlFlow(e,a,t,n),s=t.map(e=>aC(e,o,a)),c=s.map(e=>e.id),l=Object.keys(e).map(t=>e[t].id),u=new Set([...c,...l,...this.weightIds]);return Object.values(o).forEach(e=>{e.forEach(e=>{e&&!e.isDisposed&&!u.has(e.id)&&e.dispose()})}),this.parent??a.dispose(u),s}async executeFunctionAsync(e,t,n){let r=e.reduce((e,t,n)=>(e[this.inputs[n].name]=t,e),{});return this._executeAsync(r,this.outputNodes,!0,t,n)}async executeWithControlFlow(e,t,n,r){let i=Object.keys(e),a=i.map(e=>this.graph.nodes[lC(e)[0]]),o=n.map(e=>lC(e)[0]),s=new Set(o),c=o.map(e=>this.graph.nodes[e]);c.length===0&&(c=this._outputs);let{usedNodes:l,missingInputs:u,dynamicNode:d,syncInputs:f}=ST(e,c,this.weightMap,this._initNodes),p=[...a,...this.graph.weights,...this._initNodes||[]].map(e=>({node:e,contexts:t.currentContext})),m=Object.assign({},this.weightMap);Object.keys(e).forEach(t=>{let[n,r]=lC(t),i=[];i[r]=e[t],m[n]=i});let h={},g=this.getFrozenTensorIds(m),_={};for(;p.length>0;){let e=this.processStack(a,p,t,m,_,g,s,h,l);await Promise.all(e)}d==null&&!r&&console.warn(`This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.`);let v=c.filter(e=>!DT(e)&&!aC(e.name,m,t)).map(e=>e.name);if(v.length>0){let e=``;throw d!=null&&(e=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${f}]`),Error(`Cannot compute the outputs [${v}] from the provided inputs [${i}]. Consider providing the following inputs: [${u}]. ${e}`)}return m}processStack(e,t,n,r,i,a,o,s,c){let u=[];for(;t.length>0;){let e=t.pop();n.currentContext=e.contexts;let d=``;if(e.node.op===`Enter`&&X(`isConstant`,e.node,r,n)&&([d]=sC(e.node.name,n)),r[e.node.name]==null){let f=bT(e.node,r,n,this._resourceManager);d||([d]=sC(e.node.name,n));let p=n.currentContext;l(f)?u.push(f.then(l=>(r[d]=l,this.keepIntermediateTensors&&(this.clonedTensorsMap[d]=this.cloneTensorList(l)),n.currentContext=p,this.checkTensorForDisposal(d,e.node,r,n,a,o,s),this.processChildNodes(e.node,t,n,r,i,c),l))):(r[d]=f,this.keepIntermediateTensors&&(this.clonedTensorsMap[d]=this.cloneTensorList(f)),this.checkTensorForDisposal(d,e.node,r,n,a,o,s),this.processChildNodes(e.node,t,n,r,i,c))}else this.processChildNodes(e.node,t,n,r,i,c)}return u}processChildNodes(e,t,n,r,i,a){e.children.forEach(e=>{let[o]=sC(e.name,n);!i[o]&&a.has(e.name)&&(e.op===`Merge`?e.inputNames.some(e=>!!aC(e,r,n))&&(i[o]=!0,t.push({contexts:n.currentContext,node:e})):e.inputNames.every(e=>!!aC(e,r,n))&&(i[o]=!0,t.push({contexts:n.currentContext,node:e})))})}dispose(){Object.keys(this.weightMap).forEach(e=>this.weightMap[e].forEach(e=>e.dispose()))}checkInputShapeAndType(e){Object.keys(e).forEach(t=>{let n=e[t],[r]=lC(t),i=this.graph.nodes[r];if(i.attrParams.shape&&i.attrParams.shape.value){let e=i.attrParams.shape.value,t=e.length===n.shape.length&&n.shape.every((t,n)=>e[n]===-1||e[n]===t);O(t,()=>`The shape of dict['${i.name}'] provided in model.execute(dict) must be [${e}], but was [${n.shape}]`)}i.attrParams.dtype&&i.attrParams.dtype.value&&O(n.dtype===i.attrParams.dtype.value,()=>`The dtype of dict['${i.name}'] provided in model.execute(dict) must be ${i.attrParams.dtype.value}, but was ${n.dtype}`)})}mapInputs(e){let t={};for(let n in e){let r=this._signature?.inputs?.[n];r==null?t[n]=e[n]:t[r.name]=e[n]}return t}checkInputs(e){let t=Object.keys(e).filter(e=>{let[t]=lC(e);return this.graph.nodes[t]==null});if(t.length>0)throw Error(`The dict provided in model.execute(dict) has keys: [${t}] that are not part of graph`)}mapOutputs(e){return e.map(e=>{let t=this._signature?.outputs?.[e];return t==null?e:t.name},{})}checkOutputs(e){e.forEach(e=>{let[t]=lC(e);if(!this.graph.nodes[t])throw Error(`The output '${e}' is not found in the graph`)})}},jT=class{constructor(e={},t={}){this.hashTableNameToHandle=e,this.hashTableMap=t}addHashTable(e,t){this.hashTableNameToHandle[e]=t.handle,this.hashTableMap[t.id]=t}getHashTableHandleByName(e){return this.hashTableNameToHandle[e]}getHashTableById(e){return this.hashTableMap[e]}dispose(){for(let e in this.hashTableMap)this.hashTableMap[e].clearAndClose(),delete this.hashTableMap[e];for(let e in this.hashTableNameToHandle)this.hashTableNameToHandle[e].dispose(),delete this.hashTableNameToHandle[e]}},MT=`?tfjs-format=file`,NT=`model.json`,PT=class{get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}constructor(e,t={},n=E1){this.modelUrl=e,this.loadOptions=t,this.version=`n/a`,this.io=n,t??(this.loadOptions={}),this.resourceManager=new jT}findIOHandler(){let e=this.modelUrl;if(e.load!=null)this.handler=e;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(e,this.loadOptions);else{let t=this.io.getLoadHandlers(e,this.loadOptions);if(t.length===0)t.push(this.io.browserHTTPRequest(e,this.loadOptions));else if(t.length>1)throw Error(`Found more than one (${t.length}) load handlers for URL '${[e]}'`);this.handler=t[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let e=this.handler.load();return l(e)?e.then(e=>e.getWeightStream==null?this.loadSync(e):this.loadStreaming(e)):this.loadSync(e)}loadSync(e){let t=this.io.decodeWeights(e.weightData,e.weightSpecs);return this.loadWithWeightMap(e,t)}async loadStreaming(e){if(e.getWeightStream==null)throw Error(`Model artifacts missing streamWeights function`);let t=await tn(e.getWeightStream(),e.weightSpecs);return this.loadWithWeightMap(e,t)}loadWithWeightMap(e,t){this.artifacts=e;let n=this.artifacts.modelTopology,r=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let e=this.artifacts.userDefinedMetadata;e.signature!=null&&(r=e.signature),e.structuredOutputKeys!=null&&(this.structuredOutputKeys=e.structuredOutputKeys)}if(this.signature=r,this.version=`${n.versions.producer}.${n.versions.minConsumer}`,this.executor=new AT(uw.Instance.transformGraph(n,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(t),this.executor.resourceManager=this.resourceManager,e.modelInitializer!=null&&e.modelInitializer.node!=null){let t=uw.Instance.transformGraph(e.modelInitializer);this.initializer=new AT(t),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializerSignature=e.initializerSignature}return!0}async save(e,t){if(typeof e==`string`){let t=this.io.getSaveHandlers(e);if(t.length===0)throw Error(`Cannot find any save handlers for URL '${e}'`);if(t.length>1)throw Error(`Found more than one (${t.length}) save handlers for URL '${e}'`);e=t[0]}if(e.save==null)throw Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return e.save(this.artifacts)}addStructuredOutputNames(e){if(this.structuredOutputKeys){let t=e instanceof Et?[e]:e,n={};return t.forEach((e,t)=>n[this.structuredOutputKeys[t]]=e),n}return e}predict(e,t){let n=this.execute(e,this.outputNodes);return this.addStructuredOutputNames(n)}async predictAsync(e,t){let n=await this.executeAsync(e,this.outputNodes);return this.addStructuredOutputNames(n)}normalizeInputs(e){if(!(e instanceof Et)&&!Array.isArray(e)){let t=this.signature?.inputs;if(t!=null)for(let n in t){let r=t[n];r.resourceId!=null&&(e[n]=this.resourceIdToCapturedInput[r.resourceId])}return e}e=Array.isArray(e)?e:[e];let t=Object.keys(this.resourceIdToCapturedInput).length;if(e.length+t!==this.inputNodes.length)throw Error(`Input tensor count mismatch, the graph model has ${this.inputNodes.length-t} non-resource placeholders, while there are ${e.length} input tensors provided.`);let n=0;return this.inputNodes.reduce((t,r)=>{let i=this.signature?.inputs?.[r]?.resourceId;return t[r]=i==null?e[n++]:this.resourceIdToCapturedInput[i],t},{})}normalizeOutputs(e){return e||=this.outputNodes,Array.isArray(e)?e:[e]}executeInitializerGraph(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.execute({},[]):this.initializer.execute({},Object.keys(this.initializerSignature.outputs))}async executeInitializerGraphAsync(){return this.initializer==null?[]:this.initializerSignature==null?this.initializer.executeAsync({},[]):this.initializer.executeAsync({},Object.keys(this.initializerSignature.outputs))}setResourceIdToCapturedInput(e){if(this.resourceIdToCapturedInput={},this.initializerSignature){let t=this.initializerSignature.outputs,n=Object.keys(t);for(let r=0;r<n.length;r++){let i=t[n[r]];this.resourceIdToCapturedInput[i.resourceId]=e[r]}}}execute(e,t){this.resourceIdToCapturedInput??this.setResourceIdToCapturedInput(this.executeInitializerGraph()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);let n=this.executor.execute(e,t);return n.length>1?n:n[0]}async executeAsync(e,t){this.resourceIdToCapturedInput??this.setResourceIdToCapturedInput(await this.executeInitializerGraphAsync()),e=this.normalizeInputs(e),t=this.normalizeOutputs(t);let n=await this.executor.executeAsync(e,t);return n.length>1?n:n[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(e){return Object.keys(e).reduce((t,n)=>(t[n]=[e[n]],t),{})}dispose(){this.executor.dispose(),this.initializer&&(this.initializer.dispose(),this.resourceIdToCapturedInput&&or(this.resourceIdToCapturedInput)),this.resourceManager.dispose()}};async function FT(e,t={},n=E1){if(e==null)throw Error(`modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model`);(t??={}).fromTFHub&&typeof e==`string`&&(e=function(e){return e.endsWith(`/`)||(e+=`/`),`${e}${NT}${MT}`}(e));let r=new PT(e,t,n);return await r.load(),r}function IT(e){if(e==null)throw Error(`modelUrl in loadGraphModelSync() cannot be null. Please provide model artifacts or an IOHandler that loads the model`);let t;if(e instanceof Array){let[n,r]=e;if(!n)throw Error(`modelJSON must be the first element of the array`);if(!r||!(r instanceof ArrayBuffer))throw Error(`An ArrayBuffer of weights must be the second element of the array`);if(!(`modelTopology`in n))throw Error(`Model JSON is missing 'modelTopology'`);if(!(`weightsManifest`in n))throw Error(`Model JSON is missing 'weightsManifest'`);let i=nr(n.weightsManifest);t=C1(o(n,i,r))}else if(`load`in e)t=e;else if(`modelTopology`in e&&`weightSpecs`in e&&`weightData`in e)t=C1(e);else throw Error(`Unknown model format`);let n=new PT(t);return n.load(),n}var LT=`4.22.0`;function RT(e,t,n=new Map,r=new Set){if(e==null)return null;if(typeof Blob==`function`&&e instanceof Blob)return e.slice();if(r.has(e))throw Error(`Circular references are not supported.`);if(n.has(e))return n.get(e);let i=t(e);if(i.recurse&&i.value!==null)throw Error(`A deep map function may not return both a value and recurse=true.`);if(!i.recurse)return n.set(e,i.value),i.value;if(rE(e)){let i=Array.isArray(e)?[]:{};r.add(e);for(let a in e)i[a]=RT(e[a],t,n,r);return r.delete(e),e.__proto__&&(i.__proto__=e.__proto__),i}throw Error(`Can't recurse into non-iterable type: ${e}`)}function zT(e,t=tE){return eE(e,t)}function eE(e,t,n=new Set){let r=e[0];if(n.has(r))throw Error(`Circular references are not supported.`);let i=t(e);if(i.recurse&&i.value!==null)throw Error(`A deep zip function may not return both a value and recurse=true.`);if(!i.recurse)return i.value;if(rE(r)){let i=Array.isArray(r)?[]:{};n.add(r);for(let a in r)i[a]=eE(e.map(e=>e[a]),t,n);return n.delete(r),i}throw Error(`Can't recurse into non-iterable type: ${r}`)}function tE(e){return e===null?null:rE(e[0])?{value:null,recurse:!0}:{value:e,recurse:!1}}async function nE(e,t){let n=new Map;RT(e,t,n);for(let e of Array.from(n.keys())){let t=n.get(e);if(l(t)){let r=await t;n.set(e,r)}}return RT(e,t,n)}function rE(e){let t=!1;if(A().get(`IS_BROWSER`))t=e instanceof TextDecoder;else{let{StringDecoder:n}=Ln();t=e instanceof n}return e!=null&&!ArrayBuffer.isView(e)&&(Array.isArray(e)||typeof e==`object`&&!(e instanceof Et)&&!(e instanceof Promise)&&!t)}function iE(e){return e instanceof Et?{value:e.clone(),recurse:!1}:rE(e)?{value:null,recurse:!0}:{value:e,recurse:!1}}var aE=class{constructor(e){if(this.capacity=e,this.begin=0,this.end=0,e==null)throw RangeError(`Can't create a ring buffer of unknown capacity.`);if(e<1)throw RangeError(`Can't create ring buffer of capacity < 1.`);this.data=Array(e),this.doubledCapacity=2*e}wrap(e){for(;e<0;)e+=this.doubledCapacity;return e%this.doubledCapacity}get(e){if(e<0)throw RangeError(`Can't get item at a negative index.`);return this.data[e%this.capacity]}set(e,t){if(e<0)throw RangeError(`Can't set item at a negative index.`);this.data[e%this.capacity]=t}length(){let e=this.end-this.begin;return e<0&&(e=this.doubledCapacity+e),e}isFull(){return this.length()===this.capacity}isEmpty(){return this.length()===0}push(e){if(this.isFull())throw RangeError(`Ring buffer is full.`);this.set(this.end,e),this.end=this.wrap(this.end+1)}pushAll(e){for(let t of e)this.push(t)}pop(){if(this.isEmpty())throw RangeError(`Ring buffer is empty.`);this.end=this.wrap(this.end-1);let e=this.get(this.end);return this.set(this.end,void 0),e}unshift(e){if(this.isFull())throw RangeError(`Ring buffer is full.`);this.begin=this.wrap(this.begin-1),this.set(this.begin,e)}shift(){if(this.isEmpty())throw RangeError(`Ring buffer is empty.`);let e=this.get(this.begin);return this.set(this.begin,void 0),this.begin=this.wrap(this.begin+1),e}shuffleExcise(e){if(this.isEmpty())throw RangeError(`Ring buffer is empty.`);let t=this.wrap(this.begin+e),n=this.get(t);return this.set(t,this.pop()),n}},oE=class e extends aE{constructor(){super(e.INITIAL_CAPACITY)}isFull(){return!1}push(e){super.isFull()&&this.expand(),super.push(e)}unshift(e){super.isFull()&&this.expand(),super.unshift(e)}expand(){let e=this.capacity*2,t=Array(e),n=this.length();for(let e=0;e<n;e++)t[e]=this.get(this.wrap(this.begin+e));this.data=t,this.capacity=e,this.doubledCapacity=2*this.capacity,this.begin=0,this.end=n}};oE.INITIAL_CAPACITY=32;function sE(e){return new dE(e)}function cE(e){return new fE(e)}function lE(e,t=wE.FAIL){return new TE(e,t)}var uE=class{async toArray(){let e=[],t=await this.next();for(;!t.done;)e.push(t.value),t=await this.next();return e}async toArrayForTest(){let e=this.prefetch(100),t=[],n=await e.next();for(;!n.done;)t.push(n.value),n=await e.next();return t}async resolveFully(){let e=await this.next();for(;!e.done;)e=await this.next()}async resolveWhile(e){let t=await this.next(),n=e(t.value);for(;!t.done&&n;)t=await this.next(),n=e(t.value)}handleErrors(e){return new yE(this,e)}filter(e){return new _E(this,e)}map(e){return new vE(this,e)}mapAsync(e){return new bE(this,e)}serialMapAsync(e){return new bE(this,e).serial()}flatmap(e){return new SE(this,e)}async forEachAsync(e){return this.map(e).resolveFully()}async serialForEach(e){return this.serialMapAsync(e).resolveWhile(e=>e===!0)}rowMajorBatch(e,t=!0){return new gE(this,e,t)}columnMajorBatch(e,t=!0,n=tE){return this.rowMajorBatch(e,t).map(e=>zT(e,n))}concatenate(e,t){return new CE(sE([this,e]),t)}take(e){return e<0||e==null?this:new hE(this,e)}skip(e){return e<0||e==null?this:new mE(this,e)}prefetch(e){return new EE(this,e)}shuffle(e,t){return new DE(this,e,t)}serial(){return new pE(this)}},dE=class extends uE{constructor(e){super(),this.items=e,this.trav=0}summary(){return`Array of ${this.items.length} items`}async next(){if(this.trav>=this.items.length)return{value:null,done:!0};let e=this.items[this.trav];return this.trav++,{value:function(e){return function(e,t){return RT(e,t)}(e,iE)}(e),done:!1}}},fE=class extends uE{constructor(e){super(),this.nextFn=e}summary(){return`Function call`}async next(){try{return this.nextFn()}catch(e){throw e.message=`Error thrown while iterating through a dataset: ${e.message}`,e}}},pE=class extends uE{constructor(e){super(),this.upstream=e,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Serial`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){return this.upstream.next()}},mE=class extends uE{constructor(e,t){super(),this.upstream=e,this.maxCount=t,this.count=0,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Skip`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;this.count++<this.maxCount;){let e=await this.upstream.next();if(e.done)return e;or(e.value)}return this.upstream.next()}},hE=class extends uE{constructor(e,t){super(),this.upstream=e,this.maxCount=t,this.count=0}summary(){return`${this.upstream.summary()} -> Take`}async next(){return this.count++>=this.maxCount?{value:null,done:!0}:this.upstream.next()}},gE=class extends uE{constructor(e,t,n=!0){super(),this.upstream=e,this.batchSize=t,this.enableSmallLastBatch=n,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> RowMajorBatch`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){let e=[];for(;e.length<this.batchSize;){let t=await this.upstream.next();if(t.done)return this.enableSmallLastBatch&&e.length>0?{value:e,done:!1}:{value:null,done:!0};e.push(t.value)}return{value:e,done:!1}}},_E=class extends uE{constructor(e,t){super(),this.upstream=e,this.predicate=t,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Filter`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;;){let e=await this.upstream.next();if(e.done||this.predicate(e.value))return e;or(e.value)}}},vE=class extends uE{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> Map`}async next(){let e=await this.upstream.next();if(e.done)return{value:null,done:!0};let t=zr(e.value),n=this.transform(e.value),r=zr(n);for(let e of t)w(e,r)||e.dispose();return{value:n,done:!1}}},yE=class extends uE{constructor(e,t){super(),this.upstream=e,this.handler=t,this.count=0,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> handleErrors`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;;)try{return await this.upstream.next()}catch(e){if(!this.handler(e))return{value:null,done:!0}}}},bE=class extends uE{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> AsyncMap`}async next(){let e=await this.upstream.next();if(e.done)return{value:null,done:!0};let t=zr(e.value),n=await this.transform(e.value),r=zr(n);for(let e of t)w(e,r)||e.dispose();return{value:n,done:!1}}},xE=class extends uE{constructor(){super(),this.outputQueue=new oE,this.lastRead=Promise.resolve({value:null,done:!1})}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;this.outputQueue.length()===0;)if(!await this.pump())return{value:null,done:!0};return{value:this.outputQueue.shift(),done:!1}}},SE=class extends xE{constructor(e,t){super(),this.upstream=e,this.transform=t}summary(){return`${this.upstream.summary()} -> Flatmap`}async pump(){let e=await this.upstream.next();if(e.done)return!1;let t=zr(e.value),n=this.transform(e.value),r=zr(n);this.outputQueue.pushAll(n);for(let e of t)w(e,r)||e.dispose();return!0}},CE=class extends uE{constructor(e,t){super(),this.baseErrorHandler=t,this.lastRead=null,this.iterator=null,this.moreIterators=e}summary(){return`TODO: fill in upstream of chained summaries -> Chained`}async next(){return this.lastRead=this.readFromChain(this.lastRead),this.lastRead}async readFromChain(e){if(await e,this.iterator==null){let e=await this.moreIterators.next();if(e.done)return{value:null,done:!0};this.iterator=e.value,this.baseErrorHandler!=null&&(this.iterator=this.iterator.handleErrors(this.baseErrorHandler))}let t=await this.iterator.next();return t.done?(this.iterator=null,this.readFromChain(e)):t}},wE;{let e=wE||={};e[e.FAIL=0]=`FAIL`,e[e.SHORTEST=1]=`SHORTEST`,e[e.LONGEST=2]=`LONGEST`}var TE=class extends uE{constructor(e,t=wE.FAIL){super(),this.iterators=e,this.mismatchMode=t,this.count=0,this.currentPromise=null}summary(){return`{TODO: fill in upstream of zip summaries} -> Zip`}async nextState(e){await e;let t=0,n=0,r=await nE(this.iterators,function(e){return e instanceof uE?{value:e.next().then(e=>(t++,e.done&&n++,e.value)),recurse:!1}:{value:null,recurse:!0}});if(t===n)return{value:null,done:!0};if(n>0)switch(this.mismatchMode){case wE.FAIL:throw Error(`Zipped streams should have the same length. Mismatched at element ${this.count}.`);case wE.SHORTEST:return{value:null,done:!0};case wE.LONGEST:}return this.count++,{value:r,done:!1}}async next(){return this.currentPromise=this.nextState(this.currentPromise),this.currentPromise}},EE=class extends uE{constructor(e,t){super(),this.upstream=e,this.bufferSize=t,this.buffer=new aE(t)}summary(){return`${this.upstream.summary()} -> Prefetch`}refill(){for(;!this.buffer.isFull();){let e=this.upstream.next();this.buffer.push(e)}}next(){return this.refill(),this.buffer.shift()}},DE=class extends EE{constructor(e,t,n){super(e,t),this.upstream=e,this.windowSize=t,this.upstreamExhausted=!1,this.random=Em.alea(n||ni().toString()),this.lastRead=Promise.resolve({value:null,done:!1})}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}randomInt(e){return Math.floor(this.random()*e)}chooseIndex(){return this.randomInt(this.buffer.length())}async serialNext(){for(this.upstreamExhausted||this.refill();!this.buffer.isEmpty();){let e=this.chooseIndex(),t=await this.buffer.shuffleExcise(e);if(t.done)this.upstreamExhausted=!0;else return this.refill(),t}return{value:null,done:!0}}},OE=class{constructor(){this.size=null}batch(e,t=!0){let n=this,r;return O(e>0,()=>`batchSize needs to be positive, but it is
      ${e}`),r=this.size===1/0||this.size==null?this.size:t?Math.ceil(this.size/e):Math.floor(this.size/e),kE(async()=>(await n.iterator()).columnMajorBatch(e,t,ME),r)}concatenate(e){let t=this,n;return n=this.size===1/0||e.size===1/0?1/0:this.size!=null&&e.size!=null?this.size+e.size:null,kE(async()=>(await t.iterator()).concatenate(await e.iterator()),n)}filter(e){let t=this,n;return n=this.size===1/0?1/0:null,kE(async()=>(await t.iterator()).filter(t=>M(()=>e(t))),n)}async forEachAsync(e){return(await this.iterator()).forEachAsync(e)}map(e){let t=this;return kE(async()=>(await t.iterator()).map(t=>M(()=>e(t))),this.size)}mapAsync(e){let t=this;return kE(async()=>(await t.iterator()).mapAsync(e),this.size)}prefetch(e){if(e==null)throw RangeError("`Dataset.prefetch()` requires bufferSize to be specified.");let t=this;return kE(async()=>(await t.iterator()).prefetch(e),this.size)}repeat(e){let t=this,n;return n=this.size!=null&&e>0?this.size*e:e===0?0:this.size!=null&&(e===void 0||e<0)?1/0:null,kE(async()=>function(e,t){return new CE(e,t)}(cE(async()=>({value:await t.iterator(),done:!1})).take(e)),n)}skip(e){let t=this,n;return n=this.size!=null&&e>=0&&this.size>=e?this.size-e:this.size!=null&&(this.size<e||e===void 0||e<0)?0:null,kE(async()=>(await t.iterator()).skip(e),n)}shuffle(e,t,n=!0){if(e==null||e<0)throw this.size==null?RangeError("`Dataset.shuffle()` requires bufferSize to be specified."):RangeError(`\`Dataset.shuffle()\` requires bufferSize to be specified.  If your data fits in main memory (for regular JS objects), and/or GPU memory (for \`tf.Tensor\`s), consider setting bufferSize to the dataset size (${this.size} elements)`);let r=this,i=Em.alea(t||ni().toString());return kE(async()=>{let t=i.int32();return n&&(t+=i.int32()),(await r.iterator()).shuffle(e,t.toString())},this.size)}take(e){let t=this,n;return n=this.size!=null&&this.size>e?e:this.size!=null&&this.size<=e?this.size:null,kE(async()=>(await t.iterator()).take(e),n)}async toArray(){if(this.size===1/0)throw Error(`Can not convert infinite data stream to array.`);return(await this.iterator()).toArray()}async toArrayForTest(){if(this.size===1/0)throw Error(`Can not convert infinite data stream to array.`);return(await this.iterator()).toArrayForTest()}};OE.MAX_BUFFER_SIZE=1e4;function kE(e,t=null){return new class extends OE{constructor(){super(...arguments),this.size=t}async iterator(){return e()}}}function AE(e){return kE(async()=>sE(e),e.length)}function jE(e){if(!rE(e))throw Error(`The argument to zip() must be an object or array.`);let t;if(Array.isArray(e))for(let n=0;n<e.length;n++)t=t==null?e[n].size:Math.min(t,e[n].size);else if(e instanceof Object)for(let n in e)t=t==null?e[n].size:Math.min(t,e[n].size);return kE(async()=>lE(await nE(e,e=>{if(e instanceof OE)return{value:e.iterator(),recurse:!1};if(rE(e))return{value:null,recurse:!0};throw Error(`Leaves of the structure passed to zip() must be Datasets, not primitives.`)}),wE.SHORTEST),t)}function ME(e){var t,n;return e===null?null:(t=e[0])==null||(n=t)===null||typeof n!=`object`&&typeof n!=`function`||Array.isArray(t)||typeof t==`object`&&t instanceof Et||ti(t)?{value:function(e){if(e.length===0)throw Error(`Can't make a batch of zero elements.`);return e[0]instanceof Et?Rh(e):ye(e)}(e),recurse:!1}:{value:null,recurse:!0}}var NE=class extends OE{constructor(e){super(),this.input=e}async iterator(){return(await this.input.iterator()).decodeUTF8().split(`
`).map(e=>(e.endsWith(`\r`)&&(e=e.slice(0,-1)),e))}},PE=`"`,FE=Symbol(`out`),IE=Symbol(`field`),LE=Symbol(`quote`),RE=Symbol(`quoteafterquote`),zE=Symbol(`quoteinquote`),eD=class extends OE{async columnNames(){return this.columnNamesValidated||await this.setColumnNames(),this.configuredColumnsOnly?Object.keys(this.columnConfigs):this.fullColumnNames}async setColumnNames(){let e=await this.maybeReadHeaderLine();if(!this.fullColumnNames&&!e)throw Error(`Column names must be provided if there is no header line.`);this.fullColumnNames&&e&&O(e.length===this.fullColumnNames.length,()=>`The length of provided columnNames (`+this.fullColumnNames.length.toString()+`) does not match the length of the header line read from file (`+e.length.toString()+`).`),this.fullColumnNames||=e;let t=this.fullColumnNames.reduce((e,t)=>(e[t]=e[t]+1||1,e),{}),n=Object.keys(t).filter(e=>t[e]>1);if(O(n.length===0,()=>`Duplicate column names found: `+n.toString()),this.columnConfigs){for(let e of Object.keys(this.columnConfigs))if(this.fullColumnNames.indexOf(e)===-1)throw Error(`The key "`+e+`" provided in columnConfigs does not match any of the column names (`+this.fullColumnNames.toString()+`).`)}this.columnNamesValidated=!0}async maybeReadHeaderLine(){if(this.hasHeader){let e=await(await this.base.iterator()).next();if(e.done)throw Error(`No data was found for CSV parsing.`);let t=e.value;return this.parseRow(t,!1)}return null}constructor(e,t){super(),this.input=e,this.hasHeader=!0,this.fullColumnNames=null,this.columnNamesValidated=!1,this.columnConfigs=null,this.configuredColumnsOnly=!1,this.delimiter=`,`,this.delimWhitespace=!1,this.base=new NE(e),t||={},this.hasHeader=t.hasHeader!==!1,this.fullColumnNames=t.columnNames,this.columnConfigs=t.columnConfigs,this.configuredColumnsOnly=t.configuredColumnsOnly,t.delimWhitespace?(O(t.delimiter==null,()=>`Delimiter should not be provided when delimWhitespace is true.`),this.delimWhitespace=!0,this.delimiter=` `):this.delimiter=t.delimiter?t.delimiter:`,`}async iterator(){this.columnNamesValidated||await this.setColumnNames();let e=await this.base.iterator();return this.hasHeader&&(e=e.skip(1)),e.map(e=>this.makeDataElement(e))}makeDataElement(e){let t=this.parseRow(e),n={},r={};for(let i=0;i<this.fullColumnNames.length;i++){let a=this.fullColumnNames[i],o=this.columnConfigs?this.columnConfigs[a]:null;if(!this.configuredColumnsOnly||o){let s=t[i],c=null;if(s===``){if(o&&o.default!==void 0)c=o.default;else if(o&&(o.required||o.isLabel))throw Error(`Required column ${a} is empty in this line: ${e}`);else c=void 0}else{let e=Number(s);if(isNaN(e))c=o&&o.dtype===`bool`?this.getBoolean(s):s;else if(!o||!o.dtype)c=e;else switch(o.dtype){case`float32`:c=e;break;case`int32`:c=Math.floor(e);break;case`bool`:c=this.getBoolean(s);break;default:c=e}}o&&o.isLabel?r[a]=c:n[a]=c}}return Object.keys(r).length===0?n:{xs:n,ys:r}}getBoolean(e){return+(e===`1`||e.toLowerCase()===`true`)}parseRow(e,t=!0){let n=[],r=0,i=e.length,a=FE;for(let t=0;t<i;t++)switch(a){case FE:switch(e.charAt(t)){case PE:r=t+1,a=LE;break;case this.delimiter:if(r=t+1,this.delimiter===` `&&this.delimWhitespace)break;n.push(``),a=FE;break;default:a=IE,r=t}break;case IE:e.charAt(t)===this.delimiter&&(n.push(e.substring(r,t)),a=FE,r=t+1);break;case LE:e.charAt(t)===PE&&(a=RE);break;case RE:switch(e.charAt(t)){case this.delimiter:n.push(e.substring(r,t-1)),a=FE,r=t+1;break;case PE:a=LE;break;default:a=zE}break;case zE:e.charAt(t)===PE&&(a=LE)}if(a===RE?n.push(e.substring(r,i-1)):n.push(e.substring(r)),t&&n.length!==this.fullColumnNames.length)throw Error(`Invalid row in csv file. Should have ${this.fullColumnNames.length} elements in a row, but got ${n}`);return n}},tD=class e extends uE{constructor(e){super(),this.microphoneConfig=e,this.isClosed=!1,this.fftSize=e.fftSize||1024;let t=Math.log2(this.fftSize);if(this.fftSize<0||t<4||t>14||!Number.isInteger(t))throw Error(`Invalid fftSize: it must be a power of 2 between 2 to 4 and 2 to 14, but got ${this.fftSize}`);if(this.numFrames=e.numFramesPerSpectrogram||43,this.sampleRateHz=e.sampleRateHz,this.columnTruncateLength=e.columnTruncateLength||this.fftSize,this.audioTrackConstraints=e.audioTrackConstraints,this.smoothingTimeConstant=e.smoothingTimeConstant||0,this.includeSpectrogram=e.includeSpectrogram!==!1,this.includeWaveform=e.includeWaveform===!0,!this.includeSpectrogram&&!this.includeWaveform)throw Error(`Both includeSpectrogram and includeWaveform are false. At least one type of data should be returned.`)}summary(){return`microphone`}static async create(t={}){if(!A().get(`IS_BROWSER`))throw Error(`microphone API is only supported in browser environment.`);let n=new e(t);return await n.start(),n}async start(){try{this.stream=await navigator.mediaDevices.getUserMedia({audio:this.audioTrackConstraints==null||this.audioTrackConstraints,video:!1})}catch(e){throw Error(`Error thrown while initializing video stream: ${e.message}`)}if(!this.stream)throw Error(`Could not obtain audio from microphone.`);let e=window.AudioContext||window.webkitAudioContext;if(this.audioContext=new e,!this.sampleRateHz)this.sampleRateHz=this.audioContext.sampleRate;else if(this.audioContext.sampleRate!==this.sampleRateHz)throw Error(`Mismatch in sampling rate: Expected: ${this.sampleRateHz}; Actual: ${this.audioContext.sampleRate}`);let t=this.audioContext.createMediaStreamSource(this.stream);this.analyser=this.audioContext.createAnalyser(),this.analyser.fftSize=this.fftSize*2,this.analyser.smoothingTimeConstant=this.smoothingTimeConstant,t.connect(this.analyser),this.freqData=new Float32Array(this.fftSize),this.timeData=new Float32Array(this.fftSize)}async next(){if(this.isClosed)return{value:null,done:!0};let e,t,n=await this.getAudioData();if(this.includeSpectrogram){let t=this.flattenQueue(n.freqDataQueue);e=this.getTensorFromAudioDataArray(t,[this.numFrames,this.columnTruncateLength,1])}if(this.includeWaveform){let e=this.flattenQueue(n.timeDataQueue);t=this.getTensorFromAudioDataArray(e,[this.numFrames*this.fftSize,1])}return{value:{spectrogram:e,waveform:t},done:!1}}async capture(){return(await this.next()).value}async getAudioData(){let e=[],t=[],n=0;return new Promise(r=>{let i=setInterval(()=>{this.includeSpectrogram&&(this.analyser.getFloatFrequencyData(this.freqData),this.freqData[0]===-1/0&&r({freqDataQueue:e,timeDataQueue:t}),e.push(this.freqData.slice(0,this.columnTruncateLength))),this.includeWaveform&&(this.analyser.getFloatTimeDomainData(this.timeData),t.push(this.timeData.slice())),++n===this.numFrames&&(clearInterval(i),r({freqDataQueue:e,timeDataQueue:t}))},this.fftSize/this.sampleRateHz*1e3)})}stop(){this.isClosed||(this.isClosed=!0,this.analyser.disconnect(),this.audioContext.close(),this.stream!=null&&this.stream.getTracks().length>0&&this.stream.getTracks()[0].stop())}toArray(){throw Error(`Can not convert infinite audio stream to array.`)}getSampleRate(){return this.sampleRateHz}flattenQueue(e){let t=e[0].length,n=new Float32Array(e.length*t);return e.forEach((e,r)=>n.set(e,r*t)),n}getTensorFromAudioDataArray(e,t){let n=new Float32Array(L(t));return n.set(e,n.length-e.length),ye(n,t)}},nD=class e extends uE{constructor(e,t){if(super(),this.webcamVideoElement=e,this.webcamConfig=t,this.isClosed=!0,this.resize=!1,this.needToResize()){if(this.resize=!0,this.cropSize=[this.webcamConfig.resizeHeight,this.webcamConfig.resizeWidth],this.cropBoxInd=tg([0],`int32`),this.webcamConfig.centerCrop){let e=+this.webcamConfig.resizeWidth/this.webcamVideoElement.width,t=+this.webcamConfig.resizeHeight/this.webcamVideoElement.height,n=(1-e)/2,r=(1-t)/2,i=n+e,a=t+r;this.cropBox=ng([r,n,a,i],[1,4])}else this.cropBox=ng([0,0,1,1],[1,4])}}summary(){return`webcam`}static async create(t,n={}){if(!A().get(`IS_BROWSER`))throw Error(`tf.data.webcam is only supported in browser environment.`);if(!t){if(t=document.createElement(`video`),!n.resizeWidth||!n.resizeHeight)throw Error(`Please provide webcam video element, or resizeWidth and resizeHeight to create a hidden video element.`);t.width=n.resizeWidth,t.height=n.resizeHeight}let r=new e(t,n);return await r.start(),r}async start(){this.webcamConfig.facingMode&&O(this.webcamConfig.facingMode===`user`||this.webcamConfig.facingMode===`environment`,()=>`Invalid webcam facing mode: ${this.webcamConfig.facingMode}. Please provide 'user' or 'environment'`);try{this.stream=await navigator.mediaDevices.getUserMedia({video:{deviceId:this.webcamConfig.deviceId,facingMode:this.webcamConfig.facingMode?this.webcamConfig.facingMode:`user`,width:this.webcamVideoElement.width,height:this.webcamVideoElement.height}})}catch(e){throw e.message=`Error thrown while initializing video stream: ${e.message}`,e}if(!this.stream)throw Error(`Could not obtain video from webcam.`);try{this.webcamVideoElement.srcObject=this.stream}catch(e){console.log(e),this.webcamVideoElement.src=window.URL.createObjectURL(this.stream)}return this.webcamVideoElement.play(),this.isClosed=!1,new Promise(e=>{this.webcamVideoElement.onloadedmetadata=()=>{e()}})}async next(){if(this.isClosed)return{value:null,done:!0};let e;try{e=L1(this.webcamVideoElement)}catch(e){throw Error(`Error thrown converting video to pixels: ${JSON.stringify(e)}`)}if(this.resize)try{return{value:this.cropAndResizeFrame(e),done:!1}}catch(e){throw Error(`Error thrown cropping the video: ${e.message}`)}finally{e.dispose()}return{value:e,done:!1}}needToResize(){return!(!this.webcamConfig.resizeWidth||!this.webcamConfig.resizeHeight||this.webcamVideoElement.width===this.webcamConfig.resizeWidth&&this.webcamVideoElement.height===this.webcamConfig.resizeHeight)}cropAndResizeFrame(e){return M(()=>{let t=tp(E(e,`float32`),0),n;n=F_.cropAndResize(t,this.cropBox,this.cropBoxInd,this.cropSize,`bilinear`);let r=n.shape;return I(n,r.slice(1))})}async capture(){return(await this.next()).value}stop(){this.stream.getTracks().forEach(e=>e.stop());try{this.webcamVideoElement.srcObject=null}catch(e){console.log(e),this.webcamVideoElement.src=null}this.isClosed=!0}toArray(){throw Error(`Can not convert infinite video stream to array.`)}},rD=class{},iD=class extends uE{split(e){return new aD(this,e)}},aD=class extends iD{constructor(e,t){super(),this.upstream=e,this.impl=new oD(e,t)}summary(){return this.impl.summary()}async next(){return this.impl.next()}},oD=class extends xE{constructor(e,t){super(),this.upstream=e,this.separator=t,this.carryover=``}summary(){return`${this.upstream.summary()} -> Split('${this.separator}')`}async pump(){let e=await this.upstream.next();if(e.done)return this.carryover!==``&&(this.outputQueue.push(this.carryover),this.carryover=``,!0);let t=e.value.split(this.separator);t[0]=this.carryover+t[0];for(let e of t.slice(0,-1))this.outputQueue.push(e);return this.carryover=t[t.length-1],!0}},sD=class extends uE{decodeUTF8(){return new cD(this)}},cD=class extends iD{constructor(e){super(),this.upstream=e,this.impl=new lD(e)}summary(){return this.impl.summary()}async next(){return this.impl.next()}},lD=class extends xE{constructor(e){if(super(),this.upstream=e,A().get(`IS_BROWSER`))this.decoder=new TextDecoder(`utf-8`);else{let{StringDecoder:e}=Ln();this.decoder=new e(`utf8`)}}summary(){return`${this.upstream.summary()} -> Utf8`}async pump(){let e=await this.upstream.next(),t,n;return!e.done&&(t=e.value,n=A().get(`IS_BROWSER`)?this.decoder.decode(t,{stream:!0}):this.decoder.write(Buffer.from(t.buffer)),this.outputQueue.push(n),!0)}},uD=class extends sD{constructor(e,t={}){super(),this.file=e,this.options=t,O(e instanceof Uint8Array||(A().get(`IS_BROWSER`)?e instanceof File||e instanceof Blob:!1),()=>`FileChunkIterator only supports File, Blob and Uint8Array right now.`),this.offset=t.offset||0,this.chunkSize=t.chunkSize||1048576}summary(){return`FileChunks ${this.file}`}async next(){return this.offset>=(this.file instanceof Uint8Array?this.file.byteLength:this.file.size)?{value:null,done:!0}:{value:await new Promise((e,t)=>{let n=this.offset+this.chunkSize;if(this.file instanceof Uint8Array)e(new Uint8Array(this.file.slice(this.offset,n)));else{let r=new FileReader;r.onload=n=>{let i=r.result;if(i instanceof ArrayBuffer&&(i=new Uint8Array(i)),!(i instanceof Uint8Array))return t(TypeError(`FileReader returned unknown type.`));e(i)},r.onabort=e=>t(Error(`Aborted`)),r.onerror=e=>t(Error(e.type));let i=this.file.slice(this.offset,n);r.readAsArrayBuffer(i)}this.offset=n}),done:!1}}};async function dD(e,t={},n){let r,i;typeof e==`string`?r=e:(r=e.url,i=fD(e));let a=await(n||c)(r,i);if(a.ok)return new uD(new Uint8Array(await a.arrayBuffer()),t);throw Error(a.statusText)}var fD=e=>({method:e.method,headers:e.headers,body:e.body,mode:e.mode,credentials:e.credentials,cache:e.cache,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity});function pD(e){return typeof e==`string`&&e.slice(0,7)===`file://`}var mD=class extends rD{constructor(e,t={}){super(),this.input=e,this.options=t}async iterator(){if(pD(this.input)&&A().get(`IS_NODE`)){let e=Ln();this.input=e.readFileSync(this.input.slice(7))}return new uD(this.input,this.options)}},hD=class extends rD{constructor(e,t={}){super(),this.url=e,this.fileOptions=t}async iterator(){return pD(this.url)?new mD(this.url,this.fileOptions).iterator():dD(this.url,this.fileOptions)}};function gD(e,t={}){return new eD(new hD(e),t)}function _D(e){let t=cE(e);return kE(async()=>t)}function vD(e){return kE(async()=>{let t=await e();return cE(()=>t.next())})}async function yD(e,t){return nD.create(e,t)}async function bD(e){return tD.create(e)}var xD=`4.22.0`,SD=e({CSVDataset:()=>eD,Dataset:()=>OE,FileDataSource:()=>mD,TextLineDataset:()=>NE,URLDataSource:()=>hD,array:()=>AE,csv:()=>gD,func:()=>_D,generator:()=>vD,microphone:()=>bD,version_data:()=>xD,webcam:()=>yD,zip:()=>jE}),CD=hg,wD=class e extends vc{nextDataId(){return e.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new _c(this,ur())}write(e,t,n){this.firstUse&&(this.firstUse=!1,A().get(`IS_NODE`)&&pi(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let r={id:this.nextDataId()};return this.data.set(r,{values:e,dtype:n,refCount:1}),r}makeTensorInfo(e,t,n){let r;if(t===`string`&&n!=null&&n.length>0&&tc(n[0])){let i=n.map(e=>An(e));r=this.write(i,e,t)}else r=this.write(n,e,t);return{dataId:r,shape:e,dtype:t}}refCount(e){return this.data.has(e)?this.data.get(e).refCount:0}incRef(e){let t=this.data.get(e);t.refCount++}decRef(e){if(this.data.has(e)){let t=this.data.get(e);t.refCount--}}move(e,t,n,r,i){this.data.set(e,{values:t,dtype:r,refCount:i})}numDataIds(){return this.data.numDataIds()}async read(e){return this.readSync(e)}readSync(e){let{dtype:t,complexTensorInfos:n}=this.data.get(e);if(t===`complex64`){let e=this.readSync(n.real.dataId),t=this.readSync(n.imag.dataId);return Oc(e,t)}return Cn(this.data.get(e).values,t)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype===`string`)try{let n=t.map(e=>xc(e));return In(e.shape,e.dtype,n)}catch{throw Error(`Failed to decode encoded string bytes into utf-8`)}return In(e.shape,e.dtype,t)}makeOutput(e,t,n){return ur().makeTensorFromTensorInfo(this.makeTensorInfo(t,n,e),this)}disposeData(e,t=!1){if(this.data.has(e)){if(this.data.get(e).refCount--,!t&&this.data.get(e).refCount>0)return!1;let{complexTensorInfos:n}=this.data.get(e);n!=null&&(this.disposeData(n.real.dataId,!0),this.disposeData(n.imag.dataId,!0)),this.data.delete(e)}return!0}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}async time(e){let t=ni();return e(),{kernelMs:ni()-t}}memory(){return{unreliable:!0,reasons:[`The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less.`]}}where(e){U([e],`where`);let t=this.readSync(e.dataId);return CD(e.shape,t)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};wD.nextDataId=0;var TD=`4.22.0`;vr(`cpu`,()=>new wD,1);var ED=ad(`Elu`,e=>e>=0?e:Math.exp(e)-1),DD={kernelName:`Elu`,backendName:`cpu`,kernelFunc:ED};function OD(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{alpha:a}=r;U([i],`leakyRelu`);let o=L(i.shape),s=n.data.get(i.dataId).values,c=Dt(`float32`,o);for(let e=0;e<s.length;e++)c[e]=s[e]<0?a*s[e]:s[e];return n.makeTensorInfo(i.shape,`float32`,c)}var kD={kernelName:b,backendName:`cpu`,kernelFunc:OD},AD=Iu((e,t)=>e<0?t*e:e);function jD(e){let{inputs:t,backend:n}=e,{x:r,alpha:i}=t;U([r,i],`prelu`);let a=n.data.get(r.dataId).values,o=n.data.get(i.dataId).values,[s,c]=AD(r.shape,i.shape,a,o,`float32`);return n.makeTensorInfo(c,`float32`,s)}var MD={kernelName:wo,backendName:`cpu`,kernelFunc:jD},ND=ad(No,e=>Math.max(0,e)),PD={kernelName:No,backendName:`cpu`,kernelFunc:ND},FD=ad(Po,e=>Math.min(Math.max(0,e),6)),ID={kernelName:Po,backendName:`cpu`,kernelFunc:FD};function LD(e,t,n,r,i){if(n===`linear`)return it({inputs:{x:t},backend:e});if(n===`relu`)return ND({inputs:{x:t},backend:e});if(n===`elu`)return ED({inputs:{x:t},backend:e});if(n===`relu6`)return FD({inputs:{x:t},backend:e});if(n===`prelu`)return jD({inputs:{x:t,alpha:r},backend:e});if(n===`leakyrelu`)return OD({inputs:{x:t},backend:e,attrs:{alpha:i}});if(n===`sigmoid`)return rd({inputs:{x:t},backend:e});throw Error(`Activation ${n} has not been implemented for the CPU backend.`)}function RD(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{shape:a}=r,o=L(i.shape),s=bc(a,o),c=L(s);O(o===c,()=>`The new shape (${s}) has ${c} elements and the old shape (${i.shape}) has ${o} elements. The new shape and old shape must have the same number of elements.`),n.incRef(i.dataId);let l=n.data.get(i.dataId);if(l.complexTensorInfos!=null){let e=l.complexTensorInfos.real,t=l.complexTensorInfos.imag;e.shape=s,t.shape=s}return{dataId:i.dataId,shape:s,dtype:i.dtype}}var zD={kernelName:Fo,backendName:`cpu`,kernelFunc:RD};function eO(e){let{inputs:t,backend:n,attrs:r}=e,{a:i,b:a}=t,{transposeA:o,transposeB:s}=r;U([i,a],`matMul`);let c=i.shape.length,l=a.shape.length,u=o?i.shape[c-2]:i.shape[c-1],d=s?a.shape[l-1]:a.shape[l-2],f=o?i.shape[c-1]:i.shape[c-2],p=s?a.shape[l-2]:a.shape[l-1],m=i.shape.slice(0,-2),h=a.shape.slice(0,-2),g=L(m),_=L(h),v=R(i.shape.slice(0,-2),a.shape.slice(0,-2)).concat([f,p]);O(u===d,()=>`Error in matMul: inner shapes (${u}) and (${d}) of Tensors with shapes ${i.shape} and ${a.shape} and transposeA=${o} and transposeB=${s} must match.`);let y=o?[g,u,f]:[g,f,u],b=s?[_,p,d]:[_,d,p],x=RD({inputs:{x:i},backend:n,attrs:{shape:y}}),S=RD({inputs:{x:a},backend:n,attrs:{shape:b}}),C=o?x.shape[1]:x.shape[2],w=o?x.shape[2]:x.shape[1],T=s?S.shape[1]:S.shape[2],ee=Math.max(g,_),te=n.data.get(x.dataId).values,ne=n.data.get(S.dataId).values,re=N(x.shape),ie=N(S.shape),[ae,oe,se]=o?[re[0],1,re[1]]:[re[0],re[1],1],[ce,le,ue]=s?[1,ie[1],ie[0]]:[ie[1],1,ie[0]],de=w*T,fe=In([ee,w,T],x.dtype),pe=fe.values,me=n.blockSize;for(let e=0;e<ee;e++){let t=e%g,n=e%_;for(let r=0;r<w;r+=me){let i=Math.min(r+me,w);for(let a=0;a<T;a+=me){let o=Math.min(a+me,T);for(let s=0;s<C;s+=me){let c=Math.min(s+me,C);for(let l=r;l<i;l++)for(let r=a;r<o;r++){let i=0;for(let e=s;e<c;e++){let a=te[t*ae+l*oe+e*se],o=ne[e*ce+r*le+n*ue];i+=a*o}pe[e*de+(l*T+r)]+=i}}}}}return n.disposeIntermediateTensorInfo(x),n.disposeIntermediateTensorInfo(S),n.makeTensorInfo(v,fe.dtype,fe.values)}var tO={kernelName:Mi,backendName:`cpu`,kernelFunc:eO},nO={kernelName:js,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{a:i,b:a,bias:o,preluActivationWeights:s}=t,{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:d}=r,f,p,m,h=[];f=eO({inputs:{a:i,b:a},attrs:{transposeA:c,transposeB:l},backend:n}),o&&(p=gu({inputs:{a:f,b:o},backend:n}),h.push(f),f=p),u&&(m=LD(n,f,u,s,d),h.push(f),f=m);for(let e of h)n.disposeIntermediateTensorInfo(e);return f}},rO=ad(hi,e=>Math.acos(e)),iO={kernelName:hi,backendName:`cpu`,kernelFunc:rO},aO=ad(gi,e=>Math.acosh(e)),oO={kernelName:gi,backendName:`cpu`,kernelFunc:aO},sO={kernelName:vi,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,r=t;U(t,`addN`);let i=r.map(e=>n.data.get(e.dataId).values),a=In(r[0].shape,r[0].dtype),o=a.values;for(let e=0;e<r.length;e++){let t=i[e];for(let e=0;e<o.length;e++)o[e]+=t[e]}return n.makeTensorInfo(a.shape,a.dtype,a.values)}},cO={kernelName:`All`,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r;U(i,`all`);let s=V(a,i.shape),c=s,l=on(c,i.shape.length),u=i;l!=null&&(u=gd({inputs:{x:i},backend:n,attrs:{perm:l}}),c=sn(c.length,i.shape.length)),rn(`all`,c,u.shape.length);let[d,f]=Ea(u.shape,c),p=L(f),m=ac(L(d),u.dtype),h=n.data.get(u.dataId).values;for(let e=0;e<m.length;++e){let t=e*p,n=h[t];for(let e=0;e<p;++e){let r=h[t+e];n&&=r}m[e]=n}l!=null&&n.disposeIntermediateTensorInfo(u);let g=n.makeTensorInfo(d,u.dtype,m);if(o){let e=an(d,s),t=RD({inputs:{x:g},backend:n,attrs:{shape:e}});return n.disposeIntermediateTensorInfo(g),t}return g}},lO={kernelName:`Any`,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r;U(i,`any`);let s=V(a,i.shape),c=s,l=on(c,i.shape.length),u=i;l!=null&&(u=gd({inputs:{x:i},backend:n,attrs:{perm:l}}),c=sn(c.length,i.shape.length)),rn(`any`,c,u.shape.length);let[d,f]=Ea(u.shape,c),p=L(f),m=ac(L(d),u.dtype),h=n.data.get(u.dataId).values;for(let e=0;e<m.length;++e){let t=e*p,n=h[t];for(let e=0;e<p;++e){let r=h[t+e];n||=r}m[e]=n}l!=null&&n.disposeIntermediateTensorInfo(u);let g=n.makeTensorInfo(d,u.dtype,m);if(o){let e=an(d,s),t=RD({inputs:{x:g},backend:n,attrs:{shape:e}});return n.disposeIntermediateTensorInfo(g),t}return g}},uO={kernelName:xi,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a}=r;U(i,`argMax`);let o=V(a,i.shape),s=on(o,i.shape.length),c=i,l=[];s!=null&&(c=gd({inputs:{x:i},backend:n,attrs:{perm:s}}),l.push(c),o=sn(o.length,c.shape.length)),o=[o[0]],rn(`argMax`,o,c.shape.length);let[u,d]=Ea(c.shape,o),f=L(u),p=ac(f,`int32`),m=L(d),h=n.data.get(c.dataId).values;for(let e=0;e<p.length;++e){let t=e*m,n=h[t],r=0;for(let e=0;e<m;++e){let i=h[t+e];i>n&&(n=i,r=e)}p[e]=r}return l.forEach(e=>n.disposeIntermediateTensorInfo(e)),n.makeTensorInfo(u,`int32`,p)}},dO={kernelName:Si,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a}=r;U(i,`argMin`);let o=V(a,i.shape),s=on(o,i.shape.length),c=i,l=[];s!=null&&(c=gd({inputs:{x:i},backend:n,attrs:{perm:s}}),l.push(c),o=sn(o.length,c.shape.length)),o=[o[0]],rn(`argMin`,o,c.shape.length);let[u,d]=Ea(c.shape,o),f=L(u),p=ac(f,`int32`),m=L(d),h=n.data.get(c.dataId).values;for(let e=0;e<p.length;++e){let t=e*m,n=h[t],r=0;for(let e=0;e<m;++e){let i=h[t+e];i<n&&(n=i,r=e)}p[e]=r}return l.forEach(e=>n.disposeIntermediateTensorInfo(e)),n.makeTensorInfo(u,`int32`,p)}},fO=ad(ne,e=>Math.asin(e)),pO={kernelName:ne,backendName:`cpu`,kernelFunc:fO},mO=ad(wi,e=>Math.asinh(e)),hO={kernelName:wi,backendName:`cpu`,kernelFunc:mO},gO=ad(Ti,e=>Math.atan(e)),_O={kernelName:Ti,backendName:`cpu`,kernelFunc:gO},vO=Iu((e,t)=>Math.atan2(e,t)),yO=Al(ge,vO),bO={kernelName:ge,backendName:`cpu`,kernelFunc:yO},xO=ad(le,e=>Math.atanh(e)),SO={kernelName:le,backendName:`cpu`,kernelFunc:xO};function CO(e,t,n,r,i,a){let o=i.strideHeight,s=i.strideWidth,c=i.dilationHeight,l=i.dilationWidth,u=i.effectiveFilterHeight,d=i.effectiveFilterWidth,f=i.padInfo.top,p=i.padInfo.left,m=a===`max`?-1/0:1/0,h=In(i.outShape,n),g=h.values,_=i.outShape[1]*i.outShape[2]*i.outShape[3],v=i.outShape[2]*i.outShape[3],y=i.outShape[3];for(let t=0;t<i.batchSize;++t){let n=t*_,h=t*r[0];for(let t=0;t<i.inChannels;++t)for(let _=0;_<i.outHeight;++_){let b=_*o-f,x=Math.max(0,b),S=Math.min(i.inHeight,u+b),C=n+_*v;for(let n=0;n<i.outWidth;++n){let o=n*s-p,u=Math.max(0,o),f=Math.min(i.inWidth,d+o),_=m,v=0,b=0;for(let n=x;n<S;n+=c){let i=h+n*r[1];for(let n=u;n<f;n+=l){let o=e[i+n*r[2]+t];a===`max`&&o>_?_=o:a===`avg`&&(v+=o,b++)}if(isNaN(_))break}let w=C+n*y+t;g[w]=a===`avg`?v/b:_}}}return h}function wO(e,t,n,r,i=!1,a=!1){let o=In(r.outShape,`int32`),s=r.strideHeight,c=r.strideWidth,l=r.dilationHeight,u=r.dilationWidth,d=r.effectiveFilterHeight,f=r.effectiveFilterWidth,p=r.padInfo.top,m=r.padInfo.left,h=In(t,n,e);for(let e=0;e<r.batchSize;++e)for(let t=0;t<r.inChannels;++t)for(let n=0;n<r.outHeight;++n){let g=n*s-p,_=g;for(;_<0;)_+=l;let v=Math.min(r.inHeight,d+g);for(let s=0;s<r.outWidth;++s){let d=s*c-m,p=d;for(;p<0;)p+=u;let y=Math.min(r.inWidth,f+d),b=-1/0,x=-1;for(let n=_;n<v;n+=l){let o=n-g;for(let s=p;s<y;s+=u){let c=s-d,l=h.get(e,n,s,t);l>b&&(b=l,x=i?a?((e*r.inHeight+n)*r.inWidth+s)*r.inChannels+t:(n*r.inWidth+s)*r.inChannels+t:o*f+c)}}o.set(x,e,n,s,t)}}return o}function TO(e,t,n,r,i,a){let o=i.strideDepth,s=i.strideHeight,c=i.strideWidth,l=i.dilationDepth,u=i.dilationHeight,d=i.dilationWidth,f=i.effectiveFilterDepth,p=i.effectiveFilterHeight,m=i.effectiveFilterWidth,h=i.padInfo.front,g=i.padInfo.top,_=i.padInfo.left,v=a===`max`?-1/0:1/0,y=In(i.outShape,n),b=y.values,x=i.outShape[1]*i.outShape[2]*i.outShape[3]*i.outShape[4],S=i.outShape[2]*i.outShape[3]*i.outShape[4],C=i.outShape[3]*i.outShape[4],w=i.outShape[4];for(let t=0;t<i.batchSize;++t){let n=t*x,y=t*r[0];for(let t=0;t<i.inChannels;++t)for(let x=0;x<i.outDepth;++x){let T=x*o-h,ee=T;for(;ee<0;)ee+=l;let te=Math.min(i.inDepth,f+T),ne=n+x*S;for(let n=0;n<i.outHeight;++n){let o=n*s-g,f=o;for(;f<0;)f+=u;let h=Math.min(i.inHeight,p+o),x=ne+n*C;for(let n=0;n<i.outWidth;++n){let o=n*c-_,s=o;for(;s<0;)s+=d;let p=Math.min(i.inWidth,m+o),g=x+n*w,S=v,C=0,T=0;for(let n=ee;n<te;n+=l){let i=y+n*r[1];for(let n=f;n<h;n+=u){let o=i+n*r[2];for(let n=s;n<p;n+=d){let i=e[o+n*r[3]+t];if(a===`max`&&i>S?S=i:a===`avg`&&(C+=i,T++),isNaN(S))break}if(isNaN(S))break}if(isNaN(S))break}let ne=g+t;b[ne]=a===`avg`?C/Math.max(T,1):S}}}}return y}var EO={kernelName:Oi,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t;U(i,`avgPool`);let{filterSize:a,strides:o,pad:s,dimRoundingMode:c}=r;O(Tn(o,1),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${o} and dilations '1'`);let l=Sn(i.shape,a,o,1,s,c),u;if(l.filterWidth===1&&l.filterHeight===1&&Fs(l.inShape,l.outShape))u=it({inputs:{x:i},backend:n});else{let e=n.data.get(i.dataId).values,t=N(i.shape),r=CO(e,i.shape,i.dtype,t,l,`avg`);u=n.makeTensorInfo(l.outShape,i.dtype,r.values)}return u}},DO={kernelName:ki,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{filterSize:a,strides:o,pad:s,dimRoundingMode:c,dataFormat:l}=r;U(i,`avgPool3d`);let u=re(i.shape,a,o,1,s,c,l),d=TO(n.data.get(i.dataId).values,i.shape,i.dtype,N(i.shape),u,`avg`);return n.makeTensorInfo(d.shape,`float32`,d.values)}},OO={kernelName:p,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,{filterSize:o,strides:s,pad:c,dimRoundingMode:l}=r;U([i,a],`avgPool3DGrad`);let u=re(a.shape,o,s,1,c,l),d=u.strideDepth,f=u.strideHeight,p=u.strideWidth,m=u.filterDepth,h=u.filterHeight,g=u.filterWidth,_=u.dilationDepth,v=u.dilationHeight,y=u.dilationWidth,b=u.effectiveFilterDepth,x=u.effectiveFilterHeight,S=u.effectiveFilterWidth,C=b-1-u.padInfo.front,w=S-1-u.padInfo.left,T=x-1-u.padInfo.top,ee=In(a.shape,`float32`),te=1/(m*h*g),ne=n.bufferSync(i);for(let e=0;e<u.batchSize;++e)for(let t=0;t<u.inChannels;++t)for(let n=0;n<u.inDepth;++n)for(let r=0;r<u.inHeight;++r)for(let i=0;i<u.inWidth;++i){let a=n-C,o=r-T,s=i-w,c=0;for(let n=0;n<b;n+=_){let r=(a+n)/d;if(!(r<0||r>=u.outDepth||Math.floor(r)!==r))for(let n=0;n<x;n+=v){let i=(o+n)/f;if(!(i<0||i>=u.outHeight||Math.floor(i)!==i))for(let n=0;n<S;n+=y){let a=(s+n)/p;if(a<0||a>=u.outWidth||Math.floor(a)!==a)continue;let o=ne.get(e,r,i,a,t);c+=o}}}ee.set(c*te,e,n,r,i,t)}return n.makeTensorInfo(ee.shape,ee.dtype,ee.values)}},kO={kernelName:ji,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,o=a;U([i,a],`avgPoolGrad`);let{filterSize:s,strides:c,pad:l}=r,u=Sn(o.shape,s,c,1,l),d=u.strideHeight,f=u.strideWidth,p=u.filterHeight,m=u.filterWidth,h=u.dilationHeight,g=u.dilationWidth,_=u.effectiveFilterHeight,v=u.effectiveFilterWidth,y=v-1-u.padInfo.left,b=_-1-u.padInfo.top,x=In(o.shape,`float32`),S=1/(p*m),C=n.data.get(i.dataId).values,w=In(i.shape,`float32`,C);for(let e=0;e<u.batchSize;++e)for(let t=0;t<u.inChannels;++t)for(let n=0;n<u.inHeight;++n)for(let r=0;r<u.inWidth;++r){let i=n-b,a=r-y,o=0;for(let n=0;n<_;n+=h){let r=(i+n)/d;if(!(r<0||r>=u.outHeight||Math.floor(r)!==r))for(let n=0;n<v;n+=g){let i=(a+n)/f;if(i<0||i>=u.outWidth||Math.floor(i)!==i)continue;let s=w.get(e,r,i,t);o+=s}}x.set(o*S,e,n,r,t)}return n.makeTensorInfo(x.shape,x.dtype,x.values)}},AO={kernelName:Ta,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,scale:a,offset:o,mean:s,variance:c}=t;O(s.shape.length===c.shape.length,()=>`Batch normalization gradient requires mean and variance to have equal ranks.`),O(o==null||s.shape.length===o.shape.length,()=>`Batch normalization gradient requires mean and offset to have equal ranks.`),O(a==null||s.shape.length===a.shape.length,()=>`Batch normalization gradient requires mean and scale to have equal ranks.`),U([i,s,c,a,o],`batchNorm`);let{varianceEpsilon:l}=r;l??=.001;let u=n.data.get(i.dataId).values,d=n.data.get(s.dataId).values,f=n.data.get(c.dataId).values,p=a?n.data.get(a.dataId).values:new Float32Array([1]),m=o?n.data.get(o.dataId).values:new Float32Array([0]),h=new Float32Array(u.length),g=m.length,_=p.length,v=f.length,y=d.length,b=0,x=0,S=0,C=0;for(let e=0;e<u.length;++e)h[e]=m[b++]+(u[e]-d[x++])*p[S++]/Math.sqrt(f[C++]+l),b>=g&&(b=0),x>=y&&(x=0),S>=_&&(S=0),C>=v&&(C=0);return n.makeTensorInfo(i.shape,i.dtype,h)}},jO={kernelName:Ni,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:a}=t,{blockShape:o,crops:s}=r;U([a],`batchToSpaceND`);let c=o.reduce((e,t)=>e*t),l=zc(a.shape,o,c),u=Dc(l.length,o.length),d=i(a.shape,o,c),f=et(s,o.length),p=tt(d,s,o.length),m=RD({inputs:{x:a},backend:n,attrs:{shape:l}}),h=gd({inputs:{x:m},backend:n,attrs:{perm:u}}),g=RD({inputs:{x:h},backend:n,attrs:{shape:d}}),_=hc({inputs:{x:g},backend:n,attrs:{begin:f,size:p}});return n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(h),n.disposeIntermediateTensorInfo(g),_}},MO={kernelName:Pi,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,weights:a}=t,{size:o}=r,s=n.data.get(i.dataId).values,c=n.data.get(a.dataId).values,l=hu(s,c,a.dtype,a.shape,o);return n.makeTensorInfo([o],a.dtype,l)}},NO={kernelName:Ii,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{s0:r,s1:i}=t,a=n.data.get(r.dataId).values,o=n.data.get(i.dataId).values,s=R(Array.from(a),Array.from(o));return n.makeTensorInfo([s.length],`int32`,Int32Array.from(s))}},PO=ad(x,(e,t)=>e>t.clipValueMax?t.clipValueMax:e<t.clipValueMin?t.clipValueMin:e),FO={kernelName:x,backendName:`cpu`,kernelFunc:PO},IO={kernelName:ze,backendName:`cpu`,kernelFunc:e=>{let{x:t}=e.inputs,n=e.backend,r=new Float32Array(L(t.shape)),i=n.data.get(t.dataId),a=i.complexTensorInfos.real,o=i.complexTensorInfos.imag,s=n.data.get(a.dataId).values,c=n.data.get(o.dataId).values;for(let e=0;e<s.length;e++){let t=s[e],n=c[e];r[e]=Math.hypot(t,n)}return n.makeOutput(r,t.shape,`float32`)}};function LO(e){let{inputs:t,backend:n}=e,{input:r}=t,i=n.data.get(r.dataId).complexTensorInfos.imag,a=n.data.get(i.dataId).values;return n.makeTensorInfo(i.shape,i.dtype,a)}var RO={kernelName:Pa,backendName:`cpu`,kernelFunc:LO};function zO(e){let{inputs:t,backend:n,attrs:r}=e,{axis:i}=r,a=V(i,t[0].shape)[0],o=t.map(e=>e.shape);lt(o,a);let s=ut(t.map(e=>e.shape),a);if(L(s)===0)return n.makeTensorInfo(s,t[0].dtype,[]);let c=t.filter(e=>L(e.shape)>0);if(c.length===1)return it({inputs:{x:c[0]},backend:n});if(c[0].dtype===`complex64`){let e=c.map(e=>ed({inputs:{input:e},backend:n})),t=c.map(e=>LO({inputs:{input:e},backend:n})),r=zO({inputs:e,backend:n,attrs:{axis:a}}),i=zO({inputs:t,backend:n,attrs:{axis:a}}),o=st({inputs:{real:r,imag:i},backend:n});return e.forEach(e=>n.disposeIntermediateTensorInfo(e)),t.forEach(e=>n.disposeIntermediateTensorInfo(e)),n.disposeIntermediateTensorInfo(r),n.disposeIntermediateTensorInfo(i),o}let l=c.map(e=>{let t=[-1,L(e.shape.slice(a))];return RD({inputs:{x:e},backend:n,attrs:{shape:t}})}),u=l.map(e=>({vals:n.data.get(e.dataId).values,shape:e.shape}));s=ut(l.map(e=>e.shape),1);let d=l[0].shape[0]===1,f=Ao(u,s,t[0].dtype,d),p=ut(c.map(e=>e.shape),a),m=n.makeTensorInfo(p,t[0].dtype,f);return l.forEach(e=>n.disposeIntermediateTensorInfo(e)),m}var ek={kernelName:As,backendName:`cpu`,kernelFunc:zO};function tk(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dataFormat:c,dilations:l,dimRoundingMode:u}=r;U([i,a],`conv2d`);let d=wn(c),f=yn(i.shape,a.shape,o,l,s,u,!1,d),p=f.filterHeight,m=f.filterWidth,h=f.dilationHeight,g=f.dilationWidth,_=f.padInfo.left,v=f.padInfo.top,y=f.dataFormat===`channelsLast`,b=new Ol(f.outShape,i.dtype),x=N(i.shape),S=N(a.shape),C=x[0],w=y?x[1]:x[2],T=y?x[2]:1,ee=y?1:x[1],te=b.strides[0],ne=y?b.strides[1]:b.strides[2],re=y?b.strides[2]:1,ie=y?1:b.strides[1],ae=n.data.get(i.dataId).values,oe=n.data.get(a.dataId).values,se=b.values;for(let e=0;e<f.batchSize;++e){let t=e*C,n=e*te;for(let e=0;e<f.outHeight;++e){let r=n+e*ne,i=e*f.strideHeight-v;for(let e=0;e<p;++e){let n=i+e*h;if(n<0||n>=f.inHeight)continue;let a=e*S[0],o=t+n*w;for(let e=0;e<f.outWidth;++e){let t=r+e*re,n=e*f.strideWidth-_;for(let e=0;e<m;++e){let r=n+e*g;if(r<0||r>=f.inWidth)continue;let i=a+e*S[1],s=o+r*T,c=i;for(let e=0;e<f.inChannels;++e){let n=ae[s+e*ee];for(let e=0;e<f.outChannels;++e)se[t+e*ie]+=n*oe[c+e];c+=f.outChannels}}}}}}return n.makeTensorInfo(b.shape,b.dtype,se)}var nk={kernelName:Ar,backendName:`cpu`,kernelFunc:tk},rk={kernelName:je,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,dy:a}=t,{strides:o,pad:s,dataFormat:c,dimRoundingMode:l,filterShape:u}=r;U([i,a],`conv2dBackpropFilter`);let d=wn(c),f=yn(i.shape,u,o,1,s,l,!1,d),{strideHeight:p,strideWidth:m,filterHeight:h,filterWidth:g}=f,_=f.dataFormat===`channelsLast`,v=new Ol(f.filterShape,`float32`),y=f.padInfo.left,b=f.padInfo.top,x=n.data.get(i.dataId).values,S=n.data.get(a.dataId).values,C=new Ol(i.shape,i.dtype,x),w=new Ol(a.shape,a.dtype,S);for(let e=0;e<h;++e){let t=Math.max(0,Math.ceil((b-e)/p)),n=Math.min(f.outHeight,(f.inHeight+b-e)/p);for(let r=0;r<g;++r){let i=Math.max(0,Math.ceil((y-r)/m)),a=Math.min(f.outWidth,(f.inWidth+y-r)/m);for(let o=0;o<f.inChannels;++o)for(let s=0;s<f.outChannels;++s){let c=0;for(let l=0;l<f.batchSize;++l)for(let u=t;u<n;++u){let t=e+u*p-b;for(let e=i;e<a;++e){let n=r+e*m-y;c+=_?C.get(l,t,n,o)*w.get(l,u,e,s):C.get(l,o,t,n)*w.get(l,s,u,e)}}v.set(c,e,r,o,s)}}}return n.makeTensorInfo(v.shape,v.dtype,v.values)}},ik={kernelName:Ct,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,filter:a}=t,{inputShape:o,strides:s,pad:c,dataFormat:l,dimRoundingMode:u}=r;U([i,a],`conv2dBackpropInput`);let d=N(a.shape),f=N(i.shape),p=wn(l),m=yn(o,a.shape,s,1,c,u,!1,p),h=new Ol(m.inShape,`float32`),g=h.values,_=n.data.get(i.dataId).values,v=n.data.get(a.dataId).values,[y,b,x]=d,{batchSize:S,filterHeight:C,filterWidth:w,inChannels:T,inHeight:ee,inWidth:te,outChannels:ne,outHeight:re,outWidth:ie,strideHeight:ae,strideWidth:oe}=m;p=m.dataFormat;let se=C-1-m.padInfo.top,ce=w-1-m.padInfo.left,le=p===`channelsLast`,ue=h.strides[0],de=le?h.strides[1]:h.strides[2],fe=le?h.strides[2]:1,pe=le?1:h.strides[1],me=f[0],he=le?f[1]:f[2],ge=le?f[2]:1,_e=le?1:f[1];for(let e=0;e<S;++e)for(let t=0;t<T;++t)for(let n=0;n<ee;++n){let r=n-se,i=Math.max(0,Math.ceil(r/ae)),a=Math.min(re,(C+r)/ae);for(let o=0;o<te;++o){let s=o-ce,c=Math.max(0,Math.ceil(s/oe)),l=Math.min(ie,(w+s)/oe),u=0;for(let n=i;n<a;++n){let i=n*ae-r;for(let r=c;r<l;++r){let a=r*oe-s,o=me*e+he*n+ge*r,c=y*(C-1-i)+b*(w-1-a)+x*t;for(let e=0;e<ne;++e){let t=_[o+_e*e],n=v[c+e];u+=t*n}}}let d=ue*e+de*n+fe*o+pe*t;g[d]=u}}return n.makeTensorInfo(h.shape,h.dtype,h.values)}},ak={kernelName:Su,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dilations:c}=r;U([i,a],`conv3d`);let l=bn(i.shape,a.shape,o,c,s),{filterDepth:u,filterHeight:d,filterWidth:f,dilationDepth:p,dilationHeight:m,dilationWidth:h,padInfo:g}=l,_=g.front,v=g.left,y=g.top,b=new Ol(l.outShape,i.dtype),x=n.data.get(i.dataId).values,S=n.data.get(a.dataId).values,C=b.values,w=N(i.shape),T=N(a.shape);for(let e=0;e<l.batchSize;++e){let t=e*w[0],n=e*b.strides[0];for(let e=0;e<l.outDepth;++e){let r=n+e*b.strides[1],i=e*l.strideDepth-_;for(let e=0;e<u;++e){let n=i+e*p;if(n<0||n>=l.inDepth)continue;let a=e*T[0],o=t+n*w[1];for(let e=0;e<l.outHeight;++e){let t=r+e*b.strides[2],n=e*l.strideHeight-y;for(let e=0;e<d;++e){let r=n+e*m;if(r<0||r>=l.inHeight)continue;let i=a+e*T[1],s=o+r*w[2];for(let e=0;e<l.outWidth;++e){let n=t+e*l.outChannels,r=e*l.strideWidth-v;for(let e=0;e<f;++e){let t=r+e*h;if(t<0||t>=l.inWidth)continue;let a=i+e*T[2],o=s+t*l.inChannels,c=a;for(let e=0;e<l.inChannels;++e){let t=x[o+e];for(let e=0;e<l.outChannels;++e)C[n+e]+=t*S[c+e];c+=l.outChannels}}}}}}}}return n.makeTensorInfo(b.shape,b.dtype,b.values)}},ok={kernelName:sc,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,dy:a}=t,{strides:o,pad:s,filterShape:c}=r;U([i,a],`conv3dBackpropFilterV2`);let l=N(i.shape),u=N(a.shape),d=bn(i.shape,c,o,1,s),f=d.strideDepth,p=d.strideHeight,m=d.strideWidth,h=d.filterDepth,g=d.filterHeight,_=d.filterWidth,v=new Ol(d.filterShape,`float32`),y=v.values,[b,x,S,C]=v.strides,w=n.data.get(a.dataId).values,[T,ee,te,ne]=u,re=n.data.get(i.dataId).values,[ie,ae,oe,se]=l,ce=d.padInfo.front,le=d.padInfo.left,ue=d.padInfo.top;for(let e=0;e<h;++e){let t=Math.max(0,Math.ceil((ce-e)/f)),n=Math.min(d.outDepth,(d.inDepth+ce-e)/f),r=e*b;for(let i=0;i<g;++i){let a=Math.max(0,Math.ceil((ue-i)/p)),o=Math.min(d.outHeight,(d.inHeight+ue-i)/p),s=i*x+r;for(let r=0;r<_;++r){let c=Math.max(0,Math.ceil((le-r)/m)),l=Math.min(d.outWidth,(d.inWidth+le-r)/m),u=r*S+s;for(let s=0;s<d.inChannels;++s){let h=s*C+u;for(let u=0;u<d.outChannels;++u){let g=0;for(let h=0;h<d.batchSize;++h){let d=h*ie,_=h*T;for(let h=t;h<n;++h){let t=(e+h*f-ce)*ae+d,n=h*ee+_;for(let e=a;e<o;++e){let a=(i+e*p-ue)*oe+t,o=e*te+n;for(let e=c;e<l;++e){let t=(r+e*m-le)*se+a,n=e*ne+o;g+=re[t+s]*w[n+u]}}}}y[h+u]=g}}}}}return n.makeTensorInfo(v.shape,v.dtype,v.values)}},sk={kernelName:Cs,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,filter:a}=t,{pad:o,strides:s,inputShape:c}=r;U([i],`conv3dBackpropInputV2`);let l=N(i.shape),u=N(a.shape),d=bn(c,a.shape,s,1,o),f=new Ol(d.inShape,`float32`),p=f.values,[m,h,g,_]=f.strides,v=n.data.get(i.dataId).values,[y,b,x,S]=l,C=n.data.get(a.dataId).values,[w,T,ee,te]=u,{batchSize:ne,filterDepth:re,filterHeight:ie,filterWidth:ae,inChannels:oe,inDepth:se,inHeight:ce,inWidth:le,outChannels:ue,outDepth:de,outHeight:fe,outWidth:pe,strideDepth:me,strideHeight:he,strideWidth:ge}=d,_e=re-1-d.padInfo.front,ve=ie-1-d.padInfo.top,ye=ae-1-d.padInfo.left;for(let e=0;e<ne;++e)for(let t=0;t<oe;++t)for(let n=0;n<se;++n){let r=n-_e,i=Math.max(0,Math.ceil(r/me)),a=Math.min(de,(re+r)/me);for(let o=0;o<ce;++o){let s=o-ve,c=Math.max(0,Math.ceil(s/he)),l=Math.min(fe,(ie+s)/he);for(let u=0;u<le;++u){let d=u-ye,f=Math.max(0,Math.ceil(d/ge)),ne=Math.min(pe,(ae+d)/ge),oe=0;for(let n=i;n<a;++n){let i=n*me-r;for(let r=c;r<l;++r){let a=r*he-s;for(let o=f;o<ne;++o){let s=o*ge-d,c=y*e+b*n+x*r+S*o,l=w*(re-1-i)+T*(ie-1-a)+ee*(ae-1-s)+te*t;for(let e=0;e<ue;++e){let t=v[c+e],n=C[l+e];oe+=t*n}}}}p[m*e+h*n+g*o+_*u+t]=oe}}}return n.makeTensorInfo(f.shape,f.dtype,f.values)}},ck={kernelName:`Cos`,backendName:`cpu`,kernelFunc:ad(`Cos`,e=>Math.cos(e))},lk=ad(tl,e=>Math.cosh(e)),uk={kernelName:tl,backendName:`cpu`,kernelFunc:lk},dk={kernelName:Dn,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{image:i,boxes:a,boxInd:o}=t,{cropSize:s,method:c,extrapolationValue:l}=r,[u,d,f,p]=i.shape,m=a.shape[0],[h,g]=s,_=In([m,h,g,p],`float32`),v=n.data.get(a.dataId).values,y=n.data.get(o.dataId).values,b=n.data.get(i.dataId).values,x=N(i.shape),S=N(_.shape);for(let e=0;e<m;e++){let t=e*4,n=v[t],r=v[t+1],i=v[t+2],a=v[t+3],o=y[e];if(o>=u)continue;let s=h>1?(i-n)*(d-1)/(h-1):0,m=g>1?(a-r)*(f-1)/(g-1):0;for(let t=0;t<h;t++){let u=h>1?n*(d-1)+t*s:.5*(n+i)*(d-1);if(u<0||u>d-1)for(let n=0;n<g;n++)for(let r=0;r<p;r++){let i=r+n*S[2]+t*S[1]+e*S[0];_.values[i]=l}else if(c===`bilinear`){let n=Math.floor(u),i=Math.ceil(u),s=u-n;for(let c=0;c<g;c++){let u=g>1?r*(f-1)+c*m:.5*(r+a)*(f-1);if(u<0||u>f-1){for(let n=0;n<p;n++){let r=n+c*S[2]+t*S[1]+e*S[0];_.values[r]=l}continue}let d=Math.floor(u),h=Math.ceil(u),v=u-d;for(let r=0;r<p;r++){let a=r+d*x[2]+n*x[1]+o*x[0],l=b[a];a=r+h*x[2]+n*x[1]+o*x[0];let u=b[a];a=r+d*x[2]+i*x[1]+o*x[0];let f=b[a];a=r+h*x[2]+i*x[1]+o*x[0];let p=b[a],m=l+(u-l)*v,g=f+(p-f)*v;a=r+c*S[2]+t*S[1]+e*S[0],_.values[a]=m+(g-m)*s}}}else for(let n=0;n<g;++n){let i=g>1?r*(f-1)+n*m:.5*(r+a)*(f-1);if(i<0||i>f-1){for(let r=0;r<p;r++){let i=r+n*S[2]+t*S[1]+e*S[0];_.values[i]=l}continue}let s=Math.round(i),c=Math.round(u);for(let r=0;r<p;r++){let i=r+s*x[2]+c*x[1]+o*x[0],a=r+n*S[2]+t*S[1]+e*S[0];_.values[a]=b[i]}}}}return n.makeTensorInfo(_.shape,_.dtype,_.values)}},fk={kernelName:a,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,exclusive:o,reverse:s}=r;U(i,`cumprod`);let c=on([a],i.shape.length),l=i;c!=null&&(l=gd({inputs:{x:i},backend:n,attrs:{perm:c}}));let u=sn(1,i.shape.length)[0];if(u!==l.shape.length-1)throw Error(`backend.cumprod in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${u}`);let d=Pe(l.dtype,`int32`),f=rc(L(l.shape),d),p=n.data.get(l.dataId).values,m=l.shape[l.shape.length-1],h=s?(e,t)=>e+m-t-1:(e,t)=>e+t;for(let e=0;e<p.length;e+=m)for(let t=0;t<m;t++){let n=h(e,t);if(t===0)f[n]=o?1:p[n];else{let r=h(e,t-1);f[n]=o?p[r]*f[r]:p[n]*f[r]}}let g=n.makeTensorInfo(l.shape,d,f);if(c!=null){let e=cn(c),t=gd({inputs:{x:g},backend:n,attrs:{perm:e}});return n.disposeIntermediateTensorInfo(g),n.disposeIntermediateTensorInfo(l),t}return g}},pk={kernelName:ea,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,exclusive:o,reverse:s}=r;U(i,`cumsum`);let c=on([a],i.shape.length),l=i;c!=null&&(l=gd({inputs:{x:i},backend:n,attrs:{perm:c}}));let u=sn(1,i.shape.length)[0];if(u!==l.shape.length-1)throw Error(`backend.cumsum in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${u}`);let d=Pe(l.dtype,`int32`),f=ac(L(l.shape),d),p=n.data.get(l.dataId).values,m=l.shape[l.shape.length-1],h=s?(e,t)=>e+m-t-1:(e,t)=>e+t;for(let e=0;e<p.length;e+=m)for(let t=0;t<m;t++){let n=h(e,t);if(t===0)f[n]=o?0:p[n];else{let r=h(e,t-1);f[n]=o?p[r]+f[r]:p[n]+f[r]}}let g=n.makeTensorInfo(l.shape,d,f);if(c!=null){let e=cn(c),t=gd({inputs:{x:g},backend:n,attrs:{perm:e}});return n.disposeIntermediateTensorInfo(g),n.disposeIntermediateTensorInfo(l),t}return g}},mk={kernelName:ta,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,weights:a}=t,{size:o,binaryOutput:s}=r;if(i.shape.length===1){let e=n.data.get(i.dataId).values,t=n.data.get(a.dataId).values,r=hu(e,t,a.dtype,a.shape,o);return n.makeTensorInfo([o],a.dtype,r)}if(i.shape.length===2){let e=n.bufferSync(i),t=n.bufferSync(a),r=mu(e,t,o,s);return n.makeTensorInfo(r.shape,a.dtype,r.values)}throw Error(`Error in denseBincount: input must be at most rank 2, but got rank${i.shape.length}.`)}},hk={kernelName:na,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{blockSize:a,dataFormat:o}=r;O(o===`NHWC`,()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${o}`);let s=i.shape[0],c=i.shape[1],l=i.shape[2],u=i.shape[3],d=c*a,f=l*a,p=u/(a*a),m=n.data.get(i.dataId).values,h=new Float32Array(s*d*f*p),g=0;for(let e=0;e<s;++e)for(let t=0;t<d;++t){let n=Math.floor(t/a),r=t%a;for(let t=0;t<f;++t){let i=Math.floor(t/a),o=t%a,s=(r*a+o)*p;for(let t=0;t<p;++t){let r=t+s+u*(i+l*(n+c*e));h[g++]=m[r]}}}return n.makeTensorInfo([s,d,f,p],i.dtype,h)}};function gk(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dilations:c,dimRoundingMode:l}=r;U([i,a],`depthwiseConv2DNative`);let u=N(i.shape),d=N(a.shape),f=c;f??=[1,1],O(Tn(o,f),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${o} and dilations '${f}'`);let p=yn(i.shape,a.shape,o,f,s,l,!0),{filterHeight:m,filterWidth:h,dilationHeight:g,dilationWidth:_,padInfo:v}=p,y=v.left,b=v.top,x=p.outChannels/p.inChannels,S=new Ol(p.outShape,i.dtype),C=n.data.get(i.dataId).values,w=n.data.get(a.dataId).values,T=S.values;for(let e=0;e<p.batchSize;++e){let t=e*u[0],n=e*S.strides[0];for(let e=0;e<p.outHeight;++e){let r=n+e*S.strides[1],i=e*p.strideHeight-b;for(let e=0;e<m;++e){let n=i+e*g;if(n<0||n>=p.inHeight)continue;let a=e*d[0],o=t+n*u[1];for(let e=0;e<p.outWidth;++e){let t=r+e*S.strides[2],n=e*p.strideWidth-y;for(let e=0;e<h;++e){let r=n+e*_;if(r<0||r>=p.inWidth)continue;let i=a+e*d[1],s=o+r*p.inChannels,c=t,l=i;for(let e=0;e<p.inChannels;++e){let t=C[s+e];for(let e=0;e<x;++e)T[c+e]+=t*w[l+e];c+=x,l+=x}}}}}}return n.makeTensorInfo(S.shape,S.dtype,S.values)}var _k={kernelName:ra,backendName:`cpu`,kernelFunc:gk},vk={kernelName:ia,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,dy:a}=t,{strides:o,dilations:s,pad:c,dimRoundingMode:l,filterShape:u}=r;U([i,a],`depthwiseConv2dNativeBackpropFilter`);let d=yn(i.shape,u,o,s,c,l,!0),{strideHeight:f,strideWidth:p,filterHeight:m,filterWidth:h}=d,g=new Ol(d.filterShape,`float32`),_=d.padInfo.left,v=d.padInfo.top,y=d.outChannels/d.inChannels,b=n.data.get(i.dataId).values,x=new Ol(i.shape,i.dtype,b),S=n.data.get(a.dataId).values,C=new Ol(a.shape,a.dtype,S);for(let e=0;e<m;++e){let t=Math.max(0,Math.ceil((v-e)/f)),n=Math.min(d.outHeight,(d.inHeight+v-e)/f);for(let r=0;r<h;++r){let i=Math.max(0,Math.ceil((_-r)/p)),a=Math.min(d.outWidth,(d.inWidth+_-r)/p);for(let o=0;o<d.outChannels;++o){let s=Math.trunc(o/y),c=o%y,l=0;for(let c=0;c<d.batchSize;++c)for(let u=t;u<n;++u){let t=e+u*f-v;for(let e=i;e<a;++e){let n=r+e*p-_;l+=x.get(c,t,n,s)*C.get(c,u,e,o)}}g.set(l,e,r,s,c)}}}return n.makeTensorInfo(g.shape,g.dtype,g.values)}},yk={kernelName:aa,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,filter:a}=t,{strides:o,dilations:s,pad:c,dimRoundingMode:l,inputShape:u}=r;U([i,a],`depthwiseConv2DNativeBackpropInput`);let d=N(i.shape),f=N(a.shape),p=yn(u,a.shape,o,s,c,l,!0),m=new Ol(p.inShape,`float32`),h=m.values,[g,_,v]=m.strides,y=n.data.get(i.dataId).values,[b,x,S]=d,C=n.data.get(a.dataId).values,[w,T,ee]=f,{batchSize:te,filterHeight:ne,filterWidth:re,inChannels:ie,inHeight:ae,inWidth:oe,outChannels:se,outHeight:ce,outWidth:le,strideHeight:ue,strideWidth:de}=p,fe=ne-1-p.padInfo.top,pe=re-1-p.padInfo.left,me=se/ie;for(let e=0;e<te;++e)for(let t=0;t<ie;++t)for(let n=0;n<ae;++n){let r=n-fe,i=Math.max(0,Math.ceil(r/ue)),a=Math.min(ce,(ne+r)/ue);for(let o=0;o<oe;++o){let s=o-pe,c=Math.max(0,Math.ceil(s/de)),l=Math.min(le,(re+s)/de),u=0;for(let n=i;n<a;++n){let i=n*ue-r;for(let r=c;r<l;++r){let a=r*de-s,o=b*e+x*n+S*r,c=w*(ne-1-i)+T*(re-1-a)+ee*t;for(let e=0;e<me;++e){let n=y[o+(t*me+e)],r=C[c+e];u+=n*r}}}h[g*e+_*n+v*o+t]=u}}return n.makeTensorInfo(m.shape,m.dtype,m.values)}},bk={kernelName:oa,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t,i=L(r.shape),a=n.data.get(r.dataId).values,o=In([i,i],r.dtype),s=o.values;for(let e=0;e<a.length;e++)s[e*i+e]=a[e];let c=[...r.shape,...r.shape];return n.makeTensorInfo(c,o.dtype,o.values)}},xk={kernelName:sa,backendName:`cpu`,kernelFunc:({inputs:e,backend:t,attrs:n})=>{let{x:r,filter:i}=e,{strides:a,pad:o,dilations:s}=n,c=t.data.get(r.dataId).values,l=r.shape.length,u=t.data.get(i.dataId).values,d=i.shape.length,{batchSize:f,inHeight:p,inWidth:m,inChannels:h,outHeight:g,outWidth:_,padInfo:v,strideHeight:y,strideWidth:b,filterHeight:x,filterWidth:S,dilationHeight:C,dilationWidth:w,outShape:T}=xn(r.shape,i.shape,a,o,`NHWC`,s),ee=L(T),te=T.length,ne=Fe(r.dtype,ee);for(let e=0;e<f;++e)for(let t=0;t<g;++t){let n=t*y-v.top;for(let a=0;a<_;++a){let o=a*b-v.left;for(let s=0;s<h;++s){let f=-(2**53-1);for(let t=0;t<x;++t){let a=n+t*C;if(a>=0&&a<p)for(let n=0;n<S;++n){let p=o+n*w;if(p>=0&&p<m){let o=nc([e,a,p,s],l,N(r.shape)),m=nc([t,n,s],d,N(i.shape)),h=c[o]+u[m];h>f&&(f=h)}}}let h=nc([e,t,a,s],te,N(T));ne[h]=f}}}return{dataId:t.write(ri(ne,r.dtype),T,r.dtype),shape:T,dtype:r.dtype}}},Sk={kernelName:ca,backendName:`cpu`,kernelFunc:({inputs:e,backend:t,attrs:n})=>{let{x:r,filter:i,dy:a}=e,{strides:o,pad:s,dilations:c}=n,l=gc(r.shape,t.data.get(r.dataId).values),u=gc(i.shape,t.data.get(i.dataId).values),{batchSize:d,inHeight:f,inWidth:p,inChannels:m,outHeight:h,outWidth:g,padInfo:_,strideHeight:v,strideWidth:y,filterHeight:b,filterWidth:x,dilationHeight:S,dilationWidth:C,outShape:w}=xn(r.shape,i.shape,o,s,`NHWC`,c);O(a.rank===w.length,()=>`Error in ${ca}, dy must have the same rank as output ${w.length}, but got ${a.rank}`);let T=gc(w,t.data.get(a.dataId).values),ee=ic(i.shape,i.dtype);for(let e=0;e<d;++e)for(let t=0;t<h;++t){let n=t*v-_.top;for(let r=0;r<g;++r){let i=r*y-_.left;for(let a=0;a<m;++a){let o=-(2**53-1),s=0,c=0;for(let t=0;t<b;++t){let r=n+t*S;if(r>=0&&r<f)for(let n=0;n<x;++n){let d=i+n*C;if(d>=0&&d<p){let i=l[e][r][d][a]+u[t][n][a];i>o&&(o=i,s=t,c=n)}}}ee[s][c][a]+=T[e][t][r][a]}}}return{dataId:t.write(ri(ee,r.dtype),i.shape,i.dtype),shape:i.shape,dtype:i.dtype}}},Ck={kernelName:la,backendName:`cpu`,kernelFunc:({inputs:e,backend:t,attrs:n})=>{let{x:r,filter:i,dy:a}=e,{strides:o,pad:s,dilations:c}=n,l=gc(r.shape,t.data.get(r.dataId).values),u=gc(i.shape,t.data.get(i.dataId).values),{batchSize:d,inHeight:f,inWidth:p,inChannels:m,outHeight:h,outWidth:g,padInfo:_,strideHeight:v,strideWidth:y,filterHeight:b,filterWidth:x,dilationHeight:S,dilationWidth:C,outShape:w}=xn(r.shape,i.shape,o,s,`NHWC`,c);O(a.rank===w.length,()=>`Error in ${la}, dy must have the same rank as output ${w.length}, but got ${a.rank}`);let T=gc(w,t.data.get(a.dataId).values),ee=ic(r.shape,r.dtype);for(let e=0;e<d;++e)for(let t=0;t<h;++t){let n=t*v-_.top;for(let r=0;r<g;++r){let i=r*y-_.left;for(let a=0;a<m;++a){let o=-(2**53-1),s=n<0?0:n,c=i<0?0:i;for(let t=0;t<b;++t){let r=n+t*S;if(r>=0&&r<f)for(let n=0;n<x;++n){let d=i+n*C;if(d>=0&&d<p){let i=l[e][r][d][a]+u[t][n][a];i>o&&(o=i,s=r,c=d)}}}ee[e][s][c][a]+=T[e][t][r][a]}}}return{dataId:t.write(ri(ee,r.dtype),r.shape,r.dtype),shape:r.shape,dtype:r.dtype}}},wk={kernelName:ua,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{image:i}=t,{canvas:a,options:o}=r,{contextOptions:s,imageOptions:c}=o||{},l=c?.alpha||1,u=s?.contextType||`2d`;if(u!==`2d`)throw Error(`Context type ${s.contextType} is not supported by the CPU backend.`);let d=a.getContext(u,s?.contextAttributes||{});if(d==null)throw Error(`Could not get the context with ${u} type.`);let[f,p]=i.shape.slice(0,2),m=i.shape.length===2?1:i.shape[2],h=n.data.get(i.dataId).values,g=i.dtype===`float32`?255:1,_=new Uint8ClampedArray(p*f*4);for(let e=0;e<f*p;++e){let t=[0,0,0,255*l];for(let n=0;n<m;n++){let r=h[e*m+n];if(i.dtype===`float32`){if(r<0||r>1)throw Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${r}.`)}else if(i.dtype===`int32`&&(r<0||r>255))throw Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${r}.`);m===1?(t[0]=r*g,t[1]=r*g,t[2]=r*g):t[n]=r*g}let n=e*4;_[n+0]=Math.round(t[0]),_[n+1]=Math.round(t[1]),_[n+2]=Math.round(t[2]),_[n+3]=Math.round(t[3])}a.width=p,a.height=f;let v=new ImageData(_,p,f);return d.putImageData(v,0,0),i}};function Tk(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r,s;U(i,`sum`),s=i.dtype===`bool`?Tu({inputs:{x:i},backend:n,attrs:{dtype:`int32`}}):it({inputs:{x:i},backend:n});let c=s.shape.length,l=V(a,s.shape),u=on(l,c),d=l,f=s;u!=null&&(f=gd({inputs:{x:s},backend:n,attrs:{perm:u}}),d=sn(d.length,c)),rn(`sum`,d,f.shape.length);let[p,m]=Ea(f.shape,d),h=Pe(f.dtype,`int32`),g=ot(n,p,h),_=L(m),v=n.data.get(g.dataId).values,y=n.data.get(f.dataId).values;for(let e=0;e<v.length;++e){let t=e*_,n=0;for(let e=0;e<_;++e)n+=y[t+e];v[e]=n}if(o){let e=an(g.shape,l),t=g;g=RD({inputs:{x:g},backend:n,attrs:{shape:e}}),n.disposeIntermediateTensorInfo(t)}return n.disposeIntermediateTensorInfo(s),u!=null&&n.disposeIntermediateTensorInfo(f),g}var Ek={kernelName:`Sum`,backendName:`cpu`,kernelFunc:Tk},Dk={kernelName:da,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{equation:i}=r,a=t,{allDims:o,summedDims:s,idDims:c}=Fa(i,a.length);d(o.length,c,a);let{path:l,steps:u}=Oe(s,c),f=u.length,p=null,m=o.length,h=[];for(let e=0;e<f;++e){for(let t of u[e]){let{permutationIndices:e,expandDims:r}=dn(m,c[t]),i;Ic(e)?i=a[t]:(i=gd({inputs:{x:a[t]},backend:n,attrs:{perm:e}}),h.push(i));let o=i.shape.slice();for(let e=0;e<r.length;++e)o.splice(r[e],0,1);Fs(i.shape,o)||(i=RD({inputs:{x:i},backend:n,attrs:{shape:o}}),h.push(i)),p===null?p=i:(p=Fl({inputs:{a:i,b:p},backend:n}),h.push(p))}e<f-1&&(l[e]>=0&&(p=Tk({inputs:{x:p},backend:n,attrs:{axis:l[e]-(o.length-m),keepDims:!1}}),h.push(p)),m--)}for(let e of h)e!==p&&n.disposeIntermediateTensorInfo(e);return p}},Ok={kernelName:pa,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{dy:r,y:i}=t;U([r,i],`eluGrad`);let a=new Float32Array(L(i.shape)),o=n.data.get(i.dataId).values,s=n.data.get(r.dataId).values;for(let e=0;e<o.length;++e){let t=o[e];t>=0?a[e]=s[e]:a[e]=s[e]*(t+1)}return n.makeTensorInfo(i.shape,`float32`,a)}},kk=ol,Ak=dl,jk=Fc,Mk=ke,Nk=ml,Pk=Ps,Fk={kernelName:`Erf`,backendName:`cpu`,kernelFunc:ad(`Erf`,e=>{let t=Math.sign(e),n=Math.abs(e),r=1/(1+kk*n);return t*(1-((((Pk*r+Nk)*r+Mk)*r+jk)*r+Ak)*r*Math.exp(-n*n))})};function Ik(e){let{inputs:t,backend:n,attrs:r}=e,{input:i}=t,{dim:a}=r,o=i.shape.length,s=i.shape.slice(),c=a;return a<0&&(O(-(o+1)<=a,()=>`Axis must be in the interval [${-(o+1)}, ${o}]`),c=o+a+1),s.splice(c,0,1),RD({inputs:{x:i},backend:n,attrs:{shape:s}})}var Lk={kernelName:_a,backendName:`cpu`,kernelFunc:Ik},Rk=Iu((e,t)=>e/t),zk=Al(jo,Rk),eA={kernelName:jo,backendName:`cpu`,kernelFunc:zk};function tA(e,t,n){let r=e.shape,i=r[0],a=r[1],o=n.data.get(e.dataId),s=o.complexTensorInfos.real,c=o.complexTensorInfos.imag,l=[i,a],u=L(l),d=Dt(`float32`,u),f=Dt(`float32`,u);for(let e=0;e<i;e++){let r=hc({inputs:{x:s},backend:n,attrs:{begin:[e,0],size:[1,a]}}),i=hc({inputs:{x:c},backend:n,attrs:{begin:[e,0],size:[1,a]}}),o=st({inputs:{real:r,imag:i},backend:n}),{real:l,imag:u}=nA(o,t,n),p=Oc(l,u);for(let t=0;t<a;t++){let n=y(p,t);d[e*a+t]=n.real,f[e*a+t]=n.imag}n.disposeIntermediateTensorInfo(r),n.disposeIntermediateTensorInfo(i),n.disposeIntermediateTensorInfo(o)}let p=n.makeTensorInfo(l,`float32`,d),m=n.makeTensorInfo(l,`float32`,f),h=st({inputs:{real:p,imag:m},backend:n});return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),h}function nA(e,t,n){let r=L(e.shape),i=n.data.get(e.dataId),a=n.data.get(i.complexTensorInfos.real.dataId).values,o=n.data.get(i.complexTensorInfos.imag.dataId).values;if(!(r&r-1)){let i=rA(a,o,r,t,n),s=[e.shape[0],e.shape[1]];if(t){let e=n.makeTensorInfo(s,`float32`,i.real),t=n.makeTensorInfo(s,`float32`,i.imag),a=n.makeTensorInfo([],`float32`,ll(r,`float32`)),o=it({inputs:{x:a},backend:n}),c=eA.kernelFunc({inputs:{a:e,b:a},backend:n}),l=eA.kernelFunc({inputs:{a:t,b:o},backend:n}),u=n.data.get(c.dataId).values,d=n.data.get(l.dataId).values;return n.disposeIntermediateTensorInfo(e),n.disposeIntermediateTensorInfo(t),n.disposeIntermediateTensorInfo(a),n.disposeIntermediateTensorInfo(o),n.disposeIntermediateTensorInfo(c),n.disposeIntermediateTensorInfo(l),{real:u,imag:d}}return i}{let e=function(e,t,n){let r=new Float32Array(t*2);for(let i=0;i<t;i++){let a=0,o=0;for(let r=0;r<t;r++){let s=Mn(i*r,t,n),c=y(e,r);a+=c.real*s.real-c.imag*s.imag,o+=c.real*s.imag+c.imag*s.real}n&&(a/=t,o/=t),Se(r,a,o,i)}return r}(Oc(a,o),r,t);return Le(e)}}function rA(e,t,n,r,i){if(n===1)return{real:e,imag:t};let a=Oc(e,t),o=n/2,s=yu(a),c=s.real,l=s.imag,u=[c.length],d=i.makeTensorInfo(u,`float32`,c),f=i.makeTensorInfo(u,`float32`,l),p=st({inputs:{real:d,imag:f},backend:i}),m=Eo(a),h=m.real,g=m.imag,_=[h.length],v=i.makeTensorInfo(_,`float32`,h),y=i.makeTensorInfo(_,`float32`,g),b=st({inputs:{real:v,imag:y},backend:i}),x=rA(c,l,o,r,i),S=x.real,C=x.imag,w=[S.length],T=i.makeTensorInfo(w,`float32`,S),ee=i.makeTensorInfo(w,`float32`,C),te=st({inputs:{real:T,imag:ee},backend:i}),ne=rA(h,g,o,r,i),re=ne.real,ie=ne.imag,ae=[re.length],oe=i.makeTensorInfo(ae,`float32`,re),se=i.makeTensorInfo(ae,`float32`,ie),ce=st({inputs:{real:oe,imag:se},backend:i}),le=Sl(n,r),ue=[le.real.length],de=i.makeTensorInfo(ue,`float32`,le.real),fe=i.makeTensorInfo(ue,`float32`,le.imag),pe=st({inputs:{real:de,imag:fe},backend:i}),me=Fl({inputs:{a:pe,b:ce},backend:i}),he=gu({inputs:{a:te,b:me},backend:i}),ge=ju({inputs:{a:te,b:me},backend:i}),_e=ed({inputs:{input:he},backend:i}),ve=ed({inputs:{input:ge},backend:i}),ye=LO({inputs:{input:he},backend:i}),be=LO({inputs:{input:ge},backend:i}),xe=zO({inputs:[_e,ve],backend:i,attrs:{axis:0}}),Se=zO({inputs:[ye,be],backend:i,attrs:{axis:0}}),Ce=i.data.get(xe.dataId).values,we=i.data.get(Se.dataId).values;return i.disposeIntermediateTensorInfo(d),i.disposeIntermediateTensorInfo(f),i.disposeIntermediateTensorInfo(p),i.disposeIntermediateTensorInfo(v),i.disposeIntermediateTensorInfo(y),i.disposeIntermediateTensorInfo(b),i.disposeIntermediateTensorInfo(T),i.disposeIntermediateTensorInfo(ee),i.disposeIntermediateTensorInfo(te),i.disposeIntermediateTensorInfo(oe),i.disposeIntermediateTensorInfo(se),i.disposeIntermediateTensorInfo(ce),i.disposeIntermediateTensorInfo(de),i.disposeIntermediateTensorInfo(fe),i.disposeIntermediateTensorInfo(pe),i.disposeIntermediateTensorInfo(me),i.disposeIntermediateTensorInfo(he),i.disposeIntermediateTensorInfo(ge),i.disposeIntermediateTensorInfo(_e),i.disposeIntermediateTensorInfo(ye),i.disposeIntermediateTensorInfo(ve),i.disposeIntermediateTensorInfo(be),i.disposeIntermediateTensorInfo(xe),i.disposeIntermediateTensorInfo(Se),{real:Ce,imag:we}}var iA={kernelName:`FFT`,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{input:r}=t,i=L(r.shape),a=r.shape[r.shape.length-1],o=i/a,s=RD({inputs:{x:r},backend:n,attrs:{shape:[o,a]}}),c=tA(s,!1,n),l=RD({inputs:{x:c},backend:n,attrs:{shape:r.shape}});return n.disposeIntermediateTensorInfo(s),n.disposeIntermediateTensorInfo(c),l}};function aA(e){let{backend:t,attrs:n}=e,{shape:r,value:i,dtype:a}=n,o=a||Te(i),s=Fe(o,L(r));return function(e,t,n){e.fill(t)}(s,i,o),t.makeTensorInfo(r,o,s)}var oA={kernelName:ba,backendName:`cpu`,kernelFunc:aA},sA={kernelName:xa,backendName:`cpu`,kernelFunc:({inputs:e,attrs:t,backend:n})=>{let{image:r}=e,i=Dt(r.dtype,L(r.shape)),[a,o,s,c]=r.shape,l=n.data.get(r.dataId).values;for(let e=0;e<a;e++){let t=e*s*o*c;for(let e=0;e<o;e++){let n=s*c*e;for(let e=0;e<s;e++){let r=e*c;for(let a=0;a<c;a++){let o=Math.round(s-e-1),u=t+n+r+a,d=l[u];if(o>=0&&o<s){let e=o*c;d=l[t+n+e+a]}i[u]=d}}}}return{dataId:n.write(i,r.shape,r.dtype),shape:r.shape,dtype:r.dtype}}},cA={kernelName:he,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a,bias:o,preluActivationWeights:s}=t,{strides:c,pad:l,dataFormat:u,dilations:d,dimRoundingMode:f,activation:p,leakyreluAlpha:m}=r,h=tk({inputs:{x:i,filter:a},backend:n,attrs:{strides:c,pad:l,dataFormat:u,dilations:d,dimRoundingMode:f}});if(o){let e=h;if(u===`NCHW`&&o.shape.length===1&&o.shape[0]!==1){let e=RD({inputs:{x:o},backend:n,attrs:{shape:[o.shape[0],1,1]}});h=gu({inputs:{a:h,b:e},backend:n}),n.disposeIntermediateTensorInfo(e)}else h=gu({inputs:{a:h,b:o},backend:n});n.disposeIntermediateTensorInfo(e)}if(p){let e=h;if(u===`NCHW`&&p===`prelu`&&s.shape.length===1&&s.shape[0]!==1){let e=RD({inputs:{x:s},backend:n,attrs:{shape:[s.shape[0],1,1]}});h=LD(n,h,p,e,m),n.disposeIntermediateTensorInfo(e)}else h=LD(n,h,p,s,m);n.disposeIntermediateTensorInfo(e)}return h}},lA={kernelName:ce,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a,bias:o,preluActivationWeights:s}=t,{strides:c,pad:l,dataFormat:u,dilations:d,dimRoundingMode:f,activation:p,leakyreluAlpha:m}=r,h=gk({inputs:{x:i,filter:a},backend:n,attrs:{strides:c,pad:l,dataFormat:u,dilations:d,dimRoundingMode:f}});if(o){let e=h;h=gu({inputs:{a:h,b:o},backend:n}),n.disposeIntermediateTensorInfo(e)}if(p){let e=h;h=LD(n,h,p,s,m),n.disposeIntermediateTensorInfo(e)}return h}},uA={kernelName:Oa,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{params:r,indices:i}=t,a=L(r.shape),o=i.shape,s=o[o.length-1],[c,l,u,d]=yt(r,i);if(l===0)return n.makeTensorInfo(c,r.dtype,[]);let f=n.data.get(i.dataId).values,p=n.bufferSync(r),m=cu(f,p,r.dtype,l,s,u,d,r.shape,a);return n.makeTensorInfo(c,r.dtype,m.values)}},dA={kernelName:ka,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,indices:a}=t,{axis:o,batchDims:s}=r;U([i,a],`gatherV2`);let c=V(o,i.shape)[0],l=n.data.get(a.dataId).values,u=i.shape[c];for(let e=0;e<l.length;++e){let t=l[e];O(t<=u-1&&t>=0,()=>`GatherV2: the index value ${t} is not in [0, ${u-1}]`)}let d=s;s??(d=0);let f=L(a.shape),p=El(i,a,c,d),m=RD({inputs:{x:i},backend:n,attrs:{shape:[p.batchSize,p.outerSize,p.dimSize,p.sliceSize]}}),h=RD({inputs:{x:a},backend:n,attrs:{shape:[p.batchSize,f/p.batchSize]}}),g=[p.batchSize,p.outerSize,f/p.batchSize,p.sliceSize],_=n.bufferSync(h),v=n.bufferSync(m),y=nu(v,_,g);return n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(h),n.makeTensorInfo(p.outputShape,y.dtype,y.values)}},fA={kernelName:Ma,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{input:r}=t,i=L(r.shape),a=r.shape[r.shape.length-1],o=i/a,s=RD({inputs:{x:r},backend:n,attrs:{shape:[o,a]}}),c=tA(s,!0,n),l=RD({inputs:{x:c},backend:n,attrs:{shape:r.shape}});return n.disposeIntermediateTensorInfo(s),n.disposeIntermediateTensorInfo(c),l}},pA=ad(Ce,e=>+!!Number.isFinite(e),`bool`),mA={kernelName:Ce,backendName:`cpu`,kernelFunc:pA},hA=ad(Ia,e=>+(Math.abs(e)===1/0),`bool`),gA={kernelName:Ia,backendName:`cpu`,kernelFunc:hA},_A=ad(La,e=>+!!Number.isNaN(e),`bool`),vA={kernelName:La,backendName:`cpu`,kernelFunc:_A},yA={kernelName:rl,backendName:`cpu`,kernelFunc:function(e){let{backend:t,attrs:n}=e,{start:r,stop:i,num:a}=n,o=ru(r,i,a);return t.makeTensorInfo([o.length],`float32`,o)}},bA=ad(Ae,e=>Math.log1p(e)),xA={kernelName:Ae,backendName:`cpu`,kernelFunc:bA},SA=Iu((e,t)=>e&&t),CA=Al(De,SA,null,`bool`),wA={kernelName:De,backendName:`cpu`,kernelFunc:CA},TA=ad(il,e=>+!e,`bool`),EA={kernelName:il,backendName:`cpu`,kernelFunc:TA},DA=Iu((e,t)=>e||t),OA=Al(kc,DA,null,`bool`),kA={kernelName:kc,backendName:`cpu`,kernelFunc:OA},AA={kernelName:`LRN`,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{depthRadius:a,bias:o,alpha:s,beta:c}=r;U(i,`LRN`);let l=i.shape[3],u=l-1,d=n.data.get(i.dataId).values,f=L(i.shape),p=new Float32Array(f);function m(e){let t=e%l,n=e-t+Math.max(0,t-a),r=e-t+Math.min(t+a,u),i=0;for(;n<=r;n++){let e=d[n];i+=e*e}return i}for(let e=0;e<f;e++){let t=m(e),n=d[e]*(o+s*t)**+-c;p[e]=n}return n.makeTensorInfo(i.shape,i.dtype,p)}},jA={kernelName:za,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,y:a,dy:o}=t,{depthRadius:s,bias:c,alpha:l,beta:u}=r;U(o,`LRNGrad`);let d=L(o.shape),f=o.shape[3],p=n.data.get(o.dataId).values,m=n.data.get(i.dataId).values,h=n.data.get(a.dataId).values,g=new Float32Array(d);for(let e=0;e<d;e++){let t=e%f,n=e-t+Math.max(0,t-s),r=e-t+Math.min(f,t+s+1),i=0;for(let e=n;e<r;e++)i+=m[e]**2;i=l*i+c;for(let t=n;t<r;t++){let n=-2*l*u*m[t]*h[e]/i;e===t&&(n+=i**+-u),n*=p[e],g[t]+=n}}return n.makeTensorInfo(o.shape,i.dtype,g)}};function MA(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{reductionIndices:a,keepDims:o}=r,s=n,c=i.shape,l=c.length,u=V(a,c),d=u,f=on(d,l),p=s.data.get(i.dataId).values;if(f!=null){let e=Array(l);for(let t=0;t<e.length;t++)e[t]=c[f[t]];p=Nl(p,c,i.dtype,f,e),d=sn(d.length,l),c=e}U(i,`max`),rn(`max`,d,l);let[m,h]=Ea(c,d),g=L(h),_=jl(p,g,m,i.dtype),v=s.write(_,m,i.dtype),y=m;return o&&(y=an(m,u)),{dataId:v,shape:y,dtype:i.dtype}}var NA={kernelName:`Max`,backendName:`cpu`,kernelFunc:MA},PA={kernelName:eo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t;U(i,`maxPool`);let{filterSize:a,strides:o,pad:s,dimRoundingMode:c}=r;O(Tn(o,1),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${o} and dilations '1'`);let l=Sn(i.shape,a,o,1,s,c),u;if(l.filterWidth===1&&l.filterHeight===1&&Fs(l.inShape,l.outShape))u=it({inputs:{x:i},backend:n});else{let e=n.data.get(i.dataId).values,t=N(i.shape),r=CO(e,i.shape,i.dtype,t,l,`max`);u=n.makeTensorInfo(l.outShape,i.dtype,r.values)}return u}},FA={kernelName:to,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{filterSize:a,strides:o,pad:s,dimRoundingMode:c,dataFormat:l}=r;U(i,`maxPool3d`);let u=re(i.shape,a,o,1,s,c,l),d=TO(n.data.get(i.dataId).values,i.shape,i.dtype,N(i.shape),u,`max`);return n.makeTensorInfo(d.shape,`float32`,d.values)}},IA={kernelName:no,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,{filterSize:o,strides:s,pad:c,dimRoundingMode:l}=r;U([i,a],`maxPool3DGrad`);let u=re(a.shape,o,s,1,c,l),d=function(e,t){let n=In(t.outShape,`int32`),r=t.strideDepth,i=t.strideHeight,a=t.strideWidth,o=t.dilationDepth,s=t.dilationHeight,c=t.dilationWidth,l=t.effectiveFilterDepth,u=t.effectiveFilterHeight,d=t.effectiveFilterWidth,f=t.padInfo.front,p=t.padInfo.top,m=t.padInfo.left;for(let h=0;h<t.batchSize;++h)for(let g=0;g<t.inChannels;++g)for(let _=0;_<t.outDepth;++_){let v=_*r-f,y=v;for(;y<0;)y+=o;let b=Math.min(t.inDepth,l+v);for(let r=0;r<t.outHeight;++r){let l=r*i-p,f=l;for(;f<0;)f+=s;let x=Math.min(t.inHeight,u+l);for(let i=0;i<t.outWidth;++i){let p=i*a-m,S=p;for(;S<0;)S+=c;let C=Math.min(t.inWidth,d+p),w=-1/0,T=-1;for(let t=y;t<b;t+=o){let n=t-v;for(let r=f;r<x;r+=s){let i=r-l;for(let a=S;a<C;a+=c){let o=a-p,s=e.get(h,t,r,a,g);s>=w&&(w=s,T=n*u*d+i*u+o)}}}n.set(T,h,_,r,i,g)}}}return n}(n.bufferSync(a),u),f=u.strideDepth,p=u.strideHeight,m=u.strideWidth,h=u.dilationDepth,g=u.dilationHeight,_=u.dilationWidth,v=u.effectiveFilterDepth,y=u.effectiveFilterHeight,b=u.effectiveFilterWidth,x=v-1-u.padInfo.front,S=b-1-u.padInfo.left,C=y-1-u.padInfo.top,w=In(a.shape,`float32`),T=n.bufferSync(i);for(let e=0;e<u.batchSize;++e)for(let t=0;t<u.inChannels;++t)for(let n=0;n<u.inDepth;++n)for(let r=0;r<u.inHeight;++r)for(let i=0;i<u.inWidth;++i){let a=n-x,o=r-C,s=i-S,c=0;for(let n=0;n<v;n+=h){let r=(a+n)/f;if(!(r<0||r>=u.outDepth||Math.floor(r)!==r))for(let i=0;i<y;i+=g){let a=(o+i)/p;if(!(a<0||a>=u.outHeight||Math.floor(a)!==a))for(let o=0;o<b;o+=_){let l=(s+o)/m;if(l<0||l>=u.outWidth||Math.floor(l)!==l)continue;let f=+(v*y*b-1-d.get(e,r,a,l,t)===n*y*b+i*b+o);if(f===0)continue;let p=T.get(e,r,a,l,t);c+=p*f}}}w.set(c,e,n,r,i,t)}return n.makeTensorInfo(w.shape,w.dtype,w.values)}},LA={kernelName:ro,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a,output:o}=t,s=a;U([a,o],`maxPoolGrad`);let{filterSize:c,strides:l,pad:u,dimRoundingMode:d}=r,f=Sn(s.shape,c,l,1,u,d),p=n.data.get(s.dataId).values,m=In(f.outShape,s.dtype,wO(p,s.shape,s.dtype,f).values),h=f.strideHeight,g=f.strideWidth,_=f.dilationHeight,v=f.dilationWidth,y=f.effectiveFilterHeight,b=f.effectiveFilterWidth,x=b-1-f.padInfo.left,S=y-1-f.padInfo.top,C=In(s.shape,`float32`),w=n.data.get(i.dataId).values,T=In(i.shape,`float32`,w);for(let e=0;e<f.batchSize;++e)for(let t=0;t<f.inChannels;++t)for(let n=0;n<f.inHeight;++n)for(let r=0;r<f.inWidth;++r){let i=n-S,a=r-x,o=0;for(let n=0;n<y;n+=_){let r=(i+n)/h;if(!(r<0||r>=f.outHeight||Math.floor(r)!==r))for(let i=0;i<b;i+=v){let s=(a+i)/g;if(s<0||s>=f.outWidth||Math.floor(s)!==s)continue;let c=+(y*b-1-m.get(e,r,s,t)===n*b+i);if(c===0)continue;let l=T.get(e,r,s,t);o+=l*c}}C.set(o,e,n,r,t)}return n.makeTensorInfo(C.shape,C.dtype,C.values)}},RA={kernelName:io,backendName:`cpu`,kernelFunc:({inputs:e,attrs:t,backend:n})=>{let{x:r}=e,{filterSize:i,strides:a,pad:o,includeBatchInIndex:s}=t;U(r,`MaxPoolWithArgmax`);let c=n.data.get(r.dataId).values,l=Sn(r.shape,i,a,[1,1],o),[u,d]=function(e,t,n,r,i){let a=CO(e,t,n,N(t),i,`max`),o=wO(e,t,n,i,!0,r);return[a.values,o.values]}(c,r.shape,r.dtype,s,l),f=n.write(u,l.outShape,r.dtype),p=n.write(d,l.outShape,r.dtype);return[{dataId:f,shape:l.outShape,dtype:r.dtype},{dataId:p,shape:l.outShape,dtype:`int32`}]}},zA={kernelName:oo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r,s=V(a,i.shape),c=Ea(i.shape,s)[1],l=L(c),u=[],d=n.makeTensorInfo([],`float32`,new Float32Array([l]));u.push(d);let f=Tu({inputs:{x:i},backend:n,attrs:{dtype:`float32`}});u.push(f);let p=zk({inputs:{a:f,b:d},backend:n});u.push(p);let m=Tk({inputs:{x:p},backend:n,attrs:{axis:a,keepDims:o}});return u.forEach(e=>n.disposeIntermediateTensorInfo(e)),m}},ej={kernelName:`Min`,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r;U(i,`min`);let s=V(a,i.shape),c=s,l=on(c,i.shape.length),u=i;l!=null&&(u=gd({inputs:{x:i},backend:n,attrs:{perm:l}}),c=sn(c.length,i.shape.length)),rn(`min`,c,u.shape.length);let[d,f]=Ea(u.shape,c),p=L(f),m=ac(L(d),u.dtype),h=n.data.get(u.dataId).values;for(let e=0;e<m.length;++e){let t=e*p,n=h[t];for(let e=0;e<p;++e){let r=h[t+e];(Number.isNaN(r)||r<n)&&(n=r)}m[e]=n}l!=null&&n.disposeIntermediateTensorInfo(u);let g=n.makeTensorInfo(d,u.dtype,m);if(o){let e=an(d,s),t=RD({inputs:{x:g},backend:n,attrs:{shape:e}});return n.disposeIntermediateTensorInfo(g),t}return g}},tj={kernelName:lo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{paddings:a,mode:o}=r;U(i,`mirrorPad`);let s=a.map((e,t)=>e[0]+i.shape[t]+e[1]),c=a.map(e=>e[0]),l=a.map((e,t)=>e[0]+i.shape[t]),u=o===`reflect`?0:1,d=n.data.get(i.dataId).values,f=i.shape.length,p=N(i.shape),m=L(s),h=s.length,g=N(s),_=Dt(i.dtype,m);for(let e=0;e<m;e++){let t=xl(e,h,g);for(let e=0;e<h;e++)t[e]<c[e]?t[e]=c[e]*2-t[e]-u:t[e]>=l[e]&&(t[e]=(l[e]-1)*2-t[e]+u);t=t.map((e,t)=>e-c[t]);let n=nc(t,f,p);_[e]=d[n]}return{dataId:n.write(_,s,i.dtype),shape:s,dtype:i.dtype}}},nj=Iu(((e,t)=>{let n=e%t;return e<0&&t<0||e>=0&&t>=0?n:(n+t)%t})),rj={kernelName:`Mod`,backendName:`cpu`,kernelFunc:Al(`Mod`,nj)};function ij(e){let{inputs:t,backend:n,attrs:r}=e,{logits:i}=t,{dim:a}=r,o=i.shape.length,s=a;if(s===-1&&(s=o-1),s!==o-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${o} and dim was ${s}`);let c=V([s],i.shape),l=MA({inputs:{x:i},backend:n,attrs:{reductionIndices:c,keepDims:!1}}),u=an(l.shape,c),d=RD({inputs:{x:l},backend:n,attrs:{shape:u}}),f=ju({inputs:{a:i,b:d},backend:n}),p=Rl({inputs:{x:f},backend:n}),m=Tk({inputs:{x:p},backend:n,attrs:{axis:c,keepDims:!1}}),h=RD({inputs:{x:m},backend:n,attrs:{shape:u}}),g=zk({inputs:{a:p,b:h},backend:n});return n.disposeIntermediateTensorInfo(l),n.disposeIntermediateTensorInfo(d),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(h),g}var aj={kernelName:s,backendName:`cpu`,kernelFunc:ij},oj={kernelName:ld,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{logits:i}=t,{numSamples:a,seed:o,normalized:s}=r;U(i,`multinomial`);let c=s?i:ij({inputs:{logits:i},backend:n,attrs:{dim:-1}}),l=c.shape[0],u=c.shape[1],d=n.data.get(c.dataId).values,f=[l,a],p=ac(L(f),`int32`);for(let e=0;e<l;++e){let t=e*u,n=new Float32Array(u-1);n[0]=d[t];for(let e=1;e<n.length;++e)n[e]=n[e-1]+d[t+e];let r=Em.alea(o.toString()),i=e*a;for(let e=0;e<a;++e){let t=r();p[i+e]=n.length;for(let r=0;r<n.length;r++)if(t<n[r]){p[i+e]=r;break}}}return s||n.disposeIntermediateTensorInfo(c),n.makeTensorInfo(f,`int32`,p)}},sj=wu,cj={kernelName:mo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{boxes:i,scores:a}=t,{maxOutputSize:o,iouThreshold:s,scoreThreshold:c}=r;U(i,`NonMaxSuppression`);let{selectedIndices:l}=sj(n.data.get(i.dataId).values,n.data.get(a.dataId).values,o,s,c);return n.makeTensorInfo([l.length],`int32`,new Int32Array(l))}},lj=Du,uj={kernelName:ho,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{boxes:i,scores:a}=t,{maxOutputSize:o,iouThreshold:s,scoreThreshold:c,padToMaxOutputSize:l}=r;U(i,`NonMaxSuppressionPadded`);let{selectedIndices:u,validOutputs:d}=lj(n.data.get(i.dataId).values,n.data.get(a.dataId).values,o,s,c,l);return[n.makeTensorInfo([u.length],`int32`,new Int32Array(u)),n.makeTensorInfo([],`int32`,new Int32Array([d]))]}},dj=id,fj={kernelName:go,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{boxes:i,scores:a}=t,{maxOutputSize:o,iouThreshold:s,scoreThreshold:c,softNmsSigma:l}=r;U(i,`NonMaxSuppressionWithScore`);let{selectedIndices:u,selectedScores:d}=dj(n.data.get(i.dataId).values,n.data.get(a.dataId).values,o,s,c,l);return[n.makeTensorInfo([u.length],`int32`,new Int32Array(u)),n.makeTensorInfo([d.length],`float32`,new Float32Array(d))]}},pj={kernelName:vo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{indices:i}=t,{dtype:a,depth:o,onValue:s,offValue:c}=r;U(i,`oneHot`);let l=L(i.shape),u=new Float32Array(l*o);u.fill(c);let d=n.data.get(i.dataId).values;for(let e=0;e<l;++e)d[e]>=0&&d[e]<o&&(u[e*o+d[e]]=s);return n.makeTensorInfo([...i.shape,o],a,u)}};function mj(e){let{inputs:t,backend:n}=e,{x:r}=t;if(r.dtype===`string`)throw Error(`zerosLike is not supported for string tensors`);if(r.dtype===`complex64`){let e=ed({inputs:{input:r},backend:n}),t=mj({inputs:{x:e},backend:n}),i=LO({inputs:{input:r},backend:n}),a=mj({inputs:{x:i},backend:n}),o=st({inputs:{real:t,imag:a},backend:n});return n.disposeIntermediateTensorInfo(e),n.disposeIntermediateTensorInfo(t),n.disposeIntermediateTensorInfo(i),n.disposeIntermediateTensorInfo(a),o}return aA({backend:n,attrs:{shape:r.shape,value:0,dtype:r.dtype}})}var hj={kernelName:_,backendName:`cpu`,kernelFunc:mj};function gj(e){let{inputs:t,backend:n}=e,{x:r}=t;if(r.dtype===`string`)throw Error(`onesLike is not supported for string tensors`);if(r.dtype===`complex64`){let e=ed({inputs:{input:r},backend:n}),t=gj({inputs:{x:e},backend:n}),i=LO({inputs:{input:r},backend:n}),a=mj({inputs:{x:i},backend:n}),o=st({inputs:{real:t,imag:a},backend:n});return n.disposeIntermediateTensorInfo(e),n.disposeIntermediateTensorInfo(t),n.disposeIntermediateTensorInfo(i),n.disposeIntermediateTensorInfo(a),o}return aA({backend:n,attrs:{shape:r.shape,value:1,dtype:r.dtype}})}var _j={kernelName:yo,backendName:`cpu`,kernelFunc:gj};function vj(e){let{inputs:t,backend:n,attrs:r}=e,{axis:i}=r;if(t.length===1)return Ik({inputs:{input:t[0]},backend:n,attrs:{dim:i}});let a=t[0].shape,o=t[0].dtype;t.forEach(e=>{T(a,e.shape,`All tensors passed to stack must have matching shapes`),O(o===e.dtype,()=>`All tensors passed to stack must have matching dtypes`)});let s=[],c=zO({inputs:t.map(e=>{let t=Ik({inputs:{input:e},backend:n,attrs:{dim:i}});return s.push(t),t}),backend:n,attrs:{axis:i}});return s.forEach(e=>n.disposeIntermediateTensorInfo(e)),c}var yj={kernelName:bo,backendName:`cpu`,kernelFunc:vj},bj={kernelName:xo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{paddings:a,constantValue:o}=r;U(i,`pad`);let s=a.map((e,t)=>e[0]+i.shape[t]+e[1]),c=a.map(e=>e[0]),l=n.data.get(i.dataId).values,u=L(i.shape),d=i.shape.length,f=N(i.shape),p=L(s),m=s.length,h=N(s),g=Dt(i.dtype,p);o!==0&&g.fill(o);for(let e=0;e<u;e++){let t=xl(e,d,f).map((e,t)=>e+c[t]),n=nc(t,m,h);g[n]=l[e]}return{dataId:n.write(g,s,i.dtype),shape:s,dtype:i.dtype}}},xj=Iu((e,t)=>e**+t),Sj={kernelName:`Pow`,backendName:`cpu`,kernelFunc:Al(`Pow`,xj)},Cj={kernelName:ve,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{paramsNestedSplits:i,paramsDenseValues:a,indices:o}=t,{outputRaggedRank:s}=r,c=i.map(e=>n.data.get(e.dataId).values),l=i.map(e=>e.shape),u=n.data.get(a.dataId).values,d=n.data.get(o.dataId).values,[f,p,m]=_d(c,l,u,a.shape,a.dtype,d,o.shape,s),h=f.map(e=>n.makeTensorInfo([e.length],`int32`,e)),g=n.makeTensorInfo(m,a.dtype,p);return h.concat([g])}},wj={kernelName:de,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{starts:r,limits:i,deltas:a}=t,o=n.data.get(r.dataId).values,s=n.data.get(i.dataId).values,c=n.data.get(a.dataId).values,[l,u]=md(o,r.shape,r.dtype,s,i.shape,c,a.shape);return[n.makeTensorInfo([l.length],`int32`,l),n.makeTensorInfo([u.length],r.dtype,u)]}},Tj={kernelName:Oo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{shape:i,values:a,defaultValue:o,rowPartitionTensors:s}=t,{rowPartitionTypes:c}=r,l=n.data.get(i.dataId).values,u=n.data.get(a.dataId).values,d=n.data.get(o.dataId).values,f=s.map(e=>n.data.get(e.dataId).values),p=s.map(e=>e.shape),[m,h]=_u(l,i.shape,u,a.shape,a.dtype,d,o.shape,f,p,c);return n.makeTensorInfo(m,a.dtype,h)}},Ej={kernelName:ko,backendName:`cpu`,kernelFunc:function(e){let{backend:t,attrs:n}=e,{start:r,stop:i,dtype:a,step:o}=n,s=Nc(r,i,o,a);return t.makeTensorInfo([s.length],a,s)}},Dj=ad(Mo,e=>1/e),Oj={kernelName:Mo,backendName:`cpu`,kernelFunc:Dj},kj={kernelName:Io,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i}=t,{alignCorners:a,halfPixelCenters:o,size:s}=r;U(i,`resizeBilinear`);let c=N(i.shape),[l,u]=s,[d,f,p,m]=i.shape,h=n.data.get(i.dataId).values,g=new Float32Array(L([d,l,u,m])),_=[a&&l>1?f-1:f,a&&u>1?p-1:p],v=[a&&l>1?l-1:l,a&&u>1?u-1:u],y=0,b=_[0]/v[0],x=_[1]/v[1];for(let e=0;e<d;e++)for(let t=0;t<l;t++){let n;n=o?b*(t+.5)-.5:b*t;let r=Math.max(0,Math.floor(n)),i=n-r,a=Math.min(f-1,Math.ceil(n)),s=e*c[0]+r*c[1],l=e*c[0]+a*c[1];for(let e=0;e<u;e++){let t;t=o?x*(e+.5)-.5:x*e;let n=Math.max(0,Math.floor(t)),r=t-n,a=Math.min(p-1,Math.ceil(t)),u=s+n*c[2],d=l+n*c[2],f=s+a*c[2],_=l+a*c[2];for(let e=0;e<m;e++){let t=h[u+e],n=h[d+e],a=h[f+e],o=h[_+e],s=t+(a-t)*r,c=s+(n+(o-n)*r-s)*i;g[y++]=c}}}return n.makeTensorInfo([d,l,u,m],`float32`,g)}},Aj={kernelName:Lo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i,dy:a}=t,{alignCorners:o}=r;U([a,i],`resizeBilinearGrad`);let s=N(i.shape),[c,l,u,d]=i.shape,[,f,p]=a.shape,m=new Float32Array(c*l*u*d),h=[o&&f>1?l-1:l,o&&p>1?u-1:u],g=[o&&f>1?f-1:f,o&&p>1?p-1:p],_=h[0]/g[0],v=h[1]/g[1],y=n.data.get(a.dataId).values,b=0;for(let e=0;e<c;e++){let t=e*s[0];for(let e=0;e<f;e++){let n=e*_,r=Math.floor(n),i=Math.min(Math.ceil(n),l-1),a=t+r*s[1],o=t+i*s[1],c=n-r,f=1-c;for(let e=0;e<p;e++){let t=e*v,n=Math.floor(t),r=Math.min(Math.ceil(t),u-1),i=t-n,l=1-i,p=a+n*s[2],h=a+r*s[2],g=o+n*s[2],_=o+r*s[2],x=f*l,S=f*i,C=c*l,w=c*i;for(let e=0;e<d;e++){let t=y[b++];m[p+e]+=t*x,m[h+e]+=t*S,m[g+e]+=t*C,m[_+e]+=t*w}}}}return n.makeTensorInfo([c,u,l,d],`float32`,m)}},jj={kernelName:Ro,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i}=t,{alignCorners:a,halfPixelCenters:o,size:s}=r;U(i,`resizeNearestNeighbor`);let c=N(i.shape),[l,u]=s,[d,f,p,m]=i.shape,h=n.data.get(i.dataId).values,g=new Float32Array(d*l*u*m),_=[a&&l>1?f-1:f,a&&u>1?p-1:p],v=[a&&l>1?l-1:l,a&&u>1?u-1:u],y=_[0]/v[0],b=_[1]/v[1],x=0;for(let e=0;e<d;e++){let t=e*c[0];for(let e=0;e<l;e++){let n=o?y*(e+.5):y*e,r=Math.min(f-1,a?Math.round(n):Math.floor(n));o&&(r=Math.max(0,r));let i=t+r*c[1];for(let e=0;e<u;e++){let t=o?b*(e+.5):b*e,n=Math.min(p-1,a?Math.round(t):Math.floor(t));o&&(n=Math.max(0,n));let r=i+n*c[2];for(let e=0;e<m;e++){let t=h[r+e];g[x++]=t}}}}return n.makeTensorInfo([d,l,u,m],i.dtype,g)}},Mj={kernelName:zo,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i,dy:a}=t,{alignCorners:o}=r;U([a,i],`resizeNearestNeighborGrad`);let s=N(i.shape),c=N(a.shape),[l,u,d,f]=i.shape,[,p,m]=a.shape,h=new Float32Array(l*u*d*f),g=n.data.get(a.dataId).values,_=[o&&p>1?u-1:u,o&&m>1?d-1:d],v=[o&&p>1?p-1:p,o&&m>1?m-1:m],y=_[0]/v[0],b=_[1]/v[1],x=1/y,S=1/b,C=Math.ceil(x)*2+2,w=Math.ceil(S)*2+2;for(let e=0;e<l;e++){let t=e*s[0];for(let e=0;e<u;e++){let n=t+e*s[1],r=Math.floor(e*x),i=Math.floor(r-C/2);for(let r=0;r<d;r++){let a=n+r*s[2],l=Math.floor(r*S),_=Math.floor(l-w/2);for(let n=0;n<f;n++){let s=0;for(let a=0;a<C;a++){let l=a+i;if(l<0||l>=p)continue;let f=t+l*c[1],h=l*y,v=Math.min(u-1,o?Math.round(h):Math.floor(h));if(e===v)for(let e=0;e<w;e++){let t=e+_;if(t<0||t>=m)continue;let i=f+t*c[2],a=t*b,l=Math.min(d-1,o?Math.round(a):Math.floor(a));r===l&&(s+=g[i+n])}}h[a+n]=s}}}}return n.makeTensorInfo(i.shape,i.dtype,h)}},Nj={kernelName:C,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{dims:a}=r;U(i,`reverse`);let o=i.shape.length,s=V(a,i.shape);if(o===0)return it({inputs:{x:i},backend:n});let c=new Ol(i.shape,i.dtype),l=n.bufferSync(i);for(let e=0;e<c.size;e++){let t=c.indexToLoc(e),n=t.slice();s.forEach(e=>n[e]=i.shape[e]-1-n[e]),c.set(l.get(...n),...t)}return n.makeTensorInfo(c.shape,c.dtype,c.values)}},Pj={kernelName:al,backendName:`cpu`,kernelFunc:({inputs:e,attrs:t,backend:n})=>{let{image:r}=e,{radians:i,fillValue:a,center:o}=t,s=Dt(r.dtype,L(r.shape)),[c,l,u,d]=r.shape,[f,p]=nt(o,l,u),m=Math.sin(i),h=Math.cos(i),g=n.data.get(r.dataId).values;for(let e=0;e<c;e++){let t=e*u*l*d;for(let e=0;e<l;e++){let n=u*d*e;for(let r=0;r<u;r++){let i=r*d;for(let o=0;o<d;o++){let _=[c,e,r,o],v=_[2],y=_[1],b=(v-f)*h-(y-p)*m,x=(v-f)*m+(y-p)*h;b=Math.round(b+f),x=Math.round(x+p);let S=a;if(typeof a!=`number`&&(S=o===3?255:a[o]),b>=0&&b<u&&x>=0&&x<l){let e=u*d*x,n=b*d;S=g[t+e+n+o]}let C=t+n+i+o;s[C]=S}}}}return{dataId:n.write(s,r.shape,r.dtype),shape:r.shape,dtype:r.dtype}}},Fj=ad(wc,e=>{let t=Math.floor(e);return e-t<.5?Math.floor(e):e-t>.5?Math.ceil(e):t%2==0?t:t+1}),Ij={kernelName:wc,backendName:`cpu`,kernelFunc:Fj},Lj={kernelName:kl,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{indices:i,updates:a}=t,{shape:o}=r,{sliceRank:s,numUpdates:c,sliceSize:l,strides:u,outputSize:d}=It(a,i,o),f=n.bufferSync(i),p=n.bufferSync(a),m=ku(f,p,o,d,l,c,s,u,0,!0);return n.makeTensorInfo(o,m.dtype,m.values)}};function Rj(e,t){let n=0,r=e.length,i=0;for(;n<r;)i=Math.floor((n+r)/2),e[i]<t?n=i+1:r=i;return r}function zj(e,t){let n=0,r=e.length,i=0;for(;n<r;)i=Math.floor((n+r)/2),e[i]<=t?n=i+1:r=i;return r}var eM={kernelName:Ne,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{sortedSequence:i,values:a}=t,{side:o}=r,s=function(e,t,n,r,i,a){let o=Fe(`int32`,n*i);for(let s=0;s<n;++s){let n=e.slice(s*r,(s+1)*r),c=s*i;for(let e=0;e<i;++e)o[c+e]=a===`left`?Rj(n,t[e+c]):zj(n,t[e+c])}return o}(n.data.get(i.dataId).values,n.data.get(a.dataId).values,i.shape[0],i.shape[1],a.shape[1],o);return n.makeTensorInfo(a.shape,`int32`,s)}},tM={kernelName:Da,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{condition:r,t:i,e:a}=t;U([r,i,a],`select`);let o=r.shape.length,s=n.data.get(r.dataId).values,c=n.data.get(i.dataId).values,l=n.data.get(a.dataId).values,u=Pe(i.dtype,a.dtype),d=ac(L(i.shape),u),f=0,p=o===0||o>1||i.shape.length===1?1:L(i.shape.slice(1));for(let e=0;e<s.length;e++)for(let t=0;t<p;t++)s[e]===1?d[f++]=c[e]:d[f++]=l[e];return n.makeTensorInfo(i.shape,u,d)}},nM=Ee,rM=Di,iM=ad(Fn,e=>e>=0?rM*e:nM*(Math.exp(e)-1)),aM={kernelName:Fn,backendName:`cpu`,kernelFunc:iM},oM=ad(Ca,e=>e<0?-1:+(e>0)),sM={kernelName:Ca,backendName:`cpu`,kernelFunc:oM},cM={kernelName:`Sin`,backendName:`cpu`,kernelFunc:ad(`Sin`,e=>Math.sin(e))},lM=ad(Ai,e=>Math.sinh(e)),uM={kernelName:Ai,backendName:`cpu`,kernelFunc:lM},dM=Math.log(1.1920928955078125e-7)+2,fM=ad(es,e=>{let t=e>-dM,n=e<dM,r=Math.exp(e);return n?r:t?e:Math.log(1+r)}),pM={kernelName:es,backendName:`cpu`,kernelFunc:fM},mM={kernelName:ts,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:a}=t,{blockShape:o,paddings:s}=r;U([a],`spaceToBatchND`);let c=L(o),l=[[0,0]];l.push(...s);for(let e=1+o.length;e<a.shape.length;++e)l.push([0,0]);let u=bj.kernelFunc({inputs:{x:a},backend:n,attrs:{paddings:l,constantValue:0}}),d=zc(u.shape,o,c,!1),f=Dc(d.length,o.length,!1),p=i(u.shape,o,c,!1),m=RD({inputs:{x:u},backend:n,attrs:{shape:d}}),h=gd({inputs:{x:m},backend:n,attrs:{perm:f}}),g=RD({inputs:{x:h},backend:n,attrs:{shape:p}});return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(h),g}},hM={kernelName:ns,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{indices:r,values:i,denseShape:a,defaultValue:o}=t;if(a.shape.length!==1)throw Error(`Dense shape must be a vector, saw:
        ${a.shape}`);if(r.shape.length!==2)throw Error(`Indices must be a matrix, saw:
        ${r.shape}`);if(i.shape.length!==1)throw Error(`Values must be a vector, saw:
        ${i.shape}`);if(o.shape.length!==0)throw Error(`Default value must be a scalar, saw:
        ${o.shape}`);let s=n.data.get(r.dataId).values,c=n.data.get(i.dataId).values,l=n.data.get(a.dataId).values,u=n.data.get(o.dataId).values[0],[d,f,p,m,h]=Eu(s,r.shape,r.dtype,c,i.dtype,l,u);return[n.makeTensorInfo(f,r.dtype,d),n.makeTensorInfo([f[0]],i.dtype,p),n.makeTensorInfo([m.length],`bool`,new Uint8Array(m.map(e=>Number(e)))),n.makeTensorInfo([h.length],r.dtype,new Int32Array(h))]}},gM={kernelName:rs,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{inputIndices:r,inputShape:i,newShape:a}=t;if(r.shape.length!==2)throw Error(`Input indices should be a matrix but received shape
        ${r.shape}`);if(i.shape.length!==1)throw Error(`Input shape should be a vector but received shape
        ${i.shape}`);if(a.shape.length!==1)throw Error(`Target shape should be a vector but received shape ${a.shape}`);let o=Array.from(n.data.get(i.dataId).values),s=n.data.get(r.dataId).values,c=Array.from(n.data.get(a.dataId).values),[l,u,d]=Cu(s,r.shape,r.dtype,o,c);return[n.makeTensorInfo(u,r.dtype,l),n.makeTensorInfo([d.length],a.dtype,new Int32Array(d))]}},_M={kernelName:is,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{data:r,indices:i,segmentIds:a}=t;if(r.shape.length<1)throw Error(`Data should be at least 1 dimensional but received scalar`);if(i.shape.length!==1)throw Error(`Indices should be a vector but received shape
          ${i.shape}`);if(a.shape.length!==1)throw Error(`Segment ids should be a vector but received shape
          ${a.shape}`);if(i.shape[0]!==a.shape[0])throw Error(`segmentIds and indices should have same size.`);let o=n.data.get(r.dataId).values,s=n.data.get(i.dataId).values,c=n.data.get(a.dataId).values,[l,u]=fd(o,r.shape,r.dtype,s,c,!0);return n.makeTensorInfo(u,r.dtype,l)}},vM={kernelName:as,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{data:r,indices:i,segmentIds:a}=t;if(r.shape.length<1)throw Error(`Data should be at least 1 dimensional but received scalar`);if(i.shape.length!==1)throw Error(`Indices should be a vector but received shape
         ${i.shape}`);if(a.shape.length!==1)throw Error(`Segment ids should be a vector but received shape
         ${a.shape}`);if(i.shape[0]!==a.shape[0])throw Error(`segmentIds and indices should have same size.`);let o=n.data.get(r.dataId).values,s=n.data.get(i.dataId).values,c=n.data.get(a.dataId).values,[l,u]=fd(o,r.shape,r.dtype,s,c);return n.makeTensorInfo(u,r.dtype,l)}},yM={kernelName:os,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{sparseIndices:i,sparseValues:a,defaultValue:o}=t,{outputShape:s}=r,{sliceRank:c,numUpdates:l,sliceSize:u,strides:d,outputSize:f}=It(a,i,s),p=n.bufferSync(i),m;switch(a.dtype){case`bool`:{let e=n.bufferSync(a),t=!!n.data.get(o.dataId).values[0];m=ku(p,e,s,f,u,l,c,d,t,!1);break}case`float32`:case`int32`:{let e=n.bufferSync(a),t=n.data.get(o.dataId).values[0];m=ku(p,e,s,f,u,l,c,d,t,!1);break}case`string`:{let e=n.bufferSync(a),t=xc(n.data.get(o.dataId).values[0]);m=ku(p,e,s,f,u,l,c,d,t,!1);break}default:throw Error(`Unsupported type ${a.dtype}`)}return n.makeTensorInfo(s,m.dtype,m.values)}},bM={kernelName:ss,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{numOrSizeSplits:a,axis:o}=r,s=V(o,i.shape)[0],c=Co(i,a,s),l=Array(i.shape.length).fill(0),u=i.shape.slice();return c.map(e=>{let t=[...u];t[s]=e;let r=hc({inputs:{x:i},backend:n,attrs:{begin:l,size:t}});return l[s]+=e,r})}},xM={kernelName:ls,backendName:`cpu`,kernelFunc:({inputs:e,backend:t})=>{let{x:n}=e;U(n,`square`);let r=t.data.get(n.dataId).values,i=new Float32Array(r.length);for(let e=0;e<r.length;++e){let t=r[e];i[e]=t*t}return{dataId:t.write(i,n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}},SM=ad(fs,(e,t)=>isNaN(e)?NaN:e>0?1:t.alpha),CM={kernelName:fs,backendName:`cpu`,kernelFunc:SM},wM={kernelName:ps,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{begin:a,end:o,strides:s,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:d,shrinkAxisMask:f}=r;U(i,`stridedSlice`);let{finalShapeSparse:p,finalShape:m,isIdentity:h,sliceDim0:g,isSimpleSlice:_,begin:v,end:y,strides:b}=gt(i.shape,a,o,s,c,l,u,d,f),x;if(h)x=RD({inputs:{x:i},backend:n,attrs:{shape:m}});else if(g||_){O(i.shape.length>=1,()=>`Input must have rank at least 1, got: ${i.shape.length}`);let e=pt(v,y,b),t=hc({inputs:{x:i},backend:n,attrs:{begin:v,size:e}});x=RD({inputs:{x:t},backend:n,attrs:{shape:m}}),n.disposeIntermediateTensorInfo(t)}else{let e=n.bufferSync(i),t=td(p,e,b,v);x=n.makeTensorInfo(m,t.dtype,t.values)}return x}},TM={kernelName:ms,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{separator:i,nGramWidths:a,leftPad:o,rightPad:s,padWidth:c,preserveShortSequences:l}=r,{data:u,dataSplits:d}=t,f=n.data.get(u.dataId).values,p=n.data.get(d.dataId).values,[m,h]=Cc(f,p,i,a,o,s,c,l);return[n.makeTensorInfo([m.length],`string`,m),n.makeTensorInfo(d.shape,`int32`,h)]}},EM={kernelName:hs,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{skipEmpty:i}=r,{input:a,delimiter:o}=t;if(a.dtype!==`string`)throw Error(`Input must be of datatype string`);if(a.shape.length!==1)throw Error(`Input must be a vector, got shape: ${a.shape}`);if(o.shape.length!==0)throw Error(`Delimiter must be a scalar, got shape: ${o.shape}`);let s=n.data.get(a.dataId).values,c=n.data.get(o.dataId).values[0],[l,u,d]=jc(s,c,i),f=u.length;return[n.makeTensorInfo([f,2],`int32`,l),n.makeTensorInfo([f],`string`,u),n.makeTensorInfo([2],`int32`,new Int32Array(d))]}},DM={kernelName:gs,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{numBuckets:i}=r,{input:a}=t;if(a.dtype!==`string`)throw Error(`Input must be of datatype string`);if(i<=0)throw Error(`Number of buckets must be at least 1`);let o=n.data.get(a.dataId).values,s=dc(o,i);return n.makeTensorInfo(a.shape,`int32`,s)}},OM={kernelName:`Tan`,backendName:`cpu`,kernelFunc:ad(`Tan`,e=>Math.tan(e))},kM=ad(bs,e=>Math.tanh(e));function AM(e,t,n){switch(n){case`reflect`:return jM(e,t);case`wrap`:return MM(e,t);case`nearest`:return PM(e,t);default:return NM(e,t)}}function jM(e,t){let n=e;if(n<0){if(t<=1)n=0;else{let e=2*t;n<e&&(n=e*Math.trunc(-n/e)+n),n=n<-t?n+e:-n-1}}else if(n>t-1){if(t<=1)n=0;else{let e=2*t;(n-=e*Math.trunc(n/e))>=t&&(n=e-n-1)}}return Ec(0,n,t-1)}function MM(e,t){let n=e;if(n<0){if(t<=1)n=0;else{let e=t-1;n+=t*(Math.trunc(-n/e)+1)}}else if(n>t-1){if(t<=1)n=0;else{let e=t-1;n-=t*Math.trunc(n/e)}}return Ec(0,n,t-1)}function NM(e,t){return e}function PM(e,t){return Ec(0,e,t-1)}function FM(e,t,n,r,i,a,o,s,c,l,u){let d=o*r+s*i+c*a+l;return 0<=s&&s<t&&0<=c&&c<n?e[d]:u}function IM(e,t,n,r,i,a,o,s,c,l,u){return FM(e,t,n,r,i,a,o,Math.round(s),Math.round(c),l,u)}function LM(e,t,n,r,i,a,o,s,c,l,u){let d=Math.floor(s),f=Math.floor(c),p=d+1,m=f+1,h=(m-c)*FM(e,t,n,r,i,a,o,d,f,l,u)+(c-f)*FM(e,t,n,r,i,a,o,d,m,l,u),g=(m-c)*FM(e,t,n,r,i,a,o,p,f,l,u)+(c-f)*FM(e,t,n,r,i,a,o,p,m,l,u);return(p-s)*h+(s-d)*g}var RM=[nO,pd,iO,oO,su,sO,cO,lO,uO,dO,pO,hO,_O,bO,SO,EO,DO,OO,kO,tO,AO,jO,MO,eu,NO,dd,tu,FO,ct,IO,ek,nk,rk,ik,ak,ok,sk,ck,uk,dk,fk,pk,mk,hk,_k,vk,yk,bk,xk,Sk,Ck,wk,Dk,DD,Ok,Ll,Fk,du,Lk,fu,iA,oA,sA,Ml,vd,cA,lA,uA,dA,zl,Il,at,fA,RO,mA,gA,vA,kD,ou,iu,yA,Nu,xA,wA,EA,kA,AA,jA,NA,Pu,PA,FA,IA,LA,RA,zA,ej,au,tj,rj,oj,Pl,uu,cj,uj,fj,hd,pj,_j,yj,bj,Sj,MD,bu,Cj,wj,Tj,Ej,sd,eA,Oj,PD,ID,zD,kj,Aj,jj,Mj,Nj,Pj,Ij,Ou,Lj,eM,tM,aM,Lu,sM,cM,uM,Ci,aj,pM,mM,hM,gM,_M,vM,yM,bM,Fu,xM,xu,cd,CM,wM,TM,EM,DM,vu,Ek,OM,{kernelName:bs,backendName:`cpu`,kernelFunc:kM},{kernelName:xs,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{tensor:r,indices:i,updates:a}=t,{sliceRank:o,numUpdates:s,sliceSize:c,strides:l,outputSize:u}=It(a,i,r.shape),d=n.bufferSync(i),f=n.bufferSync(a),p=n.bufferSync(r),m=ku(d,f,r.shape,u,c,s,o,l,p,!1);return n.makeTensorInfo(r.shape,m.dtype,m.values)}},{kernelName:Ss,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{reps:a}=r;U(i,`tile`);let o=od(n.bufferSync(i),a);return n.makeTensorInfo(o.shape,o.dtype,o.values)}},{kernelName:oe,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{k:a,sorted:o}=r;U(i,`topk`);let s=n.data.get(i.dataId).values,[c,l]=zu(s,i.shape,i.dtype,a,o);return[n.makeTensorInfo(c.shape,c.dtype,c.values),n.makeTensorInfo(l.shape,l.dtype,l.values)]}},{kernelName:ws,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{image:i,transforms:a}=t,{interpolation:o,fillMode:s,fillValue:c,outputShape:l}=n,[u,d,f,p]=i.shape,[m,h]=l??[d,f],g=[u,m,h,p],_=N(i.shape),v=_[0],y=_[1],b=_[2],x=N(g),S=x[0],C=x[1],w=x[2],T=Dt(i.dtype,L(g));T.fill(c);let ee=r.data.get(i.dataId).values,te=r.data.get(a.dataId).values;for(let e=0;e<u;++e){let t=a.shape[0]===1?te:te.subarray(e*8,e*8+8);for(let n=0;n<m;++n)for(let r=0;r<h;++r)for(let i=0;i<p;++i){let a,l=t[6]*r+t[7]*n+1;if(l===0)continue;let u=(t[0]*r+t[1]*n+t[2])/l,p=(t[3]*r+t[4]*n+t[5])/l,m=AM(u,f,s),h=AM(p,d,s);switch(o){case`nearest`:a=IM(ee,d,f,v,y,b,e,h,m,i,c);break;case`bilinear`:a=LM(ee,d,f,v,y,b,e,h,m,i,c);break;default:throw Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${o}`)}let g=e*S+n*C+r*w+i;T[g]=a}return r.makeTensorInfo(g,i.dtype,T)}return{dataId:r.write(T,g,i.dtype),shape:i.shape,dtype:i.dtype}}},lu,{kernelName:be,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{axis:i}=n,{x:a}=t;U(a,`unique`);let o=r.data.get(a.dataId).values,{outputValues:s,outputShape:c,indices:l}=gl(o,i,a.shape,a.dtype);return[r.makeTensorInfo(c,a.dtype,s),r.makeTensorInfo([l.length],`int32`,l)]}},{kernelName:pe,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{value:i}=t,{axis:a}=r;a<0&&(a+=i.shape.length);let o=i.shape.length,s=i.shape[a],c=Array(o-1),l=0;for(let e=0;e<o;e++)e!==a&&(c[l++]=i.shape[e]);let u=Array(o).fill(0),d=i.shape.slice();d[a]=1;let f=Array(s);for(let e=0;e<f.length;e++){u[a]=e;let t=hc({inputs:{x:i},backend:n,attrs:{begin:u,size:d}});f[e]=RD({inputs:{x:t},backend:n,attrs:{shape:c}}),n.disposeIntermediateTensorInfo(t)}return f}},{kernelName:Os,backendName:`cpu`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,segmentIds:a}=t,{numSegments:o}=r;U(i,`unsortedSegmentSum`);let s=i.shape.length,c=a.shape.length,l=[],u=[],d=s-c,f=a;for(let e=0;e<d;++e){let t=Ik({inputs:{input:f},backend:n,attrs:{dim:e+1}});f=t,u.push(t)}for(let e=0;e<o;++e){let t=ll(e,`int32`),r=n.makeTensorInfo([],`int32`,t),a=pu({inputs:{a:r,b:f},backend:n}),o=Tu({inputs:{x:a},backend:n,attrs:{dtype:`float32`}}),s=Fl({inputs:{a:o,b:i},backend:n}),c=Tk({inputs:{x:s},backend:n,attrs:{axis:0,keepDims:!1}});l.push(c),u.push(r),u.push(a),u.push(o),u.push(s),u.push(c)}let p=vj({inputs:l,backend:n,attrs:{axis:0}});return u.forEach(e=>n.disposeIntermediateTensorInfo(e)),p}},hj];for(let e of RM)ui(e);var zM={},eN={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function tN(e,t){zM[e]=t}function nN(e,t){if(!(e in zM)||t!=null){let n=function(e,t){if(e!==1&&e!==2)throw Error(`Cannot get WebGL rendering context, WebGL is disabled.`);let n=t??function(e){if(!A().getBool(`IS_SAFARI`)&&typeof OffscreenCanvas<`u`&&e===2)return new OffscreenCanvas(300,150);if(typeof document<`u`)return document.createElement(`canvas`);throw Error(`Cannot create a canvas in this context`)}(e);return n.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),delete zM[e]},!1),A().getBool(`SOFTWARE_WEBGL_ENABLED`)&&(eN.failIfMajorPerformanceCaveat=!1),e===1?n.getContext(`webgl`,eN)||n.getContext(`experimental-webgl`,eN):n.getContext(`webgl2`,eN)}(e,t);if(n!==null)zM[e]=n;else return console.log(`Could not get context for WebGL version`,e),null}let n=zM[e];return n==null||n.isContextLost()?(delete zM[e],nN(e)):(n.disable(n.DEPTH_TEST),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.disable(n.DITHER),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SAMPLE_COVERAGE),n.enable(n.SCISSOR_TEST),n.enable(n.CULL_FACE),n.cullFace(n.BACK),zM[e])}var rN;{let e=rN||={};e[e.DENSE=0]=`DENSE`,e[e.SHARED_BATCH=1]=`SHARED_BATCH`}var iN;{let e=iN||={};e[e.RENDER=0]=`RENDER`,e[e.UPLOAD=1]=`UPLOAD`,e[e.PIXELS=2]=`PIXELS`,e[e.DOWNLOAD=3]=`DOWNLOAD`}var aN;{let e=aN||={};e[e.UNPACKED_FLOAT16=0]=`UNPACKED_FLOAT16`,e[e.UNPACKED_FLOAT32=1]=`UNPACKED_FLOAT32`,e[e.PACKED_4X1_UNSIGNED_BYTE=2]=`PACKED_4X1_UNSIGNED_BYTE`,e[e.PACKED_2X2_FLOAT32=3]=`PACKED_2X2_FLOAT32`,e[e.PACKED_2X2_FLOAT16=4]=`PACKED_2X2_FLOAT16`}function oN(e,t){return[t,e]}function sN(e){let t=L(e),n=Math.ceil(t/4);return fc(n)}function cN(e,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(e/2))]}function lN(e,t){let n,r,i,a,o,s,c,l,u,d;return A().getNumber(`WEBGL_VERSION`)===2?(n=e.R32F,r=e.R16F,i=e.RGBA16F,a=e.RGBA32F,o=e.RED,c=4,l=1,u=e.HALF_FLOAT,d=e.FLOAT,s=e.RGBA8):(n=e.RGBA,r=e.RGBA,i=e.RGBA,a=e.RGBA,o=e.RGBA,l=c=4,u=t==null?null:t.HALF_FLOAT_OES,d=e.FLOAT,s=e.RGBA),{internalFormatFloat:n,internalFormatHalfFloat:r,internalFormatPackedHalfFloat:i,internalFormatPackedFloat:a,textureFormatFloat:o,downloadTextureFormat:s,downloadUnpackNumChannels:c,defaultNumChannels:l,textureTypeHalfFloat:u,textureTypeFloat:d}}var uN=e({assertNotComplex:()=>xP,bindCanvasToFramebuffer:()=>FN,bindColorTextureToFramebuffer:()=>IN,bindTextureToProgramUniformSampler:()=>PN,bindTextureUnit:()=>AN,bindVertexBufferToProgramAttribute:()=>kN,callAndCheck:()=>Z,canBeRepresented:()=>pN,createFragmentShader:()=>_N,createFramebuffer:()=>ON,createProgram:()=>bN,createStaticIndexBuffer:()=>wN,createStaticVertexBuffer:()=>CN,createTexture:()=>EN,createVertexShader:()=>gN,getBatchDim:()=>nP,getExtensionOrThrow:()=>hN,getFramebufferErrorMessage:()=>zN,getMaxTexturesInShader:()=>pP,getNumChannels:()=>TN,getProgramUniformLocation:()=>NN,getProgramUniformLocationOrThrow:()=>MN,getRowsCols:()=>rP,getShapeAs3D:()=>iP,getTextureShapeFromLogicalShape:()=>aP,getWebGLDisjointQueryTimerVersion:()=>mP,getWebGLErrorMessage:()=>mN,getWebGLMaxTextureSize:()=>uP,hasExtension:()=>hP,isCapableOfRenderingToFloatTexture:()=>_P,isDownloadFloatTextureEnabled:()=>vP,isReshapeFree:()=>sP,isWebGLFenceEnabled:()=>bP,isWebGLVersionEnabled:()=>gP,linkProgram:()=>xN,logShaderSourceAndInfoLog:()=>yN,resetMaxTextureSize:()=>dP,resetMaxTexturesInShader:()=>fP,unbindColorTextureFromFramebuffer:()=>LN,unbindTextureUnit:()=>jN,validateFramebuffer:()=>RN,validateProgram:()=>SN,validateTextureSize:()=>DN});function Z(e,t){let n=t();return A().getBool(`DEBUG`)&&function(e){let t=e.getError();if(t!==e.NO_ERROR)throw Error(`WebGL Error: `+mN(e,t))}(e),n}var dN=5.96e-8,fN=65504;function pN(e){return!!(A().getBool(`WEBGL_RENDER_FLOAT32_ENABLED`)||e===0||dN<Math.abs(e)&&Math.abs(e)<fN)}function mN(e,t){switch(t){case e.NO_ERROR:return`NO_ERROR`;case e.INVALID_ENUM:return`INVALID_ENUM`;case e.INVALID_VALUE:return`INVALID_VALUE`;case e.INVALID_OPERATION:return`INVALID_OPERATION`;case e.INVALID_FRAMEBUFFER_OPERATION:return`INVALID_FRAMEBUFFER_OPERATION`;case e.OUT_OF_MEMORY:return`OUT_OF_MEMORY`;case e.CONTEXT_LOST_WEBGL:return`CONTEXT_LOST_WEBGL`;default:return`Unknown error code ${t}`}}function hN(e,t){return eP(e,()=>e.getExtension(t),`Extension "`+t+`" not supported on this browser.`)}function gN(e,t){let n=eP(e,()=>e.createShader(e.VERTEX_SHADER),`Unable to create vertex WebGLShader.`);if(Z(e,()=>e.shaderSource(n,t)),Z(e,()=>e.compileShader(n)),e.getShaderParameter(n,e.COMPILE_STATUS)===!1)throw console.log(e.getShaderInfoLog(n)),Error(`Failed to compile vertex shader.`);return n}function _N(e,t){let n=eP(e,()=>e.createShader(e.FRAGMENT_SHADER),`Unable to create fragment WebGLShader.`);if(Z(e,()=>e.shaderSource(n,t)),Z(e,()=>e.compileShader(n)),A().get(`ENGINE_COMPILE_ONLY`))return n;if(e.getShaderParameter(n,e.COMPILE_STATUS)===!1)throw yN(t,e.getShaderInfoLog(n)),Error(`Failed to compile fragment shader.`);return n}var vN=/ERROR: [0-9]+:([0-9]+):/g;function yN(e,t){let n=vN.exec(t);if(n==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(e);return}let r=+n[1],i=e.split(`
`),a=i.length.toString().length+2,o=i.map((e,t)=>lc((t+1).toString(),a)+e),s=0;for(let e=0;e<o.length;e++)s=Math.max(o[e].length,s);let c=o.slice(0,r-1),l=o.slice(r-1,r),u=o.slice(r);console.log(c.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${lc(l[0],s)}`,`border:1px solid red; background-color:#e3d2d2; color:#a61717`),console.log(u.join(`
`))}function bN(e){return eP(e,()=>e.createProgram(),`Unable to create WebGLProgram.`)}function xN(e,t){if(Z(e,()=>e.linkProgram(t)),!A().get(`ENGINE_COMPILE_ONLY`)&&e.getProgramParameter(t,e.LINK_STATUS)===!1)throw console.log(e.getProgramInfoLog(t)),Error(`Failed to link vertex and fragment shaders.`)}function SN(e,t){if(Z(e,()=>e.validateProgram(t)),e.getProgramParameter(t,e.VALIDATE_STATUS)===!1)throw console.log(e.getProgramInfoLog(t)),Error(`Shader program validation failed.`)}function CN(e,t){let n=eP(e,()=>e.createBuffer(),`Unable to create WebGLBuffer`);return Z(e,()=>e.bindBuffer(e.ARRAY_BUFFER,n)),Z(e,()=>e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW)),n}function wN(e,t){let n=eP(e,()=>e.createBuffer(),`Unable to create WebGLBuffer`);return Z(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n)),Z(e,()=>e.bufferData(e.ELEMENT_ARRAY_BUFFER,t,e.STATIC_DRAW)),n}function TN(){return A().getNumber(`WEBGL_VERSION`)===2?1:4}function EN(e){return eP(e,()=>e.createTexture(),`Unable to create WebGLTexture.`)}function DN(e,t){let n=A().getNumber(`WEBGL_MAX_TEXTURE_SIZE`);if(e<=0||t<=0){let n=`[${e}x${t}]`;throw Error(`Requested texture size `+n+` is invalid.`)}if(e>n||t>n){let r=`[${e}x${t}]`,i=`[${n}x${n}]`;throw Error(`Requested texture size `+r+` greater than WebGL maximum on this browser / GPU `+i+`.`)}}function ON(e){return eP(e,()=>e.createFramebuffer(),`Unable to create WebGLFramebuffer.`)}function kN(e,t,n,r,i,a,o){let s=e.getAttribLocation(t,n);return s!==-1&&(Z(e,()=>e.bindBuffer(e.ARRAY_BUFFER,r)),Z(e,()=>e.vertexAttribPointer(s,i,e.FLOAT,!1,a,o)),Z(e,()=>e.enableVertexAttribArray(s)),!0)}function AN(e,t,n){tP(e,n),Z(e,()=>e.activeTexture(e.TEXTURE0+n)),Z(e,()=>e.bindTexture(e.TEXTURE_2D,t))}function jN(e,t){tP(e,t),Z(e,()=>e.activeTexture(e.TEXTURE0+t)),Z(e,()=>e.bindTexture(e.TEXTURE_2D,null))}function MN(e,t,n){return eP(e,()=>e.getUniformLocation(t,n),`uniform "`+n+`" not present in program.`)}function NN(e,t,n){return e.getUniformLocation(t,n)}function PN(e,t,n,r){Z(e,()=>AN(e,t,r)),Z(e,()=>e.uniform1i(n,r))}function FN(e){Z(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),Z(e,()=>e.viewport(0,0,e.canvas.width,e.canvas.height)),Z(e,()=>e.scissor(0,0,e.canvas.width,e.canvas.height))}function IN(e,t,n){Z(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,n)),Z(e,()=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0))}function LN(e,t){Z(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,t)),Z(e,()=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0))}function RN(e){let t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE)throw Error(`Error binding framebuffer: `+zN(e,t))}function zN(e,t){switch(t){case e.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return`FRAMEBUFFER_INCOMPLETE_ATTACHMENT`;case e.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return`FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT`;case e.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return`FRAMEBUFFER_INCOMPLETE_DIMENSIONS`;case e.FRAMEBUFFER_UNSUPPORTED:return`FRAMEBUFFER_UNSUPPORTED`;default:return`unknown error ${t}`}}function eP(e,t,n){let r=Z(e,()=>t());if(r==null)throw Error(n);return r}function tP(e,t){let n=e.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,r=t+e.TEXTURE0;if(r<e.TEXTURE0||r>n){let e=`[gl.TEXTURE0, gl.TEXTURE${n}]`;throw Error(`textureUnit must be in ${e}.`)}}function nP(e,t=2){return L(e.slice(0,e.length-t))}function rP(e){if(e.length===0)throw Error(`Cannot get rows and columns of an empty shape array.`);return[e.length>1?e[e.length-2]:1,e[e.length-1]]}function iP(e){let t=[1,1,1];return e.length===0||e.length===1&&e[0]===1||(t=[nP(e),...rP(e)]),t}function aP(e,t=!1){let n=A().getNumber(`WEBGL_MAX_TEXTURE_SIZE`),r=A().getNumber(`WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE`);r===1/0&&A().getBool(`WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE`)&&(r=n/2),t&&(n*=2,r*=2,(e=e.map((t,n)=>n>=e.length-2?oc(e[n]):e[n])).length===1&&(e=[2,e[0]])),e.length!==2&&(e=pc(e).newShape);let i=L(e),a=null;e.length<=1&&i<=n?a=[1,i]:e.length===2&&e[0]<=n&&e[1]<=n?a=e:e.length===3&&e[0]*e[1]<=n&&e[2]<=n?a=[e[0]*e[1],e[2]]:e.length===3&&e[0]<=n&&e[1]*e[2]<=n?a=[e[0],e[1]*e[2]]:e.length===4&&e[0]*e[1]*e[2]<=n&&e[3]<=n?a=[e[0]*e[1]*e[2],e[3]]:e.length===4&&e[0]<=n&&e[1]*e[2]*e[3]<=n&&(a=[e[0],e[1]*e[2]*e[3]]);let o=a!=null&&Math.max(...a)>r&&Math.min(...a)<=(t?2:1)&&Math.min(...a)>0;if(a==null||o){if(t){let t=nP(e),n=2,r=2;e.length&&([n,r]=rP(e)),i=n/2*t*(r/2),a=fc(i).map(e=>e*2)}else a=fc(i)}return a}function oP(e){return e%2==0}function sP(e,t){if(e=e.slice(-2),t=t.slice(-2),Fs(e,t)||!e.length||!t.length||e[0]===0||e[1]===0||t[0]===0||t[1]===0)return!0;if(e.length!==t.length){let n=e[e.length-1],r=t[t.length-1];if(n===r||oP(n)&&oP(r)&&(e[0]===1||t[0]===1))return!0}return e[1]===t[1]&&oP(e[0])&&oP(t[0])}var cP,lP;function uP(e){if(cP==null){let t=nN(e);cP=t.getParameter(t.MAX_TEXTURE_SIZE)}return cP}function dP(){cP=null}function fP(){lP=null}function pP(e){if(lP==null){let t=nN(e);lP=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,lP)}function mP(e){if(e===0)return 0;let t=nN(e);return hP(t,`EXT_disjoint_timer_query_webgl2`)&&e===2?2:+!!hP(t,`EXT_disjoint_timer_query`)}function hP(e,t){return e.getExtension(t)!=null}function gP(e){try{if(nN(e)!=null)return!0}catch(e){return console.log(`Error when getting WebGL context: `,e),!1}return!1}function _P(e){if(e===0)return!1;let t=nN(e);if(e===1){if(!hP(t,`OES_texture_float`))return!1}else if(!hP(t,`EXT_color_buffer_float`))return!1;return yP(t)}function vP(e){if(e===0)return!1;let t=nN(e);if(e===1){if(!hP(t,`OES_texture_float`)||!hP(t,`WEBGL_color_buffer_float`))return!1}else{if(hP(t,`EXT_color_buffer_float`))return yP(t);let e=`EXT_color_buffer_half_float`;return hP(t,e)?function(e,t){let n=lN(e,t),r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,n.internalFormatHalfFloat,1,1,0,n.textureFormatFloat,n.textureTypeHalfFloat,null);let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0);let a=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(r),e.deleteFramebuffer(i),a}(t,t.getExtension(e)):!1}return yP(t)}function yP(e){let t=lN(e),n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let r=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(n),e.deleteFramebuffer(r),i}function bP(e){return e===2&&nN(e).fenceSync!=null}function xP(e,t){Array.isArray(e)||(e=[e]),e.forEach(e=>{e!=null&&O(e.dtype!==`complex64`,()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var Q=A();Q.registerFlag(`HAS_WEBGL`,()=>Q.getNumber(`WEBGL_VERSION`)>0),Q.registerFlag(`WEBGL_VERSION`,()=>gP(2)?2:+!!gP(1)),Q.registerFlag(`WEBGL_CHECK_NUMERICAL_PROBLEMS`,()=>!1),Q.registerFlag(`WEBGL_BUFFER_SUPPORTED`,()=>Q.get(`WEBGL_VERSION`)===2),Q.registerFlag(`WEBGL_CPU_FORWARD`,()=>!0),Q.registerFlag(`WEBGL_FORCE_F16_TEXTURES`,()=>!1),Q.registerFlag(`WEBGL_PACK`,()=>Q.getBool(`HAS_WEBGL`)),Q.registerFlag(`WEBGL_PACK_NORMALIZATION`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_PACK_CLIP`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_PACK_DEPTHWISECONV`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_PACK_BINARY_OPERATIONS`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_PACK_UNARY_OPERATIONS`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_PACK_ARRAY_OPERATIONS`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_PACK_IMAGE_OPERATIONS`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_PACK_REDUCE`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_LAZILY_UNPACK`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_CONV_IM2COL`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_PACK_CONV2DTRANSPOSE`,()=>Q.getBool(`WEBGL_PACK`)),Q.registerFlag(`WEBGL_MAX_TEXTURE_SIZE`,()=>uP(Q.getNumber(`WEBGL_VERSION`))),Q.registerFlag(`WEBGL_MAX_TEXTURES_IN_SHADER`,()=>pP(Q.getNumber(`WEBGL_VERSION`))),Q.registerFlag(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`,()=>{let e=Q.getNumber(`WEBGL_VERSION`);return e===0?0:mP(e)}),Q.registerFlag(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE`,()=>Q.getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`)>0&&!Ir()),Q.registerFlag(`WEBGL_RENDER_FLOAT32_CAPABLE`,()=>_P(Q.getNumber(`WEBGL_VERSION`))),Q.registerFlag(`WEBGL_RENDER_FLOAT32_ENABLED`,()=>!Q.getBool(`WEBGL_FORCE_F16_TEXTURES`)&&Q.getBool(`WEBGL_RENDER_FLOAT32_CAPABLE`)),Q.registerFlag(`WEBGL_DOWNLOAD_FLOAT_ENABLED`,()=>vP(Q.getNumber(`WEBGL_VERSION`))),Q.registerFlag(`WEBGL_FENCE_API_ENABLED`,()=>bP(Q.getNumber(`WEBGL_VERSION`))),Q.registerFlag(`WEBGL_SIZE_UPLOAD_UNIFORM`,()=>Q.getBool(`WEBGL_RENDER_FLOAT32_ENABLED`)?4:0),Q.registerFlag(`WEBGL_DELETE_TEXTURE_THRESHOLD`,()=>-1,e=>{if(typeof e!=`number`)throw Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${e}.`);if(e<0&&e!==-1)throw Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${e}.`)}),Q.registerFlag(`WEBGL_FLUSH_THRESHOLD`,()=>Ir()?1:-1,e=>{if(typeof e!=`number`)throw Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${e}.`);if(e<0&&e!==-1)throw Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${e}.`)}),Q.registerFlag(`CPU_HANDOFF_SIZE_THRESHOLD`,()=>128),Q.registerFlag(`WEBGL_USE_SHAPES_UNIFORMS`,()=>!1),Q.registerFlag(`TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD`,()=>1e5),Q.registerFlag(`TOPK_K_CPU_HANDOFF_THRESHOLD`,()=>128),Q.registerFlag(`WEBGL_EXP_CONV`,()=>!1),Q.registerFlag(`SOFTWARE_WEBGL_ENABLED`,()=>Q.getBool(`IS_TEST`)),Q.registerFlag(`WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE`,()=>1/0),Q.registerFlag(`WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE`,()=>!1),Q.registerFlag(`WEBGL2_ISNAN_CUSTOM`,()=>!1),Q.registerFlag(`ENGINE_COMPILE_ONLY`,()=>!1);function SP(){let e,t,n,r,i,a,o,s,c,l;return A().getNumber(`WEBGL_VERSION`)===2?(e=`#version 300 es`,t=`in`,n=`out`,r=`in`,i=`texture`,a=`outputColor`,o=`out vec4 outputColor;`,s=A().getBool(`WEBGL2_ISNAN_CUSTOM`)?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:``,c=``,l=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(e=``,t=`attribute`,r=n=`varying`,i=`texture2D`,a=`gl_FragColor`,o=``,s=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,c=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,l=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:e,attribute:t,varyingVs:n,varyingFs:r,texture2D:i,output:a,defineOutput:o,defineSpecialNaN:s,defineSpecialInf:c,defineRound:l}}function CP(e,t,n=`index`){let r=N(t);return r.map((t,i)=>`int ${e[i]} = ${n} / ${t}; ${i===r.length-1?`int ${e[i+1]} = ${n} - ${e[i]} * ${t}`:`index -= ${e[i]} * ${t}`};`).join(``)}function wP(e,t,n=`index`){let r=N(t);return r.map((t,i)=>`int ${e[i]} = ${n} / outShapeStrides[${i}]; ${i===r.length-1?`int ${e[i+1]} = ${n} - ${e[i]} * outShapeStrides[${i}]`:`index -= ${e[i]} * outShapeStrides[${i}]`};`).join(``)}function TP(e,t,n=`index`){let r=function(e,t){let n=e.length,r=e.map(e=>`${t}[${e}]`),i=Array(n-1);i[n-2]=r[n-1];for(let e=n-3;e>=0;--e)i[e]=`(${i[e+1]} * ${r[e+1]})`;return i}(e.map((e,t)=>t),t);return r.map((t,i)=>`int ${e[i]} = ${n} / ${r[i]}; ${i===r.length-1?`int ${e[i+1]} = ${n} - ${e[i]} * ${r[i]}`:`index -= ${e[i]} * ${r[i]}`};`).join(``)}function EP(e){let t=N(e).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function DP(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var OP=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`,{getBroadcastDims:kP}=Pc;function AP(e,t=!1){let n=e.shapeInfo.logicalShape;switch(n.length){case 0:return uF(e,t);case 1:return fF(e,t);case 2:return mF(e,t);case 3:return gF(e,t);case 4:return vF(e,t);case 5:return yF(e);case 6:return bF(e);default:throw Error(`${n.length}-D input sampling is not yet supported`)}}function jP(e,t){switch(e.shapeInfo.logicalShape.length){case 0:return lF(e);case 1:return dF(e,t);case 2:return pF(e,t);case 3:return hF(e,t);default:return _F(e,t)}}function MP(e,t,n=!1,r){let i=``;i+=n?jP(e,r):AP(e,r);let a=e.shapeInfo.logicalShape,o=t.logicalShape;return a.length<=o.length&&(i+=n?function(e,t){let n=e.name,r=n.charAt(0).toUpperCase()+n.slice(1),i=`get`+r+`AtOutCoords`,a=e.shapeInfo.logicalShape.length,o=t.logicalShape.length,s=kP(e.shapeInfo.logicalShape,t.logicalShape),c=SF(o),l=o-a,u,d=[`x`,`y`,`z`,`w`,`u`,`v`];u=a===0?``:o<2&&s.length>=1?`coords = 0;`:s.map(e=>`coords.${d[e+l]} = 0;`).join(`
`);let f=``;f=o<2&&a>0?`coords`:e.shapeInfo.logicalShape.map((e,t)=>`coords.${d[t+l]}`).join(`, `);let p=`return outputValue;`,m=L(e.shapeInfo.logicalShape)===1,h=L(t.logicalShape)===1;if(a===1&&!m&&!h)p=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(m&&!h)p=o===1?`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:`
        return vec4(outputValue.x);
      `;else if(s.length){let e=a-2,t=a-1;s.indexOf(e)>-1&&s.indexOf(t)>-1?p=`return vec4(outputValue.x);`:s.indexOf(e)>-1?p=`return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);`:s.indexOf(t)>-1&&(p=`return vec4(outputValue.xx, outputValue.zz);`)}return`
    vec4 ${i}() {
      ${c} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${r}(${f});
      ${p}
    }
  `}(e,t):function(e,t){let n=e.name,r=n.charAt(0).toUpperCase()+n.slice(1),i=`get`+r+`AtOutCoords`,a=t.texShape,o=e.shapeInfo.texShape,s=e.shapeInfo.logicalShape.length,c=t.logicalShape.length;if(!e.shapeInfo.isUniform&&s===c&&e.shapeInfo.flatOffset==null&&Fs(o,a))return`
      float ${i}() {
        return sampleTexture(${n}, resultUV);
      }
    `;let l=SF(c),u=kP(e.shapeInfo.logicalShape,t.logicalShape),d=c-s,f,p=[`x`,`y`,`z`,`w`,`u`,`v`];f=s===0?``:c<2&&u.length>=1?`coords = 0;`:u.map(e=>`coords.${p[e+d]} = 0;`).join(`
`);let m=``;return m=c<2&&s>0?`coords`:e.shapeInfo.logicalShape.map((e,t)=>`coords.${p[t+d]}`).join(`, `),`
    float ${i}() {
      ${l} coords = getOutputCoords();
      ${f}
      return get${r}(${m});
    }
  `}(e,t)),i}var NP=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,PP=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,FP=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,IP=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function LP(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function RP(e,t,n){let r=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return r[0]===1?n?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${r[1]}.0);
      }
    `:r[1]===1?n?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${r[0]}.0);
      }
    `:n?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      return 2 * (resTexRC.x * ${r[1]} + resTexRC.y);
    }
  `}function zP(e,t,n){return t[0]===1?n?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?n?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:n?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function eF(e,t,n){if(n)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let r=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],i=Math.ceil(e[2]/2),a=i*Math.ceil(e[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      int index = resTexRC.x * ${r[1]} + resTexRC.y;

      int b = index / ${a};
      index -= b * ${a};

      int r = 2 * (index / ${i});
      int c = imod(index, ${i}) * 2;

      return ivec3(b, r, c);
    }
  `}function tF(e,t,n){if(n)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${wP([`r`,`c`,`d`],e)}
    return ivec3(r, c, d);
  }
`;let r=CP([`r`,`c`,`d`],e);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${r}
      return ivec3(r, c, d);
    }
  `}function nF(e,t,n){if(n)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let r=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],i=Math.ceil(e[e.length-1]/2),a=i*Math.ceil(e[e.length-2]/2),o=a,s=``,c=`b, r, c`;for(let t=2;t<e.length-1;t++)o*=e[e.length-t-1],s=`
      int b${t} = index / ${o};
      index -= b${t} * ${o};
    `+s,c=`b${t}, `+c;return`
    ivec${e.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));
      int index = resTexRC.x * ${r[1]} + resTexRC.y;

      ${s}

      int b = index / ${a};
      index -= b * ${a};

      int r = 2 * (index / ${i});
      int c = imod(index, ${i}) * 2;

      return ivec${e.length}(${c});
    }
  `}function rF(e,t,n){if(n)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${wP([`r`,`c`,`d`,`d2`],e)}
      return ivec4(r, c, d, d2);
    }
  `;let r=CP([`r`,`c`,`d`,`d2`],e);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${r}
      return ivec4(r, c, d, d2);
    }
  `}function iF(e,t){let n=CP([`r`,`c`,`d`,`d2`,`d3`],e);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${n}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function aF(e,t){let n=CP([`r`,`c`,`d`,`d2`,`d3`,`d4`],e);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${n}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function oF(e,t,n){let r=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(Fs(e,t))return n?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${r[0]}, ${r[1]}));
      }
    `;let i=Math.ceil(e[1]/2);return n?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${r[0]}, ${r[1]}));

      int index = resTexRC.x * ${r[1]} + resTexRC.y;
      int r = 2 * (index / ${i});
      int c = imod(index, ${i}) * 2;

      return ivec2(r, c);
    }
  `}function sF(e,t,n){return Fs(e,t)?n?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:e[1]===1?n?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:e[0]===1?n?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:n?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${e[1]};
      int c = index - r * ${e[1]};
      return ivec2(r, c);
    }
  `}function cF(e){return`offset${e}`}function lF(e){let t=e.name;return`
    vec4 ${`get`+t.charAt(0).toUpperCase()+t.slice(1)}() {
      return ${SP().texture2D}(${t}, halfCR);
    }
  `}function uF(e,t){let n=e.name,r=`get`+n.charAt(0).toUpperCase()+n.slice(1);if(e.shapeInfo.isUniform)return`float ${r}() {return ${n};}`;let[i,a]=e.shapeInfo.texShape;if(i===1&&a===1)return`
      float ${r}() {
        return sampleTexture(${n}, halfCR);
      }
    `;let o=cF(n);if(t)return`
    float ${r}() {
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], ${o});
      return sampleTexture(${n}, uv);
    }
  `;let[s,c]=e.shapeInfo.texShape;return`
    float ${r}() {
      vec2 uv = uvFromFlat(${s}, ${c}, ${o});
      return sampleTexture(${n}, uv);
    }
  `}function dF(e,t){let n=e.name,r=`get`+n.charAt(0).toUpperCase()+n.slice(1),i=e.shapeInfo.texShape,a=SP();if(t)return`
    vec4 ${r}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${a.texture2D}(${n}, uv);
    }
  `;let o=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)];return`
    vec4 ${r}(int index) {
      vec2 uv = packedUVfrom1D(
        ${o[0]}, ${o[1]}, index);
      return ${a.texture2D}(${n}, uv);
    }
  `}function fF(e,t){let n=e.name,r=`get`+n.charAt(0).toUpperCase()+n.slice(1);if(e.shapeInfo.isUniform)return`
      float ${r}(int index) {
        ${xF(e)}
      }
    `;let i=e.shapeInfo.texShape,a=i[0],o=i[1];if(o===1&&a===1)return`
      float ${r}(int index) {
        return sampleTexture(${n}, halfCR);
      }
    `;let s=cF(n);return o===1?t?`
      float ${r}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${s}) + 0.5) / float(${n}TexShape[0]));
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${r}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${s}) + 0.5) / ${a}.0);
        return sampleTexture(${n}, uv);
      }
    `:a===1?t?`
      float ${r}(int index) {
        vec2 uv = vec2((float(index + ${s}) + 0.5) / float(${n}TexShape[1]), 0.5);
        return sampleTexture(${n}, uv);
      }
    `:`
      float ${r}(int index) {
        vec2 uv = vec2((float(index + ${s}) + 0.5) / ${o}.0, 0.5);
        return sampleTexture(${n}, uv);
      }
    `:t?`
    float ${r}(int index) {
      vec2 uv = uvFromFlat(${n}TexShape[0], ${n}TexShape[1], index + ${s});
      return sampleTexture(${n}, uv);
    }
  `:`
    float ${r}(int index) {
      vec2 uv = uvFromFlat(${a}, ${o}, index + ${s});
      return sampleTexture(${n}, uv);
    }
  `}function pF(e,t){let n=e.shapeInfo.logicalShape,r=e.name,i=`get`+r.charAt(0).toUpperCase()+r.slice(1),a=e.shapeInfo.texShape,o=a[0],s=a[1],c=SP();if(a!=null&&Fs(n,a))return t?`
      vec4 ${i}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);

        return ${c.texture2D}(${r}, uv);
      }
    `:`
      vec4 ${i}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${s}.0, ${o}.0);

        return ${c.texture2D}(${r}, uv);
      }
    `;if(t)return`
    vec4 ${i}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${r}TexShape[0]) / 2.0), ceil(float(${r}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${r}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${c.texture2D}(${r}, uv);
    }
  `;let l=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)];return`
    vec4 ${i}(int row, int col) {
      vec2 uv = packedUVfrom2D(${Math.ceil(n[1]/2)}, ${l[0]}, ${l[1]}, row, col);
      return ${c.texture2D}(${r}, uv);
    }
  `}function mF(e,t){let n=e.shapeInfo.logicalShape,r=e.name,i=`get`+r.charAt(0).toUpperCase()+r.slice(1),a=e.shapeInfo.texShape;if(a!=null&&Fs(n,a)){if(t)return`
      float ${i}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `;let e=a[0];return`
    float ${i}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${a[1]}.0, ${e}.0);
      return sampleTexture(${r}, uv);
    }
  `}let{newShape:o,keptDims:s}=pc(n),c=o;if(c.length<n.length)return`
      ${AP(wF(e,c),t)}
      float ${i}(int row, int col) {
        return ${i}(${TF([`row`,`col`],s)});
      }
    `;if(e.shapeInfo.isUniform)return`
      float ${i}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${n[1]}, 1)));
        ${xF(e)}
      }
    `;let l=a[0],u=a[1],d=cF(r);return u===1?t?`
      float ${i}(int row, int col) {
        float index = dot(vec3(row, col, ${d}), vec3(${r}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${r}TexShape[0]));
        return sampleTexture(${r}, uv);
      }
    `:`
    float ${i}(int row, int col) {
      float index = dot(vec3(row, col, ${d}), vec3(${n[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${l}.0);
      return sampleTexture(${r}, uv);
    }
  `:l===1?t?`
      float ${i}(int row, int col) {
        float index = dot(vec3(row, col, ${d}), vec3(${r}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${r}TexShape[1]), 0.5);
        return sampleTexture(${r}, uv);
      }
    `:`
    float ${i}(int row, int col) {
      float index = dot(vec3(row, col, ${d}), vec3(${n[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${r}, uv);
    }
  `:t?`
      float ${i}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${r}Shape[1] + col + ${d};
        vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index);
        return sampleTexture(${r}, uv);
      }
    `:`
  float ${i}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${n[1]} + col + ${d};
    vec2 uv = uvFromFlat(${l}, ${u}, index);
    return sampleTexture(${r}, uv);
  }
`}function hF(e,t){let n=e.shapeInfo.logicalShape,r=e.name,i=`get`+r.charAt(0).toUpperCase()+r.slice(1),a=e.shapeInfo.texShape,o=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)];if(n[0]===1)return`
        ${jP(wF(e,n.slice(1)),t)}
        vec4 ${i}(int b, int row, int col) {
          return ${i}(${TF([`b`,`row`,`col`],[1,2])});
        }
      `;let s=SP();if(t)return`
    vec4 ${i}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${r}TexShape[0]) / 2.0), ceil(float(${r}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${r}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${r}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${s.texture2D}(${r}, uv);
    }
  `;let c=o[0],l=o[1],u=Math.ceil(n[2]/2);return`
    vec4 ${i}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${c}, ${l}, ${u*Math.ceil(n[1]/2)}, ${u}, b, row, col);
      return ${s.texture2D}(${r}, uv);
    }
  `}function gF(e,t){let n=e.shapeInfo.logicalShape,r=e.name,i=`get`+r.charAt(0).toUpperCase()+r.slice(1),a=n[1]*n[2],o=n[2],{newShape:s,keptDims:c}=pc(n),l=s;if(l.length<n.length)return`
        ${AP(wF(e,l),t)}
        float ${i}(int row, int col, int depth) {
          return ${i}(${TF([`row`,`col`,`depth`],c)});
        }
      `;if(e.shapeInfo.isUniform)return`
      float ${i}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${a}, ${o}, 1)));
        ${xF(e)}
      }
    `;let u=e.shapeInfo.texShape,d=u[0],f=u[1],p=e.shapeInfo.flatOffset;if(f===a&&p==null)return t?`
      float ${i}(int row, int col, int depth) {
        int stride1 = ${r}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `:`
        float ${i}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${o}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${f}.0, ${d}.0);
          return sampleTexture(${r}, uv);
        }
      `;if(f===o&&p==null)return t?`
      float ${i}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${r}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `:`
    float ${i}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${n[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${f}.0, ${d}.0);
      return sampleTexture(${r}, uv);
    }
  `;let m=cF(r);return t?`
    float ${i}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${r}Shape[1] * ${r}Shape[2];
      int stride1 = ${r}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${m};
      vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index);
      return sampleTexture(${r}, uv);
    }
    `:`
      float ${i}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${a} + col * ${o} + depth + ${m};
        vec2 uv = uvFromFlat(${d}, ${f}, index);
        return sampleTexture(${r}, uv);
      }
  `}function _F(e,t){let n=e.name,r=`get`+n.charAt(0).toUpperCase()+n.slice(1),i=SP();if(t)return`
    vec4 ${r}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${n}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${n}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${n}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${n}TexShape[0]) / 2.0), ceil(float(${n}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${i.texture2D}(${n}, uv);
    }
  `;let a=e.shapeInfo.logicalShape,o=a.length,s=e.shapeInfo.texShape,c=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],l=c[0],u=c[1],d=Math.ceil(a[o-1]/2),f=d*Math.ceil(a[o-2]/2),p=`int b, int row, int col`,m=`b * ${f} + (row / 2) * ${d} + (col / 2)`;for(let e=2;e<o-1;e++)p=`int b${e}, `+p,f*=a[o-e-1],m=`b${e} * ${f} + `+m;return`
    vec4 ${r}(${p}) {
      int index = ${m};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${l});
      return ${i.texture2D}(${n}, uv);
    }
  `}function vF(e,t){let n=e.shapeInfo.logicalShape,r=e.name,i=`get`+r.charAt(0).toUpperCase()+r.slice(1),a=n[3],o=n[2]*a,s=n[1]*o,{newShape:c,keptDims:l}=pc(n);if(c.length<n.length)return`
      ${AP(wF(e,c),t)}
      float ${i}(int row, int col, int depth, int depth2) {
        return ${i}(${TF([`row`,`col`,`depth`,`depth2`],l)});
      }
    `;if(e.shapeInfo.isUniform)return`
      float ${i}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${s}, ${o}, ${a}, 1)));
        ${xF(e)}
      }
    `;let u=e.shapeInfo.flatOffset,d=e.shapeInfo.texShape,f=d[0],p=d[1],m=`int stride2 = ${r}Shape[3];`,h=`int stride1 = ${r}Shape[2] * stride2;`,g=`int stride0 = ${r}Shape[1] * stride1;`;if(p===s&&u==null)return t?`
      float ${i}(int row, int col, int depth, int depth2) {
        ${m}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `:`
      float ${i}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${o}, ${a}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${p}.0, ${f}.0);
        return sampleTexture(${r}, uv);
      }
    `;if(p===a&&u==null)return t?`
      float ${i}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${r}Shape[1] * ${r}Shape[2], ${r}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${r}TexShape[1], ${r}TexShape[0]);
        return sampleTexture(${r}, uv);
      }
    `:`
      float ${i}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${n[1]*n[2]}, ${n[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${p}.0, ${f}.0);
        return sampleTexture(${r}, uv);
      }
    `;let _=cF(r);return t?`
    float ${i}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${m}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${r}TexShape[0], ${r}TexShape[1], index + ${_});
      return sampleTexture(${r}, uv);
    }
  `:`
    float ${i}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${s} + col * ${o} +
          depth * ${a} + depth2;
      vec2 uv = uvFromFlat(${f}, ${p}, index + ${_});
      return sampleTexture(${r}, uv);
    }
  `}function yF(e){let t=e.shapeInfo.logicalShape,n=e.name,r=`get`+n.charAt(0).toUpperCase()+n.slice(1),i=t[4],a=t[3]*i,o=t[2]*a,s=t[1]*o,{newShape:c,keptDims:l}=pc(t);if(c.length<t.length)return`
      ${AP(wF(e,c))}
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        return ${r}(${TF([`row`,`col`,`depth`,`depth2`,`depth3`],l)});
      }
    `;if(e.shapeInfo.isUniform)return`
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${s}, ${o}, ${a}, ${i})) +
          depth3;
        ${xF(e)}
      }
    `;let u=e.shapeInfo.flatOffset,d=e.shapeInfo.texShape,f=d[0],p=d[1];return p===s&&u==null?`
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${o}, ${a}, ${i}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${p}.0, ${f}.0);
        return sampleTexture(${n}, uv);
      }
    `:p===i&&u==null?`
      float ${r}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${p}.0, ${f}.0);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${r}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${s} + col * ${o} + depth * ${a} +
          depth2 * ${i} + depth3 + ${cF(n)};
      vec2 uv = uvFromFlat(${f}, ${p}, index);
      return sampleTexture(${n}, uv);
    }
  `}function bF(e){let t=e.shapeInfo.logicalShape,n=e.name,r=`get`+n.charAt(0).toUpperCase()+n.slice(1),{newShape:i,keptDims:a}=pc(t);if(i.length<t.length)return`
      ${AP(wF(e,i))}
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${r}(${TF([`row`,`col`,`depth`,`depth2`,`depth3`,`depth4`],a)});
      }
    `;let o=t[5],s=t[4]*o,c=t[3]*s,l=t[2]*c,u=t[1]*l;if(e.shapeInfo.isUniform)return`
      float ${r}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${l}, ${c}, ${s})) +
          dot(
            vec2(depth3, depth4),
            vec2(${o}, 1)));
        ${xF(e)}
      }
    `;let d=e.shapeInfo.flatOffset,f=e.shapeInfo.texShape,p=f[0],m=f[1];return m===u&&d==null?`
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${l}, ${c}, ${s}, ${o})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${m}.0, ${p}.0);
        return sampleTexture(${n}, uv);
      }
    `:m===o&&d==null?`
      float ${r}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${m}.0, ${p}.0);
        return sampleTexture(${n}, uv);
      }
    `:`
    float ${r}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${l} + depth * ${c} +
          depth2 * ${s} + depth3 * ${o} + depth4 + ${cF(n)};
      vec2 uv = uvFromFlat(${p}, ${m}, index);
      return sampleTexture(${n}, uv);
    }
  `}function xF(e){let t=e.name,n=L(e.shapeInfo.logicalShape);return n<2?`return ${t};`:`
    for (int i = 0; i < ${n}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function SF(e){if(e<=1)return`int`;if(e===2)return`ivec2`;if(e===3)return`ivec3`;if(e===4)return`ivec4`;if(e===5)return`ivec5`;if(e===6)return`ivec6`;throw Error(`GPU for rank ${e} is not yet supported`)}function CF(e,t,n){let{newShape:r,keptDims:i}=pc(t),a=t.length,o=e&&a===3&&t[0]===1,s=o?t.slice(1):r,c=!e&&a>1&&!Fs(t,n)&&r.length<a||o;return{useSqueezeShape:c,uniformShape:c?s:t,keptDims:i}}function wF(e,t){let n=JSON.parse(JSON.stringify(e));return n.shapeInfo.logicalShape=t,n}function TF(e,t){return t.map(t=>e[t]).join(`, `)}function EF(e,t,n){let r=[],i=[],a,o,s,c=null,l=null;l=e.getUniformLocation(n,`NAN`,!1),A().getNumber(`WEBGL_VERSION`)===1&&(c=e.getUniformLocation(n,`INFINITY`,!1));for(let i of t.variableNames){let a={name:i,uniform:e.getUniformLocation(n,i,!1),offset:e.getUniformLocation(n,`offset${i}`,!1)};t.enableShapeUniforms&&(a.shape=e.getUniformLocation(n,`${i}Shape`,!1),a.texShape=e.getUniformLocation(n,`${i}TexShape`,!1)),r.push(a)}if(t.enableShapeUniforms&&(a=e.getUniformLocation(n,`outShape`,!1),s=e.getUniformLocation(n,`outShapeStrides`,!1),o=e.getUniformLocation(n,`outTexShape`,!1)),t.customUniforms)for(let r of t.customUniforms)i.push(e.getUniformLocation(n,r.name,!1));return{variablesLocations:r,customUniformLocations:i,infLoc:c,nanLoc:l,outShapeLocation:a,outShapeStridesLocation:s,outTexShapeLocation:o}}function DF(e,t){if(e.length!==t.length)throw Error(`Binary was compiled with ${e.length} inputs, but was executed with ${t.length} inputs`);e.forEach((e,n)=>{let r=e.logicalShape,i=t[n],a=i.shape;if(!Fs(r,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${r} and ${a} must match`);if(e.isUniform&&i.isUniform)return;let o=e.texShape,s=i.isUniform?null:i.texData.texShape;if(!Fs(o,s))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${o} and ${s} must match`)})}function OF(e){return A().getBool(`WEBGL_USE_SHAPES_UNIFORMS`)&&e<=4}var kF=class{constructor(e){this.variableNames=[`A`],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=rN.DENSE,this.customUniforms=[{name:`texShape`,type:`ivec2`}];let t=SP();this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?wP([`r`,`c`,`d`],e):CP([`r`,`c`,`d`],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${t.output} = result;
      }
    `}},AF=class{constructor(e){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=rN.DENSE,this.customUniforms=[{name:`texShape`,type:`ivec2`}];let t=SP();this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?wP([`r`,`c`,`d`],e):CP([`r`,`c`,`d`],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${t.output} = result;
      }
    `}},jF=class{constructor(e){this.variableNames=[`A`],this.outTexUsage=iN.DOWNLOAD;let t=SP();this.outputShape=e,this.userCode=`
      ${OP}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}},MF=class{constructor(e){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=iN.DOWNLOAD;let t=SP();this.outputShape=e,this.userCode=`
      ${OP}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}},NF={R:0,G:1,B:2,A:3},PF=class{constructor(e,t=!1,n=`RGBA`){this.variableNames=[`A`],this.customUniforms=[{name:`texShape`,type:`ivec2`}];let r=SP();this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length);let i=`result`;t&&(i=`floor(result * 255. + 0.5)`);let a=``;for(let e=0;e<n.length;e++){let t=n[e];a+=`
          if(offset == ${e}) {
            result = values[${NF[t]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?DP():EP(e)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${n.length});

        flatIndex = idiv(flatIndex, ${n.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${r.texture2D}(A, uv);
          ${a}
        }
        ${r.output} = vec4(${i}, 0., 0., 0.);
      }
    `}},FF=class{constructor(e,t=!1){this.variableNames=[`A`],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:`texShape`,type:`ivec2`}];let n=SP();this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length);let r=``,i=`result`;t&&(i=`floor(result * 255. + 0.5)`);for(let t=0;t<=1;t++)for(let i=0;i<=1;i++){let a=t*2+i;r+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?`outShape[2]`:`${e[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${t} < ${this.enableShapeUniforms?`outShape[1]`:`${e[1]}`}) {
            localCoords[1] += ${t};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${n.texture2D}(A, uv);

            if (offset == 0) {
              result[${a}] = values[0];
            } else if (offset == 1) {
              result[${a}] = values[1];
            } else if (offset == 2) {
              result[${a}] = values[2];
            } else {
              result[${a}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?DP():EP(e)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${r}

          ${n.output} = ${i};
        }
    `}},IF=e({bindVertexProgramAttributeStreams:()=>dI,createBufferFromOutputTexture:()=>mI,createFloat16MatrixTexture:()=>iI,createFloat16PackedMatrixTexture:()=>uI,createFloat32MatrixTexture:()=>nI,createIndexBuffer:()=>zF,createPackedMatrixTexture:()=>cI,createUnsignedBytesMatrixTexture:()=>oI,createVertexBuffer:()=>RF,createVertexShader:()=>LF,downloadByteEncodedFloatMatrixFromOutputTexture:()=>gI,downloadFloat32MatrixFromBuffer:()=>hI,downloadMatrixFromPackedOutputTexture:()=>vI,downloadPackedMatrixFromBuffer:()=>_I,getInternalFormatForFloat16MatrixTexture:()=>rI,getInternalFormatForFloat16PackedMatrixTexture:()=>lI,getInternalFormatForFloat32MatrixTexture:()=>tI,getInternalFormatForPackedMatrixTexture:()=>sI,getInternalFormatForUnsignedBytesMatrixTexture:()=>aI,uploadDenseMatrixToTexture:()=>fI,uploadPixelDataToTexture:()=>pI});function LF(e){let t=SP();return gN(e,`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`)}function RF(e){return CN(e,new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]))}function zF(e){return wN(e,new Uint16Array([0,1,2,2,1,3]))}function eI(e,t,n,r,i,a){DN(t,n);let o=EN(e),s=e.TEXTURE_2D;return Z(e,()=>e.bindTexture(s,o)),Z(e,()=>e.texParameteri(s,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE)),Z(e,()=>e.texParameteri(s,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),Z(e,()=>e.texParameteri(s,e.TEXTURE_MIN_FILTER,e.NEAREST)),Z(e,()=>e.texParameteri(s,e.TEXTURE_MAG_FILTER,e.NEAREST)),A().getNumber(`WEBGL_VERSION`)===1?Z(e,()=>e.texImage2D(s,0,r,t,n,0,i,a,null)):Z(e,()=>e.texStorage2D(s,1,r,t,n)),Z(e,()=>e.bindTexture(e.TEXTURE_2D,null)),{texture:o,texShape:[n,t]}}function tI(e){return e.internalFormatFloat}function nI(e,t,n,r){let[i,a]=oN(t,n);return eI(e,i,a,tI(r),r.textureFormatFloat,e.FLOAT)}function rI(e){return e.internalFormatHalfFloat}function iI(e,t,n,r){let[i,a]=oN(t,n);return eI(e,i,a,rI(r),r.textureFormatFloat,r.textureTypeHalfFloat)}function aI(e){return e.downloadTextureFormat}function oI(e,t,n,r){let[i,a]=oN(t,n);return eI(e,i,a,aI(r),e.RGBA,e.UNSIGNED_BYTE)}function sI(e){return e.internalFormatPackedFloat}function cI(e,t,n,r){let[i,a]=cN(t,n);return eI(e,i,a,sI(r),e.RGBA,e.FLOAT)}function lI(e){return e.internalFormatPackedHalfFloat}function uI(e,t,n,r){let[i,a]=cN(t,n);return eI(e,i,a,lI(r),e.RGBA,r.textureTypeHalfFloat)}function dI(e,t,n){return Z(e,()=>e.bindBuffer(e.ARRAY_BUFFER,n)),kN(e,t,`clipSpacePos`,n,3,20,0)&&kN(e,t,`uv`,n,2,20,12)}function fI(e,t,n,r,i,a){Z(e,()=>e.bindTexture(e.TEXTURE_2D,t));let o,s,c;i instanceof Uint8Array?(o=new Uint8Array(n*r*4),s=e.UNSIGNED_BYTE,c=e.RGBA):(o=new Float32Array(n*r*4),s=e.FLOAT,c=a.internalFormatPackedFloat),o.set(i),A().getNumber(`WEBGL_VERSION`)===2?Z(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,r,e.RGBA,s,o)):Z(e,()=>e.texImage2D(e.TEXTURE_2D,0,c,n,r,0,e.RGBA,s,o)),Z(e,()=>e.bindTexture(e.TEXTURE_2D,null))}function pI(e,t,n){Z(e,()=>e.bindTexture(e.TEXTURE_2D,t)),n.data instanceof Uint8Array?A().getNumber(`WEBGL_VERSION`)===2?Z(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,e.RGBA,e.UNSIGNED_BYTE,n.data)):Z(e,()=>e.texImage2D(e.TEXTURE_2D,0,e.RGBA,n.width,n.height,0,e.RGBA,e.UNSIGNED_BYTE,n.data)):A().getNumber(`WEBGL_VERSION`)===2?Z(e,()=>e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,n)):Z(e,()=>e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n)),Z(e,()=>e.bindTexture(e.TEXTURE_2D,null))}function mI(e,t,n,r){let i=e.createBuffer();Z(e,()=>e.bindBuffer(e.PIXEL_PACK_BUFFER,i));let a=16*t*n;return Z(e,()=>e.bufferData(e.PIXEL_PACK_BUFFER,a,e.STREAM_READ)),Z(e,()=>e.readPixels(0,0,n,t,e.RGBA,e.FLOAT,0)),Z(e,()=>e.bindBuffer(e.PIXEL_PACK_BUFFER,null)),i}function hI(e,t,n){let r=new Float32Array(n);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,r),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),r}function gI(e,t,n,r){let[i,a]=oN(t,n),o=new Uint8Array(function(e,t){return e*t}(t*n,4));return Z(e,()=>e.readPixels(0,0,i,a,r.downloadTextureFormat,e.UNSIGNED_BYTE,o)),new Float32Array(o.buffer)}function _I(e,t,n,r,i,a,o,s){let c=new Float32Array(function(e,t){let[n,r]=cN(e,t);return n*r*4}(a,o));return e.bindBuffer(e.PIXEL_PACK_BUFFER,t),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,c),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),c}function vI(e,t,n){let r=new Float32Array(t*n*4);return Z(e,()=>e.readPixels(0,0,n,t,e.RGBA,e.FLOAT,r)),r}var yI=class{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let t=A().getNumber(`WEBGL_VERSION`);if(e==null?this.gl=nN(t):(this.gl=e,tN(t,e)),e=this.gl,A().getNumber(`WEBGL_VERSION`)===2){let t=e;this.createVertexArray=()=>Z(t,()=>t.createVertexArray()),this.bindVertexArray=e=>Z(t,()=>t.bindVertexArray(e)),this.deleteVertexArray=e=>Z(t,()=>t.deleteVertexArray(e)),this.getVertexArray=()=>Z(t,()=>t.getParameter(t.VERTEX_ARRAY_BINDING))}else if(e!=null){let t=e.getExtension(`OES_vertex_array_object`);if(t==null)throw Error(`All WebGL1 implementations are expected to offer OES_vertex_array_object.`);this.createVertexArray=()=>Z(e,()=>t.createVertexArrayOES()),this.bindVertexArray=n=>Z(e,()=>t.bindVertexArrayOES(n)),this.deleteVertexArray=n=>Z(e,()=>t.deleteVertexArrayOES(n)),this.getVertexArray=()=>Z(e,()=>e.getParameter(t.VERTEX_ARRAY_BINDING_OES))}let n=`WEBGL_color_buffer_float`,r=`EXT_color_buffer_half_float`;if(this.parallelCompilationExtension=this.gl.getExtension(`KHR_parallel_shader_compile`),A().getNumber(`WEBGL_VERSION`)===1){let e=`OES_texture_half_float`;if(this.textureFloatExtension=hN(this.gl,`OES_texture_float`),hP(this.gl,e))this.textureHalfFloatExtension=hN(this.gl,e);else if(A().get(`WEBGL_FORCE_F16_TEXTURES`))throw Error(`GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.`);if(this.colorBufferFloatExtension=this.gl.getExtension(n),hP(this.gl,r))this.colorBufferHalfFloatExtension=hN(this.gl,r);else if(A().get(`WEBGL_FORCE_F16_TEXTURES`))throw Error(`GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.`)}else if(n=`EXT_color_buffer_float`,hP(this.gl,n))this.colorBufferFloatExtension=this.gl.getExtension(n);else if(hP(this.gl,r))this.colorBufferHalfFloatExtension=this.gl.getExtension(r);else throw Error(`GL context does not support color renderable floats`);this.vertexBuffer=RF(this.gl),this.indexBuffer=zF(this.gl),this.framebuffer=ON(this.gl),this.textureConfig=lN(this.gl,this.textureHalfFloatExtension)}get debug(){return A().getBool(`DEBUG`)}dispose(){if(this.disposed)return;this.program!=null&&console.warn(`Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing.`),this.outputTexture!=null&&console.warn(`Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.`);let e=this.gl;Z(e,()=>e.finish()),Z(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),Z(e,()=>e.deleteFramebuffer(this.framebuffer)),Z(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),Z(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),Z(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),nI(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),iI(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),oI(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),pI(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,n,r){this.throwIfDisposed(),fI(this.gl,e,t,n,r,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),uI(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),cI(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(LN(this.gl,this.framebuffer),this.outputTexture=null),Z(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,n){return this.downloadMatrixDriver(e,()=>gI(this.gl,t,n,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,n,r,i,a){return _I(this.gl,e,t,n,r,i,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return hI(this.gl,e,t)}createBufferFromTexture(e,t,n){this.bindTextureToFrameBuffer(e);let r=mI(this.gl,t,n,this.textureConfig);return this.unbindTextureToFrameBuffer(),r}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n;if(A().getBool(`WEBGL_FENCE_API_ENABLED`)){let r=e,i=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),n=()=>{let e=r.clientWaitSync(i,0,0);return e===r.ALREADY_SIGNALED||e===r.CONDITION_SATISFIED},t=i}else A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`)>0?(t=this.beginQuery(),this.endQuery(),n=()=>this.isQueryAvailable(t,A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`))):n=()=>!0;return{query:t,isFencePassed:n}}downloadMatrixFromPackedTexture(e,t,n){return this.downloadMatrixDriver(e,()=>vI(this.gl,t,n))}createProgram(e){this.throwIfDisposed();let t=this.gl;this.vertexShader??=LF(t);let n=bN(t);Z(t,()=>t.attachShader(n,this.vertexShader)),Z(t,()=>t.attachShader(n,e)),xN(t,n);let r=Object.assign(n,{vao:this.createVertexArray()});return this.debug&&SN(t,r),r}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;Z(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),dI(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),e!=null&&(Z(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,this.program!=null&&this.debug&&SN(this.gl,this.program),Z(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,n=!0){return this.throwIfDisposed(),n?MN(this.gl,e,t):NN(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),Z(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,n){this.throwIfDisposed(),this.throwIfNoProgram(),PN(this.gl,e,t,n)}setOutputMatrixTexture(e,t,n){this.setOutputMatrixTextureDriver(e,n,t)}setOutputPackedMatrixTexture(e,t,n){this.throwIfDisposed();let[r,i]=cN(t,n);this.setOutputMatrixTextureDriver(e,r,i)}setOutputMatrixWriteRegion(e,t,n,r){this.setOutputMatrixWriteRegionDriver(n,e,r,t)}setOutputPackedMatrixWriteRegion(e,t,n,r){throw Error(`setOutputPackedMatrixWriteRegion not implemented.`)}debugValidate(){this.program!=null&&SN(this.gl,this.program),RN(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;if(this.debug){let e=this.getVertexArray();console.assert(e===this.program.vao,`VAO changed between setProgram and executeProgram!`),this.debugValidate()}Z(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),Z(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension??=hN(this.gl,A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`)===2?`EXT_disjoint_timer_query_webgl2`:`EXT_disjoint_timer_query`),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`)===2){let e=this.gl,t=this.getQueryTimerExtensionWebGL2(),n=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,n),n}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if(A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`)===2){let e=this.gl,t=this.getQueryTimerExtensionWebGL2();e.endQuery(t.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await cc(()=>this.disposed||this.isQueryAvailable(e,A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`))),this.getQueryTime(e,A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION`))}getQueryTime(e,t){if(t===0)return null;if(t===2){let t=this.gl;return t.getQueryParameter(e,t.QUERY_RESULT)/1e6}{let t=this.getQueryTimerExtensionWebGL1();return t.getQueryObjectEXT(e,t.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(t===0)return!0;if(t===2){let t=this.gl,n=this.getQueryTimerExtensionWebGL2(),r=t.getQueryParameter(e,t.QUERY_RESULT_AVAILABLE);return this.disjoint??=this.gl.getParameter(n.GPU_DISJOINT_EXT),r&&!this.disjoint}{let t=this.getQueryTimerExtensionWebGL1(),n=t.getQueryObjectEXT(e,t.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint??=this.gl.getParameter(t.GPU_DISJOINT_EXT),n&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=function(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}(this.itemsToPoll.map(e=>e.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:e}=this.itemsToPoll[t];e()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){if(this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1)return;let n;`setTimeoutCustom`in A().platform&&(n=A().platform.setTimeoutCustom.bind(A().platform)),cc(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,n)}bindTextureToFrameBuffer(e){this.throwIfDisposed(),IN(this.gl,e,this.framebuffer),this.debug&&RN(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture==null?LN(this.gl,this.framebuffer):(IN(this.gl,this.outputTexture,this.framebuffer),this.debug&&RN(this.gl))}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let n=t();return this.unbindTextureToFrameBuffer(),n}setOutputMatrixTextureDriver(e,t,n){this.throwIfDisposed();let r=this.gl;IN(r,e,this.framebuffer),this.debug&&RN(r),this.outputTexture=e,Z(r,()=>r.viewport(0,0,t,n)),Z(r,()=>r.scissor(0,0,t,n))}setOutputMatrixWriteRegionDriver(e,t,n,r){this.throwIfDisposed(),Z(this.gl,()=>this.gl.scissor(e,t,n,r))}throwIfDisposed(){if(this.disposed)throw Error(`Attempted to use disposed GPGPUContext.`)}throwIfNoProgram(){if(this.program==null)throw Error(`No GPU program is currently set.`)}},{addImpl:bI,bincountImpl:xI,bincountReduceImpl:SI,bitwiseAndImpl:CI,castImpl:wI,ceilImpl:TI,concatImpl:EI,equalImpl:DI,expImpl:OI,expm1Impl:kI,floorImpl:AI,gatherNdImpl:jI,gatherV2Impl:MI,greaterImpl:NI,greaterEqualImpl:PI,lessImpl:FI,lessEqualImpl:II,linSpaceImpl:LI,logImpl:RI,maxImpl:zI,maximumImpl:eL,minimumImpl:tL,multiplyImpl:nL,negImpl:rL,notEqualImpl:iL,prodImpl:aL,raggedGatherImpl:oL,raggedRangeImpl:sL,raggedTensorToTensorImpl:cL,rangeImpl:lL,rsqrtImpl:uL,scatterImpl:dL,sigmoidImpl:fL,simpleAbsImpl:pL,sliceImpl:mL,sparseFillEmptyRowsImpl:hL,sparseReshapeImpl:gL,sparseSegmentReductionImpl:_L,sqrtImpl:vL,staticRegexReplaceImpl:yL,stridedSliceImpl:bL,stringNGramsImpl:xL,stringSplitImpl:SL,stringToHashBucketFastImpl:CL,subImpl:wL,tileImpl:TL,topKImpl:EL,transposeImpl:DL,uniqueImpl:OL}=ud;function kL(e,t){return[`x`,`y`,`z`,`w`,`u`,`v`].slice(0,t).map(t=>`${e}.${t}`)}function AL(e,t){return t===1?[e]:kL(e,t)}var jL=class{constructor(e){if(this.variableNames=[`A`],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=OF(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=AL(`rc`,this.rank),t=SF(this.rank),n=this.getOutOfBoundsCondition(e),r=this.getSetup(e),i=this.getOutput(e);this.userCode=`
        void main() {
          ${t} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${r}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(e){let t=[];for(let n=0;n<=1;n++)for(let r=0;r<=1;r++){let i=`${n===0?`r`:`rp1`}, ${r===0?`c`:`cp1`}`;for(let t=2;t<this.rank;t++)i=`${e[e.length-1-t]},`+i;t.push(i)}return t}getOutOfBoundsCondition(e){if(this.rank===1)return`rc > ${this.enableShapeUniforms?`outShape`:this.outputShape[0]}`;let t=``;for(let n=this.rank-2;n<this.rank;n++)t+=`${e[n]} >= ${this.enableShapeUniforms?`outShape[${n}]`:this.outputShape[n]}`,n<this.rank-1&&(t+=`||`);return t}getSetup(e){if(this.rank===1)return``;let t=e.slice(-2),n=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],r=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${t[0]};
      int c = ${t[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${n};
      bool rEdge = rp1 >= ${r};
    `}getOutput(e){let t=this.getSourceCoordsArr(e);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?`outShape`:this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${t[0]}),
            cEdge ? 0. : getA(${t[1]}),
            rEdge ? 0. : getA(${t[2]}),
            rEdge || cEdge ? 0. : getA(${t[3]})`}},ML=class{constructor(e,t){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:`inputShape`,type:`ivec3`}],this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length);let n=``;for(let e=0;e<4;e++){let t=`thisRC = rc;`;e%2==1&&(t+=`thisRC.z += 1;`),e>1&&(t+=`thisRC.y += 1;`),n+=`
        ${t}
        ${e>0?`if(thisRC.y < rows && thisRC.z < cols){`:``}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${e}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${e>0?`}`:``}
      `}this.userCode=`
      ${function(e,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?TP([`r`,`c`,`d`],`inputShape`):CP([`r`,`c`,`d`],e)}
      return ivec3(r, c, d);
    }
  `}(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?DP():EP(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?`outShape[1]`:e[1]};
        int cols = ${this.enableShapeUniforms?`outShape[2]`:e[2]};

        ${n}

        setOutput(result);
      }
    `}},NL=class{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,n){let r=FL(t,n),i=IL(e,r,n);i in this.freeTextures||(this.freeTextures[i]=[]),i in this.usedTextures||(this.usedTextures[i]=[]);let a=PL(e,r,this.gpgpu.gl,this.gpgpu.textureConfig,n),o;if(this.freeTextures[i].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let e=this.freeTextures[i].pop();return this.usedTextures[i].push(e),e}return r===aN.PACKED_2X2_FLOAT32?o=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):r===aN.PACKED_2X2_FLOAT16?o=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):r===aN.UNPACKED_FLOAT32?o=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):r===aN.UNPACKED_FLOAT16?o=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):r===aN.PACKED_4X1_UNSIGNED_BYTE&&(o=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[i].push(o),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),o}releaseTexture(e,t,n,r){if(this.freeTextures==null)return;let i=FL(n,r),a=IL(t,i,r);a in this.freeTextures||(this.freeTextures[a]=[]);let o=PL(t,i,this.gpgpu.gl,this.gpgpu.textureConfig,r),s=A().getNumber(`WEBGL_DELETE_TEXTURE_THRESHOLD`);s!==-1&&this._numBytesAllocated>s?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=o):(this.freeTextures[a].push(e),this.numFreeTextures++,this._numBytesFree+=o),this.numUsedTextures--;let c=this.usedTextures[a],l=c&&c.indexOf(e);if(l==null||l<0)throw Error(`Cannot release a texture that was never provided by this texture manager`);c[l]=c[c.length-1],c.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log(`Free/Used`,`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let e in this.freeTextures)this.freeTextures[e].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function PL(e,t,n,r,i){let a=function(e,t){switch(e){case aN.PACKED_2X2_FLOAT32:return sI(t);case aN.PACKED_2X2_FLOAT16:return lI(t);case aN.UNPACKED_FLOAT32:return tI(t);case aN.UNPACKED_FLOAT16:return rI(t);case aN.PACKED_4X1_UNSIGNED_BYTE:return aI(t);default:throw Error(`Unknown physical texture type ${e}`)}}(t,r),o;if(i){let[t,n]=cN(e[0],e[1]);o=t*n}else{let[t,n]=oN(e[0],e[1]);o=t*n}let s=function(e,t){if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F||t===e.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw Error(`Unknown internal format ${t}`)}(n,a);return o*s}function FL(e,t){if(e===iN.UPLOAD)return aN.PACKED_2X2_FLOAT32;if(e===iN.RENDER||e==null)return A().getBool(`WEBGL_RENDER_FLOAT32_ENABLED`)?t?aN.PACKED_2X2_FLOAT32:aN.UNPACKED_FLOAT32:t?aN.PACKED_2X2_FLOAT16:aN.UNPACKED_FLOAT16;if(e===iN.DOWNLOAD||e===iN.PIXELS)return aN.PACKED_4X1_UNSIGNED_BYTE;throw Error(`Unknown logical texture type ${e}`)}function IL(e,t,n){return`${e[0]}_${e[1]}_${t}_${n}`}var LL=class{constructor(e,t){this.variableNames=[`A`],this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},RL=`if (isnan(x)) return x;`,zL=`return abs(x);`,eR=RL+`
  return (x < 0.0) ? 0.0 : x;
`,tR=RL+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,nR=`return x;`,rR=class{constructor(e,t){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}},iR=class{constructor(e){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length);let t=e.length,n=AL(`rc`,t),r=SF(t),i=function(e,t){if(e===1)return`rc`;let n=``;for(let r=0;r<e;r++)n+=t[r],r<e-1&&(n+=`,`);return n}(t,n),a=n.slice(-2),o=t<=1?`rc`:`vec2(${a.join(`,`)})`;this.userCode=`
      void main() {
        ${r} rc = getOutputCoords();
        vec4 packedInput = getA(${i});

        setOutput(getChannel(packedInput, ${o}));
      }
    `}},aR=hg,oR=1e-7,sR=1e-4,cR={},lR=A().getNumber(`CPU_HANDOFF_SIZE_THRESHOLD`),uR=600,dR=class e extends vc{nextDataId(){return e.nextDataId++}constructor(e){var t;if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!A().getBool(`HAS_WEBGL`))throw Error(`WebGL is not supported on this device`);let n;e==null?(n=new yI(nN(A().getNumber(`WEBGL_VERSION`))),this.binaryCache=((t=A().getNumber(`WEBGL_VERSION`))in cR||(cR[t]={}),cR[t]),this.gpgpuCreatedLocally=!0):(n=e instanceof yI?e:new yI(nN(A().getNumber(`WEBGL_VERSION`),e)),this.binaryCache={},this.gpgpuCreatedLocally=!1),this.gpgpu=n,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new NL(this.gpgpu),this.numMBBeforeWarning=A().global.screen==null?1024:A().global.screen.height*A().global.screen.width*window.devicePixelRatio*uR/1024/1024,this.texData=new _c(this,ur())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(e,t,n,r,i,a){let o=this.makeTensorInfo(t,n),s=this.texData.get(o.dataId);s.isPacked=!1,s.texture={texture:e,texShape:[r,i]},s.texShape=[r,i];let c=new PF(iP(t),!1,a),l=this.runWebGLProgram(c,[o],n,[[r,i]]);return l.shape=t,s.texture=null,this.disposeIntermediateTensorInfo(o),l.dataId}write(e,t,n){if((A().getBool(`WEBGL_CHECK_NUMERICAL_PROBLEMS`)||A().getBool(`DEBUG`))&&this.checkNumericalProblems(e),n===`complex64`&&e!=null)throw Error(`Cannot write to a complex64 dtype. Please use tf.complex(real, imag).`);let r={id:this.nextDataId()};return this.texData.set(r,{shape:t,dtype:n,values:e,usage:iN.UPLOAD,refCount:1}),r}refCount(e){return this.texData.has(e)?this.texData.get(e).refCount:0}incRef(e){let t=this.texData.get(e);t.refCount++}decRef(e){if(this.texData.has(e)){let t=this.texData.get(e);t.refCount--}}move(e,t,n,r,i){if(A().getBool(`DEBUG`)&&this.checkNumericalProblems(t),r===`complex64`)throw Error(`Cannot write to a complex64 dtype. Please use tf.complex(real, imag).`);this.texData.set(e,{shape:n,dtype:r,values:t,usage:iN.UPLOAD,refCount:i})}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}readSync(e){let{values:t,dtype:n,complexTensorInfos:r,slice:i,shape:a,isPacked:o}=this.texData.get(e);if(i!=null){let t;t=o?new rR(a,nR):new LL(a,nR);let r=this.runWebGLProgram(t,[{dataId:e,shape:a,dtype:n}],n),i=this.readSync(r.dataId);return this.disposeIntermediateTensorInfo(r),i}if(t!=null)return this.convertAndCacheOnCPU(e);if(n===`string`)return t;let s=this.activeTimers!=null,c,l;if(s&&(c=ni()),n===`complex64`){let e=this.readSync(r.real.dataId),t=this.readSync(r.imag.dataId);l=Oc(e,t)}else l=this.getValuesFromTexture(e);return s&&(this.downloadWaitMs+=ni()-c),this.convertAndCacheOnCPU(e,l)}async read(e){if(this.pendingRead.has(e)){let t=this.pendingRead.get(e);return new Promise(e=>t.push(e))}let{values:t,shape:n,slice:r,dtype:i,complexTensorInfos:a,isPacked:o}=this.texData.get(e);if(r!=null){let t;t=o?new rR(n,nR):new LL(n,nR);let r=this.runWebGLProgram(t,[{dataId:e,shape:n,dtype:i}],i),a=this.read(r.dataId);return this.disposeIntermediateTensorInfo(r),a}if(t!=null)return this.convertAndCacheOnCPU(e);if(A().getBool(`DEBUG`)&&!A().getBool(`WEBGL_DOWNLOAD_FLOAT_ENABLED`)&&A().getNumber(`WEBGL_VERSION`)===2)throw Error(`tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.`);let s=null,c,l;if(i!==`complex64`&&A().get(`WEBGL_BUFFER_SUPPORTED`)){c=this.decode(e);let t=this.texData.get(c.dataId);s=this.gpgpu.createBufferFromTexture(t.texture.texture,...sN(n))}if(this.pendingRead.set(e,[]),i!==`complex64`&&await this.gpgpu.createAndWaitForFence(),i===`complex64`){let e=await Promise.all([this.read(a.real.dataId),this.read(a.imag.dataId)]),t=e[0],n=e[1];l=Oc(t,n)}else if(s==null)l=this.getValuesFromTexture(e);else{let e=L(n);l=this.gpgpu.downloadFloat32MatrixFromBuffer(s,e)}if(c!=null&&this.disposeIntermediateTensorInfo(c),s!=null){let e=this.gpgpu.gl;Z(e,()=>e.deleteBuffer(s))}let u=this.convertAndCacheOnCPU(e,l),d=this.pendingRead.get(e);return this.pendingRead.delete(e),d.forEach(e=>e(u)),this.pendingDisposal.has(e)&&(this.pendingDisposal.delete(e),this.disposeData(e)&&ur().removeDataId(e,this),this.pendingDeletes--),u}readToGPU(e,t={}){let{values:n,shape:r,slice:i,dtype:a,isPacked:o,texture:s}=this.texData.get(e);if(a===`complex64`)throw Error(`Does not support reading texture for complex64 dtype.`);if(i!=null){let n;n=o?new rR(r,nR):new LL(r,nR);let i=this.runWebGLProgram(n,[{dataId:e,shape:r,dtype:a}],a),s=this.readToGPU(i,t);return this.disposeIntermediateTensorInfo(i),s}if(s==null)throw Error(n==null?`There is no data on GPU or CPU.`:`Data is not on GPU but on CPU.`);let c=this.decode(e,t.customTexShape),l=ur().makeTensorFromTensorInfo(c),u=this.texData.get(c.dataId);return Object.assign({tensorRef:l},u.texture)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype===`string`)try{let n=t.map(e=>xc(e));return In(e.shape,e.dtype,n)}catch{throw Error(`Failed to decode encoded string bytes into utf-8`)}return In(e.shape,e.dtype,t)}checkNumericalProblems(e){if(e!=null)for(let t=0;t<e.length;t++){let n=e[t];if(!pN(n))throw A().getBool(`WEBGL_RENDER_FLOAT32_CAPABLE`)?Error(`The value ${n} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${n} cannot be represented on this device.`)}}getValuesFromTexture(e){let{shape:t,dtype:n,isPacked:r}=this.texData.get(e),i=L(t);if(A().getBool(`WEBGL_DOWNLOAD_FLOAT_ENABLED`)){let n=this.decode(e),r=this.texData.get(n.dataId),a=this.gpgpu.downloadMatrixFromPackedTexture(r.texture.texture,...sN(t)).subarray(0,i);return this.disposeIntermediateTensorInfo(n),a}let a=A().getBool(`WEBGL_PACK`)&&r===!0,o=a?iP(t):t,s=a?new MF(o):new jF(o),c=this.runWebGLProgram(s,[{shape:o,dtype:n,dataId:e}],`float32`),l=this.texData.get(c.dataId),u=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(l.texture.texture,l.texShape[0],l.texShape[1]).subarray(0,i);return this.disposeIntermediateTensorInfo(c),u}timerAvailable(){return A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE`)>0}time(e){let t=this.activeTimers,n=[],r=!1;this.programTimersStack==null?(this.programTimersStack=n,r=!0):this.activeTimers.push(n),this.activeTimers=n,e();let i=ei(this.activeTimers.map(e=>e.query)).filter(e=>e!=null),a=ei(this.activeTimers.map(e=>e.name)).filter(e=>e!=null);this.activeTimers=t,r&&(this.programTimersStack=null);let o={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE`)>0){let e=await Promise.all(i);o.kernelMs=mc(e),o.getExtraProfileInfo=()=>e.map((e,t)=>({name:a[t],ms:e})).map(e=>`${e.name}: ${e.ms}`).join(`, `)}else o.kernelMs={error:`WebGL query timers are not supported in this environment.`};return this.uploadWaitMs=0,this.downloadWaitMs=0,o})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE`)>0?this.gpgpu.beginQuery():{startMs:ni(),endMs:null}}endTimer(e){return A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE`)>0?this.gpgpu.endQuery():e.endMs=ni(),e}async getQueryTime(e){return A().getNumber(`WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE`)>0?this.gpgpu.waitForQueryAndGetTime(e):e.endMs-e.startMs}disposeData(e,t=!1){if(this.pendingDisposal.has(e))return!1;if(!this.texData.has(e))return!0;if(t?this.texData.get(e).refCount=0:this.texData.get(e).refCount--,!t&&this.texData.get(e).refCount>0)return!1;if(this.pendingRead.has(e))return this.pendingDisposal.add(e),this.pendingDeletes++,!1;this.releaseGPUData(e);let{complexTensorInfos:n}=this.texData.get(e);return n!=null&&(this.disposeData(n.real.dataId,t),this.disposeData(n.imag.dataId,t)),this.texData.delete(e),!0}releaseGPUData(e){let{texture:t,dtype:n,texShape:r,usage:i,isPacked:a,slice:o}=this.texData.get(e),s=o&&o.origDataId||e,c=this.dataRefCount.get(s);c>1?this.dataRefCount.set(s,c-1):(this.dataRefCount.delete(s),t!=null&&(this.numBytesInGPU-=this.computeBytes(r,n),this.textureManager.releaseTexture(t,r,i,a)));let l=this.texData.get(e);l.texture=null,l.texShape=null,l.isPacked=!1,l.slice=null}getTexture(e){return this.uploadToGPU(e),this.texData.get(e).texture.texture}getDataInfo(e){return this.texData.get(e)}shouldExecuteOnCPU(e,t=lR){return A().getBool(`WEBGL_CPU_FORWARD`)&&e.every(e=>this.texData.get(e.dataId).texture==null&&L(e.shape)<t)}getGPGPUContext(){return this.gpgpu}where(e){pi(`tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead`);let t=e.dataSync();return aR(e.shape,t)}packedUnaryOp(e,t,n){let r=new rR(e.shape,t),i=this.compileAndRun(r,[e],n);return ur().makeTensorFromTensorInfo(i)}abs(e){if(this.shouldExecuteOnCPU([e])&&e.dtype!==`complex64`){let t=pL(this.texData.get(e.dataId).values);return this.makeOutput(e.shape,e.dtype,t)}if(A().getBool(`WEBGL_PACK_UNARY_OPERATIONS`))return this.packedUnaryOp(e,zL,e.dtype);let t=new LL(e.shape,zL),n=this.compileAndRun(t,[e]);return ur().makeTensorFromTensorInfo(n)}makeTensorInfo(e,t,n){let r;if(t===`string`&&n!=null&&n.length>0&&tc(n[0])){let i=n.map(e=>An(e));r=this.write(i,e,t)}else r=this.write(n,e,t);return this.texData.get(r).usage=null,{dataId:r,shape:e,dtype:t}}makeOutput(e,t,n){return ur().makeTensorFromTensorInfo(this.makeTensorInfo(e,t,n),this)}unpackTensor(e){let t=new iR(e.shape);return this.runWebGLProgram(t,[e],e.dtype)}packTensor(e){let t=new jL(e.shape);return this.runWebGLProgram(t,[e],e.dtype,null,!0)}packedReshape(e,t){let n=[nP(e.shape),...rP(e.shape)],r={dtype:e.dtype,shape:n,dataId:e.dataId},i=new ML([nP(t),...rP(t)],n),a=[n],o=this.runWebGLProgram(i,[r],e.dtype,a,!0);return{dataId:o.dataId,shape:t,dtype:o.dtype}}decode(e,t){let{isPacked:n,shape:r,dtype:i}=this.texData.get(e);if(t!=null){let e=L(r),n=t[0]*t[1]*4;O(e<=n,()=>`customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.`)}let a=iP(r),o;o=n?new AF(a):new kF(a);let s=[t??sN(a)];return{dtype:i,shape:r,dataId:this.runWebGLProgram(o,[{shape:a,dtype:i,dataId:e}],i,s,!0,t).dataId}}runWebGLProgram(e,t,n,r,i=!1,a){let o=this.makeTensorInfo(e.outputShape,n),s=this.texData.get(o.dataId);if(e.packedOutput&&(s.isPacked=!0),e.outPackingScheme===rN.DENSE&&(s.texShape=(a??sN(e.outputShape)).map(e=>e*2)),e.outTexUsage!=null&&(s.usage=e.outTexUsage),L(o.shape)===0)return s.values=Dt(o.dtype,0),o;let c=[],l=t.map(t=>{if(t.dtype===`complex64`)throw Error(`GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.`);let n=this.texData.get(t.dataId);if(n.texture==null){if(!e.packedInputs&&L(t.shape)<=A().getNumber(`WEBGL_SIZE_UPLOAD_UNIFORM`))return{shape:t.shape,texData:null,isUniform:!0,uniformValues:n.values};e.packedInputs&&(n.isPacked=!0,n.shape=t.shape)}if(this.uploadToGPU(t.dataId),!!n.isPacked!=!!e.packedInputs)t=n.isPacked?this.unpackTensor(t):this.packTensor(t),c.push(t),n=this.texData.get(t.dataId);else if(n.isPacked&&!sP(n.shape,t.shape)){let e=t,r=t.shape;t.shape=n.shape,t=this.packedReshape(t,r),c.push(t),n=this.texData.get(t.dataId),e.shape=r}return{shape:t.shape,texData:n,isUniform:!1}});this.uploadToGPU(o.dataId);let u={shape:o.shape,texData:s,isUniform:!1},d=function(e,t,n){let r=``;t.concat(n).forEach(t=>{let i=t.texData!=null&&t.texData.slice!=null&&t.texData.slice.flatOffset>0;if(e.enableShapeUniforms&&!t.isUniform){let a=t.texData.texShape,{useSqueezeShape:o,uniformShape:s,keptDims:c}=CF(e.packedInputs,t.shape,a),l=``,u=``,d=``;if(s.length===1&&e.packedInputs){let e=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)];l=`${e[0]>1}_${e[1]>1}`}else if(s.length===2&&!e.packedInputs)u=`${s[0]>1}_${s[1]>1}`;else if(s.length>2&&!e.packedInputs){let e=N(s);d=`${e[0]===a[1]}_${e[e.length-1]===a[1]}`}let f=t.shape.length,p=s.length===2&&Fs(t.shape,a),m=L(t.shape)===1,h=pn(t.shape,n.shape),g=!e.packedInputs&&f===n.shape.length&&Fs(a,n.texData.texShape),_=e.packedInputs||s.length>2?``:`${a[0]>1}_${a[1]>1}`;r+=`${f}_${g}_${o?c:``}_${s.length}_${m}_${h}_${p}_${l}_${u}_${d}_${_}_${i}`}else{let e=t.isUniform?`uniform`:t.texData.texShape;r+=`${t.shape}_${e}_${i}`}});let i=e.userCode,a=e.constructor.name;return a+=`_`+r+`_`+i+`${A().getNumber(`WEBGL_VERSION`)}`}(e,l,u),f=this.getAndSaveBinary(d,()=>function(e,t,n,r){let i=n.map((e,n)=>{let r={logicalShape:e.shape,texShape:e.isUniform?null:e.texData.texShape,isUniform:e.isUniform,isPacked:!e.isUniform&&e.texData.isPacked,flatOffset:null};return e.texData!=null&&e.texData.slice!=null&&e.texData.slice.flatOffset>0&&(r.flatOffset=e.texData.slice.flatOffset),{name:t.variableNames[n],shapeInfo:r}}),a=i.map(e=>e.shapeInfo),o={logicalShape:r.shape,texShape:r.texData.texShape,isUniform:!1,isPacked:r.texData.isPacked,flatOffset:null},s=function(e,t,n){let r=[];if(e.forEach(e=>{let t=L(e.shapeInfo.logicalShape);if(e.shapeInfo.isUniform?r.push(`uniform float ${e.name}${t>1?`[${t}]`:``};`):(r.push(`uniform sampler2D ${e.name};`),r.push(`uniform int offset${e.name};`)),n.enableShapeUniforms){let{uniformShape:t}=CF(n.packedInputs,e.shapeInfo.logicalShape,e.shapeInfo.texShape);switch(t.length){case 1:r.push(`uniform int ${e.name}Shape;`);break;case 2:r.push(`uniform ivec2 ${e.name}Shape;`);break;case 3:r.push(`uniform ivec3 ${e.name}Shape;`);break;case 4:r.push(`uniform ivec4 ${e.name}Shape;`)}r.push(`uniform ivec2 ${e.name}TexShape;`)}}),n.enableShapeUniforms){switch(t.logicalShape.length){case 1:r.push(`uniform int outShape;`);break;case 2:r.push(`uniform ivec2 outShape;`),r.push(`uniform int outShapeStrides;`);break;case 3:r.push(`uniform ivec3 outShape;`),r.push(`uniform ivec2 outShapeStrides;`);break;case 4:r.push(`uniform ivec4 outShape;`),r.push(`uniform ivec3 outShapeStrides;`)}r.push(`uniform ivec2 outTexShape;`)}n.customUniforms&&n.customUniforms.forEach(e=>{r.push(`uniform ${e.type} ${e.name}${e.arrayIndex?`[${e.arrayIndex}]`:``};`)});let i=r.join(`
`),a=e.map(e=>MP(e,t,n.packedInputs,n.enableShapeUniforms)).join(`
`),o=t.texShape,s=SP(),c=function(e){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${e.texture2D}(textureSampler, uv).r;
    }
  `}(s),l,u,d=`${s.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${s.varyingFs} vec2 resultUV;
    ${s.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${s.defineSpecialNaN}
    ${s.defineSpecialInf}
    ${s.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${NP}
    ${PP}
    ${FP}
  `;return t.isPacked?(l=function(e,t,n){switch(e.length){case 0:return LP();case 1:return RP(e,t,n);case 2:return oF(e,t,n);case 3:return eF(e,t,n);default:return nF(e,t,n)}}(t.logicalShape,o,n.enableShapeUniforms),u=function(e){return`
    void setOutput(vec4 val) {
      ${e.output} = val;
    }
  `}(s)):(l=function(e,t,n){switch(e.length){case 0:return LP();case 1:return zP(e,t,n);case 2:return sF(e,t,n);case 3:return tF(e,t,n);case 4:return rF(e,t,n);case 5:return iF(e,t);case 6:return aF(e,t);default:throw Error(`${e.length}-D output sampling is not yet supported`)}}(t.logicalShape,o,n.enableShapeUniforms),u=function(e){return`
    void setOutput(float val) {
      ${e.output} = vec4(val, 0, 0, 0);
    }
  `}(s)),n.packedInputs&&(d+=IP),[d,c,u,i,l,a,n.userCode].join(`
`)}(i,o,t),c=_N(e.gl,s),l=e.createProgram(c);return A().get(`ENGINE_COMPILE_ONLY`)?{program:t,fragmentShader:c,source:s,webGLProgram:l,inShapeInfos:a,outShapeInfo:o,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(e.buildVao(l),Object.assign({program:t,fragmentShader:c,source:s,webGLProgram:l,inShapeInfos:a,outShapeInfo:o},EF(e,t,l)))}(this.gpgpu,e,l,u)),p=this.activeTimers!=null,m;p&&(m=this.startTimer()),A().get(`ENGINE_COMPILE_ONLY`)||function(e,t,n,r,i){t.program.enableShapeUniforms||(DF(t.inShapeInfos,n),DF([t.outShapeInfo],[r]));let a=r.texData.texture,o=r.texData.texShape;r.texData.isPacked?e.setOutputPackedMatrixTexture(a.texture,o[0],o[1]):e.setOutputMatrixTexture(a.texture,o[0],o[1]),e.setProgram(t.webGLProgram),e.bindVertexArray(t.webGLProgram.vao),A().getNumber(`WEBGL_VERSION`)===1&&t.infLoc!==null&&e.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&e.gl.uniform1f(t.nanLoc,NaN);for(let r=0;r<n.length;++r){let i=n[r],{uniform:a,offset:o,shape:s,texShape:c}=t.variablesLocations[r];if(s){let{uniformShape:n}=CF(t.program.packedInputs,i.shape,i.texData.texShape);switch(n.length){case 1:e.gl.uniform1iv(s,new Int32Array(n));break;case 2:e.gl.uniform2iv(s,new Int32Array(n));break;case 3:e.gl.uniform3iv(s,new Int32Array(n));break;case 4:e.gl.uniform4iv(s,new Int32Array(n))}}if(c&&e.gl.uniform2i(c,i.texData.texShape[0],i.texData.texShape[1]),a!=null){if(i.isUniform){if(L(i.shape)<2)e.gl.uniform1f(a,i.uniformValues[0]);else{let t=i.uniformValues;t instanceof Float32Array||(t=new Float32Array(t)),e.gl.uniform1fv(a,t)}}else i.texData.slice!=null&&o!=null&&e.gl.uniform1i(o,i.texData.slice.flatOffset),e.setInputMatrixTexture(i.texData.texture.texture,a,r)}}let s=t.outShapeLocation;if(s)switch(r.shape.length){case 1:e.gl.uniform1iv(s,new Int32Array(r.shape));break;case 2:e.gl.uniform2iv(s,new Int32Array(r.shape));break;case 3:e.gl.uniform3iv(s,new Int32Array(r.shape));break;case 4:e.gl.uniform4iv(s,new Int32Array(r.shape))}if(t.outShapeStridesLocation){let n=N(r.shape);switch(r.shape.length){case 2:e.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(n));break;case 3:e.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(n));break;case 4:e.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(n))}}if(t.outTexShapeLocation&&e.gl.uniform2i(t.outTexShapeLocation,r.texData.texShape[0],r.texData.texShape[1]),t.program.customUniforms&&i)for(let n=0;n<t.program.customUniforms.length;++n){let r=t.program.customUniforms[n],a=t.customUniformLocations[n],o=i[n];if(r.type===`float`)e.gl.uniform1fv(a,o);else if(r.type===`vec2`)e.gl.uniform2fv(a,o);else if(r.type===`vec3`)e.gl.uniform3fv(a,o);else if(r.type===`vec4`)e.gl.uniform4fv(a,o);else if(r.type===`int`)e.gl.uniform1iv(a,o);else if(r.type===`ivec2`)e.gl.uniform2iv(a,o);else if(r.type===`ivec3`)e.gl.uniform3iv(a,o);else if(r.type===`ivec4`)e.gl.uniform4iv(a,o);else throw Error(`uniform type ${r.type} is not supported yet.`)}e.executeProgram()}(this.gpgpu,f,l,u,r),c.forEach(e=>this.disposeIntermediateTensorInfo(e)),p&&(m=this.endTimer(m),this.activeTimers.push({name:e.constructor.name,query:this.getQueryTime(m)}));let h=A().getNumber(`WEBGL_FLUSH_THRESHOLD`);if(h>0){let e=ni();e-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=e)}if(!A().getBool(`WEBGL_LAZILY_UNPACK`)&&s.isPacked&&i===!1){let e=this.unpackTensor(o);return this.disposeIntermediateTensorInfo(o),e}return o}compileAndRun(e,t,n,r,i=!1){return n||=t[0].dtype,this.runWebGLProgram(e,t,n,r,i)}getAndSaveBinary(e,t){return e in this.binaryCache||(this.binaryCache[e]=t()),this.binaryCache[e]}getTextureManager(){return this.textureManager}dispose(){this.disposed||=(A().getBool(`IS_TEST`)||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<`u`&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),!0)}floatPrecision(){return this.floatPrecisionValue??=M(()=>{if(!A().get(`WEBGL_RENDER_FLOAT32_ENABLED`)){let e=A().getBool(`DEBUG`);A().set(`DEBUG`,!1);let t=this.abs(H(1e-8)).dataSync()[0];if(A().set(`DEBUG`,e),t>0)return 32}return 16}),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?oR:sR}uploadToGPU(e){let t=this.texData.get(e),{shape:n,dtype:r,values:i,texture:a,usage:o,isPacked:s}=t;if(a!=null)return;let c=this.activeTimers!=null,l;c&&(l=ni());let u=t.texShape;if(u??(u=aP(n,s),t.texShape=u),i!=null){let e=iP(n),a,o=u[1],d=u[0],f=i instanceof Uint8Array||i instanceof Uint8ClampedArray;(s||!f)&&([o,d]=cN(u[0],u[1])),a=s?new FF(e,f):new PF(e,f);let p=f?[d,o]:u,m=this.makeTensorInfo(p,r),h=this.texData.get(m.dataId);h.usage=f?iN.PIXELS:iN.UPLOAD,h.texShape=p,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(m.dataId),o,d,i);let g=[[d,o]],_=this.runWebGLProgram(a,[m],r,g,!0),v=this.texData.get(_.dataId);t.texShape=v.texShape,t.isPacked=v.isPacked,t.usage=v.usage,A().get(`ENGINE_COMPILE_ONLY`)?this.disposeData(_.dataId):(t.texture=v.texture,t.values=null,this.texData.delete(_.dataId)),this.disposeIntermediateTensorInfo(m),c&&(this.uploadWaitMs+=ni()-l)}else t.texture=this.acquireTexture(u,o,r,s)}convertAndCacheOnCPU(e,t){let n=this.texData.get(e),{dtype:r}=n;return t!=null&&(n.values=function(e,t){if(t===`float32`||t===`complex64`)return e;if(t===`int32`||t===`bool`){let n=t===`int32`?new Int32Array(e.length):new Uint8Array(e.length);for(let t=0;t<n.length;++t)n[t]=Math.round(e[t]);return n}throw Error(`Unknown dtype ${t}`)}(t,r)),n.values}acquireTexture(e,t,n,r){if(this.numBytesInGPU+=this.computeBytes(e,n),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let e=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${e} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(e,t,r)}computeBytes(e,t){return e[0]*e[1]*Er(t)}checkCompileCompletion(){for(let[,e]of Object.entries(this.binaryCache))this.checkCompletion_(e)}async checkCompileCompletionAsync(){let e=[];if(this.gpgpu.parallelCompilationExtension){for(let[,t]of Object.entries(this.binaryCache))e.push(this.checkCompletionAsync_(t));return Promise.all(e)}for(let[,t]of Object.entries(this.binaryCache)){let n=new Promise(e=>{try{this.checkCompletion_(t),e(!0)}catch(e){throw e}});e.push(n)}return Promise.all(e)}async checkCompletionAsync_(e){return this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(e):(await n0(),this.checkCompletionAsync_(e))}checkCompletion_(e){if(this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(e.webGLProgram)),this.gpgpu.gl.getShaderParameter(e.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(yN(e.source,this.gpgpu.gl.getShaderInfoLog(e.fragmentShader)),Error(`Failed to compile fragment shader.`)):Error(`Failed to link vertex and fragment shaders.`);return!0}getUniformLocations(){for(let e of Object.values(this.binaryCache)){this.gpgpu.buildVao(e.webGLProgram);let{variablesLocations:t,customUniformLocations:n,infLoc:r,nanLoc:i,outShapeLocation:a,outShapeStridesLocation:o,outTexShapeLocation:s}=EF(this.gpgpu,e.program,e.webGLProgram);e.variablesLocations=t,e.customUniformLocations=n,e.infLoc=r,e.nanLoc=i,e.outShapeLocation=a,e.outShapeStridesLocation=o,e.outTexShapeLocation=s}}createTensorFromGPUData(e,t,n){e.channels=e.channels||`RGBA`;let{texture:r,height:i,width:a,channels:o}=e,s=ur().backend;if(!s.gpgpu.gl.isTexture(r))throw Error(`The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.`);let c=s.writeTexture(r,t,n,i,a,o);return ur().makeTensorFromDataId(c,t,n,s)}};dR.nextDataId=0;var fR=`4.22.0`;function pR(){A().set(`WEBGL_FORCE_F16_TEXTURES`,!0)}Fr()&&vr(`webgl`,()=>new dR,2);var mR={forceHalfFloat:pR},hR=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`,gR=class{constructor(e,t,n){this.variableNames=[`A`,`B`],this.outputShape=R(t,n),this.enableShapeUniforms=OF(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}},_R=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`,vR=class{constructor(e,t,n,r=!1){this.variableNames=[`A`,`B`],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=R(t,n);let i=this.outputShape.length;this.enableShapeUniforms=OF(i);let a=``;if(r){if(i===0||L(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${SF(i)} coords = getOutputCoords();
        `,i===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let e=AL(`coords`,i);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${e[i-2]} + 1) >= outShape[${i} - 2];
            bool nextColOutOfBounds =
              (${e[i-1]} + 1) >= outShape[${i} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${e[i-2]} + 1) >= ${this.outputShape[i-2]};
            bool nextColOutOfBounds =
              (${e[i-1]} + 1) >= ${this.outputShape[i-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function yR(e){let{inputs:t,backend:n}=e,{x:r}=t;return n.incRef(r.dataId),{dataId:r.dataId,shape:r.shape,dtype:r.dtype}}var bR={kernelName:Na,backendName:`webgl`,kernelFunc:yR};function xR(e){let{inputs:t,backend:n}=e,{real:r,imag:i}=t,a=n.makeTensorInfo(r.shape,`complex64`),o=n.texData.get(a.dataId);return o.complexTensorInfos={real:yR({inputs:{x:r},backend:n}),imag:yR({inputs:{x:i},backend:n})},a}var SR={kernelName:Sr,backendName:`webgl`,kernelFunc:xR},CR=`return (a < 0.) ? b * a : a;`,wR=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`,TR={kernelName:b,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{alpha:a}=r,o=n.makeTensorInfo([],`float32`,ll(a,`float32`)),s=A().getBool(`WEBGL_PACK_BINARY_OPERATIONS`)?new vR(wR,i.shape,o.shape):new gR(CR,i.shape,o.shape),c=n.runWebGLProgram(s,[i,o],`float32`);return n.disposeIntermediateTensorInfo(o),c}},ER=`return (a < 0.) ? b * a : a;`,DR=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`,OR={kernelName:wo,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r,alpha:i}=t,a=A().getBool(`WEBGL_PACK_BINARY_OPERATIONS`)?new vR(DR,r.shape,i.shape):new gR(ER,r.shape,i.shape);return n.runWebGLProgram(a,[r,i],`float32`)}},kR=`if (isnan(x)) return x;`;function AR({opSnippet:e,packedOpSnippet:t,cpuKernelImpl:n,dtype:r}){return({inputs:i,backend:a})=>{let{x:o}=i,s=r||o.dtype;if(a.shouldExecuteOnCPU([o])&&n!=null){let e=n(a.texData.get(o.dataId).values,s);return a.makeTensorInfo(o.shape,s,e)}let c=A().getBool(`WEBGL_PACK_UNARY_OPERATIONS`)&&t!=null,l;return l=c?new rR(o.shape,t):new LL(o.shape,e),a.runWebGLProgram(l,[o],s)}}function jR({opSnippet:e,packedOpSnippet:t,checkOutOfBounds:n=!1,supportsComplex:r=!1,cpuKernelImpl:i,dtype:a}){return({inputs:o,backend:s})=>{let{a:c,b:l}=o,u=s;if(r&&c.dtype===`complex64`){let t=u.texData.get(c.dataId),n=u.texData.get(l.dataId),[r,i]=[[t.complexTensorInfos.real,n.complexTensorInfos.real],[t.complexTensorInfos.imag,n.complexTensorInfos.imag]].map(t=>{let[n,r]=t,i={dataId:n.dataId,dtype:n.dtype,shape:c.shape},a={dataId:r.dataId,dtype:r.dtype,shape:l.shape},o=new gR(e,c.shape,l.shape);return u.runWebGLProgram(o,[i,a],Pe(n.dtype,r.dtype))}),a=xR({inputs:{real:r,imag:i},backend:u});return u.disposeIntermediateTensorInfo(r),u.disposeIntermediateTensorInfo(i),a}let d=a||Pe(c.dtype,l.dtype);if((c.dtype===`string`||l.dtype===`string`||u.shouldExecuteOnCPU([c,l]))&&i!=null){let e=u.texData.get(c.dataId).values,t=u.texData.get(l.dataId).values,n=c.dtype===`string`?hl(e):e,r=c.dtype===`string`?hl(t):t,[a,o]=i(c.shape,l.shape,n,r,d),s=u.makeTensorInfo(o,d),f=u.texData.get(s.dataId);return f.values=a,s}let f=A().getBool(`WEBGL_PACK_BINARY_OPERATIONS`)&&t!=null,p;return p=f?new vR(t,c.shape,l.shape,n):new gR(e,c.shape,l.shape),u.runWebGLProgram(p,[c,l],d)}}function MR(e,t=!1){if(e===`linear`)return`return x;`;if(e===`relu`)return t?`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`:eR;if(e===`elu`)return t?`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`:`return (x >= 0.0) ? x : (exp(x) - 1.0);`;if(e===`relu6`)return t?`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`:tR;if(e===`prelu`)return t?DR:ER;if(e===`leakyrelu`)return t?wR:CR;if(e===`sigmoid`)return`return 1.0 / (1.0 + exp(-1.0 * x));`;throw Error(`Activation ${e} has not been implemented for the WebGL backend.`)}var NR=class{constructor(e,t,n,r=!1,i=!1,a=!1,o=null,s=!1,c=!1){this.variableNames=[`matrixA`,`matrixB`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=n,this.enableShapeUniforms=OF(this.outputShape.length);let l=r?e[1]:e[2],u=Math.ceil(l/2),d=r?`i * 2, rc.y`:`rc.y, i * 2`,f=i?`rc.z, i * 2`:`i * 2, rc.z`,p=r?[`a.xxyy`,`a.zzww`]:[`a.xxzz`,`a.yyww`],m=i?[`b.xzxz`,`b.ywyw`]:[`b.xyxy`,`b.zwzw`],h=``,g=``;o&&(h=s?`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:c?`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:`vec4 activation(vec4 x) {
          ${o}
        }`,g=`result = activation(result);`);let _=a?`result += getBiasAtOutCoords();`:``;a&&this.variableNames.push(`bias`),s&&this.variableNames.push(`preluActivationWeights`),c&&this.variableNames.push(`leakyreluAlpha`);let v=`rc.x`,y=`rc.x`;e[0]<t[0]?v=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(y=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${u}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${v};
        int batchB = ${y};
        for (int i = 0; i < ${u}; i++) {
          vec4 a = getMatrixA(batchA, ${d});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${p[0]} * ${m[0]});
          result += (${p[1]} * ${m[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${_}

        ${g}

        setOutput(result);
      }
    `}},PR={REAL:`return areal * breal - aimag * bimag;`,IMAG:`return areal * bimag + aimag * breal;`},FR=class{constructor(e,t,n){this.variableNames=[`AReal`,`AImag`,`BReal`,`BImag`],this.outputShape=R(t,n),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${e}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}},IR=`return a * b;`;function LR(e){let{inputs:t,backend:n}=e,{a:r,b:i}=t,a=Pe(r.dtype,i.dtype),o;if(r.dtype===`complex64`){let e=n.texData.get(r.dataId),t=n.texData.get(i.dataId),a=new FR(PR.REAL,r.shape,i.shape),o=new FR(PR.IMAG,r.shape,i.shape),s=[{dataId:e.complexTensorInfos.real.dataId,dtype:e.complexTensorInfos.real.dtype,shape:r.shape},{dataId:e.complexTensorInfos.imag.dataId,dtype:e.complexTensorInfos.imag.dtype,shape:r.shape},{dataId:t.complexTensorInfos.real.dataId,dtype:t.complexTensorInfos.real.dtype,shape:i.shape},{dataId:t.complexTensorInfos.imag.dataId,dtype:t.complexTensorInfos.imag.dtype,shape:i.shape}],c=n.runWebGLProgram(a,s,`float32`),l=n.runWebGLProgram(o,s,`float32`),u=xR({inputs:{real:c,imag:l},backend:n});return n.disposeIntermediateTensorInfo(c),n.disposeIntermediateTensorInfo(l),u}if(n.shouldExecuteOnCPU([r,i])){let e=n.texData.get(r.dataId),t=n.texData.get(i.dataId),[o,s]=nL(r.shape,i.shape,e.values,t.values,a),c=n.makeTensorInfo(s,a),l=n.texData.get(c.dataId);return l.values=o,c}return o=A().getBool(`WEBGL_PACK_BINARY_OPERATIONS`)?new vR(IR,r.shape,i.shape):new gR(IR,r.shape,i.shape),n.runWebGLProgram(o,[r,i],a)}var RR={kernelName:fo,backendName:`webgl`,kernelFunc:LR};function $(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{shape:a}=r,o=n,s=L(i.shape),c=bc(a,s),l=L(c);O(s===l,()=>`The new shape (${c}) has ${l} elements and the old shape (${i.shape}) has ${s} elements. The new shape and old shape must have the same number of elements.`);let u=o.texData.get(i.dataId);return u.isPacked&&!sP(i.shape,c)&&!(u.texture!==null&&sP(u.shape,c))?function(e,t,n){let r=[nP(e.shape),...rP(e.shape)],i={dtype:e.dtype,shape:r,dataId:e.dataId},a=new ML([nP(t),...rP(t)],r),o=[r],s=n.runWebGLProgram(a,[i],e.dtype,o,!0);return{dataId:s.dataId,shape:t,dtype:s.dtype}}(i,c,o):(o.incRef(i.dataId),{dataId:i.dataId,shape:c,dtype:i.dtype})}var zR={kernelName:Fo,backendName:`webgl`,kernelFunc:$},ez=class{constructor(e,t){this.variableNames=[`x`];let{windowSize:n,batchSize:r,inSize:i,outSize:a}=e;this.outputShape=[r,a];let o=Math.floor(n/4)*4,s=n%4,c=`sumValue += dot(values, ones);`;if(t!=null){let e=1/t;c=`sumValue += dot(values * ${bl(e)?e.toPrecision(2):e}, ones);`}let l=``;i%n>0&&(l=`
        if (inIdx < 0 || inIdx >= ${i}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${l}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        float sumValue = 0.0;

        for (int i = 0; i < ${o}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${c}
        }

        int inIdx = inOffset + ${o};
        if (${s===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${c}
        } else if (${s===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${c}
        } else if (${s===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${c}
        }
        setOutput(sumValue);
      }
    `}},tz=class{constructor(e,t){this.variableNames=[`x`];let{windowSize:n,batchSize:r,inSize:i,outSize:a}=e;this.outputShape=[r,a];let o=`0.0`,s=``;t===`prod`?o=`1.0`:t===`min`?(o=`1.0 / 1e-20`,s=`min`):t===`max`&&(o=`-1.0 / 1e-20`,s=`max`);let c=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t===`sum`?c=`sumValue`:t===`prod`?c=`prodValue`:t===`all`?c=`allValue`:t===`any`&&(c=`anyValue`);let l=Math.floor(n/4)*4,u=n%4,d=`
      if (${t===`sum`}) {
        sumValue += dot(values, ones);
      } else if (${t===`prod`}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${s}(values, minMaxValue);
        if (${t===`min`} || ${t===`max`}) {
          minMaxValue = ${s}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f=`vec4`;t===`all`?(o=`1.0`,d=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f=`bvec4`):t===`any`&&(o=`0.0`,d=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f=`bvec4`);let p=``;i%n>0&&(p=`
        if (inIdx < 0 || inIdx >= ${i}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${o};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${p}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        vec4 minMaxValue = vec4(${o});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${l}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${d}
        }

        int inIdx = inOffset + ${l};
        if (${u===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${d}
        } else if (${u===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${d}
        } else if (${u===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${d}
        }
        setOutput(${c});
      }
    `}};function nz(e,t,n,r){let i=function(e){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let n=t.length?t[t.length-1].outSize:e[1],r=rt(n);t.push({inSize:n,windowSize:r,outSize:Math.ceil(n/r)})}return t}(e.shape),a=e;for(let o=0;o<i.length;o++){let{inSize:s,windowSize:c,outSize:l}=i[o],u,d;u=n===`mean`?o===0?new ez({windowSize:c,inSize:s,batchSize:e.shape[0],outSize:l},s):new ez({windowSize:c,inSize:s,batchSize:e.shape[0],outSize:l}):new tz({windowSize:c,inSize:s,batchSize:e.shape[0],outSize:l},n),d=a,a=r.runWebGLProgram(u,[a],t),d.dataId!==e.dataId&&r.disposeIntermediateTensorInfo(d)}return a}var rz=class{constructor(e,t){this.variableNames=[`A`];let n=Array(e.length);for(let r=0;r<n.length;r++)n[r]=e[t[r]];this.outputShape=n,this.rank=n.length;let r=SF(this.rank),i=function(e){let t=e.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let n=[`resRC.x`,`resRC.y`,`resRC.z`,`resRC.w`,`resRC.u`,`resRC.v`],r=Array(t);for(let t=0;t<e.length;t++)r[e[t]]=n[t];return r.join()}(t);this.userCode=`
    void main() {
      ${r} resRC = getOutputCoords();
      setOutput(getA(${i}));
    }
    `}},iz=class{constructor(e,t){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0;let n=Array(e.length);for(let r=0;r<n.length;r++)n[r]=e[t[r]];if(this.outputShape=n,this.rank=n.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let r=SF(this.rank),i=kL(`rc`,this.rank),a=Array(this.rank);for(let e=0;e<t.length;e++)a[t[e]]=i[e];let o=`vec2(${a.slice(-2).join()})`,s=`++${i[this.rank-1]} < ${n[this.rank-1]}`,c=`getChannel(getA(${a.join()}), ${o})`;this.userCode=`
    void main() {
      ${r} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${c};
      if(${s}) {
        result[1] = ${c};
      }
      --${i[this.rank-1]};
      if(++${i[this.rank-2]} < ${n[this.rank-2]}) {
        result[2] = ${c};
        if(${s}) {
          result[3] = ${c};
        }
      }
      setOutput(result);
    }
    `}};function az(e,t,n){let r=A().getBool(`WEBGL_PACK_ARRAY_OPERATIONS`)?new iz(e.shape,t):new rz(e.shape,t);return n.runWebGLProgram(r,[e],e.dtype)}function oz(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r;return function(e,t,n,r){let i=e.shape.length,a=V(t,e.shape),o=a,s=on(o,i),c=s!=null,l=e;c&&(l=az(e,s,r),o=sn(o.length,i)),rn(`sum`,o,i);let[u,d]=Ea(l.shape,o),f=u;n&&(f=an(u,a));let p=L(d),m=L(e.shape)/p,h=$({inputs:{x:l},attrs:{shape:[m,p]},backend:r}),g=nz(h,Ei(e.dtype),`sum`,r),_=$({inputs:{x:g},attrs:{shape:f},backend:r});return r.disposeIntermediateTensorInfo(h),r.disposeIntermediateTensorInfo(g),c&&r.disposeIntermediateTensorInfo(l),_}(i,a,o,n)}var sz={kernelName:`Sum`,backendName:`webgl`,kernelFunc:oz};function cz(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{perm:a}=r,o=n,s=i.shape.length,c=Array(s),l;for(let e=0;e<c.length;e++)c[e]=i.shape[a[e]];if(o.shouldExecuteOnCPU([i])){let e=DL(o.texData.get(i.dataId).values,i.shape,i.dtype,a,c);l=o.makeTensorInfo(c,i.dtype);let t=o.texData.get(l.dataId);t.values=e}else l=az(i,a,o);return l}var lz={kernelName:Ts,backendName:`webgl`,kernelFunc:cz};function uz({a:e,b:t,transposeA:n,transposeB:r,backend:i,bias:a=null,preluActivationWeights:o=null,leakyreluAlpha:s=0,activation:c=null}){let l=e.shape.length,u=t.shape.length,d=n?e.shape[l-2]:e.shape[l-1],f=r?t.shape[u-1]:t.shape[u-2],p=n?e.shape[l-1]:e.shape[l-2],m=r?t.shape[u-2]:t.shape[u-1],h=e.shape.slice(0,-2),g=t.shape.slice(0,-2),_=L(h),v=L(g),y=R(e.shape.slice(0,-2),t.shape.slice(0,-2)).concat([p,m]);O(d===f,()=>`Error in matMul: inner shapes (${d}) and (${f}) of Tensors with shapes ${e.shape} and ${t.shape} and transposeA=${n} and transposeB=${r} must match.`);let b=n?[_,d,p]:[_,p,d],x=r?[v,m,f]:[v,f,m],S=$({inputs:{x:e},backend:i,attrs:{shape:b}}),C=$({inputs:{x:t},backend:i,attrs:{shape:x}}),w=[S,C],T=Math.max(_,v),ee=n?S.shape[1]:S.shape[2],te=a!=null,ne=o!=null,re=c===`leakyrelu`,ie=c==null?null:MR(c,!0),ae=te||ne||re||ie!=null,oe;if((p===1||m===1)&&ee>1e3&&ae===!1){let e=S,t=C;n&&(e=cz({inputs:{x:S},backend:i,attrs:{perm:[0,2,1]}}),w.push(e)),r&&(t=cz({inputs:{x:C},backend:i,attrs:{perm:[0,2,1]}}),w.push(t));let a=m!==1,o=m===1,s=e;a&&(s=$({inputs:{x:e},backend:i,attrs:{shape:[T,ee,1]}}),w.push(s));let c=m===1?2:1,l=t;o&&(l=$({inputs:{x:t},backend:i,attrs:{shape:[T,1,ee]}}),w.push(l));let u=LR({inputs:{a:s,b:l},backend:i});oe=oz({inputs:{x:u},backend:i,attrs:{axis:c,keepDims:!0}}),w.push(u)}else{let c=Pe(e.dtype,t.dtype),l=new NR(b,x,[T,p,m],n,r,te,ie,ne,re),u=[S,C];if(a!=null&&u.push(a),ne&&u.push(o),re){let e=i.makeTensorInfo([],`float32`,ll(s,`float32`));u.push(e),w.push(e)}oe=i.runWebGLProgram(l,u,c)}let se=$({inputs:{x:oe},backend:i,attrs:{shape:y}});w.push(oe);for(let e of w)i.disposeIntermediateTensorInfo(e);return se}var dz={kernelName:js,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{a:i,b:a,bias:o,preluActivationWeights:s}=t,{transposeA:c,transposeB:l,activation:u,leakyreluAlpha:d}=r;return uz({a:i,b:a,transposeA:c,transposeB:l,backend:n,bias:o,preluActivationWeights:s,leakyreluAlpha:d,activation:u})}},fz=`return abs(x);`,pz={kernelName:`Abs`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t,i;if(n.shouldExecuteOnCPU([r])&&r.dtype!==`complex64`){let e=pL(n.texData.get(r.dataId).values);return n.makeTensorInfo(r.shape,r.dtype,e)}return i=A().getBool(`WEBGL_PACK_UNARY_OPERATIONS`)?new rR(r.shape,fz):new LL(r.shape,fz),n.runWebGLProgram(i,[r],r.dtype)}},mz=AR({opSnippet:RL+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`}),hz={kernelName:hi,backendName:`webgl`,kernelFunc:mz},gz=AR({opSnippet:RL+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`}),_z={kernelName:gi,backendName:`webgl`,kernelFunc:gz},vz=`return a + b;`,yz={kernelName:`Add`,backendName:`webgl`,kernelFunc:jR({opSnippet:vz,packedOpSnippet:vz,supportsComplex:!0,cpuKernelImpl:bI})},bz=class{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((e,t)=>`T${t}`);let n=[];this.variableNames.forEach(e=>{n.push(`float v${e} = get${e}AtOutCoords();`)});let r=this.variableNames.map(e=>`v${e}`).join(` + `);this.userCode=`
      void main() {
        ${n.join(`
        `)}

        float result = ${r};
        setOutput(result);
      }
    `}},xz=class{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((e,t)=>`T${t}`);let n=[];this.variableNames.forEach(e=>{n.push(`vec4 v${e} = get${e}AtOutCoords();`)});let r=this.variableNames.map(e=>`v${e}`).join(` + `);this.userCode=`
      void main() {
        ${n.join(`
        `)}

        vec4 result = ${r};
        setOutput(result);
      }
    `}};function Sz(e){let{inputs:t,backend:n}=e,r=t;if(r.length===1)return yR({inputs:{x:r[0]},backend:n});if(r.length>A().getNumber(`WEBGL_MAX_TEXTURES_IN_SHADER`)){let e=Math.floor(r.length/2);return Sz({inputs:[Sz({inputs:r.slice(0,e),backend:n}),Sz({inputs:r.slice(e),backend:n})],backend:n})}let i=r.map(e=>e.dtype).reduce((e,t)=>Pe(e,t)),a=r.map(e=>e.shape),o=A().getBool(`WEBGL_PACK`)?new xz(r[0].shape,a):new bz(r[0].shape,a);return n.runWebGLProgram(o,r,i)}var Cz={kernelName:vi,backendName:`webgl`,kernelFunc:Sz},wz={kernelName:`All`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r,s=i.shape.length,c=V(a,i.shape),l=c,u=on(l,s),d=i;u!=null&&(d=cz({inputs:{x:i},backend:n,attrs:{perm:u}}),l=sn(l.length,s)),rn(`all`,l,s);let[f,p]=Ea(d.shape,l),m=L(p),h=$({inputs:{x:d},backend:n,attrs:{shape:[-1,m]}}),g=nz(h,h.dtype,`all`,n),_;if(o){let e=an(f,c);_=$({inputs:{x:g},backend:n,attrs:{shape:e}})}else _=$({inputs:{x:g},backend:n,attrs:{shape:f}});return n.disposeIntermediateTensorInfo(h),n.disposeIntermediateTensorInfo(g),u!=null&&n.disposeIntermediateTensorInfo(d),_}},Tz={kernelName:`Any`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r,s=i.shape.length,c=V(a,i.shape),l=c,u=on(l,s),d=i;u!=null&&(d=cz({inputs:{x:i},backend:n,attrs:{perm:u}}),l=sn(l.length,s)),rn(`any`,l,s);let[f,p]=Ea(d.shape,l),m=L(p),h=$({inputs:{x:d},backend:n,attrs:{shape:[-1,m]}}),g=nz(h,h.dtype,`any`,n),_;if(o){let e=an(f,c);_=$({inputs:{x:g},backend:n,attrs:{shape:e}})}else _=$({inputs:{x:g},backend:n,attrs:{shape:f}});return n.disposeIntermediateTensorInfo(h),n.disposeIntermediateTensorInfo(g),u!=null&&n.disposeIntermediateTensorInfo(d),_}},Ez=class{constructor(e,t,n){this.variableNames=[`A`];let{windowSize:r,batchSize:i,outSize:a}=e;n||this.variableNames.push(`bestIndicesA`),this.outputShape=[i,a];let o=t===`max`?`>`:`<`,s=n?`inOffset + i;`:`round(getBestIndicesA(batch, inOffset + i));`;this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${r};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${r}; i++) {
          int inIdx = ${s};
          float candidate = getA(batch, inIdx);
          if (candidate ${o} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}},Dz=class{constructor(e,t,n,r){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0,O(e.length>2,()=>`Packed arg${n.charAt(0).toUpperCase()+n.slice(1)} supports only inputs with rank above 2.`);let i=e[e.length-1],a=Math.ceil(i/t);this.outputShape=e.slice(0,-1),a>1&&this.outputShape.push(a),r||this.variableNames.push(`bestIndicesA`);let o=this.outputShape,s=o.length,c=SF(s),l=AL(`coords`,s),u,d;if(a===1){d=s+1;let e=SF(d);u=`
        ${e} sourceLocR = ${e}(${l.join()}, 0);
        ++${l[s-1]};
        ${e} sourceLocG = ${e}(${l.join()}, 0);
        ++${l[s-2]};
        ${e} sourceLocA = ${e}(${l.join()}, 0);
        --${l[s-1]};
        ${e} sourceLocB = ${e}(${l.join()}, 0);
        --${l[s-2]};`}else d=s,u=`
        ${c} sourceLocR = coords;
        ++${l[s-1]};
        ${c} sourceLocG = coords;
        ++${l[s-2]};
        ${c} sourceLocA = coords;
        --${l[s-1]};
        ${c} sourceLocB = coords;
        --${l[s-2]};`;let f=[`x`,`y`,`z`,`w`,`u`,`v`].slice(0,d),p=`.`+f[d-1],m=f.map(e=>`int `+e),h=AL(`sourceLocR`,d-1).concat(`inIdx.r`),g=AL(`sourceLocG`,d-1).concat(`inIdx.g`),_=AL(`sourceLocB`,d-1).concat(`inIdx.b`),v=AL(`sourceLocA`,d-1).concat(`inIdx.a`),y=n===`max`?`greaterThan`:`lessThan`,b=r?``:`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${_.join()}),
                             getBestIndicesAChannel(${v.join()})));`,x=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${g.join()}) : 0.,
            hasNextRow ? getAChannel(${_.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${v.join()}) : 0.)`,S=r?``:`
      float getBestIndicesAChannel(${m.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${m.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${S}
      void main() {
        ${c} coords = getOutputCoords();
        bool hasNextCol = ${l[s-1]} < ${o[s-1]-1};
        bool hasNextRow = ${l[s-2]} < ${o[s-2]-1};
        ${u}
        ivec4 srcIdx = ivec4(sourceLocR${p}, sourceLocG${p},
          sourceLocB${p}, sourceLocA${p}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${x};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${b}
          vec4 candidate = ${x};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${y}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function Oz(e,t,n,r=null){let i=t.shape[0],a=t.shape[1];r!=null&&(i=r.shape[0],a=r.shape[1]);let o=rt(a),s=new Ez({windowSize:o,inSize:a,batchSize:i,outSize:Math.ceil(a/o)},n,r==null),c=[t];r!=null&&c.push(r);let l=e.runWebGLProgram(s,c,`int32`);if(l.shape[1]===1)return l;let u=Oz(e,t,n,l);return e.disposeIntermediateTensorInfo(l),u}function kz(e,t,n,r=null){let i=r==null?t.shape:r.shape,a=i[i.length-1],o=new Dz(i,rt(a),n,r==null),s=r==null?[t]:[t,r],c=e.runWebGLProgram(o,s,`int32`);if(c.shape.length===t.shape.length){let r=kz(e,t,n,c);return e.disposeIntermediateTensorInfo(c),r}return c}function Az(e,t,n,r){let i=[n];if(rn(`arg`+r.charAt(0).toUpperCase()+r.slice(1),i,t.shape.length),!A().getBool(`WEBGL_PACK_REDUCE`)||t.shape.length<=2){let n=[],a=e.texData.get(t.dataId),o=a!==null&&a.isPacked,s=t;o&&(s=e.unpackTensor(t),n.push(s));let[c,l]=Ea(s.shape,i),u=L(l),d=$({inputs:{x:s},backend:e,attrs:{shape:[-1,u]}});n.push(d);let f=Oz(e,d,r);n.push(f);let p=$({inputs:{x:f},backend:e,attrs:{shape:c}});return n.forEach(t=>e.disposeIntermediateTensorInfo(t)),p}return kz(e,t,r)}var jz={kernelName:xi,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a}=r,o=V(a,i.shape),s=on(o,i.shape.length),c=i,l=[];s!=null&&(c=cz({inputs:{x:i},backend:n,attrs:{perm:s}}),l.push(c),o=sn(o.length,c.shape.length)),rn(`argMax`,[o[0]],c.shape.length);let u=Az(n,c,o[0],`max`);return l.forEach(e=>n.disposeIntermediateTensorInfo(e)),u}},Mz={kernelName:Si,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a}=r,o=V(a,i.shape),s=on(o,i.shape.length),c=i,l=[];s!=null&&(c=cz({inputs:{x:i},backend:n,attrs:{perm:s}}),l.push(c),o=sn(o.length,c.shape.length)),rn(`argMin`,[o[0]],c.shape.length);let u=Az(n,c,o[0],`min`);return l.forEach(e=>n.disposeIntermediateTensorInfo(e)),u}},Nz=AR({opSnippet:RL+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`}),Pz={kernelName:ne,backendName:`webgl`,kernelFunc:Nz},Fz=AR({opSnippet:RL+`return log(x + sqrt(x * x + 1.0));`}),Iz={kernelName:wi,backendName:`webgl`,kernelFunc:Fz},Lz=AR({opSnippet:RL+`
  return atan(x);
`}),Rz={kernelName:Ti,backendName:`webgl`,kernelFunc:Lz},zz=jR({opSnippet:hR+`
  return atan(a, b);
`,packedOpSnippet:`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+_R+`
  return result;
`}),eB={kernelName:ge,backendName:`webgl`,kernelFunc:zz},tB=AR({opSnippet:RL+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`}),nB={kernelName:le,backendName:`webgl`,kernelFunc:tB},rB=class{constructor(e,t,n,r=!1,i=!1){if(this.variableNames=[`x`],t===`avg`&&n)throw Error(`Cannot compute positions for average pool.`);let a=e.filterWidth,o=e.strideHeight,s=e.strideWidth,c=e.dilationHeight,l=e.dilationWidth,u=e.effectiveFilterHeight,d=e.effectiveFilterWidth,f=e.padInfo.top,p=e.padInfo.left;this.outputShape=e.outShape;let m=t===`avg`,h=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,g=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`,_=`0.0`;if(m||(_=`-1.0 / 1e-20`),n){this.userCode=`
        const ivec2 strides = ivec2(${o}, ${s});
        const ivec2 pads = ivec2(${f}, ${p});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${u};
              wR += ${c}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${d};
                wC += ${l}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${r?i?h:g:`wR * ${d} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let v=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t===`avg`&&(v=`avgValue / max(count, 1.0)`);let y=Math.floor(a/4)*4,b=a%4,x=`
      if (${m}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = max(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${o}, ${s});
      const ivec2 pads = ivec2(${f}, ${p});
      const float initializationValue = ${_};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${_});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${u};
            wR += ${c}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${y}; wC += 4) {
            int xC = xCCorner + wC * ${l};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              getValue(batch, xR, xC + 2 * ${l}, d),
              getValue(batch, xR, xC + 3 * ${l}, d)
            );

            ${x}
          }

          int xC = xCCorner + ${y};
          if (${b===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${x}
          } else if (${b===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              initializationValue,
              initializationValue
            );

            ${x}
          } else if (${b===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              getValue(batch, xR, xC + 2 * ${l}, d),
              initializationValue
            );

            ${x}
          }
        }
        setOutput(${v});
      }
    `}},iB=class{constructor(e,t,n,r=!1,i=!1){if(this.variableNames=[`x`],t===`avg`&&n)throw Error(`Cannot compute positions for average pool.`);let a=e.filterWidth,o=e.strideDepth,s=e.strideHeight,c=e.strideWidth,l=e.dilationDepth,u=e.dilationHeight,d=e.dilationWidth,f=e.effectiveFilterDepth,p=e.effectiveFilterHeight,m=e.effectiveFilterWidth,h=e.padInfo.front,g=e.padInfo.top,_=e.padInfo.left;this.outputShape=e.outShape;let v=t===`avg`,y=`0.0`;if(v||(y=`-1.0 / 1e-20`),n){this.userCode=`
        const ivec3 strides =
            ivec3(${o}, ${s}, ${c});
        const ivec3 pads = ivec3(${h}, ${g}, ${_});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${l}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${p};
                wR += ${u}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${m};
                  wC += ${d}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${r?i?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${p} * ${m} +
                      wR * ${m} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let b=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t===`avg`&&(b=`avgValue / max(count, 1.0)`);let x=Math.floor(a/4)*4,S=a%4,C=`
      if (${v}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = max(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${o}, ${s}, ${c});
      const ivec3 pads = ivec3(${h}, ${g}, ${_});
      const float initializationValue = ${y};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${y});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${l}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${p};
            wR += ${u}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${x}; wC += 4) {
              int xC = xCCorner + wC * ${d};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                getValue(batch, xD, xR, xC + 2 * ${d}, ch),
                getValue(batch, xD, xR, xC + 3 * ${d}, ch)
              );

              ${C}
            }

            int xC = xCCorner + ${x};
            if (${S===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${C}
            } else if (${S===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                initializationValue,
                initializationValue
              );

              ${C}
            } else if (${S===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${d}, ch),
                getValue(batch, xD, xR, xC + 2 * ${d}, ch),
                initializationValue
              );

              ${C}
            }
          }
        }
        setOutput(${b});
      }
    `}},aB={kernelName:Oi,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t;xP(i,`avgPool`);let{filterSize:a,strides:o,pad:s,dimRoundingMode:c}=r;O(Tn(o,1),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${o} and dilations '1'`);let l=Sn(i.shape,a,o,1,s,c);if(l.filterWidth===1&&l.filterHeight===1&&Fs(l.inShape,l.outShape))return yR({inputs:{x:i},backend:n});let u=new rB(l,`avg`,!1);return n.runWebGLProgram(u,[i],`float32`)}},oB={kernelName:ki,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{filterSize:a,strides:o,pad:s,dimRoundingMode:c,dataFormat:l}=r,u=new iB(re(i.shape,a,o,[1,1,1],s,c,l),`avg`,!1);return n.runWebGLProgram(u,[i],`float32`)}},sB=class{constructor(e){this.variableNames=[`dy`],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,r=e.strideHeight,i=e.strideWidth,a=e.dilationHeight,o=e.dilationWidth,s=e.effectiveFilterHeight,c=e.effectiveFilterWidth,l=s-1-e.padInfo.top,u=c-1-e.padInfo.left,d=1/(t*n);this.userCode=`
      const ivec2 pads = ivec2(${l}, ${u});
      const float avgMultiplier = float(${d});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${r}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${c};
            wC+= ${o}) {
            float dyC = float(dyCCorner + wC) / ${i}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},cB=class{constructor(e){this.variableNames=[`dy`],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,r=e.filterWidth,i=e.strideDepth,a=e.strideHeight,o=e.strideWidth,s=e.dilationDepth,c=e.dilationHeight,l=e.dilationWidth,u=e.effectiveFilterDepth,d=e.effectiveFilterHeight,f=e.effectiveFilterWidth,p=u-1-e.padInfo.front,m=d-1-e.padInfo.top,h=f-1-e.padInfo.left,g=1/(t*n*r);this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${h});
      const float avgMultiplier = float(${g});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${u};
            wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${i}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${d};
              wR += ${c}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${l}) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}},lB={kernelName:p,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,o=a,{filterSize:s,strides:c,pad:l,dimRoundingMode:u}=r,d=new cB(re(o.shape,s,c,[1,1,1],l,u));return n.runWebGLProgram(d,[i],o.dtype)}},uB={kernelName:ji,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,o=a;xP([i,a],`avgPoolGrad`);let{filterSize:s,strides:c,pad:l}=r,u=new sB(Sn(o.shape,s,c,1,l));return n.runWebGLProgram(u,[i],o.dtype)}},dB={kernelName:Mi,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{a:i,b:a}=t,{transposeA:o,transposeB:s}=r;return uz({a:i,b:a,transposeA:o,transposeB:s,backend:n})}},fB=class{constructor(e,t,n,r,i,a){this.outputShape=[],this.variableNames=[`x`,`mean`,`variance`],R(e,t),R(e,n);let o=`0.0`;r!=null&&(R(e,r),this.variableNames.push(`offset`),o=`getOffsetAtOutCoords()`);let s=`1.0`;i!=null&&(R(e,i),this.variableNames.push(`scale`),s=`getScaleAtOutCoords()`),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${o};
        float scale = ${s};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}},pB=class{constructor(e,t,n,r,i,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=[`x`,`mean`,`variance`],R(e,t),R(e,n);let o=`vec4(0.0)`;r!=null&&(R(e,r),this.variableNames.push(`offset`),o=`getOffsetAtOutCoords()`);let s=`vec4(1.0)`;i!=null&&(R(e,i),this.variableNames.push(`scale`),s=`getScaleAtOutCoords()`),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${o};
        vec4 scale = ${s};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}},mB={kernelName:Ta,backendName:`webgl`,kernelFunc:({inputs:e,backend:t,attrs:n})=>{let{x:r,mean:i,variance:a,offset:o,scale:s}=e;O(i.shape.length===a.shape.length,()=>`Batch normalization gradient requires mean and variance to have equal ranks.`),O(o==null||i.shape.length===o.shape.length,()=>`Batch normalization gradient requires mean and offset to have equal ranks.`),O(s==null||i.shape.length===s.shape.length,()=>`Batch normalization gradient requires mean and scale to have equal ranks.`);let{varianceEpsilon:c}=n;c??=.001;let l=[r,i,a],u=null;o!=null&&(u=o.shape,l.push(o));let d=null;s!=null&&(d=s.shape,l.push(s));let f=A().getBool(`WEBGL_PACK_NORMALIZATION`)?new pB(r.shape,i.shape,a.shape,u,d,c):new fB(r.shape,i.shape,a.shape,u,d,c);return t.runWebGLProgram(f,l,l[0].dtype)}},hB=class{constructor(e){this.variableNames=[`source`],this.outputShape=e,this.rank=e.length;let t=SF(this.rank);this.customUniforms=[{name:`start`,arrayIndex:this.rank,type:`int`}];let n=function(e){if(e===1)return`sourceLoc`;if(e<=6)return gB.slice(0,e).map(e=>`sourceLoc.`+e).join(`,`);throw Error(`Slicing for rank ${e} is not yet supported`)}(this.rank),r;r=`
        ${t} sourceLoc;
        ${t} coords = getOutputCoords();
        ${e.map((e,t)=>`sourceLoc.${gB[t]} = start[${t}] + coords.${gB[t]};`).join(`
`)}
      `,this.userCode=`
      void main() {
        ${r}
        setOutput(getSource(${n}));
      }
    `}},gB=[`x`,`y`,`z`,`w`,`u`,`v`],_B=class{constructor(e){this.variableNames=[`source`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:`start`,arrayIndex:this.rank,type:`int`}];let t=SF(this.rank),n=AL(`coords`,this.rank),r=AL(`sourceLoc`,this.rank),i=this.rank===1?`sourceLoc`:`vec2(${r.slice(-2).join()})`,a=`getChannel(getSource(${r.join()}), ${i})`,o=`
      result.x = ${a};
      if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
        ++${r[this.rank-1]};
        result.y = ${a};
        --${r[this.rank-1]};
      }
    `,s=this.rank===1?``:`
      --${n[this.rank-1]};
      if (++${n[this.rank-2]} < ${e[this.rank-2]}) {
        ++${r[this.rank-2]};
        result.z = ${a};
        if (++${n[this.rank-1]} < ${e[this.rank-1]}) {
          ++${r[this.rank-1]};
          result.w = ${a};
        }
      }
    `,c=this.rank<=4?`sourceLoc = coords +
            ${t}(${e.map((e,t)=>`start[${t}]`).join()});`:e.map((e,t)=>`${r[t]} = ${n[t]} + start[${t}];`).join(`
`);this.userCode=`
      void main() {
        ${t} coords = getOutputCoords();
        ${t} sourceLoc;
        ${c}
        vec4 result = vec4(0.);
        ${o}
        ${s}
        setOutput(result);
      }
    `}};function vB(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{begin:a,size:o}=r,[s,c]=ht(i,a,o);if(dt(i,s,c),L(c)===0)return n.makeTensorInfo(c,i.dtype,[]);if(n.shouldExecuteOnCPU([i])||i.dtype===`string`){let e=mL(n.texData.get(i.dataId).values,s,c,i.shape,i.dtype);return n.makeTensorInfo(c,i.dtype,e)}let{isPacked:l}=n.texData.get(i.dataId),u=mt(i.shape,s,c);if(l||!u){let e=A().getBool(`WEBGL_PACK_ARRAY_OPERATIONS`)?new _B(c):new hB(c),t=[s];return n.runWebGLProgram(e,[i],i.dtype,t)}return n.uploadToGPU(i.dataId),function(e,t,n,r){let i=r.texData.get(e.dataId),a=r.makeTensorInfo(n,e.dtype),o=r.texData.get(a.dataId);Object.assign(o,i),o.refCount=1,o.shape=n,o.dtype=e.dtype;let s=ft(t,N(e.shape));i.slice&&(s+=i.slice.flatOffset),o.slice={flatOffset:s,origDataId:i.slice&&i.slice.origDataId||e.dataId};let c=r.dataRefCount.get(o.slice.origDataId)||1;return r.dataRefCount.set(o.slice.origDataId,c+1),a}(i,s,c,n)}var yB={kernelName:kn,backendName:`webgl`,kernelFunc:vB},bB={kernelName:Ni,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n,attrs:r}=e,{x:a}=t,{blockShape:o,crops:s}=r;O(a.shape.length<=4,()=>`batchToSpaceND for rank > 4 with a WebGL backend not implemented yet`);let c=o.reduce((e,t)=>e*t),l=zc(a.shape,o,c),u=Dc(l.length,o.length),d=i(a.shape,o,c),f=et(s,o.length),p=tt(d,s,o.length),m=[],h=$({inputs:{x:a},backend:n,attrs:{shape:l}}),g=cz({inputs:{x:h},backend:n,attrs:{perm:u}}),_=$({inputs:{x:g},backend:n,attrs:{shape:d}}),v=vB({inputs:{x:_},backend:n,attrs:{begin:f,size:p}});return m.push(h),m.push(g),m.push(_),m.forEach(e=>n.disposeIntermediateTensorInfo(e)),v}},xB={kernelName:Pi,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,weights:a}=t,{size:o}=r,s=xI(n.readSync(i.dataId),n.readSync(a.dataId),a.dtype,a.shape,o);return n.makeTensorInfo([o],a.dtype,s)}},SB={kernelName:we,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{a:r,b:i}=t,a=A().getBool(`WEBGL_PACK_BINARY_OPERATIONS`),o=A().getNumber(`WEBGL_VERSION`),s;if(n.shouldExecuteOnCPU([r,i])||o===1){let e=n.texData.get(r.dataId).values,t=n.texData.get(i.dataId).values,[a,o]=CI(r.shape,i.shape,e,t,r.dtype),s=n.makeTensorInfo(o,r.dtype),c=n.texData.get(s.dataId);return c.values=a,s}return s=a?new vR(`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,r.shape,i.shape,!1):new gR(`
  return float(int(a.r) & int(b.r));
`,r.shape,i.shape),n.runWebGLProgram(s,[r,i],r.dtype)}},CB={kernelName:Ii,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{s0:r,s1:i}=t,a=n.readSync(r.dataId),o=n.readSync(i.dataId),s=R(Array.from(a),Array.from(o));return n.makeTensorInfo([s.length],`int32`,Int32Array.from(s))}},wB=jR({opSnippet:`return float(a != b);`,cpuKernelImpl:iL,dtype:`bool`}),TB={kernelName:_o,backendName:`webgl`,kernelFunc:wB};function EB(e){let{inputs:t,backend:n}=e,{input:r}=t;return yR({inputs:{x:n.texData.get(r.dataId).complexTensorInfos.real},backend:n})}var DB={kernelName:h,backendName:`webgl`,kernelFunc:EB};function OB(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{dtype:a}=r;if(a===`complex64`){if(i.dtype===`complex64`)return yR({inputs:{x:i},backend:n});let e=Ru(i.shape),t=OB({inputs:{x:i},backend:n,attrs:{dtype:`float32`}}),r=xR({inputs:{real:t,imag:e},backend:n});return e.dispose(),n.disposeIntermediateTensorInfo(t),r}if(i.dtype===`complex64`){let e=EB({inputs:{input:i},backend:n}),t=OB({inputs:{x:e},backend:n,attrs:{dtype:a}});return n.disposeIntermediateTensorInfo(e),t}if(!ec(i.dtype,a)){let e=yR({inputs:{x:i},backend:n});return{dataId:e.dataId,shape:e.shape,dtype:a}}if(n.shouldExecuteOnCPU([i])){let[e,t,r]=wI(n.texData.get(i.dataId).values,i.shape,i.dtype,a);return n.makeTensorInfo(e,t,r)}if(a===`int32`)return function(e,t){let n=new LL(e.shape,`return float(int(x));`),r=t.runWebGLProgram(n,[e],`int32`);return{dataId:r.dataId,shape:r.shape,dtype:r.dtype}}(i,n);if(a===`bool`){let e=n.makeTensorInfo([],`bool`,Dt(`bool`,1)),t=wB({inputs:{a:i,b:e},backend:n});return n.disposeIntermediateTensorInfo(e),t}throw Error(`Error in Cast: failed to cast ${i.dtype} to ${a}`)}var kB={kernelName:Ri,backendName:`webgl`,kernelFunc:OB},AB=`return ceil(x);`,jB=AR({opSnippet:AB,packedOpSnippet:AB,cpuKernelImpl:TI}),MB={kernelName:zi,backendName:`webgl`,kernelFunc:jB},NB=class{constructor(e){this.variableNames=[`A`],this.customUniforms=[{name:`minVal`,type:`float`},{name:`maxVal`,type:`float`}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}},PB=class{constructor(e){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:`minVal`,type:`float`},{name:`maxVal`,type:`float`}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}},FB={kernelName:x,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{clipValueMin:a,clipValueMax:o}=r,s;s=A().getBool(`WEBGL_PACK_CLIP`)?new PB(i.shape):new NB(i.shape);let c=[[a],[o]];return n.runWebGLProgram(s,[i],i.dtype,c)}},IB=class{constructor(e){this.variableNames=[`real`,`imag`],this.outputShape=e,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function LB(e,t){return{dataId:t.dataId,dtype:t.dtype,shape:e.shape}}var RB={kernelName:ze,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t,i=n.texData.get(r.dataId),a=new IB(r.shape),o=[LB(r,i.complexTensorInfos.real),LB(r,i.complexTensorInfos.imag)];return n.runWebGLProgram(a,o,o[0].dtype)}},zB=class{constructor(e){this.outputShape=[],this.outputShape=ut(e,1),this.variableNames=e.map((e,t)=>`T${t}`);let t=Array(e.length-1);t[0]=e[0][1];for(let n=1;n<t.length;n++)t[n]=t[n-1]+e[n][1];let n=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let e=1;e<t.length;e++){let r=t[e-1];n.push(`else if (yC < ${t[e]}) setOutput(getT${e}(yR, yC-${r}));`)}let r=t.length,i=t[t.length-1];n.push(`else setOutput(getT${r}(yR, yC-${i}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${n.join(`
        `)}
      }
    `}},eV=class{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=ut(e,t);let n=this.outputShape,r=n.length,i=SF(r),a=AL(`coords`,r),o=[`x`,`y`,`z`,`w`,`u`,`v`].slice(0,r);this.variableNames=e.map((e,t)=>`T${t}`);let s=Array(e.length-1);s[0]=e[0][t];for(let n=1;n<s.length;n++)s[n]=s[n-1]+e[n][t];let c=o[t],l=o.slice(-2),u=o.join(),d=`if (${c} < ${s[0]}) {
        return getChannel(
            getT0(${u}), vec2(${l.join()}));
        }`;for(let e=1;e<s.length;e++){let t=s[e-1];d+=`
        if (${c} < ${s[e]}  && ${c} >= ${s[e-1]}) {
          return getChannel(
            getT${e}(${tV(o,c,t)}),
            vec2(${tV(l,c,t)}));
        }`}let f=s.length,p=s[s.length-1];d+=`
        return getChannel(
          getT${f}(${tV(o,c,p)}),
          vec2(${tV(l,c,p)}));`,this.userCode=`
      float getValue(${o.map(e=>`int `+e)}) {
        ${d}
      }

      void main() {
        ${i} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[r-1]} = ${a[r-1]} + 1;
        if (${a[r-1]} < ${n[r-1]}) {
          result.g = getValue(${a});
        }

        ${a[r-2]} = ${a[r-2]} + 1;
        if (${a[r-2]} < ${n[r-2]}) {
          result.a = getValue(${a});
        }

        ${a[r-1]} = ${a[r-1]} - 1;
        if (${a[r-2]} < ${n[r-2]} &&
            ${a[r-1]} < ${n[r-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function tV(e,t,n){let r=e.indexOf(t);return e.map((e,t)=>t===r?`${e} - ${n}`:e).join()}function nV(e){let{inputs:t,backend:n}=e,{input:r}=t;return yR({inputs:{x:n.texData.get(r.dataId).complexTensorInfos.imag},backend:n})}var rV={kernelName:Pa,backendName:`webgl`,kernelFunc:nV};function iV(e,t,n){let r=e[0].dtype;if(r===`complex64`){let r=e.map(e=>EB({inputs:{input:e},backend:n})),i=e.map(e=>nV({inputs:{input:e},backend:n})),a=iV(r,t,n),o=iV(i,t,n),s=xR({inputs:{real:a,imag:o},backend:n});return r.forEach(e=>n.disposeIntermediateTensorInfo(e)),i.forEach(e=>n.disposeIntermediateTensorInfo(e)),n.disposeIntermediateTensorInfo(a),n.disposeIntermediateTensorInfo(o),s}let i=n.shouldExecuteOnCPU(e);if(r===`string`&&(i=!0),i){let i=e.map(e=>{let r=[-1,L(e.shape.slice(t))];return $({inputs:{x:e},backend:n,attrs:{shape:r}})}),a=EI(i.map(e=>({vals:n.readSync(e.dataId),shape:e.shape})),ut(i.map(e=>e.shape),1),r,i[0].shape[0]===1),o=ut(e.map(e=>e.shape),t),s=n.makeTensorInfo(o,r,a);return i.forEach(e=>n.disposeIntermediateTensorInfo(e)),s}let a=e.filter(e=>L(e.shape)>0),o=A().getBool(`WEBGL_PACK_ARRAY_OPERATIONS`)&&a[0].shape.length>1;if(a.length===1){let t=o?new LL(e[0].shape,nR):new rR(e[0].shape,nR);return n.runWebGLProgram(t,e,r)}let s=A().getNumber(`WEBGL_MAX_TEXTURES_IN_SHADER`);if(a.length>s){let e=[];for(let r=0;r<a.length;r+=s){let i=a.slice(r,r+s);e.push(iV(i,t,n))}let r=iV(e,t,n);for(let t of e)n.disposeIntermediateTensorInfo(t);return r}if(o){let e=new eV(a.map(e=>e.shape),t);return n.runWebGLProgram(e,a,r)}let{tensors2D:c,outShape:l}=function(e,t,n){let r=ut(e.map(e=>e.shape),t);return{tensors2D:e.map(e=>$({inputs:{x:e},attrs:{shape:[-1,L(e.shape.slice(t))]},backend:n})),outShape:r}}(a,t,n),u=new zB(c.map(e=>e.shape)),d=n.runWebGLProgram(u,c,r);c.forEach(e=>n.disposeIntermediateTensorInfo(e));let f=$({inputs:{x:d},attrs:{shape:l},backend:n});return n.disposeIntermediateTensorInfo(d),f}function aV(e){let{inputs:t,backend:n,attrs:r}=e,{axis:i}=r,a=V(i,t[0].shape)[0],o=t.map(e=>e.shape);lt(o,a);let s=ut(t.map(e=>e.shape),a);if(L(s)===0)return n.makeTensorInfo(s,t[0].dtype,[]);let c=t.filter(e=>L(e.shape)>0);return c.length===1?yR({inputs:{x:c[0]},backend:n}):iV(c,a,n)}var oV={kernelName:As,backendName:`webgl`,kernelFunc:aV},sV=class{constructor(e,t=!1,n=null,r=!1,i=!1){this.variableNames=[`x`,`W`],this.outputShape=e.outShape;let a=e.padInfo.top,o=e.padInfo.left,s=e.strideHeight,c=e.strideWidth,l=e.dilationHeight,u=e.dilationWidth,d=e.filterHeight,f=e.filterWidth,p=Math.floor(e.inChannels/4)*4,m=e.inChannels%4,h=e.dataFormat===`channelsLast`,g=h?1:2,_=h?2:3,v=h?3:1,y=``,b=``;n&&(y=r?`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:i?`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:`
          float activation(float x) {
            ${n}
          }
        `,b=`result = activation(result);`);let x=t?`result += getBiasAtOutCoords();`:``;t&&this.variableNames.push(`bias`),r&&this.variableNames.push(`preluActivationWeights`),i&&this.variableNames.push(`leakyreluAlpha`),this.userCode=`
      ${y}

      const ivec2 strides = ivec2(${s}, ${c});
      const ivec2 pads = ivec2(${a}, ${o});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${v}];

        ivec2 xRCCorner =
            ivec2(coords[${g}], coords[${_}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${d}; wR++) {
          int xR = xRCorner + wR * ${l};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${u};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${p}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${m===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${p}) *
                    getW(wR, wC, ${p}, d2);
              } else {
                dotProd +=
                    getX(batch, ${p}, xR, xC) *
                    getW(wR, wC, ${p}, d2);
              }

            } else if (${m===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${p}, d2),
                getW(wR, wC, ${p} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${p}),
                  getX(batch, xR, xC, ${p} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${p}, xR, xC),
                  getX(batch, ${p} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${m===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${p}, d2),
                getW(wR, wC, ${p} + 1, d2),
                getW(wR, wC, ${p} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${p}),
                  getX(batch, xR, xC, ${p} + 1),
                  getX(batch, xR, xC, ${p} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${p}, xR, xC),
                  getX(batch, ${p} + 1, xR, xC),
                  getX(batch, ${p} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${x}
        ${b}
        setOutput(result);
      }
    `}},cV=class{constructor(e){this.variableNames=[`x`,`W`],this.outputShape=e.outShape;let t=e.padInfo.front,n=e.padInfo.top,r=e.padInfo.left,i=e.strideDepth,a=e.strideHeight,o=e.strideWidth,s=e.dilationDepth,c=e.dilationHeight,l=e.dilationWidth,u=e.filterDepth,d=e.filterHeight,f=e.filterWidth,p=Math.floor(e.inChannels/4)*4,m=e.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${i}, ${a}, ${o});
      const ivec3 pads = ivec3(${t}, ${n}, ${r});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${u}; wF++) {
          int xF = xFCorner + wF * ${s};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d}; wR++) {
            int xR = xRCorner + wR * ${c};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${l};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${p}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${m===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${p}) *
                  getW(wF, wR, wC, ${p}, d2);
              } else if (${m===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${p}),
                  getX(batch, xF, xR, xC, ${p} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${p}, d2),
                  getW(wF, wR, wC, ${p} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${m===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${p}),
                  getX(batch, xF, xR, xC, ${p} + 1),
                  getX(batch, xF, xR, xC, ${p} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${p}, d2),
                  getW(wF, wR, wC, ${p} + 1, d2),
                  getW(wF, wR, wC, ${p} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},lV=class{constructor(e,t=!1,n=null,r=!1,i=!1){this.variableNames=[`x`,`W`],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:`pads`,type:`ivec2`},{name:`strides`,type:`ivec2`},{name:`dilations`,type:`ivec2`},{name:`inDims`,type:`ivec2`}],this.outputShape=e.outShape,this.enableShapeUniforms=OF(this.outputShape.length);let a=e.padInfo.left,o=e.strideWidth,s=e.dilationWidth,c=e.filterHeight,l=e.filterWidth,u=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let e=0;e<l;e++)u+=`
           vec4 xTexelC${e*2};
           int xTexelC${e*2}Ready;
           vec4 xTexelC${e*2+1};
           int xTexelC${e*2+1}Ready;
           vec4 xC${e};`;u+=`
     for (int r = 0; r < ${c}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let e=0;e<l;e++)u+=`
           xTexelC${e*2} = vec4(0.0);
           xTexelC${e*2}Ready = 0;
           xTexelC${e*2+1} = vec4(0.0);
           xTexelC${e*2+1}Ready = 0;
           xC${e} = vec4(0.0);`;u+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let t=0;t<(l+1)/2;t++){let n=t*2;if(u+=`
           xC = xCCorner + ${n*s};
           `,o===1){if(n<l&&(a%2==1?(u+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${n}Ready == 0) {
                   xTexelC${n} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${n}.zw = vec2(0.0);
                   }
                   xTexelC${n}Ready = 1;
                 }
               `,u+=s===1&&n>0?`
                 xC${n} = vec4(xTexelC${n-2}.zw, xTexelC${n}.xy);
                 `:`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${n} = vec4(previous.zw, xTexelC${n}.xy);
                   } else {
                     xC${n} = vec4(0.0, 0.0, xTexelC${n}.xy);
                   }
                   `):u+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${n}Ready == 0) {
                   xTexelC${n} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${n}.zw = vec2(0.0);
                   }
                   xTexelC${n}Ready = 1;
                 }

                 xC${n} = xTexelC${n};
                 `,n+1<l)){let e=a%2==0?oc(s):s;s%2==0&&a%2==1||s%2!=0&&a%2!=1?(u+=`
                   xCOffset = xC + imod(pads[1], 2) + ${e};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${n+1}Ready == 0) {
                     xTexelC${n+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${n+1}.zw = vec2(0.0);
                     }
                     xTexelC${n+1}Ready = 1;
                   }
                   `,u+=s>1?`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${n+1} = vec4(previous.zw, xTexelC${n+1}.xy);
                     } else {
                      xC${n+1} = vec4(0.0, 0.0, xTexelC${n+1}.xy);
                     }
                     `:`
                     xC${n+1} = vec4(xTexelC${n}.zw, xTexelC${n+1}.xy);
                     `):u+=e===1?`
                     xC${n+1} = xTexelC${n};
                     `:`
                     xCOffset = xC + ${e};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${n+1}Ready == 0) {
                       xTexelC${n+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${n+1}.zw = vec2(0.0);
                       }
                       xTexelC${n+1}Ready = 1;
                     }

                     xC${n+1} = xTexelC${n+1};
                     `}}else n<l&&(a%2==1?(u+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${n}Ready == 0) {
                   xTexelC${n} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${n}.zw = vec2(0.0);
                   }
                   xTexelC${n}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${n+1}Ready == 0) {
                   xTexelC${n+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${n+1}.zw = vec2(0.0);
                   }
                   xTexelC${n+1}Ready = 1;
                 }

                 xC${n} = vec4(xTexelC${n}.zw, xTexelC${n+1}.zw);
               `,n+1<l&&(u+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${n+1} = vec4(xTexelC${n+1}.xy, final.xy);
                 `)):(u+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${n}Ready == 0) {
                   xTexelC${n} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${n}.zw = vec2(0.0);
                   }
                   xTexelC${n}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${n+1}Ready == 0) {
                   xTexelC${n+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${n+1}.zw = vec2(0.);
                   }
                   xTexelC${n+1}Ready = 1;
                 }

                 xC${n} = vec4(
                   xTexelC${n}.xy, xTexelC${n+1}.xy);
               `,n+1<l&&(u+=`
                   xC${n+1} = vec4(xTexelC${n}.zw, xTexelC${n+1}.zw);
                 `)));n<l&&(u+=`
             wTexel = getW(r, ${n}, d1, d2);
             dotProd += xC${n}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${n}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,n+1<l&&(u+=`
               wTexel = getW(r, ${n+1}, d1, d2);
               dotProd += xC${n+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${n+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}u+=`
     }
   `,u+=`
     }
   `,u+=`
     }
   `;let d=``,f=``;n&&(d=r?`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${n}
         }`:i?`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${n}
         }`:`vec4 activation(vec4 x) {
           ${n}
         }`,f=`result = activation(result);`);let p=t?`result += getBiasAtOutCoords();`:``;t&&this.variableNames.push(`bias`),r&&this.variableNames.push(`preluActivationWeights`),i&&this.variableNames.push(`leakyreluAlpha`),this.userCode=`
       ${d}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${u}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${p}
         ${f}
         setOutput(result);
       }
     `}},uV=class{constructor(e,t){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:`inputShape`,type:`ivec4`},{name:`pad`,type:`ivec2`},{name:`stride`,type:`ivec2`},{name:`dilation`,type:`ivec2`},{name:`inChannels`,type:`int`},{name:`itemsPerBlockRow`,type:`int`},{name:`outWidth`,type:`int`}],this.outputShape=e,this.enableShapeUniforms=OF(this.outputShape.length);let{dataFormat:n}=t,r=SP(),i=n===`channelsLast`,a=i?1:2,o=i?2:3,s=this.enableShapeUniforms?`if(blockIndex < outShape[2] && pos < outShape[1]) {`:`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`,c=``;for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)c+=`
          blockIndex = rc.z + ${t};
          pos = rc.y + ${e};

          ${s}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${o}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${i}) {
                  innerDims = vec2(d1, ch);
                  result[${e*2+t}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${e*2+t}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${c}

        ${r.output} = result;
      }
    `}};function dV(e,t){let n=e.length;return n>=3?t?[...e.slice(0,-3),e[n-3]*e[n-2],e[n-1]]:[...e.slice(0,-3),e[n-3],e[n-2]*e[n-1]]:!t&&n===1&&e[0]>1?[e[0],1]:null}function fV({x:e,filter:t,convInfo:n,backend:r,bias:i=null,preluActivationWeights:a=null,leakyreluAlpha:o=0,activation:s=null}){let c=e.shape,l=r.texData.get(e.dataId),u=n.inChannels,d=c[0]*c[1]*c[2],f=n.outChannels,p=n.dataFormat===`channelsLast`,m,h=[];if(a!=null){let e=dV(a.shape,p);e!=null&&(a=$({inputs:{x:a},backend:r,attrs:{shape:e}}),h.push(a))}if(i!=null){let e=dV(i.shape,p);e!=null&&(i=$({inputs:{x:i},backend:r,attrs:{shape:e}}),h.push(i))}if(!((d===1||f===1)&&u>1e3)&&l.isPacked&&p&&l.texture!=null&&c[2]%2!=0&&Fs(l.shape.slice(-3),c.slice(-3))){let u=c[0]*c[1]*(c[2]+1),d={dataId:e.dataId,shape:[1,u,n.inChannels],dtype:e.dtype},f=l.shape;l.shape=l.shape.slice(),l.shape[l.shape.length-2]++,O(sP(l.shape,d.shape),()=>`packed reshape ${l.shape} to ${d.shape} isn't free`);let p=$({inputs:{x:t},backend:r,attrs:{shape:[1,n.inChannels,n.outChannels]}});h.push(p);let g=uz({a:d,b:p,backend:r,transposeA:!1,transposeB:!1,bias:i,activation:s,preluActivationWeights:a,leakyreluAlpha:o}),_=r.texData.get(g.dataId);O(_.isPacked,()=>`batchMatMul result is expected to be packed`),l.shape=f,_.shape=n.outShape,m=yR({inputs:{x:g},backend:r}),m.shape=n.outShape,h.push(g)}else{let c=n.outHeight*n.outWidth,l=$({inputs:{x:e},backend:r,attrs:{shape:p?[n.batchSize,c,n.inChannels]:[n.batchSize,n.inChannels,c]}}),u=$({inputs:{x:t},backend:r,attrs:{shape:[1,n.inChannels,n.outChannels]}}),d=uz({a:p?l:u,b:p?u:l,transposeA:!p,transposeB:!1,backend:r,bias:i,activation:s,preluActivationWeights:a,leakyreluAlpha:o});m=$({inputs:{x:d},backend:r,attrs:{shape:n.outShape}}),h.push(l),h.push(u),h.push(d)}for(let e of h)r.disposeIntermediateTensorInfo(e);return m}function pV({x:e,filter:t,convInfo:n,backend:r,bias:i=null,preluActivationWeights:a=null,leakyreluAlpha:o=0,activation:s=null}){let{filterWidth:c,filterHeight:l,inChannels:u,outWidth:d,outHeight:f,dataFormat:p}=n,m=p===`channelsLast`,h=c*l*u,g=f*d,_=[n.batchSize,h,g],v=[];if(a!=null){let e=dV(a.shape,m);e!=null&&(a=$({inputs:{x:a},backend:r,attrs:{shape:e}}),v.push(a))}if(i!=null){let e=dV(i.shape,m);e!=null&&(i=$({inputs:{x:i},backend:r,attrs:{shape:e}}),v.push(i))}let y=$({inputs:{x:t},backend:r,attrs:{shape:[1,h,L(t.shape)/h]}});v.push(y);let b=new uV(_,n),x=[e.shape,[n.padInfo.top,n.padInfo.left],[n.strideHeight,n.strideWidth],[n.dilationHeight,n.dilationWidth],[n.inChannels],[n.filterWidth*n.inChannels],[n.outWidth]],S=r.runWebGLProgram(b,[e],`float32`,x),C=$({inputs:{x:S},backend:r,attrs:{shape:_}});v.push(S),v.push(C);let w=i!=null,T=a!=null,ee=s===`leakyrelu`,te=s?MR(s,!0):null,ne=new NR(m?C.shape:y.shape,m?y.shape:C.shape,m?[n.batchSize,g,n.outChannels]:[n.batchSize,n.outChannels,g],!0,!1,w,te,T,ee),re=m?[C,y]:[y,C];if(i&&re.push(i),T&&re.push(a),ee){let e=r.makeTensorInfo([],`float32`,ll(o,`float32`));re.push(e),v.push(e)}let ie=r.runWebGLProgram(ne,re,`float32`),ae=$({inputs:{x:ie},backend:r,attrs:{shape:n.outShape}});v.push(ie);for(let e of v)r.disposeIntermediateTensorInfo(e);return ae}var mV={kernelName:Ar,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dataFormat:c,dilations:l,dimRoundingMode:u}=r,d=wn(c),f=yn(i.shape,a.shape,o,l,s,u,!1,d),p;if(f.filterHeight===1&&f.filterWidth===1&&f.dilationHeight===1&&f.dilationWidth===1&&f.strideHeight===1&&f.strideWidth===1&&(f.padInfo.type===`SAME`||f.padInfo.type===`VALID`))p=fV({x:i,filter:a,convInfo:f,backend:n});else if(f.strideWidth<=2&&d===`channelsLast`&&A().getBool(`WEBGL_EXP_CONV`)){let e=new lV(f),t=[[f.padInfo.top,f.padInfo.left],[f.strideHeight,f.strideWidth],[f.dilationHeight,f.dilationWidth],[f.inHeight,f.inWidth]];p=n.runWebGLProgram(e,[i,a],`float32`,t)}else if(A().getBool(`WEBGL_CONV_IM2COL`))p=pV({x:i,filter:a,convInfo:f,backend:n});else{let e=new sV(f);p=n.runWebGLProgram(e,[i,a],`float32`)}let m=$({inputs:{x:p},backend:n,attrs:{shape:f.outShape}});return n.disposeIntermediateTensorInfo(p),m}},hV=class{constructor(e){this.variableNames=[`x`,`dy`],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,r=e.padInfo.top,i=e.padInfo.left,a=e.dataFormat===`channelsLast`;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${r};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${i};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              ${a?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},gV=class{constructor(e){this.variableNames=[`dy`,`W`],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,r=e.strideHeight,i=e.strideWidth,a=e.dataFormat===`channelsLast`,o=t-1-e.padInfo.top,s=n-1-e.padInfo.left,c=a?1:2,l=a?2:3,u=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${u}];

        ivec2 dyCorner = ivec2(coords[${c}], coords[${l}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${r}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${i}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            for (int d2 = 0; d2 < ${e.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},_V=class{constructor(e){this.variableNames=[`x`,`dy`],this.outputShape=e.filterShape;let t=e.strideDepth,n=e.strideHeight,r=e.strideWidth,i=e.padInfo.front,a=e.padInfo.top,o=e.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yF = 0; yF < ${e.outDepth}; yF++) {
            int xF = wF + yF * ${t} - ${i};

            if (xF < 0 || xF >= ${e.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${e.outHeight}; yR++) {
              int xR = wR + yR * ${n} - ${a};

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${e.outWidth}; yC++) {
                int xC = wC + yC * ${r} - ${o};

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},vV=class{constructor(e){this.variableNames=[`dy`,`W`],this.outputShape=e.inShape;let t=e.filterDepth,n=e.filterHeight,r=e.filterWidth,i=e.strideDepth,a=e.strideHeight,o=e.strideWidth,s=t-1-e.padInfo.front,c=n-1-e.padInfo.top,l=r-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${s}, ${c}, ${l});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${t}; wF++) {
          float dyF = float(dyFCorner + wF) / ${i}.0;

          if (dyF < 0.0 || dyF >= ${e.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${t} - 1 - wF;

          for (int wR = 0; wR < ${n}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${n} - 1 - wR;

            for (int wC = 0; wC < ${r}; wC++) {
              float dyC = float(dyCCorner + wC) / ${o}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${r} - 1 - wC;

              for (int d2 = 0; d2 < ${e.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},yV={kernelName:je,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,dy:a}=t,{strides:o,pad:s,dataFormat:c,dimRoundingMode:l,filterShape:u}=r,d=wn(c),f=new hV(yn(i.shape,u,o,1,s,l,!1,d));return n.runWebGLProgram(f,[i,a],`float32`)}},bV=class{constructor(e){this.variableNames=[`dy`,`W`],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:`strides`,type:`vec2`}],this.outputShape=e.inShape,this.enableShapeUniforms=OF(this.outputShape.length);let t=e.filterHeight,n=e.filterWidth,r=t-1-e.padInfo.top,i=n-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${r}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            int wCPerm = ${n} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${e.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${e.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}},xV={kernelName:Ct,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,filter:a}=t,{inputShape:o,strides:s,pad:c,dataFormat:l,dimRoundingMode:u}=r,d=wn(l),f=yn(o,a.shape,s,1,c,u,!1,d);if(A().getBool(`WEBGL_PACK_CONV2DTRANSPOSE`)&&d===`channelsLast`){let e=[[f.strideHeight,f.strideWidth]],t=new bV(f);return n.runWebGLProgram(t,[i,a],`float32`,e)}{let e=new gV(f);return n.runWebGLProgram(e,[i,a],`float32`)}}},SV={kernelName:Su,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dilations:c}=r,l=new cV(bn(i.shape,a.shape,o,c,s));return n.runWebGLProgram(l,[i,a],`float32`)}},CV={kernelName:sc,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,dy:a}=t,{strides:o,pad:s,filterShape:c}=r,l=new _V(bn(i.shape,c,o,1,s));return n.runWebGLProgram(l,[i,a],`float32`)}},wV={kernelName:Cs,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,filter:a}=t,{pad:o,strides:s,inputShape:c}=r,l=new vV(bn(c,a.shape,s,1,o));return n.runWebGLProgram(l,[i,a],`float32`)}},TV={kernelName:`Cos`,backendName:`webgl`,kernelFunc:AR({opSnippet:kR+`
  return cos(x);
`,packedOpSnippet:`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${_R}
  return result;
`})},EV=AR({opSnippet:`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`}),DV={kernelName:tl,backendName:`webgl`,kernelFunc:EV},OV=class{constructor(e,t,n,r,i){this.variableNames=[`Image`,`Boxes`,`BoxInd`],this.outputShape=[];let[a,o,s,c]=e,[l]=t,[u,d]=n;this.outputShape=[l,u,d,c];let f=+(r===`bilinear`),[p,m]=[`${o-1}.0`,`${s-1}.0`],[h,g,_]=u>1?[`${(o-1)/(u-1)}`,`(y2-y1) * height_ratio`,`y1*${p} + float(y)*(height_scale)`]:[`0.0`,`0.0`,`0.5 * (y1+y2) * ${p}`],[v,y,b]=d>1?[`${(s-1)/(d-1)}`,`(x2-x1) * width_ratio`,`x1*${m} + float(x)*(width_scale)`]:[`0.0`,`0.0`,`0.5 * (x1+x2) * ${m}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${v});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${g};
        float width_scale = ${y};

        float in_y = ${_};
        if( in_y < 0.0 || in_y > ${p} ) {
          setOutput(float(${i}));
          return;
        }
        float in_x = ${b};
        if( in_x < 0.0 || in_x > ${m} ) {
          setOutput(float(${i}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}},kV={kernelName:Dn,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n,attrs:r}=e,{image:i,boxes:a,boxInd:o}=t,{cropSize:s,method:c,extrapolationValue:l}=r,u=new OV(i.shape,a.shape,s,c,l);return n.runWebGLProgram(u,[i,a,o],`float32`)}},AV;{let e=AV||={};e.Prod=`*`,e.Sum=`+`}var jV=class{constructor(e,t,n,r){this.op=e,this.outputShape=t,this.variableNames=[`x`],this.customUniforms=[{name:`index`,type:`float`}];let i=this.outputShape.length,a=this.op===AV.Prod?`1.0`:`0.0`,o=n?a:`getX(${MV(i,`coords`,this.op)})`,s=this.outputShape[this.outputShape.length-1],c=``,l=``;n?(c=r?`end != ${s-1}`:`end != 0`,l=r?`end + 1`:`end - 1`):(c=r?`end + pow2 < ${s}`:`end >= pow2`,l=r?`end + pow2`:`end - pow2`),this.userCode=`
      void main() {
        ${SF(i)} coords = getOutputCoords();
        int end = ${NV(i,`coords`,this.op)};
        float val = ${o};
        int pow2 = int(pow(2.0, index));
        if (${c}) {
          int idx = ${l};
          ${NV(i,`coords`,this.op)} = idx;
          val ${this.op}= getX(${MV(i,`coords`,this.op)});
        }
        setOutput(val);
      }
    `}};function MV(e,t,n){if(e===1)return`${t}`;if(e===2)return`${t}.x, ${t}.y`;if(e===3)return`${t}.x, ${t}.y, ${t}.z`;if(e===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw Error(`Cumulative ${n} for rank ${e} is not yet supported`)}function NV(e,t,n){if(e===1)return`${t}`;if(e===2)return`${t}.y`;if(e===3)return`${t}.z`;if(e===4)return`${t}.w`;throw Error(`Cumulative ${n} for rank ${e} is not yet supported`)}function PV(e,t,n,r,i,a){let o=t.shape.length,s=on([r],o),c=t;s!=null&&(c=cz({inputs:{x:t},backend:n,attrs:{perm:s}}));let l=sn(1,o)[0];if(l!==o-1)throw Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${r}`);let u=c.shape[l],d=yR({inputs:{x:c},backend:n});for(let t=0;t<=Math.ceil(Math.log2(u))-1;t++){let r=new jV(e,c.shape,!1,a),i=[[t]],o=d;d=n.runWebGLProgram(r,[d],d.dtype,i),n.disposeIntermediateTensorInfo(o)}if(i){let t=new jV(e,c.shape,i,a),r=d;d=n.runWebGLProgram(t,[d],d.dtype),n.disposeIntermediateTensorInfo(r)}if(s!=null){let e=cn(s),t=cz({inputs:{x:d},backend:n,attrs:{perm:e}});return n.disposeIntermediateTensorInfo(d),n.disposeIntermediateTensorInfo(c),t}return d}var FV={kernelName:a,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,exclusive:o,reverse:s}=r;return PV(AV.Prod,i,n,a,o,s)}},IV={kernelName:ea,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,exclusive:o,reverse:s}=r;return PV(AV.Sum,i,n,a,o,s)}},LV={kernelName:ta,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,weights:a}=t,{size:o,binaryOutput:s}=r;if(i.shape.length===1){let e=xI(n.readSync(i.dataId),n.readSync(a.dataId),a.dtype,a.shape,o);return n.makeTensorInfo([o],a.dtype,e)}if(i.shape.length===2){let e=SI(n.bufferSync(i),n.bufferSync(a),o,s);return n.makeTensorInfo(e.shape,a.dtype,e.values)}throw Error(`Error in denseBincount: input must be at most rank 2, but got rank${i.shape.length}.`)}},RV=class{constructor(e,t,n){this.variableNames=[`x`],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=n,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${t};
      int offset_h = imod(h, ${t});
      int in_w = w / ${t};
      int offset_w = imod(w, ${t});
      int offset_d = (offset_h * ${t} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat===`NHWC`?`coords[1]`:`coords[2]`}getWidthCoordString(){return this.dataFormat===`NHWC`?`coords[2]`:`coords[3]`}getDepthCoordString(){return this.dataFormat===`NHWC`?`coords[3]`:`coords[1]`}getOutputDepthSize(){return this.dataFormat===`NHWC`?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat===`NHWC`?`getX(b, in_h, in_w, in_d)`:`getX(b, in_d, in_h, in_w)`}},zV={kernelName:na,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{blockSize:a,dataFormat:o}=r,s=i.shape[0],c=o===`NHWC`?i.shape[1]:i.shape[2],l=o===`NHWC`?i.shape[2]:i.shape[3],u=o===`NHWC`?i.shape[3]:i.shape[1],d=c*a,f=l*a,p=u/(a*a),m=new RV(o===`NHWC`?[s,d,f,p]:[s,p,d,f],a,o);return n.runWebGLProgram(m,[i],i.dtype)}},eH=class{constructor(e,t=!1,n=null,r=!1,i=!1){this.variableNames=[`x`,`W`],this.customUniforms=[{name:`pads`,type:`ivec2`},{name:`strides`,type:`ivec2`},{name:`dilations`,type:`ivec2`},{name:`inDims`,type:`ivec2`}],this.outputShape=e.outShape,this.enableShapeUniforms=OF(this.outputShape.length);let a=e.filterHeight,o=e.filterWidth,s=e.outChannels/e.inChannels,c=``,l=``;n&&(c=r?`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:i?`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:`
          float activation(float x) {
            ${n}
          }
        `,l=`result = activation(result);`);let u=t?`result += getBiasAtOutCoords();`:``;t&&this.variableNames.push(`bias`),r&&this.variableNames.push(`preluActivationWeights`),i&&this.variableNames.push(`leakyreluAlpha`),this.userCode=`
      ${c}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${s};
        int q = d2 - d1 * ${s};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${o}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${u}
        ${l}
        setOutput(result);
      }
    `}},tH=class{constructor(e,t=!1,n=null,r=!1,i=!1){this.variableNames=[`x`,`W`],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:`pads`,type:`ivec2`},{name:`strides`,type:`ivec2`},{name:`dilations`,type:`ivec2`},{name:`inDims`,type:`ivec2`}],this.outputShape=e.outShape,this.enableShapeUniforms=OF(this.outputShape.length);let a=e.outChannels/e.inChannels,o=e.padInfo.left,s=e.strideWidth,c=e.dilationWidth,l=e.filterHeight,u=e.filterWidth,d=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let e=0;e<u;e++)d+=`
          vec4 xTexelC${e*2};
          int xTexelC${e*2}Ready;
          vec4 xTexelC${e*2+1};
          int xTexelC${e*2+1}Ready;
          vec4 xC${e};`;d+=`
    for (int r = 0; r < ${l}; r++) {
      `;for(let e=0;e<u;e++)d+=`
          xTexelC${e*2} = vec4(0.0);
          xTexelC${e*2}Ready = 0;
          xTexelC${e*2+1} = vec4(0.0);
          xTexelC${e*2+1}Ready = 0;
          xC${e} = vec4(0.0);`;d+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let e=0;e<(u+1)/2;e++){let t=e*2;if(d+=`
          xC = xCCorner + ${t*c};
          `,s===1){if(t<u&&(o%2==1?(d+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t}Ready == 0) {
                  xTexelC${t} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${t}.zw = vec2(0.0);
                  }
                  xTexelC${t}Ready = 1;
                }
              `,d+=c===1&&t>0?`
                xC${t} = vec4(xTexelC${t-2}.zw, xTexelC${t}.xy);
                `:`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${t} = vec4(previous.zw, xTexelC${t}.xy);
                  } else {
                    xC${t} = vec4(0.0, 0.0, xTexelC${t}.xy);
                  }
                  `):d+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${t}Ready == 0) {
                  xTexelC${t} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${t}.zw = vec2(0.0);
                  }
                  xTexelC${t}Ready = 1;
                }

                xC${t} = xTexelC${t};
                `,t+1<u)){let e=o%2==0?oc(c):c;c%2==0&&o%2==1||c%2!=0&&o%2!=1?(d+=`
                  xCOffset = xC + imod(pads[1], 2) + ${e};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t+1}Ready == 0) {
                    xTexelC${t+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${t+1}.zw = vec2(0.0);
                    }
                    xTexelC${t+1}Ready = 1;
                  }
                  `,d+=c>1?`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${t+1} = vec4(previous.zw, xTexelC${t+1}.xy);
                    } else {
                     xC${t+1} = vec4(0.0, 0.0, xTexelC${t+1}.xy);
                    }
                    `:`
                    xC${t+1} = vec4(xTexelC${t}.zw, xTexelC${t+1}.xy);
                    `):d+=e===1?`
                    xC${t+1} = xTexelC${t};
                    `:`
                    xCOffset = xC + ${e};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t+1}Ready == 0) {
                      xTexelC${t+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${t+1}.zw = vec2(0.0);
                      }
                      xTexelC${t+1}Ready = 1;
                    }

                    xC${t+1} = xTexelC${t+1};
                    `}}else t<u&&(o%2==1?(d+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t}Ready == 0) {
                  xTexelC${t} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${t}.zw = vec2(0.0);
                  }
                  xTexelC${t}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${t+1}Ready == 0) {
                  xTexelC${t+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${t+1}.zw = vec2(0.0);
                  }
                  xTexelC${t+1}Ready = 1;
                }

                xC${t} = vec4(xTexelC${t}.zw, xTexelC${t+1}.zw);
              `,t+1<u&&(d+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${t+1} = vec4(xTexelC${t+1}.xy, final.xy);
                `)):(d+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${t}Ready == 0) {
                  xTexelC${t} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${t}.zw = vec2(0.0);
                  }
                  xTexelC${t}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${t+1}Ready == 0) {
                  xTexelC${t+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${t+1}.zw = vec2(0.);
                  }
                  xTexelC${t+1}Ready = 1;
                }

                xC${t} = vec4(
                  xTexelC${t}.xy, xTexelC${t+1}.xy);
              `,t+1<u&&(d+=`
                  xC${t+1} = vec4(xTexelC${t}.zw, xTexelC${t+1}.zw);
                `)));t<u&&(d+=`
            wTexel = getW(r, ${t}, d1, q);
            dotProd += xC${t} * vec4(wTexel.xz, wTexel.xz);
          `,t+1<u&&(d+=`
              wTexel = getW(r, ${t+1}, d1, q);
              dotProd += xC${t+1} * vec4(wTexel.xz, wTexel.xz);
            `))}d+=`
    }
  `,d+=`
      }
    `;let f=``,p=``;n&&(f=r?`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${n}
        }`:i?`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${n}
        }`:`vec4 activation(vec4 x) {
          ${n}
        }`,p=`result = activation(result);`);let m=t?`result += getBiasAtOutCoords();`:``;t&&this.variableNames.push(`bias`),r&&this.variableNames.push(`preluActivationWeights`),i&&this.variableNames.push(`leakyreluAlpha`),this.userCode=`
      ${f}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${d}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${m}
        ${p}
        setOutput(result);
      }
    `}},nH={kernelName:ra,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dilations:c,dimRoundingMode:l}=r,u=c;u??=[1,1],O(Tn(o,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${o} and dilations '${u}'`);let d=yn(i.shape,a.shape,o,u,s,l,!0),f;f=A().getBool(`WEBGL_PACK_DEPTHWISECONV`)&&d.strideWidth<=2&&d.outChannels/d.inChannels===1?new tH(d):new eH(d);let p=[[d.padInfo.top,d.padInfo.left],[d.strideHeight,d.strideWidth],[d.dilationHeight,d.dilationWidth],[d.inHeight,d.inWidth]];return n.runWebGLProgram(f,[i,a],`float32`,p)}},rH=class{constructor(e){this.variableNames=[`x`,`dy`],this.outputShape=e.filterShape;let t=e.strideHeight,n=e.strideWidth,r=e.padInfo.top,i=e.padInfo.left,a=e.outChannels/e.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${r};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${n} - ${i};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},iH=class{constructor(e){this.variableNames=[`dy`,`W`],this.outputShape=e.inShape;let t=e.filterHeight,n=e.filterWidth,r=e.strideHeight,i=e.strideWidth,a=t-1-e.padInfo.top,o=n-1-e.padInfo.left,s=e.outChannels/e.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${o});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${r}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${n}; wC++) {
            float dyC = float(dyCCorner + wC) / ${i}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${n} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${s}; dm++) {
              int d2 = d1 * ${s} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}},aH={kernelName:ia,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,dy:a}=t,{strides:o,dilations:s,pad:c,dimRoundingMode:l,filterShape:u}=r,d=new rH(yn(i.shape,u,o,s,c,l,!0));return n.runWebGLProgram(d,[i,a],`float32`)}},oH={kernelName:aa,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,filter:a}=t,{strides:o,dilations:s,pad:c,dimRoundingMode:l,inputShape:u}=r,d=new iH(yn(u,a.shape,o,s,c,l,!0));return n.runWebGLProgram(d,[i,a],`float32`)}},sH=class{constructor(e){this.variableNames=[`X`],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}},cH={kernelName:oa,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t,i=[...r.shape,...r.shape],a=L(r.shape),o=$({inputs:{x:r},backend:n,attrs:{shape:[a]}}),s=new sH(a),c=n.runWebGLProgram(s,[o],o.dtype),l=$({inputs:{x:c},backend:n,attrs:{shape:i}});return n.disposeIntermediateTensorInfo(o),n.disposeIntermediateTensorInfo(c),l}},lH=class{constructor(e){this.variableNames=[`x`,`W`],this.outputShape=e.outShape;let{inHeight:t,inWidth:n,padInfo:r,strideHeight:i,strideWidth:a,filterHeight:o,filterWidth:s,dilationHeight:c,dilationWidth:l}=e,{top:u,left:d}=r;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${a});
      const ivec2 pads = ivec2(${u}, ${d});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${o}; h++) {
          int hIn = hBeg + h * ${c};

          if (hIn >= 0 && hIn < ${t}) {
            for (int w = 0; w < ${s}; w++) {
              int wIn = wBeg + w * ${l};

              if (wIn >= 0 && wIn < ${n}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}},uH={kernelName:sa,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dilations:c}=r,l=xn(i.shape,a.shape,o,s,`NHWC`,c),u,d=new lH(l);u=n.runWebGLProgram(d,[i,a],`float32`);let f=$({inputs:{x:u},backend:n,attrs:{shape:l.outShape}});return n.disposeIntermediateTensorInfo(u),f}},dH={kernelName:da,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{equation:i}=r,a=t,{allDims:o,summedDims:s,idDims:c}=Fa(i,a.length);d(o.length,c,a);let{path:l,steps:u}=Oe(s,c),f=u.length,p=null,m=o.length,h=[];for(let e=0;e<f;++e){for(let t of u[e]){let{permutationIndices:e,expandDims:r}=dn(m,c[t]),i;Ic(e)?i=a[t]:(i=cz({inputs:{x:a[t]},backend:n,attrs:{perm:e}}),h.push(i));let o=i.shape.slice();for(let e=0;e<r.length;++e)o.splice(r[e],0,1);Fs(i.shape,o)||(i=$({inputs:{x:i},backend:n,attrs:{shape:o}}),h.push(i)),p===null?p=i:(p=LR({inputs:{a:i,b:p},backend:n}),h.push(p))}e<f-1&&(l[e]>=0&&(p=oz({inputs:{x:p},backend:n,attrs:{axis:l[e]-(o.length-m),keepDims:!1}}),h.push(p)),m--)}for(let e of h)e!==p&&n.disposeIntermediateTensorInfo(e);return p}},fH={kernelName:`Elu`,backendName:`webgl`,kernelFunc:AR({opSnippet:`return (x >= 0.0) ? x : (exp(x) - 1.0);`,packedOpSnippet:`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`})},pH=`return (b >= 0.0) ? a : a * (b + 1.0);`,mH=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,hH={kernelName:pa,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n}=e,{dy:r,y:i}=t,a=A().getBool(`WEBGL_PACK_BINARY_OPERATIONS`)?new vR(mH,r.shape,i.shape):new gR(pH,r.shape,i.shape);return n.runWebGLProgram(a,[r,i],r.dtype)}},gH=jR({opSnippet:`return float(a == b);`,packedOpSnippet:`
  return vec4(equal(a, b));
`,dtype:`bool`,cpuKernelImpl:DI}),_H={kernelName:ma,backendName:`webgl`,kernelFunc:gH},vH={kernelName:`Erf`,backendName:`webgl`,kernelFunc:AR({opSnippet:`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${ol};
  float a1 = ${dl};
  float a2 = ${Fc};
  float a3 = ${ke};
  float a4 = ${ml};
  float a5 = ${Ps};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`})},yH=AR({opSnippet:kR+`
  return exp(x);
`,packedOpSnippet:`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,cpuKernelImpl:OI,dtype:`float32`}),bH={kernelName:`Exp`,backendName:`webgl`,kernelFunc:yH};function xH(e){let{inputs:t,attrs:n,backend:r}=e,{dim:i}=n,{input:a}=t,o=a.shape.length,s=a.shape.slice(),c=i;return i<0&&(O(-(o+1)<=i,()=>`Axis must be in the interval [${-(o+1)}, ${o}]`),c=o+i+1),s.splice(c,0,1),$({inputs:{x:a},backend:r,attrs:{shape:s}})}var SH={kernelName:_a,backendName:`webgl`,kernelFunc:xH},CH=`return exp(x) - 1.0;`,wH=AR({opSnippet:CH,packedOpSnippet:CH,cpuKernelImpl:kI}),TH={kernelName:va,backendName:`webgl`,kernelFunc:wH},EH=class{constructor(e,t,n){this.variableNames=[`real`,`imag`];let r=t[1];this.outputShape=t;let i=n?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=n?`${r}.0`:`1.0`,o;if(e===`real`)o=`return real * expR - imag * expI;`;else if(e===`imag`)o=`return real * expI + imag * expR;`;else throw Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
      const float exponentMultiplier = ${i};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${o}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${r});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${r}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function DH(e,t,n){let r=n.texData.get(e.dataId),i=L(e.shape),a=e.shape[e.shape.length-1],o=i/a,s=$({inputs:{x:e},backend:n,attrs:{shape:[o,a]}}),c=s.shape,l=new EH(`real`,c,t),u=new EH(`imag`,c,t),d=[{dataId:r.complexTensorInfos.real.dataId,dtype:r.complexTensorInfos.real.dtype,shape:c},{dataId:r.complexTensorInfos.imag.dataId,dtype:r.complexTensorInfos.imag.dtype,shape:c}],f=n.runWebGLProgram(l,d,`float32`),p=n.runWebGLProgram(u,d,`float32`),m=xR({inputs:{real:f,imag:p},backend:n});n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(p);let h=$({inputs:{x:m},backend:n,attrs:{shape:e.shape}});return n.disposeIntermediateTensorInfo(s),n.disposeIntermediateTensorInfo(m),h}var OH={kernelName:`FFT`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{input:r}=t;return DH(r,!1,n)}},kH=class{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:`value`,type:`float`}],this.variableNames=[`x`],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function AH(e){let{backend:t,attrs:n}=e,{shape:r,value:i}=n,{dtype:a}=n;if((a||=Te(i))===`string`){let e=Fe(a,L(r));return e.fill(i),t.makeTensorInfo(r,a,e)}{let e=new kH(r,i),n=[[i]];return t.runWebGLProgram(e,[],a,n)}}var jH={kernelName:ba,backendName:`webgl`,kernelFunc:AH},MH=class{constructor(e){this.variableNames=[`Image`],this.outputShape=[];let t=e[2];this.outputShape=e,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${t} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${t}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}},NH={kernelName:xa,backendName:`webgl`,kernelFunc:({inputs:e,backend:t})=>{let{image:n}=e,r=new MH(n.shape);return t.runWebGLProgram(r,[n],n.dtype)}},PH=`return floor(x);`,FH=AR({opSnippet:PH,packedOpSnippet:PH,cpuKernelImpl:AI}),IH={kernelName:Sa,backendName:`webgl`,kernelFunc:FH},LH=jR({opSnippet:`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,packedOpSnippet:`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,dtype:`int32`}),RH={kernelName:te,backendName:`webgl`,kernelFunc:LH},zH=class{constructor(e){this.variableNames=[`A`];let t=SP(),[n,r]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}.0, ${n}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}},eU=class{constructor(e){this.variableNames=[`A`],this.packedInputs=!1,this.packedOutput=!0;let t=SP(),[n,r]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${r}.0, ${n}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}},tU={kernelName:wa,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{pixels:i}=t,{numChannels:a}=r,o=typeof HTMLVideoElement<`u`&&i instanceof HTMLVideoElement,s=typeof HTMLImageElement<`u`&&i instanceof HTMLImageElement,[c,l]=o?[i.videoWidth,i.videoHeight]:[i.width,i.height],u=[l,c],d=[l,c,a];if(s||o){let e=A().getBool(`CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU`);(nU==null||e!==rU)&&(rU=e,nU=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:rU})),nU.canvas.width=c,nU.canvas.height=l,nU.drawImage(i,0,0,c,l),i=nU.canvas}let f=n.makeTensorInfo(u,`int32`);n.texData.get(f.dataId).usage=iN.PIXELS,n.gpgpu.uploadPixelDataToTexture(n.getTexture(f.dataId),i);let p=A().getBool(`WEBGL_PACK`)?new eU(d):new zH(d),m=n.runWebGLProgram(p,[f],`int32`);return n.disposeData(f.dataId),m}},nU,rU=A().getBool(`CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU`),iU={kernelName:he,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a,bias:o,preluActivationWeights:s}=t,{strides:c,pad:l,dataFormat:u,dilations:d,dimRoundingMode:f,activation:p,leakyreluAlpha:m}=r,h=wn(u),g=yn(i.shape,a.shape,c,d,l,f,!1,h),_,v=[],y=o!=null,b=s!=null,x=p===`leakyrelu`,S=()=>{let e=[i,a],t=(e,t)=>{if(t===`NCHW`&&e.shape.length===1&&e.shape[0]!==1){let t=$({inputs:{x:e},backend:n,attrs:{shape:[e.shape[0],1,1]}});return v.push(t),t}return e};if(y&&e.push(t(o,u)),b&&e.push(t(s,u)),x){let t=n.makeTensorInfo([],`float32`,ll(m,`float32`));e.push(t),v.push(t)}return e};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type===`SAME`||g.padInfo.type===`VALID`))_=fV({x:i,filter:a,convInfo:g,backend:n,bias:o,activation:p,preluActivationWeights:s,leakyreluAlpha:m});else if(g.strideWidth<=2&&h===`channelsLast`&&A().getBool(`WEBGL_EXP_CONV`)){let e=new lV(g,y,p?MR(p,!0):null,b,x),t=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],r=S();_=n.runWebGLProgram(e,r,`float32`,t)}else if(A().getBool(`WEBGL_CONV_IM2COL`))_=pV({x:i,filter:a,convInfo:g,backend:n,bias:o,activation:p,preluActivationWeights:s,leakyreluAlpha:m});else{let e=new sV(g,y,p?MR(p,!1):null,b,x),t=S();_=n.runWebGLProgram(e,t,`float32`)}let C=$({inputs:{x:_},backend:n,attrs:{shape:g.outShape}});return v.push(_),v.forEach(e=>n.disposeIntermediateTensorInfo(e)),C}},aU={kernelName:ce,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a,bias:o,preluActivationWeights:s}=t,{strides:c,pad:l,dilations:u,dimRoundingMode:d,activation:f,leakyreluAlpha:p}=r,m=[],h=u;h??=[1,1],O(Tn(c,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${c} and dilations '${h}'`);let g=yn(i.shape,a.shape,c,h,l,d,!0),_=A().getBool(`WEBGL_PACK_DEPTHWISECONV`)&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,v=f?MR(f,_):null,y=[i,a],b=o!=null,x=s!=null,S=f===`leakyrelu`,C;if(b&&y.push(o),x&&y.push(s),S){let e=n.makeTensorInfo([],`float32`,ll(p,`float32`));y.push(e),m.push(e)}C=_?new tH(g,b,v,x,S):new eH(g,b,v,x,S);let w=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],T=n.runWebGLProgram(C,y,`float32`,w);return m.forEach(e=>n.disposeIntermediateTensorInfo(e)),T}},oU=class{constructor(e,t,n,r){this.sliceDim=e,this.strides=t,this.paramsShape=r,this.variableNames=[`x`,`indices`],this.outputShape=n;let i=SF(n.length),a=`
    int index;`;for(let e=0;e<this.sliceDim;e++)a+=`
          index = round(getIndices(coords[0], ${e}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[e]};
          flattenIndex += index * ${this.strides[e]};`;this.userCode=`
         void main() {
          ${i} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}},sU={kernelName:Oa,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{params:r,indices:i}=t,a=i.shape,o=a[a.length-1],s=L(r.shape),[c,l,u,d]=yt(r,i),f=$({inputs:{x:i},backend:n,attrs:{shape:[l,o]}}),p=$({inputs:{x:r},backend:n,attrs:{shape:[L(r.shape)/u,u]}});if(n.shouldExecuteOnCPU([r,i])||r.dtype===`string`){let e=jI(n.readSync(i.dataId),n.bufferSync(r),r.dtype,l,o,u,d,r.shape,s);return n.makeTensorInfo(c,r.dtype,e.values)}let m=new oU(o,d,[l,u],r.shape),h=n.runWebGLProgram(m,[p,f],p.dtype),g=$({inputs:{x:h},backend:n,attrs:{shape:c}});return n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(h),g}},cU=class{constructor(e,t){this.variableNames=[`A`,`indices`],this.outputShape=t,this.rank=t.length;let n=SF(this.rank),r=function(e,t){let n=[`resRC.x`,`resRC.y`,`resRC.z`,`resRC.w`],r=[];for(let t=0;t<e.length;t++)t===2?r.push(`index`):r.push(`${n[t]}`);return r.join()}(e,2);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${r}));
      }
    `}};function lU(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,indices:a}=t,{axis:o,batchDims:s}=r,c=V(o,i.shape)[0];if(A().get(`DEBUG`)){let e=n.readSync(a.dataId),t=i.shape[c];for(let n=0;n<e.length;++n){let r=e[n];O(r<=t-1&&r>=0,()=>`GatherV2: the index value ${r} is not in [0, ${t-1}]`)}}let l=El(i,a,c,s),u=L(a.shape),d=[],f=$({inputs:{x:i},backend:n,attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]}}),p=$({inputs:{x:a},backend:n,attrs:{shape:[l.batchSize,u/l.batchSize]}});d.push(f),d.push(p);let m=[l.batchSize,l.outerSize,u/l.batchSize,l.sliceSize];if(n.shouldExecuteOnCPU([i,a])||i.dtype===`string`){let e=n.bufferSync(p),t=MI(n.bufferSync(f),e,m);return d.forEach(e=>n.disposeIntermediateTensorInfo(e)),n.makeTensorInfo(l.outputShape,t.dtype,t.values)}let h=new cU(f.shape,m),g=n.runWebGLProgram(h,[f,p],f.dtype);d.push(g);let _=$({inputs:{x:g},backend:n,attrs:{shape:l.outputShape}});return d.forEach(e=>n.disposeIntermediateTensorInfo(e)),_}var uU={kernelName:ka,backendName:`webgl`,kernelFunc:lU},dU=jR({opSnippet:`return float(a > b);`,packedOpSnippet:`
  return vec4(greaterThan(a, b));
`,cpuKernelImpl:NI,dtype:`bool`}),fU={kernelName:f,backendName:`webgl`,kernelFunc:dU},pU=jR({opSnippet:`return float(a >= b);`,packedOpSnippet:`
  return vec4(greaterThanEqual(a, b));
`,dtype:`bool`,cpuKernelImpl:PI}),mU={kernelName:ja,backendName:`webgl`,kernelFunc:pU},hU={kernelName:Ma,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{input:r}=t;return DH(r,!0,n)}},gU=AR({opSnippet:`return float(!isnan(x) && !isinf(x));`,dtype:`bool`}),_U={kernelName:Ce,backendName:`webgl`,kernelFunc:gU},vU=AR({opSnippet:`return float(isinf(x));`,dtype:`bool`}),yU={kernelName:Ia,backendName:`webgl`,kernelFunc:vU},bU=AR({opSnippet:`return float(isnan(x));`,dtype:`bool`}),xU={kernelName:La,backendName:`webgl`,kernelFunc:bU},SU=jR({opSnippet:`return float(a < b);`,packedOpSnippet:`
  return vec4(lessThan(a, b));
`,cpuKernelImpl:FI,dtype:`bool`}),CU={kernelName:fl,backendName:`webgl`,kernelFunc:SU},wU=jR({opSnippet:`return float(a <= b);`,packedOpSnippet:`
  return vec4(lessThanEqual(a, b));
`,cpuKernelImpl:II,dtype:`bool`}),TU={kernelName:Re,backendName:`webgl`,kernelFunc:wU},EU={kernelName:rl,backendName:`webgl`,kernelFunc:function(e){let{backend:t,attrs:n}=e,{start:r,stop:i,num:a}=n,o=LI(r,i,a);return t.makeTensorInfo([o.length],`float32`,o)}},DU={kernelName:`Log`,backendName:`webgl`,kernelFunc:AR({opSnippet:kR+`
  return x < 0.0 ? 0./0. : log(x);
`,packedOpSnippet:`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,cpuKernelImpl:RI})},OU=AR({opSnippet:kR+`
  return log(1.0 + x);
`}),kU={kernelName:Ae,backendName:`webgl`,kernelFunc:OU},AU=jR({opSnippet:`return float(a >= 1.0 && b >= 1.0);`,packedOpSnippet:`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,dtype:`bool`}),jU={kernelName:De,backendName:`webgl`,kernelFunc:AU},MU=AR({opSnippet:`return float(!(x >= 1.0));`}),NU={kernelName:il,backendName:`webgl`,kernelFunc:MU},PU=jR({opSnippet:`return float(a >= 1.0 || b >= 1.0);`,packedOpSnippet:`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,dtype:`bool`}),FU={kernelName:kc,backendName:`webgl`,kernelFunc:PU},IU=class{constructor(e,t,n,r,i){this.variableNames=[`x`],this.outputShape=[];let a=e[3]-1;this.outputShape=e;let o,s=`float(${n}) + float(${r}) * sum`;o=i===.5?`inversesqrt(${s})`:i===1?`1.0/(${s})`:`exp(log(${s}) * float(-${i}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${t}; j <= ${t}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${a}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${o};
        setOutput(val);
      }
    `}},LU=class{constructor(e,t,n,r,i){this.variableNames=[`x`],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e[3]-1;this.outputShape=e;let o,s=`float(${n}) + float(${r}) * sum`;o=i===.5?`inversesqrt(${s})`:i===1?`1.0/(${s})`:`exp(log(${s}) * float(-${i}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${t};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${t}; j <= ${t}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${a}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${o};
        setOutput(result);
      }
    `}},RU={kernelName:`LRN`,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{depthRadius:a,bias:o,alpha:s,beta:c}=r,l=A().getBool(`WEBGL_PACK_NORMALIZATION`)?new LU(i.shape,a,o,s,c):new IU(i.shape,a,o,s,c);return n.runWebGLProgram(l,[i],i.dtype)}},zU=class{constructor(e,t,n,r,i){this.variableNames=[`inputImage`,`outputImage`,`dy`],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=n,this.alpha=r,this.beta=i,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${t})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${t} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${r}) * norm + float(${n});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${r})
                * float(${i})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${i});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}},eW={kernelName:za,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n,attrs:r}=e,{x:i,y:a,dy:o}=t,{depthRadius:s,bias:c,alpha:l,beta:u}=r,d=new zU(i.shape,s,c,l,u);return n.runWebGLProgram(d,[i,a,o],i.dtype)}};function tW(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{reductionIndices:a,keepDims:o}=r,s=i.shape.length,c=V(a,i.shape),l=c,u=on(l,s),d=u!=null,f=n.shouldExecuteOnCPU([i]),p=i;if(d){if(f){let e=n.texData.get(p.dataId).values,t=Array(s);for(let e=0;e<t.length;e++)t[e]=i.shape[u[e]];let r=DL(e,i.shape,i.dtype,u,t);p=n.makeTensorInfo(t,i.dtype);let a=n.texData.get(p.dataId);a.values=r}else p=az(i,u,n);l=sn(l.length,s)}rn(`max`,l,s);let[m,h]=Ea(p.shape,l),g=m,_;if(o&&(g=an(m,c)),f){let e=zI(n.texData.get(p.dataId).values,L(h),g,i.dtype);_=n.makeTensorInfo(g,i.dtype);let t=n.texData.get(_.dataId);t.values=e}else _=function(e,t,n,r){let i=L(t),a=L(e.shape)/i,o=$({inputs:{x:e},attrs:{shape:[a,i]},backend:r}),s=nz(o,e.dtype,`max`,r),c=$({inputs:{x:s},attrs:{shape:n},backend:r});return r.disposeIntermediateTensorInfo(o),r.disposeIntermediateTensorInfo(s),c}(p,h,g,n);return d&&n.disposeIntermediateTensorInfo(p),_}var nW={kernelName:`Max`,backendName:`webgl`,kernelFunc:tW},rW=jR({opSnippet:hR+`
  return max(a, b);
`,packedOpSnippet:`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+_R+`
  return result;
`,cpuKernelImpl:eL}),iW={kernelName:ao,backendName:`webgl`,kernelFunc:rW},aW={kernelName:eo,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t;xP(i,`maxPool`);let{filterSize:a,strides:o,pad:s,dimRoundingMode:c}=r;O(Tn(o,1),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${o} and dilations '1'`);let l=Sn(i.shape,a,o,1,s,c);if(l.filterWidth===1&&l.filterHeight===1&&Fs(l.inShape,l.outShape))return yR({inputs:{x:i},backend:n});let u=new rB(l,`max`,!1);return n.runWebGLProgram(u,[i],i.dtype)}},oW={kernelName:to,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{filterSize:a,strides:o,pad:s,dataFormat:c,dimRoundingMode:l}=r,u=new iB(re(i.shape,a,o,[1,1,1],s,l,c),`max`,!1);return n.runWebGLProgram(u,[i],i.dtype)}},sW=class{constructor(e){this.variableNames=[`dy`,`maxPos`],this.outputShape=e.inShape;let t=e.strideHeight,n=e.strideWidth,r=e.dilationHeight,i=e.effectiveFilterHeight,a=e.effectiveFilterWidth,o=i-1-e.padInfo.top,s=a-1-e.padInfo.left,c=i*a-1;this.userCode=`
      const ivec2 pads = ivec2(${o}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${i};
          wR += ${r}) {
          float dyR = float(dyRCorner + wR) / ${t}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${n}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${c} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},cW=class{constructor(e){this.variableNames=[`dy`,`maxPos`],this.outputShape=e.inShape;let t=e.strideDepth,n=e.strideHeight,r=e.strideWidth,i=e.dilationDepth,a=e.dilationHeight,o=e.dilationWidth,s=e.effectiveFilterDepth,c=e.effectiveFilterHeight,l=e.effectiveFilterWidth,u=s-1-e.padInfo.front,d=c-1-e.padInfo.top,f=l-1-e.padInfo.left,p=s*c*l-1;this.userCode=`
      const ivec3 pads = ivec3(${u}, ${d}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${s};
           wD += ${i}) {
          float dyD = float(dyDCorner + wD) / ${t}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${c};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${n}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${l};
                wC += ${o}) {
              float dyC = float(dyCCorner + wC) / ${r}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${p} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${c} * ${l} +
                  wR * ${l} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}},lW={kernelName:no,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,o=a,{filterSize:s,strides:c,pad:l,dimRoundingMode:u}=r,d=re(o.shape,s,c,[1,1,1],l,u),f=new iB(d,`max`,!0),p=n.runWebGLProgram(f,[o],o.dtype),m=new cW(d),h=n.runWebGLProgram(m,[i,p],o.dtype);return n.disposeIntermediateTensorInfo(p),h}},uW={kernelName:ro,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a,output:o}=t,s=a;xP([a,o],`maxPoolGrad`);let{filterSize:c,strides:l,pad:u,dimRoundingMode:d}=r,f=Sn(s.shape,c,l,1,u,d),p=new rB(f,`max`,!0),m=n.runWebGLProgram(p,[s],s.dtype),h=new sW(f),g=n.runWebGLProgram(h,[i,m],s.dtype);return n.disposeIntermediateTensorInfo(m),g}},dW={kernelName:io,backendName:`webgl`,kernelFunc:({inputs:e,attrs:t,backend:n})=>{let{x:r}=e,{filterSize:i,strides:a,pad:o,includeBatchInIndex:s}=t;O(r.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${r.shape.length}.`);let c=[1,1];O(Tn(a,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let[l,u]=function(e,t,n,r){let i=new rB(n,`max`,!1),a=r.runWebGLProgram(i,[e],`float32`);return i=new rB(n,`max`,!0,!0,t),[a,r.runWebGLProgram(i,[e],`float32`)]}(r,s,Sn(r.shape,i,a,c,o),n);return[l,u]}},fW={kernelName:oo,backendName:`webgl`,kernelFunc:({inputs:e,attrs:t,backend:n})=>{let{x:r}=e,{keepDims:i,axis:a}=t,o=r.shape.length,s=V(a,r.shape),c=s,l=on(c,o),u=l!=null,d=n.shouldExecuteOnCPU([r]),f=[],p=r;if(u){if(d){let e=n.texData.get(p.dataId).values,t=Array(o);for(let e=0;e<t.length;e++)t[e]=r.shape[l[e]];let i=DL(e,r.shape,r.dtype,l,t);p=n.makeTensorInfo(t,r.dtype);let a=n.texData.get(p.dataId);a.values=i}else p=az(r,l,n);f.push(p),c=sn(c.length,o)}rn(`sum`,c,o);let[m,h]=Ea(p.shape,c),g=m;i&&(g=an(m,s));let _=function(e,t,n,r){let i=L(t),a=L(e.shape)/i,o=$({inputs:{x:e},attrs:{shape:[a,i]},backend:r}),s=nz(o,`float32`,`mean`,r),c=$({inputs:{x:s},attrs:{shape:n},backend:r});return r.disposeIntermediateTensorInfo(o),r.disposeIntermediateTensorInfo(s),c}(p,h,g,n);for(let e of f)n.disposeIntermediateTensorInfo(e);return _}},pW={kernelName:`Min`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r,s=i.shape.length,c=V(a,i.shape),l=c,u=on(l,s),d=i;u!=null&&(d=cz({inputs:{x:i},backend:n,attrs:{perm:u}}),l=sn(l.length,i.shape.length)),rn(`min`,l,s);let[f,p]=Ea(d.shape,l),m=L(p),h=$({inputs:{x:d},backend:n,attrs:{shape:[-1,m]}}),g=nz(h,h.dtype,`min`,n),_;if(o){let e=an(f,c);_=$({inputs:{x:g},backend:n,attrs:{shape:e}})}else _=$({inputs:{x:g},backend:n,attrs:{shape:f}});return n.disposeIntermediateTensorInfo(h),n.disposeIntermediateTensorInfo(g),u!=null&&n.disposeIntermediateTensorInfo(d),_}},mW=jR({opSnippet:hR+`
  return min(a, b);
`,packedOpSnippet:`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+_R+`
  return result;
`,cpuKernelImpl:tL}),hW={kernelName:co,backendName:`webgl`,kernelFunc:mW},gW=class{constructor(e,t,n){this.variableNames=[`x`],this.outputShape=t.map((t,n)=>t[0]+e[n]+t[1]);let r=e.length,i=SF(r),a=t.map(e=>e[0]).join(`,`),o=t.map((t,n)=>t[0]+e[n]).join(`,`),s=[`coords[0]`,`coords[1]`,`coords[2]`,`coords[3]`].slice(0,r),c=n===`reflect`?0:1;this.userCode=r===1?`
        int start = ${a};
        int end = ${o};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${c};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${c};
          }
          setOutput(getX(outC - start));
        }
      `:`
      ${i} start = ${i}(${a});
      ${i} end = ${i}(${o});

      void main() {
        ${i} outC = getOutputCoords();
        for (int i = 0; i < ${r}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${c};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${c};
          }
        }
        ${i} coords = outC - start;
        setOutput(getX(${s}));
      }
    `}},_W=class{constructor(e,t,n){this.variableNames=[`x`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((t,n)=>t[0]+e[n]+t[1]);let r=e.length,i=SF(r),a=t.map(e=>e[0]).join(`,`),o=t.map((t,n)=>t[0]+e[n]).join(`,`),s=AL(`rc`,r),c=AL(`source`,r),l=`${s[r-1]} < ${this.outputShape[r-1]}`,u=r===1?`source`:`vec2(${c.slice(-2).join()})`,d=n===`reflect`?0:1,f=``;if(r===1){let e=`
        ${i} source = rc;
        if (source < start) {
          source = start * 2 - source - ${d};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${d};
        }
        source -= start;
      `;f=`
        ${i} rc = outputLoc;
        ${e}
        result[0] = getChannel(getX(${c.join()}), ${u});
        ${s[r-1]} += 1;
        if(${l}) {
          ${e}
          result[1] = getChannel(getX(${c.join()}), ${u});
        }
      `}else{let e=`
        ${i} source = rc;
        ${i} lt = ${i}(lessThan(source, start));
        ${i} gte = ${i}(greaterThanEqual(source, end));
        ${i} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${d}) +
                gte * ((end - 1) * 2 - source + ${d});
        source -= start;
      `;f=`
        ${i} rc = outputLoc;
        ${e}
        result[0] = getChannel(getX(${c.join()}), ${u});
        ${s[r-1]} += 1;
        if(${l}) {
          ${e}
          result[1] = getChannel(getX(${c.join()}), ${u});
        }
        rc = outputLoc;
        ${s[r-2]} += 1;
        if(${s[r-2]} < ${this.outputShape[r-2]}) {
          ${e}
          result[2] = getChannel(getX(${c.join()}), ${u});
          ${s[r-1]} += 1;
          if(${l}) {
            ${e}
            result[3] = getChannel(getX(${c.join()}), ${u});
          }
        }
      `}this.userCode=`
      const ${i} start = ${i}(${a});
      const ${i} end = ${i}(${o});

      void main() {
        ${i} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}},vW={kernelName:lo,backendName:`webgl`,kernelFunc:({inputs:e,backend:t,attrs:n})=>{let{x:r}=e,{paddings:i,mode:a}=n,o=A().getBool(`WEBGL_PACK_ARRAY_OPERATIONS`)?new _W(r.shape,i,a):new gW(r.shape,i,a);return t.runWebGLProgram(o,[r],r.dtype)}},yW={kernelName:`Mod`,backendName:`webgl`,kernelFunc:jR({opSnippet:`if (b == 0.0) return NAN;
  return mod(a, b);`,packedOpSnippet:`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+_R+`
  return result;
`})},bW=class{constructor(e,t,n){this.variableNames=[`probs`],this.customUniforms=[{name:`seed`,type:`float`}],this.outputShape=[e,n],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}},xW=jR({opSnippet:`
if (a == b) {
  return 1.0;
};
return a / b;`,packedOpSnippet:`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,checkOutOfBounds:!0}),SW={kernelName:jo,backendName:`webgl`,kernelFunc:xW},CW=`return a - b;`,wW=jR({opSnippet:CW,packedOpSnippet:CW,supportsComplex:!0,cpuKernelImpl:wL}),TW={kernelName:`Sub`,backendName:`webgl`,kernelFunc:wW};function EW(e){let{inputs:t,backend:n,attrs:r}=e,{logits:i}=t,{dim:a}=r,o=V([a],i.shape),s=tW({inputs:{x:i},backend:n,attrs:{reductionIndices:o,keepDims:!1}}),c=an(s.shape,o),l=$({inputs:{x:s},backend:n,attrs:{shape:c}}),u=wW({inputs:{a:i,b:l},backend:n}),d=yH({inputs:{x:u},backend:n}),f=oz({inputs:{x:d},backend:n,attrs:{axis:o,keepDims:!1}}),p=$({inputs:{x:f},backend:n,attrs:{shape:c}}),m=xW({inputs:{a:d,b:p},backend:n});return n.disposeIntermediateTensorInfo(s),n.disposeIntermediateTensorInfo(l),n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(d),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(p),m}var DW={kernelName:s,backendName:`webgl`,kernelFunc:EW},OW={kernelName:ld,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{logits:i}=t,{numSamples:a,seed:o,normalized:s}=r,c=s?i:EW({inputs:{logits:i},backend:n,attrs:{dim:i.shape.length-1}}),l=new bW(c.shape[0],c.shape[1],a),u=[[o]],d=n.runWebGLProgram(l,[c],`int32`,u);return s||n.disposeIntermediateTensorInfo(c),d}},kW=RL+`
  return -x;
`,AW={kernelName:`Neg`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t,i;if(n.shouldExecuteOnCPU([r])){let[e,t]=rL(n.texData.get(r.dataId).values,r.shape,r.dtype);return n.makeTensorInfo(t,r.dtype,e)}return i=A().getBool(`WEBGL_PACK_UNARY_OPERATIONS`)?new rR(r.shape,`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`):new LL(r.shape,kW),n.runWebGLProgram(i,[r],r.dtype)}},jW=wu,MW={kernelName:mo,backendName:`webgl`,kernelFunc:function(e){pi(`tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead`);let{inputs:t,backend:n,attrs:r}=e,{boxes:i,scores:a}=t,{maxOutputSize:o,iouThreshold:s,scoreThreshold:c}=r,{selectedIndices:l}=jW(n.readSync(i.dataId),n.readSync(a.dataId),o,s,c);return n.makeTensorInfo([l.length],`int32`,new Int32Array(l))}},NW=Du,PW={kernelName:ho,backendName:`webgl`,kernelFunc:function(e){pi(`tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead`);let{inputs:t,backend:n,attrs:r}=e,{boxes:i,scores:a}=t,{maxOutputSize:o,iouThreshold:s,scoreThreshold:c,padToMaxOutputSize:l}=r,{selectedIndices:u,validOutputs:d}=NW(n.readSync(i.dataId),n.readSync(a.dataId),o,s,c,l);return[n.makeTensorInfo([u.length],`int32`,new Int32Array(u)),n.makeTensorInfo([],`int32`,new Int32Array([d]))]}},FW=id,IW={kernelName:go,backendName:`webgl`,kernelFunc:function(e){pi(`tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead`);let{inputs:t,backend:n,attrs:r}=e,{boxes:i,scores:a}=t,{maxOutputSize:o,iouThreshold:s,scoreThreshold:c,softNmsSigma:l}=r,{selectedIndices:u,selectedScores:d}=FW(n.readSync(i.dataId),n.readSync(a.dataId),o,s,c,l);return[n.makeTensorInfo([u.length],`int32`,new Int32Array(u)),n.makeTensorInfo([d.length],`float32`,new Float32Array(d))]}},LW=class{constructor(e,t,n,r){this.variableNames=[`indices`],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${r}), float(${n}),
                      float(index == coords.y)));
      }
    `}},RW={kernelName:vo,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n,attrs:r}=e,{indices:i}=t,{dtype:a,depth:o,onValue:s,offValue:c}=r,l=L(i.shape),u=new LW(l,o,s,c),d=$({inputs:{x:i},backend:n,attrs:{shape:[l]}}),f=n.runWebGLProgram(u,[d],a);n.disposeIntermediateTensorInfo(d);let p=[...i.shape,o],m=$({inputs:{x:f},backend:n,attrs:{shape:p}});return n.disposeIntermediateTensorInfo(f),m}};function zW(e){let{inputs:t,backend:n}=e,{x:r}=t;if(r.dtype===`complex64`){let e=EB({inputs:{input:r},backend:n}),t=zW({inputs:{x:e},backend:n}),i=nV({inputs:{input:r},backend:n}),a=zW({inputs:{x:i},backend:n}),o=xR({inputs:{real:t,imag:a},backend:n});return n.disposeIntermediateTensorInfo(e),n.disposeIntermediateTensorInfo(t),n.disposeIntermediateTensorInfo(i),n.disposeIntermediateTensorInfo(a),o}return AH({attrs:{shape:r.shape,dtype:r.dtype,value:r.dtype===`string`?``:0},backend:n})}var eG={kernelName:_,backendName:`webgl`,kernelFunc:zW};function tG(e){let{inputs:t,backend:n}=e,{x:r}=t;if(r.dtype===`string`)throw Error(`onesLike is not supported under string dtype`);if(r.dtype===`complex64`){let e=EB({inputs:{input:r},backend:n}),t=tG({inputs:{x:e},backend:n}),i=nV({inputs:{input:r},backend:n}),a=zW({inputs:{x:i},backend:n}),o=xR({inputs:{real:t,imag:a},backend:n});return n.disposeIntermediateTensorInfo(e),n.disposeIntermediateTensorInfo(t),n.disposeIntermediateTensorInfo(i),n.disposeIntermediateTensorInfo(a),o}return AH({attrs:{shape:r.shape,dtype:r.dtype,value:1},backend:n})}var nG={kernelName:yo,backendName:`webgl`,kernelFunc:tG},rG={kernelName:bo,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{axis:i}=r;if(t.length===1)return xH({inputs:{input:t[0]},backend:n,attrs:{dim:i}});let a=t[0].shape,o=t[0].dtype;t.forEach(e=>{T(a,e.shape,`All tensors passed to stack must have matching shapes`),O(o===e.dtype,()=>`All tensors passed to stack must have matching dtypes`)});let s=[],c=aV({inputs:t.map(e=>{let t=xH({inputs:{input:e},backend:n,attrs:{dim:i}});return s.push(t),t}),backend:n,attrs:{axis:i}});return s.forEach(e=>n.disposeIntermediateTensorInfo(e)),c}},iG=class{constructor(e,t,n){this.variableNames=[`x`],this.customUniforms=[{name:`value`,type:`float`}],this.outputShape=t.map((t,n)=>t[0]+e[n]+t[1]);let r=e.length,i=SF(r),a=t.map(e=>e[0]).join(`,`),o=t.map((t,n)=>t[0]+e[n]).join(`,`),s=[`coords[0]`,`coords[1]`,`coords[2]`,`coords[3]`].slice(0,r);this.userCode=r===1?`
        int start = ${a};
        int end = ${o};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `:`
      ${i} start = ${i}(${a});
      ${i} end = ${i}(${o});

      void main() {
        ${i} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${i} coords = outC - start;
          setOutput(getX(${s}));
        }
      }
    `}},aG=class{constructor(e,t,n){this.variableNames=[`x`],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:`value`,type:`float`}],this.outputShape=t.map((t,n)=>t[0]+e[n]+t[1]);let r=e.length,i=SF(r),a=t.map(e=>e[0]).join(`,`),o=t.map((t,n)=>t[0]+e[n]).join(`,`),s=AL(`rc`,r),c=AL(`source`,r),l=`${s[r-1]} < ${this.outputShape[r-1]}`,u=r===1?`source`:`vec2(${c.slice(-2).join()})`,d=[`${i} rc = outputLoc;`,`${s[r-1]} += 1;
       if(${l}) {
      `,r===1?``:`}
       rc = outputLoc;
       ${s[r-2]} += 1;
       if(${s[r-2]} < ${this.outputShape[r-2]}) {`,r===1?``:`  ${s[r-1]} += 1;
         if(${l}) {`],f=r===1?`rc < start || rc >= end`:`any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))`,p=``;for(let e=0,t=r===1?2:4;e<t;e++)p+=`
        ${d[e]}
        if (${f}) {
          result[${e}] = float(value);
        } else {
          ${i} source = rc - start;
          result[${e}] = getChannel(getX(${c.join()}), ${u});
        }
      `;p+=r===1?`} `:`}}`,this.userCode=`
      const ${i} start = ${i}(${a});
      const ${i} end = ${i}(${o});

      void main() {
        ${i} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${p}
        setOutput(result);
      }
    `}},oG=e=>{let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{paddings:a,constantValue:o}=r;if(L(i.shape)===0)return AH({backend:n,attrs:{shape:a.map((e,t)=>e[0]+i.shape[t]+e[1]),value:o,dtype:i.dtype}});let s=A().getBool(`WEBGL_PACK_ARRAY_OPERATIONS`)?new aG(i.shape,a,o):new iG(i.shape,a,o),c=[[o]];return n.runWebGLProgram(s,[i],i.dtype,c)},sG={kernelName:xo,backendName:`webgl`,kernelFunc:oG},cG={kernelName:`Pow`,backendName:`webgl`,kernelFunc:jR({opSnippet:`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,packedOpSnippet:`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+_R+`
  return result;
`})},lG={kernelName:To,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:o}=r,s=i.shape.length,c=[],l=V(a,i.shape),u=l,d=on(u,s),f=i,p;if(d!=null&&(f=cz({inputs:{x:i},backend:n,attrs:{perm:d}}),u=sn(u.length,s),c.push(f)),rn(`prod`,u,s),n.shouldExecuteOnCPU([f])){let e=n.texData.get(f.dataId).values,{outVals:t,outShape:r,outDtype:i}=aL(f.shape,f.dtype,e,u);p=n.makeTensorInfo(r,i,t)}else{let[e,t]=Ea(f.shape,u),r=L(t),a=$({inputs:{x:f},backend:n,attrs:{shape:[-1,r]}}),o=nz(a,Ei(i.dtype),`prod`,n);p=$({inputs:{x:o},backend:n,attrs:{shape:e}}),c.push(a),c.push(o)}if(o){c.push(p);let e=an(p.shape,l);p=$({inputs:{x:p},backend:n,attrs:{shape:e}})}return c.forEach(e=>n.disposeIntermediateTensorInfo(e)),p}},uG={kernelName:ve,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{paramsNestedSplits:i,paramsDenseValues:a,indices:o}=t,{outputRaggedRank:s}=r,c=i.map(e=>n.readSync(e.dataId)),l=i.map(e=>e.shape),u=n.readSync(a.dataId),d=n.readSync(o.dataId),[f,p,m]=oL(c,l,u,a.shape,a.dtype,d,o.shape,s),h=f.map(e=>n.makeTensorInfo([e.length],`int32`,e)),g=n.makeTensorInfo(m,a.dtype,p);return h.concat([g])}},dG={kernelName:de,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{starts:r,limits:i,deltas:a}=t,o=n.readSync(r.dataId),s=n.readSync(i.dataId),c=n.readSync(a.dataId),[l,u]=sL(o,r.shape,r.dtype,s,i.shape,c,a.shape);return[n.makeTensorInfo([l.length],`int32`,l),n.makeTensorInfo([u.length],r.dtype,u)]}},fG={kernelName:Oo,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{shape:i,values:a,defaultValue:o,rowPartitionTensors:s}=t,{rowPartitionTypes:c}=r,l=n.readSync(i.dataId),u=n.readSync(a.dataId),d=n.readSync(o.dataId),f=s.map(e=>n.readSync(e.dataId)),p=s.map(e=>e.shape),[m,h]=cL(l,i.shape,u,a.shape,a.dtype,d,o.shape,f,p,c);return n.makeTensorInfo(m,a.dtype,h)}},pG=e=>{let{backend:t,attrs:n}=e,{start:r,stop:i,step:a,dtype:o}=n,s=lL(r,i,a,o);return t.makeTensorInfo([s.length],o,s)},mG={kernelName:ko,backendName:`webgl`,kernelFunc:pG},hG=AR({opSnippet:`return 1.0 / x;`}),gG={kernelName:Mo,backendName:`webgl`,kernelFunc:hG},_G=AR({opSnippet:RL+`
  return (x < 0.0) ? 0.0 : x;
`,packedOpSnippet:`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`}),vG={kernelName:No,backendName:`webgl`,kernelFunc:_G},yG=AR({opSnippet:RL+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,packedOpSnippet:`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`}),bG={kernelName:Po,backendName:`webgl`,kernelFunc:yG},xG=class{constructor(e,t,n,r,i){this.variableNames=[`A`],this.outputShape=[];let[a,o,s,c]=e;this.outputShape=[a,t,n,c];let l=[r&&t>1?o-1:o,r&&n>1?s-1:s],u=[r&&t>1?t-1:t,r&&n>1?n-1:n],d;d=i?`(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)`:`vec2(yRC) * effectiveInputOverOutputRatioRC`,this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${l[0]/u[0]},
          ${l[1]/u[1]});
      const vec2 inputShapeRC = vec2(${o}.0, ${s}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${d};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}},SG=class{constructor(e,t,n,r,i){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,o,s,c]=e;this.outputShape=[a,t,n,c];let l=[r&&t>1?o-1:o,r&&n>1?s-1:s],u=[r&&t>1?t-1:t,r&&n>1?n-1:n],d;d=i?`(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)`:`vec3(yRC) * effectiveInputOverOutputRatioRC`,this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${l[0]/u[0]},
          ${l[1]/u[1]},
          ${l[1]/u[1]});
      const vec3 inputShapeRC = vec3(${o}.0, ${s}.0,
                                     ${s}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${d};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${n-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}},CG={kernelName:Io,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i}=t,{alignCorners:a,halfPixelCenters:o,size:s}=r,[c,l]=s,u=A().getBool(`WEBGL_PACK_IMAGE_OPERATIONS`)?new SG(i.shape,c,l,a,o):new xG(i.shape,c,l,a,o);return n.runWebGLProgram(u,[i],`float32`)}},wG=class{constructor(e,t,n){this.variableNames=[`dy`],this.outputShape=[],this.outputShape=t;let[,r,i]=t,[,a,o]=e,s=[n&&a>1?r-1:r,n&&o>1?i-1:i],c=[n&&a>1?a-1:a,n&&o>1?o-1:o],l=s[0]/c[0],u=s[1]/c[1],d=1/l,f=1/u,p=Math.ceil(d)*2+2,m=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${l});
        const float widthScale = float(${u});

        const float invHeightScale = float(${d});
        const float invWidthScale = float(${f});

        const int winHeight = int(${p});
        const int winWidth = int(${m});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${o}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${r-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${i-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}},TG={kernelName:Lo,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i,dy:a}=t,{alignCorners:o}=r,s=new wG(a.shape,i.shape,o);return n.runWebGLProgram(s,[a],a.dtype)}},EG=class{constructor(e,t,n,r,i){this.variableNames=[`A`],this.outputShape=[];let[a,o,s,c]=e;this.outputShape=[a,t,n,c];let l=[r&&t>1?o-1:o,r&&n>1?s-1:s],u=[r&&t>1?t-1:t,r&&n>1?n-1:n],d=r?`0.5`:`0.0`,f;f=i?`max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))`:`vec2(yRC) * effectiveInputOverOutputRatioRC`,this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${l[0]/u[0]},
          ${l[1]/u[1]});
      const vec2 inputShapeRC = vec2(${o}.0, ${s}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${d})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}},DG=class{constructor(e,t,n,r,i){this.variableNames=[`A`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,o,s,c]=e;this.outputShape=[a,t,n,c];let l=[r&&t>1?o-1:o,r&&n>1?s-1:s],u=[r&&t>1?t-1:t,r&&n>1?n-1:n],d=r?`0.5`:`0.0`,f;f=i?`max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))`:`vec3(yRC) * effectiveInputOverOutputRatioRC`,this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${l[0]/u[0]},
          ${l[1]/u[1]},
          ${l[1]/u[1]});
      const vec3 inputShapeRC = vec3(${o}.0, ${s}.0,
                                     ${s}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${d})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${n-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}},OG={kernelName:Ro,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i}=t,{alignCorners:a,halfPixelCenters:o,size:s}=r,[c,l]=s,u=A().getBool(`WEBGL_PACK_IMAGE_OPERATIONS`)?new DG(i.shape,c,l,a,o):new EG(i.shape,c,l,a,o);return n.runWebGLProgram(u,[i],i.dtype)}},kG=class{constructor(e,t,n){this.variableNames=[`dy`],this.outputShape=[],this.outputShape=t;let[,r,i]=t,[,a,o]=e,s=[n&&a>1?r-1:r,n&&o>1?i-1:i],c=[n&&a>1?a-1:a,n&&o>1?o-1:o],l=s[0]/c[0],u=s[1]/c[1],d=1/l,f=1/u,p=Math.ceil(d)*2+2,m=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${l});
        const float widthScale = float(${u});

        const float invHeightScale = float(${d});
        const float invWidthScale = float(${f});

        const int winHeight = int(${p});
        const int winWidth = int(${m});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${o}) {
              continue;
            }

            float sourceFracRow =
              float(${s[0]}) *
                (float(dyR) / float(${c[0]}));

            float sourceFracCol =
                float(${s[1]}) *
                  (float(dyC) / float(${c[1]}));

            int sourceNearestRow = int(min(
                float(int(${r}) - 1),
                ${n} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${i}) - 1),
                ${n} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}},AG={kernelName:zo,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{images:i,dy:a}=t,{alignCorners:o}=r,s=new kG(a.shape,i.shape,o);return n.runWebGLProgram(s,[a],a.dtype)}},jG=class{constructor(e,t){this.variableNames=[`x`];let n=e.length;if(n>4)throw Error(`WebGL backend: Reverse of rank-${n} tensor is not yet supported`);if(this.outputShape=e,n===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}let r=e.map((n,r)=>t.indexOf(r)!==-1&&e[r]!==1?`${e[r]} - coords[${r}] - 1`:`coords[${r}]`).join(`,`),i=SF(n);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${r}));
      }
    `}},MG=class{constructor(e,t){var n,r,i;this.variableNames=[`x`],this.packedInputs=!0,this.packedOutput=!0;let a=e.length;if(a>4)throw Error(`WebGL backend: Reverse of rank-${a} tensor is not yet supported`);this.outputShape=e;let o=AL(`rc`,a),s=`${o[a-1]} + 1 < ${this.outputShape[a-1]}`,c=`${o[a-2]} + 1 < ${this.outputShape[a-2]}`,l=SF(a);this.userCode=a===1?`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${e[0]} - rc - 1),
            ${e[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${e[0]} - (rc  + 1) - 1),
                ${e[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:`
        void main() {
          ${l} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${function(e){return u(e)}(o.slice())};
          if(${s}){
            result.g = ${n=o.slice(),n[a-1]=`(`+n[a-1]+` + 1)`,u(n)};
          }
          if(${c}) {
            result.b = ${r=o.slice(),r[a-2]=`(`+r[a-2]+` + 1)`,u(r)};
            if(${s}) {
              result.a = ${i=o.slice(),i[a-1]=`(`+i[a-1]+` + 1)`,i[a-2]=`(`+i[a-2]+` + 1)`,u(i)};
            }
          }
          setOutput(result);
        }
    `;function u(n){let r=e.map((r,i)=>function(n,r){return t.indexOf(n)!==-1&&e[n]!==1?`${e[n]} - ${r[n]} - 1`:`${r[n]}`}(i,n));return`getChannel(getX(${r.join(`,`)}), vec2(${r.slice(-2).join(`,`)}))`}}},NG={kernelName:C,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{dims:a}=r,o=i.shape.length,s=V(a,i.shape);if(o===0)return yR({inputs:{x:i},backend:n});let c=A().getBool(`WEBGL_PACK_ARRAY_OPERATIONS`)?new MG(i.shape,s):new jG(i.shape,s);return n.runWebGLProgram(c,[i],i.dtype)}},PG=class{constructor(e,t){this.variableNames=[`Image`],this.outputShape=[],this.customUniforms=[{name:`params`,type:`vec4`}];let n=e[1],r=e[2];this.outputShape=e;let i=``;i=typeof t==`number`?`float outputValue = ${t.toFixed(2)};`:`
        vec3 fill = vec3(${t.join(`,`)});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${i}
          if(coordX >= 0 && coordX < ${r} && coordY >= 0 && coordY < ${n}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}},FG={kernelName:al,backendName:`webgl`,kernelFunc:({inputs:e,attrs:t,backend:n})=>{let{image:r}=e,{radians:i,fillValue:a,center:o}=t,s=new PG(r.shape,a),[c,l]=nt(o,r.shape[1],r.shape[2]),u=[[c,l,Math.sin(i),Math.cos(i)]];return n.runWebGLProgram(s,[r],r.dtype,u)}},IG=AR({opSnippet:`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`}),LG={kernelName:wc,backendName:`webgl`,kernelFunc:IG},RG=AR({opSnippet:`return inversesqrt(x);`,cpuKernelImpl:uL}),zG={kernelName:Sc,backendName:`webgl`,kernelFunc:RG},eK=class{constructor(e,t,n,r,i,a,o=!0,s=!1){this.variableNames=[`updates`,`indices`,`defaultValue`],this.outputShape=a;let c=SF(i.length),l=SF(a.length),u=``;n===1?u=`i`:n===2&&(u=`i, j`);let d=`getIndices(${u})`,f=``;r===1?f=`i`:r===2&&(f=`i, coords[1]`);let p=`getUpdates(${f})`,m=``;s&&(m=`coords[0], coords[1]`);let h=`getDefaultValue(${m})`,g=t>1?`strides[j]`:`strides`;this.userCode=`
        ${c} strides = ${c}(${i});

        void main() {
          ${l} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${d});
              flattenedIndex += index * ${g};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${p};
              found = true;
            }
          }
          setOutput(mix(${h}, sum, float(found)));
        }
      `}},tK=class{constructor(e,t,n,r,i,a,o=!0,s=!1){this.variableNames=[`updates`,`indices`,`defaultValue`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=a;let c=SF(i.length),l=SF(a.length),u=``;n===1?u=`i`:n===2&&(u=`i, j`);let d=`getIndices(${u})`,f=``;r===1?f=`i`:r===2&&(f=`i, coords[1]`);let p=`getUpdates(${f})`,m=``;s&&(m=`coords[0], coords[1]`);let h=`getDefaultValue(${m})`,g=t>1?`strides[j]`:`strides`,_=t>1?`strides[j + 1]`:`strides`;this.userCode=`
        ${c} strides = ${c}(${i});

        void main() {
          ${l} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${d});
              flattenedIndex += index.xz * ${g};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${_};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${p};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${h}, sum, found));
        }
      `}},nK={kernelName:kl,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{indices:i,updates:a}=t,{shape:o}=r,{sliceRank:s,numUpdates:c,sliceSize:l,strides:u,outputSize:d}=It(a,i,o),f=[d/l,l];if(d===0)return n.makeTensorInfo(o,i.dtype);let p=$({inputs:{x:i},backend:n,attrs:{shape:[c,s]}}),m=$({inputs:{x:a},backend:n,attrs:{shape:[c,l]}}),h=n.makeTensorInfo([],`float32`,new Float32Array([0])),g;g=A().getBool(`WEBGL_PACK`)?new tK(c,s,p.shape.length,m.shape.length,u,f):new eK(c,s,p.shape.length,m.shape.length,u,f);let _=n.runWebGLProgram(g,[m,p,h],m.dtype),v=$({inputs:{x:_},backend:n,attrs:{shape:o}});return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(_),n.disposeIntermediateTensorInfo(h),v}},rK=class{constructor(e,t,n,r){this.variableNames=[`sortedSequence`,`values`],this.customUniforms=[{name:`numInputs`,type:`int`}],this.outputShape=[e,n];let i=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,a=A().getNumber(`WEBGL_VERSION`)===2?`while (left < right) {`:i,o=r===`left`?`<`:`<=`;this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${a}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${o} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}},iK={kernelName:Ne,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{sortedSequence:i,values:a}=t,{side:o}=r,s=new rK(i.shape[0],i.shape[1],a.shape[1],o),c=[[i.shape[1]]];return n.runWebGLProgram(s,[i,a],`int32`,c)}},aK=class{constructor(e,t,n){this.variableNames=[`c`,`a`,`b`],this.outputShape=t;let r,i;if(n>4)throw Error(`Where for rank ${n} is not yet supported`);if(n===1)r=i=`resRC`;else{let n=[`resRC.x`,`resRC.y`,`resRC.z`,`resRC.w`],a=[],o=[];for(let r=0;r<t.length;r++)o.push(`${n[r]}`),r<e&&a.push(`${n[r]}`);r=a.join(),i=o.join()}let a=SF(n);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${r});
        if (cVal >= 1.0) {
          setOutput(getA(${i}));
        } else {
          setOutput(getB(${i}));
        }
      }
    `}},oK={kernelName:Da,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{condition:r,t:i,e:a}=t,o=new aK(r.shape.length,i.shape,i.shape.length);return n.runWebGLProgram(o,[r,i,a],Pe(i.dtype,a.dtype))}},sK=AR({opSnippet:`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${Ee};
  float scale = ${Di};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`}),cK={kernelName:Fn,backendName:`webgl`,kernelFunc:sK},lK=AR({opSnippet:kR+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,packedOpSnippet:`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,cpuKernelImpl:fL}),uK={kernelName:nl,backendName:`webgl`,kernelFunc:lK},dK=AR({opSnippet:`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`}),fK={kernelName:Ca,backendName:`webgl`,kernelFunc:dK},pK={kernelName:`Sin`,backendName:`webgl`,kernelFunc:AR({opSnippet:kR+`
  return sin(x);
`,packedOpSnippet:`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${_R}
  return result;
`})},mK=AR({opSnippet:`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`}),hK={kernelName:Ai,backendName:`webgl`,kernelFunc:mK},gK=AR({opSnippet:`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`}),_K={kernelName:es,backendName:`webgl`,kernelFunc:gK},vK={kernelName:ts,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n,attrs:r}=e,{x:a}=t,{blockShape:o,paddings:s}=r;O(a.shape.length<=4,()=>`spaceToBatchND for rank > 4 with a WebGL backend not implemented yet`);let c=o.reduce((e,t)=>e*t),l=[[0,0]];l.push(...s);for(let e=1+o.length;e<a.shape.length;++e)l.push([0,0]);let u=[],d=oG({inputs:{x:a},backend:n,attrs:{paddings:l,constantValue:0}}),f=zc(d.shape,o,c,!1),p=Dc(f.length,o.length,!1),m=i(d.shape,o,c,!1),h=$({inputs:{x:d},backend:n,attrs:{shape:f}}),g=cz({inputs:{x:h},backend:n,attrs:{perm:p}}),_=$({inputs:{x:g},backend:n,attrs:{shape:m}});return u.push(d),u.push(h),u.push(g),u.forEach(e=>n.disposeIntermediateTensorInfo(e)),_}},yK={kernelName:ns,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{indices:r,values:i,denseShape:a,defaultValue:o}=t;if(a.shape.length!==1)throw Error(`Dense shape must be a vector, saw:
         ${a.shape}`);if(r.shape.length!==2)throw Error(`Indices must be a matrix, saw:
         ${r.shape}`);if(i.shape.length!==1)throw Error(`Values must be a vector, saw:
         ${i.shape}`);if(o.shape.length!==0)throw Error(`Default value must be a scalar, saw:
        ${o.shape}`);let s=n.readSync(r.dataId),c=n.readSync(i.dataId),l=n.readSync(a.dataId),u=n.readSync(o.dataId)[0],[d,f,p,m,h]=hL(s,r.shape,r.dtype,c,i.dtype,l,u);return[n.makeTensorInfo(f,r.dtype,d),n.makeTensorInfo([f[0]],i.dtype,p),n.makeTensorInfo([m.length],`bool`,new Uint8Array(m.map(e=>Number(e)))),n.makeTensorInfo([h.length],r.dtype,new Int32Array(h))]}},bK={kernelName:rs,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{inputIndices:r,inputShape:i,newShape:a}=t;if(r.shape.length!==2)throw Error(`Input indices should be a matrix but received shape ${r.shape}`);if(i.shape.length!==1)throw Error(`Input shape should be a vector but received shape ${i.shape}`);if(a.shape.length!==1)throw Error(`Target shape should be a vector but received shape ${a.shape}`);let o=Array.from(n.readSync(i.dataId)),s=n.readSync(r.dataId),c=Array.from(n.readSync(a.dataId)),[l,u,d]=gL(s,r.shape,r.dtype,o,c);return[n.makeTensorInfo(u,r.dtype,l),n.makeTensorInfo([d.length],a.dtype,new Int32Array(d))]}},xK={kernelName:is,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{data:r,indices:i,segmentIds:a}=t;if(r.shape.length<1)throw Error(`Data should be at least 1 dimensional but received scalar`);if(i.shape.length!==1)throw Error(`Indices should be a vector but received shape
              ${i.shape}`);if(a.shape.length!==1)throw Error(`Segment ids should be a vector but received shape
              ${a.shape}`);let o=n.readSync(r.dataId),s=n.readSync(i.dataId),c=n.readSync(a.dataId),[l,u]=_L(o,r.shape,r.dtype,s,c,!0);return n.makeTensorInfo(u,r.dtype,l)}},SK={kernelName:as,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{data:r,indices:i,segmentIds:a}=t;if(r.shape.length<1)throw Error(`Data should be at least 1 dimensional but received scalar`);if(i.shape.length!==1)throw Error(`Indices should be a vector but received shape
             ${i.shape}`);if(a.shape.length!==1)throw Error(`Segment ids should be a vector but received shape
             ${a.shape}`);let o=n.readSync(r.dataId),s=n.readSync(i.dataId),c=n.readSync(a.dataId),[l,u]=_L(o,r.shape,r.dtype,s,c);return n.makeTensorInfo(u,r.dtype,l)}},CK={kernelName:os,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{sparseIndices:i,sparseValues:a,defaultValue:o}=t,{outputShape:s}=r,{sliceRank:c,numUpdates:l,sliceSize:u,strides:d,outputSize:f}=It(a,i,s);if(a.dtype===`string`){let e=dL(n.bufferSync(i),n.bufferSync(a),s,f,u,l,c,d,xc(n.readSync(o.dataId)[0]),!1);return n.makeTensorInfo(s,e.dtype,e.values)}let p=new eK(l,c,i.shape.length,a.shape.length,d,[f,1],!1),m=n.runWebGLProgram(p,[a,i,o],a.dtype),h=$({inputs:{x:m},backend:n,attrs:{shape:s}});return n.disposeIntermediateTensorInfo(m),h}},wK={kernelName:ss,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{numOrSizeSplits:a,axis:o}=r,s=V(o,i.shape)[0],c=Co(i,a,s),l=i.shape.length,u=Array(l).fill(0),d=i.shape.slice();return c.map(e=>{let t=[...d];t[s]=e;let r=vB({inputs:{x:i},backend:n,attrs:{begin:u,size:t}});return u[s]+=e,r})}},TK=`return sqrt(x);`,EK=AR({opSnippet:TK,packedOpSnippet:TK,cpuKernelImpl:vL}),DK={kernelName:cs,backendName:`webgl`,kernelFunc:EK},OK=AR({opSnippet:`return x * x;`}),kK={kernelName:ls,backendName:`webgl`,kernelFunc:OK},AK=`return (a - b) * (a - b);`,jK=jR({opSnippet:AK,packedOpSnippet:AK}),MK={kernelName:us,backendName:`webgl`,kernelFunc:jK},NK={kernelName:ds,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t;if(i.dtype!==`string`)throw Error(`Input must be of datatype string`);let a=n.readSync(i.dataId),o=yL(hl(a),`string`,r);return n.makeTensorInfo(i.shape,`string`,o)}},PK={kernelName:fs,backendName:`webgl`,kernelFunc:function({inputs:e,attrs:t,backend:n}){let{x:r}=e,i=RL+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,a=new LL(r.shape,i);return n.runWebGLProgram(a,[r],r.dtype)}},FK=class{constructor(e,t,n){this.variableNames=[`x`],this.outputShape=n;let r=n.length,i=SF(n.length),a=SF(n.length),o=``;if(r===1)o=`coords * strides + begin`;else{let e=0;o=n.map((t,r)=>(e++,n.length===1?`coords * strides[${r}] + begin[${r}]`:`coords[${e-1}] * strides[${r}] + begin[${r}]`)).join(`,`)}this.userCode=`
      ${i} begin = ${i}(${e});
      ${i} strides = ${i}(${t});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${o}));
      }
    `}},IK={kernelName:ps,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{begin:a,end:o,strides:s,beginMask:c,endMask:l,ellipsisMask:u,newAxisMask:d,shrinkAxisMask:f}=r,{finalShapeSparse:p,finalShape:m,isIdentity:h,sliceDim0:g,isSimpleSlice:_,begin:v,end:y,strides:b}=gt(i.shape,a,o,s,c,l,u,d,f),x;if(h)x=$({inputs:{x:i},backend:n,attrs:{shape:m}});else if(g||_){O(i.shape.length>=1,()=>`Input must have rank at least 1, got: ${i.shape.length}`);let e=pt(v,y,b),t=vB({inputs:{x:i},backend:n,attrs:{begin:v,size:e}});x=$({inputs:{x:t},backend:n,attrs:{shape:m}}),n.disposeIntermediateTensorInfo(t)}else if(n.shouldExecuteOnCPU([i])){let e=n.readSync(i.dataId),t=bL(p,In(i.shape,i.dtype,e),b,v);x=n.makeTensorInfo(m,i.dtype,t.values)}else{let e=new FK(v,b,p);x=n.runWebGLProgram(e,[i],i.dtype)}let S=$({inputs:{x},backend:n,attrs:{shape:m}});return n.disposeIntermediateTensorInfo(x),S}},LK={kernelName:ms,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{separator:i,nGramWidths:a,leftPad:o,rightPad:s,padWidth:c,preserveShortSequences:l}=r,{data:u,dataSplits:d}=t,[f,p]=xL(n.readSync(u.dataId),n.readSync(d.dataId),i,a,o,s,c,l);return[n.makeTensorInfo([f.length],`string`,f),n.makeTensorInfo(d.shape,`int32`,p)]}},RK={kernelName:hs,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{skipEmpty:i}=r,{input:a,delimiter:o}=t;if(a.dtype!==`string`)throw Error(`Input must be of datatype string`);if(a.shape.length!==1)throw Error(`Input must be a vector, got shape: ${a.shape}`);if(o.shape.length!==0)throw Error(`Delimiter must be a scalar, got shape: ${o.shape}`);let[s,c,l]=SL(n.readSync(a.dataId),n.readSync(o.dataId)[0],i),u=c.length;return[n.makeTensorInfo([u,2],`int32`,s),n.makeTensorInfo([u],`string`,c),n.makeTensorInfo([2],`int32`,new Int32Array(l))]}},zK={kernelName:gs,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{numBuckets:i}=r,{input:a}=t;if(a.dtype!==`string`)throw Error(`Input must be of datatype string`);if(i<=0)throw Error(`Number of buckets must be at least 1`);let o=CL(n.readSync(a.dataId),i);return n.makeTensorInfo(a.shape,`int32`,o)}},eq={kernelName:`Tan`,backendName:`webgl`,kernelFunc:AR({opSnippet:`return tan(x);`})},tq=AR({opSnippet:`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`}),nq={kernelName:bs,backendName:`webgl`,kernelFunc:tq},rq={kernelName:xs,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{tensor:i,indices:a,updates:o}=t,{}=r,{sliceRank:s,numUpdates:c,sliceSize:l,strides:u,outputSize:d}=It(o,a,i.shape),f=[d/l,l];if(d===0)return n.makeTensorInfo(i.shape,a.dtype);let p=$({inputs:{x:a},backend:n,attrs:{shape:[c,s]}}),m=$({inputs:{x:o},backend:n,attrs:{shape:[c,l]}}),h=$({inputs:{x:i},backend:n,attrs:{shape:f}}),g=new eK(c,s,p.shape.length,m.shape.length,u,f,!1,!0),_=n.runWebGLProgram(g,[m,p,h],h.dtype),v=$({inputs:{x:_},backend:n,attrs:{shape:i.shape}});return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(h),n.disposeIntermediateTensorInfo(_),v}},iq=class{constructor(e,t){this.variableNames=[`A`];let n=Array(e.length);for(let r=0;r<n.length;r++)n[r]=e[r]*t[r];this.outputShape=n,this.rank=n.length;let r=SF(this.rank),i=function(e){let t=e.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${e[0]})`;let n=[`resRC.x`,`resRC.y`,`resRC.z`,`resRC.w`,`resRC.u`],r=[];for(let t=0;t<e.length;t++)r.push(`imod(${n[t]}, ${e[t]})`);return r.join()}(e);this.userCode=`
      void main() {
        ${r} resRC = getOutputCoords();
        setOutput(getA(${i}));
      }
    `}};function aq(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{reps:a}=r;if(i.dtype===`string`||i.shape.length>5){let e=n.readSync(i.dataId),t=i.dtype===`string`?e.map(e=>xc(e)):e,r=TL(In(i.shape,i.dtype,t),a);return n.makeTensorInfo(r.shape,r.dtype,r.values)}let o=new iq(i.shape,a);return n.runWebGLProgram(o,[i],i.dtype)}var oq={kernelName:Ss,backendName:`webgl`,kernelFunc:aq},sq=class{constructor(e){this.variableNames=[`x`,`indices`],this.customUniforms=[{name:`n`,type:`int`},{name:`firstPass`,type:`int`},{name:`negativeInf`,type:`float`},{name:`dir`,type:`int`},{name:`inc`,type:`int`}],this.outputShape=e,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},cq=class{constructor(e){this.variableNames=[`x`,`indices`],this.customUniforms=[{name:`n`,type:`int`},{name:`firstPass`,type:`int`},{name:`k`,type:`int`}],this.outputShape=e,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function lq(e,t){t!==null&&e.disposeIntermediateTensorInfo(t)}function uq(e){let t=1;for(;t<e;)t*=2;return t}var dq={kernelName:oe,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{k:a,sorted:o}=r,s=A().getNumber(`TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD`),c=A().getNumber(`TOPK_K_CPU_HANDOFF_THRESHOLD`),l=i.shape,u=l[l.length-1];if(n.shouldExecuteOnCPU([i])||u<s||a>c){let[e,t]=EL(n.readSync(i.dataId),l,i.dtype,a,o);return[n.makeTensorInfo(e.shape,e.dtype,e.values),n.makeTensorInfo(t.shape,t.dtype,t.values)]}if(a===0)return l[l.length-1]=0,[n.makeTensorInfo(l,i.dtype,[]),n.makeTensorInfo(l,`int32`,[])];if(u===1)return[i,AH({attrs:{shape:l,dtype:`int32`,value:0},backend:n})];let d=n.texData.get(i.dataId),f=d!==null&&d.isPacked,p=f?n.unpackTensor(i):i,m=L(l)/u,h=$({inputs:{x:p},attrs:{shape:[m,u]},backend:n});f&&lq(n,p);let g=uq(a),_=uq(u),v=null,y=()=>v===null?[h,h]:[h,v],b=(e,t,r)=>{let i=y(),a=new sq(r),o=[[u],[+(v===null)],[-1/0],[e],[t]],s=v;v=n.runWebGLProgram(a,i,`int32`,o),lq(n,s)};for(let e=1;e<g;e*=2){let t=e*2;for(let n=e;n>=1;n/=2)b(t,n,[m,_])}for(let e=_;e>g;e/=2){let t=y(),r=new cq([m,e/2]),i=[[u],[+(v===null)],[g]],a=v;v=n.runWebGLProgram(r,t,`int32`,i),lq(n,a);let o=g/2,s=o*2;for(let e=o;e>=1;e/=2)b(s,e,v.shape)}let x=v;v=vB({inputs:{x:v},backend:n,attrs:{begin:0,size:[m,a]}}),lq(n,x);let S=lU({inputs:{x:h,indices:v},backend:n,attrs:{axis:1,batchDims:1}});lq(n,h);let C=l.slice(0,-1);C.push(a),x=v,v=$({inputs:{x:v},attrs:{shape:C},backend:n}),lq(n,x);let w=S;return S=$({inputs:{x:S},attrs:{shape:C},backend:n}),lq(n,w),[S,v]}},fq=class{constructor(e,t,n,r,i,a){this.variableNames=[`Image`,`Transforms`],this.outputShape=a;let o=n===`nearest`?1:2,s;switch(r){case`constant`:s=1;break;case`reflect`:s=2;break;case`wrap`:s=3;break;case`nearest`:s=4;break;default:s=1}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${s} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${s} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${s} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${e} && 0 <= coordX && coordX < ${t}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${i});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${i});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${t}));
                float mapY = mapCoord(inY, float(${e}));

                if (${o} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}},pq={kernelName:ws,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{image:i,transforms:a}=t,{interpolation:o,fillMode:s,fillValue:c,outputShape:l}=r,[u,d,f,p]=i.shape,[m,h]=l??[d,f],g=new fq(d,f,o,s,c,[u,m,h,p]);return n.runWebGLProgram(g,[i,a],`float32`)}},mq={kernelName:be,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,attrs:n,backend:r}=e,{axis:i}=n,{x:a}=t;xP(a,`unique`),console.warn(`WARNING: `,`UI might be locked temporarily as data is being downloaded`);let{outputValues:o,outputShape:s,indices:c}=OL(r.readSync(a.dataId),i,a.shape,a.dtype);return[r.makeTensorInfo(s,a.dtype,o),r.makeTensorInfo([c.length],`int32`,c)]}},hq={kernelName:pe,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{value:i}=t,{axis:a}=r;a<0&&(a+=i.shape.length);let o=i,s=o.shape.length,c=i.shape[a],l=Array(s-1),u=0;for(let e=0;e<s;e++)e!==a&&(l[u++]=o.shape[e]);let d=[],f=Array(s).fill(0),p=o.shape.slice();p[a]=1;let m=Array(c);for(let e=0;e<m.length;e++){f[a]=e;let t=vB({inputs:{x:o},backend:n,attrs:{begin:f,size:p}}),r=$({inputs:{x:t},backend:n,attrs:{shape:l}});m[e]=r,d.push(t)}return d.forEach(e=>n.disposeIntermediateTensorInfo(e)),m}},gq=class{constructor(e,t){this.variableNames=[`x`,`segmentIds`];let n=e.windowSize,r=e.batchSize,i=e.inSize,a=e.numSegments,o=a*Math.ceil(i/n);this.outputShape=[r,o];let s=Math.floor(n/4)*4,c=n%4,l=`
        sumValue += dot(values, segFilter);
    `,u=``;i%n>0&&(u=`
        if (inIdx < 0 || inIdx >= ${i}) {
          return initializationValue;
        }
      `);let d=``;i%n>0&&(d=`
        if (inIdx < 0 || inIdx >= ${i}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = 0.0;

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${n}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${s}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${l}
        }

        int inIdx = inOffset + ${s};
        if (${c===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${l}
        } else if (${c===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${l}
        } else if (${c===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${l}
        }
        setOutput(sumValue);
      }
    `}},_q=[dz,pz,hz,_z,yz,Cz,wz,Tz,jz,Mz,Pz,Iz,Rz,eB,nB,aB,oB,lB,uB,dB,mB,bB,xB,SB,CB,kB,MB,FB,SR,RB,oV,mV,yV,xV,SV,CV,wV,TV,DV,kV,FV,IV,LV,zV,nH,aH,oH,cH,uH,dH,fH,hH,_H,vH,bH,SH,TH,OH,jH,NH,IH,RH,tU,iU,aU,sU,uU,fU,mU,bR,hU,rV,_U,yU,xU,TR,CU,TU,EU,DU,kU,jU,NU,FU,RU,eW,nW,iW,aW,oW,lW,uW,dW,fW,pW,hW,vW,yW,OW,RR,AW,MW,PW,IW,TB,RW,nG,rG,sG,cG,OR,lG,uG,dG,fG,mG,DB,SW,gG,vG,bG,zR,CG,TG,OG,AG,NG,FG,LG,zG,nK,iK,oK,cK,uK,fK,pK,hK,yB,DW,_K,vK,yK,bK,xK,SK,CK,wK,DK,kK,MK,NK,PK,IK,LK,RK,zK,TW,sz,eq,nq,rq,oq,dq,pq,lz,mq,hq,{kernelName:Os,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,segmentIds:a}=t,{numSegments:o}=r,s=i.shape.length,c=[],l=0,u=on([l],s),d=i;u!=null&&(d=cz({inputs:{x:i},backend:n,attrs:{perm:u}}),c.push(d),l=sn(1,s)[0]);let f=Cl(d.shape,l,o),p=L([d.shape[l]]),m=$({inputs:{x:d},backend:n,attrs:{shape:[-1,p]}});c.push(m);let h=Ei(i.dtype),g=(e,t,r,i,a)=>{let o=e.shape[0],s=e.shape[1],l=Aa(s,a),u=new gq({windowSize:l,inSize:s,batchSize:o,numSegments:a},t),d=n.compileAndRun(u,[e,r],i);if(c.push(d),d.shape[1]===a)return d;let f=pG({backend:n,attrs:{start:0,stop:a,step:1,dtype:`float32`}}),p=aq({inputs:{x:f},backend:n,attrs:{reps:[s/l]}});return c.push(f),c.push(p),g(d,t,p,i,a)},_=$({inputs:{x:g(m,`unsortedSegmentSum`,a,h,o)},backend:n,attrs:{shape:f}}),v=_;if(u!=null){c.push(_);let e=cn(u);v=cz({inputs:{x:v},backend:n,attrs:{perm:e}})}return c.forEach(e=>n.disposeIntermediateTensorInfo(e)),v}},eG];for(let e of _q)ui(e);var vq={"tfjs-core":R1,"tfjs-backend-cpu":TD,"tfjs-backend-webgl":fR,"tfjs-data":xD,"tfjs-layers":lb,"tfjs-converter":LT,tfjs:`4.22.0`};export{mi as Abs,hi as Acos,gi as Acosh,xe as AdadeltaOptimizer,Tt as AdagradOptimizer,wt as AdamOptimizer,se as AdamaxOptimizer,_i as Add,vi as AddN,yi as All,bi as Any,xi as ArgMax,Si as ArgMin,ne as Asin,wi as Asinh,Ti as Atan,ge as Atan2,le as Atanh,Oi as AvgPool,ki as AvgPool3D,p as AvgPool3DGrad,ji as AvgPoolGrad,Mi as BatchMatMul,Ni as BatchToSpaceND,Pi as Bincount,we as BitwiseAnd,Ii as BroadcastArgs,Li as BroadcastTo,PS as Callback,u6 as CallbackList,Ri as Cast,zi as Ceil,x as ClipByValue,Sr as Complex,ze as ComplexAbs,As as Concat,Ar as Conv2D,je as Conv2DBackpropFilter,Ct as Conv2DBackpropInput,Su as Conv3D,sc as Conv3DBackpropFilterV2,Cs as Conv3DBackpropInputV2,Lr as Cos,tl as Cosh,Dn as CropAndResize,a as Cumprod,ea as Cumsum,p6 as CustomCallback,_c as DataStorage,ta as DenseBincount,na as DepthToSpace,ra as DepthwiseConv2dNative,ia as DepthwiseConv2dNativeBackpropFilter,aa as DepthwiseConv2dNativeBackpropInput,oa as Diag,sa as Dilation2D,ca as Dilation2DBackpropFilter,la as Dilation2DBackpropInput,ua as Draw,Ms as ENV,LS as EarlyStopping,da as Einsum,fa as Elu,pa as EluGrad,Ns as Environment,ma as Equal,ha as Erf,ga as Exp,_a as ExpandDims,va as Expm1,ya as FFT,ba as Fill,xa as FlipLeftRight,Sa as Floor,te as FloorDiv,wa as FromPixels,Ta as FusedBatchNorm,he as FusedConv2D,ce as FusedDepthwiseConv2D,yI as GPGPUContext,Oa as GatherNd,ka as GatherV2,PT as GraphModel,f as Greater,ja as GreaterEqual,f6 as History,Ma as IFFT,Na as Identity,Pa as Imag,t3 as InputSpec,Ce as IsFinite,Ia as IsInf,La as IsNan,vc as KernelBackend,Ra as LRN,za as LRNGrad,R4 as LayerVariable,Pb as LayersModel,b as LeakyRelu,fl as Less,Re as LessEqual,rl as LinSpace,Do as Log,Ae as Log1p,Lc as LogSoftmax,De as LogicalAnd,il as LogicalNot,kc as LogicalOr,Mc as LogicalXor,Tc as LowerBound,wD as MathBackendCPU,dR as MathBackendWebGL,En as MatrixBandPart,r as Max,eo as MaxPool,to as MaxPool3D,no as MaxPool3DGrad,ro as MaxPoolGrad,io as MaxPoolWithArgmax,ao as Maximum,oo as Mean,so as Min,co as Minimum,lo as MirrorPad,uo as Mod,xt as MomentumOptimizer,ld as Multinomial,fo as Multiply,po as Neg,mo as NonMaxSuppressionV3,ho as NonMaxSuppressionV4,go as NonMaxSuppressionV5,_o as NotEqual,kr as OP_SCOPE_SUFFIX,vo as OneHot,yo as OnesLike,me as Optimizer,z1 as OptimizerConstructors,bo as Pack,xo as PadV2,So as Pool,ie as Pow,wo as Prelu,To as Prod,bt as RMSPropOptimizer,bx as RNN,ve as RaggedGather,de as RaggedRange,Oo as RaggedTensorToTensor,ko as Range,Rc as Rank,h as Real,jo as RealDiv,Mo as Reciprocal,m_ as Reduction,No as Relu,Po as Relu6,Fo as Reshape,Io as ResizeBilinear,Lo as ResizeBilinearGrad,Ro as ResizeNearestNeighbor,zo as ResizeNearestNeighborGrad,C as Reverse,al as RotateWithOffset,wc as Round,Sc as Rsqrt,St as SGDOptimizer,kl as ScatterNd,Ne as SearchSorted,Da as Select,Fn as Selu,zb as Sequential,nl as Sigmoid,Ca as Sign,Dl as Sin,Ai as Sinh,kn as Slice,s as Softmax,es as Softplus,ts as SpaceToBatchND,ns as SparseFillEmptyRows,rs as SparseReshape,is as SparseSegmentMean,as as SparseSegmentSum,os as SparseToDense,ss as SplitV,cs as Sqrt,ls as Square,us as SquaredDifference,ds as StaticRegexReplace,fs as Step,ps as StridedSlice,ms as StringNGrams,hs as StringSplit,gs as StringToHashBucketFast,_s as Sub,vs as Sum,n3 as SymbolicTensor,ys as Tan,bs as Tanh,Et as Tensor,Ol as TensorBuffer,xs as TensorScatterUpdate,Ss as Tile,oe as TopK,ws as Transform,Ts as Transpose,be as Unique,pe as Unpack,Os as UnsortedSegmentSum,ks as UpperBound,el as Variable,_ as ZerosLike,js as _FusedMatMul,On as abs,yd as acos,bd as acosh,k as add,xd as addN,Sd as all,Cd as any,wd as argMax,Td as argMin,Ed as asin,Dd as asinh,Od as atan,kd as atan2,Ad as atanh,jd as avgPool,Md as avgPool3d,rr as backend,Pc as backend_util,Id as basicLSTMCell,Rd as batchNorm,zd as batchNorm2d,ef as batchNorm3d,tf as batchNorm4d,Ld as batchToSpaceND,nf as bincount,rf as bitwiseAnd,_g as booleanMaskAsync,af as broadcastArgs,Au as broadcastTo,fn as broadcast_util,k1 as browser,In as buffer,RS as callbacks,E as cast,of as ceil,sf as clipByValue,Pn as clone,Or as complex,Nd as concat,cf as concat1d,lf as concat2d,uf as concat3d,df as concat4d,T3 as constraints,pf as conv1d,ff as conv2d,hf as conv2dTranspose,gf as conv3d,vf as conv3dTranspose,ai as copyRegisteredKernels,yf as cos,bf as cosh,wg as cosineWindow,xf as cumprod,Sf as cumsum,Ie as customGrad,SD as data,Cf as denseBincount,ir as deprecationWarn,wf as depthToSpace,Tf as depthwiseConv2d,iC as deregisterOp,Pr as device_util,Ef as diag,Df as dilation2d,ar as disableDeprecationWarnings,or as dispose,sr as disposeVariables,m as div,Af as divNoNan,jf as dot,Sg as dropout,Mf as einsum,ln as elu,cr as enableDebugMode,lr as enableProdMode,Cg as enclosingPowerOfTwo,ur as engine,Nf as ensureShape,A as env,Of as equal,Pf as erf,zf as euclideanNorm,ep as exp,tp as expandDims,np as expm1,ip as eye,jh as fft,hn as fill,dr as findBackend,fr as findBackendFactory,ap as floor,jn as floorDiv,pR as forceHalfFloat,Mg as fused,op as gather,xg as gatherND,vt as gather_util,pr as getBackend,oi as getGradient,si as getKernel,ci as getKernelsForBackend,IF as gpgpu_util,_n as grad,yc as grads,sp as greater,cp as greaterEqual,Mh as ifft,lp as imag,F_ as image,Tg as inTopKAsync,A3 as initializers,n8 as input,E1 as io,Nh as irfft,up as isFinite,dp as isInf,fp as isNaN,mr as keep,r0 as kernel_impls,h7 as layers,Fi as leakyRelu,pp as less,mp as lessEqual,I_ as linalg,hp as linspace,FT as loadGraphModel,IT as loadGraphModelSync,Lb as loadLayersModel,gp as localResponseNormalization,_p as log,vp as log1p,xp as logSigmoid,Sp as logSoftmax,Cp as logSumExp,wp as logicalAnd,Tp as logicalNot,Ep as logicalOr,Dp as logicalXor,L_ as losses,Ap as lowerBound,W as matMul,O1 as math,Ff as max,jp as maxPool,Mp as maxPool3d,Np as maxPoolWithArgmax,yl as maximum,Pp as mean,hr as memory,Ip as meshgrid,fS as metrics,If as min,Lp as minimum,Rp as mirrorPad,zp as mod,e8 as model,kS as models,em as moments,vg as movingAverage,B as mul,tm as multiRNNCell,nm as multinomial,yp as neg,n0 as nextFrame,Rf as norm,rm as notEqual,im as oneHot,Fp as ones,am as onesLike,g as op,om as outerProduct,sm as pad,cm as pad1d,lm as pad2d,um as pad3d,dm as pad4d,pm as pool,nn as pow,Mu as prelu,Nn as print,mm as prod,gr as profile,hm as raggedGather,gm as raggedRange,_m as raggedTensorToTensor,vm as rand,ah as randomGamma,oh as randomNormal,sh as randomStandardNormal,ch as randomUniform,lh as randomUniformInt,uh as range,_r as ready,dh as real,fh as reciprocal,vr as registerBackend,r8 as registerCallbackConstructor,li as registerGradient,ui as registerKernel,nC as registerOp,AS as regularizers,Dr as relu,ee as relu6,yr as removeBackend,I as reshape,ph as reverse,mh as reverse1d,hh as reverse2d,gh as reverse3d,_h as reverse4d,Fh as rfft,vh as round,yh as rsqrt,H as scalar,yg as scatterND,Lt as scatter_util,kp as searchSorted,bh as selu,xh as separableConv2d,t8 as sequential,jt as serialization,br as setBackend,xr as setPlatform,tN as setWebGLContext,Sh as setdiff1dAsync,ud as shared,gn as sigmoid,Ch as sign,P_ as signal,wh as sin,Th as sinh,Pd as slice,Eh as slice1d,Dh as slice2d,Oh as slice3d,kh as slice4d,_t as slice_util,Ah as softmax,bp as softplus,fm as spaceToBatchND,R_ as sparse,bg as sparseToDense,N_ as spectral,Ph as split,en as sqrt,u as square,Ih as squaredDifference,Lh as squeeze,Rh as stack,zt as step,zh as stridedSlice,z_ as string,P as sub,j as sum,Ei as sumOutType,eg as tan,Fd as tanh,ye as tensor,tg as tensor1d,ng as tensor2d,rg as tensor3d,ig as tensor4d,ag as tensor5d,og as tensor6d,sg as tensorScatterUpdate,At as tensor_util,Dm as test_util,M as tidy,rp as tile,ae as time,cg as topk,e0 as train,G as transpose,lg as truncatedNormal,ug as unique,di as unregisterGradient,fi as unregisterKernel,dg as unsortedSegmentSum,fg as unstack,Pe as upcastType,pg as upperBound,ii as util,wl as valueAndGrad,Ds as valueAndGrads,mg as variable,Es as variableGrads,vq as version,LT as version_converter,R1 as version_core,TD as version_cpu,lb as version_layers,fR as version_webgl,mR as webgl,uN as webgl_util,kf as where,gg as whereAsync,Ru as zeros,un as zerosLike};