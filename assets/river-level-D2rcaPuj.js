import{M as ye,C as ge,a as Ee,W as lt,H as qe,S as Ce,U as Yr,V as X,P as Ga,b as Ot,F as ct,B as na,s as Ke,c as Ae,d as Z,D as Zr,N as Lt,R as it,L as Te,e as Ha,f as ut,g as Jr,h as Bt,i as Re,j as pe,k as tt,l as Se,I as _e,m as Qr,Q as zt,n as Ir,o as aa,p as sa,q as ia,r as Ro,t as br,u as Wa,v as pn,A as ca,w as Gt,x as wr,y as la,z as er,E as or,G as rr,O as Fe,J as vo,K as xo,T as Vr,X as St,Y as Xe,Z as ro,_ as Oa,$ as jr,a0 as ua,a1 as qa,a2 as Zo,a3 as gt,a4 as Et,a5 as Xt,a6 as Xa,a7 as $a,a8 as fa,a9 as pt,aa as Ka,ab as en,ac as oo,ad as Ya,ae as Za,af as Ja,ag as nr,ah as Qa,ai as es,aj as Rr,ak as ts,al as Xo,am as os,an as rs,ao as ns,ap as as,aq as ss,ar as tn,as as is,at as cs,au as ls,av as us,aw as fs,ax as ds,ay as da,az as mn,aA as gn,aB as vn,aC as xn,aD as yn,aE as Mr,aF as hs,aG as on,aH as Sr,aI as cr,aJ as zr,aK as ps,aL as ms,aM as yo,aN as rn,aO as gs,aP as Gr,aQ as vs,aR as xs,aS as ar,aT as Po,aU as ha,aV as ys,aW as bs,aX as ws,aY as Ms,aZ as bn,a_ as wn,a$ as Ss,b0 as pa,b1 as ma,b2 as Fr,b3 as zs,b4 as ks,b5 as Ts,b6 as As,b7 as _s}from"./index-O7pzqTn-.js";class tr extends ye{constructor(e,o={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const r=this,s=o.color!==void 0?new ge(o.color):new ge(8355711),t=o.textureWidth||512,a=o.textureHeight||512,l=o.clipBias||0,i=o.shader||tr.ReflectorShader,c=o.multisample!==void 0?o.multisample:4,f=new Ga,u=new X,d=new X,h=new X,p=new Ee,m=new X(0,0,-1),g=new Ot,v=new X,y=new X,x=new Ot,w=new Ee,b=new lt(t,a,{samples:c,type:qe}),M=new Ce({name:i.name!==void 0?i.name:"unspecified",uniforms:Yr.clone(i.uniforms),fragmentShader:i.fragmentShader,vertexShader:i.vertexShader});M.uniforms.tDiffuse.value=b.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=w,this.material=M,this.onBeforeRender=function(z,S,k){const A=this.getReflectionCamera(k);if(d.setFromMatrixPosition(r.matrixWorld),h.setFromMatrixPosition(k.matrixWorld),p.extractRotation(r.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),v.subVectors(d,h),v.dot(u)>0===!0&&this.forceUpdate===!1)return;v.reflect(u).negate(),v.add(d),p.extractRotation(k.matrixWorld),m.set(0,0,-1),m.applyMatrix4(p),m.add(h),y.subVectors(d,m),y.reflect(u).negate(),y.add(d),A.position.copy(v),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(y),A.far=k.far,A.updateMatrixWorld(),A.projectionMatrix.copy(k.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(A.projectionMatrix),w.multiply(A.matrixWorldInverse),w.multiply(r.matrixWorld),f.setFromNormalAndCoplanarPoint(u,d),f.applyMatrix4(A.matrixWorldInverse),g.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const C=A.projectionMatrix;A.isOrthographicCamera?(x.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],x.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],x.z=-k.far,x.w=1):(x.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],x.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],x.z=-1,x.w=(1+C.elements[10])/C.elements[14]),g.multiplyScalar(2/g.dot(x)),C.elements[2]=g.x,C.elements[6]=g.y,A.isOrthographicCamera?(C.elements[10]=g.z-l,C.elements[14]=g.w-1):(C.elements[10]=g.z+1-l,C.elements[14]=g.w),r.visible=!1;const D=z.getRenderTarget(),F=z.xr.enabled,U=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(b),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(S,A),z.xr.enabled=F,z.shadowMap.autoUpdate=U,z.setRenderTarget(D);const T=k.viewport;T!==void 0&&z.state.viewport(T),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),r.material.dispose()},this.getReflectionCamera=function(z){let S=this._reflectionCameras.get(z);return S===void 0&&(S=z.clone(),this._reflectionCameras.set(z,S)),S}}}tr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function zo(n,e,o,r){const s=new Zr(n,...e);return s.format=o,s.minFilter=s.magFilter=r,s.unpackAlignment=1,s.generateMipmaps=!1,s.needsUpdate=!0,s}function Cs(){const o=new Uint8Array(442368);let r=49737;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<88;a++){const l=s()*96,i=s()*96,c=1.35+2.65*s(),f=s()*Math.PI*2,u=s()*Math.PI*2,d=1.8+4.5*s();for(let h=0;h<48;h++){const p=h*2*Math.PI/48,m=l+d*Math.sin(p+f)+1.5*Math.sin(3*p+u),g=i+d*Math.cos(2*p+u)+1.75*Math.sin(p+f),v=c*(.83+.25*Math.sin(2*p+f)+.18*Math.sin(5*p+u)),y=Math.ceil(v+1);for(let x=Math.floor(g)-y;x<=g+y;x++)for(let w=Math.floor(m)-y;w<=m+y;w++){const b=Math.hypot(w-m,x-g)/Math.max(.6,v);if(b>=1.18)continue;const M=(h*96+(x+96)%96)*96+(w+96)%96,z=1-Z.smoothstep(b,.28,1.18);o[M]=Math.min(255,o[M]+Math.round(z*245))}}}const t=zo(o,[96,96,48],Jr,Te);return t.wrapS=t.wrapT=t.wrapR=ut,t.generateMipmaps=!0,t.minFilter=Bt,t}function Rs(){const e=new Uint8Array(131072);let o=6703041;for(let s=0;s<e.length;s++)o=Math.imul(o,1664525)+1013904223>>>0,e[s]=o>>>24;const r=zo(e,[32,32,32],it,Te);return r.wrapS=r.wrapT=r.wrapR=ut,r}async function Fs(){const e=await new ct().setResponseType("arraybuffer").loadAsync("./gorge/tributary/liquid.bin"),o=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(o).arrayBuffer()),s=new DataView(r.buffer),t=new TextDecoder;if(t.decode(r.subarray(0,4))!=="FLP1")throw new Error("Unknown tributary liquid format");const a=s.getUint32(4,!0),l=JSON.parse(t.decode(r.subarray(8,8+a))),i=l.lookup.map(p=>p/l.brick),c=i.reduce((p,m)=>p*m,4);let f=8+a;const u=zo(r.subarray(f,f+c),i,it,Lt);f+=c;let d;if(l.flowSize){const p=l.flowSize.reduce((m,g)=>m*g,4);d=zo(r.subarray(f,f+p),l.flowSize,it,Te),f+=p}else d=zo(new Uint8Array([164,87,128,64]),[1,1,1],it,Te);const h=[];for(let p=0;p<l.frames;p++){const m=s.getUint32(f,!0),g=s.getUint32(f+4,!0);f+=8;const v=new Uint32Array(r.slice(f,f+8*m).buffer);f+=8*m,h.push({spans:v,data:r.subarray(f,f+2*g)}),f+=2*g}if(f!==r.length)throw new Error("Incomplete tributary liquid bake");return{info:l,lookup:u,flow:d,frames:h}}function Ds(n){const e=n.vertices.map(i=>new X(...i)),o=e.reduce((i,c)=>i.add(c),new X).divideScalar(e.length),r=new X,s=new X,t=new X,a=n.indices.slice();for(let i=0;i<a.length;i+=3){const c=e[a[i]],f=e[a[i+1]],u=e[a[i+2]];s.subVectors(f,c).cross(r.subVectors(u,c)),s.dot(t.subVectors(c,o))<0&&([a[i+1],a[i+2]]=[a[i+2],a[i+1]])}const l=new Re;return l.setAttribute("position",new pe(n.vertices.flat(),3)),l.setIndex(a),l.computeBoundingSphere(),l}const Ps=`
  precision highp float;
  precision highp sampler3D;
  uniform sampler3D lookup,fieldA,fieldB,velocityField,jetSections,turbulence;
  uniform sampler2D scenery,depthMap,cover;
  uniform highp sampler2DShadow sunShadow;
  uniform highp sampler2DArray detail;
  uniform samplerCube environment;
  uniform vec3 origin,extent,tileCount,sun,skyLight,sunLight;
  uniform float brick,voxel,between,time,bufferHeight,mirrorView;
  uniform vec2 clipRange;
  uniform mat4 projectionMatrix,shadowMatrix;
  varying vec3 exitPoint;
  varying vec4 clip;

  vec4 tileAt(vec3 q){
    if(any(lessThan(q,vec3(0.)))||any(greaterThanEqual(q,extent/voxel)))return vec4(0.);
    return texelFetch(lookup,ivec3(floor(q/brick)),0);
  }
  vec2 sampleTile(vec3 q,vec4 tile){
    vec3 at=(floor(tile.rgb*255.+.5)*(brick+2.)+mod(q,brick)+1.)/(tileCount*(brick+2.));
    return mix(texture(fieldA,at).rg,texture(fieldB,at).rg,between)*vec2(1.8,1.3);
  }
  vec4 sillAt(float x){
    return x< -11.?vec4(-13.12,2.74,1.36,1.37):x< -8.4?vec4(-9.84,1.22,1.11,.72):vec4(-7.55,.43,.95,.32);
  }
  float dispersedAir(vec3 p){
    vec4 lip=sillAt(p.x);
    float drop=lip.y-p.y;
    if(drop<.045||drop>lip.w+.04)return 0.;
    float age=sqrt(2.*drop/9.81);
    float along=p.x-(lip.x+lip.z*age);
    float across=p.z-(-9.15+.32*sin((p.x+12.)*.85)+.18*sin((p.x+12.)*1.72));
    if(abs(along)>.58||abs(across)>.74)return 0.;
    // Divergence below the lip: a droplet with a small lateral velocity
    // reaches farther from the core as its time in flight increases.
    float descent=clamp(drop/lip.w,0.,1.);
    float width=1.+.69*descent;
    vec4 eddy=textureLod(turbulence,vec3(p.xz*22.,(time-age)*17.)/32.,0.);
    vec3 donor=p;
    donor.x-=along*(1.-1./(1.+.38*descent))+.030*descent;
    donor.z-=across*(1.-1./width);
    donor.xz+=(eddy.xy-.5)*(.038*descent);
    vec3 q=(donor-origin)/voxel;vec4 tile=tileAt(q);
    if(tile.a<.5)return 0.;
    vec2 source=sampleTile(q,tile);
    float descentSpeed=(.5-textureLod(velocityField,(donor-origin)/extent,0.).y)*12.;
    float airborne=smoothstep(.80,2.65,descentSpeed)*smoothstep(.005,.14,lip.w-drop);
    float packets=smoothstep(.18,.80,eddy.w*.64+eddy.z*.36);
    return min(1.,source.r)*(.20+.80*packets)*descent*airborne/(width*width);
  }
  // Launch coordinates stay fixed to the ledge; each cross section reaches a
  // lower height after its gravitational flight time. The two charts have
  // different scales and directions to avoid repeated parallel striations.
  vec2 freeJet(vec3 p,float footprint){
    vec4 flow=texture(velocityField,(p-origin)/extent);
    vec3 velocity=(flow.xyz-.5)*vec3(8.,12.,8.);
    float fall=smoothstep(.50,2.4,-velocity.y);
    if(fall<.005)return vec2(1.,0.);
    vec3 lip=sillAt(p.x).xyz;
    float lipHeight=lip.y+.034*sin(15.2*p.z+1.6*p.x)+.022*sin(27.1*p.z);
    float age=sqrt(2.*max(0.,lipHeight+.028-p.y)/9.81);
    fall*=smoothstep(.02,.22,age);
    float release=time-age;
    vec2 crossSection=vec2(p.z,p.x-lip.x-lip.z*age);
    crossSection+=age*vec2(.026*sin(13.*p.z+3.13*release)+.016*sin(29.*p.x-5.7*release),
      .023*sin(12.*p.z-4.61*release));
    float descent=smoothstep(.045,.41,age);
    vec4 eddy=textureLod(turbulence,vec3(crossSection*17.,release*12.)/32.,0.);
    vec4 neck=textureLod(turbulence,vec3(crossSection*47.,release*27.)/32.,0.);
    crossSection+=(eddy.xy-.5)*mix(.008,.071,descent)+(neck.xy-.5)*(.024*descent);
    float lod=max(0.,log2(max(.001,footprint)*560.));
    vec3 uvw=vec3(crossSection/.172,release*.61);
    float threads=textureLod(jetSections,uvw,lod).r;
    vec2 skew=mat2(.83,.55,-.55,.83)*crossSection;
    float splinters=textureLod(jetSections,vec3(skew/.113,release*.93+.37),lod+.35).r;
    float pinch=mix(1.,smoothstep(.34,.75,neck.z*.64+eddy.z*.36),descent);
    float ligament=clamp(threads*pinch+.59*splinters*mix(.28,1.,neck.w),0.,1.);
    float bubbles=smoothstep(.24,.76,eddy.w*.36+neck.w*.64);
    return vec2(mix(1.,.008+2.7*ligament,fall),fall*(.22+.78*bubbles));
  }
  float density(vec3 p,float footprint){
    vec3 q=(p-origin)/voxel;vec4 tile=tileAt(q);
    return tile.a<.5?0.:sampleTile(q,tile).r*freeJet(p,footprint).x;
  }
  float eyeDepth(vec2 uv){
    float z=texture2D(depthMap,uv).r,n=clipRange.x,f=clipRange.y;
    return n*f/(f-z*(f-n));
  }
  vec3 microBubbles(vec3 hit,vec3 N,float footprint){
    // Microscale bubbles ride the local interface. The measured detail only
    // modulates light after the actual air column has been integrated.
    float wall=1.-smoothstep(.29,.82,abs(N.y));
    vec2 pool=vec2(hit.z*2.8+hit.x*.47,hit.x*1.65-time*.82);
    vec2 jet=vec2(hit.z*2.8+hit.x*.47,-hit.y*1.65-time*2.68);
    float f=mod(time*15.+dot(hit,vec3(.69,.18,1.2)),56.);
    float lod=max(0.,log2(max(1.,footprint*520.)));
    vec3 a=mix(textureLod(detail,vec3(pool,floor(f)),lod).rgb,
               textureLod(detail,vec3(pool,mod(floor(f)+1.,56.)),lod).rgb,fract(f));
    vec3 b=mix(textureLod(detail,vec3(jet,floor(f)),lod).rgb,
               textureLod(detail,vec3(jet,mod(floor(f)+1.,56.)),lod).rgb,fract(f));
    return mix(a,b,wall);
  }
  void main(){
    vec2 uv=clip.xy/clip.w*.5+.5;
    vec3 ray=normalize(exitPoint-cameraPosition);
    vec3 safeRay=sign(ray+1e-10)*max(abs(ray),vec3(1e-6)),inv=1./safeRay;
    vec3 lowerFace=(origin-cameraPosition)*inv,upperFace=(origin+extent-cameraPosition)*inv;
    vec3 nearSide=min(lowerFace,upperFace);
    float t=max(0.,max(nearSide.x,max(nearSide.y,nearSide.z)));
    float cosCamera=max(.01,-(viewMatrix*vec4(ray,0.)).z);
    float end=length(exitPoint-cameraPosition);
    if(mirrorView<.5)end=min(end,eyeDepth(uv)/cosCamera+.002);
    float water=0.,air=0.,interfaces=0.,first=-1.,massPeak=0.,previous=t;
    float sprayColumn=0.,firstSpray=-1.;
    float pixelAngle=2./(max(1.,bufferHeight)*projectionMatrix[1][1]);
    for(int n=0;n<300;n++){
      if(t>=end||air>.28||water>1.1)break;
      vec3 p=cameraPosition+t*ray,q=(p-origin)/voxel;
      vec4 tile=tileAt(q);
      float spray=dispersedAir(p);
      if(tile.a<.5&&spray<.008){
        vec3 block=mod(q,brick),stepTo=mix(-block,brick-block,step(vec3(0.),ray))*inv*voxel;
        previous=t;t+=max(.001,min(stepTo.x,min(stepTo.y,stepTo.z)))+.0001;
        continue;
      }
      vec2 fluid=tile.a<.5?vec2(0.):sampleTile(q,tile);
      float footprint=t*pixelAngle;
      vec2 jet=fluid.r>.018?freeJet(p,footprint):vec2(1.,0.);
      float stride=voxel*(fluid.r>.025?mix(.65,.19,jet.y):1.14);
      fluid*=jet.x;
      float ds=min(stride,end-t);
      sprayColumn+=ds*spray;
      if(firstSpray<0.&&spray>.015)firstSpray=t;
      if(first<0.&&fluid.r>.115){
        float lo=previous,hi=t;
        for(int k=0;k<5;k++){
          float mid=.5*(lo+hi);
          if(density(cameraPosition+mid*ray,footprint)>.115)hi=mid;else lo=mid;
        }
        first=.5*(lo+hi);
      }
      water+=ds*fluid.r;air+=ds*fluid.g;
      interfaces+=ds*min(fluid.r,1.)*jet.y;massPeak=max(massPeak,fluid.r);
      previous=t;t+=stride;
    }
    bool onlySpray=first<0.||water<.0012;
    if(onlySpray){
      if(firstSpray<0.||sprayColumn<.0008)discard;
      first=firstSpray;
    }
    vec3 hit=cameraPosition+first*ray;
    vec4 measured=texture(velocityField,(hit-origin)/extent);
    vec3 velocity=(measured.xyz-.5)*vec3(8.,12.,8.);
    float falling=smoothstep(.34,1.8,-velocity.y);
    float footprint=first*pixelAngle;
    float h=mix(voxel*.75,max(.003,footprint),falling);
    vec3 N=vec3(density(hit-vec3(h,0.,0.),footprint)-density(hit+vec3(h,0.,0.),footprint),
                density(hit-vec3(0.,h,0.),footprint)-density(hit+vec3(0.,h,0.),footprint),
                density(hit-vec3(0.,0.,h),footprint)-density(hit+vec3(0.,0.,h),footprint));
    N=length(N)>.0001?normalize(N):-ray;
    if(dot(N,ray)>0.)N=-N;
    vec3 bubbles=microBubbles(hit,N,footprint);
    vec3 tangent=normalize(cross(N,abs(N.y)>.8?vec3(1.,0.,0.):vec3(0.,1.,0.)));
    N=normalize(N+.12*((bubbles.r-.45)*tangent+(bubbles.g-.5)*cross(N,tangent)));
    float fresnel=.0204+.9796*pow(1.-clamp(dot(-ray,N),0.,1.),5.);
    vec3 sky=textureLod(environment,reflect(ray,N),1.7).rgb;
    float visibility=texture2D(cover,clamp((hit.xz-hit.y*sun.xz/sun.y+vec2(45.,63.))/vec2(90.,108.),.001,.999)).r;
    vec4 shadow=shadowMatrix*vec4(hit,1.);
    if(all(greaterThan(shadow.xyz,vec3(0.)))&&all(lessThan(shadow.xyz,vec3(1.))))
      visibility*=texture(sunShadow,vec3(shadow.xy,shadow.z-.00030));
    float airFraction=clamp(air/max(.001,water),0.,1.);
    float agitation=clamp(measured.a*2.,0.,1.);
    // Deceleration makes a patch of trapped air at each impact. Rafts stretch
    // out with the horizontal flow, revealing dark water in the gaps.
    vec2 pool=hit.xz+vec2(.19,.27)*hit.y;
    float phase=time*.67,a=fract(phase),b=fract(phase+.5);
    vec2 drift=velocity.xz/.67;
    vec2 pa=pool-drift*(a-.5),pb=pool-drift*(b-.5);
    float lod=max(0.,log2(max(.001,footprint)*240.));
    float raftA=textureLod(jetSections,vec3(pa/.26,time*.23),lod+1.4).r;
    float raftB=textureLod(jetSections,vec3(pb/.26,time*.23),lod+1.4).r;
    float raft=mix(raftB,raftA,smoothstep(0.,1.,1.-abs(2.*a-1.)));
    float sprayGrain=textureLod(turbulence,vec3(pool*93.,time*10.-hit.y*30.)/32.,0.).r;
    float foamPatch=smoothstep(.22,.70,mix(raft,bubbles.r,.67)+.23*(sprayGrain-.5));
    float foamAmount=(1.-exp(-min(air,.16)*35.*smoothstep(.025,.46,airFraction)))*
      (.12+.82*foamPatch);
    float breakup=interfaces*(10.+13.*agitation)*(.56+.78*bubbles.g);
    float scatter=1.-(1.-foamAmount)*exp(-breakup);
    // Snell displacement is bounded by the integrated liquid column. Reject
    // a bent sample when it would fetch an object in front of the interface.
    vec3 refracted=refract(ray,N,1./1.333);
    vec4 shift=projectionMatrix*viewMatrix*vec4(hit+refracted*min(water,.27),1.);
    vec2 bend=uv+clamp(shift.xy/shift.w*.5+.5-uv,-.021,.021);
    if(any(lessThan(bend,vec2(.002)))||any(greaterThan(bend,vec2(.998))))bend=uv;
    if(mirrorView<.5&&eyeDepth(bend)<first*cosCamera-.018)bend=uv;
    vec3 bed=mirrorView>.5?textureLod(environment,refracted,1.2).rgb:texture2D(scenery,bend).rgb;
    vec3 transmission=exp(-water*vec3(1.16,.71,.53));
    vec3 body=bed*transmission+vec3(.016,.028,.030)*(1.-transmission);
    // Entrained air scatters the skylight from many directions. Keep a little
    // angular reflection on clear water between the aerated jets.
    vec3 ambient=.37*skyLight+vec3(.057,.061,.063);
    vec3 foamLight=ambient*(.84+.16*max(0.,N.y))+
      sunLight*(.105*visibility)*(.48+.52*max(0.,dot(N,sun)));
    foamLight*=.78+.46*bubbles.g+.12*foamPatch;
    float specular=min(.48,fresnel)*exp(-3.8*scatter-2.5*falling);
    vec3 result=mix(mix(body,sky,specular),foamLight,scatter);
    float coverage=smoothstep(.0005,.020,water)*smoothstep(.075,.43,massPeak);
    float sprayOpacity=1.-exp(-sprayColumn*9.);
    float combined=coverage+(1.-coverage)*sprayOpacity;
    result=(result*coverage*(1.-sprayOpacity)+foamLight*sprayOpacity)/max(.0001,combined);
    coverage=combined;
    vec4 surfaceClip=projectionMatrix*viewMatrix*vec4(hit,1.);
    gl_FragDepth=.5+.5*surfaceClip.z/surfaceClip.w;
    gl_FragColor=vec4(result,coverage);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Ls(n,e,o,r,s,t,a,l){const{info:i,lookup:c,flow:f,frames:u}=e,d=i.tiles.map(x=>x*(i.brick+2)),h=d.reduce((x,w)=>x*w,2),p=[0,1].map(()=>({index:-1,texture:zo(new Uint8Array(h),d,Ha,Te)})),m={jetSections:{value:Cs()},turbulence:{value:Rs()},lookup:{value:c},fieldA:{value:p[0].texture},fieldB:{value:p[1].texture},velocityField:{value:f},origin:{value:new X(...i.origin)},extent:{value:new X(...i.lookup).multiplyScalar(i.voxel)},tileCount:{value:new X(...i.tiles)},brick:{value:i.brick},voxel:{value:i.voxel},between:{value:0},time:{value:0},bufferHeight:{value:720},mirrorView:{value:0},clipRange:{value:new Ae},scenery:{value:t.texture},depthMap:{value:t.depthTexture},cover:{value:r},detail:{value:o},sun:{value:Ke},environment:{value:s},sunLight:{value:a.color.clone().multiplyScalar(a.intensity)},skyLight:{value:l.color.clone().multiplyScalar(l.intensity)},sunShadow:{value:null},shadowMatrix:{value:a.shadow.matrix}},g=new Ce({name:"Resolved tributary liquid",uniforms:m,side:na,transparent:!0,depthTest:!0,depthWrite:!0,vertexShader:`varying vec3 exitPoint;varying vec4 clip;
      void main(){exitPoint=position;clip=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position=clip;}`,fragmentShader:Ps}),v=new ye(Ds(i),g);v.name="Culvert discharge and cascading plunge pools",v.renderOrder=2,n.add(v),v.onBeforeRender=(x,w,b)=>{m.clipRange.value.set(b.near,b.far),m.sunShadow.value=a.shadow.map?.depthTexture};function y(x,w){if(x.index===w)return;const{spans:b,data:M}=u[w],z=x.texture.image.data;z.fill(0);let S=0;for(let k=0;k<b.length;k+=2){const A=2*b[k+1];z.set(M.subarray(S,S+A),2*b[k]),S+=A}x.index=w,x.texture.needsUpdate=!0}return{mesh:v,mirror:m.mirrorView,update(x,w){const b=Z.euclideanModulo(x*i.fps,u.length),M=Math.floor(b),z=(M+1)%u.length;p[1].index===M&&p.reverse(),y(p[0],M),y(p[1],z),m.fieldA.value=p[0].texture,m.fieldB.value=p[1].texture,m.between.value=b-M,m.time.value=x,m.bufferHeight.value=w}}}const Ht=Z.smoothstep,Qt=n=>-15.26+.16*Math.sin((n+10)*.39)-.09*Math.max(0,n+6)**1.6,po=n=>4.35+1.07*Ht(-n,13.5,19.3)-1.74*Ht(n,-6,-1.4),Mn=(n,e)=>Qt(n)+.185*(po(n)-e),$o=-9.2,mo=.29,Sn=3.65;function ga(n,e){if(n<-23||n>-14.5||e<-20.9||e>-.55)return 0;const o=Qt(e)-n;return Ht(o,.03,.47)*(1-Ht(o,1.83,3.5))*Ht(e,-20.9,-19.5)*(1-Ht(e,-2,-.55))}function zn(n,e,o){const r=ga(e,o);if(!r)return n;const s=(1-Ht(Math.abs(o-$o),mo+.07,mo+.32))*(1-Ht(Qt(o)-e,.72,1.23));return Z.lerp(n,po(o)-.055,r*(1-s))}function Bs(n,e,o,r,s){const t=o("tributary/diamond-color.webp",!0,!0),a=o("tributary/diamond-normal.webp",!1,!0),l=new tt({map:t,normalMap:a,normalScale:new Ae(.66,.66),color:14013117,roughness:.85,vertexColors:!0,side:Se});l.onBeforeCompile=F=>{F.uniforms.moss={value:s},F.uniforms.mineral={value:r},F.vertexShader=`varying vec3 localStone;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localStone=position;`),F.fragmentShader=`varying vec3 localStone;uniform sampler2D moss,mineral;
`+F.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float drainDistance=(localStone.z+9.23)/1.45;
      float flow=exp(-drainDistance*drainDistance);
      vec2 face=localStone.zy;
      vec3 patina=texture2D(mineral,face*vec2(.19,.27)+vec2(.17,.63)).rgb;
      float mottling=clamp(dot(patina,vec3(.21,.72,.07))*3.6,.18,.91);
      float wet=flow*(1.-smoothstep(3.33,4.17,localStone.y))+.34*(1.-mottling);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.55,.65,.61),wet);
      vec3 growth=texture2D(moss,localStone.zy*.77).rgb;
      float footing=(1.-smoothstep(2.76,3.78,localStone.y+.83*mottling))*.69;
      float salt=smoothstep(.56,.84,mottling)*smoothstep(.41,.91,flow);
      diffuseColor.rgb=mix(diffuseColor.rgb,growth,footing*smoothstep(.035,.12,growth.g));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.22,.18),.18*salt);
    `).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      float skyView=clamp(dot(inverseTransformDirection(normal,viewMatrix),normalize(vec3(.82,.56,.16))),0.,1.);
      reflectedLight.indirectDiffuse=max(reflectedLight.indirectDiffuse,diffuseColor.rgb*vec3(.23,.26,.28)*skyView);`)};function i(F,U,T,R,E){const N=[],V=[],j=[],I=[];for(let W=0;W<T.length;W++)for(let q=0;q<=R;q++){const[K,ee,ae,ne,Q,Y=1]=E(T[W],q/R);if(N.push(K,ee,ae),j.push(ne,Q),I.push(Y,Y,Y),W&&q){const $=W*(R+1)+q,J=$-R-2;V.push(J,J+1,$,J,$,$-1)}}const L=new Re;for(const[W,q,K]of[["position",N,3],["uv",j,2],["color",I,3]])L.setAttribute(W,new pe(q,K));L.setIndex(V),L.computeVertexNormals();const H=new ye(L,U);H.name=F,H.castShadow=H.receiveShadow=!0,n.add(H)}const c=(F,U,T)=>Array.from({length:T+1},(R,E)=>F+(U-F)*E/T),f=-19.5,u=-2.02,d=$o-mo,h=$o+mo;function p(F,U,T=!1){const R=c(F,U,Math.ceil((U-F)/.082));i("Battered diamond stone retaining wall",l,R,16,(E,N)=>{const V=po(E),j=T?Sn+Math.sqrt(Math.max(0,mo**2-(E-$o)**2)):Math.min(V-.12,e(Qt(E)+.44,E)-.25),I=Z.lerp(j,V,N),L=(E+10.2+.021*Math.sin(2.7*I+.9*E))/1.08,H=(I-1.56+.019*Math.sin(2.1*E))/1.08,W=Math.round(H*8),q=W%2*.5,K=Math.min(1,Math.abs(L*4-q-Math.round(L*4-q))*2+Math.abs(H*8-W)),ee=.017*(1-Ht(K,.66,1));return[Mn(E,I)+ee,I,E,L,H,.87+.07*Math.sin(E*2.53+I*.42)+.045*Math.sin(E*1.04-I*1.73)]})}p(f,d),p(d,h,!0),p(h,u);const m=new tt({map:r,color:11184028,roughness:.84,side:Se}),g=new tt({map:r,color:7564896,roughness:.99,side:Se}),v=c(f,u,76);i("Weathered coping",m,v,1,(F,U)=>[Qt(F)+.072,po(F)+.095*U,F,F/1.18,U*.12]),i("Coping and drain-side walk",m,v,1,(F,U)=>[Qt(F)+.072-U*.31,po(F)+.095-.016*U,F,F/1.18,U*.31]),i("Gorge path to bridge approach",g,v,1,(F,U)=>[Qt(F)-.21-1.68*U,po(F)+.047-.031*U,F,F/.9,U*1.68/.9]);const y=new tt({map:r,color:4212804,roughness:.67,side:Se}),x=c(0,Math.PI,24).map(F=>[$o+mo*Math.cos(F),Sn+mo*Math.sin(F)]),w=[[h,3.1],...x,[d,3.1]];i("Stone culvert reveal",y,c(0,w.length-1,w.length-1),1,(F,U)=>{const[T,R]=w[F];return[Mn(T,R)+.005-.83*U,R,T,U,F*.044]});const b=new tt({color:7433825,roughness:.5,metalness:.33}),M=[],z=new Ee,S=new X(0,1,0),k=new zt,A=(F,U,T,R,E)=>{const N=U.clone().sub(F),V=N.length();k.setFromUnitVectors(S,N.normalize()),z.compose(F.clone().lerp(U,.5),k,new X(T,V,R)),M.push([z.clone(),E])},_=(F,U,T=0)=>new X(Qt(F)-.125-T,po(F)+.097+U,F),C=c(-18.8,-2.72,9);for(let F=0;F<C.length;F++){const U=C[F];if(A(_(U,-.07),_(U,.91),.045,.045,.85),!F)continue;const T=C[F-1];for(const[R,E,N,V]of[[.91,.055,.042,1.13],[.14,.033,.027,.84],[.69,.023,.021,.92]])A(_(T,R),_(U,R),E,N,V);for(let R=1;R<13;R++){const E=_(T,.14).lerp(_(U,.14),R/13),N=E.clone();N.y+=.76,A(E,N,.015,.015,.79+.12*Math.sin(F*1.7+R))}}const D=new _e(new Qr(1,1,1),b,M.length);for(let F=0;F<M.length;F++)D.setMatrixAt(F,M[F][0]),D.setColorAt(F,new ge().setScalar(M[F][1]));D.name="Weathered steel rail along the gorge walk",D.castShadow=D.receiveShadow=!0,n.add(D)}const Wt=-17.6,Mt=-5.3,qt=Z.smoothstep;function kr(n){return-9.15+.32*Math.sin((n+12)*.85)+.18*Math.sin((n+12)*1.72)}function Tr(n){return .42-.19*Math.exp(-((n+12.95)**2)/.46)+.47*Math.exp(-((n+11.67)**2)/.45)+.26*Math.exp(-((n+8.8)**2)/.64)+.34*qt(n,-7.7,-5.8)}function Es(n,e,o=0){return n>=Wt-o&&n<=Mt+o&&Math.abs(e-kr(n))<Tr(n)+o}const nn=[{lip:-13.12,top:2.74,drop:1.37,speed:1.36},{lip:-9.84,top:1.22,drop:.72,speed:1.11},{lip:-7.55,top:.43,drop:.32,speed:.95}];for(const n of nn)n.land=n.lip+n.speed*Math.sqrt(2*n.drop/9.81);const kn=(n,e,o,r,s)=>Z.lerp(r,s,Z.clamp((n-e)/(o-e),0,1));function Us(n,e=0){let o=Wt,r=4.24;for(const s of nn){const t=s.lip+.084*Math.sin(10.7*e)+.035*Math.sin(23.6*e),a=s.speed*(1+.16*Math.sin(7.9*e)-.065*Math.cos(16.3*e)),l=t+a*Math.sqrt(2*s.drop/9.81);if(n<t)return kn(n,o,t,r,s.top);if(n<l)return s.top-4.905*((n-t)/a)**2;o=l,r=s.top-s.drop}return kn(n,o,Mt,r,-.075)}function Ns(n,e){let o=Us(n)-.082,r=.055*Math.sin(8.4*e+2.1*n);for(const a of nn){const l=n-a.lip-r;if(l>=-.05&&n<a.land+.45){const i=.13*Math.exp(-((n-a.land)**2)/.11);o=Math.min(o,a.top-.073-a.drop*qt(l,-.02,.19)-i)}}const s=.055*Math.sin(6.5*n+4*e)+.026*Math.sin(14.2*n-16*e),t=.25*Math.exp(-((n+9.55)**2)/.88-(e-.06)**2/.011);return o+s+t+.28*qt(Math.abs(e)/Tr(n),.72,1.65)}function Is(n,e,o){if(e<Wt-.8||e>Mt+.45||Math.abs(o+9.15)>2.7)return zn(n,e,o);const r=o-kr(e),s=Tr(e),t=(1-qt(Math.abs(r)/s,1.08,2.6))*qt(e,Wt-.8,Wt+.45)*(1-qt(e,Mt-.62,Mt+.45));return zn(Z.lerp(n,Ns(e,r),t),e,o)}const Vs={x:Mt,z:kr(Mt),rate:.105,speedX:1.09,speedZ:.17,sigma:.33};function js(n){const e=[],o=[],r=[],s=[],l=new Float32Array(41),i=new Float32Array(41);for(let f=0;f<=244;f++){const u=Z.lerp(Wt,Mt,f/244),d=kr(u),h=Math.max(1.18,Tr(u)*2.72);for(let p=0;p<=40;p++){const m=2*p/40-1,g=m*h,v=d+g,y=n(u,v)+.055-.16*qt(Math.abs(m),.75,1)-.14*(1-qt(u,Wt,Wt+.3))-.16*qt(u,Mt-.44,Mt)-.16*ga(u,v);if(f&&(l[p]+=Math.hypot((Mt-Wt)/244,y-i[p])),i[p]=y,e.push(u,y,v),o.push(l[p]/.98,(v+9.15)/.98),r.push(m),f&&p){const x=f*41+p,w=x-40-2;s.push(w,w+1,x,w,x,x-1)}}}const c=new Re;return c.setAttribute("position",new pe(e,3)),c.setAttribute("uv",new pe(o,2)),c.setAttribute("side",new pe(r,1)),c.setIndex(s),c.computeVertexNormals(),c.computeBoundingSphere(),c}function Gs(n,e,o,r){const s=o("tributary/bedrock-color.webp",!0,!0),t=o("tributary/bedrock-normal.webp",!1,!0),a=o("tributary/bedrock-arm.webp",!1,!0);Bs(n,e,o,s,r);const l=new tt({map:s,normalMap:t,roughnessMap:a,roughness:.91,normalScale:new Ae(1.18,1.18),color:15394774});l.onBeforeCompile=c=>{c.uniforms.bankMoss={value:r},c.vertexShader=`attribute float side;varying float faceAcross;varying vec3 rock;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
faceAcross=abs(side);rock=position;`),c.fragmentShader=`varying float faceAcross;varying vec3 rock;uniform sampler2D bankMoss;
`+c.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 vegetation=texture2D(bankMoss,(rock.xz+.27*rock.y)/.72).rgb;
      float green=vegetation.g-vegetation.r*.70;
      float cushion=smoothstep(.0,.16,green+.1*(faceAcross-.5))*smoothstep(.25,.64,faceAcross);
      diffuseColor.rgb=mix(diffuseColor.rgb*mix(vec3(.48,.60,.57),vec3(1.),smoothstep(.22,.68,faceAcross)),vegetation*1.1,.78*cushion);
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.28+.25*roughnessFactor,roughnessFactor,smoothstep(.26,.65,faceAcross));`)};const i=new ye(js(e),l);i.name="Moss-covered tributary steps",i.castShadow=i.receiveShadow=!0,n.add(i)}const Tn=[[.5,1/3],[.25,2/3],[.75,1/9],[.125,4/9],[.625,7/9],[.375,2/9],[.875,5/9],[.0625,8/9]];function Hs(n,e){const o=[0,1].map(()=>new lt(1,1,{type:qe,depthBuffer:!1}));let r=0,s=0,t=!1,a=0,l;const i=new Ee,c={colorNow:{value:n.texture},depthNow:{value:n.depthTexture},lastImage:{value:null},inverseVP:{value:new Ee},centeredVP:{value:new Ee},lastVP:{value:new Ee},invSize:{value:new Ae},hydro:{value:null},domain:{value:new Ot},previous:{value:!1},dt:{value:0}},f=new Ce({uniforms:c,vertexShader:e,depthTest:!1,depthWrite:!1,fragmentShader:`
      uniform sampler2D colorNow,depthNow,lastImage,hydro;
      uniform mat4 inverseVP,centeredVP,lastVP; uniform vec2 invSize; uniform vec4 domain;
      uniform bool previous;uniform float dt;varying vec2 uvScreen;
      bool finiteRGB(vec3 c){return all(lessThan(abs(c),vec3(65505.)));}
      void main(){
        float z=texture2D(depthNow,uvScreen).r;
        vec4 w=inverseVP*vec4(uvScreen*2.-1.,z*2.-1.,1.);
        vec3 world=w.xyz/w.w;
        vec4 thisClip=centeredVP*vec4(world,1.);
        float depth=1./w.w;
        ivec2 dimensions=textureSize(colorNow,0),pixel=ivec2(gl_FragCoord.xy);
        vec3 center=texelFetch(colorNow,pixel,0).rgb;
        if(!finiteRGB(center)){
          // One invalid edge sample must not seed the HDR history or a bloom tile.
          vec3 sum=vec3(0.);float count=0.;
          for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
            vec3 sampleColor=texelFetch(colorNow,clamp(pixel+ivec2(i,j),ivec2(0),dimensions-1),0).rgb;
            if(finiteRGB(sampleColor)){sum+=sampleColor;count++;}
          }
          center=sum/max(1.,count);
        }
        vec2 grid=(world.xz-domain.xy)/domain.zw;
        float surface=0.;
        if(abs(world.y)<.70 && all(greaterThan(grid,vec2(0.))) && all(lessThan(grid,vec2(1.)))){
          vec4 flow=texture2D(hydro,grid);
          surface=smoothstep(.04,.23,flow.z);
          world.xz-=flow.xy*dt*surface;
        }
        vec4 oldClip=lastVP*vec4(world,1.);
        vec2 oldUV=uvScreen+.5*(oldClip.xy/max(.00001,oldClip.w)-thisClip.xy/thisClip.w);
        vec3 outColor=center;
        if(previous && oldClip.w>.02 && all(greaterThan(oldUV,vec2(0.))) && all(lessThan(oldUV,vec2(1.)))){
          vec4 old=texture2D(lastImage,oldUV);
          if(!finiteRGB(old.rgb))old.rgb=center;
          float oldZ=exp2(old.a)-1.;
          float depthWeight=1.-smoothstep(.0015,.023,abs(oldZ-oldClip.w)/max(1.,oldClip.w));
          vec3 x1=texture2D(colorNow,uvScreen+vec2(invSize.x,0.)).rgb;
          vec3 x2=texture2D(colorNow,uvScreen-vec2(invSize.x,0.)).rgb;
          vec3 y1=texture2D(colorNow,uvScreen+vec2(0.,invSize.y)).rgb;
          vec3 y2=texture2D(colorNow,uvScreen-vec2(0.,invSize.y)).rgb;
          if(!finiteRGB(x1))x1=center;if(!finiteRGB(x2))x2=center;
          if(!finiteRGB(y1))y1=center;if(!finiteRGB(y2))y2=center;
          vec3 lo=min(center,min(min(x1,x2),min(y1,y2))),hi=max(center,max(max(x1,x2),max(y1,y2)));
          vec3 stable=clamp(old.rgb,lo,hi);
          float difference=abs(luminance(center)-luminance(old.rgb))/(.055+luminance(center)+luminance(old.rgb));
          float historyWeight=exp(-dt/mix(.066,.014,surface))*depthWeight*(1.-.75*smoothstep(.26,.68,difference));
          outColor=mix(center,stable,min(.89,historyWeight));
        }
        gl_FragColor=vec4(outColor,log2(1.+depth));
      }`});return{resize(u,d){for(const h of o)h.setSize(u,d);c.invSize.value.set(1/u,1/d),t=!1},jitter(u){if(l!==u.userData.cut&&(t=!1,s=0,l=u.userData.cut),i.copy(u.projectionMatrix),u.userData.shutter){t=!1;return}const d=Tn[s++%Tn.length],h=c.invSize.value;u.projectionMatrix.elements[8]+=(d[0]-.5)*h.x*2,u.projectionMatrix.elements[9]+=(d[1]-.5)*h.y*2,u.projectionMatrixInverse.copy(u.projectionMatrix).invert()},resolve(u,d,h,p,m,g,v,y){return c.inverseVP.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse).invert(),c.centeredVP.value.multiplyMatrices(i,m.matrixWorldInverse),c.hydro.value=v,c.domain.value.copy(y),c.dt.value=Math.max(.001,g-a),c.previous.value=!m.userData.shutter&&t&&g-a<.15,c.lastImage.value=o[r].texture,r=1-r,d.material=f,u.setRenderTarget(o[r]),u.render(h,p),c.lastVP.value.copy(c.centeredVP.value),a=g,t=!m.userData.shutter,o[r].texture}}}const An=`
uniform float riverExposure;
${la.tonemapping_pars_fragment.replace("uniform float toneMappingExposure;","#define toneMappingExposure riverExposure")}
vec3 cameraColor(vec3 light){
  vec3 c=ACESFilmicToneMapping(max(light,vec3(0.))*vec3(1.070,.993,.90));
  float y=clamp(dot(c,vec3(.2126,.7152,.0722)),1.e-6,.999999);
  // A mild print contrast through the middle tones retains the camera's toe
  // in deep foliage and its highlight shoulder on the sky and whitewater.
  const float pivot=.105;
  float odds=(pivot/(1.-pivot))*pow((y/(1.-y))*((1.-pivot)/pivot),1.36);
  float density=odds/(1.+odds);
  float displayY=mix(y,density,smoothstep(.004,.025,y)*(1.-smoothstep(.33,.88,y)));
  c*=displayY/y;
  float high=max(c.r,max(c.g,c.b));
  if(high>1.)c=mix(vec3(displayY),c,(1.-displayY)/max(.001,high-displayY));
  return c;
}`,ao=`
  float canopySun(sampler2D canopy,vec3 p,float mip){
    vec2 intercept=p.xz+p.y*${ia};
    vec2 uv=clamp((intercept+vec2(45.,63.))/vec2(90.,108.),.001,.999);
    vec3 layers=textureLod(canopy,uv,mip).rgb;
    float sun=mix(mix(layers.r,layers.g,smoothstep(0.,7.,p.y)),layers.b,smoothstep(7.,14.,p.y));
    return mix(sun,1.,smoothstep(14.,26.,p.y));
  }
`,va=`
  float groundDisk(vec3 p,vec3 n,vec3 center,float radius){
    vec3 delta=center-p;
    float d2=max(dot(delta,delta),.01);
    return radius*radius/(radius*radius+d2)*max(0.,-delta.y)*max(0.,dot(n,delta))/d2;
  }
  vec3 groundBounce(vec3 p,vec3 n) {
    float left=groundDisk(p,n,vec3(-7.6,1.,-4.65),3.1);
    float bar=groundDisk(p,n,vec3(7.4,.76,6.7),2.);
    return vec3(.81,.44,.16)*left+vec3(.59,.43,.23)*bar;
  }
`;function Ws(n){const e=new lt(1,1,{type:qe,samples:Math.min(4,n.capabilities.maxSamples),depthBuffer:!0});e.texture.name="River camera HDR",e.depthTexture=new Ir(1,1,aa);const o=new lt(1,1,{type:qe,depthBuffer:!1}),r=new lt(1,1,{type:qe,depthBuffer:!1}),s=new lt(1,1,{type:qe,format:Jr,depthBuffer:!1,minFilter:Lt,magFilter:Lt}),t=s.clone(),a={sceneColor:{value:e.texture},sceneDepth:{value:e.depthTexture},highlights:{value:o.texture},volume:{value:r.texture},volumeSize:{value:new Ae},size:{value:new Ae(1,1)},invProjection:{value:new Ee},filmFocus:{value:0},lensScale:{value:0},nearSupport:{value:t.texture},riverExposure:{value:2.7},shutterWeight:{value:0},projectionScale:{value:new Ae},cameraWorld:{value:new Ee},sunDirection:{value:Ke.clone()},canopyMap:{value:null},shadowMap:{value:null},sunMatrix:{value:new Ee},breezeTime:{value:0},spraySource:{value:null},sprayBounds:{value:new Ot},airSky:{value:null},skyInverse:{value:new sa},skyPower:{value:1},sunPower:{value:new ge}},l=new Re;l.setAttribute("position",new pe([-1,-1,0,3,-1,0,-1,3,0],3));const i="varying vec2 uvScreen; void main(){uvScreen=position.xy*.5+.5;gl_Position=vec4(position,1.);}",c=Hs(e,i),f=new Ce({vertexShader:i,uniforms:a,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D sceneDepth;
      uniform mat4 invProjection;
      uniform float lensScale,filmFocus;
      void main(){
        ivec2 origin=ivec2(gl_FragCoord.xy)*8,limit=textureSize(sceneDepth,0)-1;
        float closest=1.;
        for(int y=0;y<8;y++)for(int x=0;x<8;x++)
          closest=min(closest,texelFetch(sceneDepth,min(origin+ivec2(x,y),limit),0).r);
        vec4 point=invProjection*vec4(0.,0.,closest*2.-1.,1.);
        gl_FragColor=vec4(clamp(lensScale*(filmFocus*point.w/max(.00001,-point.z)-1.),0.,32.),0.,0.,1.);
      }`}),u=new Ce({vertexShader:i,uniforms:{tiles:{value:s.texture}},depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tiles;
      void main(){
        ivec2 cell=ivec2(gl_FragCoord.xy),limit=textureSize(tiles,0)-1;
        float reach=0.;
        for(int y=-4;y<=4;y++)for(int x=-4;x<=4;x++){
          float radius=texelFetch(tiles,clamp(cell+ivec2(x,y),ivec2(0),limit),0).r;
          float gap=8.*length(max(abs(vec2(x,y))-1.,0.));
          if(radius>gap)reach=max(reach,radius);
        }
        gl_FragColor=vec4(reach,0.,0.,1.);
      }`}),d=new Ce({uniforms:{sceneColor:a.sceneColor,size:a.size},vertexShader:i,depthTest:!1,depthWrite:!1,fragmentShader:`
      uniform sampler2D sceneColor;uniform vec2 size;varying vec2 uvScreen;
      void main(){
        vec3 light=vec3(0.);
        for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
          vec3 s=texture2D(sceneColor,uvScreen+vec2(float(x),float(y))*2.5/size).rgb;
          if(!all(lessThan(abs(s),vec3(65505.))))continue;
          float level=dot(s,vec3(.2126,.7152,.0722));
          light+=s*max(level-.58,0.)/max(level,.001);
        }
        gl_FragColor=vec4(light/9.,1.);
      }`}),h=new Ce({uniforms:a,vertexShader:i,depthTest:!1,depthWrite:!1,fragmentShader:`
      uniform sampler2D sceneDepth,canopyMap,spraySource,airSky;
      uniform vec4 sprayBounds;
      uniform mat3 skyInverse;uniform vec3 sunPower;uniform float skyPower;
      uniform highp sampler2DShadow shadowMap;
      uniform mat4 invProjection,cameraWorld,sunMatrix;
      uniform vec3 sunDirection;
      uniform float breezeTime;
      varying vec2 uvScreen;
      ${ao}
      void main(){
        vec4 end=invProjection*vec4(uvScreen*2.-1.,texture2D(sceneDepth,uvScreen).r*2.-1.,1.);
        vec3 p=end.xyz/end.w,eye=cameraWorld[3].xyz,ray=normalize(mat3(cameraWorld)*p);
        float distance=min(length(p),175.);
        float mu=dot(ray,sunDirection);
        // Henyey–Greenstein single scattering for sunlit forest aerosol;
        // irradiance and sky radiance are read in the same scene-linear units.
        float g=.64,phase=(1.-g*g)/(12.56637*pow(1.+g*g-2.*g*mu,1.5));
        float dryG=.46,dryPhase=(1.-dryG*dryG)/(12.56637*pow(1.+dryG*dryG-2.*dryG*mu,1.5));
        vec3 sampleRay=normalize(skyInverse*normalize(vec3(ray.x,max(.12,ray.y),ray.z)));
        vec2 skyUV=vec2(atan(sampleRay.z,sampleRay.x)*.15915494+.5,asin(sampleRay.y)*.31830989+.5);
        vec3 ambient=skyPower*(.22*texture2D(airSky,skyUV).rgb+.30*texture2D(airSky,vec2(.5,.995)).rgb);
        float jitter=fract(dot(gl_FragCoord.xy,vec2(.75488,.56984)))-.5;
        vec3 scattering=vec3(0.);float transmittance=1.;
        for(int i=0;i<42;i++){
          float a=float(i)/42.,b=float(i+1)/42.;
          float stepLength=(b*b-a*a)*distance;
          vec3 pos=eye+ray*(a*a*distance+stepLength*(.5+.12*jitter));
          float direct=canopySun(canopyMap,pos,1.5);
          vec4 shade=sunMatrix*vec4(pos,1.);
          if(all(greaterThan(shade.xyz,vec3(0.)))&&all(lessThan(shade.xyz,vec3(1.))))
            direct*=texture(shadowMap,vec3(shade.xy,shade.z-.0005));
          vec2 uv=(pos.xz-sprayBounds.xy)/sprayBounds.zw;
          vec2 edge=min(uv,1.-uv)*sprayBounds.zw;
          float valley=smoothstep(-2.,3.,min(edge.x,edge.y));
          vec3 bank=textureLod(spraySource,uv,1.).rgb;
          float above=max(0.,pos.y-bank.g);
          float eddy=.82+.18*sin(pos.x*.14+pos.z*.17-breezeTime*.075);
          float moisture=valley*exp(-above*.205)*bank.b*eddy;
          // The breeze carries fine droplets up the bank from the breaking crests.
          // Higher parcels have travelled farther and spread over a wider area.
          float rise=max(0.,pos.y-.2);
          vec2 drift=vec2(.94,.34)*(1.7+rise*1.55)+vec2(.65,.28)*sin(breezeTime*.12+pos.z*.085);
          vec2 sprayUV=(pos.xz-drift-sprayBounds.xy)/sprayBounds.zw;
          float spray=textureLod(spraySource,sprayUV,1.15+log2(1.+.54*rise)).r*exp(-rise*.31);
          // The upper channel opens out. Short-lived spray stays beside the
          // riffles while clearer air separates the opposite bank from the ridge.
          float upper=smoothstep(4.,24.,-pos.z);
          float aerosol=mix(.00057,.00023,upper);
          float wetAir=moisture*mix(.0026,.00043,upper);
          float sprayAir=spray*valley*mix(.013,.0031*exp(-rise*.70),upper);
          float segment=exp(-(aerosol+wetAir+sprayAir)*stepLength);
          vec3 incident=ambient*(.66+.34*direct)+sunPower*mix(phase,dryPhase,upper)*direct;
          scattering+=transmittance*(1.-segment)*incident;
          transmittance*=segment;
        }
        gl_FragColor=vec4(scattering,transmittance);
      }`}),p=new Ce({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:i,fragmentShader:`
      uniform sampler2D sceneColor,sceneDepth,highlights,volume,nearSupport;
      uniform mat4 invProjection;
      uniform vec2 size,projectionScale,volumeSize;
      uniform float filmFocus,lensScale;
      uniform float shutterWeight;
      ${An}
      varying vec2 uvScreen;
      vec3 viewPoint(vec2 uv){
        float z=texture2D(sceneDepth,uv).r;
        vec4 p=invProjection*vec4(uv*2.-1.,z*2.-1.,1.);
        return p.xyz/p.w;
      }
      float sampleHorizon(vec3 p,vec3 n,vec2 offset,float radius){
        vec2 u=uvScreen+offset;
        if(any(lessThan(u,vec2(.001)))||any(greaterThan(u,vec2(.999))))return 0.;
        vec3 delta=viewPoint(u)-p;
        float d=length(delta);
        return max(0.,dot(n,delta)/max(.0001,d)-.09)*(1.-smoothstep(.0,radius,d));
      }
      vec4 airlight(float depth) {
        vec2 pixel=uvScreen*volumeSize-.5,base=floor(pixel),f=fract(pixel);
        vec4 air=vec4(0.);float total=0.;
        for(int i=0;i<4;i++){
          vec2 q=vec2(i%2,i/2),u=(base+q+.5)/volumeSize;
          vec2 w=mix(1.-f,f,q);
          float gap=abs(viewPoint(u).z-depth)/max(1.,abs(depth));
          float weight=w.x*w.y/(.02+gap*gap*8.);
          air+=weight*texture2D(volume,u);
          total+=weight;
        }
        return air/max(.0001,total);
      }
      void main(){
        vec3 rgb=texture2D(sceneColor,uvScreen).rgb;
        vec3 p=viewPoint(uvScreen);
        vec2 px=1./size;
        float focus=filmFocus>0.?filmFocus:6.;
        float coc=lensScale*(1.-focus/max(.1,-p.z));
        float blur=min(filmFocus>0.?32.:2.4,abs(coc));
        vec3 footprint=vec3(0.);float weight=0.;
        if(filmFocus>0.){
          if(blur>.45){
            for(int i=0;i<28;i++){
              float k=float(i)+.5,r=sqrt(k/28.)*blur;
              vec2 uv=uvScreen+px*r*vec2(cos(k*2.39996),sin(k*2.39996));
              float tapZ=-viewPoint(uv).z;
              float w=smoothstep(-.04,.01,(tapZ+p.z)/max(.1,-p.z));
              footprint+=w*texture2D(sceneColor,uv).rgb;weight+=w;
            }
            rgb=mix(rgb,footprint/max(.001,weight),smoothstep(.45,1.35,blur)*step(.001,weight));
          }
          // Look for silhouettes whose defocused image extends in front of this pixel.
          float reach=texelFetch(nearSupport,ivec2(gl_FragCoord.xy)/8,0).r;
          if(reach>1. && coc>-reach+.35){
            vec3 front=vec3(0.);float coverage=0.;
            for(int i=0;i<32;i++){
              float k=float(i)+.5,r=sqrt(k/32.)*reach;
              vec2 uv=uvScreen+px*r*vec2(cos(k*2.39996+.7),sin(k*2.39996+.7));
              float tapRadius=lensScale*(focus/max(.1,-viewPoint(uv).z)-1.);
              float w=smoothstep(r-.7,r+.7,tapRadius)*smoothstep(.25,1.,tapRadius+coc);
              w*=min(6.,reach*reach/max(1.,tapRadius*tapRadius));
              front+=texture2D(sceneColor,uv).rgb*w;coverage+=w;
            }
            rgb=mix(rgb,front/max(.001,coverage),min(1.,coverage/32.));
          }
        }else{
          vec2 aperture=px*sqrt(blur*blur+.22*.22);
          for(int i=0;i<6;i++){
            float a=float(i)*1.047198+.23;
            footprint+=texture2D(sceneColor,uvScreen+aperture*vec2(cos(a),sin(a))).rgb;
          }
          rgb=mix(rgb,footprint/6.,.57);
        }
        vec3 right=viewPoint(uvScreen+vec2(px.x,0.))-p,left=p-viewPoint(uvScreen-vec2(px.x,0.));
        vec3 above=viewPoint(uvScreen+vec2(0.,px.y))-p,below=p-viewPoint(uvScreen-vec2(0.,px.y));
        vec3 n=cross(abs(right.z)<abs(left.z)?right:left,abs(above.z)<abs(below.z)?above:below);
        n*=inversesqrt(max(dot(n,n),1.e-10));
        float ao=0.;
        if(-p.z<70.) {
          float radius=mix(.74,1.65,smoothstep(5.,42.,-p.z));
          vec2 stepUV=min(vec2(.12),projectionScale*radius/max(1.,-p.z));
          for(int i=0;i<7;i++) {
            float theta=float(i)*.897598+.52;
            vec2 dir=vec2(cos(theta),sin(theta)), nearTap=dir*stepUV*.24;
            float a=sampleHorizon(p,n,nearTap,radius);
            float b=sampleHorizon(p,n,dir*stepUV*.72,radius);
            ao+=max(a,b);
          }
          ao=clamp(ao*.28,0.,.51);
        }
        rgb*=1.-ao*vec3(.94,.85,.75);
        vec4 air=airlight(p.z);
        rgb=rgb*air.a+air.rgb;
        vec3 glare=vec3(0.);
        for(int i=0;i<12;i++){
          float j=float(i)+.5, angle=j*2.39996;
          vec2 offset=vec2(cos(angle),sin(angle))*sqrt(j/12.)*.013*vec2(size.y/size.x,1.);
          glare+=texture2D(highlights,uvScreen+offset).rgb;
        }
        rgb+=glare*(.046/12.);
        if(shutterWeight>0.){gl_FragColor=vec4(max(rgb,vec3(0.))*shutterWeight,1.);return;}
        gl_FragColor=vec4(cameraColor(rgb),1.);
        #include <colorspace_fragment>
      }`}),m=new Ro,g=new ye(l,p);m.add(g);const v=new br,y=new Ee;let x;const w=new Ce({vertexShader:i,depthTest:!1,depthWrite:!1,uniforms:{light:{value:null},riverExposure:a.riverExposure},fragmentShader:`uniform sampler2D light;varying vec2 uvScreen;
      ${An}
      void main(){
        gl_FragColor=vec4(cameraColor(texture2D(light,uvScreen).rgb),1.);
        #include <colorspace_fragment>
      }`});return{jitter:c.jitter,setSpray(b,M,z,S){const{width:k,height:A}=b.image,_=Math.ceil(k/4),C=Math.ceil(A/4),D=new Uint16Array(_*C*4);for(let U=0;U<C;U++)for(let T=0;T<_;T++){let R=0;for(let j=U*4;j<Math.min(A,U*4+4);j++)for(let I=T*4;I<Math.min(k,T*4+4);I++){const L=4*(I+j*k);R+=(1-Math.exp(-4*M[L+3]))*Z.smoothstep(M[L+2],.01,.1)}const E=z.x+(T+.5)*z.z/_,N=z.y+(U+.5)*z.w/C,V=4*(T+U*_);D[V]=Gt.toHalfFloat(R/16),D[V+1]=Gt.toHalfFloat(Math.max(0,S.heightAt(E,N))),D[V+2]=Gt.toHalfFloat(Math.exp(-(((E-S.centerline(N))/15)**2)))}const F=new wr(D,_,C,it,qe);F.unpackAlignment=1,F.generateMipmaps=!0,F.minFilter=Bt,F.magFilter=Te,F.needsUpdate=!0,a.spraySource.value=F,a.sprayBounds.value.copy(z)},resize(b,M){c.resize(b,M),x?.setSize(b,M),e.setSize(b,M),o.setSize(Math.max(1,Math.ceil(b/7)),Math.max(1,Math.ceil(M/7))),s.setSize(Math.ceil(b/8),Math.ceil(M/8)),t.setSize(s.width,s.height),r.setSize(Math.ceil(b/2),Math.ceil(M/2)),a.volumeSize.value.set(r.width,r.height),a.size.value.set(b,M)},draw(b,M,z,S,k,A,_){a.airSky.value=b.environment,a.skyPower.value=b.environmentIntensity,a.skyInverse.value.setFromMatrix4(y.makeRotationFromEuler(b.environmentRotation)).transpose(),a.sunPower.value.copy(S.color).multiplyScalar(S.intensity),a.filmFocus.value=M.userData.showcaseFocus??0,a.breezeTime.value=k,a.cameraWorld.value.copy(M.matrixWorld),a.canopyMap.value=z,a.sunDirection.value.subVectors(S.position,S.target.position).normalize(),a.invProjection.value.copy(M.projectionMatrixInverse);const C=M.projectionMatrix.elements;a.projectionScale.value.set(C[0]*.5,C[5]*.5);const D=Wa(M),F=2*D/C[5],U=a.filmFocus.value||6,T=M.userData.showcaseFStop??(a.filmFocus.value?2.8:3.5),R=M.userData.shutter,E=R?1/Math.sqrt(R.samples):1;if(a.lensScale.value=.5*e.height/F*D*D/(T*U)*E,n.setRenderTarget(e),n.render(b,M),a.sceneColor.value=c.resolve(n,g,m,v,M,k,A,_),a.shadowMap.value=S.shadow.map.depthTexture,a.sunMatrix.value.copy(S.shadow.matrix),g.material=h,n.setRenderTarget(r),n.render(m,v),g.material=d,n.setRenderTarget(o),n.render(m,v),a.filmFocus.value>0&&(g.material=f,n.setRenderTarget(s),n.render(m,v),g.material=u,n.setRenderTarget(t),n.render(m,v)),g.material=p,a.shutterWeight.value=R?1/R.samples:0,!R){n.setRenderTarget(null),n.render(m,v);return}x??=new lt(e.width,e.height,{type:qe,depthBuffer:!1});const N=n.autoClear;n.autoClear=!1,p.transparent=!0,p.blending=R.index===0?pn:ca,n.setRenderTarget(x),n.render(m,v),p.blending=pn,p.transparent=!1,n.autoClear=N,n.setRenderTarget(null),R.index===R.samples-1&&(w.uniforms.light.value=x.texture,g.material=w,n.render(m,v))}}}function Os(n,e,o,r,s){let t=992183;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),l=[[-8.2,-4.6,2.1,4.8,0],[-10.8,-2.2,2.6,2.4,0],[-11.2,.6,2.4,2.1,2],[-9.3,2.2,1.7,3.1,1],[-10.7,6.8,2,2.7,2],[-9.3,10.4,1.7,3.4,0],[-7.8,13.8,1.4,2.1,1],[-10.65,-6.2,1.45,2.55,1],[-12.4,-5.4,1.65,2,0],[-13.5,-2.8,1.46,1.85,2],[-7.6,-8.8,1.13,1.55,1],[-14.1,.2,2.4,1.9,0],[-12.9,3.4,2.2,1.6,1],[-9.7,-10.3,1.9,3.1,1],[-13.1,-12.3,2.1,1.3,2],[-11.5,-23.9,2.7,3.2,0],[6.1,4.8,1.2,1.8,0],[7.5,7.2,1.65,1.42,1],[8.5,9.95,1.45,2.06,0],[9.9,11.2,1.65,2.1,2],[8.35,13.6,1.4,2.16,1],[12.55,12,1.55,2.2,0],[10.1,1.1,1.7,2.6,2],[8.9,-3.2,1.45,2.7,0],[10.3,-8.9,1.8,2.5,1],[12.3,-10.2,2.3,3.1,0],[9.1,-23.3,2.4,3.2,0],[10.8,17.6,1.5,1.7,0]],i=new er({side:Se,map:s("forest-sprigs/blade-fibers.webp")});i.onBeforeCompile=h=>{h.uniforms.grassClock=o,h.uniforms.groveCover=r,h.vertexShader=`attribute vec2 blade;uniform float grassClock;varying vec3 grassWorld;varying vec2 bladeSurface;
`+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bladeSurface=blade;
      vec2 foot=instanceMatrix[3].xz;
      float gust=sin(grassClock*1.12+dot(foot,vec2(.45,.51)))+.34*sin(grassClock*2.+foot.x*1.3+position.z*3.);
      transformed.xz+=vec2(.052,.031)*blade.x*blade.x*gust;
      grassWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`),h.fragmentShader=`uniform sampler2D groveCover;varying vec3 grassWorld;varying vec2 bladeSurface;
`+ao+or+h.fragmentShader.replace("#include <color_fragment>",`
      float tip=bladeSurface.x;
      float straw=smoothstep(.02,.86,2.15*(vColor.r-vColor.g)+.82*bladeSurface.y-.20+.24*tip);
      vec3 pigment=mix(vec3(.70,1.15,.43),vec3(1.49,1.02,.54),straw);
      diffuseColor.rgb*=dot(vColor.rgb,vec3(.26,.63,.11))*pigment*mix(.59,1.05,sqrt(max(tip,0.)));`).replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      float sun=canopySun(groveCover,grassWorld,2.);
      reflectedLight.directDiffuse*=sun;`).replace("#include <opaque_fragment>",`
      #if NUM_DIR_LIGHTS > 0
        ${rr}
        outgoingLight+=leafSunlight(diffuseColor.rgb,normal,mat3(viewMatrix)*(cameraPosition-grassWorld),
          directionalLights[0].direction,directionalLights[0].color,sun*leafBeam,(.58+.34*tip)*(1.-.28*straw),mix(.28,.085,straw));
      #endif
      #include <opaque_fragment>`)};const c=[[],[],[]];for(const[h,p,m,g,v]of l){const y=Math.ceil(m*g*2.1);for(let x=0;x<y;x++){const w=a()*Math.PI*2,b=Math.sqrt(a()),M=h+m*b*Math.cos(w),z=p+g*b*Math.sin(w),S=(.61+.71*a())*(1.12-.32*b),k=a()*Math.PI*2,A=4+Math.floor(a()*7);for(let _=0;_<A;_++){const C=a()*Math.PI*2,D=.87*Math.sqrt(a()),F=M+D*Math.cos(C),U=z+D*Math.sin(C),T=e(F,U);if(T<.075||Math.abs(F)<17.5&&Math.abs(U+17-.3057*F)<3.6||F>-12.4&&F<-5.5&&Math.abs(U+9)<1.4)continue;const R=a()<.81?v:(v+1)%3;c[R].push([F,T,U,S*(.41+.59*a()),k+2.7*(a()-.5),a()])}}}const f=t;for(const[h,p,m,g,v]of[[10.5,19.16,1.12,.56,2],[11.13,18.65,.62,.83,1],[9.77,17.72,.53,1.04,2],[11.92,16.68,.6,.65,2],[10.13,16.21,.47,.93,1],[9.74,15.24,.43,.88,2],[11.68,19.36,.75,.43,0],[10.15,20.26,.69,.34,1]])for(let y=0;y<Math.ceil(m*g*23);y++){const x=6.28318*a(),w=Math.sqrt(a()),b=h+m*w*Math.cos(x),M=p+g*w*Math.sin(x),z=a()*6.28,S=(.41+.38*a())*(1.04-.28*w);for(let k=0;k<5;k++){const A=a()*6.28,_=.31*Math.sqrt(a()),C=b+_*Math.cos(A),D=M+_*Math.sin(A),F=e(C,D);if(F<.09||(C-10.18)**2/.14+(D-18.93)**2/.19<1||(C-11.41)**2/.16+(D-17.85)**2/.29<1)continue;const U=a()<.78?v:Math.floor(a()*3);c[U].push([C,F,D,S*(.74+.38*a()),z+.85*(a()-.5),a()])}}for(const[h,p,m,g,v]of[[10.04,16.99,.64,.58,1.04],[9.65,17.69,.39,.57,.99],[10.15,16.14,.35,.35,.8],[10.7,18.71,.48,.26,.84],[11.85,17.64,.4,.45,.61]]){const y=a()*6.28;for(let x=0;x<27;x++){const w=a()*6.28,b=Math.sqrt(a()),M=h+m*b*Math.cos(w),z=p+g*b*Math.sin(w);c[0].push([M,e(M,z),z,v*(1.12-.49*b)*(.64+.61*a()),y+1.6*a(),a(),!0])}}t=f;const u=new Fe,d=new ge;for(let h=0;h<3;h++){const p=[],m=[],g=[],v=[],y=[[.49,.3,.119],[.14,.197,.081],[.203,.224,.089]][h],x=[18,16,25][h];for(let M=0;M<x;M++){const z=a()*Math.PI*2,S=Math.cos(z),k=Math.sin(z),A=.15*Math.sqrt(a()),_=(.26+a()*.55)*[1.07,.94,.61][h],C=(.1+a()*.42)*[1.13,1.47,.94][h],D=(.005+a()*.008)*[.94,1.42,.71][h],F=Math.floor(a()*8),U=(a()-.5)*1.94,T=p.length/3,R=(F*.179+M*.618)%1;for(let E=0;E<=4;E++){const N=E/4,V=z+U*N,j=D*(.66+.5*Math.sin(N*Math.PI))*Math.sqrt(1-N*.998),I=S*(A+C*N*N)+.2*_*N*N,L=k*(A+C*N*N)+.045*_*N*N,H=_*(N-([.23,.38,.22][h]+.32*R)*N*N*N);for(let W=-1;W<=1;W++){const q=W===0?(.26+.44*R)*j:0;p.push(I-Math.sin(V)*j*W+S*q,H,L+Math.cos(V)*j*W+k*q),m.push(N,R),g.push((F+.5+.41*W)/8,.018+.963*N)}if(E)for(let W=0;W<2;W++){const q=T+3*(E-1)+W;v.push(q,q+1,q+3,q+1,q+4,q+3)}}}const w=new Re;for(const[M,z,S]of[["position",p,3],["blade",m,2],["uv",g,2]])w.setAttribute(M,new pe(z,S));w.setIndex(v),w.computeVertexNormals();const b=new _e(w,i,c[h].length);b.name=["Dry hillside grass","Water sedge","Woodland fescue"][h],b.receiveShadow=!0,c[h].forEach(([M,z,S,k,A,_,C],D)=>{u.position.set(M,z-.034,S),u.scale.set(k*(1.07+.31*_),k,k*(1.31-.38*_)),u.rotation.set(.11*(_-.5),A,.08*Math.sin(S)),d.setRGB(y[0]*(.73+.48*_),y[1]*(.79+.32*_),y[2]*(.65+.38*_)),C?(u.scale.x*=.9,u.scale.z*=.9,d.setRGB(.43+.42*_,.183+.2*_,.052+.055*_),M>11.4&&d.multiplyScalar(.71)):M>8&&M<14&&S>14.6&&S<21.6&&(u.scale.x*=1.16,u.scale.z*=1.1,u.scale.y*=.55+.24*_,u.rotation.z+=.19*Math.sin(S*2.3+M),d.r*=h===0?.62:.79,d.g*=h===0?.72:.86,d.b*=.83),u.updateMatrix(),b.setMatrixAt(D,u.matrix),b.setColorAt(D,d)}),n.add(b)}}const Fo=Math.PI*2,ko=new X(0,1,0),Do=(n,e,o)=>new X(n,e,o);function sr(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const xa=[{stem:[-4.5,-49.38,10.4,3.49,.255,.18,-.095,.032],survey:0},{stem:[.4,-53.8,14.7,3.7,.25,.26,.072,-.024],survey:2},{stem:[-3.68,-57.95,9.6,2.25,.19,.18,.058,.033],survey:0},{stem:[5.75,-45.45,13.1,3.69,.3,.26,-.104,.042],survey:1},{stem:[-31.8,-63.57,12.3,3.05,.265,.35,.074,-.033],survey:1},{stem:[-35.5,-67.15,10.75,2.48,.21,.24,-.055,.018],survey:0}];function qs(n){return[[-6.8,-53.9,4.7,1.42],[-1.55,-48.3,3.55,1.62],[2.9,-50.1,6.34,1.3],[5.5,-55.6,6.8,1.52],[8.46,-51.4,4.83,1.33],[-9.6,-58.3,3.63,1.38],[-28.85,-64.6,4.35,1.52],[-35.2,-61.4,7.1,1.39],[-38.2,-65,5.45,1.32],[-25.65,-68,4.51,1.26],[-15.51,-68,2.87,1.37],[-.54,-60.8,6.2,1.26],[8.63,-61.92,7.9,1.23],[3.92,-64.35,8.5,1.46]].map(([o,r,s,t],a)=>({x:o,z:r,h:s,width:t,angle:(a*2.144+.71)%Fo,y:n(o,r)-.13,tint:.38+.21*Math.sin(a*2.86),surveyed:!0}))}function Xs(n){for(const[e,o]of Object.entries(n))n[e]=o.filter(({x:r,z:s})=>s>-40||r<-47||r>17||s<-85)}function _n(){return{position:[],normal:[],uv:[],color:[],index:[]}}function Cn(n){const e=new Re;for(const[o,r]of[["position",3],["normal",3],["uv",2],["color",3]])e.setAttribute(o,new pe(n[o],r));return e.setIndex(n.index),e.computeBoundingSphere(),e}function lr(n,e,o,r){const s=n.position.length/3,t=Do(1,0,0),a=Do(0,0,0);let l=0;for(let i=0;i<e.length;i++){const c=e[i],f=e[Math.min(i+1,e.length-1)].clone().sub(e[Math.max(0,i-1)]).normalize();i&&(l+=c.distanceTo(e[i-1])),t.addScaledVector(f,-f.dot(t)).normalize(),a.crossVectors(f,t);for(let u=0;u<=r;u++){const d=Fo*u/r,h=t.clone().multiplyScalar(Math.cos(d)).addScaledVector(a,Math.sin(d)),p=c.clone().addScaledVector(h,o[i]);if(n.position.push(...p.toArray()),n.normal.push(...h.toArray()),n.uv.push(u/r,l*2.6),n.color.push(.72,.67,.55),u&&i){const m=s+i*(r+1)+u,g=m-r-2;n.index.push(g,g+1,m,g,m,m-1)}}}}function $s(n,e,o,r,s,t,a,l){const i=o.clone().sub(e),c=i.length(),f=n.position.length/3,u=t%2,d=1-Math.floor(t/2),h=[[0,0],[-.9,.3],[-.96,.68],[.04,1],[.96,.67],[.84,.28]];for(const[p,m]of h){const g=e.clone().addScaledVector(i,m).addScaledVector(r,p*c*.31).addScaledVector(s,Math.sin(m*Math.PI)*c*(.09-.11*p*p)+l*c*p*m*.12);g.y-=c*.14*m*m,n.position.push(...g.toArray());const v=s.clone().addScaledVector(r,.31*p-l*.1).normalize();n.normal.push(...v.toArray()),n.uv.push((u+.5+.5*p)*.5,(d+m)*.5),n.color.push(a,a*.97,a*.89)}n.index.push(f,f+1,f+2,f,f+2,f+3,f,f+3,f+4,f,f+4,f+5)}function Ks(n,e){const o=sr(n),r=_n(),s=_n(),t=(c,f)=>c+(f-c)*o(),a=c=>Do(Math.cos(c),0,Math.sin(c)),l=(c,f,u)=>c.clone().add(f).addScaledVector(ko,u),i=e===0?2:e===1?4:5;for(let c=0;c<i;c++){const f=c*2.39996+t(-.6,.6),u=c===0?1:t(.57,.91),d=e===0?.24:e===1?.4:.53,h=c===0?.022:t(.01,.018),p=a(f).multiplyScalar(c===0?0:t(.014,.038)),m=e===0?t(.36,.53):t(.12,.33),g=l(p,a(f).multiplyScalar(d*t(.1,.47)),u*.42),v=l(p,a(f+.33).multiplyScalar(d*t(.49,1.12)),u),y=new Vr(p,g,v);lr(r,y.getPoints(5),[1.31,1,.79,.59,.37,.09].map(w=>w*h),7);const x=e===0?9:7;for(let w=0;w<x;w++){const b=m+(1-m)*(w+o()*.63)/x,M=y.getPoint(b),z=f+w*2.4+t(-.65,.65),S=a(z),k=a(z+Math.PI/2),A=d*t(.65,1.3)*u*(.89-.58*Math.pow(b,2)),_=e===0?t(.12,.29):t(.08,.23),C=l(M,S.clone().multiplyScalar(A),_*u*(1.3-.6*b)),D=M.clone().lerp(C,.51).addScaledVector(ko,-.064*u).addScaledVector(k,t(-.06,.06)*u),F=new Vr(M,D,C),U=h*(1.03-.59*b)*.53;lr(r,F.getPoints(3),[U,U*.72,U*.42,U*.06],5);for(let T=0;T<5;T++){const R=.29+.69*(T+t(.12,.9))/5,E=F.getPoint(R),N=z+(T%2?1:-1)*t(.36,1.46),V=u*t(.12,.23)*(e===2?1.16:1),j=l(E,a(N).multiplyScalar(V),u*t(-.059,.136)),I=E.clone().lerp(j,.5).addScaledVector(ko,u*t(.001,.042));lr(r,[E,I,j],[U*.4,U*.19,65e-5],4);for(let L=0;L<4;L++){const H=.27+.66*L/3,W=H<.5?E.clone().lerp(I,2*H):I.clone().lerp(j,2*H-1),q=N+(L%2?1:-1)*t(.39,1.22),K=a(q).multiplyScalar(V*t(.48,.92));K.y=u*t(-.052,.049);const ee=W.clone().add(K);lr(r,[W,ee],[.0017*u,37e-5],3);const ae=e===0?7:8,ne=t(-.82,.82);for(let Q=0;Q<ae;Q++){const Y=(Q+t(.16,.83))/ae,$=W.clone().lerp(ee,Y),J=q+(Q%2?1:-1)*t(.53,1.43),te=a(J);te.y=t(-.67,.36),te.normalize();const ie=a(J+Math.PI/2).applyAxisAngle(te,ne+t(-.55,.55)),oe=Do(0,0,0).crossVectors(ie,te).normalize();oe.y<0&&oe.negate();const re=(e===0?.06:.08)*t(.63,1.16)*(.9+.13*Math.sin(Y*Math.PI)),ue=t(.78,1.09)*(.66+.28*R+.18*$.y);$s(s,$,$.clone().addScaledVector(te,re),ie,oe,Math.floor(4*o()),ue,t(-.65,.65))}}}}}return[Cn(r),Cn(s)]}function Ys(n,e,o){const r=n.onBeforeCompile;n.onBeforeCompile=s=>{r.call(n,s),s.uniforms.leafClock=e,s.vertexShader=`uniform float leafClock;
`+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 foot=instanceMatrix[3].xyz;
      float height=max(0.,position.y), phase=.215*foot.x+.304*foot.z;
      float wave=sin(leafClock*.83+phase)+.32*sin(leafClock*1.33+.71*phase);
      vec2 localWind=vec2(dot(normalize(instanceMatrix[0].xz),vec2(.84,.32)),dot(normalize(instanceMatrix[2].xz),vec2(.84,.32)));
      transformed.xz+=localWind*(.010*height*height*wave);
    `),o&&(s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      #if NUM_DIR_LIGHTS>0
        vec3 beam=directionalLights[0].color;
        float through=max(0.,-dot(normal,directionalLights[0].direction));
        reflectedLight.directDiffuse+=diffuseColor.rgb*beam*(.036*through);
      #endif
    `))},n.customProgramCacheKey=()=>o?"upper-coppice-leaves":"upper-coppice-wood"}function Rn(n,e,o,r,s,t,a){const l=new _e(n,e,r.length),i=new Fe,c=new ge;for(const[f,u]of r.entries())if(i.position.set(u.x,t(u.x,u.z)-.065,u.z),i.rotation.set(u.lean*.52,u.angle,u.lean,"YXZ"),i.scale.set(u.h*u.spread,u.h,u.h*u.spread*(.89+.17*Math.sin(u.angle)**2)),i.updateMatrix(),l.setMatrixAt(f,i.matrix),!a){const d=Z.smoothstep(u.gold,.22,.84);l.setColorAt(f,c.setRGB(.27+1.25*d,.54+.18*d,.4-.14*d))}return l.name=s,l.customDepthMaterial=o,l.castShadow=l.receiveShadow=!0,l}const Zs=[[-5.3,-47.9,2.4,1.8,3,2.25,.32],[-8.1,-51.7,2.8,1.7,5,2.15,.26],[-9.7,-54,2.3,1.9,4,2.66,.74],[-8,-58.5,2.9,1.6,5,2.03,.21],[-2.9,-46.2,2.6,1.25,3,1.23,.78],[3.7,-48,3.3,1.6,4,2.38,.54],[6.7,-51.8,2.5,2.9,4,3.57,.7],[2.9,-59.2,2.1,2.6,4,4.76,.74],[-26.4,-61.6,2.4,1.5,4,2.72,.54],[-30.8,-61.6,3.3,1.9,5,1.53,.24],[-23.9,-64.8,2.7,1.8,5,2.48,.76],[-18.2,-65.4,3.3,1.4,4,2.07,.85],[-14.3,-65.4,2.9,1.4,3,1.73,.46],[-28.1,-67.4,3.8,2.7,5,2.33,.3],[-31.4,-70.3,3.2,2.1,5,3.12,.52],[-21.6,-70,3.1,2,5,2.82,.55],[-14.4,-73.4,3.6,2.5,4,2.59,.5],[-6.6,-71.7,3.5,2,5,3.73,.31],[9.2,-56.1,4.5,2.7,7,3.1,.34],[-.65,-63,3.3,2,5,3.85,.45],[-37.9,-66.6,4.1,2.6,6,2.59,.4],[.55,-42,1.64,.96,3,1.05,.19],[3.62,-44.7,2.3,.83,4,1.33,.35],[-3,-44.3,1.54,.91,4,.95,.33],[-6.74,-47.8,1.65,.76,4,.84,.57]];function Js(n,e,o,r){const s=new er({map:o.bark,vertexColors:!0}),t=new er({map:o.leaves,vertexColors:!0,alphaTest:.32,alphaToCoverage:!0,side:Se}),a=new vo({depthPacking:xo}),l=new vo({depthPacking:xo,map:t.map,alphaTest:.4,side:Se});for(const[u,d]of[[s,!1],[t,!0],[a,!1],[l,!1]])Ys(u,r,d);const i=Array.from({length:5},()=>[]),c=sr(718342),f=[];for(const[u,d,h,p,m,g,v]of Zs)for(let y=0;y<m;y++){const x=c()*Fo,w=Math.sqrt((y+.45)/m),b=u+Math.cos(x)*h*w,M=d+Math.sin(x)*p*w;if(e(b,M)<.22||xa.some(({stem:k})=>Math.hypot(k[0]-b,k[1]-M)<1.2))continue;const z=g*(y===0?1.43:(1.08-.49*w)*(.67+.56*c())),S={x:b,z:M,h:z,spread:.86+.43*c(),angle:Fo*c(),gold:Z.clamp(v+.4*(c()-.5),0,1),lean:(c()-.5)*.31};i[y===0?z>3.1?0:1:2+Math.floor(3*c())].push(S),z>1.75&&f.push({x:b,z:M,h:z,y:e(b,M)-.06,width:.85,angle:S.angle,tint:S.gold,solidCrown:!0})}for(const[u,d]of i.entries()){const[h,p]=Ks(82935+u*912,u===0?0:u<=2?1:2);n.add(Rn(h,s,a,d,"Upper reach coppice stems",e,!0)),n.add(Rn(p,t,l,d,"Upper reach coppice foliage",e,!1))}return f}const Qs=[[-4.62,-46.2,2.36,.83,-.82,2,1.18,.25],[-1.45,-43.68,1.85,.7,.45,1,.95,.35],[-6.26,-49.68,1.7,.83,.76,2,1.42,.22],[2.67,-47.9,1.88,.73,.48,1,1.3,.42],[4.91,-43.22,2.18,1.03,-.53,2,1.27,.57],[-8.98,-55.6,2.1,.86,.28,2,1.24,.64],[-7.37,-59.9,2.26,.75,-.71,1,1.39,.62],[-28.9,-62.15,2.3,.86,.24,2,1.22,.39],[-23.5,-63.1,2.59,.8,-.12,2,1.47,.65],[-18.9,-65.45,2.49,.67,-.19,1,1.29,.78],[-32.6,-64.86,2.12,.93,.54,2,1.06,.35],[-15.35,-66.06,1.69,.72,.41,1,1.1,.61]];function ei(n,e,o,r,s){const t=sr(614781),a=new Fe,l=new ge,i=r.map(()=>[]);for(const[h,p,m,g,v,y,x,w]of Qs)for(let b=0;b<y;b++){const M=v+b*2.42+t()*.52,z=(b-.5*(y-1))*.91,S=h+z*Math.cos(v),k=p+z*Math.sin(v),A=Math.floor(t()*r.length);for(let _=0;_<12;_++){const C=_===0?0:Math.sqrt(t()),D=M+C*1.18+(_%2?1:-1)*(.34+.67*t()),F=Math.cos(D)*m*C,U=Math.sin(D)*g*C,T=S+F*Math.cos(v)-U*Math.sin(v),R=k+F*Math.sin(v)+U*Math.cos(v),E=e(T,R),N=(e(T+.13,R)-e(T-.13,R))/.26,V=(e(T,R+.13)-e(T,R-.13))/.26;if(E<.14||E-o(T,R)>.35||Math.hypot(N,V)>1.18)continue;const j=x*(_===0?1.38:Math.pow(1-.63*C,1.45)*(.6+.64*t())),I=Z.clamp(w+.35*(t()-.5)+.22*C,0,1);i[_===0||_%4?A:(A+1)%r.length].push([T,E,R,j,I,D+t(),N,V])}}for(const[h,p]of i.entries()){const m=new _e(r[h].geometry,s,p.length);for(const[g,[v,y,x,w,b,M,z,S]]of p.entries())a.position.set(v,y-.03,x),a.rotation.set(-.24*S+.16*Math.sin(M),M,.24*z+.17*Math.cos(M),"ZXY"),a.scale.set(w*(1.1+.4*b),w*(1.29-.36*b),w*(.88+.29*Math.sin(v*.8)**2)),a.updateMatrix(),m.setMatrixAt(g,a.matrix),m.setColorAt(g,l.setRGB(.22+.59*b,.43+.06*b,.27-.12*b));m.name="Upper reach bracken colonies",m.castShadow=m.receiveShadow=!0,n.add(m)}const c=new _e(r[2].geometry,s,16),f=Do(0,1,0),u=new zt;let d=0;for(let h=0;h<16;h++){const p=h/15,m=-4.7+4.45*p+.35*(t()-.5),g=-50.63+.97*p+.57*Math.sin(2.9*p)+.53*(t()-.5),v=e(m,g),y=e(m+.16,g)-e(m-.16,g),x=e(m,g+.16)-e(m,g-.16);if(Math.hypot(y,x)>.46)continue;f.set(-y,.32,-x).normalize(),u.setFromUnitVectors(ko,f),a.position.set(m,v-.012,g),a.rotation.set(0,.4+.65*t(),0),a.quaternion.premultiply(u);const w=.62+.46*t();a.scale.set(w*1.2,.16+.14*t(),w*.76),a.updateMatrix(),c.setMatrixAt(d,a.matrix),c.setColorAt(d++,l.setRGB(.45+.18*t(),.22+.07*t(),.11))}c.count=d,c.name="Lodged bracken beneath the upper meadow",c.castShadow=c.receiveShadow=!0,n.add(c)}function ti(n,e){const o=sr(414371),r=new Fe,s=Do(0,1,0),t=new zt,a=[[-4.41,-52.08,1.17,.86,.87,.67],[-3.37,-52.55,1.42,1.05,1.16,.84],[-2.35,-52.24,1.27,1.03,1.1,.89],[-1.54,-51.81,1.38,.76,.92,.75],[-.79,-51.15,1.2,.76,.74,.61],[-.23,-50.45,.77,.46,.68,.52],[-3.81,-50.96,.78,.7,.64,.58],[-4.46,-50.64,.65,.47,.51,.42]];for(const[l,i,c,f,u,d]of a){const h=-.31+o()*.6;for(let p=0;p<23;p++){const m=p*2.39996+.42*o(),g=Math.sqrt((p+.42*o())/23),v=c*g*Math.cos(m),y=f*g*Math.sin(m),x=l+v*Math.cos(h)-y*Math.sin(h),w=i+v*Math.sin(h)+y*Math.cos(h),b=e(x,w),M=(e(x+.16,w)-e(x-.16,w))/.32,z=(e(x,w+.16)-e(x,w-.16))/.32;if(Math.hypot(M,z)>1.38)continue;const S=p>13&&(y>0||x>-.9),k=1.28*u*(1.18-.43*g)*(.73+.51*o());s.set(-M,1,-z).normalize().lerp(ko,S?.14:.59).normalize(),t.setFromUnitVectors(ko,s),r.position.set(x,b-.036,w),r.rotation.set(0,.32+o()*(S?1.16:4.1),0),r.quaternion.premultiply(t),r.scale.set(k*(S?1.39:1.13),k*(S?.31:1.05),k*(.99+.28*o())),r.updateMatrix();const A=Math.floor(o()*3),_=Z.clamp(d+(S?.23:0)+.26*(o()-.5)-.19*g,0,1);n[A].push([r.matrix.clone(),_])}}}function oi(n,e,o,r){const s=sr(773901),t=new Fe,a=new ge,l=[],i=[[-3.33,-44.2,1.32,.47,-.72,.43],[-6.1,-47.22,2.01,.52,-.92,.64],[-2.07,-46.34,1.7,.62,.31,.73],[1.74,-42.42,1.83,.69,-.51,.48],[4.76,-45.36,2.01,.63,.46,.67],[-7.77,-50.92,1.35,.5,-.8,.4],[-10.03,-54.93,2.3,.75,-.71,.61],[-27.6,-61.57,1.85,.64,.22,.63],[-24.38,-62.1,2.1,.72,-.14,.75],[-21.83,-63.77,2.23,.68,.36,.54]];for(const[f,u,d,h,p,m]of i)for(let g=0;g<5;g++){const v=(g+.5)*.4-1,y=f+v*d*Math.cos(p),x=u+v*d*Math.sin(p);for(let w=0;w<11;w++){const b=Math.sqrt(s()),M=Fo*s(),z=Math.cos(M)*b*d*.37,S=Math.sin(M)*b*h,k=y+z*Math.cos(p)-S*Math.sin(p),A=x+z*Math.sin(p)+S*Math.cos(p),_=e(k,A);if(_<.12||_-o(k,A)>.29||Math.hypot(e(k+.2,A)-e(k-.2,A),e(k,A+.2)-e(k,A-.2))>.43)continue;const C=(.76-b*.32)*(.61+.69*s())*(1-.29*Math.abs(v));l.push([k,_,A,C,m+.21*(s()-.5),p+s()*Fo])}}const c=new _e(r.geometry,r.material,l.length);for(const[f,[u,d,h,p,m,g]]of l.entries()){t.position.set(u,d-.024,h),t.rotation.set(.16*Math.sin(g),g,.17*Math.cos(g),"YXZ");const v=p/.154;t.scale.set(v*(1.11+.28*m),v*.8,v*1.14),t.updateMatrix(),c.setMatrixAt(f,t.matrix),c.setColorAt(f,a.setRGB(.63+.52*m,.66+.04*m,.36-.13*m))}c.name="Upper reach sedge drifts",c.castShadow=c.receiveShadow=!0,n.add(c)}const ya=Math.PI*2,Fn=new X(0,1,0);function ba(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function ri(n,e,o,r,s,t){const a=new St;a.name="Confluence woodland floor";const l=new Map,i=.065,c={x0:-16.15,z0:-21.1,spacing:i,width:159,height:326};c.values=new Float32Array(c.width*c.height).fill(-1/0);const f=[["woody-floor",-10.97,-14.32,1.55,1.79,-.37,1.16],["moss-duff",-11.71,-15.91,1.14,1.61,.54,.92],["moss-duff",-9.76,-13.72,1.05,1.24,-.73,.87],["woody-floor",-8.77,-17.75,.86,1.62,-.29,.84],["moss-duff",-9.62,-18.93,.84,1.03,.59,.81],["moss-duff",-13.78,-2.84,1.1,1.73,-.23,.85],["woody-floor",-13.63,-4.22,1.21,1.31,.69,.83]];for(const[u,d,h,p,m,g,v]of f){const y=e.find(A=>A.name===u),x=y.geometry.clone(),w=x.attributes.position,b=x.attributes._border,M=Math.cos(g),z=Math.sin(g),S=new Float32Array(w.count);for(let A=0;A<w.count;A++){const _=w.getX(A),C=w.getZ(A),D=d+M*_*p-z*C*m,F=h+z*_*p+M*C*m,U=Math.hypot(_,C)+.075*Math.sin(C*5.6+_*2.7)+.052*Math.sin(_*8.2-C*2.3),T=(1-Z.smoothstep(U,.7,1.06))*Z.smoothstep(b.getX(A),.02,.63),R=Z.lerp(-.14,.064+w.getY(A)*v,T);S[A]=Z.smoothstep(T,.43,.94),w.setXYZ(A,D,o(D,F)+R,F)}if(x.deleteAttribute("_border"),r(x),x.computeBoundingBox(),x.computeBoundingSphere(),x.setAttribute("mulch",new Xe(S,1)),!l.has(u)){const A=y.material.clone(),_=y.material.onBeforeCompile;A.onBeforeCompile=C=>{_.call(A,C),C.uniforms.vergeLitter={value:t},C.vertexShader=`attribute float mulch;varying float matCover;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 matCover=mulch;`),C.fragmentShader=`uniform sampler2D vergeLitter;varying float matCover;
`+C.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            vec2 chart=vec2(gorgeWorld.x-.38*clamp(gorgeWorld.y,0.,4.)+.09*sin(gorgeWorld.z*.71+gorgeWorld.x*.31),
              gorgeWorld.z+.08*sin(gorgeWorld.x*.83-gorgeWorld.z*.27));
            float shade=.80+.075*sin(gorgeWorld.z*.83+gorgeWorld.x*.48)+.045*cos(gorgeWorld.z*.31-gorgeWorld.x*.81);
            vec3 duff=texture2D(vergeLitter,chart/6.).rgb*shade;
            vec3 leafBed=diffuseColor.rgb*vec3(.96,.79,.58);
            diffuseColor.rgb=mix(duff,leafBed,.82*matCover);`)},A.customProgramCacheKey=()=>"confluence-root-mat",l.set(u,A)}const k=new ye(x,l.get(u));k.name="Confluence leaf mould and fallen wood",k.receiveShadow=k.castShadow=!0,a.add(k),s(x,c)}n.add(a);for(let u=0;u<c.height;u++)for(let d=0;d<c.width;d++){const h=d+u*c.width;c.values[h]=Math.max(0,c.values[h]-o(c.x0+d*i,c.z0+u*i))}return(u,d)=>{const h=(u-c.x0)/i,p=(d-c.z0)/i,m=Math.floor(h),g=Math.floor(p);if(m<0||m>=c.width-1||g<0||g>=c.height-1)return 0;const v=m+g*c.width,y=c.values,x=c.width;return Z.lerp(Z.lerp(y[v],y[v+1],h-m),Z.lerp(y[v+x],y[v+x+1],h-m),p-g)}}const So=new Fe,Dn=new X,Pn=new zt,ni=new ge;function wa(n,e,o,r,s,t,a,l,i){const f=o(n,e);return Dn.set(o(n-.12,e)-o(n+.12,e),2*.12,o(n,e-.12)-o(n,e+.12)).normalize().lerp(Fn,1-l).normalize(),Pn.setFromUnitVectors(Fn,Dn),So.position.set(n,f-i,e),So.rotation.set(0,r,0),So.quaternion.premultiply(Pn),So.scale.set(s,t,a),So.updateMatrix(),So.matrix}function Io(n,e,o,r,s){if(!e||!o.length)return;const t=new _e(e.geometry,e.material,o.length);for(const[a,[l,i,c,f,u,d,h,p,m]]of o.entries())t.setMatrixAt(a,wa(l,i,s,c,f,u,d,h,p)),m&&t.setColorAt(a,ni.setRGB(...m));t.customDepthMaterial=e.customDepthMaterial,t.name=r,t.castShadow=t.receiveShadow=!0,t.computeBoundingSphere(),n.add(t)}const ai=[[-11.38,-14.75,1.48,1.19,.19,3],[-11.94,-15.55,1.31,1.15,.34,1],[-10.9,-13.8,.88,1.29,.3,4],[-10.14,-13.25,.59,1.2,.23,3],[-10.33,-15.73,.82,1.31,.56,2],[-9.58,-14.69,.54,1.21,.64,4],[-9.2,-18.58,1.13,1.05,.31,2],[-8.71,-17.74,.61,1.17,.53,4],[1.55,-42.62,.88,1.21,.25,3],[2.35,-42.11,.58,1.31,.42,4],[-13.7,-3.48,1.14,1.13,.29,3],[-13.06,-2.28,.77,1.32,.48,4]];function si(n,e){const o=[],r=[],s=[],t=new Map;n.traverse(d=>{d.name==="Upper reach coppice stems"&&o.push(d),d.name==="Upper reach coppice foliage"&&r.push(d),d.name==="Bank bracken colony"&&s.push(d);const h=d.name.match(/^Riverbank (shoot|branch|stem) /)?.[1];h&&!t.has(h)&&t.set(h,d)});const a=new St;a.name="Confluence and bend understory";const l=ba(859410);for(let d=0;d<o.length;d++){const h=[],p=[];for(const[m,g,v,y,x,w]of ai){if(w!==d)continue;const b=l()*ya,M=v*y,z=[m,g,b,M,v,M*.86,.14,.052];h.push(z),p.push([...z,[.31+.76*x,.6+.13*x,.3-.05*x]])}Io(a,o[d],h,"Rooted alder stools",e),Io(a,r[d],p,"Alder leaves at the confluence",e)}const i=[[-11.12,-14.08,.96,.67,.77,.31],[-10.99,-15.73,.91,.62,.8,.5],[-9.66,-13.76,.67,.46,.58,.65],[-8.8,-17.38,.67,.61,.54,.52],[-9.22,-18.93,.76,.51,.65,.28],[2.55,-42.43,1.08,.59,.77,.36],[-13.52,-3.24,.98,.79,.86,.42],[-13.26,-4.58,.96,.54,.81,.64]],c=[[],[],[]],f=s.map(()=>[]),u=[];for(const[d,[h,p,m,g,v,y]]of i.entries()){for(let x=0;x<13;x++){const w=x*2.39996+.39*l(),b=Math.sqrt((x+.5)/13),M=h+m*b*Math.cos(w),z=p+g*b*Math.sin(w),S=v*(.27+.47*l())*(1.07-.26*b),k=S*(1+.35*l());c[(d+x)%3].push([M,z,w,k,S,k*(.77+.28*l()),.47,.019,[.67+.22*y,.73+.11*y,.45]])}for(let x=0;x<(d===1||d===4?3:6);x++){const w=.79+d*.48+x*2.39,b=x===0?0:.3+.45*l(),M=h+m*b*Math.cos(w),z=p+g*b*Math.sin(w),S=v*(x===0?1.62:(1.02-.54*b)*(.62+.55*l())),k=Z.clamp(y+.36*(l()-.5),0,1),A=[M,z,w,S*(1.29+.24*k),S*(1.2-.27*k),S*(.95+.2*l()),.38,.022,[.54+.52*k,.69+.08*k,.46-.17*k]];x===0&&(d===0||d===4)?u.push(A):f.length&&f[(x+d*2)%f.length].push(A)}}["shoot","branch","stem"].forEach((d,h)=>Io(a,t.get(d),c[h],"Low woodland runners",e));for(const[d,h]of f.entries())Io(a,s[d],h,"Confluence fern runners",e);u.push([-10.52,-14.62,1.17,2.06,1.71,1.63,.43,.026,[.63,.78,.45]],[-9.76,-15.19,3.78,1.37,.85,1.08,.59,.024,[.95,.72,.4]],[-9,-17.28,4.18,1.48,1.19,1.5,.4,.021,[.73,.82,.52]],[-13.18,-3.72,2.91,1.86,1.67,1.71,.32,.025,[.71,.88,.6]]),Io(a,n.getObjectByName("Opening bracken"),u,"Divided bracken on the woodland verge",e),n.add(a)}function ii(n,e){const o=ba(540612),r=[[-11.08,-14.96,1.08,.64,.87,.61],[-10.28,-14.31,.77,.51,.67,.76],[-9.75,-15.79,.91,.67,.78,.79],[-8.65,-17.13,.77,.44,.53,.46],[-8.89,-18.68,.81,.58,.67,.76],[1.46,-42.09,1.3,.69,.98,.66],[2.92,-42.26,.89,.62,.71,.75],[-13.59,-3.2,1.31,.77,.93,.62],[-12.97,-4.48,.91,.63,.83,.76]];for(const[s,t,a,l,i,c]of r){const f=o()*ya;for(let u=0;u<21;u++){const d=u*2.39996+.29*o(),h=Math.sqrt((u+.46)/21),p=s+a*h*Math.cos(d),m=t+l*h*Math.sin(d),g=i*(1.27-.61*h)*(.68+.62*o()),v=u>13&&Math.sin(d)>.22,y=wa(p,m,e,f+.4*d,g*(v?1.39:.99),g*(v?.36:1.06),g*.97,v?.83:.41,.031);n[Math.floor(o()*3)].push([y.clone(),Z.clamp(c+.22*(o()-.55)+(v?.13:0),0,1)])}}}const ci=[[9.63,17.82,.91,1.26,28,1.07,.88],[10.94,18.65,.94,.53,13,.69,.76],[10.2,15.74,.83,1.33,21,.76,.64],[8.87,13.61,.57,1.49,14,.72,.46],[10.65,10.4,1.15,2.87,34,.84,.51],[8.52,6.66,.78,1.64,19,.72,.6],[12.13,1.7,.9,2.15,23,.88,.49],[11.22,-5.8,1.3,1.9,24,.72,.65],[-7.72,1.88,1.15,2.54,44,1.18,.79],[-9.08,5.01,1.74,1.64,35,.91,.73],[-8.35,-3.01,1.18,2.18,46,1.2,.86],[-9.57,-6.22,1.25,1.28,35,.94,.83],[-7.52,-11.15,.8,1.65,21,.82,.63],[-9.78,-13.05,1.15,1.15,22,.72,.64],[-9.84,10.35,1.68,2.01,36,.78,.54],[9.66,22.1,.84,2.67,22,.69,.56],[-10.8,2.12,2.45,2.52,63,1.38,.82],[-11.7,-1.63,2.11,1.91,51,1.31,.79],[-11.2,6.8,1.8,2.51,43,1.36,.75],[-9.4,-11.8,1.24,2.16,41,1.31,.64],[10.17,14.1,1.42,1.22,27,1.24,.82],[11.44,17.53,.79,1.33,22,1.3,.8]];function li(n,e,o,r,s,t){const a=e[0].material;a.vertexColors=!0,a.side=Se,a.shadowSide=Se,a.alphaToCoverage=!0,a.map.anisotropy=8;const l=`
    vec3 foot=instanceMatrix[3].xyz;
    meadowZ=foot.z;
    float progress=clamp(_wind.r,0.,1.);
    float gust=sin(meadowTime*.78-dot(foot.xz,vec2(.16,.088)))+.34*sin(meadowTime*1.39-.51*foot.z);
    vec2 axis=vec2(dot(normalize(instanceMatrix[0].xz),vec2(.88,.47)),dot(normalize(instanceMatrix[2].xz),vec2(.88,.47)));
    float flutter=sin(meadowTime*2.63+6.283*_wind.g+foot.x*.4);
    transformed.xz+=axis*(.046*gust*progress*progress+.007*flutter*_wind.b);
    transformed.y-=.009*abs(gust)*progress*progress;`,i=`attribute vec4 _wind;uniform float meadowTime;varying float meadowZ;
`,c=`
    if(meadowZ< -40.){
      vec2 texels=vec2(textureSize(map,0));
      float footprint=max(length(dFdx(vMapUv)*texels),length(dFdy(vMapUv)*texels));
      float threshold=mix(alphaTest,.075,smoothstep(1.5,16.,footprint));
      float edge=max(.018,.44*fwidth(diffuseColor.a));
      diffuseColor.a=smoothstep(threshold,threshold+edge,diffuseColor.a);
      if(diffuseColor.a<.015)discard;
    }else{
      #include <alphatest_fragment>
    }`;a.onBeforeCompile=m=>{m.uniforms.meadowTime=s,m.uniforms.groveCover=t,m.vertexShader=i+`attribute float drySeason;varying vec2 tissue;varying vec3 meadowWorld;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      ${l}
      meadowWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      tissue=vec2(drySeason*.62+.36*_wind.w+.22*progress-.10,progress);`),m.fragmentShader=`uniform sampler2D groveCover;varying vec2 tissue;varying vec3 meadowWorld;varying float meadowZ;
`+ao+or+m.fragmentShader.replace("#include <alphatest_fragment>",c).replace("#include <color_fragment>",`#include <color_fragment>
        if(meadowZ< -40.){
          vec2 texels=vec2(textureSize(map,0));
          float span=max(length(dFdx(vMapUv)*texels),length(dFdy(vMapUv)*texels));
          diffuseColor.rgb/=mix(1.,max(.075,diffuseColor.a),smoothstep(1.5,12.,span));
        }
        float dry=smoothstep(.28,.70,tissue.x),v=dot(diffuseColor.rgb,vec3(.24,.65,.11));
        float grain=sqrt(max(0.,v));
        // As chlorophyll recedes, ochre blades remain alongside more weathered
        // straw. The latter follows the measured dry-grass reflectance range.
        vec3 ochre=v*vec3(1.73,.85,.30)+grain*vec3(.145,.062,.028);
        vec3 straw=v*vec3(1.54,1.08,.63)+grain*vec3(.24,.15,.10);
        vec3 mature=mix(ochre,straw,smoothstep(.71,.96,tissue.x));
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.92,.95,.73),min(mature,vec3(.84)),dry);
        float lightHole=canopySun(groveCover,meadowWorld,1.);
      `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse*=lightHole;reflectedLight.directSpecular*=lightHole*.25;`).replace("#include <opaque_fragment>",`
        #if NUM_DIR_LIGHTS>0
          ${rr}
          outgoingLight+=leafSunlight(diffuseColor.rgb,normal,normalize(vViewPosition),directionalLights[0].direction,
            directionalLights[0].color,leafBeam*lightHole,mix(.78,.61,dry),mix(.23,.09,dry));
        #endif
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"autumn-meadow";const f=new vo({map:a.map,alphaTest:a.alphaTest,side:Se,depthPacking:xo});f.onBeforeCompile=m=>{m.uniforms.meadowTime=s,m.vertexShader=i+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+l),m.fragmentShader=`varying float meadowZ;
`+m.fragmentShader.replace("#include <alphatest_fragment>",c)};let u=385096;const d=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,h=[[],[],[]],p=new Fe;for(const[m,g,v,y,x,w,b]of ci){const M=d()*Math.PI,z=d()*6.28;for(let S=0;S<x;S++){const k=d()*Math.PI*2,A=Math.sqrt(d()),_=m+v*(Math.cos(k)*A+.18*Math.sin(2.5*k+z)),C=g+y*Math.sin(k)*A,D=o(_,C);if(D<.07||r.some(R=>Math.hypot(_-R.x,C-R.z)<R.r*.72)||Math.hypot(o(_+.14,C)-o(_-.14,C),o(_,C+.14)-o(_,C-.14))/.28>1.18)continue;const U=Math.min(2,Math.floor(2.65*d())),T=1.18*w*(1.24-.47*A)*(.7+.62*d());p.position.set(_,D-.035-.025*T,C),p.rotation.set(.17*(d()-.5),M+(d()-.5)*4.8,.19*(d()-.5)),p.scale.set(T*(.71+.38*d()),T,T*(.73+.34*d())),p.updateMatrix(),h[U].push([p.matrix.clone(),Z.clamp(b+.16*(d()-.5)-.19*A*A,0,1)])}}ti(h,o),ii(h,o);for(const[m,g]of h.entries()){const v=e[m].geometry;v.setAttribute("drySeason",new ro(new Float32Array(g.map(x=>x[1])),1));const y=new _e(v,a,g.length);y.name="Bank grasses and seed heads",g.forEach(([x],w)=>y.setMatrixAt(w,x)),y.castShadow=y.receiveShadow=!0,y.customDepthMaterial=f,y.computeBoundingSphere(),n.add(y)}}function ui(n,e=!1){const o=n[0].index!==null,r=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),t={},a={},l=n[0].morphTargetsRelative,i=new Re;i.morphTargetsRelative=l;let c=0;for(let f=0;f<n.length;++f){const u=n[f];let d=0,h=0;if(o!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;t[p]===void 0&&(t[p]=[]),t[p].push(u.attributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(o)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;i.addGroup(c,p,f),c+=p}}if(o){let f=0;const u=[];for(let d=0;d<n.length;++d){const h=n[d].index;for(let p=0;p<h.count;++p)u.push(h.getX(p)+f);f+=n[d].attributes.position.count}i.setIndex(u)}for(const f in t){const u=Ln(t[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;i.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u!==0){i.morphAttributes=i.morphAttributes||{},i.morphAttributes[f]=[];for(let d=0;d<u;++d){const h=[];for(let m=0;m<a[f].length;++m)h.push(a[f][m][d]);const p=Ln(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;i.morphAttributes[f].push(p)}}}return i}function Ln(n){let e,o,r,s=-1,t=0;for(let c=0;c<n.length;++c){const f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=f.itemSize),o!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=f.normalized),r!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;t+=f.count*o}const a=new e(t),l=new Xe(a,o,r);let i=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const u=i/o;for(let d=0,h=f.count;d<h;d++)for(let p=0;p<o;p++){const m=f.getComponent(d,p);l.setComponent(d+u,p,m)}}else a.set(f.array,i);i+=f.count*o}return s!==void 0&&(l.gpuType=s),l}function Bn(n,e){if(e===Oa)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===jr||e===ua){let o=n.getIndex();if(o===null){const t=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)t.push(l);n.setIndex(t),o=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const r=o.count-2,s=[];if(e===jr)for(let t=1;t<=r;t++)s.push(o.getX(0)),s.push(o.getX(t)),s.push(o.getX(t+1));else for(let t=0;t<r;t++)t%2===0?(s.push(o.getX(t)),s.push(o.getX(t+1)),s.push(o.getX(t+2))):(s.push(o.getX(t+2)),s.push(o.getX(t+1)),s.push(o.getX(t)));return s.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function fi(n){const e=new Map,o=new Map,r=n.clone();return Ma(n,r,function(s,t){e.set(t,s),o.set(s,t)}),r.traverse(function(s){if(!s.isSkinnedMesh)return;const t=s,a=e.get(s),l=a.skeleton.bones;t.skeleton=a.skeleton.clone(),t.bindMatrix.copy(a.bindMatrix),t.skeleton.bones=l.map(function(i){return o.get(i)}),t.bind(t.skeleton,t.bindMatrix)}),r}function Ma(n,e,o){o(n,e);for(let r=0;r<n.children.length;r++)Ma(n.children[r],e.children[r],o)}class an extends qa{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(o){return new gi(o)}),this.register(function(o){return new vi(o)}),this.register(function(o){return new xi(o)}),this.register(function(o){return new Ai(o)}),this.register(function(o){return new _i(o)}),this.register(function(o){return new Ci(o)}),this.register(function(o){return new bi(o)}),this.register(function(o){return new wi(o)}),this.register(function(o){return new Mi(o)}),this.register(function(o){return new Si(o)}),this.register(function(o){return new mi(o)}),this.register(function(o){return new zi(o)}),this.register(function(o){return new yi(o)}),this.register(function(o){return new Ti(o)}),this.register(function(o){return new ki(o)}),this.register(function(o){return new hi(o)}),this.register(function(o){return new En(o,de.EXT_MESHOPT_COMPRESSION)}),this.register(function(o){return new En(o,de.KHR_MESHOPT_COMPRESSION)}),this.register(function(o){return new Ri(o)})}load(e,o,r,s){const t=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Zo.extractUrlBase(e);a=Zo.resolveURL(c,this.path)}else a=Zo.extractUrlBase(e);this.manager.itemStart(e);const l=function(c){s?s(c):console.error(c),t.manager.itemError(e),t.manager.itemEnd(e)},i=new ct(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType("arraybuffer"),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,function(c){try{t.parse(c,a,function(f){o(f),t.manager.itemEnd(e)},l)}catch(f){l(f)}},r,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,o,r,s){let t;const a={},l={},i=new TextDecoder;if(typeof e=="string")t=JSON.parse(e);else if(e instanceof ArrayBuffer)if(i.decode(new Uint8Array(e,0,4))===Sa){try{a[de.KHR_BINARY_GLTF]=new Fi(e)}catch(u){s&&s(u);return}t=JSON.parse(a[de.KHR_BINARY_GLTF].content)}else t=JSON.parse(i.decode(e));else t=e;if(t.asset===void 0||t.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Wi(t,{path:o||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,a[u.name]=!0}if(t.extensionsUsed)for(let f=0;f<t.extensionsUsed.length;++f){const u=t.extensionsUsed[f],d=t.extensionsRequired||[];switch(u){case de.KHR_MATERIALS_UNLIT:a[u]=new pi;break;case de.KHR_DRACO_MESH_COMPRESSION:a[u]=new Di(t,this.dracoLoader);break;case de.KHR_TEXTURE_TRANSFORM:a[u]=new Pi;break;case de.KHR_MESH_QUANTIZATION:a[u]=new Li;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(r,s)}parseAsync(e,o){const r=this;return new Promise(function(s,t){r.parse(e,o,s,t)})}}function di(){let n={};return{get:function(e){return n[e]},add:function(e,o){n[e]=o},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function De(n,e,o){const r=n.json.materials[e];return r.extensions&&r.extensions[o]?r.extensions[o]:null}const de={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class hi{constructor(e){this.parser=e,this.name=de.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,o=this.parser.json.nodes||[];for(let r=0,s=o.length;r<s;r++){const t=o[r];t.extensions&&t.extensions[this.name]&&t.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,t.extensions[this.name].light)}}_loadLight(e){const o=this.parser,r="light:"+e;let s=o.cache.get(r);if(s)return s;const t=o.json,i=((t.extensions&&t.extensions[this.name]||{}).lights||[])[e];let c;const f=new ge(16777215);i.color!==void 0&&f.setRGB(i.color[0],i.color[1],i.color[2],Et);const u=i.range!==void 0?i.range:0;switch(i.type){case"directional":c=new fa(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $a(f),c.distance=u;break;case"spot":c=new Xa(f),c.distance=u,i.spot=i.spot||{},i.spot.innerConeAngle=i.spot.innerConeAngle!==void 0?i.spot.innerConeAngle:0,i.spot.outerConeAngle=i.spot.outerConeAngle!==void 0?i.spot.outerConeAngle:Math.PI/4,c.angle=i.spot.outerConeAngle,c.penumbra=1-i.spot.innerConeAngle/i.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+i.type)}return c.position.set(0,0,0),_t(c,i),i.intensity!==void 0&&(c.intensity=i.intensity),c.name=o.createUniqueName(i.name||"light_"+e),s=Promise.resolve(c),o.cache.add(r,s),s}getDependency(e,o){if(e==="light")return this._loadLight(o)}createNodeAttachment(e){const o=this,r=this.parser,t=r.json.nodes[e],l=(t.extensions&&t.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(i){return r._getNodeRef(o.cache,l,i)})}}class pi{constructor(){this.name=de.KHR_MATERIALS_UNLIT}getMaterialType(){return Xo}extendParams(e,o,r){const s=[];e.color=new ge(1,1,1),e.opacity=1;const t=o.pbrMetallicRoughness;if(t){if(Array.isArray(t.baseColorFactor)){const a=t.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Et),e.opacity=a[3]}t.baseColorTexture!==void 0&&s.push(r.assignTexture(e,"map",t.baseColorTexture,Xt))}return Promise.all(s)}}class mi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);return r===null||r.emissiveStrength!==void 0&&(o.emissiveIntensity=r.emissiveStrength),Promise.resolve()}}class gi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];if(r.clearcoatFactor!==void 0&&(o.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(o,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(o.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(o,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(o,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const t=r.clearcoatNormalTexture.scale;o.clearcoatNormalScale=new Ae(t,t)}return Promise.all(s)}}class vi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return o.diffuseRoughness=r.diffuseRoughnessFactor!==void 0?r.diffuseRoughnessFactor:0,r.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(o,"diffuseRoughnessMap",r.diffuseRoughnessTexture)),Promise.all(s)}}class xi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_DISPERSION}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);return r===null||(o.dispersion=r.dispersion!==void 0?r.dispersion:0),Promise.resolve()}}class yi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return r.iridescenceFactor!==void 0&&(o.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(o,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(o.iridescenceIOR=r.iridescenceIor),r.iridescenceThicknessMinimum!==void 0&&(o.iridescenceThicknessMinimum=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(o.iridescenceThicknessMaximum=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(o,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class bi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_SHEEN}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];if(o.sheenColor=new ge(0,0,0),o.sheenRoughness=0,o.sheen=1,r.sheenColorFactor!==void 0){const t=r.sheenColorFactor;o.sheenColor.setRGB(t[0],t[1],t[2],Et)}return r.sheenRoughnessFactor!==void 0&&(o.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(o,"sheenColorMap",r.sheenColorTexture,Xt)),r.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(o,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class wi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return r.transmissionFactor!==void 0&&(o.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(o,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class Mi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_VOLUME}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];o.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(o,"thicknessMap",r.thicknessTexture)),o.attenuationDistance=r.attenuationDistance||1/0;const t=r.attenuationColor||[1,1,1];return o.attenuationColor=new ge().setRGB(t[0],t[1],t[2],Et),Promise.all(s)}}class Si{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_IOR}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);return r===null||(o.ior=r.ior!==void 0?r.ior:1.5,o.ior===0&&(o.ior=1e3)),Promise.resolve()}}class zi{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_SPECULAR}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];o.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(this.parser.assignTexture(o,"specularIntensityMap",r.specularTexture));const t=r.specularColorFactor||[1,1,1];return o.specularColor=new ge().setRGB(t[0],t[1],t[2],Et),r.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(o,"specularColorMap",r.specularColorTexture,Xt)),Promise.all(s)}}class ki{constructor(e){this.parser=e,this.name=de.EXT_MATERIALS_BUMP}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return o.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(this.parser.assignTexture(o,"bumpMap",r.bumpTexture)),Promise.all(s)}}class Ti{constructor(e){this.parser=e,this.name=de.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return De(this.parser,e,this.name)!==null?gt:null}extendMaterialParams(e,o){const r=De(this.parser,e,this.name);if(r===null)return Promise.resolve();const s=[];return r.anisotropyStrength!==void 0&&(o.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(o.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(o,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class Ai{constructor(e){this.parser=e,this.name=de.KHR_TEXTURE_BASISU}loadTexture(e){const o=this.parser,r=o.json,s=r.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const t=s.extensions[this.name],a=o.options.ktx2Loader;if(!a){if(r.extensionsRequired&&r.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return o.loadTextureImage(e,t.source,a)}}class _i{constructor(e){this.parser=e,this.name=de.EXT_TEXTURE_WEBP}loadTexture(e){const o=this.name,r=this.parser,s=r.json,t=s.textures[e];if(!t.extensions||!t.extensions[o])return null;const a=t.extensions[o],l=s.images[a.source];let i=r.textureLoader;if(l.uri){const c=r.options.manager.getHandler(l.uri);c!==null&&(i=c)}return r.loadTextureImage(e,a.source,i)}}class Ci{constructor(e){this.parser=e,this.name=de.EXT_TEXTURE_AVIF}loadTexture(e){const o=this.name,r=this.parser,s=r.json,t=s.textures[e];if(!t.extensions||!t.extensions[o])return null;const a=t.extensions[o],l=s.images[a.source];let i=r.textureLoader;if(l.uri){const c=r.options.manager.getHandler(l.uri);c!==null&&(i=c)}return r.loadTextureImage(e,a.source,i)}}class En{constructor(e,o){this.name=o,this.parser=e}loadBufferView(e){const o=this.parser.json,r=o.bufferViews[e];if(r.extensions&&r.extensions[this.name]){const s=r.extensions[this.name],t=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(o.extensionsRequired&&o.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return t.then(function(l){const i=s.byteOffset||0,c=s.byteLength||0,f=s.count,u=s.byteStride,d=new Uint8Array(l,i,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,d,s.mode,s.filter).then(function(h){return h.buffer}):a.ready.then(function(){const h=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(h),f,u,d,s.mode,s.filter),h})})}else return null}}class Ri{constructor(e){this.name=de.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const o=this.parser.json,r=o.nodes[e];if(!r.extensions||!r.extensions[this.name]||r.mesh===void 0)return null;const s=o.meshes[r.mesh];for(const c of s.primitives)if(c.mode!==ht.TRIANGLES&&c.mode!==ht.TRIANGLE_STRIP&&c.mode!==ht.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=r.extensions[this.name].attributes,l=[],i={};for(const c in a)l.push(this.parser.getDependency("accessor",a[c]).then(f=>(i[c]=f,i[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{const f=c.pop(),u=f.isGroup?f.children:[f],d=c[0].count,h=[];for(const p of u){const m=new Ee,g=new X,v=new zt,y=new X(1,1,1),x=new _e(p.geometry,p.material,d);for(let b=0;b<d;b++)i.TRANSLATION&&g.fromBufferAttribute(i.TRANSLATION,b),i.ROTATION&&v.fromBufferAttribute(i.ROTATION,b),i.SCALE&&y.fromBufferAttribute(i.SCALE,b),x.setMatrixAt(b,m.compose(g,v,y));let w=null;for(const b in i)if(b==="_COLOR_0"){const M=i[b];x.instanceColor=new ro(M.array,M.itemSize,M.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(w===null){const z=x.geometry;w=new Re,w.name=z.name;for(const S in z.attributes)w.setAttribute(S,z.attributes[S]);for(const S in z.morphAttributes)w.morphAttributes[S]=z.morphAttributes[S];z.index!==null&&w.setIndex(z.index),w.morphTargetsRelative=z.morphTargetsRelative;for(const S of z.groups)w.addGroup(S.start,S.count,S.materialIndex);z.boundingBox!==null&&(w.boundingBox=z.boundingBox.clone()),z.boundingSphere!==null&&(w.boundingSphere=z.boundingSphere.clone()),w.drawRange.start=z.drawRange.start,w.drawRange.count=z.drawRange.count,w.userData=Object.assign({},z.userData),x.geometry=w}const M=i[b];w.setAttribute(b,new ro(M.array,M.itemSize,M.normalized))}Fe.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),h.push(x)}return f.isGroup?(f.clear(),f.add(...h),f):h[0]}))}}const Sa="glTF",Vo=12,Un={JSON:1313821514,BIN:5130562};class Fi{constructor(e){this.name=de.KHR_BINARY_GLTF,this.content=null,this.body=null;const o=new DataView(e,0,Vo),r=new TextDecoder;if(this.header={magic:r.decode(new Uint8Array(e.slice(0,4))),version:o.getUint32(4,!0),length:o.getUint32(8,!0)},this.header.magic!==Sa)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Vo,t=new DataView(e,Vo);let a=0;for(;a<s;){const l=t.getUint32(a,!0);a+=4;const i=t.getUint32(a,!0);if(a+=4,i===Un.JSON){const c=new Uint8Array(e,Vo+a,l);this.content=r.decode(c)}else if(i===Un.BIN){const c=Vo+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Di{constructor(e,o){if(!o)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=de.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=o,this.dracoLoader.preload()}decodePrimitive(e,o){const r=this.json,s=this.dracoLoader,t=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},i={},c={};for(const f in a){const u=Hr[f]||f.toLowerCase();l[u]=a[f]}for(const f in e.attributes){const u=Hr[f]||f.toLowerCase();if(a[f]!==void 0){const d=r.accessors[e.attributes[f]],h=To[d.componentType];c[u]=h.name,i[u]=d.normalized===!0}}return o.getDependency("bufferView",t).then(function(f){return new Promise(function(u,d){s.decodeDracoFile(f,function(h){for(const p in h.attributes){const m=h.attributes[p],g=i[p];g!==void 0&&(m.normalized=g)}u(h)},l,c,Et,d)})})}}class Pi{constructor(){this.name=de.KHR_TEXTURE_TRANSFORM}extendTexture(e,o){if((o.texCoord===void 0||o.texCoord===e.channel)&&o.offset===void 0&&o.rotation===void 0&&o.scale===void 0)return e;if(e=e.clone(),o.texCoord!==void 0&&(e.channel=o.texCoord),o.offset!==void 0&&e.offset.fromArray(o.offset),o.rotation!==void 0&&(e.rotation=o.rotation),o.scale!==void 0&&e.repeat.fromArray(o.scale),o.rotation!==void 0){const r=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*r,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*r,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Li{constructor(){this.name=de.KHR_MESH_QUANTIZATION}}class za extends hs{constructor(e,o,r,s){super(e,o,r,s)}copySampleValue_(e){const o=this.resultBuffer,r=this.sampleValues,s=this.valueSize,t=e*s*3+s;for(let a=0;a!==s;a++)o[a]=r[t+a];return o}interpolate_(e,o,r,s){const t=this.resultBuffer,a=this.sampleValues,l=this.valueSize,i=l*2,c=l*3,f=s-o,u=(r-o)/f,d=u*u,h=d*u,p=e*c,m=p-c,g=-2*h+3*d,v=h-d,y=1-g,x=v-d+u;for(let w=0;w!==l;w++){const b=a[m+w+l],M=a[m+w+i]*f,z=a[p+w+l],S=a[p+w]*f;t[w]=y*b+x*M+g*z+v*S}return t}}const Bi=new zt;class Ei extends za{interpolate_(e,o,r,s){const t=super.interpolate_(e,o,r,s);return Bi.fromArray(t).normalize().toArray(t),t}}const ht={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},To={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nn={9728:Lt,9729:Te,9984:Ja,9985:Za,9986:Ya,9987:Bt},In={33071:Qa,33648:nr,10497:ut},Dr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ui={CUBICSPLINE:void 0,LINEAR:da,STEP:ds},Pr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ni(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mr})),n.DefaultMaterial}function uo(n,e,o){for(const r in o.extensions)n[r]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[r]=o.extensions[r])}function _t(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ii(n,e,o){let r=!1,s=!1,t=!1;for(let c=0,f=e.length;c<f;c++){const u=e[c];if(u.POSITION!==void 0&&(r=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(t=!0),r&&s&&t)break}if(!r&&!s&&!t)return Promise.resolve(n);const a=[],l=[],i=[];for(let c=0,f=e.length;c<f;c++){const u=e[c];if(r){const d=u.POSITION!==void 0?o.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?o.getDependency("accessor",u.NORMAL):n.attributes.normal;l.push(d)}if(t){const d=u.COLOR_0!==void 0?o.getDependency("accessor",u.COLOR_0):n.attributes.color;i.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(i)]).then(function(c){const f=c[0],u=c[1],d=c[2];return r&&(n.morphAttributes.position=f),s&&(n.morphAttributes.normal=u),t&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function Vi(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let o=0,r=e.weights.length;o<r;o++)n.morphTargetInfluences[o]=e.weights[o];if(e.extras&&Array.isArray(e.extras.targetNames)){const o=e.extras.targetNames;if(n.morphTargetInfluences.length===o.length){n.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++)n.morphTargetDictionary[o[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ji(n){let e;const o=n.extensions&&n.extensions[de.KHR_DRACO_MESH_COMPRESSION];if(o?e="draco:"+o.bufferView+":"+o.indices+":"+Lr(o.attributes):e=n.indices+":"+Lr(n.attributes)+":"+n.mode,n.targets!==void 0)for(let r=0,s=n.targets.length;r<s;r++)e+=":"+Lr(n.targets[r]);return e}function Lr(n){let e="";const o=Object.keys(n).sort();for(let r=0,s=o.length;r<s;r++)e+=o[r]+":"+n[o[r]]+";";return e}function Wr(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gi(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Hi=new Ee;class Wi{constructor(e={},o={}){this.json=e,this.extensions={},this.plugins={},this.options=o,this.cache=new di,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let r=!1,s=-1,t=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const l=navigator.userAgent;r=/^((?!chrome|android).)*safari/i.test(l)===!0;const i=l.match(/Version\/(\d+)/);s=r&&i?parseInt(i[1],10):-1,t=l.indexOf("Firefox")>-1,a=t?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||r&&s<17||t&&a<98?(this.textureLoader=new pt(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ct(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,o){const r=this,s=this.json,t=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([r.getDependencies("scene"),r.getDependencies("animation"),r.getDependencies("camera")])}).then(function(a){const l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:r,userData:{}};return uo(t,l,s),_t(l,s),Promise.all(r._invokeAll(function(i){return i.afterRoot&&i.afterRoot(l)})).then(function(){for(const i of l.scenes)i.updateMatrixWorld();e(l)})}).catch(o)}_markDefs(){const e=this.json.nodes||[],o=this.json.skins||[],r=this.json.meshes||[];for(let s=0,t=o.length;s<t;s++){const a=o[s].joints;for(let l=0,i=a.length;l<i;l++)e[a[l]].isBone=!0}for(let s=0,t=e.length;s<t;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(r[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,o){o!==void 0&&(e.refs[o]===void 0&&(e.refs[o]=e.uses[o]=0),e.refs[o]++)}_getNodeRef(e,o,r){if(e.refs[o]<=1)return r;const s=r.clone(),t=(a,l)=>{const i=this.associations.get(a);i!=null&&this.associations.set(l,i);for(const[c,f]of a.children.entries())t(f,l.children[c])};return t(r,s),s.name+="_instance_"+e.uses[o]++,s}_invokeOne(e){const o=Object.values(this.plugins);o.push(this);for(let r=0;r<o.length;r++){const s=e(o[r]);if(s)return s}return null}_invokeAll(e){const o=Object.values(this.plugins);o.unshift(this);const r=[];for(let s=0;s<o.length;s++){const t=e(o[s]);t&&r.push(t)}return r}getDependency(e,o){const r=e+":"+o;let s=this.cache.get(r);if(!s){switch(e){case"scene":s=this.loadScene(o);break;case"node":s=this._invokeOne(function(t){return t.loadNode&&t.loadNode(o)});break;case"mesh":s=this._invokeOne(function(t){return t.loadMesh&&t.loadMesh(o)});break;case"accessor":s=this.loadAccessor(o);break;case"bufferView":s=this._invokeOne(function(t){return t.loadBufferView&&t.loadBufferView(o)});break;case"buffer":s=this.loadBuffer(o);break;case"material":s=this._invokeOne(function(t){return t.loadMaterial&&t.loadMaterial(o)});break;case"texture":s=this._invokeOne(function(t){return t.loadTexture&&t.loadTexture(o)});break;case"skin":s=this.loadSkin(o);break;case"animation":s=this._invokeOne(function(t){return t.loadAnimation&&t.loadAnimation(o)});break;case"camera":s=this.loadCamera(o);break;default:if(s=this._invokeOne(function(t){return t!=this&&t.getDependency&&t.getDependency(e,o)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(r,s)}return s}getDependencies(e){let o=this.cache.get(e);if(!o){const r=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];o=Promise.all(s.map(function(t,a){return r.getDependency(e,a)})),this.cache.add(e,o)}return o}loadBuffer(e){const o=this.json.buffers[e],r=this.fileLoader;if(o.type&&o.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+o.type+" buffer type is not supported.");if(o.uri===void 0&&e===0)return Promise.resolve(this.extensions[de.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(t,a){r.load(Zo.resolveURL(o.uri,s.path),t,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+o.uri+'".'))})})}loadBufferView(e){const o=this.json.bufferViews[e];return this.getDependency("buffer",o.buffer).then(function(r){const s=o.byteLength||0,t=o.byteOffset||0;return r.slice(t,t+s)})}loadAccessor(e){const o=this,r=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Dr[s.type],l=To[s.componentType],i=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new Xe(c,a,i))}const t=[];return s.bufferView!==void 0?t.push(this.getDependency("bufferView",s.bufferView)):t.push(null),s.sparse!==void 0&&(t.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),t.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(t).then(function(a){const l=a[0],i=Dr[s.type],c=To[s.componentType],f=c.BYTES_PER_ELEMENT,u=f*i,d=s.byteOffset||0,h=s.bufferView!==void 0?r.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let m,g;if(h&&h!==u){const v=Math.floor(d/h),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+v+":"+s.count;let x=o.cache.get(y);x||(m=new c(l,v*h,s.count*h/f),x=new en(m,h/f),o.cache.add(y,x)),g=new oo(x,i,d%h/f,p)}else l===null?m=new c(s.count*i):m=new c(l,d,s.count*i),g=new Xe(m,i,p);if(s.sparse!==void 0){const v=Dr.SCALAR,y=To[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,b=new y(a[1],x,s.sparse.count*v),M=new c(a[2],w,s.sparse.count*i);l!==null&&(g=new Xe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let z=0,S=b.length;z<S;z++){const k=b[z];if(g.setX(k,M[z*i]),i>=2&&g.setY(k,M[z*i+1]),i>=3&&g.setZ(k,M[z*i+2]),i>=4&&g.setW(k,M[z*i+3]),i>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const o=this.json,r=this.options,t=o.textures[e].source,a=o.images[t];let l=this.textureLoader;if(a.uri){const i=r.manager.getHandler(a.uri);i!==null&&(l=i)}return this.loadTextureImage(e,t,l)}loadTextureImage(e,o,r){const s=this,t=this.json,a=t.textures[e],l=t.images[o],i=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[i])return this.textureCache[i];const c=this.loadImageSource(o,r).then(function(f){f.flipY=!1,f.name=a.name||l.name||"",f.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(f.name=l.uri);const d=(t.samplers||{})[a.sampler]||{};return f.magFilter=Nn[d.magFilter]||Te,f.minFilter=Nn[d.minFilter]||Bt,f.wrapS=In[d.wrapS]||ut,f.wrapT=In[d.wrapT]||ut,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Lt&&f.minFilter!==Te,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[i]=c,c}loadImageSource(e,o){const r=this,s=this.json,t=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],l=self.URL||self.webkitURL;let i=a.uri||"",c=!1,f;if(o.isKTX2Loader===!0&&a.bufferView!==void 0)f=r.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(h,p){o.parse(d,h,p)})});else{if(a.bufferView!==void 0)i=r.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const h=new Blob([d],{type:a.mimeType});return i=l.createObjectURL(h),i});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(i).then(function(d){return new Promise(function(h,p){let m=h;o.isImageBitmapLoader===!0&&(m=function(g){const v=new mn(g);v.needsUpdate=!0,h(v)}),o.load(Zo.resolveURL(d,t.path),m,void 0,p)})})}const u=f.then(function(d){return c===!0&&l.revokeObjectURL(i),_t(d,a),d.userData.mimeType=a.mimeType||Gi(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",i),d});return this.sourceCache[e]=u,u}assignTexture(e,o,r,s){const t=this;return this.getDependency("texture",r.index).then(function(a){if(!a)return null;if(r.texCoord!==void 0&&r.texCoord>0&&(a=a.clone(),a.channel=r.texCoord),t.extensions[de.KHR_TEXTURE_TRANSFORM]){const l=r.extensions!==void 0?r.extensions[de.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const i=t.associations.get(a);a=t.extensions[de.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),t.associations.set(a,i)}}return s!==void 0&&(a.colorSpace=s),e[o]=a,a})}assignFinalMaterial(e){const o=e.geometry;let r=e.material;const s=o.attributes.tangent===void 0,t=o.attributes.color!==void 0,a=o.attributes.normal===void 0;if(e.isPoints){const l="PointsMaterial:"+r.uuid;let i=this.cache.get(l);i||(i=new es,Rr.prototype.copy.call(i,r),i.color.copy(r.color),i.map=r.map,i.sizeAttenuation=!1,this.cache.add(l,i)),r=i}else if(e.isLine){const l="LineBasicMaterial:"+r.uuid;let i=this.cache.get(l);i||(i=new ts,Rr.prototype.copy.call(i,r),i.color.copy(r.color),i.map=r.map,this.cache.add(l,i)),r=i}if(s||t||a){let l="ClonedMaterial:"+r.uuid+":";s&&(l+="derivative-tangents:"),t&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let i=this.cache.get(l);i||(i=r.clone(),t&&(i.vertexColors=!0),a&&(i.flatShading=!0),s&&(i.normalScale&&(i.normalScale.y*=-1),i.clearcoatNormalScale&&(i.clearcoatNormalScale.y*=-1)),this.cache.add(l,i),this.associations.set(i,this.associations.get(r))),r=i}e.material=r}getMaterialType(){return tt}loadMaterial(e){const o=this,r=this.json,s=this.extensions,t=r.materials[e];let a;const l={},i=t.extensions||{},c=[];if(i[de.KHR_MATERIALS_UNLIT]){const u=s[de.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(l,t,o))}else{const u=t.pbrMetallicRoughness||{};if(l.color=new ge(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],Et),l.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(o.assignTexture(l,"map",u.baseColorTexture,Xt)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(o.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(o.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}t.doubleSided===!0&&(l.side=Se);const f=t.alphaMode||Pr.OPAQUE;if(f===Pr.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,f===Pr.MASK&&(l.alphaTest=t.alphaCutoff!==void 0?t.alphaCutoff:.5)),t.normalTexture!==void 0&&a!==Xo&&(c.push(o.assignTexture(l,"normalMap",t.normalTexture)),l.normalScale=new Ae(1,1),t.normalTexture.scale!==void 0)){const u=t.normalTexture.scale;l.normalScale.set(u,u)}if(t.occlusionTexture!==void 0&&a!==Xo&&(c.push(o.assignTexture(l,"aoMap",t.occlusionTexture)),t.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=t.occlusionTexture.strength)),t.emissiveFactor!==void 0&&a!==Xo){const u=t.emissiveFactor;l.emissive=new ge().setRGB(u[0],u[1],u[2],Et)}return t.emissiveTexture!==void 0&&a!==Xo&&c.push(o.assignTexture(l,"emissiveMap",t.emissiveTexture,Xt)),Promise.all(c).then(function(){const u=new a(l);return t.name&&(u.name=t.name),_t(u,t),o.associations.set(u,{materials:e}),t.extensions&&uo(s,u,t),u})}createUniqueName(e){const o=os.sanitizeNodeName(e||"");return o in this.nodeNamesUsed?o+"_"+ ++this.nodeNamesUsed[o]:(this.nodeNamesUsed[o]=0,o)}loadGeometries(e){const o=this,r=this.extensions,s=this.primitiveCache;function t(l){return r[de.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,o).then(function(i){return Vn(i,l,o)})}const a=[];for(let l=0,i=e.length;l<i;l++){const c=e[l],f=ji(c),u=s[f];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[de.KHR_DRACO_MESH_COMPRESSION]?d=t(c):d=Vn(new Re,c,o),c.mode===ht.TRIANGLE_STRIP?d=d.then(h=>Bn(h,ua)):c.mode===ht.TRIANGLE_FAN&&(d=d.then(h=>Bn(h,jr))),s[f]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const o=this,r=this.json,s=this.extensions,t=r.meshes[e],a=t.primitives,l=[];for(let i=0,c=a.length;i<c;i++){const f=a[i].material===void 0?Ni(this.cache):this.getDependency("material",a[i].material);l.push(f)}return l.push(o.loadGeometries(a)),Promise.all(l).then(async function(i){const c=i.slice(0,i.length-1),f=i[i.length-1],u=[];for(let h=0,p=f.length;h<p;h++){const m=f[h],g=a[h];let v;const y=c[h];if(g.mode===ht.TRIANGLES||g.mode===ht.TRIANGLE_STRIP||g.mode===ht.TRIANGLE_FAN||g.mode===void 0){const x=t.isSkinnedMesh===!0,w=m.hasAttribute("skinIndex")&&m.hasAttribute("skinWeight");x&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=x&&w?new rs(m,y):new ye(m,y),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(g.mode===ht.LINES)v=new ns(m,y);else if(g.mode===ht.LINE_STRIP)v=new as(m,y);else if(g.mode===ht.LINE_LOOP)v=new ss(m,y);else if(g.mode===ht.POINTS)v=new tn(m,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&Vi(v,t),v.name=o.createUniqueName(t.name||"mesh_"+e),_t(v,t),g.extensions&&uo(s,v,g),o.assignFinalMaterial(v),u.push(v)}for(let h=0,p=u.length;h<p;h++)o.associations.set(u[h],{meshes:e,primitives:h});if(u.length===1)return t.extensions&&uo(s,u[0],t),u[0];const d=new St;t.extensions&&uo(s,d,t),o.associations.set(d,{meshes:e});for(let h=0,p=u.length;h<p;h++)d.add(u[h]);return d})}loadCamera(e){let o;const r=this.json.cameras[e],s=r[r.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return r.type==="perspective"?o=new is(Z.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):r.type==="orthographic"&&(o=new cs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),r.name&&(o.name=this.createUniqueName(r.name)),_t(o,r),Promise.resolve(o)}loadSkin(e){const o=this.json.skins[e],r=[];for(let s=0,t=o.joints.length;s<t;s++)r.push(this._loadNodeShallow(o.joints[s]));return o.inverseBindMatrices!==void 0?r.push(this.getDependency("accessor",o.inverseBindMatrices)):r.push(null),Promise.all(r).then(function(s){const t=s.pop(),a=s,l=[],i=[];for(let c=0,f=a.length;c<f;c++){const u=a[c];if(u){l.push(u);const d=new Ee;t!==null&&d.fromArray(t.array,c*16),i.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',o.joints[c])}return new ls(l,i)})}loadAnimation(e){const o=this.json,r=this,s=o.animations[e],t=s.name?s.name:"animation_"+e,a=[],l=[],i=[],c=[],f=[];for(let u=0,d=s.channels.length;u<d;u++){const h=s.channels[u],p=s.samplers[h.sampler],m=h.target,g=m.node,v=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;m.node!==void 0&&(a.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",v)),i.push(this.getDependency("accessor",y)),c.push(p),f.push(m))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(i),Promise.all(c),Promise.all(f)]).then(function(u){const d=u[0],h=u[1],p=u[2],m=u[3],g=u[4],v=[];for(let x=0,w=d.length;x<w;x++){const b=d[x],M=h[x],z=p[x],S=m[x],k=g[x];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const A=r._createAnimationTracks(b,M,z,S,k);if(A)for(let _=0;_<A.length;_++)v.push(A[_])}const y=new us(t,void 0,v);return _t(y,s),y})}createNodeMesh(e){const o=this.json,r=this,s=o.nodes[e];return s.mesh===void 0?null:r.getDependency("mesh",s.mesh).then(function(t){const a=r._getNodeRef(r.meshCache,s.mesh,t);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let i=0,c=s.weights.length;i<c;i++)l.morphTargetInfluences[i]=s.weights[i]}),a})}loadNode(e){const o=this.json,r=this,s=o.nodes[e],t=r._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,f=l.length;c<f;c++)a.push(r.getDependency("node",l[c]));const i=s.skin===void 0?Promise.resolve(null):r.getDependency("skin",s.skin);return Promise.all([t,Promise.all(a),i]).then(function(c){const f=c[0],u=c[1],d=c[2];d!==null&&f.traverse(function(h){h.isSkinnedMesh&&h.bind(d,Hi)});for(let h=0,p=u.length;h<p;h++)f.add(u[h]);if(f.userData.pivot!==void 0&&u.length>0){const h=f.userData.pivot,p=u[0];f.pivot=new X().fromArray(h),f.position.x-=h[0],f.position.y-=h[1],f.position.z-=h[2],p.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){const o=this.json,r=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const t=o.nodes[e],a=t.name?s.createUniqueName(t.name):"",l=[],i=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return i&&l.push(i),t.camera!==void 0&&l.push(s.getDependency("camera",t.camera).then(function(c){return s._getNodeRef(s.cameraCache,t.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let f;if(t.isBone===!0?f=new fs:c.length>1?f=new St:c.length===1?f=c[0]:f=new Fe,f!==c[0])for(let u=0,d=c.length;u<d;u++)f.add(c[u]);if(t.name&&(f.userData.name=t.name,f.name=a),_t(f,t),t.extensions&&uo(r,f,t),t.matrix!==void 0){const u=new Ee;u.fromArray(t.matrix),f.applyMatrix4(u)}else t.translation!==void 0&&f.position.fromArray(t.translation),t.rotation!==void 0&&f.quaternion.fromArray(t.rotation),t.scale!==void 0&&f.scale.fromArray(t.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(t.mesh!==void 0&&s.meshCache.refs[t.mesh]>1){const u=s.associations.get(f);s.associations.set(f,{...u})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const o=this.extensions,r=this.json.scenes[e],s=this,t=new St;r.name&&(t.name=s.createUniqueName(r.name)),_t(t,r),r.extensions&&uo(o,t,r);const a=r.nodes||[],l=[];for(let i=0,c=a.length;i<c;i++)l.push(s.getDependency("node",a[i]));return Promise.all(l).then(function(i){for(let f=0,u=i.length;f<u;f++){const d=i[f];d.parent!==null?t.add(fi(d)):t.add(d)}const c=f=>{const u=new Map;for(const[d,h]of s.associations)(d instanceof Rr||d instanceof mn)&&u.set(d,h);return f.traverse(d=>{const h=s.associations.get(d);h!=null&&u.set(d,h)}),u};return s.associations=c(t),t})}_createAnimationTracks(e,o,r,s,t){const a=[],l=e.name?e.name:e.uuid,i=[];function c(h){h.morphTargetInfluences&&i.push(h.name?h.name:h.uuid)}Yt[t.path]===Yt.weights?(c(e),e.isGroup&&e.children.forEach(c)):i.push(l);let f;switch(Yt[t.path]){case Yt.weights:f=vn;break;case Yt.rotation:f=xn;break;case Yt.translation:case Yt.scale:f=gn;break;default:r.itemSize===1?f=vn:f=gn;break}const u=s.interpolation!==void 0?Ui[s.interpolation]:da,d=this._getArrayFromAccessor(r);for(let h=0,p=i.length;h<p;h++){const m=new f(i[h]+"."+Yt[t.path],o.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let o=e.array;if(e.normalized){const r=Wr(o.constructor),s=new Float32Array(o.length);for(let t=0,a=o.length;t<a;t++)s[t]=o[t]*r;o=s}return o}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(r){const s=this instanceof xn?Ei:za;return new s(this.times,this.values,this.getValueSize()/3,r)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Oi(n,e,o){const r=e.attributes,s=new on;if(r.POSITION!==void 0){const l=o.json.accessors[r.POSITION],i=l.min,c=l.max;if(i!==void 0&&c!==void 0){if(s.set(new X(i[0],i[1],i[2]),new X(c[0],c[1],c[2])),l.normalized){const f=Wr(To[l.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const t=e.targets;if(t!==void 0){const l=new X,i=new X;for(let c=0,f=t.length;c<f;c++){const u=t[c];if(u.POSITION!==void 0){const d=o.json.accessors[u.POSITION],h=d.min,p=d.max;if(h!==void 0&&p!==void 0){if(i.setX(Math.max(Math.abs(h[0]),Math.abs(p[0]))),i.setY(Math.max(Math.abs(h[1]),Math.abs(p[1]))),i.setZ(Math.max(Math.abs(h[2]),Math.abs(p[2]))),d.normalized){const m=Wr(To[d.componentType]);i.multiplyScalar(m)}l.max(i)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}n.boundingBox=s;const a=new Sr;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Vn(n,e,o){const r=e.attributes,s=[];function t(a,l){return o.getDependency("accessor",a).then(function(i){n.setAttribute(l,i)})}for(const a in r){const l=Hr[a]||a.toLowerCase();l in n.attributes||s.push(t(r[a],l))}if(e.indices!==void 0&&!n.index){const a=o.getDependency("accessor",e.indices).then(function(l){n.setIndex(l)});s.push(a)}return yn.workingColorSpace!==Et&&"COLOR_0"in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yn.workingColorSpace}" not supported.`),_t(n,e),Oi(n,e,o),Promise.all(s).then(function(){return e.targets!==void 0?Ii(n,e.targets,o):n})}async function qi(n,e){const o=new an,[r,s]=await Promise.all(["dead_tree_trunk_02","dry_branches_medium_01"].map(f=>o.loadAsync("/daiya-river-nikko/gorge/"+f+"/model.gltf"))),t=[...r.scene.children,...s.scene.children];for(const f of new Set(t.map(u=>u.material)))f.map.anisotropy=8,f.onBeforeCompile=u=>{u.vertexShader=`varying float timberY;
`+u.vertexShader.replace("#include <project_vertex>",`timberY=(modelMatrix*vec4(transformed,1.)).y;
#include <project_vertex>`),u.fragmentShader=`varying float timberY;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=mix(vec3(.30,.34,.35),vec3(.88,.86,.80),smoothstep(.02,.33,timberY));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(.26,roughnessFactor,smoothstep(.02,.33,timberY));`)};const a=new X(0,1,0),l=new X,i=new X;function c(f,u,d,h,p){const m=t[f].clone(),g=e(u,d);l.set(e(u-.55,d)-e(u+.55,d),1.1,e(u,d-.55)-e(u,d+.55)).normalize(),m.position.set(u,g,d),m.quaternion.setFromUnitVectors(a,l),m.rotateY(h),m.scale.setScalar(p),m.updateMatrix();const v=m.geometry.getAttribute("position"),y=[];for(let x=0;x<v.count;x+=9)i.fromBufferAttribute(v,x).applyMatrix4(m.matrix),y.push(e(i.x,i.z)-i.y);y.sort((x,w)=>x-w),m.position.y+=y[Math.floor(y.length*.985)]-.035,m.castShadow=m.receiveShadow=!0,n.add(m)}c(0,7.85,6.55,1.22,.92);for(const[f,u,d,h,p]of[[3,7.02,5.55,-.82,1.22],[2,7.5,5.67,1.12,1.26],[1,7.85,7.78,.29,.92],[3,-6.9,-2.44,.62,1.47],[1,-7.1,-2.15,-.73,1.05],[2,-7.6,1.7,1.05,1.09],[1,7.3,-9.8,-.73,1.32],[3,7.8,-10.7,1.72,1.1],[3,-6.1,14.2,1.41,1.35]])c(f,u,d,h,p)}const jn=[[0,0],[1,0],[1,1],[0,1],[.5,.5]],Xi=[0,1,4,1,2,4,2,3,4,3,0,4],$i=[0,1,3,1,2,3],Gn="/daiya-river-nikko/gorge/canopy-survey/";async function Ki(){const n=new ct().setResponseType("arraybuffer"),e=JSON.parse(await new ct().loadAsync(Gn+"survey.json")),o=await Promise.all(e.models.map(async r=>{const s=await n.loadAsync(Gn+r.file),t=new Uint32Array(s),a=t[0],l=1+19*a,i=t[l],c=t[l+1],f=l+2+8*i;if(t.length!==f+c)throw new Error("Incomplete conifer shoot survey");return{...r,charts:new Float32Array(s,4,19*a),chartIds:new Uint32Array(s,4,19*a),count:a,branches:new Float32Array(s,(l+2)*4,8*i),indices:t.subarray(f)}}));return{...e,models:o}}function Yi(n,e,o){const r=n.spread/e.radius,s=Math.cos(n.angle),t=Math.sin(n.angle),a=e.green/e.height,l=e.centers.map(([f,u],d,h)=>{const p=d/(h.length-1),m=p<a?n.crown*p/a:n.crown+(1-n.crown)*(p-a)/(1-a),g=o(m);return[g.x-r*(f*s+u*t),g.y,g.z-r*(-f*t+u*s)]}),i=e.height/(l.length-1),c=new X;return(f,u,d,h,p=null)=>{const m=f[u],g=f[u+1],v=f[u+2],y=Z.clamp(g/i,0,l.length-1),x=Math.min(Math.floor(y),l.length-2),w=y-x,b=l[x],M=l[x+1];if(d[h]=b[0]+(M[0]-b[0])*w+r*(m*s+v*t),d[h+1]=b[1]+(M[1]-b[1])*w,d[h+2]=b[2]+(M[2]-b[2])*w+r*(-m*t+v*s),p){const z=f[u+3],S=f[u+5],k=(s*z+t*S)/r,A=(-t*z+s*S)/r,_=(i*f[u+4]-(M[0]-b[0])*k-(M[2]-b[2])*A)/(M[1]-b[1]);c.set(k,_,A).normalize().toArray(p,h)}}}function Hn(n){const e={},o=new Re;for(const[r,s]of[["position",3],["normal",3],["color",3],["uv",2],["flex",3]])e[r]=new Float32Array(n*s),o.setAttribute(r,new Xe(e[r],s));return{geometry:o,...e}}function Wn(n,e,o,r,s,t){const a=Math.max(0,(o-n.y)/n.h),l=Math.hypot(e-n.x-a*n.h*n.leanX,r-n.z-a*n.h*n.leanZ);s[t]=n.h*.0045*a*a,s[t+1]=.018*l,s[t+2]=n.phase}function On(n,e,o,r,s=!1){const t=n.models[o],a=Yi(e,t,r),l=Hn(t.branches.length/8);for(let w=0;w<t.branches.length/8;w++){const b=3*w;a(t.branches,w*8,l.position,b,l.normal),l.uv[2*w]=t.branches[8*w+6],l.uv[2*w+1]=t.branches[8*w+7],l.color.set([.79,.76,.69],b),Wn(e,l.position[b],l.position[b+1],l.position[b+2],l.flex,b)}l.geometry.setIndex(new Xe(t.indices,1)),l.geometry.computeBoundingSphere();const i=Hn(5*t.count),c=new Float32Array(15*t.count),f=s?$i:Xi,u=5*t.count<=65536?Uint16Array:Uint32Array,d=new Uint8Array(5*t.count),h=new u(f.length*t.count),p=new Float32Array(3),m=new Float32Array(3),g=new X,v=new X,y=new X,x=new X;for(let w=0;w<t.count;w++){const b=19*w,M=t.chartIds[b+18],z=M%n.cols,S=n.rows-1-Math.floor(M/n.cols);a(t.charts,b+15,p,0),Wn(e,...p,m,0);const k=(p[1]-e.y)/e.h,_=(.84+.14*Math.min(1,Math.hypot(p[0]-e.x,p[2]-e.z)/e.spread)+.075*k)*(.97+.07*Math.sin(e.phase+2.1));for(let D=0;D<5;D++){const F=w*5+D,U=3*F;a(t.charts,b+3*D,i.position,U);for(let T=0;T<3;T++)c[U+T]=i.position[U+T]-p[T];i.flex.set(m,U),i.color.set([_,_*1.016,_*.966],U),i.uv[F*2]=(z+jn[D][0])/n.cols,i.uv[F*2+1]=(S+jn[D][1])/n.rows,d[F]=Math.round(255*n.coverage[M])}const C=15*w;g.fromArray(i.position,C),v.fromArray(i.position,C+3).sub(g),y.fromArray(i.position,C+9).sub(g),x.crossVectors(v,y).normalize();for(let D=0;D<5;D++)x.toArray(i.normal,C+3*D);for(let D=0;D<f.length;D++)h[f.length*w+D]=w*5+f[D]}return i.geometry.setAttribute("leafOffset",new Xe(c,3)),i.geometry.setAttribute("leafCoverage",new Xe(d,1,!0)),i.geometry.setIndex(new Xe(h,1)),i.geometry.computeBoundingSphere(),i.geometry.boundingSphere.radius+=.35,{wood:l.geometry,foliage:i.geometry}}function Zi(n,e,o,r,s){const t=[],a=new Map;for(const c of e){if(!c.surveyed&&(c.h<7||c.z<-43||c.z>45||Math.abs(c.x)>34)){t.push(c);continue}const f=Math.floor(c.x/14)+","+Math.floor(c.z/14);a.has(f)||a.set(f,[]),a.get(f).push(c)}const l=new Fe,i=new ge;for(const c of a.values())for(const[f,u,d,h]of o){const p=new _e(u,d,c.length);for(let m=0;m<c.length;m++){const g=c[m],v=g.h*g.width*s/(2*r.radius);l.position.set(g.x,g.y,g.z),l.rotation.set(0,g.angle,0),l.scale.set(v,g.h/r.height,v),l.updateMatrix(),p.setMatrixAt(m,l.matrix),i.setRGB(.89+.14*g.tint,.93+.1*g.tint,.88+.11*g.tint),p.setColorAt(m,i)}p.name=f,h&&(p.customDepthMaterial=h),p.castShadow=p.receiveShadow=!0,n.add(p)}return t}const Zt=2*Math.PI,qn=41,ho=128,Ji=.487,Xn=.578,{lerp:Ao,smoothstep:ur,clamp:mr}=Z,Qi=[["position",3],["normal",3],["uv",2],["flex",3],["color",3],["barkFrame",4],["rootField",4],["rootMetric",2]];function ec(n,e,o,r){const s=[],t=new Map,a=new Map,l=n.position;function i(f,u,d){const h=l.length/3;for(const[p,m]of Qi){const g=n[p];for(let v=0;v<m;v++)g.push(Ao(g[f*m+v],g[u*m+v],d))}return h}function c(f,u){const d=Math.max(f,u)*2097152+Math.min(f,u);if(t.has(d))return t.get(d);const h=(r-l[3*f+1])/(l[3*u+1]-l[3*f+1]),p=i(f,u,h);t.set(d,p);const m=3*p;return a.set(Math.round(l[m]*1e4)+","+Math.round(l[m+2]*1e4),p),p}for(let f=0;f<e.length;f+=3){const u=e[f]+o,d=e[f+1]+o,h=e[f+2]+o,p=l[u*3+1]>=r,m=l[d*3+1]>=r,g=l[h*3+1]>=r;if(p&&m&&g){s.push(u,d,h);continue}if(!p&&!m&&!g)continue;const v=[u,d,h],y=[];for(let x=0;x<3;x++){const w=v[x],b=v[(x+1)%3],M=l[3*w+1]>=r;M&&y.push(w),M!==l[3*b+1]>=r&&y.push(c(w,b))}for(let x=1;x+1<y.length;x++)s.push(y[0],y[x],y[x+1])}return{top:s,rim:[...a.values()],interpolate:i}}function $n(n,e,o){const r=(e/Zt%1+1)%1*ho,s=Math.floor(r),t=(s+1)%ho,a=mr(o,0,1)*(qn-1),l=Math.floor(a),i=Math.min(qn-1,l+1);return Ao(Ao(n[l*ho+s],n[l*ho+t],r-s),Ao(n[i*ho+s],n[i*ho+t],r-s),a-l)}function tc(n,e,o,r,s,t){const a=Math.min(3.85,n.h*.23),l=n.y+a,i=t(a/n.h),c=e.position,{top:f,rim:u,interpolate:d}=ec(e,o,r,l),h=L=>(Math.atan2(c[3*L+2]-i.z,c[3*L]-i.x)+Zt)%Zt;u.sort((L,H)=>h(L)-h(H));const p=[];for(let L=0;L<u.length;L++){const H=u[L],W=u[(L+1)%u.length];p.push(H);const q=(h(W)-h(H)+Zt)%Zt,K=Math.ceil(q*ho/Zt);for(let ee=1;ee<K;ee++)p.push(d(H,W,ee/K))}p.push(p[0]);const m=s.ground(n.x,n.z),g=l-m,v=n.radius/Xn,y=s.ground(n.x+.7,n.z)-s.ground(n.x-.7,n.z),x=s.ground(n.x,n.z+.7)-s.ground(n.x,n.z-.7),w=Math.hypot(y,x)>.34?2.54-Math.atan2(x,y)+.35*Math.sin(n.phase):n.angle+.89,b=[-.14,-.06,0,.025,.055,.09,.135,.18,.24,.3,.36,.42,.487,.56,.66,.78,.94,1.14,1.39].map(L=>L*v).filter(L=>L<g-.16);for(let L=b.at(-1)+.14;L<g-.1;L+=.14)b.push(L);b.push(g);const M=p.length,z=b.length,S=new Float64Array(3*z*M),k=[],A=[],_=[],C=new X,D=new X,F=n.x+n.leanX*(m-n.y),U=n.z+n.leanZ*(m-n.y);for(let L=0;L<z;L++){const H=b[L],W=m+H,q=mr((W-n.y)/n.h,0,1),K=mr(H/g,0,1);D.set(Ao(F,i.x,K),W,Ao(U,i.z,K)),H>g-.65&&D.lerp(t(q),ur(H,g-.65,g));for(let ee=0;ee<M;ee++){const ae=L*M+ee,ne=p[ee],Q=h(ne)+(ee===M-1?Zt:0);if(L===z-1){for(let ke=0;ke<3;ke++)S[3*ae+ke]=c[3*ne+ke];continue}const Y=Q+w,$=H/(Ji*v),J=$n(s.field,Y,1),te=$n(s.field,Y,$),oe=Math.hypot(c[3*ne]-i.x,c[3*ne+2]-i.z)*(1+.064*(1-mr(H/g,0,1))),re=ur(H,.43*v,1.25*v),ue=Math.max(0,te-J)+.21*Math.max(0,J-Xn),ve=oe+(1-re)*v*ue,we=D.x+ve*Math.cos(Q),Ue=D.z+ve*Math.sin(Q),Me=s.ground(we,Ue),he=1-ur(H,-.04*v,(.53+.23*ve/n.radius)*v),Pe=W+(Me-m)*he;S.set([we,Pe,Ue],3*ae),k[ae]=Y/Zt,A[ae]=$,_[ae]=Pe-Me}}const T=new Uint32Array(z*M),R=new X,E=new X,N=new X,V=new Float32Array(z*M);for(let L=0;L<z;L++)for(let H=1;H<M;H++){const W=L*M+H;V[W]=V[W-1]+R.fromArray(S,3*W).distanceTo(E.fromArray(S,3*W-3))}const j=new X,I=new X;for(let L=0;L<M;L++){const H=p[L],W=H*4;let q=e.barkFrame[W+3];I.fromArray(c,3*H),T[(z-1)*M+L]=H;for(let K=z-2;K>=0;K--){const ee=K*M+L,ae=3*ee,ne=(L+M-2)%(M-1),Q=(L+1)%(M-1);j.fromArray(S,ae),R.fromArray(S,3*((K+1)*M+L)).sub(C.fromArray(S,3*(Math.max(0,K-1)*M+L))),E.fromArray(S,3*(K*M+Q)).sub(C.fromArray(S,3*(K*M+ne))),N.crossVectors(R,E).normalize();const Y=h(H),$=(j.y-n.y)/n.h,J=1-ur(b[K],Math.max(.85,g-.9),g-.04);T[ee]=c.length/3,c.push(j.x,j.y,j.z),e.normal.push(N.x,N.y,N.z),e.uv.push(e.uv[H*2],e.uv[H*2+1]+(j.y-l)*.5),e.color.push(1,.976,.91),e.flex.push(n.h*.0045*Math.max(0,$)**2,0,n.phase),q-=I.distanceTo(j)*.5,I.copy(j),e.barkFrame.push(Math.cos(Y),Math.sin(Y),e.barkFrame[W+2],q),e.rootField.push(k[ee],A[ee],_[ee],J);const te=V[K*M+M-1];e.rootMetric.push(V[ee]/te,te)}}for(let L=0;L<z-1;L++)for(let H=0;H<M-1;H++){const W=L*M+H,q=W+M;f.push(T[W],T[q],T[W+1],T[W+1],T[q],T[q+1])}return f.map(L=>L-r)}const no=Math.PI*2,mt=new X(0,1,0),jo=n=>new X(Math.cos(n),0,Math.sin(n)),_o=(n,e,o)=>new X(n,e,o);function fr(){return{position:[],normal:[],uv:[],color:[],flex:[],index:[]}}function dr(n){const e=new Re;for(const[o,r]of[["position",3],["normal",3],["uv",2],["color",3],["flex",3]])e.setAttribute(o,new pe(n[o],r));return n.barkFrame&&e.setAttribute("barkFrame",new pe(n.barkFrame,4)),n.rootField&&e.setAttribute("rootField",new pe(n.rootField,4)),n.rootMetric&&e.setAttribute("rootMetric",new pe(n.rootMetric,2)),n.leafOffset&&e.setAttribute("leafOffset",new pe(n.leafOffset,3)),n.bladeAxis&&e.setAttribute("bladeAxis",new ps(n.bladeAxis,4,!0)),e.setIndex(n.index),e.computeBoundingSphere(),n.leafOffset&&(e.boundingSphere.radius+=.24),e}function sn(n,e,o,r,s,t,a,l,i){n.position.push(e.x,e.y,e.z),n.normal.push(o.x,o.y,o.z),n.uv.push(r,s),n.color.push(...t),n.flex.push(a,l,i)}function oc(n,e,o,r,s){n.index.push(e,o,r,o,s,r)}function Ko(n,e,o,r,s,t,a,l=!1,i=0){let c=0;const f=n.position.length/3,u=new X,d=new X,h=no*o[0];for(let p=0;p<e.length;p++){p&&(c+=e[p].distanceTo(e[p-1]));const m=e[Math.min(p+1,e.length-1)].clone().sub(e[Math.max(0,p-1)]).normalize();p||u.crossVectors(Math.abs(m.y)>.85?_o(0,0,1):mt,m).normalize(),d.crossVectors(m,u).normalize(),u.crossVectors(d,m).normalize();const g=p/(e.length-1),v=Math.max(0,(e[p].y-s.y)/s.h),y=s.h*.0045*v*v,x=a*(.74+.26*Math.min(1,v*8));for(let w=0;w<=r;w++){const b=no*w/r,M=u.clone().multiplyScalar(Math.cos(b)).addScaledVector(d,Math.sin(b)),z=l?(.06+.31*Math.exp(-v*18))*(Math.sin(5*b+s.angle)+.38*Math.sin(9*b-v*2)):.039*Math.sin(3*b+s.angle+g),S=e[p].clone().addScaledVector(M,o[p]*(1+z));if(sn(n,S,M,w/r*h/2,c/2,[x,x*.97,x*.91],y,i+t*g*g,s.phase),w&&p){const k=f+p*(r+1)+w;oc(n,k-r-2,k-r-1,k-1,k)}}}}const rc=[[-.81,0],[.81,0],[-1,.52],[0,.52],[1,.52],[-.84,1],[.84,1]],nc=[0,1,3,0,3,2,1,4,3,2,3,5,3,6,5,3,4,6];function ac(n,e,o,r,s,t,a,l,i,c){const f=r.clone().sub(o),u=f.length();f.multiplyScalar(1/u);const d=new X().crossVectors(f,mt).normalize().applyAxisAngle(f,s),h=new X().crossVectors(d,f).normalize(),p=o.clone().lerp(r,.5).addScaledVector(h,.0215*u),m=Math.min(.004,u*.01),g=.018*u;Ko(e,[o,p,r],[m,.72*m,8e-4],3,i,g,.78,!1,c);const v=Z.clamp(Math.round(u*17),4,16);for(let y=0;y<v;y++){const x=y%2?1:-1,w=a*1.77+y*2.39+s*3,b=(y+.55+.19*Math.sin(w))/v,M=b<.5?o.clone().lerp(p,2*b):p.clone().lerp(r,2*b-1),z=c+g*(b<.5?.5*b:1.5*b-.5),S=f.clone().multiplyScalar(.47+.18*b).addScaledVector(d,x*(.78+.15*Math.sin(w))).addScaledVector(h,.12+.41*Math.cos(w*.79)).normalize(),k=Math.min(.183,u*.37)*(.97+.19*Math.sin(w)-.15*b),A=new X().crossVectors(S,h).normalize().applyAxisAngle(S,.79*Math.sin(w*.85)),_=new X().crossVectors(A,S).normalize(),C=(.514+.05*Math.cos(w))*Z.clamp(t/u,.87,1.16),D=k*C,F=n.position.length/3,U=(a+y)%4,T=i.h*.0045*Math.max(0,(M.y-i.y)/i.h)**2;for(const[R,E]of rc){const N=Math.sin(Math.PI*E),V=.1-.18*C*R*R+.1*C*R*(2*E-1),j=M.clone().addScaledVector(S,k*E).addScaledVector(A,.5*D*R).addScaledVector(_,k*V*N).addScaledVector(mt,-.21*k*E*E);sn(n,j,_,(U%2+.5+.5*R)*.5,(1-Math.floor(U/2)+E)*.5,l,T,z+E*k*.018,i.phase),n.leafOffset.push(j.x-M.x,j.y-M.y,j.z-M.z),n.bladeAxis.push(Math.round(127*A.x),Math.round(127*A.y),Math.round(127*A.z),Math.round(127*C))}for(const R of nc)n.index.push(F+R)}}function sc(n,e,o){const r=e*256-.5,s=o*256-.5,t=Math.floor(r),a=Math.floor(s),l=(i,c)=>n[(i&255)+256*(c&255)]/255;return Z.lerp(Z.lerp(l(t,a),l(t+1,a),r-t),Z.lerp(l(t,a+1),l(t+1,a+1),r-t),s-a)}function ic(n,e,o,r){const s=new Map,t=n.position,a=n.normal;function l(f,u){const d=f*3,h=u*3,p=(t[d+1]+t[h+1])*.5-r.y;return p<.38||p>10.5||Math.abs(a[d+1]+a[h+1])>1.66?0:(t[d]-t[h])**2+(t[d+1]-t[h+1])**2+(t[d+2]-t[h+2])**2}function i(f,u){const d=Math.max(f,u),h=d*(d+1)*.5+Math.min(f,u);if(s.has(h))return s.get(h);const p=t.length/3;for(const[x,w]of[[t,3],[a,3],[n.uv,2],[n.color,3],[n.flex,3],[n.barkFrame,4],[n.rootField,4],[n.rootMetric,2]])for(let b=0;b<w;b++)x.push((x[f*w+b]+x[u*w+b])*.5);const m=p*3,g=Math.hypot(a[m],a[m+1],a[m+2])||1;a[m]/=g,a[m+1]/=g,a[m+2]/=g;const v=p*4,y=Math.hypot(n.barkFrame[v],n.barkFrame[v+1])||1;return n.barkFrame[v]/=y,n.barkFrame[v+1]/=y,s.set(h,p),p}function c(f,u,d){const h=l(f,u),p=l(u,d),m=l(d,f);if(Math.max(h,p,m)<=.067**2){n.index.push(f,u,d);return}if(h>=p&&h>=m){const g=i(f,u);c(f,g,d),c(g,u,d)}else if(p>=m){const g=i(u,d);c(u,g,f),c(g,d,f)}else{const g=i(d,f);c(d,g,u),c(g,f,u)}}for(let f=0;f<e.length;f+=3)c(o+e[f],o+e[f+1],o+e[f+2])}function Kn(n,e,o,r,s,t){const{center:a,unit:l,height:i,profile:c}=e.userData,f=n.angle,u=Math.cos(f),d=Math.sin(f),h=n.radius/l,p=n.h/i,m=o.position.length/3,{position:g,normal:v,uv:y}=e.geometry.attributes,x=[1,.976,.91],w=r(n.x,n.z),b=Math.max(1,Math.round(no*n.radius/2)),M=k=>Z.clamp((k-c[0][0])/(c.at(-1)[0]-c[0][0])*(c.length-1),0,c.length-1);for(let k=0;k<g.count;k++){const A=(g.getY(k)-a[1])/i;let _=(g.getX(k)-a[0])*h,C=(g.getZ(k)-a[2])*h;const D=M(A),F=c[Math.floor(D)],U=c[Math.ceil(D)],T=D%1,R=n.radius*Z.lerp(F[1],U[1],T),E=n.radius*Z.lerp(F[2],U[2],T),N=n.radius*1.29*Z.lerp(F[3],U[3],T),V=Math.hypot(_-R,C-E);if(A>.04&&V>N){const re=(1-N/V)*.81*Z.smoothstep(A,.04,.081);_-=(_-R)*re,C-=(C-E)*re}const j=n.x+u*_+d*C+n.leanX*A*n.h,I=n.z-d*_+u*C+n.leanZ*A*n.h,L=1-Z.smoothstep(A,.013,.09),H=L?L*(r(j,I)-w):0,W=Z.smoothstep(Math.hypot(_,C)/n.radius,1.95,3.8),q=n.y+A*n.h+H-W*L*.95,K=v.getX(k)/h,ee=v.getZ(k)/h,ae=u*K+d*ee,ne=-d*K+u*ee,Q=_o(ae,v.getY(k)/p-n.leanX*ae-n.leanZ*ne,ne).normalize(),Y=u*(_-R)+d*(C-E),$=-d*(_-R)+u*(C-E),J=Math.hypot(Y,$)||1,te=Y/J,ie=$/J,oe=(q-n.y)*.5+n.phase*.413;o.barkFrame.push(te,ie,b,oe),t&&(o.rootField.push(0,4,8,0),o.rootMetric.push(0,1)),sn(o,_o(j,q,I),Q,y.getX(k),y.getY(k),x,n.h*.0045*A*A,0,n.phase)}function z(k){const A=M(k),_=c[Math.floor(A)],C=c[Math.ceil(A)],D=A%1,F=n.radius*Z.lerp(_[1],C[1],D),U=n.radius*Z.lerp(_[2],C[2],D);return _o(n.x+u*F+d*U+n.leanX*k*n.h,n.y+k*n.h,n.z-d*F+u*U+n.leanZ*k*n.h)}const S=t?tc(n,o,e.geometry.index.array,m,t,z):e.geometry.index.array;if(n.closeBark)ic(o,S,m,n);else for(const k of S)o.index.push(k+m);for(let k=m;k<o.position.length/3;k++){const A=k*4,_=k*3,C=o.barkFrame[A],D=o.barkFrame[A+1],F=o.barkFrame[A+3],U=b*(Math.atan2(D,C)/no+.5)+.17*Math.sin(F*.81+C)+.035*Math.sin(F*2.43+D),T=1-Z.smoothstep(Math.abs(o.normal[_+1]),.48,.9),R=.08*(sc(s,U,F)-.653)*T;for(let E=0;E<3;E++)o.position[_+E]+=o.normal[_+E]*R}return z}function cc(n,e,o){let r=n.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,t=(S,k)=>S+(k-S)*s(),a=(S,k,A)=>new Vr(S,k,A),{h:l,spread:i,radius:c}=n,f=_o(n.x,n.y,n.z),u=n.seed%3===0,d=l>6.1,h=l*(u?.6:t(.39,.52)),p=f.clone().addScaledVector(jo(n.angle),.15*i).addScaledVector(mt,h),m=a(f,f.clone().addScaledVector(jo(n.angle-1.05),i*.14).addScaledVector(mt,.5*h),p);Ko(e,m.getPoints(6),[1.41,1.06,.97,.89,.78,.68,.53].map(S=>S*c),9,n,0,1.12,!0);const g=new ge("#637444"),v=new ge("#98a45a"),y=new ge("#dca859"),x=new ge("#a86436"),w=d?4+Math.floor(t(0,2)):3+Math.floor(t(0,2)),b=Array.from({length:w},()=>t(.64,1.46)),M=b.reduce((S,k)=>S+k);let z=n.angle;for(let S=0;S<w;S++){z+=no*b[S]/M;const k=jo(z),A=jo(z+Math.PI*.5),_=S===w-1,C=_?p:m.getPoint(t(.39,.96)),D=f.clone().addScaledVector(k,i*(_?t(.2,.48):t(.7,1.09))).addScaledVector(mt,l*(_?.91:t(.47,.79))),F=C.clone().lerp(D,.48).addScaledVector(k,-i*t(.08,.25)).addScaledVector(A,i*t(-.17,.17));F.y+=l*t(-.11,.02);const U=a(C,F,D),T=c*(_?.56:t(.38,.52));Ko(e,U.getPoints(5),[T,T*.88,T*.7,T*.54,T*.35,T*.11],7,n,.027,.91);const R=i*t(.45,.7)*(_?.91:1),E=R*t(.69,1.17),N=R*(u?t(.78,1.22):t(.43,.82)),V=n.autumn+t(-.19,.16)+(_?.055:0),j=d?7:6;for(let I=0;I<j;I++){const L=z+(I+t(-.27,.27))*no/j,H=t(-.56,.94),W=Math.sqrt(1-H*H),q=t(.72,1.15),K=U.getPoint(t(.46,.97)),ee=D.clone().addScaledVector(k,Math.cos(L)*E*W*q).addScaledVector(A,Math.sin(L)*R*W*q).addScaledVector(mt,H*N),ae=K.clone().lerp(ee,.48).addScaledVector(mt,-.18*N),ne=a(K,ae,ee);Ko(e,ne.getPoints(3),[T*.48,T*.34,T*.21,.005],5,n,.039,.93);const Q=ee.clone().sub(D);Q.y=0;const Y=Math.atan2(Q.z,Q.x),$=4+Math.floor(t(0,3));for(let J=0;J<$;J++){const te=t(.41,.96),ie=ne.getPoint(te),oe=jo(Y+t(-1.28,1.28)),re=J===0&&I%2===0,ue=R*(re?t(.26,.47):t(.5,.95)),ve=ie.clone().addScaledVector(oe,ue);ve.y+=ue*(re?t(-.52,.14):t(-.44,.91));const we=a(ie,ie.clone().lerp(ve,.51).addScaledVector(mt,ue*t(.03,.26)),ve),[Ue,Me,he]=we.getPoints(2);Ko(e,[Ue,Me,he],[T*.15,T*.083,.0018],4,n,.046,.89);const Pe=Z.clamp(V+.11*H+(re?-.21:0)+t(-.14,.14),0,1),ke=g.clone().lerp(v,.5+.33*H).lerp(y,Z.smoothstep(Pe,.29,.83)).lerp(x,Z.smoothstep(Pe,.68,1)*.8),Ne=re?3:5+Math.floor(t(0,3));for(let Ye=0;Ye<Ne;Ye++){const Ze=.22+.77*(Ye+t(.1,.87))/Ne,Ut=Ze<.5?Ue.clone().lerp(Me,2*Ze):Me.clone().lerp(he,2*Ze-1),Nt=oe.clone().applyAxisAngle(mt,(Ye%2?1:-1)*t(.42,1.28)),vt=ue*t(.42,.72)*(re?.78:1)*(1.12-.19*Ze),so=Ut.clone().addScaledVector(Nt,vt);so.y+=vt*t(-.81,.78);const $t=(re?.58:.9)*t(.83,1.45)*(.83+.17*W+.13*Ze);ac(o,e,Ut,so,t(-1.23,1.18),vt*t(.85,1.18),Math.floor(s()*4),[ke.r*$t*2.2,ke.g*$t*1.96,ke.b*$t*1.78],n,.046*(Ze<.5?.5*Ze:1.5*Ze-.5))}}}}}const Or=`
  float phase=flex.z;
  #ifdef USE_INSTANCING
    phase+=dot(instanceMatrix[3].xz,vec2(.37,.23));
  #endif
  float wave=sin(clock*.83+phase)+.42*sin(clock*1.43+position.z*.31+phase*.6);
  float flutter=sin(clock*1.86+position.x*.82+position.z*.91+phase);
  transformed.xz+=vec2(.84,.31)*(wave*flex.x+(wave*.66+flutter*.58)*flex.y);
  transformed.y+=flutter*flex.y*.34;
`;function ka(n,e,o){let r=`attribute vec3 leafOffset;
    vec3 hingeRotation(vec3 p,vec2 wave){
      const vec3 axis=vec3(.346,0.,-.938);
      return p*wave.y+cross(axis,p)*wave.x+axis*dot(axis,p)*(1.-wave.y);
    }
`+n.replace("void main() {",`void main() {
      vec3 stemPosition=position-leafOffset;
      float stemPhase=dot(stemPosition,vec3(.82,.54,.91))+flex.z;
      float nod=${e?".135":".054"}*(sin(clock*2.26+stemPhase)+.45*sin(clock*3.71+stemPhase*1.57));
      vec2 hingeWave=vec2(sin(nod),cos(nod));
    `).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=hingeRotation(leafOffset,hingeWave)-leafOffset;`);return o&&(r=r.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=hingeRotation(objectNormal,hingeWave);`)),r}function Go(n,e,o,r){n.onBeforeCompile=s=>{if(s.uniforms.clock=e,s.uniforms.groveCover=o,s.vertexShader=`attribute vec3 flex; uniform float clock; varying vec3 woodlandPosition;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Or+`
        woodlandPosition=transformed;
        #ifdef USE_INSTANCING
          woodlandPosition=(instanceMatrix*vec4(transformed,1.)).xyz;
        #endif
      `),s.fragmentShader=`uniform sampler2D groveCover; varying vec3 woodlandPosition;
`+ao+va+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float sun=canopySun(groveCover,woodlandPosition,1.);
        float sky=canopySun(groveCover,woodlandPosition,4.5);
        ${r===!0?`float luminance=dot(diffuseColor.rgb,vec3(.22,.68,.10));
          diffuseColor.rgb=mix(vec3(luminance),diffuseColor.rgb,.62)*vec3(.85,.89,.79);`:""}
      `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse*=sun;
        reflectedLight.indirectDiffuse*=.61+.39*sky;
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*groundBounce(woodlandPosition,inverseTransformDirection(normal,viewMatrix));
      `),r){const t=r===!0?`#ifdef USE_INSTANCING
attribute vec4 crownCompass;
#endif
`:"",a=r===!0?`
        #ifdef USE_INSTANCING
          vec2 ray=${zr}.xz;
          float az=atan(dot(ray,normalize(instanceMatrix[2].xz)),dot(ray,normalize(instanceMatrix[0].xz)));
          float sector=mod(az*.636619772,4.);
          int a=int(floor(sector));
          leafLight.x=mix(crownCompass[a],crownCompass[(a+1)%4],fract(sector));
        #endif
      `:"";s.vertexShader=t+`attribute vec2 crownLight; varying vec2 leafLight;
`+ka(s.vertexShader,r==="broadleaf",!0).replace("#include <begin_vertex>",`#include <begin_vertex>
leafLight=crownLight;
`+a),s.fragmentShader=`varying vec2 leafLight;
`+or+s.fragmentShader.replace("reflectedLight.directDiffuse*=sun;",`
          ${rr}
          // The deep field and binary cutout map see the same leaves. Keep the darker
          // visibility bound while preserving the moving cutout in open sun.
          float directBeam=min(sun*leafBeam,leafLight.x);
          reflectedLight.directDiffuse*=directBeam/max(.0001,leafBeam);
        `).replace("#include <opaque_fragment>",`
      // Resolve the local sky opening after the much coarser forest irradiance probes.
      outgoingLight-=reflectedLight.indirectDiffuse*(.48*(1.-leafLight.y));
      #if NUM_DIR_LIGHTS > 0
        outgoingLight+=leafSunlight(diffuseColor.rgb,normal,normalize(vViewPosition),directionalLights[0].direction,
          directionalLights[0].color,directBeam,${r==="broadleaf"?"1.25*(.70+.30*bladeSurface.a),mix(.17,.56,1.-bladeSurface.a)":".57,.24"});
      #endif
      #include <opaque_fragment>`),r==="broadleaf"&&(s.vertexShader=`attribute vec4 bladeAxis;varying vec4 bladeAcross;varying vec3 bladeUp;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
            bladeAcross=vec4(normalMatrix*hingeRotation(bladeAxis.xyz,hingeWave),bladeAxis.w);
            bladeUp=normalMatrix*hingeRotation(vec3(0.,1.,0.),hingeWave);`),s.fragmentShader=`varying vec4 bladeAcross;varying vec3 bladeUp;
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`
            vec2 chart=fract(vMapUv*2.);
            float s=chart.x*2.-1.,t=chart.y,aspect=bladeAcross.w;
            vec3 face=normalize(vNormal),across=normalize(bladeAcross.xyz),along=normalize(cross(face,across));
            // Differentiate the curved lamina in its own chart rather than across raster triangles.
            float rib=sin(3.141593*t),arch=.10-.18*aspect*s*s+.10*aspect*s*(2.*t-1.);
            vec3 ds=.5*aspect*across+face*(aspect*(-.36*s+.10*(2.*t-1.))*rib);
            vec3 dt=along+face*(3.141593*cos(3.141593*t)*arch+.20*aspect*s*rib)-.42*t*bladeUp;
            vec3 dorsum=normalize(cross(ds,dt)),T=normalize(ds),B=cross(dorsum,T);
            vec4 bladeSurface=texture2D(normalMap,vNormalMapUv);
            vec3 relief=bladeSurface.rgb*2.-1.;
            normal=normalize(mat3(T,B,dorsum)*relief)*faceDirection;
          `))}r===!0&&(s.fragmentShader=s.fragmentShader.replace("#include <alphatest_fragment>",`
      // Preserve subpixel needle coverage above the forest floor.
      vec2 resolution=vec2(textureSize(map,0));
      float texelSpan=max(length(resolution*dFdx(vMapUv)),length(resolution*dFdy(vMapUv)));
      float coarse=smoothstep(9.,51.,texelSpan);
      float threshold=mix(alphaTest,.047,coarse);
      #ifdef ALPHA_TO_COVERAGE
        float edgeWidth=max(fwidth(diffuseColor.a),.014);
        diffuseColor.a=smoothstep(threshold,threshold+edgeWidth+.10*coarse,diffuseColor.a);
        if(diffuseColor.a==0.)discard;
      #else
        if(diffuseColor.a<threshold)discard;
      #endif
    `))},n.customProgramCacheKey=()=>r==="broadleaf"?"copse-foliage":r?"woodland-needles":"woodland-wood"}function lc(n,e){const o=n.onBeforeCompile;n.onBeforeCompile=r=>{o(r),Object.assign(r.uniforms,e),r.vertexShader=`attribute vec4 barkFrame,rootField;attribute vec2 rootMetric;varying vec2 rootArc;varying vec4 plateFrame,rootSkin;varying vec3 boleNormal;
`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
boleNormal=normal;plateFrame=barkFrame;rootSkin=rootField;rootArc=rootMetric;`),r.fragmentShader=`varying vec4 plateFrame,rootSkin;varying vec3 boleNormal;varying vec2 rootArc;
      uniform sampler2D furrows,furrowNormals,furrowDepth,plateColor,plateNormals,plateSurface,basalAtlas;
      float plateVisibility(vec2 uv,float height,vec2 dx,vec2 dy,vec3 incoming) {
        float sideways=length(incoming.xy);
        vec2 tangent=incoming.xy/max(sideways,.001);
        float grade=max(.012,incoming.z/max(.001,sideways)), horizon=0.;
        // Trace from the shaded texel across the nearest centimetres of bark.
        for(int i=0;i<5;i++){
          float d=.0075*exp2(float(i)*.89);
          float neighbor=textureGrad(plateSurface,uv+tangent*d*.5,dx,dy).r;
          horizon=max(horizon,(neighbor-height)*.08/d);
        }
        return 1.-smoothstep(grade-.035,grade+.095,horizon);
      }
`+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 radial=normalize(boleNormal.xz+vec2(.0001));
      float side=smoothstep(.40,.91,abs(radial.x));
      float jacket=max(1.-smoothstep(.51,.96,abs(boleNormal.y)),rootSkin.w);
      vec2 frontUV=woodlandPosition.xy*vec2(.88,.73);
      vec2 sideUV=woodlandPosition.zy*vec2(.88,.73)+vec2(.37,.13);
      // The old bole bends while growing. Warp the longitudinal fissures with it.
      float warp=.075*sin(woodlandPosition.y*1.5+woodlandPosition.x*.66+woodlandPosition.z*.47);
      frontUV.x+=warp;sideUV.x+=warp;
      vec3 ridges=mix(texture2D(furrows,frontUV).rgb,texture2D(furrows,sideUV).rgb,side);
      float depth=mix(texture2D(furrowDepth,frontUV).r,texture2D(furrowDepth,sideUV).r,side);
      float knot=clamp(dot(diffuseColor.rgb,vec3(.44,.48,.08))*3.2+.70,.67,1.32);
      knot=mix(knot,1.,rootSkin.w);
      vec2 ring=normalize(plateFrame.xy+vec2(.00001));
      float v=plateFrame.w;
      vec2 plateUv=vec2(plateFrame.z*(atan(ring.y,ring.x)*.159154943+.5)
        +.17*sin(v*.81+ring.x)+.035*sin(v*2.43+ring.y),v);
      vec2 ddx=dFdx(plateUv),ddy=dFdy(plateUv);
      ddx.x-=round(ddx.x/plateFrame.z)*plateFrame.z;
      ddy.x-=round(ddy.x/plateFrame.z)*plateFrame.z;
      vec3 plateN=normalize(boleNormal);
      vec3 across=vec3(-ring.y,0.,ring.x);
      vec3 along=normalize(cross(across,plateN)+vec3(0.,.00001,0.));
      across=normalize(cross(plateN,along));
      vec3 eye=normalize(cameraPosition-woodlandPosition);
      vec2 slope=vec2(dot(eye,across),dot(eye,along))/max(.27,dot(eye,plateN));
      vec2 undisplaced=plateUv;
      for(int i=0;i<3;i++){
        float relief=textureGrad(plateSurface,plateUv,ddx,ddy).r-.653;
        plateUv=undisplaced+slope*(.08/2.)*relief;
      }
      vec3 surface=textureGrad(plateSurface,plateUv,ddx,ddy).rgb;
      vec3 waterSky=normalize(vec3(-sign(woodlandPosition.x),.36,.08));
      mat3 plateAxes=mat3(across,along,plateN);
      float lipSun=plateVisibility(plateUv,surface.r,ddx,ddy,${zr}*plateAxes);
      float lipSky=plateVisibility(plateUv,surface.r,ddx,ddy,waterSky*plateAxes);
      vec3 scales=textureGrad(plateColor,plateUv,ddx,ddy).rgb;
      scales=mix(vec3(dot(scales,vec3(.22,.69,.09))),scales,.75);
      float weather=.5+.30*sin(1.37*v+2.65*ring.x)+.20*cos(.77*v+3.7*ring.y);
      float intact=smoothstep(.475,.635,surface.r);
      float flaked=mix(.28+.35*weather,.86+.13*weather,intact);
      vec3 skin=mix(ridges*mix(.76,1.41,depth),scales,flaked)*knot;
      vec3 measuredFissure=vec3(0.,0.,1.);
      if(rootSkin.w>.001){
        // The furrow survey spans one metre. Parameterise by the measured
        // shoulder perimeter and down-slope arc length even on the flaring toes.
        float repeats=max(1.,floor(rootArc.y)),f=fract(rootArc.y);
        vec2 uvA=vec2(repeats*rootArc.x,2.*v),uvB=uvA+vec2(rootArc.x,0.);
        vec2 x=vec2(dFdx(rootArc.x),2.*dFdx(v)),y=vec2(dFdy(rootArc.x),2.*dFdy(v));
        vec2 ax=x*vec2(repeats,1.),ay=y*vec2(repeats,1.),bx=ax+vec2(x.x,0.),by=ay+vec2(y.x,0.);
        vec3 fissure=mix(textureGrad(furrows,uvA,ax,ay).rgb,textureGrad(furrows,uvB,bx,by).rgb,f);
        measuredFissure=normalize(2.*mix(textureGrad(furrowNormals,uvA,ax,ay).rgb,
          textureGrad(furrowNormals,uvB,bx,by).rgb,f)-1.);
        skin=mix(skin,fissure,.33*rootSkin.w);
      }
      // The donor's photographed creases and lichens follow each measured rib.
      // Pine plates continue across the shoulder into the existing upper bark.
      vec2 collarUv=vec2(rootSkin.x,clamp(rootSkin.y,.003,.997));
      vec3 collar=sRGBTransferEOTF(texture2D(basalAtlas,vec2(collarUv.x,.5+.5*collarUv.y))).rgb;
      vec4 rootSurface=texture2D(basalAtlas,vec2(collarUv.x,.5*collarUv.y));
      float collarMix=rootSkin.w*(1.-smoothstep(.80,1.65,rootSkin.y));
      skin=mix(skin,collar*mix(.85,1.21,surface.r),.64*collarMix);
      float soilHeight=woodlandPosition.y-rootSkin.z;
      float damp=rootSkin.w*(1.-smoothstep(.015,.30+.075*surface.r,rootSkin.z))*(1.-smoothstep(.55,2.65,soilHeight));
      skin*=mix(vec3(1.),vec3(.71,.76,.73),damp);
      diffuseColor.rgb=mix(diffuseColor.rgb,skin,jacket*.96);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,surface.b,jacket*flaked);
      roughnessFactor=mix(roughnessFactor,rootSurface.b,.80*collarMix);
      roughnessFactor=mix(roughnessFactor,.67,.68*damp);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 nFront=texture2D(furrowNormals,frontUV).xyz*2.-1.;
      vec3 nSide=texture2D(furrowNormals,sideUV).xyz*2.-1.;
      nFront.xy*=1.17;nSide.xy*=1.17;
      vec3 frontNormal=getTangentFrame(-vViewPosition,normal,frontUV)*nFront;
      vec3 sideNormal=getTangentFrame(-vViewPosition,normal,sideUV)*nSide;
      vec3 reliefN=textureGrad(plateNormals,plateUv,ddx,ddy).xyz*2.-1.;
      reliefN=normalize(vec3(reliefN.xy+rootSkin.w*.57*measuredFissure.xy,reliefN.z));
      vec2 rootSlopes=rootSurface.rg*2.-1.;
      vec3 rootRelief=vec3(rootSlopes,sqrt(max(.0,1.-dot(rootSlopes,rootSlopes))));
      reliefN=normalize(mix(reliefN,rootRelief,.78*collarMix));
      vec3 viewScale=mat3(viewMatrix)*(across*reliefN.x+along*reliefN.y);
      vec3 scaleNormal=normalize(viewScale+nonPerturbedNormal*reliefN.z);
      vec3 skinNormal=normalize(mix(normalize(mix(frontNormal,sideNormal,side)),scaleNormal,flaked));
      normal=normalize(mix(normal,skinNormal,jacket*.96));
    `).replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      reflectedLight.directDiffuse*=mix(1.,lipSun,jacket*flaked);
      reflectedLight.directSpecular*=mix(1.,lipSun,jacket*flaked);
    `).replace("#include <aomap_fragment>",`
      #include <aomap_fragment>
      reflectedLight.indirectDiffuse*=mix(1.,surface.g,jacket*flaked);
      reflectedLight.indirectDiffuse*=mix(1.,rootSurface.a,collarMix);
    `).replace("#include <opaque_fragment>",`
      // This narrow sky opening over the channel falls between the six broad
      // probe directions. Add only its unresolved contribution on facing bark.
      vec3 channelSky=normalize(vec3(-sign(woodlandPosition.x),.36,.08));
      vec3 barkNormal=inverseTransformDirection(normal,viewMatrix);
      float facing=.11+.89*pow(max(0.,dot(barkNormal,channelSky)),2.4);
      float bankView=(1.-smoothstep(12.,19.,abs(woodlandPosition.x)))*(.46+.54*sky);
      float cavity=mix(1.,surface.g*(.42+.58*lipSky),flaked);
      vec3 skyFloor=diffuseColor.rgb*vec3(.68,.75,.82)*facing*bankView*cavity;
      outgoingLight+=max(vec3(0.),skyFloor-reflectedLight.indirectDiffuse)*jacket;
      #include <opaque_fragment>
    `)},n.customProgramCacheKey=()=>"surveyed-river-bark"}async function uc(n,{gltf:e,texture:o,ground:r,support:s=Promise.resolve(r),clock:t,groveCover:a,upperPines:l=[]}){const i=e.loadAsync("/daiya-river-nikko/gorge/canopy-timber/model.gltf"),c=Ki(),f=new ct().setResponseType("arraybuffer").loadAsync("/daiya-river-nikko/gorge/canopy-timber/pine-plate-height.bin"),u=new ct().setResponseType("arraybuffer").loadAsync("/daiya-river-nikko/gorge/canopy-timber/root-collar.bin"),d={basalAtlas:{value:o("canopy-timber/root-collar.webp",!1,!0)},furrows:{value:o("canopy-timber/fissures-color.jpg",!0,!0)},furrowNormals:{value:o("canopy-timber/fissures-normal.jpg",!1,!0)},furrowDepth:{value:o("canopy-timber/fissures-height.jpg",!1,!0)},plateColor:{value:o("canopy-timber/pine-plate-color.jpg",!0,!0)},plateNormals:{value:o("canopy-timber/pine-plate-normal.jpg",!1,!0)},plateSurface:{value:o("canopy-timber/pine-plate-height-ao.jpg",!1,!0)}},h=new tt({map:o("near-woodland/pine-bark-color.jpg",!0,!0),normalMap:o("near-woodland/pine-bark-normal.jpg",!1,!0),normalScale:new Ae(1.12,1.12),roughness:.94,vertexColors:!0}),p=new er({map:o("canopy-survey/shoots.webp"),side:Se,normalMap:o("canopy-survey/shoot-normals.webp",!1),normalScale:new Ae(.84,.84),alphaTest:.23,alphaToCoverage:!0,vertexColors:!0}),m=new er({map:o("canopy-timber/individual-leaves.webp"),side:Se,alphaTest:.32,alphaToCoverage:!0,vertexColors:!0,normalMap:o("canopy-timber/individual-leaves-surface.webp",!1)});Go(h,t,a,!1),Go(p,t,a,!0),Go(m,t,a,"broadleaf");const g=new vo({depthPacking:xo});g.onBeforeCompile=ne=>{ne.uniforms.clock=t,ne.vertexShader=`attribute vec3 flex;uniform float clock;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Or)},g.customProgramCacheKey=()=>"survey-wood-depth";const v=[[12.25,2.6,23.4,5.9,.55,.36,-.047,.028],[-8.9,7.7,24.8,5.9,.62,.34,-.025,.047],[-13.15,-10.85,18.2,3.5,.32,.24,.048,-.021],[12.93,-4.95,16.2,3.8,.4,.31,-.062,.013],[-15.3,2.4,19.6,4.1,.36,.5,.087,.035],[12.71,10.3,22.7,4.7,.5,.46,.021,-.034],[-18.9,-29.3,15.6,4.2,.34,.31,-.04,.04],[14.4,-25.3,19.3,4,.41,.28,.06,-.048],[-13.2,15.4,20.1,4.3,.43,.31,.035,.012],[16.05,19.5,15.4,3.9,.37,.36,-.084,.031],[-11.85,-5.37,19.7,4.6,.41,.41,-.033,-.014],[-17.15,-1.96,16.2,3.9,.35,.29,.065,.058],[-11.64,1.25,17.9,3.55,.29,.53,-.106,.038],[-16.47,4.78,22.2,3.91,.32,.6,.063,-.019],[-20.81,-4.9,20.3,4.7,.36,.47,-.045,-.026],[14.7,-9.25,21.6,4.2,.41,.46,-.067,.041]],y=[2,2,0,1,1,2,0,0,0,1,2,0,1,2,0,2],x=v.length;for(const{stem:ne,survey:Q}of l)v.push(ne),y.push(Q);const[w,b,M,z,S]=await Promise.all([i,f,c,u,s]),k={field:new Float32Array(z),ground:S};if(k.field.length!==5248)throw new Error("Incomplete basal section survey");const A=w.scene.children,_=new Uint8Array(b);if(_.length!==256*256)throw new Error("Incomplete pine bark relief");const C=A.map(()=>({...fr(),barkFrame:[],rootField:[],rootMetric:[]})),D=M.models[2],F={x:0,y:0,z:0,h:D.height,crown:D.green/D.height,spread:D.radius,radius:.22,angle:0,phase:0,leanX:0,leanZ:0},U={...fr(),barkFrame:[]},T=Kn(F,A[1],U,()=>0,_),R=On(M,F,2,T,!0),E=A[1].material.clone();E.vertexColors=!0,Go(E,t,a,!1);const N=fr(),V=[],j=v.map(([ne,Q,Y,$,J,te,ie=0,oe=0],re)=>{const ue=re<x?r:S,ve={x:ne,z:Q,h:Y,spread:$,radius:J,crown:te,leanX:ie,leanZ:oe,y:ue(ne,Q)-.27,closeBark:re===1||re===5,width:2*$/(Y*.46),angle:(re*2.398+.85)%no,phase:re*1.735},we=re%3,Ue=Kn(ve,A[we],C[we],ue,_,k),Me=On(M,ve,y[re],Ue),he=new ye(Me.wood,h);return he.customDepthMaterial=g,he.name="Surveyed scaffold limbs "+re,he.receiveShadow=he.castShadow=!0,n.add(he),V.push(["Survey crown "+re,Me.foliage,p,!0]),ve});A.forEach((ne,Q)=>{const Y=ne.material;Y.vertexColors=!0,Y.normalScale.setScalar(.84),Y.roughness=.97,Y.map.anisotropy=8,Y.normalMap.anisotropy=8,Go(Y,t,a,!1),lc(Y,d);const $=new ye(dr(C[Q]),Y);$.customDepthMaterial=g,$.name="Surveyed pine trunks "+(Q+1),$.castShadow=!0,$.receiveShadow=!0,n.add($),ne.geometry.dispose()});const I=[[-13.5,5.72,6.9,2.75,.61],[-10.85,4.15,4.4,1.76,.28],[-17.7,3.3,9.15,3.6,.97],[-10.77,-2.7,5.7,2.4,.4],[-13,-4.81,6.65,3.15,.92],[-8.53,-5.1,2.65,1.34,.62],[-17.3,-9.3,9.76,3.7,.41],[-10.8,-13.2,4.65,1.93,.91],[-15.6,-14.94,7.7,2.92,.7],[13.25,5.66,7.4,2.97,.31],[15.55,-5.15,5.48,2.29,.8],[17.64,3.85,7.24,3.37,.96],[10.7,-3.55,3.08,1.47,.47],[13.65,-20.9,6.84,2.83,.74],[-12.5,13.2,6.53,3.13,.42]];for(const[ne,[Q,Y,$,J,te]]of I.entries()){const ie={x:Q,z:Y,h:$,spread:J,autumn:te,radius:$*.019,crown:.22,y:r(Q,Y)-.105,angle:(ne*2.12+.62)%no,phase:ne*1.83,seed:72917+ne*1121},oe={...fr(),leafOffset:[],bladeAxis:[]};cc(ie,N,oe),V.push(["Autumn riparian crowns",dr(oe),m,[.544,.534,.534,.544]]),j.push(ie)}const L=new Map([p,m].map(ne=>{const Q=new vo({depthPacking:xo,map:ne.map,alphaTest:Math.max(.4,ne.alphaTest),side:Se});return Q.onBeforeCompile=Y=>{Y.uniforms.clock=t,Y.vertexShader=`attribute vec3 flex;uniform float clock;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Or),Y.vertexShader=ka(Y.vertexShader,ne===m,!1)},Q.customProgramCacheKey=()=>ne===m?"broadleaf-depth":"fir-depth",ne.shadowSide=Se,[ne,Q]})),H=[];for(const[ne,Q,Y,$]of[["Scanned pine bark and forest limbs",dr(N),h],...V]){const J=new ye(Q,Y);if(J.name=ne,J.receiveShadow=!0,J.castShadow=!0,$){const te=new Uint8Array(J.geometry.attributes.position.count*2);J.geometry.setAttribute("crownLight",new Xe(te,2,!0)),H.push({geometry:J.geometry,coverage:$,transmission:te}),J.customDepthMaterial=L.get(Y)}else J.customDepthMaterial=g;n.add(J)}cr(H,Ke,0),cr(H,mt,1);const W=new Uint8Array(R.foliage.attributes.position.count*2);R.foliage.setAttribute("crownLight",new Xe(W,2,!0));const q=[{geometry:R.foliage,transmission:W}];cr(q,mt,1);const K=new Uint8Array(2*W.length),ee=Math.hypot(Ke.x,Ke.z);for(let ne=0;ne<4;ne++){const Q=ne*Math.PI/2;cr(q,_o(ee*Math.cos(Q),Ke.y,ee*Math.sin(Q)),0);for(let Y=0;Y<W.length/2;Y++)K[4*Y+ne]=W[2*Y]}R.foliage.setAttribute("crownCompass",new Xe(K,4,!0));const ae=[["Middle pine trunks",dr(U),E,g],["Middle pine branches",R.wood,h,g],["Middle pine needles",R.foliage,p,L.get(p)]];return{trees:j,addMiddlePines:(ne,Q)=>Zi(n,ne,ae,D,Q)}}class fc extends ms{constructor(e){super(e),this.type=qe}parse(e){const a=function(S,k){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(k||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(k||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(k||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(k||""))}},u=function(S,k,A){k=k||1024;let C=S.pos,D=-1,F=0,U="",T=String.fromCharCode.apply(null,new Uint16Array(S.subarray(C,C+128)));for(;0>(D=T.indexOf(`
`))&&F<k&&C<S.byteLength;)U+=T,F+=T.length,C+=128,T=String.fromCharCode.apply(null,new Uint16Array(S.subarray(C,C+128)));return-1<D?(S.pos+=F+D+1,U+T.slice(0,D)):!1},d=function(S){const k=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,_=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,F={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let U,T;for((S.pos>=S.byteLength||!(U=u(S)))&&a(1,"no header found"),(T=U.match(k))||a(3,"bad initial token"),F.valid|=1,F.programtype=T[1],F.string+=U+`
`;U=u(S),U!==!1;){if(F.string+=U+`
`,U.charAt(0)==="#"){F.comments+=U+`
`;continue}if((T=U.match(A))&&(F.gamma=parseFloat(T[1])),(T=U.match(_))&&(F.exposure=parseFloat(T[1])),(T=U.match(C))&&(F.valid|=2,F.format=T[1]),(T=U.match(D))&&(F.valid|=4,F.height=parseInt(T[1],10),F.width=parseInt(T[2],10)),F.valid&2&&F.valid&4)break}return F.valid&2||a(3,"missing format specifier"),F.valid&4||a(3,"missing image size specifier"),F},h=function(S,k,A){const _=k;if(_<8||_>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);_!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");const C=new Uint8Array(4*k*A);C.length||a(4,"unable to allocate buffer space");let D=0,F=0;const U=4*_,T=new Uint8Array(4),R=new Uint8Array(U);let E=A;for(;E>0&&F<S.byteLength;){F+4>S.byteLength&&a(1),T[0]=S[F++],T[1]=S[F++],T[2]=S[F++],T[3]=S[F++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=_)&&a(3,"bad rgbe scanline format");let N=0,V;for(;N<U&&F<S.byteLength;){V=S[F++];const I=V>128;if(I&&(V-=128),(V===0||N+V>U)&&a(3,"bad scanline data"),I){const L=S[F++];for(let H=0;H<V;H++)R[N++]=L}else R.set(S.subarray(F,F+V),N),N+=V,F+=V}const j=_;for(let I=0;I<j;I++){let L=0;C[D]=R[I+L],L+=_,C[D+1]=R[I+L],L+=_,C[D+2]=R[I+L],L+=_,C[D+3]=R[I+L],D+=4}E--}return C},p=function(S,k,A,_){const C=S[k+3],D=Math.pow(2,C-128)/255;A[_+0]=S[k+0]*D,A[_+1]=S[k+1]*D,A[_+2]=S[k+2]*D,A[_+3]=1},m=function(S,k,A,_){const C=S[k+3],D=Math.pow(2,C-128)/255;A[_+0]=Gt.toHalfFloat(Math.min(S[k+0]*D,65504)),A[_+1]=Gt.toHalfFloat(Math.min(S[k+1]*D,65504)),A[_+2]=Gt.toHalfFloat(Math.min(S[k+2]*D,65504)),A[_+3]=Gt.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const v=d(g),y=v.width,x=v.height,w=h(g.subarray(g.pos),y,x);let b,M,z;switch(this.type){case yo:z=w.length/4;const S=new Float32Array(z*4);for(let A=0;A<z;A++)p(w,A*4,S,A*4);b=S,M=yo;break;case qe:z=w.length/4;const k=new Uint16Array(z*4);for(let A=0;A<z;A++)m(w,A*4,k,A*4);b=k,M=qe;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:x,data:b,header:v.string,gamma:v.gamma,exposure:v.exposure,type:M,colorSpace:Et,minFilter:Te,magFilter:Te,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}const qr=Z.degToRad;function Br(n,e,o,r,s,t,a=[0,0,0]){e.colorSpace=Xt,e.anisotropy=4;const l=new rn(1,1,o,16),{position:i,uv:c}=l.attributes;for(let d=0;d<c.count;d++){const[h,p,m]=r(c.getX(d),c.getY(d)),g=qr(h);i.setXYZ(d,m*Math.sin(g),m*Math.tan(qr(p)),-m*Math.cos(g))}l.computeBoundingSphere();const f=new Ce({side:Se,alphaToCoverage:!0,uniforms:{maps:{value:e},gain:{value:s},air:{value:new X(...t)},capturedAir:{value:new X(...a)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform sampler2D maps;
      uniform float gain;
      uniform vec3 air, capturedAir;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(maps, vUv);
        float a = smoothstep(.20, .62, c.a);
        if (a < .08) discard;
        gl_FragColor = vec4(max(vec3(0.), c.rgb - capturedAir) * gain + air, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new ye(l,f);return u.name=n,u}function dc(n,e,o){const r=new St;r.name="Photographed mountain and woodland",r.add(Br("Mount Nantai — outer slope",n,160,(a,l)=>{const i=-60+77*a,c=480+220*l+60*Math.cos((a-.58)*7)+37*Math.cos(a*15+l*2);return[i,-.8+19.7*l,c]},.32,[.016,.032,.062],[.058,.075,.091]));const s=Br("Akechidaira — wooded shoulder",e,192,(a,l)=>{const i=214+21*Math.cos(a*11+l)+39*l;return[-136+134*a,-3.1+20.6*l,i]},.57,[.009,.013,.017]),t=s.geometry.getAttribute("uv");for(let a=0;a<t.count;a++){const l=t.getX(a);t.setX(a,.08+.92*(l<.5?(1-2*l)**1.28:2*l-1))}return r.add(s),o.wrapS=ut,r.add(Br("Distant deciduous forest edge",o,320,(a,l)=>{const i=(a-.598)*2*Math.PI,c=Z.radToDeg(i)-40.4,u=52+Math.max(Math.exp(-((a-.64)**2)/.0042),Math.exp(-((a-.146)**2)/.005))*76+15*(1+Math.sin(i*3+.2))+l*7,d=-3.5+l*47.5,h=2+u*Math.tan(qr(d))*.55;return[c,Z.radToDeg(Math.atan2(h,u)),u]},.68,[.006,.009,.01])),r}const At="/daiya-river-nikko/gorge/",st=769,to=114;function hc(n){const e=new Uint16Array(n);if(e.length!==st*to)throw new Error("Incomplete Nikkō elevation grid");const o=new rn(1,1,st-1,to-1);o.setAttribute("surveyHeight",new xs(e,1));const r=o.getAttribute("position");for(let t=0;t<to;t++){const a=1700*10.294117647058824**(t/(to-1)),l=85+a*.04,i=Z.smoothstep(a,1700,2900);for(let c=0;c<st;c++){const f=t*st+c,u=c*2*Math.PI/(st-1),d=Math.acos(Math.cos(u+.29)),h=.84+.69*Z.smoothstep(d,.38,.78),p=(e[f]-605)*l/a*h;r.setXYZ(f,Math.sin(u)*l,Z.lerp(-6,p,i),-Math.cos(u)*l)}}const s=o.index.array;for(let t=0;t<s.length;t+=3)[s[t],s[t+1]]=[s[t+1],s[t]];return o.computeVertexNormals(),o.computeBoundingSphere(),o}const Ta=`
  vec3 ridgeRadiance(vec3 surface, float km, float altitude) {
    // Most of the autumn aerosol collects in the valley under the high ridges.
    float layer = mix(1., .58, smoothstep(700., 1750., altitude));
    vec3 transmission = exp(-km * layer * vec3(.068, .083, .097));
    return surface * transmission + vec3(.060, .086, .119) * (1. - transmission);
  }`;function pc(n,e,o){return new Ce({uniforms:{forest:{value:n},woodland:{value:e},ridgeLight:{value:o}},vertexShader:`
      attribute float surveyHeight;
      varying float altitude;
      varying vec2 atlas;
      varying vec3 terrain;
      void main() {
        atlas = uv;
        altitude = surveyHeight;
        terrain = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform sampler2D forest, woodland, ridgeLight;
      varying float altitude;
      varying vec2 atlas;
      varying vec3 terrain;
      ${Ta}
      void main() {
        float km = 1.7 * pow(17.5 / 1.7, 1. - atlas.y);
        vec3 aerial = texture2D(forest, atlas).rgb;
        vec3 light = texture2D(ridgeLight, atlas).rgb;
        // A camera sees the side of the canopy. Register the photographed crowns
        // in metric elevation and cross-slope distance, independent of the lens.
        vec2 trees = vec2(atlas.x * 160., atan(terrain.y,length(terrain.xz)) * 39.);
        vec3 nearby = texture2D(woodland,trees).rgb;
        vec3 distant = texture2D(woodland,trees*2.125+vec2(.41,.17)).rgb;
        vec3 crowns = mix(nearby,distant,smoothstep(3.2,8.8,km));
        float survey = dot(aerial, vec3(.2126,.7152,.0722));
        float hardwood = smoothstep(.034, .135, survey) * (1.-smoothstep(1550., 2230., altitude));
        vec3 foliage = mix(vec3(.022,.038,.031), vec3(.106,.077,.035), hardwood);
        foliage *= .26 + 4.2 * crowns;
        // Open scree is most likely on steep high faces. Pale aerial samples
        // lower down include sunlit beech, whose crowns still cast fine shadows.
        float highSlope = smoothstep(1760., 2290., altitude) * (1.-smoothstep(.73,.97,light.b));
        vec3 scree = min(aerial,vec3(.19)) * (.59 + 1.8*dot(crowns,vec3(.2126,.7152,.0722)));
        vec3 surface = mix(foliage,scree,highSlope * .85);
        // Channel R carries real incidence and the mountain's cast shadow.
        // G is the cosine-weighted sky opening measured at the same DEM point.
        surface *= vec3(.42,.52,.65) * light.g + vec3(1.82,1.45,1.01) * light.r;
        gl_FragColor = vec4(ridgeRadiance(surface, km, altitude), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function mc(n,e,o,r,s){const t=Array.from({length:24},()=>({anchors:[],sizes:[],survey:[],bounds:new on})),a=n.getAttribute("position"),l=new X,i=new Float32Array(st);let c=103187;function f(){return c=Math.imul(1664525,c)+1013904223>>>0,c/4294967296}for(let h=1;h<to-1;h++){const p=1700*10.294117647058824**(h/(to-1));if(p>9500)break;const m=85+p*.04,g=p*((17500/1700)**(1/(to-1))-1),v=g*p*2*Math.PI/(st-1);for(let y=0;y<st-1;y++){const x=y+h*st,w=a.getY(x)/m;if(w<i[y]-.03||e[x]>2150)continue;i[y]=Math.max(w,i[y]);const b=t[Math.floor(y/(st-1)*t.length)],M=Z.lerp(1,1.8,Z.smoothstep(p,4500,9e3)),z=Math.floor(v/(470*M*M)+f());for(let S=0;S<z;S++){const k=f(),A=f(),_=(y+k)*2*Math.PI/(st-1),C=p+g*A,D=85+C*.04,F=D/C,U=Z.lerp(Z.lerp(a.getY(x),a.getY(x+1),k),Z.lerp(a.getY(x+st),a.getY(x+st+1),k),A),T=(8+f()*11)*F,R=(10+f()*17)*F*M,E=Math.floor(f()*8),N=f();l.set(D*Math.sin(_),U,-D*Math.cos(_)),b.bounds.expandByPoint(l),b.anchors.push(l.x,l.y,l.z,C/1e3),b.sizes.push(_,R,T,E),b.survey.push((y+k)/(st-1),1-(h+A)/(to-1),e[x],N)}}}const u=new Ce({uniforms:{crowns:{value:o},forest:{value:r},ridgeLight:{value:s}},side:Se,alphaToCoverage:!0,vertexShader:`attribute vec4 survey,anchor,size;
      uniform sampler2D forest,ridgeLight;
      varying vec2 vUv;
      varying vec3 vLight;
      varying float km,height,hardwood;
      void main(){
        vUv=vec2((size.w+.018+uv.x*.964)/8.,.012+.976*uv.y);
        km=anchor.w;height=survey.z;
        float wood=dot(texture2D(forest,survey.xy).rgb,vec3(.2126,.7152,.0722));
        hardwood=clamp(smoothstep(.034,.135,wood)+.5*(survey.w-.5),0.,1.);
        vec3 light=texture2D(ridgeLight,survey.xy).rgb;
        vLight=vec3(.42,.52,.65)*light.g+vec3(1.82,1.45,1.01)*light.r;
        float c=cos(size.x),s=sin(size.x);
        vec3 point=anchor.xyz+position.x*size.y*vec3(c,0.,s)+position.z*size.y*vec3(s,0.,-c);
        point.y+=position.y*size.z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,fragmentShader:`uniform sampler2D crowns;
      varying vec2 vUv; varying vec3 vLight;
      varying float km,height,hardwood;
      ${Ta}
      void main(){
        vec4 leaves=texture2D(crowns,vUv);
        float coverage=smoothstep(.20,.70,leaves.a);
        if(coverage<.05)discard;
        float tone=dot(leaves.rgb,vec3(.2126,.7152,.0722));
        vec3 foliage=mix(vec3(.022,.038,.031),vec3(.106,.077,.035),hardwood);
        foliage*=clamp((vec3(tone)*.65+.35*leaves.rgb)*3.2,vec3(.21),vec3(1.85))*mix(.70,1.14,vUv.y);
        gl_FragColor=vec4(ridgeRadiance(foliage*vLight,km,height),coverage);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new St;d.name="Woodland on the surveyed Nikkō slopes";for(const h of t){if(!h.anchors.length)continue;const p=new ar;p.setAttribute("position",new pe([-.5,-.37,0,-.5,.63,0,0,-.37,-.17,0,.63,-.17,.5,-.37,0,.5,.63,0],3)),p.setAttribute("uv",new pe([0,0,0,1,.5,0,.5,1,1,0,1,1],2)),p.setIndex([0,2,1,1,2,3,2,4,3,3,4,5]);for(const[m,g]of[["anchor",h.anchors],["size",h.sizes],["survey",h.survey]])p.setAttribute(m,new ro(new Float32Array(g),4));p.instanceCount=h.anchors.length/4,p.boundingSphere=h.bounds.expandByScalar(5).getBoundingSphere(new Sr),d.add(new ye(p,u))}return d}function gc(n){const e=new fc,o=new ct().setResponseType("arraybuffer");let r=!0,s,t,a;const l={value:0},i=[];return{ready:Promise.all([e.loadAsync(At+"gorge-daylight.bin"),e.loadAsync(At+"gorge-skylight.bin"),new pt().loadAsync(At+"nikko-forest.webp"),o.loadAsync(At+"nikko-ridges.bin"),new pt().loadAsync(At+"nikko-stands.webp"),new pt().loadAsync(At+"nikko-canopy-groups.webp"),new pt().loadAsync(At+"nantai-autumn.webp"),new pt().loadAsync(At+"akechidaira-woodland.webp"),new pt().loadAsync(At+"autumn-treeline.webp"),new pt().loadAsync(At+"nikko-ridge-light.webp")]).then(([f,u,d,h,p,m,g,v,y,x])=>{if(a=u,i.push(f,a,d,p,m,g,v,y,x),!r){i.forEach(w=>w.dispose());return}a.mapping=gs,f.generateMipmaps=!0,f.minFilter=Bt,f.wrapS=ut,f.needsUpdate=!0,t=vc(f,l),n.add(t),n.backgroundIntensity=1,n.environment=a,n.environmentIntensity=1,n.backgroundRotation.set(0,Gr,0),n.environmentRotation.set(0,Gr,0),d.colorSpace=Xt,d.wrapS=ut,d.anisotropy=4,p.wrapS=p.wrapT=nr,p.anisotropy=4,s=new ye(hc(h),pc(d,p,x)),s.add(mc(s.geometry,new Uint16Array(h),m,d,x)),s.add(dc(g,v,y)),s.name="Nikkō mountain range",n.add(s)}),update(f){l.value=f},dispose(){if(r=!1,s){n.remove(s);const f=new Set;s.traverse(u=>{u.geometry?.dispose(),u.material&&f.add(u.material)});for(const u of f)u.dispose()}t&&(n.remove(t),t.geometry.dispose(),t.material.dispose()),n.environment===a&&(n.environment=null),i.forEach(f=>f.dispose())}}}function vc(n,e){const o=new Ce({side:na,depthWrite:!1,uniforms:{capture:{value:n},skyTime:e,viewToSurvey:{value:new sa().setFromMatrix4(new Ee().makeRotationY(-Gr))},sun:{value:Ke},solarFlux:{value:new X(...vs.irradiance)},eye:{value:!1}},vertexShader:`
      varying vec3 sight;
      void main() {
        sight=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
        #ifdef USE_REVERSED_DEPTH_BUFFER
          gl_Position.z=0.;
        #endif
      }`,fragmentShader:`
      uniform sampler2D capture;
      uniform mat3 viewToSurvey;
      uniform float skyTime;
      uniform vec3 sun,solarFlux;
      uniform bool eye;
      varying vec3 sight;
      #include <common>
      void main() {
        vec3 ray=normalize(sight), survey=viewToSurvey*ray;
        vec2 uv=equirectUv(survey);
        vec2 dx=dFdx(uv), dy=dFdy(uv);
        dx.x-=round(dx.x); dy.x-=round(dy.x);
        vec3 sky=textureGrad(capture,uv,dx,dy).rgb;
        // Advect only photographed cloud contrast. Keep the large-scale
        // sky scattering gradient, horizon, and solar aureole in world space.
        float drift=mod(skyTime*.0000573,1.);
        vec2 upwind=vec2(uv.x-drift,uv.y);
        float arc=length(ray-sun);
        float cloud=smoothstep(.045,.23,ray.y)*smoothstep(.065,.18,arc);
        float upstreamAngle=(upwind.x-.5)*6.2831853;
        float horiz=length(survey.xz);
        vec3 upstream=viewToSurvey*sun;
        cloud*=smoothstep(.065,.18,length(vec3(horiz*cos(upstreamAngle),survey.y,horiz*sin(upstreamAngle))-upstream));
        if(cloud>0.) {
          vec3 base=textureLod(capture,uv,5.).rgb;
          vec3 upstreamBase=textureLod(capture,upwind,5.).rgb;
          vec3 clouds=textureGrad(capture,upwind,dx,dy).rgb/max(upstreamBase,vec3(.0001));
          sky=mix(sky,base*clouds,cloud);
        }
        if(eye) {
          const float radius=.004643;
          float pixel=max(.000006,fwidth(arc));
          float area=1.-smoothstep(radius-.5*pixel,radius+.5*pixel,arc);
          float mu=sqrt(max(0.,1.-pow(arc/radius,2.)));
          vec3 disc=solarFlux*(.45+.55*mu)/(PI*radius*radius*(1.-.55/3.));
          // The camera stores half-floats. Clip the photosphere at the
          // sensor limit while preserving chromaticity and edge coverage.
          sky+=area*disc*min(1.,64000./max(max(disc.r,disc.g),disc.b));
        }
        gl_FragColor=vec4(sky,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new ye(new Qr(2,2,2),o);return r.name="Qwantani daylight",r.frustumCulled=!1,r.renderOrder=1e4,r.onBeforeRender=s=>{o.uniforms.eye.value=s.getRenderTarget()?.texture.name==="River camera HDR",o.uniformsNeedUpdate=!0},r}async function xc(n){const e="/daiya-river-nikko/gorge/"+n,o=await new ct().setResponseType("arraybuffer").loadAsync(e),r=new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),s=await new Response(r).arrayBuffer(),t=new DataView(s),a=t.getUint32(4,!0),l=t.getUint32(8,!0),i=t.getUint32(12,!0);if(t.getUint32(0)!==1112951090||i<2||s.byteLength!==28+4*i+a*l*4*(i+2))throw new Error("Incomplete bank visibility field");const c=t.getFloat32(16,!0),f=t.getFloat32(20,!0),u=t.getFloat32(24,!0),d=Array.from(new Float32Array(s,28,i)),h=new Uint8Array(s,28+4*i);return{nx:a,nz:l,layers:i,x0:c,z0:f,step:u,offsets:d,field:h}}async function yc(){const[n,e]=await Promise.all(["bank-visibility.bin","upper-bank-visibility.bin"].map(xc)),{nx:o,layers:r,offsets:s}=n;if(o!==e.nx||s.length!==e.offsets.length||s.some((f,u)=>f!==e.offsets[u]))throw new Error("Incompatible riverbank visibility regions");const t=n.nz+e.nz,a=4*o*t,l=new Uint8Array(a*(r+2));for(let f=0;f<r+2;f++){let u=a*f;for(const d of[n,e]){const h=4*o*d.nz;l.set(d.field.subarray(h*f,h*(f+1)),u),u+=h}}const i=new Po(l,o,t,r+2);i.minFilter=i.magFilter=Te,i.needsUpdate=!0;const c=`
    uniform highp sampler2DArray bankVisibility;
    float bankSkyGain(vec3 world,vec3 n){
      vec3 face=cross(dFdx(world),dFdy(world));
      face*=inversesqrt(max(dot(face,face),1.e-20));
      bool uphill=world.z<${n.z0.toFixed(3)};
      float spacing=uphill?${e.step}:${n.step};
      vec2 origin=uphill?vec2(${e.x0.toFixed(3)},${e.z0.toFixed(3)}):vec2(${n.x0.toFixed(3)},${n.z0.toFixed(3)});
      vec2 dims=vec2(${o}.,uphill?${e.nz}.:${n.nz}.);
      vec3 sampleP=world+face*(spacing*.31);
      vec2 cell=(sampleP.xz-origin)/spacing+.5;
      vec2 edge=min(cell,dims-cell)*spacing;
      if(min(edge.x,edge.y)<=0.)return 1.;
      cell=clamp(cell,vec2(.5),dims-.5);
      vec2 uv=(cell+vec2(0.,uphill?${n.nz}.:0.))/vec2(${o}.,${t}.);
      vec4 heights=textureLod(bankVisibility,vec3(uv,${r+1}.),0.);
      vec2 meters=vec2(255.,65280.)/1024.;
      float ground=dot(heights.rg,meters)-4.,exposed=dot(heights.ba,meters)-4.;
      float h=sampleP.y-ground;
      if(h>${s.at(-1).toFixed(3)}||h<-.27)return 1.;
      const float levels[${r}]=float[${r}](${s.map(f=>f.toFixed(4)).join(",")});
      int level=0;
      for(int i=1;i<${r-1};i++)if(h>=levels[i])level=i;
      float t=clamp((h-levels[level])/(levels[level+1]-levels[level]),0.,1.);
      vec4 coeff=mix(textureLod(bankVisibility,vec3(uv,float(level)),0.),
                     textureLod(bankVisibility,vec3(uv,float(level+1)),0.),t);
      // Resolve the measured soil/rock surface itself between the volume's
      // height slices. Steep faces and overhangs use the free-space field.
      float onSurface=(1.-smoothstep(.026,.105,abs(world.y-exposed)))*smoothstep(.15,.65,face.y);
      if(onSurface>.001)coeff=mix(coeff,textureLod(bankVisibility,vec3(uv,${r}.),0.),onSurface);
      coeff=(255.*coeff-128.)/64.;
      float side=dot(n.xz,n.xz);
      float gain=coeff.x*pow(max(n.y,0.),2.)+coeff.y*side+dot(coeff.zw,n.xz*abs(n.xz));
      float blend=smoothstep(0.,.70,min(edge.x,edge.y))*smoothstep(-.27,-.06,h)
                 *(1.-smoothstep(${s.at(-2).toFixed(3)},${s.at(-1).toFixed(3)},h));
      return exp(blend*clamp(gain,-1.65,.72));
    }`;return{texture:i,glsl:c}}const bc={nx:15,ny:7,nz:25,x0:-34,x1:34,z0:-78,z1:37,foot:.75,step:4.6},Yo=24,{nx:Rt,ny:Vt,nz:Ft,x0:Yn,x1:wc,z0:Zn,z1:Mc,foot:Jn,step:Qn}=bc,cn=`
uniform highp sampler3D forestRadiance;
vec4 forestBand(ivec3 cell,int band){
  return texelFetch(forestRadiance,cell+ivec3(0,0,band*${Vt}),0);
}
vec2 forestMoments(ivec3 cell,ivec2 p){
  p=clamp(p,ivec2(0),ivec2(5));
  int sector=p.x+6*p.y;vec4 pair=forestBand(cell,6+sector/2);
  return sector%2==0?pair.rg:pair.ba;
}
float forestVisibility(ivec3 cell,vec3 delta){
  float distance=length(delta);
  vec3 dir=delta/max(.0001,abs(delta.x)+abs(delta.y)+abs(delta.z));
  vec2 oct=dir.z<0.?(1.-abs(dir.yx))*sign(dir.xy+vec2(1.e-6)):dir.xy;
  vec2 coord=clamp((oct*.5+.5)*6.-.5,0.,5.),f=fract(coord);
  ivec2 p=ivec2(coord);
  vec2 moments=mix(mix(forestMoments(cell,p),forestMoments(cell,p+ivec2(1,0)),f.x),
                   mix(forestMoments(cell,p+ivec2(0,1)),forestMoments(cell,p+ivec2(1,1)),f.x),f.y);
  float behind=max(0.,distance-moments.x-.085);
  float variance=max(.004,moments.y-moments.x*moments.x);
  float v=variance/(variance+behind*behind);
  return max(.006,v*v*v);
}
vec3 forestFlux(ivec3 cell,vec3 n){
  vec3 w=n*n;
  return w.x*forestBand(cell,n.x<0.?1:0).rgb+w.y*forestBand(cell,n.y<0.?3:2).rgb+w.z*forestBand(cell,n.z<0.?5:4).rgb;
}
vec3 forestLighting(vec3 world,vec3 n,float reflectance,vec3 transmission){
  const vec2 origin=vec2(${Yn}.,${Zn}.),spacing=vec2(${(wc-Yn)/(Rt-1)},${(Mc-Zn)/(Ft-1)});
  vec2 grid=clamp((world.xz-origin)/spacing,vec2(0.),vec2(${Rt-1}.,${Ft-1}.));
  float ground=texture(forestRadiance,vec3((grid+.5)/vec2(${Rt}.,${Ft}.),.5/${Vt*Yo}.)).a;
  vec3 loc=vec3(grid,clamp((world.y-ground-${Jn})/${Qn},0.,${Vt-1}.));
  ivec3 base=ivec3(floor(loc));vec3 f=fract(loc);
  // Tetrahedral interpolation touches four probes. Reject light that would
  // need to pass through a nearby cliff, bridge beam or tree trunk.
  int a=0,b=1,c=2,tmp;
  if(f[a]<f[b]){tmp=a;a=b;b=tmp;}if(f[b]<f[c]){tmp=b;b=c;c=tmp;}if(f[a]<f[b]){tmp=a;a=b;b=tmp;}
  vec4 weight=vec4(1.-f[a],f[a]-f[b],f[b]-f[c],f[c]);vec3 sum=vec3(0.);float total=0.;
  ivec3 cell=base;vec3 receiver=world+n*.07;
  for(int i=0;i<4;i++){
    if(i==1)cell[a]++;else if(i==2)cell[b]++;else if(i==3)cell[c]++;
    ivec3 tap=min(cell,ivec3(${Rt-1},${Ft-1},${Vt-1}));
    vec3 probe=vec3(0.);probe.xz=origin+vec2(tap.xy)*spacing;
    probe.y=forestBand(tap,0).a+${Jn}+float(tap.z)*${Qn};
    float w=weight[i]*forestVisibility(tap,receiver-probe);
    vec3 incoming=reflectance*forestFlux(tap,n);
    if(any(greaterThan(transmission,vec3(0.))))incoming+=transmission*forestFlux(tap,-n);
    sum+=w*incoming;total+=w;
  }
  return sum/max(total,.00001);
}
vec3 forestIrradiance(vec3 world,vec3 n){return forestLighting(world,n,1.,vec3(0.));}`;async function Sc(n,e){const[o,r]=await Promise.all([new ct().setResponseType("arraybuffer").loadAsync("/daiya-river-nikko/gorge/woodland-irradiance.bin"),yc()]),s=o.byteLength/(Rt*Vt*Ft*8);if(s!==6&&s!==Yo)throw new Error("Incomplete woodland light volume");const t=new Uint16Array(o),a=new Uint16Array(Rt*Vt*Ft*Yo*4),l=Gt.toHalfFloat(28),i=Gt.toHalfFloat(784);for(let d=0;d<Yo;d++)for(let h=0;h<Vt;h++)for(let p=0;p<Ft;p++)for(let m=0;m<Rt;m++){const g=4*(d+s*(m+Rt*(p+Ft*h))),v=4*(m+Rt*(p+Ft*(h+Vt*d)));if(d>=s){a[v]=a[v+2]=l,a[v+1]=a[v+3]=i;continue}a.set(t.subarray(g,g+4),v)}const c=new Zr(a,Rt,Ft,Vt*Yo);c.format=it,c.type=qe,c.minFilter=c.magFilter=Te,c.needsUpdate=!0,n.traverse(d=>{const h=d.material;h?.userData.forestLight&&(h.uniforms.forestRadiance.value=c,h.uniforms.hasForestLight.value=!0)});const f=new Set,u=new Set;n.traverse(d=>{if(d.isMesh)for(const h of[].concat(d.material))(h?.isMeshStandardMaterial||h?.isMeshLambertMaterial)&&(f.add(h),!d.geometry.hasAttribute("crownLight")&&!d.geometry.hasAttribute("_lamina")&&u.add(h))});for(const d of f){const h=d.onBeforeCompile,p=d.customProgramCacheKey(),m=d.side===Se&&(d.alphaTest>0||d.isMeshLambertMaterial),g=r&&u.has(d);d.onBeforeCompile=function(v,y){h.call(this,v,y),v.uniforms.forestRadiance={value:c},g&&(v.uniforms.bankVisibility={value:r.texture}),v.vertexShader=`varying vec3 forestWorld;
`+v.vertexShader.replace("#include <project_vertex>",`
        vec4 forestP=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          forestP=instanceMatrix*forestP;
        #endif
        forestWorld=(modelMatrix*forestP).xyz;
        #include <project_vertex>`),v.fragmentShader=`varying vec3 forestWorld;
`+cn+`
`+(g?r.glsl:"")+`
`+v.fragmentShader.replace("#include <aomap_fragment>",`
        vec3 forestNormal=inverseTransformDirection(normal,viewMatrix);
        vec3 probeFill=forestLighting(forestWorld,forestNormal,${m?".85,vec3(.34,.40,.23)":"1.,vec3(0.)"});
        reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,diffuseColor.rgb*probeFill,.86);
        ${g?"reflectedLight.indirectDiffuse*=bankSkyGain(forestWorld,forestNormal);":""}
        #include <aomap_fragment>`)},d.customProgramCacheKey=()=>p+"::woodland-irradiance-"+m+"-"+!!g,d.needsUpdate=!0}}const Aa=`
#if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
  #define getShadow stockGetShadow
#endif
#include <shadowmap_pars_fragment>
#if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF)
  #undef getShadow
  uniform sampler2D forestBlockers;
  uniform vec2 solarSpread;
  float getShadow(sampler2DShadow map,vec2 mapSize,float intensity,float bias,float radius,vec4 coord){
    vec3 p=coord.xyz/coord.w,dx=dFdx(p),dy=dFdy(p);
    if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
    float det=dx.x*dy.y-dx.y*dy.x;
    vec2 slope=abs(det)>1e-12?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0.);
    vec2 texel=1./mapSize;
    float halfTexel=min(.00040,.47*dot(abs(slope),texel));
    #ifdef USE_REVERSED_DEPTH_BUFFER
      p.z+=halfTexel-bias;
    #else
      p.z+=bias-halfTexel;
    #endif
    vec2 disk=radius*texel;
    if(solarSpread.x>0.){
      float depthSum=0.,count=0.;
      vec2 search=min(vec2(.0027),max(3.*texel,solarSpread*min(p.z,.40)));
      for(int i=0;i<8;i++){
        vec2 o=vogelDiskSample(i,8,.31)*search;
        float z=textureLod(forestBlockers,p.xy+o,0.).r;
        float gap=p.z+clamp(dot(slope,o),-.003,.003)-z;
        if(gap>.00065){depthSum+=gap;count+=1.;}
      }
      disk=texel*.72+solarSpread*(depthSum/max(1.,count));
      disk=min(disk,texel*15.);
    }
    float visible=0.;
    for(int i=0;i<16;i++){
      vec2 offset=vogelDiskSample(i,16,.43)*disk;
      visible+=texture(map,vec3(p.xy+offset,p.z+clamp(dot(slope,offset),-.0018,.0018)));
    }
    return mix(1.,visible/16.,intensity);
  }
#endif`;function zc(n,e,o){const r=new lt(1024,1024,{format:Jr,type:yo,minFilter:Lt,magFilter:Lt,depthBuffer:!1}),s={forestBlockers:{value:r.texture},solarSpread:{value:new Ae}},t=new Set;e.traverse(d=>{if(d.isMesh)for(const h of[].concat(d.material))t.add(h)});for(const d of t){if(d.userData.forestLight&&Object.assign(d.uniforms,s),!d.isMeshStandardMaterial&&!d.isMeshLambertMaterial)continue;const h=d.onBeforeCompile,p=d.customProgramCacheKey();d.onBeforeCompile=function(m,g){h.call(this,m,g),Object.assign(m.uniforms,s),m.fragmentShader=m.fragmentShader.replace("#include <shadowmap_pars_fragment>",Aa)},d.customProgramCacheKey=()=>p+"::solar-disc",d.needsUpdate=!0}const a=new Ce({uniforms:{depthMap:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=position.xy*.5+.5;gl_Position=vec4(position,1.);}",fragmentShader:`uniform highp sampler2DShadow depthMap;varying vec2 st;
      void main(){float lo=0.,hi=1.;
        for(int i=0;i<16;i++){float z=(lo+hi)*.5;if(texture(depthMap,vec3(st,z))>.5)lo=z;else hi=z;}
        gl_FragColor=vec4((lo+hi)*.5,0.,0.,1.);
      }`}),l=new Re;l.setAttribute("position",new pe([-1,-1,0,3,-1,0,-1,3,0],3));const i=new Ro,c=new ye(l,a);c.frustumCulled=!1,i.add(c);const f=new br;let u=-1/0;return function(h){const p=o.shadow.map;if(!p||h>=u&&h-u<1.25)return;u=h,a.uniforms.depthMap.value=p.depthTexture;const m=n.getRenderTarget();n.setRenderTarget(r),n.render(i,f),n.setRenderTarget(m);const g=o.shadow.camera,v=(g.far-g.near)*Math.tan(Z.degToRad(.266));s.solarSpread.value.set(v/(g.right-g.left),v/(g.top-g.bottom))}}function kc(n,e,o,r,s,t,a){const[l,i]=new Uint32Array(s,0,2),[c,f]=new Float32Array(s,8,2);if(s.byteLength!==16+l*32+i*4)throw Error("Incomplete woodland stem scan");const u=new Re,d=new en(new Float32Array(s,16,l*8),8);u.setAttribute("position",new oo(d,3,0)),u.setAttribute("normal",new oo(d,3,3)),u.setAttribute("uv",new oo(d,2,6)),u.setIndex(new Xe(new Uint32Array(s,16+l*32,i),1));const h=new tt({map:t,normalMap:a,normalScale:new Ae(.74,.74),roughness:.91}),p=new Map,m=new Fe;for(const g of o){const v=Math.floor(g.x/16)+","+Math.floor(g.z/16);p.has(v)||p.set(v,[]),p.get(v).push(g)}for(const g of p.values()){const v=new _e(u,h,g.length);g.forEach((y,x)=>{const w=y.h*y.width*r/(2*c);m.position.set(y.x,y.y,y.z),m.rotation.y=y.angle,m.scale.set(w,y.h/f,w),m.updateMatrix(),v.setMatrixAt(x,m.matrix)}),v.name="Woodland stems "+e,v.castShadow=v.receiveShadow=!0,n.add(v)}}async function Tc(n,e,o,r,s,t,a,l,i,c){const f="forest-light/"+e,u=new ct().setResponseType("arraybuffer"),d="/daiya-river-nikko/gorge/"+f,[h,p]=await Promise.all([u.loadAsync(d+"-light.bin"),u.loadAsync(d+"-wood.bin")]);if(kc(n,e,o,r,p,i,c),h.byteLength!==2560*40*4)throw Error("Incomplete crown light field");const m=new Zr(new Uint8Array(h),40,64,40);m.format=it,m.minFilter=m.magFilter=Te,m.needsUpdate=!0;const g=new ar,v=[],y=[];for(let b=0;b<5;b++){const M=v.length/3;v.push(-.5,0,b,.5,0,b,-.5,1,b,.5,1,b),y.push(M,M+1,M+2,M+2,M+1,M+3)}g.setAttribute("position",new pe(v,3)),g.setAttribute("rootSize",new ro(new Float32Array(o.flatMap(b=>[b.x,b.y,b.z,b.h])),4)),g.setAttribute("form",new ro(new Float32Array(o.flatMap(b=>[b.angle,b.width*r,b.tint])),3)),g.setIndex(y),g.instanceCount=o.length;const x=new Ce({side:Se,alphaToCoverage:!0,lights:!0,uniforms:{...Yr.clone(ha.lights),colorAtlas:{value:a},frameAtlas:{value:l},crownTransfer:{value:m},groveCover:t,forestRadiance:{value:null},hasForestLight:{value:!1},clock:s},vertexShader:`
      attribute vec4 rootSize;attribute vec3 form;uniform float clock;
      varying vec3 world,crownRoot;varying vec4 shape;varying float layer;
      #include <common>
      void main(){
        vec2 towards=normalize(cameraPosition.xz-rootSize.xz+vec2(.0001));
        vec2 front=towards,right=vec2(front.y,-front.x);
        float radius=.5*rootSize.w*form.y,sl=position.z;
        layer=sl;
        float gust=sin(clock*.86+dot(rootSize.xz,vec2(.17,.094)))+.31*sin(clock*1.57+form.x);
        vec2 bend=vec2(.82,.31)*gust*position.y*position.y*rootSize.w*.007;
        crownRoot=rootSize.xyz+vec3(bend.x,0.,bend.y);shape=vec4(form.x,radius,rootSize.w,form.z);
        world=crownRoot+vec3(0.,(position.y*1.12-.06)*rootSize.w,0.);
        world.xz+=radius*(2.40*position.x*right+(.4*(sl+.5)-1.)*front);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D colorAtlas,frameAtlas,groveCover;
      uniform highp sampler3D crownTransfer;uniform bool hasForestLight;
      varying vec3 world,crownRoot;varying vec4 shape;varying float layer;
      #include <common>
      ${Aa}
      #if NUM_DIR_LIGHTS>0
        struct DirectionalLight{vec3 direction;vec3 color;};
        uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
      #endif
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0
        uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
        uniform bool receiveShadow;
      #endif
      ${cn}
      ${ao}
      vec2 sheet(float view,vec2 uv){return (vec2(mod(view,8.),layer)+clamp(uv,vec2(.0016),vec2(.9984)))/vec2(8.,5.);}
      vec3 decodeNormal(vec2 e){
        vec3 n=vec3(2.*e-1.,0.);n.z=1.-abs(n.x)-abs(n.y);
        if(n.z<0.)n.xy=(1.-abs(n.yx))*sign(n.xy+vec2(.00001));
        return normalize(n);
      }
      vec4 observe(float view,vec3 eye,out vec3 normalLocal,out vec3 hit){
        float a=view*.785398163+shape.x;
        vec2 front=vec2(sin(a),cos(a)),right=vec2(front.y,-front.x);
        float along=max(.22,dot(eye.xz,front));
        float plane=(.4*(layer+.5)-1.)*shape.y;
        vec3 base=world+eye*((plane-dot(world.xz-crownRoot.xz,front))/along);
        vec2 uv=vec2(.5+dot(base.xz-crownRoot.xz,right)/(2.*shape.y),(base.y-crownRoot.y)/shape.z);
        float depth=(texture2D(frameAtlas,sheet(view,uv)).b-.5)*.4*shape.y;
        hit=base+eye*(depth/along);
        uv=vec2(.5+dot(hit.xz-crownRoot.xz,right)/(2.*shape.y),(hit.y-crownRoot.y)/shape.z);
        vec2 at=sheet(view,uv);
        normalLocal=decodeNormal(texture2D(frameAtlas,at).rg);
        vec4 c=texture2D(colorAtlas,at);
        c.a*=step(0.,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
        return c;
      }
      void main(){
        vec3 eye=normalize(cameraPosition-world);
        vec2 axis=cameraPosition.xz-crownRoot.xz;
        float view=(atan(axis.x,axis.y)-shape.x)*1.273239545;
        vec3 na,nb,ha,hb;
        vec4 a=observe(floor(view),eye,na,ha),b=observe(floor(view)+1.,eye,nb,hb);
        float blend=smoothstep(0.,1.,fract(view));
        vec2 weight=vec2((1.-blend)*a.a,blend*b.a);
        float alpha=weight.x+weight.y;
        weight/=max(alpha,.0001);
        vec4 color=vec4(a.rgb*weight.x+b.rgb*weight.y,alpha);
        vec3 normalLocal=normalize(na*weight.x+nb*weight.y+vec3(.00001));
        vec3 hit=ha*weight.x+hb*weight.y;
        float span=448.*max(length(dFdx(world)),length(dFdy(world)))/shape.z;
        float threshold=mix(.29,.12,smoothstep(1.5,9.,span));
        float coverage=smoothstep(threshold-max(.023,.45*fwidth(color.a)),threshold+.04,color.a);
        if(coverage<.01)discard;
        float s=sin(shape.x),c=cos(shape.x);mat2 rotation=mat2(c,-s,s,c);
        vec3 n=normalLocal;n.xz=rotation*n.xz;n=normalize(n);
        vec2 local=transpose(rotation)*(hit.xz-crownRoot.xz)/shape.y;
        vec4 trans=texture(crownTransfer,clamp(vec3(.5+.5*local.x,(hit.y-crownRoot.y)/shape.z,.5+.5*local.y),0.,1.));
        vec3 L=${zr};vec2 sunLocal=transpose(rotation)*normalize(L.xz);
        float own=clamp(trans.r+dot((trans.gb-.5)*2.,sunLocal),0.,1.);
        float beam=min(own,canopySun(groveCover,hit,1.));
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0
          DirectionalLightShadow shadow=directionalLightShadows[0];
          if(receiveShadow)beam*=getShadow(directionalShadowMap[0],shadow.shadowMapSize,shadow.shadowIntensity,
            shadow.shadowBias,shadow.shadowRadius,directionalShadowMatrix[0]*vec4(hit+n*.018,1.));
        #endif
        vec3 albedo=color.rgb*mix(.86,1.14,shape.w);
        vec3 sky=mix(vec3(.042,.036,.023),vec3(.23,.27,.31),n.y*.5+.5);
        if(hasForestLight)sky=forestLighting(hit,n,.85,vec3(.20,.29,.14));
        vec3 light=albedo*sky*mix(.44,1.,trans.a);
        #if NUM_DIR_LIGHTS>0
          float nl=dot(n,L),forward=max(0.,-dot(L,eye));
          light+=albedo*directionalLights[0].color*beam*.31831*
            (max(0.,nl)+max(0.,-nl)*(.22+.33*forward*forward));
        #endif
        gl_FragColor=vec4(light,coverage);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});x.userData.forestLight=!0;const w=new ye(g,x);return w.frustumCulled=!1,w.receiveShadow=!0,w.name="Measured forest crowns "+e,n.add(w),m}function Ac(n,e){const o={broadleaf:[],rooibos:[],scrub:[],shoot:[],stem:[],branch:[]},r=[];for(const l of["meadow","tuft"])n[l]=n[l].filter(({x:i,z:c,angle:f})=>Math.abs(i)>19||c<-32||c>25||Math.abs(i)>13&&f<1.4);for(const l of["hazel","brush"])n[l]=n[l].filter(i=>{const{x:c,z:f,h:u,angle:d}=i,h=Math.hypot(Math.max(0,Math.abs(c)-5.6),Math.max(0,-28-f,f-18));if(h>20)return!0;const p=.5+.28*Math.sin(f*.37+c*.19)+.22*Math.cos(f*.17-c*.43),m=d/(Math.PI*2),g=h<2.4&&u<.9;if(e(c,f)<.12||m>.2+.57*p+(g?.36:0)||Math.abs(f+17-.3057*c)<3.6&&Math.abs(c)<17.5||c>-12.4&&c<-5.5&&Math.abs(f+9)<1.4||c>4.7&&c<10.4&&f>-.8&&f<11.3&&u>1.3)return!1;const v=u>2.7||l==="hazel"&&u>1.7?"broadleaf":!g&&Math.sin(f*.4-c*.22)+Math.cos(d*3.4)>.2?"rooibos":"scrub",y=Math.abs(c)<9.1&&f>-26&&f<18?2.35:6.8,x=Math.min(y,u>4.5?u*.69:u*(v==="broadleaf"?.94:.84)),w=g?0:x>2.65?2:1,b=w===2?1.65+.23*x:w===0?.23+.22*x:.41+.34*x;if(r.some(z=>z.tier===w&&Math.hypot(c-z.x,f-z.z)<b+z.radius))return!1;r.push({x:c,z:f,radius:b,tier:w}),o[v].push({...i,h:x});const M=v==="scrub"?1+Math.floor(3*p):0;for(let z=0;z<M;z++){const S=d*2.71+z*2.4,k=(.22+.57*Math.sin(z*1.7+d)**2)*Math.min(x,1.45),A=c+k*Math.sin(S),_=f+k*Math.cos(S);e(A,_)>.08&&o.scrub.push({...i,x:A,z:_,angle:S,h:x*(.32+.53*Math.cos(S)**2)})}return!1});let s=41953;const t=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=[[10,11.7,1.65,2.2,.6],[8,8.2,1.15,1.37,.38],[8.3,4.25,1.56,1.15,.77],[8.6,11.35,.71,.93,.37],[-10.5,-6.2,1.42,1.48,.58],[-12.7,-3.1,1.75,1.37,.68],[11.3,-1.9,2,2.3,.69],[9.4,-10.8,1.91,2.67,.58],[10.7,16.4,2.5,1.65,.43],[-8.1,3.6,2.4,1.42,.52],[-8.5,-7.4,1.38,1.2,.5],[-10.8,-4,2.05,1.65,.68],[-12.3,-12.1,2.5,1.5,.79],[-9.8,10.4,1.7,2.8,.47],[10.7,-24.2,2.1,1.65,.59],[9.85,18,.77,.51,.43],[11.41,18.5,.75,.49,.48],[10.45,19.8,.91,.46,.37],[11.83,16.13,.58,.65,.52],[12.6,17.32,.9,.55,.44],[10.35,17.49,.47,.41,.38],[10.12,18.91,.43,.29,.51],[11.54,17.74,.36,.45,.46],[12.03,18.17,.49,.45,.78],[11.69,16.37,.43,.45,.64],[12.42,17.55,.41,.34,.69]];for(const[l,i,c,f,u]of a)for(let d=0;d<4+Math.floor(c*f);d++){const h=t()*Math.PI*2,p=Math.sqrt(t()),m=l+c*p*Math.cos(h),g=i+f*p*Math.sin(h),v=2+Math.floor(t()*4);for(let y=0;y<v;y++){const x=t()*Math.PI*2,w=.18+.37*t(),b=m+w*Math.cos(x),M=g+w*Math.sin(x);if(e(b,M)<.17||Math.abs(M+17-.3057*b)<3.6&&Math.abs(b)<17.5||b>-12.4&&b<-5.5&&Math.abs(M+9)<1.4)continue;const z=["shoot","stem","branch"][Math.floor(t()*3)];o[z].push({x:b,z:M,h:u*(.35+.86*t())*(1.08-.27*p),angle:x,width:.89+.55*t(),tint:.55+.4*t(),lean:.11+.6*t()})}}return o}function _c(n){return`
        vec3 root=instanceMatrix[3].xyz;
        float level=clamp(position.y,0.,1.);
        float phase=dot(root.xz,vec2(.29,.17));
        float gust=.68*sin(shrubTime*.91+phase)+.32*sin(shrubTime*1.48+phase*.41);
        vec3 breeze=vec3(.88,0.,.47);
        vec2 localWind=vec2(dot(normalize(instanceMatrix[0].xyz),breeze),dot(normalize(instanceMatrix[2].xyz),breeze));
        float tips=length(position.xz)*level;
        transformed.xz+=localWind*gust*(.020*level*level+.032*tips);
        ${n?"transformed.y+=.008*tips*sin(shrubTime*3.18+dot(position,vec3(11.,6.,8.))+phase);":""}`}function Cc(n,e,o,r,s=!1){const t=/leaf|leaves|foliage/i.test(n.name)&&!/trunk|twigs/i.test(n.name);(t||n.alphaTest>0)&&(n.side=Se,n.transparent=!1,n.alphaTest=Math.min(n.alphaTest||.3,.3),n.alphaToCoverage=!0),n.map&&(n.map.anisotropy=4);const a=r?`
    attribute vec4 _lamina,_flexaxis;varying vec4 sprigBlade;
    float leafTilt(){
      float phase=dot(instanceMatrix[3].xz,vec2(.31,.19))+6.8*_lamina.z;
      return .093*(sin(shrubTime*2.21+phase)+.29*sin(shrubTime*3.61+1.72*phase));
    }`:"",l=_c(t)+(r?`
    sprigBlade=_lamina;
    transformed+=normal*(_flexaxis.w*_lamina.x*_lamina.x*leafTilt());`:"");n.onBeforeCompile=c=>{c.uniforms.shrubTime=e,c.uniforms.groveCover=o,c.vertexShader=`uniform float shrubTime; varying vec3 shrubWorld; varying float autumn;
`+a+`
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        ${l}
        shrubWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
        autumn=clamp(.35+.29*sin(phase*.76)+.24*cos(root.z*.34-root.x*.23)+.20*position.y+.09*sin(position.z*7.+root.x),0.,1.);
      `),r&&(c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=normalize(objectNormal-_flexaxis.xyz*(2.*_lamina.x*leafTilt()));`)),c.fragmentShader=`uniform sampler2D groveCover; varying vec3 shrubWorld; varying float autumn;
`+ao+(t?or:"")+c.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float sunHole=canopySun(groveCover,shrubWorld,1.6);
        ${t?`
          float lum=dot(diffuseColor.rgb,vec3(.26,.62,.12));
          float chroma=smoothstep(-.03,.27,(diffuseColor.g-diffuseColor.b)/max(.035,lum));
          vec3 ochre=mix(vec3(1.55,1.07,.42),vec3(2.25,.86,.23),autumn);
          diffuseColor.rgb=mix(diffuseColor.rgb,lum*ochre,chroma*smoothstep(.40,.94,autumn)*${s?".38":".79"});
        `:""}
      `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse*=sunHole;
        reflectedLight.directSpecular*=${t?"0.":"sunHole"};
        ${t?"reflectedLight.indirectSpecular*=.50;":""}
      `),t&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
        ${rr}
        #ifdef USE_ENVMAP
          float skyView=textureLod(groveCover,clamp((shrubWorld.xz+vec2(45.,63.))/vec2(90.,108.),.001,.999),4.).r;
          vec3 throughSky=getIBLIrradiance(-normal)*RECIPROCAL_PI;
          outgoingLight+=throughSky*sqrt(max(diffuseColor.rgb,vec3(0.)))*(.11+.20*skyView)*(1.-.48*autumn);
        #endif
        #if NUM_DIR_LIGHTS > 0
          outgoingLight+=leafSunlight(diffuseColor.rgb,normal,normalize(vViewPosition),directionalLights[0].direction,
            directionalLights[0].color,sunHole*leafBeam,mix(.68,.32,autumn),.30);
        #endif
        #include <opaque_fragment>
      `)),r&&(c.fragmentShader=`varying vec4 sprigBlade;
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        // The outer leaves lose chlorophyll at different rates. Tannin is
        // concentrated at the edge of the oldest blades.
        float age=smoothstep(.42,.86,sprigBlade.z);
        vec3 pigment=mix(vec3(.65,1.02,.70),vec3(1.,.78,.60),age);
        float margin=age*smoothstep(.60,.98,.73*sprigBlade.y+.27*sprigBlade.x);
        ${s?`
          // Weathering follows each blade's margins. The veins and mottling
          // come from the photograph registered to that blade's curved surface.
          float blade=smoothstep(.008,.055,sprigBlade.x);
          float mottled=sin(vMapUv.x*93.+sin(vMapUv.y*122.))*sin(vMapUv.y*73.);
          float fading=smoothstep(.43,.94,sprigBlade.z+.16*sprigBlade.y+.085*mottled);
          vec3 chlorophyll=vec3(.63,.93,.63),carotene=vec3(1.46,.95,.45);
          vec3 tissue=mix(chlorophyll,carotene,fading);
          tissue=mix(tissue,vec3(.60,.38,.22),smoothstep(.68,.95,sprigBlade.z)*smoothstep(.72,1.,sprigBlade.y+.14*mottled));
          if(!gl_FrontFacing)tissue=mix(tissue,tissue*vec3(.87,.96,.89)+vec3(.075),.67);
          diffuseColor.rgb*=mix(vec3(.93,.84,.76),tissue,blade);
        `:"diffuseColor.rgb*=pigment*mix(vec3(1.),vec3(.69,.48,.32),margin);"}
        roughnessFactor=clamp(roughnessFactor+.11*age,.16,.98);`).replace("#include <opaque_fragment>",`
          outgoingLight-=reflectedLight.indirectDiffuse*(.66*(1.-sprigBlade.w));
          #include <opaque_fragment>`))},n.customProgramCacheKey=()=>s?"weathered-river-shoot":r?"riparian-leaf-blade":t?"river-shrub-leaves":"river-shrub-bark";const i=new vo({depthPacking:xo,map:n.map,alphaTest:n.alphaTest,side:n.side});return i.onBeforeCompile=c=>{c.uniforms.shrubTime=e,c.vertexShader=`uniform float shrubTime;
`+a+`
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+l)},i.customProgramCacheKey=()=>r?"riparian-leaf-shadow":t?"windfall-sprig-shadow":"windfall-twig-shadow",i}function Rc(n,e,o){const r=[],s=[],t=[],a=[],l=[[[233,474,4],[218,443,20],[216,402,29],[214,358,3]],[[30,481,3],[44,447,17],[59,405,19],[70,370,3]],[[342,298,3],[334,264,18],[328,231,22],[320,196,4]]];let i=79679;const c=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,f=[[8.6,10.65,1.27,2.2],[9.5,13.1,1.65,1.45],[11.4,11.05,1.91,1.8],[7.6,8,1.17,1.4],[8.83,3.7,1.36,2],[-8.2,-4.9,1.75,2.1],[-9.3,-.5,2.2,2.7],[-8.6,3.4,1.54,1.37],[-10.4,-8.7,1.7,2.1],[10.55,19.16,1.03,.63],[11.54,17.78,.71,.55],[10.12,16.8,.56,1.11]];for(const[p,m,g,v]of f)for(let y=0;y<70;y++){const x=c()*Math.PI*2,w=Math.sqrt(c()),b=p+g*w*Math.cos(x),M=m+v*w*Math.sin(x);if(e(b,M)<.13||b>-12.4&&b<-5.5&&Math.abs(M+9)<1.4)continue;const S=c()*Math.PI*2,k=Math.sin(S),A=Math.cos(S),_=.071+.092*c(),C=_*(.205+.083*c()),D=_*(.07+.15*c()),F=(c()-.5)*.25*_,U=l[Math.floor(c()*l.length)],T=c(),R=.53+.56*c(),E=r.length/3;for(let N=0;N<4;N++)for(let V=-1;V<=1;V++){const j=N/3,I=V*C*(N===0||N===3?.19:1),L=b+k*_*(j-.5)+A*I,H=M+A*_*(j-.5)-k*I,W=.012+D*(1-Math.sin(j*Math.PI))+.006*(1-Math.abs(V))+Math.max(0,F*V);if(r.push(L,e(L,H)+W,H),s.push((U[N][0]+V*U[N][2])/512,U[N][1]/512),t.push(R*(.76+.7*T),R*(.72-.21*T),R*(.49-.19*T)),N&&V<1){const q=E+3*(N-1)+V+1;a.push(q,q+3,q+1,q+1,q+3,q+4)}}}const u=new Re;for(const[p,m,g]of[["position",r,3],["uv",s,2],["color",t,3]])u.setAttribute(p,new pe(m,g));u.setIndex(a),u.computeVertexNormals();const d=new tt({map:o,side:Se,alphaTest:.37,vertexColors:!0,roughness:.92}),h=new ye(u,d);h.name="Curled forest leaf litter",h.receiveShadow=!0,n.add(h)}async function Fc(n,e,o,r,s){const t=Ac(e,o),a=t.broadleaf.find(h=>Math.hypot(h.x-20.67,h.z+1.07)<.015);a&&(a.x=27.42,a.z=-1.32);const l=new an,[i,c,f]=await Promise.all(["shrubs3d/models.gltf","forest-sprigs/model.gltf","forest-sprigs/close-shoot.gltf"].map(h=>l.loadAsync("/daiya-river-nikko/gorge/"+h)));Rc(n,o,c.scene.children[0].material.map);const u=f.scene.children[0];u.material=c.scene.children[0].material.clone(),u.name="closeShoot",t.closeShoot=[],t.shoot=t.shoot.filter(h=>{const p=Math.hypot(h.x-9.324,h.z-4.122)<.06,m=Math.hypot(h.x-11.56,h.z-18.3)<.52&&h.h>.35;return!p&&!m?!0:(t.closeShoot.push(h),!1)});const d=new Fe;for(const h of[...i.scene.children,...c.scene.children,u]){const p=new Map;for(const m of t[h.name]){if(Es(m.x,m.z,.45+.45*m.h))continue;const g=Math.floor(m.z/20)+16*Math.sign(m.x);p.has(g)||p.set(g,[]),p.get(g).push(m)}h.traverse(m=>{if(!m.isMesh)return;const g=Cc(m.material,r,s,m.geometry.hasAttribute("_lamina"),h===u);for(const v of p.values()){const y=new _e(m.geometry,m.material,v.length);y.name="Riverbank "+h.name+" "+m.material.name;const x=new ge,w=v.some(b=>b.x>8&&b.x<14&&b.z>14.6&&b.z<21.6);v.forEach(({x:b,z:M,h:z,angle:S,width:k,tint:A,lean:_},C)=>{const D=z*(.8+.16*k);if(d.position.set(b,o(b,M)-Math.min(.11,z*.055),M),d.rotation.set(_??.08*Math.sin(M*.72),S*2.71,.07*Math.cos(b*.77+M),"YXZ"),d.scale.set(D*(.85+.25*A),z,D*(1.09-.24*A)),w){if(x.setRGB(1,1,1),b>8&&b<14&&M>14.6&&M<21.6){const F=h.name==="scrub"?.39:.74;d.scale.multiplyScalar(F),d.scale.y*=.8,d.rotation.x+=.14+.21*Math.sin(S)**2;const U=.5+.5*Math.sin(M*1.04+b*.68);x.setRGB(.55+.13*A+.23*U,.6+.16*A-.12*U,.51+.17*A)}y.setColorAt(C,x)}d.updateMatrix(),y.setMatrixAt(C,d.matrix)}),y.receiveShadow=!0,y.castShadow=v.some(b=>Math.abs(b.x)<27&&b.z>-38&&b.z<33),y.customDepthMaterial=g,n.add(y)}})}}const Dc=(n,e)=>Math.round(n*1e6)+","+Math.round(e*1e6);function Pc(n){const e=[...n,n[0]],o=[n[0]];function r(s,t){const[a,l]=e[s],[i,c]=e[t],f=i-a,u=c-l,d=f*f+u*u;let h=.012**2,p=0;for(let m=s+1;m<t;m++){const g=e[m][0]-a,v=e[m][1]-l,y=d?Math.max(0,Math.min(1,(g*f+v*u)/d)):0,x=(g-y*f)**2+(v-y*u)**2;x>h&&(h=x,p=m)}p?(r(s,p),r(p,t)):o.push(e[t])}return r(0,n.length),o.pop(),o}function Lc(n,e,o){const r=n.getAttribute("position"),s=e.elements,t=new Float64Array(r.count*3);let a=1/0,l=-1/0;for(let g=0;g<r.count;g++){const v=r.getX(g),y=r.getY(g),x=r.getZ(g),w=3*g;t[w]=s[0]*v+s[4]*y+s[8]*x+s[12],t[w+1]=s[1]*v+s[5]*y+s[9]*x+s[13],t[w+2]=s[2]*v+s[6]*y+s[10]*x+s[14],a=Math.min(a,t[w+1]),l=Math.max(l,t[w+1])}if(a>=0||l<-.22)return[];const i=l>=0?0:l-Math.min(.16,(l-a)*.35),c=new Map,f=[];function u(g,v){const y=(i-t[g+1])/(t[v+1]-t[g+1]),x=t[g]+y*(t[v]-t[g]),w=t[g+2]+y*(t[v+2]-t[g+2]),b=Dc(x,w);return c.has(b)||c.set(b,{point:[x,w],edges:[]}),c.get(b)}const d=n.index?.array,h=d?.length??r.count;for(let g=0;g<h;g+=3){let v=3*(d?d[g]:g),y=3*(d?d[g+1]:g+1),x=3*(d?d[g+2]:g+2);const w=t[v+1]>=i,b=t[y+1]>=i,M=t[x+1]>=i;if(w===b&&w===M)continue;w===b?[v,x]=[x,v]:w===M&&([v,y]=[y,v]);const z=u(v,y),S=u(v,x);if(z===S||z.edges.some(A=>A.a===S||A.b===S))continue;const k={a:z,b:S,used:!1};z.edges.push(k),S.edges.push(k),f.push(k)}const p=Array.from(c.values()).filter(g=>g.edges.length===1);for(;p.length;){const g=p.pop(),v=g.edges.find(x=>!x.used);if(!v)continue;v.used=!0;const y=v.a===g?v.b:v.a;y.edges.filter(x=>!x.used).length===1&&p.push(y)}const m=[];for(const g of f){if(g.used)continue;let v=g.a,y=g;const x=[];do x.push(v.point),y.used=!0,v=y.a===v?y.b:y.a,y=v.edges.find(C=>!C.used);while(v!==g.a&&y);if(v!==g.a||x.length<3)continue;const w=Pc(x);if(w.length<3)continue;let b=1/0,M=-1/0,z=1/0,S=-1/0;for(const[C,D]of w)b=Math.min(b,C),M=Math.max(M,C),z=Math.min(z,D),S=Math.max(S,D);const k=(b+M)/2,A=(z+S)/2,_=Math.sqrt(Math.max(...w.map(([C,D])=>(C-k)**2+(D-A)**2)));_<(l<0?.18:.07)||o(k,A)>=i&&w.every(([C,D])=>o(C,D)>=i)||m.push({x:k,z:A,r:_,maxY:l,sliceY:i,polygon:w})}return m}function Bc(n,e,o,r){e.name="Shinkyo right-bank bearing ledge",e.castShadow=e.receiveShadow=!0,e.material.map.anisotropy=e.material.normalMap.anisotropy=8,n.add(e),e.updateMatrixWorld();const s=Lc(e.geometry,e.matrixWorld,o);for(const{polygon:t}of s)for(let a=-16.5;a<=-11.5;a+=.5){let l=1/0;for(let i=0;i<t.length;i++){const[c,f]=t[i],[u,d]=t[(i+1)%t.length];(f<=a&&a<d||d<=a&&a<f)&&(l=Math.min(l,c+(u-c)*(a-f)/(d-f)))}Number.isFinite(l)&&r.push({x:l+.38,z:a,r:.41})}}function Co(n){const e=atob(n.samples??n.centimeters),o=n.scale??.01;return(r,s)=>{const t=(r-n.x)/n.step,a=(s-n.z)/n.step;if(t<0||a<0||t>=n.width-1||a>=n.height-1)return 0;const l=Math.floor(t),i=Math.floor(a),c=i*n.width+l,f=Z.lerp(e.charCodeAt(c),e.charCodeAt(c+1),t-l),u=Z.lerp(e.charCodeAt(c+n.width),e.charCodeAt(c+n.width+1),t-l);return o*Z.lerp(f,u,a-i)}}function Ec(n){return n.x===4.95&&n.z===13.7||n.ratio!==void 0&&n.x>-1.1&&n.x<7.2&&n.z>14&&n.z<19.6}function _a(n,e,o,r){const s=n.onBeforeCompile;if(n.map.anisotropy=n.normalMap.anisotropy=8,n.normalScale){const t=e?.73:.78;n.normalScale.set(t,Math.sign(n.normalScale.y)*t)}n.onBeforeCompile=t=>{s(t),t.uniforms.riffleMineral={value:o},t.uniforms.riffleGrain={value:r},t.fragmentShader=`uniform sampler2D riffleMineral,riffleGrain;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 rockN=inverseTransformDirection(normalize(vNormal),viewMatrix);
        vec3 chart=pow(abs(rockN),vec3(4.));chart/=max(.001,chart.x+chart.y+chart.z);
        vec3 gp=gorgeWorld/${e?".18":".39"};
        vec3 fleck=chart.x*texture2D(riffleMineral,gp.zy).rgb+chart.y*texture2D(riffleMineral,gp.xz+.37).rgb+chart.z*texture2D(riffleMineral,gp.xy+.63).rgb;
        vec3 mean=chart.x*textureLod(riffleMineral,gp.zy,6.).rgb+chart.y*textureLod(riffleMineral,gp.xz+.37,6.).rgb+chart.z*textureLod(riffleMineral,gp.xy+.63,6.).rgb;
        float grit=clamp((dot(fleck,vec3(.24,.65,.11))+.014)/(dot(mean,vec3(.24,.65,.11))+.014),.55,1.72);
        // Recesses retain water after the adjacent exposed grains have drained.
        float retained=.35*(grit-1.)+.50*(fleck.g-fleck.b)-.15*rockN.y;
        float drying=smoothstep(.012,.19,gorgeWorld.y-stage-.078*retained);
        diffuseColor.rgb*=mix(vec3(.45,.53,.57),vec3(1.),drying)*mix(1.,grit,${e?".34":".47"});
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 worldN=inverseTransformDirection(normal,viewMatrix),weight=pow(abs(worldN),vec3(4.));
        weight/=max(.001,weight.x+weight.y+weight.z);
        vec3 grainPos=gp;
        vec2 gx=texture2D(riffleGrain,grainPos.zy).rg*2.-1.;
        vec2 gy=texture2D(riffleGrain,grainPos.xz+.37).rg*2.-1.;
        vec2 gz=texture2D(riffleGrain,grainPos.xy+.63).rg*2.-1.;
        vec3 slope=weight.x*vec3(0.,gx.y,gx.x)+weight.y*vec3(gy.x,0.,gy.y)+weight.z*vec3(gz,0.);
        normal=normalize(mat3(viewMatrix)*(worldN+mix(.19,.38,drying)*(slope-worldN*dot(slope,worldN))));
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float wetRoughness=clamp(.25+.24*roughnessFactor+.038*(grit-1.),.25,.53);
        roughnessFactor=mix(wetRoughness,clamp(.20+.78*roughnessFactor,.52,.95),drying);`)},n.customProgramCacheKey=()=>e?"riffle-waterworn-gravel":"riffle-fracture-faces"}function ea(n,e,o,r,s,t){return _a(e.material,!!e.userData.replacementArea,s,t),e.castShadow=e.receiveShadow=!0,n.add(e),o.push(e),r.push(...e.userData.obstacles),Co(e.userData.heightfield)}function Uc(n,e,o,r,s,t){const a=e.material=r.clone();a.vertexColors=!1,a.normalScale.setScalar(.92),a.map.anisotropy=a.normalMap.anisotropy=8,t(a);const l=a.onBeforeCompile;a.onBeforeCompile=i=>{l(i),i.uniforms.pebbleSurface={value:s},i.fragmentShader=`uniform sampler2D pebbleSurface;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        // The same photographed chart supplies the mesh displacement, colour,
        // normal, ambient occlusion and roughness of each pebble on the slope.
        vec3 sediment=texture2D(pebbleSurface,vMapUv).rgb;
        float dryGravel=smoothstep(.010,.115,gorgeWorld.y-stage+.020*(sediment.r-.5));
        diffuseColor.rgb*=mix(vec3(.44,.51,.55),vec3(.96,.98,1.),dryGravel);
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=sediment.b*mix(.50,1.,dryGravel);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        reflectedLight.indirectDiffuse*=mix(.37,1.,sediment.g);`)},a.customProgramCacheKey=()=>"waterworn-gravel-bedding",e.castShadow=e.receiveShadow=!0,n.add(e),o.push(e)}function Nc(n,e,o,r){const s=e.geometry.clone(),t=s.getAttribute("position"),a=s.getAttribute("normal"),l=s.getAttribute("tangent"),i=1.16,c=Math.cos(i),f=Math.sin(i),u=.74;for(let h=0;h<t.count;h++){const p=t.getX(h)-4.03,m=t.getZ(h)-18.1,g=.83+u*(c*p+f*m),v=-16.12+u*(c*m-f*p),y=t.getY(h)+.222+.028*p+.018*m;t.setXYZ(h,g,o(g,v)-.047+u*y,v);const x=a.getX(h),w=a.getZ(h),b=l.getX(h),M=l.getZ(h);a.setXYZ(h,c*x+f*w,a.getY(h),c*w-f*x),l.setXYZ(h,c*b+f*M,l.getY(h),c*M-f*b)}s.computeBoundingSphere(),s.computeBoundingBox();const d=new ye(s,e.material);d.name="Gravel lodged below the bridge block",d.castShadow=d.receiveShadow=!0,n.add(d),r.push(d)}function Ic(n,e,o,r,s,t){n.map=e,n.normalMap=o;const a=n.onBeforeCompile;n.onBeforeCompile=l=>{a(l),l.uniforms.cascadeMoss={value:r.color},l.uniforms.cascadeMossNormal={value:r.normal},l.uniforms.scannedColor={value:s},l.uniforms.scannedNormal={value:t},l.vertexShader=`attribute vec3 _bank;varying vec3 cascadeBank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cascadeBank=_bank;`),l.fragmentShader=`varying vec3 cascadeBank;uniform sampler2D cascadeMoss,cascadeMossNormal,scannedColor,scannedNormal;
`+l.fragmentShader.replace("#include <map_fragment>",`
        vec3 bankN=inverseTransformDirection(normalize(vNormal),viewMatrix);
        vec3 tri=pow(abs(bankN),vec3(4.));tri/=max(.001,tri.x+tri.y+tri.z);
        vec3 rockP=gorgeWorld/1.68;
        vec2 uX=rockP.zy+vec2(.17,.43),uY=rockP.xz+vec2(.62,.25),uZ=rockP.xy+vec2(.31,.77);
        vec3 stone=tri.x*texture2D(map,uX).rgb+tri.y*texture2D(map,uY).rgb+tri.z*texture2D(map,uZ).rgb;
        float minerals=dot(stone,vec3(.23,.68,.09));
        vec4 native=texture2D(scannedColor,vMapUv);
        float pigment=stone.g-stone.b+.33*(stone.g-stone.r);
        float x=gorgeWorld.x+12.;
        float bankDistance=gorgeWorld.z-(-9.15+.32*sin(x*.85)+.18*sin(x*1.72));
        float plunge=smoothstep(-13.36,-12.98,gorgeWorld.x)*(1.-smoothstep(-12.10,-11.74,gorgeWorld.x));
        float splash=plunge*smoothstep(.10,.33,bankDistance)
          *(1.-smoothstep(.42,.97,bankDistance+.24*(minerals-.23)));
        // Both walls stay wet near the falling core. Fine mineral seams break the
        // waterline and carry persistent dark runnels farther down the face.
        vec3 grain=texture2D(map,vec2((gorgeWorld.x+gorgeWorld.z)*3.4,gorgeWorld.y*.82)).rgb;
        float seam=dot(grain,vec3(.23,.68,.09));
        float fallEdge=(1.-smoothstep(.34,1.10,abs(bankDistance)+.38*(seam-.25)))*
          (1.-smoothstep(2.55,2.98,gorgeWorld.y+.27*seam))*plunge;
        float damp=max(cascadeBank.z,max(splash,fallEdge));
        vec2 turfUV=(gorgeWorld.xz+.27*gorgeWorld.y*vec2(.38,1.))/.61;
        vec3 turf=texture2D(cascadeMoss,turfUV).rgb;
        float tuft=smoothstep(.13,.55,bankN.y)*smoothstep(.021,.115,pigment+.022*cascadeBank.y);
        tuft*=.77*(1.-.58*damp);
        vec3 granite=mix(stone,minerals*vec3(.93,.99,1.),.34);
        granite=mix(granite,native.rgb*1.02,native.a*.76);
        granite*=.89+.21*smoothstep(.06,.43,seam);
        vec3 wetStone=granite*mix(vec3(.91),vec3(.35,.39,.40),damp);
        diffuseColor.rgb*=cascadeBank.x*mix(wetStone,turf*vec3(.77,.83,.68),tuft);
      `).replace("#include <normal_fragment_maps>",`
        vec3 rx=texture2D(normalMap,uX).xyz*2.-1.,ry=texture2D(normalMap,uY).xyz*2.-1.,rz=texture2D(normalMap,uZ).xyz*2.-1.;
        vec2 sx=rx.xy/max(.35,rx.z),sy=ry.xy/max(.35,ry.z),sz=rz.xy/max(.35,rz.z);
        vec3 slopes=tri.x*vec3(0.,sx.y,sx.x)+tri.y*vec3(sy.x,0.,sy.y)+tri.z*vec3(sz.x,sz.y,0.);
        vec3 blades=texture2D(cascadeMossNormal,turfUV).xyz*2.-1.;
        slopes=mix(slopes,vec3(blades.x,.12*(blades.x+blades.y),blades.y)/max(.4,blades.z),tuft*.82);
        vec3 perturbed=normalize(bankN+(.72+.16*tuft)*(slopes-bankN*dot(slopes,bankN)));
        vec3 captured=texture2D(scannedNormal,vMapUv).xyz*2.-1.;
        float facing=dot(captured,bankN);
        perturbed=normalize(mix(perturbed,captured,native.a*(1.-.68*tuft)*smoothstep(.16,.65,facing)*.82));
        normal=normalize(mat3(viewMatrix)*perturbed);
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.88,.43-.11*splash,damp*(1.-tuft));`)},n.customProgramCacheKey=()=>"cascade-measured-triplanar-rock"}function Er(n,e){const o=n.geometry,{position:r,normal:s,tangent:t}=o.attributes;for(let a=0;a<r.count;a++){const l=r.getX(a),i=r.getZ(a),c=s.getY(a),f=(e(l+.05,i)-e(l-.05,i))/.1,u=(e(l,i+.05)-e(l,i-.05))/.1,d=s.getX(a)-c*f,h=s.getZ(a)-c*u,p=Math.hypot(d,c,h)||1;if(s.setXYZ(a,d/p,c/p,h/p),t){const m=t.getX(a),g=t.getZ(a),v=t.getY(a)+m*f+g*u,y=Math.hypot(m,v,g);t.setXYZ(a,m/y,v/y,g/y)}r.setY(a,r.getY(a)+e(l,i))}return o.computeBoundingBox(),o.computeBoundingSphere(),n.castShadow=n.receiveShadow=!0,n.material.map.anisotropy=8,n.material.normalMap&&(n.material.normalMap.anisotropy=8),Co(n.userData.heightfield)}const Vc=[[10.88,17.8,.82,.83,.61,.27,-.09,.13,.22,1.32],[10.16,18.28,.65,.6,.48,2.92,.14,.15,.22,.54],[13.77,17.95,.7,.54,.52,2.18,.18,-.23,.14,.62]];function jc(n,e,o,r,s){const t=new X;for(const[a,l,i,c,f,u,d,h,p,m]of Vc){const g=o.clone();g.color.setRGB(m*1.09,m*1.025,m*.97),g.side=Mr,g.normalScale.setScalar(1.12),g.map.anisotropy=8,g.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float skyFace=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
        float grains=dot(diffuseColor.rgb,vec3(.23,.68,.09));
        float worn=smoothstep(.34,.89,skyFace)*smoothstep(.034,.19,grains);
        diffuseColor.rgb+=worn*(vec3(.085,.064,.052)+diffuseColor.rgb*vec3(.15,.082,.045));
      `)},g.customProgramCacheKey=()=>"weathered-forebank-granite";const v=new ye(e,g);v.name="Forebank granite",v.position.set(a,r(a,l)-p,l),v.rotation.set(d,u,h),v.scale.set(i,c,f),v.updateMatrix();const y=new Float32Array(16).fill(1/0),x=new Float32Array(16),w=e.attributes.position;for(let b=0;b<2;b++)for(let M=0;M<w.count;M++){t.fromBufferAttribute(w,M).applyMatrix4(v.matrix);const z=t.x-a,S=t.z-l,k=z*z+S*S,A=Math.floor((Math.atan2(S,z)/(2*Math.PI)+1)*16)%16;b?k>.65*x[A]&&(y[A]=Math.min(y[A],t.y-r(t.x,t.z))):x[A]=Math.max(x[A],k)}v.position.y-=Math.max(0,Math.max(...y.filter(Number.isFinite))+.035),v.receiveShadow=v.castShadow=!0,n.add(v),s.push({x:a,z:l,r:Math.sqrt(Math.max(...x))})}}function Gc(n,e,o,r){const s=[[10.14,17.23,.62,.4,46,.62],[9.76,17.65,.41,.62,34,.63],[10.65,18.76,.43,.3,20,.36],[11.34,18.53,.65,.29,24,.31],[11.78,17.71,.43,.62,28,.44],[11.5,16.96,.5,.38,21,.43],[10.76,16.35,.4,.55,22,.51],[11.83,15.89,.71,.49,18,.38],[11.17,15.85,.26,.63,23,.32,.61],[11.47,15.18,.29,.46,19,.24,.44],[11.66,14.7,.27,.38,16,.33,.36],[12.17,14.32,.38,.27,17,.23,.29],[12.37,15.55,.22,.3,13,.25,.31],[10.79,14.49,.17,.44,15,.29,.4],[10.64,15.92,.34,.22,15,.43,.59],[11.13,15.26,.18,.32,13,.31,.54]],t=new _e(e.geometry,e.material,s.reduce((c,f)=>c+f[4],0));t.name="Forebank sedges",t.castShadow=t.receiveShadow=!0;const a=new Fe,l=new ge;let i=0;for(const[c,f,u,d,h,p,m=1]of s)for(let g=0;g<h;g++){const v=r(0,Math.PI*2),y=Math.sqrt(r(0,1)),x=c+u*y*Math.cos(v),w=f+d*y*Math.sin(v),b=(1-.43*y*y)*r(.6,1.18),M=p*b/.154,z=m*r(.08,.96)*(1-.62*Z.smoothstep(x,11.25,12.15));a.position.set(x,o(x,w)-.023,w),a.rotation.set(r(-.19,.19),r(0,Math.PI*2),r(-.23,.17)),a.scale.set(M*r(1.06,1.46),M,M*r(1.15,1.86)),a.updateMatrix(),t.setMatrixAt(i,a.matrix),t.setColorAt(i++,l.setRGB(.68+.6*z,.82+.12*z,.6-.16*z))}n.add(t)}const Hc=[[0,10.22,16.39,1.47,1.39,2.1,-.2,.09,.83],[2,10.48,16.52,1.06,1.2,.55,.29,-.17,.68],[3,10.82,15.61,1.16,.97,2.88,-.35,-.24,.57],[1,11.04,15.45,.62,1.18,1.83,.19,-.12,.28],[1,11.53,14.66,1.34,.97,-.62,.38,.25,.48],[2,11.7,14.51,.87,.8,1.15,-.27,-.09,.49],[3,11.88,14.32,.55,.7,2.5,-.2,.43,.22],[0,12.26,13.72,.81,1.11,1.7,.18,-.22,.49],[2,12.78,16,.81,.89,-2.55,-.2,.26,.21],[1,12.69,16.18,.55,.75,.34,.31,-.24,.32],[1,11.73,18.48,.74,.82,2.4,.34,.18,.16],[3,11.9,18.74,.97,1.16,-.9,-.13,-.1,.29]];function Wc(n,e,o,r,s,t){const a=Hc.filter(f=>f[0]===r),l=new _e(e,o,a.length),i=new Fe,c=new ge;a.forEach(([,f,u,d,h,p,m,g,v],y)=>{i.position.set(f,s(f,u)-.028,u),i.rotation.set(m,p,g,"YXZ"),i.scale.set(d,d*h,d*(.78+.21*v)),i.updateMatrix(),l.setMatrixAt(y,i.matrix),l.setColorAt(y,c.setRGB(.75+.5*v,.81+.12*v,.74+.06*v))}),t&&(l.customDepthMaterial=t),l.name="Bracken in fallen branches",l.castShadow=l.receiveShadow=!0,n.add(l)}const Ca=`
  frondHeight=smoothstep(.04,.41,length(position.xz)+position.y*.28);
  vec3 foot=instanceMatrix[3].xyz;
  float gust=.72*sin(fernTime*.93+dot(foot.xz,vec2(.35,.27)))+.28*sin(fernTime*1.84+foot.x*.41);
  vec3 wind=vec3(.84,0.,.37);
  vec2 bend=vec2(dot(normalize(instanceMatrix[0].xyz),wind),dot(normalize(instanceMatrix[2].xyz),wind));
  transformed.xz+=bend*.019*frondHeight*frondHeight*gust;
  transformed.y+=.009*frondHeight*frondHeight*sin(fernTime*2.12+dot(position.xz,vec2(9.,6.))+foot.z*.41);
`,ta=`
  float phase=6.283*_pinna.z+dot(instanceMatrix[3].xz,vec2(.32,.28));
  float flutter=sin(fernTime*2.18+phase)+.28*sin(fernTime*4.09+phase*1.31);
  transformed+=normal*(.0029*_pinna.x*_pinna.x*flutter);
`;function Oc(n,e){const o=n.clone(),r=n.onBeforeCompile;o.vertexColors=!0,o.defines={...n.defines,DIVIDED_BRACKEN:1},o.onBeforeCompile=t=>{r.call(o,t),t.vertexShader=`attribute vec4 _pinna; varying vec4 fernTissue;
`+t.vertexShader.replace("#include <project_vertex>",ta+`
fernTissue=_pinna;
#include <project_vertex>`),t.fragmentShader=`varying vec4 fernTissue;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      // The wettest pinnae stay green along the sheltered rachis while
      // exposed tips on the older, lower fronds fade through olive to russet.
      float spotting=gn(vMapUv*95.)+.30*gn(vMapUv*243.);
      float patina=smoothstep(.22,.92,fernTissue.w+.19*(spotting-.57));
      float margin=smoothstep(.62,.99,fernTissue.x)*smoothstep(.55,.88,patina);
      float value=dot(diffuseColor.rgb,vec3(.25,.65,.10));
      diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.90,.97,.85),value*vec3(1.62,1.00,.46),.82*patina);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.63,.43,.24),margin);
      roughnessFactor=clamp(roughnessFactor+.09*patina,.30,.95);
    `)},o.customProgramCacheKey=()=>"scanned-bank-pinnae";const s=new vo({depthPacking:xo,map:o.map,alphaTest:o.alphaTest,side:o.side});return s.onBeforeCompile=t=>{t.uniforms.fernTime=e,t.vertexShader=`attribute vec4 _pinna;uniform float fernTime;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float frondHeight;
`+Ca+ta)},s.customProgramCacheKey=()=>"scanned-bank-pinnae-depth",{mat:o,depth:s}}function qc(n,e,o,r,s,t){const a=[[9.61,4.66,3,.66,.38,2.45,.78],[9.81,4.79,2,.42,.36,.16,.39],[10.01,4.27,1,.59,.32,1.79,.41],[10.15,4.35,3,.32,.28,-.73,.69],[10.37,3.74,0,.56,.42,-1.43,.8],[10.53,3.61,2,.41,.36,.63,.35],[10.65,4.9,3,.76,.42,-2.95,.66],[10.72,4.96,2,.3,.21,.46,.4],[10.81,2.89,1,.72,.55,.35,.51],[8.98,2.75,3,.62,.4,2.78,.85],[8.91,4.82,2,.42,.36,-.63,.54]],l=new Fe,i=new ge,c=new X(0,1,0),f=new X,u=new zt;for(const[z,S]of o.entries()){const k=a.filter(_=>_[2]===z);if(!k.length)continue;const A=new _e(S.geometry,r,k.length);A.name="Low opening-bank bracken",k.forEach(([_,C,,D,F,U,T],R)=>{f.set(e(_-.045,C)-e(_+.045,C),.045*2,e(_,C-.045)-e(_,C+.045)).normalize(),l.quaternion.setFromUnitVectors(c,f),l.quaternion.multiply(u.setFromAxisAngle(c,U)),l.position.set(_,e(_,C)-.009,C),l.scale.set(D,F,D*(.72+.28*T)),l.updateMatrix(),A.setMatrixAt(R,l.matrix),A.setColorAt(R,i.setRGB(.69+.54*T,.82-.29*T,.63-.27*T))}),A.castShadow=A.receiveShadow=!0,n.add(A)}const d=new _e(s.geometry,t.mat,1);l.position.set(9.08,e(9.08,3.27)-.014,3.27),l.rotation.set(.03,4.3,0,"YXZ"),l.scale.set(1.51,2.45,1.3),l.updateMatrix(),d.setMatrixAt(0,l.matrix),d.setColorAt(0,i.setRGB(.64,.79,.6)),d.customDepthMaterial=t.depth,d.name="Sunward bracken",d.castShadow=d.receiveShadow=!0,n.add(d),Xc(n,e,s,r);const h=[],p=[],m=[];let g=16387;const v=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;function y(z,S,k){const A=h.length/3,_=new X,C=new X;for(let D=0;D<z.length;D++){const F=D/(z.length-1),U=z[D],T=z[Math.min(D+1,z.length-1)].clone().sub(z[Math.max(D-1,0)]).normalize();_.crossVectors(T,Math.abs(T.y)>.9?new X(0,0,1):c).normalize(),C.crossVectors(T,_);const R=S*(1-.87*F),E=(.5+.5*F)*k;for(let N=0;N<5;N++){const V=N*Math.PI*2/5,j=R*Math.cos(V),I=R*Math.sin(V);if(h.push(U.x+_.x*j+C.x*I,U.y+_.y*j+C.y*I,U.z+_.z*j+C.z*I),p.push(.19*E,.095*E,.033*E),D){const L=A+(D-1)*5;m.push(L+N,L+(N+1)%5,L+N+5,L+(N+1)%5,L+(N+1)%5+5,L+N+5)}}}}function x(z,S,k,A,_){const C=Math.cos(S),D=Math.sin(S),F=h.length/3;for(let U=0;U<4;U++){const T=U/3,R=Math.sin(T*Math.PI),E=k*(.012+.069*R),N=Z.lerp(z.y,A,T)+R*k*.18;for(let V=-1;V<=1;V++){const j=V*E;h.push(z.x+C*k*T-D*j,N+j*(.36+.37*T)+(V===0?.35*E:0),z.z+D*k*T+C*j);const I=_*(.62+.38*T)*(V===0?1.06:V<0?.86:1);p.push(.31*I,.174*I,.06*I)}if(U)for(let V=0;V<2;V++){const j=F+3*(U-1)+V;m.push(j,j+1,j+3,j+1,j+4,j+3)}}}const w=[[9.58,4.49,3],[9.85,4.72,4],[10.05,4.24,5],[10.27,4.19,2],[10.54,3.56,6],[10.38,4.61,3],[10.78,4.82,4],[9.81,3.13,3],[8.94,4.72,2]];for(const[z,S,k]of w){const A=v()*2*Math.PI;for(let _=0;_<k;_++){const C=A+2.85*(v()-.5),D=.14+.38*v(),F=.026+.068*v(),U=v()*.038,T=(v()-.5)*.16,R=.7+.71*v(),E=z+.054*(v()-.5),N=S+.054*(v()-.5),V=[];for(let j=0;j<=6;j++){const I=j/6,L=T*Math.sin(I*Math.PI),H=E+Math.cos(C)*D*I-Math.sin(C)*L,W=N+Math.sin(C)*D*I+Math.cos(C)*L,q=e(H,W)-.006+Math.sin(Math.PI*I)*F*(.68+.65*I)+I*U;V.push(new X(H,q,W))}if(y(V,.0013+.00155*v(),R),_%3===0)for(const j of[3,4]){const I=V[j],L=C+(j===3?1:-1)*(.37+.49*v()),H=.045+.052*v(),W=Math.cos(L)*H,q=Math.sin(L)*H,K=e(I.x+W,I.z+q)+.015;x(I,L,H,K,R)}}}const b=new Re;b.setAttribute("position",new pe(h,3)),b.setAttribute("color",new pe(p,3)),b.setIndex(m),b.computeVertexNormals();const M=new ye(b,new tt({vertexColors:!0,roughness:.9,side:Se}));M.name="Bent last-season bracken stems",M.castShadow=M.receiveShadow=!0,n.add(M)}function Xc(n,e,o,r){const s=[[9.78,4.13,2.96,.69,1.27,.56],[9.83,4.03,2.83,.44,1.09,.33],[10.01,4.53,-1.22,.85,1.4,.64],[9.61,4.73,-.62,.74,1.09,.46],[9.72,3.86,1.29,.57,1.39,.74],[10.29,3.99,2.09,.88,1.06,.44],[10.03,16.58,1.29,.87,1.75,.72],[10.1,16.46,1.62,.71,1.6,.66],[10.29,17.03,-.92,.82,1.71,.78],[10.24,17.14,-.58,.6,1.61,.51],[11.81,18.24,.91,.88,1.89,.49],[11.68,18.35,1.2,.58,1.52,.65],[11.88,18.11,.46,.67,1.83,.55],[12.06,17.62,2.47,.78,1.58,.7]],{position:t,uv:a}=o.geometry.attributes,l=o.geometry.index.array,[i,c]=o.userData.fallenBlade,f=l.subarray(i,i+c),u=[...new Set(f)],d=D=>Math.hypot(t.getX(D),t.getZ(D));let h=u[0],p=h;for(const D of u)d(D)<d(h)&&(h=D),d(D)>d(p)&&(p=D);const m=t.getX(h),g=t.getZ(h),v=t.getX(p)-m,y=t.getZ(p)-g,x=Math.hypot(v,y),w=v/x,b=y/x,M=[],z=[],S=[],k=[];for(const[D,F,U,T,R,E]of s){const N=new Map,V=Math.cos(U),j=Math.sin(U);for(const I of u){const L=t.getX(I)-m,H=t.getZ(I)-g,W=w*L+b*H,q=-b*L+w*H,K=W/x;if(K>T)continue;const ee=W*R,ae=q*R,ne=D+ee*V-ae*j,Q=F+ee*j+ae*V,Y=Math.max(0,.013*Math.sin(3.1*K+.09))+.007*Math.abs(Math.sin(q*94))*K;N.set(I,M.length/3),M.push(ne,e(ne,Q)+.005+Y,Q),z.push(a.getX(I),a.getY(I));const $=(.71+.51*E)*(.91+.09*Math.sin(8.3*K+2*U));S.push(1.32*$,.78*$,.42*$)}for(let I=0;I<f.length;I+=3){const L=N.get(f[I]),H=N.get(f[I+1]),W=N.get(f[I+2]);L!==void 0&&H!==void 0&&W!==void 0&&k.push(L,H,W)}}const A=new Re;for(const[D,F,U]of[["position",M,3],["uv",z,2],["color",S,3]])A.setAttribute(D,new pe(F,U));A.setIndex(k),A.computeVertexNormals(),A.computeBoundingSphere();const _=new tt({map:r.map,normalMap:r.normalMap,normalScale:new Ae(.53,.53),roughness:.93,alphaTest:.46,side:Se,vertexColors:!0});_.onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    float leafDry=dot(diffuseColor.rgb,vec3(.27,.63,.10));
    diffuseColor.rgb=vec3(1.34,.91,.51)*leafDry;
  `)};const C=new ye(A,_);C.name="Winter fronds caught in the bank duff",C.receiveShadow=!0,n.add(C)}function ln(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function $c(n,e,o,r){const s=n.onBeforeCompile;n.onBeforeCompile=t=>{s(t),t.uniforms.surveyRelief={value:e},t.uniforms.surveyMineral={value:o},t.fragmentShader=`uniform sampler2D surveyRelief, surveyMineral;
`+t.fragmentShader.replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 surfaceN = inverseTransformDirection(normal, viewMatrix);
        vec3 weight = pow(abs(surfaceN), vec3(4.));
        weight /= max(.001, weight.x + weight.y + weight.z);
        vec3 p = gorgeWorld / ${r?"1.42":"1.50"};
        vec2 u = p.zy + vec2(.31,.18), v = p.xz, w = p.xy + vec2(.56,.30);
        vec2 xRelief = texture2D(surveyRelief,u).rg*2.-1.;
        vec2 yRelief = texture2D(surveyRelief,v).rg*2.-1.;
        vec2 zRelief = texture2D(surveyRelief,w).rg*2.-1.;
        vec3 slopes = weight.x*vec3(0.,xRelief.y,xRelief.x) +
          weight.y*vec3(yRelief.x,0.,yRelief.y) + weight.z*vec3(zRelief,0.);
        normal = normalize(mat3(viewMatrix) * normalize(surfaceN +
          ${r?".48":".44"}*(slopes - surfaceN*dot(surfaceN,slopes))));
        ${r?`vec3 grain = weight.x*texture2D(surveyMineral,u).rgb +
            weight.y*texture2D(surveyMineral,v).rgb + weight.z*texture2D(surveyMineral,w).rgb;
          vec3 localMean = weight.x*texture2D(surveyMineral,u,4.).rgb +
            weight.y*texture2D(surveyMineral,v,4.).rgb + weight.z*texture2D(surveyMineral,w,4.).rgb;
          float grainRatio=dot(grain,vec3(.24,.63,.13))/max(.025,dot(localMean,vec3(.24,.63,.13)));
          diffuseColor.rgb*=clamp(pow(grainRatio,.47),.59,1.52);`:`
          float duffGrain=weight.x*texture2D(surveyRelief,u).b+
            weight.y*texture2D(surveyRelief,v).b+weight.z*texture2D(surveyRelief,w).b;
          diffuseColor.rgb*=exp(1.64*(duffGrain-.5));`}
      `)},n.customProgramCacheKey=()=>r?"surveyed-gorge-granite":"surveyed-forest-duff"}async function Kc(n,e,o,r,s,t,a){const l=await Promise.all(["corridor","deadfall","cliff"].map(h=>e.loadAsync(o+"corridor/"+h+".gltf")));if(!t())return;const i=new St;i.name="Scanned woodland river corridor";for(const h of l)i.add(...h.scene.children.slice());const c=[],f=[],u=new Set;for(const h of i.children){h.castShadow=h.receiveShadow=!0,h.material.map.anisotropy=8;const p=h.material.name.startsWith("hurst");u.has(h.material)||(h.material.name.startsWith("conifer")&&h.material.color.setRGB(.57,.68,.61),s(h.material,p),$c(h.material,p?a.rockNormal:a.litterNormal,a.rockColor,p),u.add(h.material)),r.push(h);const m=Co(h.userData.heightfield);c.push(m),p&&f.push(m)}n.add(i);const d=h=>(p,m)=>{let g=0;for(const v of h)g=Math.max(g,v(p,m));return g};return{rise:d(c),stoneRise:d(f)}}const Yc=[[15,5.2,3.5,1.15,.13,17,1.85,.81],[14.6,7.1,2.7,.62,-.19,9,1.51,.72],[16.4,9.1,3.1,.75,.51,11,1.57,.86],[13.6,-.5,2.9,1,-.35,13,1.96,.71],[11.45,-8.9,2.9,.89,1.35,18,1.77,.49],[10.52,-10,1.45,.56,1.34,8,1.32,.72],[-10.3,6.5,3.5,1.25,1.29,20,1.78,.77],[-9,10.8,2,.75,1.57,10,1.53,.69],[-11.45,1.5,3.1,1.1,.98,17,1.87,.84],[-12.8,-1.7,1.8,1.15,.48,9,1.87,.59],[-7.8,2.8,1.74,.66,1.2,8,1.34,.61],[13.1,-26.2,3.8,1.05,.42,12,1.68,.69]];function Zc(n,e,o,r){const s=n.getObjectByName("Scanned woodland river corridor");if(!s)return;const t=o.map(()=>[]),a=new Fe,l=new ge,i=ln(1308057);for(const[c,f,u,d,h,p,m,g]of Yc){const v=Math.cos(h),y=Math.sin(h);for(let x=0;x<p;x++){const w=x*2.39996+i()*.67,b=Math.sqrt((x+.54)/p),M=u*b*Math.cos(w),z=d*b*Math.sin(w),S=c+v*M-y*z,k=f+y*M+v*z;if(S>8.15&&S<12.4&&k>1.2&&k<5.74||S>6.55&&S<13.5&&k>8.25&&k<17.95)continue;const A=e(S,k);if(A<.15)continue;const _=m*(.81+.39*i())*(1.08-.19*b),C=g+(i()-.5)*.43,D=Math.min(3,Math.floor(i()*4));t[D].push([S,A,k,_,C,i()*Math.PI*2])}}for(const[c,f]of t.entries()){const u=new _e(o[c].geometry,r,f.length);u.name="Bank bracken colony",u.castShadow=u.receiveShadow=!0;for(const[d,[h,p,m,g,v,y]]of f.entries())a.position.set(h,p-.025,m),a.rotation.set(.07*Math.cos(y),y,.075*Math.sin(m*.43),"YXZ"),a.scale.set(g,g*(1.01+.28*Math.sin(h*.73+y)**2),g*(.85+.21*Math.cos(m))),a.updateMatrix(),u.setMatrixAt(d,a.matrix),l.setRGB(.82+.69*v,.96-.21*v,.77-.29*v),u.setColorAt(d,l);s.add(u)}}function Jc(n,e){const o=n.getObjectByName("Scanned woodland river corridor");if(!o)return;const r=[[-10.85,9.75,2.45,1.2,.35,7,1.56],[-11.27,6.15,2.1,1.25,-.21,8,1.74],[-10.36,2.42,2.34,.96,.65,7,1.62],[-13.5,-1.05,2.84,1.61,.34,9,1.61],[-17.5,.65,3.55,1.42,1.14,9,2.12],[-16.3,8.95,2.7,1.55,.37,8,1.83],[14.12,6.54,2.7,.83,.45,7,1.53],[16.47,3.75,2.62,1.4,-.02,8,1.67],[17.41,9.1,2.37,1.15,.64,7,1.61],[14.29,.65,2.53,.95,-.65,7,1.62],[10.76,-10.46,1.9,.7,1.42,9,1.26],[12.16,-9.14,2.05,1.22,1.27,7,1.41],[10.25,-26.65,3.04,1.12,.56,9,1.42]],s={broadleaf:[],rooibos:[],scrub:[]},t=new Fe,a=new ge,l=ln(912233);for(const[c,f,u,d,h,p,m]of r){const g=Math.cos(h),v=Math.sin(h);for(let y=0;y<p;y++){const x=l()*Math.PI*2,w=Math.sqrt(l()),b=u*w*Math.cos(x),M=d*w*Math.sin(x),z=c+g*b-v*M,S=f+v*b+g*M;if(z>8.15&&z<12.4&&S>1.2&&S<5.74||z>6.55&&z<13.5&&S>8.25&&S<17.95)continue;const k=y<2?"broadleaf":y%3===2?"rooibos":"scrub",A=m*(k==="broadleaf"?1.14:k==="rooibos"?.87:.56)*(.78+.45*l());s[k].push([z,e(z,S)-.039,S,A,A*(1.03+.37*l()),l()*Math.PI*2,.5+.44*l()])}}const i=new Set;for(const c of n.children){if(!c.isInstancedMesh||!c.name.startsWith("Riverbank ")||i.has(c.name))continue;const f=s[c.name.split(" ")[1]];if(!f)continue;i.add(c.name);const u=new _e(c.geometry,c.material,f.length);u.name="Sheltered "+c.name.toLowerCase(),u.customDepthMaterial=c.customDepthMaterial,u.castShadow=u.receiveShadow=!0;for(const[d,[h,p,m,g,v,y,x]]of f.entries())t.position.set(h,p,m),t.rotation.set(.07*Math.cos(y),y,.11*Math.sin(y),"YXZ"),t.scale.set(v,g,v*(.89+.19*Math.cos(h))),t.updateMatrix(),u.setMatrixAt(d,t.matrix),u.setColorAt(d,a.setRGB(.93+.3*x,.95+.07*x,.77+.13*x));o.add(u)}}function Qc(n,e,o){const r=n.getObjectByName("Scanned woodland river corridor");if(!r)return;const s=[[-8.44,9.05,1.08,.59,.61],[-9.15,7.52,.73,.87,.74],[-8.47,5.72,.85,.41,.54],[-9.41,4.26,1.21,.53,.67],[-9.5,1.5,.87,.72,.62],[-10.39,-.34,1.32,.55,.76],[-10.93,11.05,1.18,.7,.62],[-13.15,7.86,1.52,.85,.69],[13.48,6.16,.92,.51,.61],[15.46,7.67,1.15,.55,.78],[16.9,5.2,1.23,.78,.63],[13,4.75,.65,.39,.71],[12.34,-8.62,.74,1.27,.69],[10.88,-10.26,.47,.96,.55]],t=ln(77124),a=new Fe,l=new ge,i=new _e(o.geometry,o.material,s.length*18);let c=0;for(const[f,u,d,h,p]of s){const m=Math.atan2(e(f+.15,u)-e(f-.15,u),e(f,u+.15)-e(f,u-.15));for(let g=0;g<18;g++){const v=g*2.39996+.4*t(),y=Math.sqrt((g+t())/18),x=f+d*y*Math.cos(v),w=u+h*y*Math.sin(v),b=e(x,w);if(b<.13)continue;const M=p*(1.03-.37*y)*(.78+.4*t())/.154,z=.53+.44*t();a.position.set(x,b-.018,w),a.rotation.set(.13*Math.cos(m),v,.23*Math.sin(m),"YXZ"),a.scale.set(M*(1.05+.4*t()),M,M*1.26),a.updateMatrix(),i.setMatrixAt(c,a.matrix),i.setColorAt(c++,l.setRGB(1.09+.44*z,.82+.11*z,.51-.1*z))}}i.count=c,i.name="Dry sedges on the relief",i.castShadow=i.receiveShadow=!0,r.add(i)}const eo=(n,e,o)=>Z.smoothstep(o,n,e);function el(n,e,o){if(e>-55||e<-86||n>-12||n<-54||o<1)return o;const r=eo(55,64,-e)*(1-eo(76,86,-e))*eo(12,20,-n)*(1-eo(43,54,-n))*eo(1,5,o),s=Math.exp(-(((n+31+.35*(e+66))/2.3)**2))+.88*Math.exp(-(((n+22-.19*(e+69))/1.7)**2));return o-r*(.19*o+1.16*s+.54*Math.sin(.72*n+.37*e)+.35*Math.sin(.34*e-.25*n))}const tl=`
  float bendExposure=0.;
  vec2 bendRockUV=vec2(0.);
  if (gorgeWorld.z < -35.) {
    float reach=smoothstep(35.,43.,-gorgeWorld.z)*(1.-smoothstep(74.,85.,-gorgeWorld.z));
    vec2 soil=gorgeWorld.xz;
    float canopyBed=.52*gn(soil*.35)+.31*gn(soil*.83)+.17*gn(soil*2.06);
    vec2 floorUV=mat2(.82,.57,-.57,.82)*soil/1.57+vec2(.09,.23);
    vec3 mossPile=surveyTile(mossColor,floorUV,0.);
    float contact=smoothstep(.08,.55,gorgeWorld.y-stage);
    float mossSeam=smoothstep(.29,.66,canopyBed+.11*(duffPbr.g-.45))*contact;
    float peat=reach*bankMix;
    vec3 needleColor=diffuseColor.rgb*vec3(.49,.54,.47);
    vec3 mossBed=mossPile*vec3(.62,.71,.48);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(needleColor,mossBed,.77*mossSeam),peat);
    diffuseColor.rgb*=1.-.30*reach*(1.-contact)*(.53+.47*gn(soil*.69));
    // The steep front of the spur is exposed rock. Here the projection
    // follows the face so the measured fissures keep their proportions.
    vec3 cutFace=normalize(cross(dFdx(gorgeWorld),dFdy(gorgeWorld)));
    float slope=1.-abs(cutFace.y);
    float oxidized=.51*gn(soil*.64)+.32*gn(soil*1.35)+.17*gn(soil*3.04);
    float cut=reach*smoothstep(.19,.58,slope+.23*(oxidized-.47))*
      smoothstep(.06,.48,gorgeWorld.y-stage);
    if(cut>.005){
      vec3 weights=pow(abs(cutFace),vec3(5.));weights/=dot(weights,vec3(1.));
      vec3 rockP=gorgeWorld/2.38;
      bendExposure=cut;
      bendRockUV=weights.x>weights.z && weights.x>weights.y?rockP.zy+vec2(.19,.21):
        (weights.y>weights.z?rockP.xz:rockP.xy+vec2(.08,.27));
      vec3 mineral=weights.x*surveyTile(mossColor,rockP.zy+vec2(.19,.21),1.)+
        weights.y*surveyTile(mossColor,rockP.xz,1.)+
        weights.z*surveyTile(mossColor,rockP.xy+vec2(.08,.27),1.);
      float cleft=smoothstep(.26,.67,oxidized+.12*(1.-cutFace.y));
      vec3 cliff=mineral*mix(vec3(.47,.49,.44),vec3(.87,.81,.71),cleft);
      diffuseColor.rgb=mix(diffuseColor.rgb,cliff,cut*.89);
    }
  }`,ol=`
  if(bendExposure>.005){
    vec3 fissure=surveyTile(mossNormal,bendRockUV,1.)*2.-1.;
    mat3 stoneFrame=getTangentFrame(-vViewPosition,normalize(vNormal),bendRockUV);
    normal=normalize(mix(normal,stoneFrame*normalize(vec3(fissure.xy*.83,fissure.z)),bendExposure*.87));
  }`,rl=[[1,-37.7,-67.4,5.1,3.65,-.26,1.64,.22],[0,-31.8,-66.6,3.9,2.65,-.37,1.48,.28],[1,-26.2,-66.3,3.45,2.36,.25,1.2,.22],[0,-24.9,-64.3,2.2,1.53,-.45,.9,.1],[2,-22.9,-61.1,4.5,1.71,.12,.91,.06],[3,-18.7,-61.9,1.83,1.39,-.51,.85,.09],[6,-28.6,-63,2.95,1.56,.39,2.6,.095],[4,-31,-64.5,2.5,1.23,-.66,3.1,.095],[1,-8.02,-49.55,2.22,1.36,-.92,.99,.14],[2,-8.3,-47.3,3.92,2.21,-.85,.98,.12],[3,-6.24,-45.6,1.78,1.59,.47,1.1,.11],[1,-5,-47.1,2.21,1.32,-.51,.9,.11],[3,-11.5,-51.5,2.72,1.9,-1.51,1.42,.1],[2,-13.9,-52.4,3.07,1.5,2.52,.82,.08],[2,-1.95,-43.6,3.05,1.8,2.57,.82,.075],[3,2.28,-40,1.66,1.29,1.85,.88,.06],[1,5.37,-42.2,2.7,1.38,-.72,1.2,.17],[4,-3.31,-46.1,2.47,1.17,-.76,2.8,.1],[6,-.92,-45.5,1.61,1.29,-.59,1.79,.025],[5,2.89,-44.9,2.4,1.92,.3,4.65,.065],[4,3.98,-42.7,2.53,1.37,.72,2.85,.105],[6,6.01,-42,2.4,1.59,2.16,2.7,.09],[4,-.25,-47.84,1.55,1.19,1.33,2.58,.06],[4,-2.3,-48.47,2.2,1.04,-1.12,2.72,.105],[5,-5.67,-50.3,1.93,1.63,2.13,3.82,.08],[6,4.45,-48.9,2.76,2,-.23,2.54,.085],[2,7.9,-38.02,3.31,1.5,-1.46,.67,.06],[6,-3.12,-50.64,1.47,.98,-.87,1.92,.05],[4,-1.28,-50.54,1.54,.97,-.24,2.08,.06],[4,-5.1,-49.62,1.26,.74,1.17,2.02,.05],[2,-3.13,-43.81,1.27,.74,-.96,.42,.065],[3,-.1,-41.68,1.13,.83,-.48,.38,.045],[2,2.01,-39.92,1.51,.81,.66,.48,.074],[4,1.04,-43.02,1.62,1.05,-.45,2.83,.15]],nl=[[0,-3.2,-52.02,3.24,1.61,2.24,-.37,.31],[7,-4.78,-51.13,2.09,1.03,1.64,-.46,.33],[2,-4.14,-50.71,1.28,.58,1.13,-.09,.25],[8,-1.57,-51.8,2.37,1.18,1.85,.55,.3],[3,-1.58,-50.74,1.03,.61,.84,-.26,.22],[1,-.39,-50.65,1.13,.61,.85,-.56,.3],[9,-.1,-48.53,2.25,.94,1.49,-.48,.49],[6,-1.13,-48.33,1.21,.69,1.09,1.04,.37],[3,.84,-48.32,.99,.56,.81,-.61,.35],[2,.6,-47.91,.54,.29,.4,.51,.24],[7,-6.11,-48.57,2.33,1.43,1.31,-1.22,.37],[4,-6.7,-48.39,1.62,1.05,1.19,-.71,.32],[5,-5.75,-48.05,.81,.48,.73,-.67,.27],[6,-6,-49.47,1.07,.64,.83,-.48,.36],[1,-2.96,-49.56,1.19,.54,.82,-1.52,.29],[3,-2.3,-49.65,.76,.46,.56,-.67,.31],[4,-1.61,-49.35,.57,.34,.48,-1.13,.28],[5,-3.89,-50.03,.78,.4,.63,.55,.29]];function al(n,e,o,r,s){const t=e.flatMap(f=>f.scene.children),a=new Map,l=new X(0,1,0),i=new X,c=new zt;for(const[f,u,d,h,p,m,g,v]of nl){const y=t[f],x=y.geometry.clone();if(!a.has(y.material)){const D=y.material.clone();D.map.anisotropy=8,D.color.setRGB(.74,.78,.77),s(D,!0),a.set(y.material,D)}x.computeBoundingBox();const w=x.boundingBox,b=w.getSize(new X),M=w.getCenter(new X);x.translate(-M.x,-w.min.y,-M.z),x.scale(h/b.x,p/b.y,m/b.z);const z=(h+m)*.2;i.set(o(u-z,d)-o(u+z,d),2*z,o(u,d-z)-o(u,d+z)).normalize(),i.lerp(l,.42).normalize(),x.applyQuaternion(c.setFromAxisAngle(l,g)),x.applyQuaternion(c.setFromUnitVectors(l,i)),x.translate(u,o(u,d)-p*v,d);let S=1/0;const k=x.getAttribute("position"),A=[];for(let D=0;D<k.count;D+=2){const F=k.getY(D)-o(k.getX(D),k.getZ(D));S=Math.min(S,F),i.x*(k.getX(D)-u)+i.z*(k.getZ(D)-d)>.15*z&&A.push(F)}A.sort((D,F)=>D-F);const _=A.length?A[Math.floor(A.length*.1)]:S;_>-.04&&x.translate(0,-_-.04,0);const C=new ye(x,a.get(y.material));C.name="Upper bend bedrock spine",C.castShadow=C.receiveShadow=!0,C.userData.exposedBank=!0,n.add(C),Xr(x,r.field)}}function Xr(n,e){const o=n.getAttribute("position"),r=n.index.array,{x0:s,z0:t,spacing:a,width:l,height:i,values:c}=e;for(let f=0;f<r.length;f+=3){const u=r[f],d=r[f+1],h=r[f+2],p=(o.getX(u)-s)/a,m=(o.getZ(u)-t)/a,g=(o.getX(d)-o.getX(u))/a,v=(o.getZ(d)-o.getZ(u))/a,y=(o.getX(h)-o.getX(u))/a,x=(o.getZ(h)-o.getZ(u))/a,w=g*x-y*v;if(Math.abs(w)<1e-8)continue;const b=Math.max(0,Math.ceil(p+Math.min(0,g,y))),M=Math.min(l-1,Math.floor(p+Math.max(0,g,y))),z=Math.max(0,Math.ceil(m+Math.min(0,v,x))),S=Math.min(i-1,Math.floor(m+Math.max(0,v,x)));for(let k=z;k<=S;k++)for(let A=b;A<=M;A++){const _=((A-p)*x-(k-m)*y)/w,C=(g*(k-m)-v*(A-p))/w;if(_<0||C<0||_+C>1)continue;const D=o.getY(u)+_*(o.getY(d)-o.getY(u))+C*(o.getY(h)-o.getY(u)),F=k*l+A;c[F]=Math.max(c[F],D)}}}function sl(n){const e={x0:-46,z0:-75,spacing:.16,width:373,height:263},{x0:o,z0:r,spacing:s,width:t,height:a}=e,l=e.values=new Float32Array(t*a).fill(-1/0);return{field:e,finish(){for(let i=0;i<l.length;i++)l[i]=Number.isFinite(l[i])?Math.max(0,l[i]-n(o+i%t*s,r+Math.floor(i/t)*s)):0;return(i,c)=>{const f=(i-o)/s,u=(c-r)/s;if(f<0||u<0||f>=t-1||u>=a-1)return 0;const d=Math.floor(u)*t+Math.floor(f),h=f%1,p=u%1,m=Z.lerp(l[d],l[d+1],h),g=Z.lerp(l[d+t],l[d+t+1],h);return Z.lerp(m,g,p)}}}}function il(n,e,o){const r=n.onBeforeCompile,s=n.customProgramCacheKey();n.customProgramCacheKey=()=>s+"-washed-cut-side",n.onBeforeCompile=t=>{r(t),t.uniforms.cutColor={value:e},t.uniforms.cutNormal={value:o},t.vertexShader=`attribute float cutSide; varying float cutExposure;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 cutExposure=cutSide;`),t.fragmentShader=`varying float cutExposure; uniform sampler2D cutColor,cutNormal;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec3 nCut=normalize(cross(dFdx(gorgeWorld),dFdy(gorgeWorld)));
        vec2 cutUV=abs(nCut.x)>abs(nCut.z)?gorgeWorld.zy:gorgeWorld.xy;
        cutUV/=1.24;
        float edgeGrain=smoothstep(.09,.73,cutExposure)*(1.-smoothstep(.57,.91,abs(nCut.y)));
        vec3 mineral=texture2D(cutColor,cutUV).rgb;
        diffuseColor.rgb=mix(diffuseColor.rgb,mineral*vec3(.62,.64,.59),edgeGrain*.93);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if(edgeGrain>.015){
          vec3 cuts=texture2D(cutNormal,cutUV).xyz*2.-1.;
          mat3 frame=getTangentFrame(-vViewPosition,normalize(vNormal),cutUV);
          normal=normalize(mix(normal,frame*cuts,edgeGrain*.83));
        }`)}}function oa(n){n.computeVertexNormals();const e=n.getAttribute("position"),o=n.getAttribute("normal"),r=n.index.array,s=new Float32Array(e.count),t=new Float32Array(e.count*3);for(let i=0;i<r.length;i+=3){const c=r[i],f=r[i+1],u=r[i+2],d=e.getX(f)-e.getX(c),h=e.getY(f)-e.getY(c),p=e.getZ(f)-e.getZ(c),m=e.getX(u)-e.getX(c),g=e.getY(u)-e.getY(c),v=e.getZ(u)-e.getZ(c),y=h*v-p*g,x=p*m-d*v,w=d*g-h*m,b=Math.hypot(y,x,w);if(!b)continue;const M=b*(1+.25*x/b);for(const z of[c,f,u])M>s[z]&&(s[z]=M,t[3*z]=y/b,t[3*z+1]=x/b,t[3*z+2]=w/b)}const a=new Map,l=[];for(let i=0;i<e.count;i++){let c=o.getX(i),f=o.getY(i),u=o.getZ(i);Math.hypot(c,f,u)<.5&&(c=t[3*i],f=s[i]?t[3*i+1]:1,u=t[3*i+2]);const d=[e.getX(i),e.getY(i),e.getZ(i)].map(m=>Math.round(m*14e3)).join(","),h=a.get(d)||[];let p=h.find(m=>m.x*c+m.y*f+m.z*u>.5);p||(p={x:c,y:f,z:u,sx:0,sy:0,sz:0},h.push(p),a.set(d,h)),p.sx+=c,p.sy+=f,p.sz+=u,l.push(p)}for(let i=0;i<e.count;i++){const{sx:c,sy:f,sz:u}=l[i],d=Math.hypot(c,f,u);o.setXYZ(i,c/d,f/d,u/d)}}async function cl(n,e,o,r,s,t,a,l,i,c){const[f,...u]=await Promise.all([e.loadAsync(o+"upstream-bank/scans.gltf"),...i]);if(!t())return;const d=f.scene.children,h=new St;h.name="Upper bend geology and forest floor";const p=sl(r);for(const[m,g]of d.entries())g.material.map.anisotropy=8,g.material.normalMap&&(g.material.normalMap.anisotropy=8),g.material.flatShading=!1,g.material.color.setRGB(...m<2?[.69,.75,.77]:m<4?[.73,.77,.79]:m===6?[.52,.59,.43]:[.84,.9,.78]),s(g.material,m<4),m<4&&il(g.material,a,l);for(const[m,g,v,y,x,w,b,M]of rl){const z=d[m],S=z.geometry.clone(),k=S.getAttribute("position"),A=S.getAttribute("_border"),_=Math.cos(w),C=Math.sin(w),D=(y+x)*.42,F=(r(g+D,v)-r(g-D,v))/(2*D),U=(r(g,v+D)-r(g,v-D))/(2*D),T=m<2?.87:m<4?.32:.45,R=Math.min(1,T/Math.max(1e-4,Math.hypot(F,U))),E=r(g,v),N=m<2?.88:m===5?.71:1,V=[];for(let L=0;L<k.count;L+=3){if(A.getX(L)>.79)continue;const H=k.getX(L)*y,W=k.getZ(L)*x,q=g+_*H+C*W,K=v-C*H+_*W,ee=E+R*(F*(q-g)+U*(K-v));V.push(ee-r(q,K))}V.sort((L,H)=>L-H);const j=Math.max(0,(V[Math.floor(V.length*.87)]||0)-.12);for(let L=0;L<k.count;L++){const H=k.getX(L)*y,W=k.getZ(L)*x,q=g+_*H+C*W,K=v-C*H+_*W,ee=r(q,K),ae=E-j+R*(F*(q-g)+U*(K-v)),ne=.2+.12*Math.sin(q*1.44+K*.76)+.09*Math.sin(K*2.04-q*.48),Q=eo(ne,1,A.getX(L)),Y=m<2?Z.lerp(ae,ee,.39):m<4?ae:Z.lerp(ae,ee,.56),$=Y+M+N*b*k.getY(L),J=Math.min(ee-.12,Y-.13);A.setX(L,(1-eo(.5,.99,Q))*eo(.11,.61,$-J));const te=m===5?.21:m===6?.076:.119,ie=m<4?Z.lerp(J,$,Q):ee-.09+Q*(M+.09-te+N*b*k.getY(L));k.setXYZ(L,q,ie,K)}m<4&&S.setAttribute("cutSide",A),S.deleteAttribute("_border"),oa(S),S.computeBoundingSphere(),S.computeBoundingBox();const I=new ye(S,z.material);I.name="Upstream "+z.name,I.castShadow=I.receiveShadow=!0,I.userData.exposedBank=!0,h.add(I),Xr(S,p.field)}c?.(d,oa,Xr);for(const m of d)m.geometry.dispose();return al(h,u,r,p,s),n.add(h),p.finish()}function ll(n,e,o,r,s,t,a){const l=[[1,-38.6,2.8,-.2,.65],[1,-41.5,2.15,.04,.97],[1,-44.25,2.5,-.14,.62],[1,-47.55,2.08,-.29,.83],[1,-50.85,1.5,-.02,.75],[1,-54.7,2.17,.31,.69],[-1,-60.3,3.08,.05,.88],[-1,-56.8,2.17,-.24,.72]];let i=5647229;const c=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,f=new Fe,u=new ge;for(const d of e){const h=new _e(d.geometry,o,l.length*57);let p=0;for(const[m,g,v,y,x]of l)for(let w=0;w<57;w++){const b=2*c()-1,M=g+b*v,z=y+(2*c()-1)*x*Math.sqrt(1-b*b)+.26*Math.sin(1.5*M),S=a(M)+m*(t(M,m)+z),k=r(S,M),A=s(S,M);if(A<-.23||A>.97||A-k>.32)continue;const _=c(),C=.052+_**2.6*(.22+.13*(1-b)*.5);f.scale.set(C*(.88+.41*c()),C*(.62+.56*c()),C*(.71+.48*c())),f.rotation.set((c()-.5)*.39,c()*Math.PI*2,(c()-.5)*.3),f.position.set(S,A-C*.25-.009,M),f.updateMatrix(),h.setMatrixAt(p,f.matrix);const D=.63+.65*c();u.setRGB(D*(.95+.13*c()),D,D*(.89+.16*c())),h.setColorAt(p++,u)}h.count=p,h.name="Upstream water-worn shingle",h.receiveShadow=!0,h.castShadow=!0,n.add(h)}}const je="/daiya-river-nikko/gorge/",Ct=2*Math.PI,gr=[["fullfir",.710704,0,"near-woodland/canopy-a.webp"],["scotspine",.526,0,"scotspine.webp"],["silverfir",.951308,0,"near-woodland/canopy-b.webp"],["hazel",1,1,"hazel.webp"],["brush",1.027,1,"brush.webp"],["meadow",.982,2,"meadow.webp"],["tuft",.703,2,"tuft.webp"]],Ra=n=>Math.max(0,Math.min(1,n));function fo(n){return(e,o)=>(n=Math.imul(n,1664525)+1013904223>>>0,e+(o-e)*n/4294967296)}const ul=[[26.62,-3.1,32.85,.5],[31.54,-26.51,23.32,-31.26,.75],[23.7,-8.19,31.93,-3.44,.75],[23.76,-19.95,19.01,-28.18,.75],[29.89,-33.82,26.29,-40.05],[27.37,-21.81,23.77,-28.05,.75],[28.5,-3.83,35.7,-3.83],[32.04,-14.86,39.24,-14.86],[21.8,-11.5,21.8,-2],[24.42,-12.47,28.72,-12.47],[32.01,-20.98,32.01,-16.68],[30.72,-20.86,27,-23.01,.75],[23.34,-1.21,27.06,.94],[24,-14.99,24,-5.49],[18.24,-21.29,18.9,-25.65,.75],[26.14,-36.82,22.42,-34.67],[21.36,-20.18,21.36,-27.38],[24.61,-20.01,24.61,-24.31],[24.51,6.52,26.66,10.24]];function fl(n){const e=[...n.fullfir,...n.silverfir,...n.scotspine];for(const[o,r,s,t,a=1]of ul){const l=e.find(c=>Math.hypot(c.x-o,c.z-r)<.015);if(!l)continue;l.x=s,l.z=t,l.h*=a;const i=Math.min(1.15,l.h*.074);l.y=Math.min(ce(s,t),ce(s+i,t),ce(s-i,t),ce(s,t+i),ce(s,t-i))-.12}}function et(n,e){const o=n-(e>0?6.6:-4.5);return 7.4+.89*Math.sin(n*.106+e)+.53*Math.sin(n*.281-e*2)+.26*Math.sin(n*.67+e)-2.1*Math.exp(-o*o/19)}function be(n,e,o){const r=Ra((o-n)/(e-n));return r*r*(3-2*r)}function $e(n){return-23*be(29,58,-n)+31*be(54,73,-n)+19*be(20,47,n)-38*be(45,69,n)}const vr=[[6.05,3.7,1.7],[-4.6,3.5,1.08],[-.85,-1.1,.91],[1.5,-5.9,.56],[-5.45,-7.1,1.64],[5.35,-8.9,1.53],[-2.95,-12.4,.72],[.7,-16.7,.69],[-3.4,-23.1,1.1],[2.9,-29,1.35],[-1.85,9.45,.49],[4.95,13.7,1.19]],Fa=[{x:4.65,z:18.1,angle:-.34,length:3.65,stoss:2.05,tail:1.62,cut:.08},{x:-2.1,z:9.65,angle:.43,length:4.05,stoss:2.5,tail:1.95,cut:-.21}];function dl(n,e,o){let r=o;for(const s of Fa){const t=n-s.x,a=e-s.z;if(Math.abs(t)>5||Math.abs(a)>3.5)continue;const l=Math.cos(s.angle),i=Math.sin(s.angle),c=(t*l+a*i)/s.length,f=-t*i+a*l-.3*Math.sin(3.6*c)-.13*Math.sin(8.1*c),u=c*c+(f/(f<0?s.stoss:s.tail))**2;if(u>=1)continue;const d=.24*Math.exp(-(((c-s.cut)*6.8)**2)),h=.06*Math.sin(n*4.2+e*2.8)*Math.cos(e*3.7-n*.91)+.032*Math.sin(n*8.3-e*5.8),p=-.15-d+h;r=Math.max(r,o+(p-o)*(1-be(.03,1,u)))}return r}const Da=[{side:1,z:7.2,width:1.26,depth:.84,rise:1.14},{side:-1,z:-1.6,width:1.43,depth:.93,rise:1.14},{side:-1,z:-6.15,width:.87,depth:.68,rise:.91},{side:1,z:-6.8,width:1.13,depth:.91,rise:1.21},{side:-1,z:11.6,width:1.12,depth:.9,rise:.93},{side:1,z:-24.5,width:1.44,depth:.97,rise:1.38}];function hl(n,e,o){if(n<.34||n>4.4)return 0;for(const r of Da){const s=Math.abs(e-r.z)/r.width;if(!(o!==r.side||s>2.55))return .59*r.rise*(1-be(1.24,2.55,s))*be(.4,1.1+r.depth*.65,n)*(1-be(1.87,4.4,n))}return 0}function $r(n,e,o=0){return Math.abs(n)<17.5+o&&Math.abs(e+17-.3057*n)<3.6+o}function xr(n,e,o=0){return n>=-12-o&&n<=-5.5+o&&Math.abs(e+9)<1.4+o}function pl(n,e){const o=n-$e(e),r=Math.abs(o)-et(e,Math.sign(o)),s=be(58,72,Math.abs(e))*(4.6+1.25*Math.sin(n*.12+e*.07)+.7*Math.cos(n*.21)),t=.68*Math.exp(-((n-5.98)**2/.93+(e-5.2)**2/5.3));if(r<0){const m=.61*Math.exp(-((n-3.4)**2/18+(e-5.2)**2/72));return-.065-Math.min(1.45,-r*.32)+m*be(0,2,-r)+.065*Math.sin(n*2.2+e*.7)+t+s}const a=Math.sin(e*.18+n*.13)+.48*Math.cos(n*.48-e*.39),l=Math.exp(-((Math.abs(n)-11.7)**2/7+(e+17)**2/12))*1.67,i=4.1*Math.exp(-((n+6)**2/100+(e+56)**2/110))*Ra(r/3),c=Math.min(r,1.5)*(.23+.11*a),f=be(.4,3.25,r)*(.86+.45*Math.sin(e*.39+Math.sign(o)*1.3)),u=Math.min(40,Math.max(0,r-2.7))*(.24+.1*a),d=.32*Math.sin(n*.79+e*.31)*Math.sin(e*.67)+.22*Math.cos(n*1.56-e*.84),h=.43*Math.exp(-((n+7.55)**2/2.35+(e+4.85)**2/7.2))*be(.28,1.74,r);let p=-.065+c+f+u+l+i+s+t+h+be(.35,2.6,r)*(d+.26*a);if(Math.abs(e+17)<13&&Math.abs(n)>8.9&&Math.abs(n)<22){const m=Math.abs(.956305*n+.292372*(e+17)),g=Math.abs(.956305*(e+17)-.292372*n),v=Math.max(0,Math.abs(m-14)-.38)/(m<14?3.09:6.3),y=1-be(0,1,Math.hypot(v,Math.max(0,g-1.55)/5.8));p+=Math.max(0,5.45+.09*Math.sin(n*.76-e*.38)-p)*y}return p+be(0,.14,p)*hl(r,e,Math.sign(o))}function ce(n,e){const o=pl(n,e);let r=o;if(o<-.12)for(const[t,a,l]of vr){const i=n-t,c=e-a;if(Math.abs(i)>l+2||c<-l-1.9||c>1.5*(l+2))continue;const f=i+.16*c+.09*Math.sin(t+2.4*c),u=Math.hypot(f,c/(c>0?1.52:1.04))+.07*Math.sin(3.8*n+e)*Math.sin(2.7*e-.9*n),d=-.25*l-.035+.023*Math.sin(3.17*n+2.84*e),h=Math.max(0,d-o);r=Math.max(r,o+h*(1-be(.37*l,.94*l+1.16*h,u)))}r<-.12&&(r=dl(n,e,r));const s=1.65+.58*Math.sin(n*.091+e*.058)+.43*Math.cos(n*.061-e*.097);return el(n,e,Is(Z.lerp(r,Math.min(r,s),be(65,88,Math.abs(e))),n,e))}const Pa=`
uniform sampler2D groveCover;
float gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+1.),f.x),f.y);}
float canopy(vec2 p){return smoothstep(.28,.63,.57*gn(p*.29)+.28*gn(p*.91)+.15*gn(p*2.5));}
float clearing(vec2 p){vec2 d=(p-vec2(-7.55,-4.6))/vec2(2.35,4.1);return 1.-smoothstep(.42,1.24,length(d)+.18*(gn(p*1.15)-.5));}
${ao}
float sunPatch(vec3 p){
  vec2 intercept=p.xz+p.y*${ia};
  return canopySun(groveCover,p,1.)*(.88+.12*canopy(intercept));
}
`;function ml(){const n=document.createElement("canvas");n.width=896,n.height=1024;const e=[0,7,14].map((r,s)=>{const t=s?document.createElement("canvas"):n;t.width=n.width,t.height=n.height;const a=t.getContext("2d",{willReadFrequently:!0});return a.fillStyle="white",a.fillRect(0,0,n.width,n.height),{height:r,ctx:a}}),o=new Ms(n);return o.flipY=!1,{value:o,paint(r,s){for(const[a,l]of gr.slice(0,4)){const i=a==="fullfir"||a==="silverfir",c=i?8:4,f=i?5:4,u=s[a].image,d=u.width/c,h=u.height/f,p=Array.from({length:c},(m,g)=>{const v=document.createElement("canvas");v.width=80,v.height=140;const y=v.getContext("2d");for(let x=0;x<f;x++)y.drawImage(u,g*d,x*h,d,h,0,0,80,140);return y.globalCompositeOperation="source-in",y.fillRect(0,0,80,140),v});for(const m of r[a]){const g=Math.atan2(Ke.x,Ke.z)-m.angle,v=(Math.round(g/(Math.PI/4))%c+c)%c,y=m.h*m.width*l,x=pa*y,w=ma*y,b=bn*m.h,M=wn*m.h,z=n.width/90,S=n.height/108,k=(m.x+bn*m.y-x*.5+b+45)*z,A=(m.z+wn*m.y-w*.5+M+63)*S;for(const{ctx:_,height:C}of e){const F=140*(1-Math.max(m.crown||0,(C-m.y)/m.h));F<=0||(_.setTransform(x*z/80,w*S/80,-b*z/140,-M*S/140,k,A),_.globalAlpha=m.solidCrown?.25:.9,_.drawImage(p[v],0,0,80,F,0,0,80,F))}}}const t=e.map(({ctx:a})=>a.getImageData(0,0,n.width,n.height));for(let a=0;a<t[0].data.length;a+=4)t[0].data[a+1]=t[1].data[a],t[0].data[a+2]=t[2].data[a];e[0].ctx.putImageData(t[0],0,0),o.needsUpdate=!0}}}function gl(n,e,o,r,s,t,a){const l=new ar,i=[],c=[],f=[];for(let h=0;h<4;h++){i.push(-.5,0,h,.5,0,h,-.5,1,h,.5,1,h),c.push(0,0,1,0,0,1,1,1);const p=h*4;f.push(p,p+1,p+2,p+2,p+1,p+3)}l.setAttribute("position",new pe(i,3)),l.setAttribute("uv",new pe(c,2)),l.setIndex(f),l.setAttribute("anchor",new ro(new Float32Array(o.flatMap(h=>[h.x,h.y,h.z,h.h])),4)),l.setAttribute("variation",new ro(new Float32Array(o.flatMap(h=>[h.angle,h.tint,h.width])),3)),l.instanceCount=o.length;const u=new Ce({uniforms:{...Yr.clone(ha.lights),atlas:{value:e},clock:s,aspect:{value:r},type:{value:t},groveCover:a,forestRadiance:{value:null},hasForestLight:{value:!1}},lights:!0,side:Se,alphaToCoverage:!0,vertexShader:`
      attribute vec4 anchor;attribute vec3 variation;uniform float clock,aspect,type;
      varying vec2 atlasUV;varying float depthV,heightV,tintV;varying vec3 wp,branchNormal;
      void main(){
        vec2 delta=cameraPosition.xz-anchor.xz;
        float az=atan(delta.x,delta.y)-variation.x;
        float index=mod(floor(az/.78539816+.5),4.);
        float heading=index*.78539816+variation.x;
        vec2 right=vec2(cos(heading),-sin(heading)), front=vec2(sin(heading),cos(heading));
        float width=aspect*anchor.w*variation.z, slice=position.z;
        vec2 limb=right*(position.x*2.)+front*(slice*.5-.75);
        branchNormal=vec3(limb.x,.13+.42*position.y,limb.y);
        wp=anchor.xyz;
        float depthScale=(1.-smoothstep(16.,41.,length(delta)))*smoothstep(.02,.29,position.y);
        wp.xz+=right*(position.x*width)+front*((slice*.25-.375)*width*depthScale);
        wp.y+=position.y*anchor.w;
        float phase=dot(anchor.xz,vec2(.37,.23));
        float gust=.67*sin(clock*.94+phase)+.33*sin(clock*.53+phase*1.7);
        wp.xz+=vec2(.72,.26)*pow(position.y,2.)*anchor.w*(type<.5?.012:.036)*gust;
        wp.x+=position.y*position.y*sin(clock*2.05+wp.y*.84+wp.z)*min(.022*anchor.w,.034);
        atlasUV=(vec2(index,slice)+clamp(uv,.001,.999))*.25;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1);
        depthV=gl_Position.w;heightV=position.y;tintV=variation.y;
      }`,fragmentShader:`
      uniform sampler2D atlas;uniform float type;uniform bool hasForestLight;
      varying vec2 atlasUV;varying float depthV,heightV,tintV;varying vec3 wp,branchNormal;
      #include <common>
      #if NUM_DIR_LIGHTS>0
        struct DirectionalLight{vec3 direction;vec3 color;};uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
      #endif
      ${cn}
      ${Pa}
      void main(){
        vec4 texel=texture2D(atlas,atlasUV);float threshold=mix(.27,.095,smoothstep(11.,52.,depthV));
        float edge=clamp(fwidth(texel.a)*.6,.035,.14),coverage=smoothstep(threshold-edge,threshold+edge,texel.a);if(coverage<.025)discard;
        vec3 c=texel.rgb;float d=sunPatch(wp);
        float l=dot(c,vec3(.28,.57,.15));
        if(type>.5){
          float foliage=type>1.5?1.:smoothstep(.05,.47,heightV);
          float gold=smoothstep(.29,.93,tintV)*.69*foliage;
          vec3 leaf=mix(c*vec3(.68,1.06,.68),l*vec3(1.97,1.16,.48),gold);
          c=mix(c*vec3(.82,.79,.71),leaf,foliage);
        } else {
          c=mix(vec3(l),c,.68)*mix(vec3(.62,.77,.79),vec3(.89,.99,.86),tintV);
        }
        if(type>1.5){
          float straw=clearing(wp.xz)*smoothstep(.06,.77,heightV);
          c=mix(c,sqrt(max(l,0.))*vec3(1.48,.82,.25),straw*.78);
        }
        vec3 N=normalize(branchNormal),sky=mix(vec3(.054,.045,.034),vec3(.24,.26,.28),.5+.5*N.y);
        if(hasForestLight)sky=forestLighting(wp,N,1.,vec3(.18,.25,.10));
        vec3 irradiance=sky;
        #if NUM_DIR_LIGHTS>0
          float nl=dot(N,${zr});
          irradiance+=directionalLights[0].color*.31831*d*(max(0.,nl)+.30*max(0.,-nl));
        #endif
        c*=irradiance*mix(.77,1.19,smoothstep(-.02,.68,heightV));
        gl_FragColor=vec4(c,coverage);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});u.userData.forestLight=!0;const d=new ye(l,u);d.frustumCulled=!1,n.add(d)}function La(n,e,o){n.fragmentShader=or+n.fragmentShader.replace("#include <lights_fragment_end>",`
    #include <lights_fragment_end>
    reflectedLight.directSpecular=vec3(0.);
    reflectedLight.indirectSpecular*=.82;
  `).replace("#include <opaque_fragment>",`
    ${rr}
    #ifdef USE_ENVMAP
      vec3 skyThrough=getIBLIrradiance(-normal)*RECIPROCAL_PI;
      vec3 thinPigment=.42*sqrt(max(diffuseColor.rgb,vec3(0.)))+.26*diffuseColor.rgb;
      outgoingLight+=skyThrough*thinPigment*skyView*(${e});
    #endif
    #if NUM_DIR_LIGHTS > 0
      outgoingLight+=leafSunlight(diffuseColor.rgb,normal,normalize(vViewPosition),
        directionalLights[0].direction,directionalLights[0].color,dap*leafBeam,${e},${o});
    #endif
    #include <opaque_fragment>`)}function vl(n,e,o,r,s){const t=e.material;t.side=Se,t.alphaTest=.32,t.transparent=!1,t.alphaToCoverage=!0,Oe(t,!1,s);const a=t.onBeforeCompile;t.onBeforeCompile=u=>{a(u),u.uniforms.sedgeTime=r,u.vertexShader=`uniform float sedgeTime;
`+u.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float phase=instanceMatrix[3].z*.76+instanceMatrix[3].x*.38;
      transformed.x+=position.y*position.y*(.70*sin(sedgeTime*1.16+phase)+.24*sin(sedgeTime*2.81+phase*1.6));
    `),La(u,".63",".20")},t.customProgramCacheKey=()=>"sedge-blades";const l=new _e(e.geometry,t,640),i=new Fe,c=new ge;let f=0;for(let u=0;u<160;u++){const d=o(0,1)<.5?-1:1,h=o(-29,22),p=u>=12&&u<51,m=u<12?o(5.77,6.72):p?o(-9.21,-6.42):$e(h)+d*(et(h,d)+o(.3,2.3)),g=u<12?o(4.7,6.8):p?o(-7.35,-2.24):h,v=p?o(3.4,5.8):o(1.12,3.21);for(let y=0;y<4;y++){const x=m+o(-.31,.31),w=g+o(-.32,.32),b=ce(x,w);if(b<.01||$r(x,w)||xr(x,w,.16))continue;i.position.set(x,b-.024,w),i.rotation.set(o(-.15,.15),o(0,Ct),o(-.18,.18));const M=v*o(.68,1.18);i.scale.set(M*1.3,M*o(.73,1.1),M*1.3),i.updateMatrix(),l.setMatrixAt(f,i.matrix);const z=o(0,1);l.setColorAt(f++,p?c.setRGB(1.24+z*.3,1.07+z*.14,.78):c.setRGB(.8+.42*z,.81+.13*z,.48+.18*(1-z)))}}l.count=f,l.receiveShadow=!0,n.add(l)}function xl(n,e,o,r,s,t){const a=new Fe,l=new ge,i=[[1,6.1,4.2],[1,-10.5,5.7],[-1,-4.7,4.8],[-1,8.5,5.2],[-1,-22,6.2],[1,-27,5.6],[1,17,4],[-1,15.5,3.8]];for(const c of o){const f=c.geometry;f.computeBoundingBox();const u=f.boundingBox,d=u.getSize(new X),h=u.getCenter(new X);f.translate(-h.x,-u.min.y,-h.z),f.scale(2/d.x,1/d.y,2/d.z);const p=new _e(f,r,1260);let m=0;for(const[g,v,y]of i)for(let x=0;x<116;x++){const w=e(-1,1),b=v+w*y,M=e(-1.4,1.8)*(1-.51*w*w),z=$e(b)+g*(et(b,g)+M),S=ce(z,b);if(S<-.39)continue;const k=.024+e(0,1)**4*(.14-.025*w);a.position.set(z,S-k*.28-.008,b),a.rotation.set(e(-.26,.26),e(0,Ct),e(-.25,.25)),a.scale.set(k*e(.78,1.29),k*e(.63,.94),k),a.updateMatrix();const A=.8+e(0,1)**1.3*.84,_=e(-.06,.11);t(z,b)>.5||(p.setMatrixAt(m,a.matrix),p.setColorAt(m++,l.setRGB(A*(1+_),A*.92,A*(.86-_))))}for(const g of Fa){const v=Math.cos(g.angle),y=Math.sin(g.angle);for(let x=0;x<145;x++){const w=e(-1,1)*g.length,b=e(-1.5,1.5),M=g.x+v*w-y*b,z=g.z+y*w+v*b,S=ce(M,z);if(S<-.55)continue;const k=.045+e(0,1)**2.8*.23;a.position.set(M,S-k*.23,z),a.rotation.set(e(-.25,.25),g.angle+e(-.82,.82),e(-.21,.21)),a.scale.set(k*e(.84,1.4),k*e(.53,1.02),k*.75),a.updateMatrix();const A=e(.56,1.13);t(M,z)>.5||(p.setMatrixAt(m,a.matrix),p.setColorAt(m++,l.setRGB(A*.92,A*.89,A*.86)))}}p.count=m,p.receiveShadow=!0,n.add(p),s.push(p)}}function yl(n,e,o,r,s){const t=e.material;t.side=Mr,t.normalScale.setScalar(.85),t.map.anisotropy=8,Oe(t,!1,o,null,null,r);for(const{side:a,z:l,width:i,depth:c,rise:f}of Da){const u=e.geometry.clone(),d=u.attributes.position,h=u.attributes._bank_inset,p=new Map;for(let g=0;g<d.count;g++){const v=d.getX(g),y=d.getY(g),x=d.getZ(g),w=h.getX(g),b=l+a*v*i,M=1.03-x*c,z=$e(b)+a*(et(b,a)+M),S=ce(z,b),k=.38*w*be(.52,.9,y)*(1-be(1.13,1.48,y)),A=Math.max(.015,.57-.85*x),_=y-A,C=z-a*k,D=S-.067+w*(.16+.83*f*_);if(d.setXYZ(g,C,D,b),D-ce(C,b)>.55){const F=Math.floor(b*2.5),U=p.get(F);U?(U[0]=Math.min(U[0],C),U[1]=Math.max(U[1],C)):p.set(F,[C,C])}}for(const[g,[v,y]]of p)s.push({x:(v+y)*.5,z:(g+.5)/2.5,r:Math.max(.18,(y-v)*.5)});u.deleteAttribute("_bank_inset"),u.computeVertexNormals(),u.computeBoundingSphere();const m=new ye(u,t);m.name="Undercut bank with exposed roots",m.castShadow=m.receiveShadow=!0,n.add(m)}e.geometry.dispose()}function bl(n,e,o,r){const s=[],t=[],a=[],l=[],i=[],c=[{offset:0,step:.42}];for(const[v,y,x]of[[4.8,.42,.42],[6.5,.16,.16],[7.4,.085,.085],[9.1,.055,.06],[10.6,.095,.1],[13,.18,.19],[19,.42,.43],[36,.84,.85],[115,1.9,1.9]]){const w=c.at(-1).offset,b=Math.ceil((v-w)/y);for(let M=1;M<=b;M++)c.push({offset:w+(v-w)*M/b,step:x})}const f=c.slice(1).reverse().map(v=>({offset:-v.offset,step:v.step})).concat(c);let u=[];for(const{offset:v,step:y}of f){const x=v<0?-1:1,w=Math.abs(v),b=[],M=S=>{const k=et(S,x),A=w<8?(w/8-1)*k:w-8,_=$e(S)+x*(A+k),C=ce(_,S);b.push(s.length/3);const D=Math.max(0,1-((_+12.43)/1.15)**2-((S+8.72)/.96)**2),F=be(-13.68,-13.32,_)*(1-be(-12.46,-12.09,_))*(1-be(.52,.94,Math.abs(S+9.47)));s.push(_,C-Math.max(.34*D*D,.54*F),S),t.push(_+x*Math.min(4,Math.max(0,C))*.38+.09*Math.sin(S*.71+_*.31),S+.08*Math.sin(_*.83-S*.27));const U=.33*Math.sin(S*1.43+_*.57)+.18*Math.cos(.67*S-_*2.05)+.09*Math.sin(S*4.31+_*1.73);i.push(be(.26,1.22,A+U),(.26+.74*be(.01,.15,Math.abs(C)))*(1-be(4.5,12,Math.abs(A)))*(1-be(29,46,Math.abs(S))));const T=.8+.075*Math.sin(S*.83+_*.48)+.045*Math.cos(S*.31-_*.81);a.push(T,T,T)};let z=-130;M(z);for(const[S,k]of[[-65,1.6],[-38,.55],[-28,.22],[20,.06],[32,.23],[66,.56],[130,1.6]]){const A=Math.ceil((S-z)/Math.max(y,k));for(let _=1;_<=A;_++)M(z+(S-z)*_/A);z=S}for(let S=0,k=0;u.length&&(S+1<u.length||k+1<b.length);)k+1===b.length||S+1<u.length&&s[u[S+1]*3+2]<=s[b[k+1]*3+2]?(l.push(u[S],u[S+1],b[k]),S++):(l.push(u[S],b[k+1],b[k]),k++);u=b}const d=new Re;d.setAttribute("position",new pe(s,3)),d.setAttribute("uv",new pe(t,2)),d.setAttribute("color",new pe(a,3)),d.setAttribute("bankSurface",new pe(i,2)),d.setIndex(l),d.computeVertexNormals();const h=new tt({map:e("ganges_river_pebbles-color.jpg",!0,!0),normalMap:e("ganges_river_pebbles-normal.jpg",!1,!0),vertexColors:!0,roughness:.94}),p=e("bank-gravel-relief.jpg",!1,!0),m=e("forest_leaves_02-color.jpg",!0,!0);Oe(h,!1,o,{color:m,normal:e("forest_leaves_02-normal.jpg",!1,!0),gravel:p,litter:e("bank-litter-relief.jpg",!1,!0)},r,{color:e("upstream-bank/mantle-color.webp"),normal:e("upstream-bank/mantle-normal.jpg",!1)});const g=new ye(d,h);return g.name="Bank and riverbed",g.receiveShadow=!0,n.add(g),{material:h,gravel:p,litterColor:m}}function Oe(n,e,o,r,s,t){n.onBeforeCompile=a=>{if(a.uniforms.groveCover=o,a.vertexShader=`varying vec3 gorgeWorld;
`+a.vertexShader.replace("#include <project_vertex>",`
      vec4 gw=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        gw=instanceMatrix*gw;
      #endif
      gorgeWorld=(modelMatrix*gw).xyz;
      #include <project_vertex>`),a.fragmentShader=`varying vec3 gorgeWorld;
`+Pa+va+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float dap=sunPatch(gorgeWorld);
      ${e?`float rind=.47*gn(gorgeWorld.xz*8.6)+.31*gn(gorgeWorld.zy*23.)+.22*gn(gorgeWorld.xy*52.);
        float dry=smoothstep(.03,.34,gorgeWorld.y-stage+.17*(rind-.32));
        float upper=normalize(cross(dFdx(gorgeWorld),dFdy(gorgeWorld))).y;
        float crust=.43*gn(gorgeWorld.xz*4.7)+.35*gn(gorgeWorld.xz*13.6)+.22*gn(gorgeWorld.xy*36.3);
        float lichen=smoothstep(.03,.34,gorgeWorld.y+.17*(rind-.32))*smoothstep(.42,.76,upper)*smoothstep(.54,.67,crust);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.78,.91,.65)+vec3(.030,.033,.018),lichen*.75);
        diffuseColor.rgb*=mix(vec3(.46,.52,.57),vec3(.94,.97,1.),dry);`:""}
    `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      reflectedLight.directDiffuse*=dap;
      reflectedLight.directSpecular*=dap;
      float skyView=mix(.51,1.,texture2D(groveCover,clamp((gorgeWorld.xz+vec2(45.,63.))/vec2(90.,108.),.001,.999),4.).r);
      reflectedLight.indirectDiffuse*=skyView;
      reflectedLight.indirectSpecular*=skyView;
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*groundBounce(gorgeWorld,inverseTransformDirection(normal,viewMatrix));
    `),s&&(a.uniforms.riverState=s.state,a.uniforms.riverDomain=s.domain,a.fragmentShader=`uniform sampler2D riverState;uniform vec4 riverDomain;
`+a.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        float stage=0.;
        if(riverDomain.z>0.){
          vec2 uvRiver=(gorgeWorld.xz-riverDomain.xy)/riverDomain.zw;
          if(all(greaterThanEqual(uvRiver,vec2(0.)))&&all(lessThanEqual(uvRiver,vec2(1.))))
            stage=texture2D(riverState,uvRiver).g;
        }`).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        // Submerged mineral grains have a much smaller index contrast against water.
        float boundarySpec=mix(1.,.11,smoothstep(.012,.11,stage-gorgeWorld.y));
        reflectedLight.directSpecular*=boundarySpec;reflectedLight.indirectSpecular*=boundarySpec;`)),e&&(a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      float dampRough=clamp(.14+.29*roughnessFactor+.25*rind,.24,.63);
      roughnessFactor=mix(dampRough,max(.44,roughnessFactor),dry);`)),t&&(a.uniforms.mossColor={value:t.color},a.uniforms.mossNormal={value:t.normal},a.fragmentShader=`uniform sampler2D mossColor,mossNormal;
`+a.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 face=normalize(cross(dFdx(gorgeWorld),dFdy(gorgeWorld)));
        vec2 mossUV=gorgeWorld.xz/.89+.075*gorgeWorld.y;
        float grains=gn(gorgeWorld.xz*15.+gorgeWorld.y);
        float mantle=.56*gn(gorgeWorld.xz*1.82)+.25*gn(gorgeWorld.xz*4.7)+.12*grains
          +.07*gn(gorgeWorld.zy*38.);
        float bankZone=smoothstep(4.8,7.5,abs(gorgeWorld.x));
        float cushion=smoothstep(.17,.62,face.y+.49*(mantle-.5))
          *smoothstep(.23,.63,gorgeWorld.y+.24*(mantle-.46))*bankZone;
        cushion*=smoothstep(${r?".45,.64":".39,.61"},mantle+.075*(1.-canopySun(groveCover,gorgeWorld,2.)));
        ${r?"cushion*=bankMix*(.45+.55*gn(gorgeWorld.xz*.49));":""}
        vec3 mossAlbedo=texture2D(mossColor,mossUV).rgb;
        float mossValue=dot(mossAlbedo,vec3(.22,.68,.10));
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(mossAlbedo,mossValue*vec3(1.06,1.03,.76),.55)*1.35,cushion*.81);
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if(cushion>.015){
          mat3 turfFrame=getTangentFrame(-vViewPosition,normalize(vNormal),mossUV);
          vec3 shoots=texture2D(mossNormal,mossUV).xyz*2.-1.;
          normal=normalize(mix(normal,turfFrame*shoots,cushion*.77));
        }`)),r){a.fragmentShader=`vec3 surveyTile(sampler2D atlas,vec2 uv,float which){
        vec2 scale=vec2(.48828125,.9765625);
        vec2 p=vec2(which*.5+.005859375,.01171875)+scale*fract(uv);
        return textureGrad(atlas,p,dFdx(uv)*scale,dFdy(uv)*scale).rgb;
      }
`+a.fragmentShader.replace("texture2D(mossColor,mossUV).rgb","surveyTile(mossColor,mossUV,0.)").replace("texture2D(mossNormal,mossUV).xyz","surveyTile(mossNormal,mossUV,0.)"),a.uniforms.litterColor={value:r.color},a.uniforms.litterNormal={value:r.normal},a.uniforms.gravelRelief={value:r.gravel},a.uniforms.litterRelief={value:r.litter};const l=`uniform sampler2D gravelRelief,litterRelief;
        varying vec3 vBank;
        float bedLift(float h){return clamp((h-.46)*.105,-.032,.038);}
        float duffLift(float h){return clamp((h-.35)*.065,-.020,.026);}
        float reliefAt(vec2 p,float blend,float lod){
          if(blend<=0.)return bedLift(textureLod(gravelRelief,p/2.16,lod).r);
          if(blend>=1.)return duffLift(textureLod(litterRelief,p/6.,lod).r);
          return mix(bedLift(textureLod(gravelRelief,p/2.16,lod).r),duffLift(textureLod(litterRelief,p/6.,lod).r),blend);
        }
`;a.vertexShader=`attribute vec2 bankSurface;
`+l+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float lift=reliefAt(uv,bankSurface.x,3.)*bankSurface.y;
        transformed.y+=lift;
        vBank=vec3(bankSurface,lift);`),a.fragmentShader=l+`uniform sampler2D litterColor,litterNormal;
`+a.fragmentShader.replace("#include <map_fragment>",`
        vec2 chart=vMapUv;
        float bankMix=vBank.x;
        float detail=vBank.y*(1.-smoothstep(4.,9.,length(vViewPosition)));
        if(detail>.015){
          vec3 eye=normalize(vViewPosition),n=normalize(vNormal);
          mat3 frame=getTangentFrame(-vViewPosition,n,vMapUv);
          vec2 slope=vec2(dot(eye,frame[0]),dot(eye,frame[1]))/max(.32,dot(eye,n));
          float top=.038*detail,stepDown=.070*detail/7.,level=top;
          chart+=slope*(top-vBank.z*detail/max(.001,vBank.y));
          float footprint=max(length(dFdx(vMapUv)),length(dFdy(vMapUv)));
          float lod=max(0.,log2(footprint*mix(474.,171.,bankMix)));
          float gap=level-reliefAt(chart,bankMix,lod)*detail;
          for(int i=0;i<7;i++){
            if(gap<=0.)break;
            float last=gap;level-=stepDown;chart-=slope*stepDown;
            gap=level-reliefAt(chart,bankMix,lod)*detail;
            if(gap<=0.)chart+=slope*stepDown*(-gap)/max(.00001,last-gap);
          }
        }
        vec2 gravelUV=chart/2.16,duffUV=chart/6.;
        vec3 gravelPbr=texture2D(gravelRelief,gravelUV).rgb,duffPbr=texture2D(litterRelief,duffUV).rgb;
        bankMix=smoothstep(.20,.80,bankMix+.31*(duffPbr.r-gravelPbr.r));
        vec3 bankPbr=mix(gravelPbr,duffPbr,bankMix);
        diffuseColor.rgb*=mix(texture2D(map,gravelUV).rgb,texture2D(litterColor,duffUV).rgb,bankMix);
        float dryBank=smoothstep(-.035,.26,gorgeWorld.y-stage+.035*(bankPbr.r-.5));
        diffuseColor.rgb*=mix(vec3(.45,.50,.54),vec3(1.),dryBank);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.31,1.17,.94),clearing(gorgeWorld.xz)*bankMix);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.48,.57,.61),smoothstep(67.,91.,abs(gorgeWorld.z)));
        ${tl}
      `).replace("#include <normal_fragment_maps>",la.normal_fragment_maps.replaceAll("texture2D( normalMap, vNormalMapUv ).xyz","mix(texture2D(normalMap,gravelUV).xyz,texture2D(litterNormal,duffUV).xyz,bankMix)")+ol).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(bankPbr.b*mix(.72,1.,dryBank),.39,.96);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
 reflectedLight.indirectDiffuse*=mix(.48,1.06,bankPbr.g);`)}},n.customProgramCacheKey=()=>e?t?"mossy-wet-scan":"wet-scan":r?"dappled-soil":t?"root-shelf":"dappled-bark"}function wl(n){const e=new St;e.name="Gorge banks",n.add(e);const o=new pt,r=new an,s=new Set,t=[],a={value:0};let l=!0;const i=fo(628719),c=()=>i(0,1),f=(P,B=!0,G=!1)=>{let O;return t.push(new Promise((fe,le)=>{O=o.load(je+P,fe,void 0,le)})),B&&(O.colorSpace=Xt),G&&(O.wrapS=O.wrapT=ut),O.anisotropy=4,s.add(O),O},u=gc(n);n.fog=new ys(10793660,9e-4);const d=new fa(new ge().fromArray(bs),1);d.target.position.set(0,2,-2),d.position.copy(d.target.position).addScaledVector(Ke,95),d.castShadow=!0,Object.assign(d.shadow.camera,{left:-33,right:77,top:33,bottom:-33,near:1,far:155}),d.shadow.mapSize.set(6144,4096),d.shadow.normalBias=.014,d.shadow.bias=-12e-5,d.shadow.radius=2.25,e.add(d,d.target,new ws(12966125,6904902,.68));const h=ml();s.add(h.value);const p={state:{value:null},domain:{value:new Ot(0,0,0,0)}},m={color:f("eroded-bank/moss-color.jpg",!0,!0),normal:f("eroded-bank/moss-normal.jpg",!1,!0)},g=bl(e,f,h,p);Gs(e,ce,f,m.color),Os(e,ce,a,h,f);const v=vr.map(([P,B,G])=>({x:P,z:B,r:G})),y=[],x=[];let w=()=>0,b=()=>0,M=()=>0,z=()=>0,S=()=>0,k=()=>0,A=()=>0,_=()=>0,C=()=>0,D=()=>0;const F=f("tributary-rock/wet-rock.webp",!0,!0),U=f("tributary-rock/wet-rock-normal.webp",!1,!0),T=["namaqualand_boulder_04","rock_moss_set_02","boulder_01","namaqualand_boulder_05"].map(P=>r.loadAsync(je+P+"/model.gltf")),R=cl(e,r,je,ce,(P,B)=>Oe(P,B,h,null,p),()=>l,F,U,T,(P,B,G)=>{D=ri(e,P,ce,B,G,g.litterColor)}),E=Promise.all([R,Kc(e,r,je,x,(P,B)=>Oe(P,B,h,null,p),()=>l,{rockColor:F,rockNormal:U,litterNormal:f("corridor/needle-grain.webp",!1,!0)})]).then(([P,B])=>{B&&P&&(k=(G,O)=>Math.max(B.rise(G,O),P(G,O)),A=(G,O)=>Math.max(B.stoneRise(G,O),P(G,O)))}),N=(P,B)=>ce(P,B)+Math.max(w(P,B),b(P,B),M(P,B),S(P,B),k(P,B),_(P,B),C(P,B),z(P,B),D(P,B)),V=r.loadAsync(je+"main-riffle/sill.gltf").then(({scene:P})=>{if(!l)return;const B=P.children[0];Oe(B.material,!1,h,null,p),_=ea(e,B,x,y,F,U)}),j=r.loadAsync(je+"main-riffle/gravel.gltf").then(({scene:P})=>{if(!l)return;const[B,G]=P.children;return Oe(B.material,!1,h,null,p),C=ea(e,B,x,y,F,U),Nc(e,B,ce,x),Uc(e,G,x,g.material,g.gravel,O=>Oe(O,!1,h,null,p)),Co(B.userData.replacementArea)}),I=f("tributary-rock/native-rock.webp"),L=f("tributary-rock/native-relief.webp",!1),H=r.loadAsync(je+"tributary-rock/outcrops.gltf").then(({scene:P})=>{if(!l)return;S=Co(P.userData.heightfield);for(const G of P.children)G.castShadow=G.receiveShadow=!0;F.anisotropy=U.anisotropy=8;const B=P.children[0].material;Oe(B,!1,h),Ic(B,F,U,m,I,L),e.add(P)}),W=r.loadAsync(je+"west-bank/granite.gltf").then(({scene:P})=>{if(!l)return;const B=P.children[0];B.name="West granite bank",B.castShadow=B.receiveShadow=!0,B.material.map.anisotropy=B.material.normalMap.anisotropy=8,Oe(B.material,!0,h,null,p),z=Co(B.userData.heightfield),e.add(B),x.push(B)}),q=r.loadAsync(je+"basalt-bank/bank.gltf").then(({scene:P})=>{if(!l)return;const B=P.children[0];w=Er(B,ce),Oe(B.material,!1,h),e.add(B),x.push(B)}),K=r.loadAsync(je+"forest-floor/duff.gltf").then(({scene:P})=>{if(!l)return;const B=P.children[0];b=Er(B,ce),Oe(B.material,!1,h),e.add(B)}),ee=r.loadAsync(je+"forest-floor/bracken.gltf").then(({scene:P})=>{if(!l)return;const B=P.children[0];B.name="Bracken leaf bed",M=Er(B,ce),Oe(B.material,!1,h),e.add(B)}),ae=r.loadAsync(je+"eroded-bank/model.gltf").then(P=>{l&&yl(e,P.scene.children[0],h,m,y)}),ne=r.loadAsync(je+"site-rock/ledge.gltf").then(({scene:P})=>{if(!l)return;const B=P.children[0];return Oe(B.material,!0,h,null,p),Bc(e,B,ce,y),x.push(B),B}),Q=v.map(({x:P,z:B,r:G},O)=>({x:P,z:B,r:G,y:-G*.48,h:G*(O===0?1.12:i(.81,1.29)),shape:[0,8,1,5,8,3,2,4,1,0,6,2][O]}));for(let P=0;P<255;P++){const B=c()<.5?-1:1,G=i(-62,56),O=$e(G)+B*(et(G,B)+i(-1.7,6.2)),fe=i(.2,1.05)*(c()<.12?1.9:1);Q.push({x:O,z:G,r:fe,y:ce(O,G)-fe*i(.26,.49),h:fe*i(.71,1.48)})}for(const[P,B,G,O,fe,le]of[[8.3,8.15,1.24,1.43,8,-.81],[7.89,9.26,.73,.84,2,.37],[7.46,8.92,.51,.64,3,-.73],[-7.59,-.18,1.11,1.06,6,.63],[-7.2,.66,.65,.64,4,-.37]])Q.push({x:P,z:B,r:G,h:O,shape:fe,turn:le,y:ce(P,B)-.28*O});const Y=[[-1,-9.15,1.5,1.62],[-1,4.3,1.85,1.36],[-1,-13,1.97,1.68],[1,5,1,1.18],[1,-4.4,1.58,1.46],[1,-12.6,2.15,1.53],[-1,-25.1,2.45,1.99],[1,-27.4,1.94,1.65],[1,17,1.32,1.15],[-1,12.4,1.53,1.43]];for(const[P,B,G,O]of Y){const fe=$e(B)+P*(et(B,P)+.95);for(let le=0;le<7;le++){const xe=G*(le===0?1:i(.26,.72)),ze=fe+P*(le===0?.45:i(-1.57,1.8)),Ge=B+(le===0?0:i(-2.45,2.3));Q.push({x:ze,z:Ge,r:xe,h:le===0?O:xe*i(.64,1.32),y:ce(ze,Ge)-xe*.3,shape:le===0?8:1+le%7,turn:-.42+P*.63+i(-.32,.32)})}}for(let P=0;P<32;P++){const B=P/31,G=-47-12*B+Math.sin(P*2.1)*1.1,O=P%3,fe=$e(G)+et(G,1)+O*.93+.56*Math.sin(P*5.1),le=1.08+.64*(1+Math.sin(P*7.9));Q.push({x:fe,z:G,r:le,y:ce(fe,G)-le*.64,h:le*(.97+.27*O),oldBendTalus:!0,shape:P%5===0?8:1+P%7,turn:.25+.61*Math.sin(P*3.1)})}for(const[P,B,G,O,fe,le]of[[6.38,7.6,.7,.76,8,-.68],[5.97,7.54,.32,.34,2,-.32],[6.91,8.24,.33,.42,1,-.71],[6.21,8.13,.21,.2,4,.51]])Q.push({x:P,z:B,r:G,h:O,shape:fe,turn:le,y:ce(P,B)-O*.28});for(const[P,B,G,O]of[[-7.8,-18.1,1.4,1.35],[-7.3,-16.2,1.1,.74],[-9.2,-16.1,1.35,1.06],[-10.65,-19,.94,.8],[7.9,-18.2,1.48,1.25],[7.35,-15.7,1.12,.95],[9.15,-16.5,1.39,1.15],[10.75,-18.4,1.12,.88]])Q.push({x:P,z:B,r:G,h:O,y:ce(P,B)-.78});for(const P of Q.slice(v.length))for(let B=0;B<8;B++){const G=B*Ct/8,O=P.r*.68;P.y=Math.min(P.y,ce(P.x+O*Math.cos(G),P.z+O*Math.sin(G))-.1*P.h)}for(const[P,B,G,O,fe,le,xe]of[[3.58,2.77,1.04,.74,.1,8,-.7],[2.7,3.31,.82,.62,-.07,3,-.91],[2.12,3.9,.71,.83,-.16,6,-.36],[2.95,4.36,.86,.58,.035,2,-.53],[1.69,4.82,.69,.68,-.12,5,-.75],[1.34,5.53,.54,.87,-.19,4,.11],[.85,-5.47,.82,.77,-.07,8,-.48],[.27,-4.94,.64,.69,.045,4,-.67],[.05,-4.16,.56,.7,-.15,1,-.31],[-5.32,2.81,.62,.74,-.09,3,-.58],[-3.79,3.72,.74,.62,-.055,4,.48],[-3.43,4.18,.59,.73,-.14,6,.26],[-4.05,4.83,.46,.76,.025,2,-.91],[-1.74,-.87,.61,.69,-.08,6,-.51],[-1.24,.13,.51,.74,-.14,3,.32],[1.49,15.13,1.02,.7,.19,8,-.61],[-.27,15.94,.94,.66,-.14,6,-.36],[3.29,14.43,.67,.53,-.12,3,-.35],[-1.05,16.41,.63,.63,.025,4,.47],[-.58,17.05,.5,.58,-.19,2,-.23],[4.08,14.98,.58,.69,-.075,7,-.65],[3.12,18.48,.83,.5,.14,8,-.6],[3.67,18.53,.64,.59,-.025,4,-.41],[2.46,18.12,.55,.62,.035,3,-.7],[3.83,18.94,.38,.71,-.085,5,.12],[5.75,17.73,.66,.69,-.1,6,-.34],[6.23,17.39,.55,.51,.22,9,-.27],[6.65,17.72,.37,.73,-.065,1,-.63],[5.89,18.31,.46,.7,-.11,2,.22],[-4.57,8.71,.94,.67,.16,3,.53],[-3.72,8.99,.79,.51,.065,8,.3],[-4.08,9.43,.53,.78,-.045,5,.46],[-1.35,10.14,.67,.66,.08,4,.79],[-.76,10.6,.51,.61,-.04,2,.39],[.16,10.89,.56,.52,.025,6,.21]]){const ze=ce(P,B)-.23*G;Q.push({x:P,z:B,r:G,y:ze,h:fe-ze,ratio:O,shape:le,turn:xe})}for(const P of Q)Math.hypot(P.x-7.54,P.z-16.6)<.18&&(P.shape=9,P.turn=-.63,P.ratio=.78,P.h*=.82);const $=Promise.all([ne,W,E,j,...T,r.loadAsync(je+"cobbles/model.gltf")]).then(([P,,,B,...G])=>{if(!l)return;const O=fo(561345),fe=new Ss(new X,new X(0,-1,0)),le=[];function xe(Qe){return Qe.x<5||Qe.x>13.4||Qe.z<-22||Qe.z>-9?!1:(le.length=0,fe.ray.origin.set(Qe.x,12,Qe.z),fe.intersectObject(P,!1,le),le.length>0)}const ze=G.pop().scene.children,Ge=G.flatMap(Qe=>Qe.scene.children),me=new Fe,Ie=new X,Je=new X(0,1,0),co=new X,Lo=new zt;for(const[Qe,wo]of Ge.entries()){const xt=wo.geometry.clone();xt.computeBoundingBox();const Bo=xt.boundingBox,kt=Bo.getCenter(new X),ot=Bo.getSize(new X);xt.translate(-kt.x,-Bo.min.y,-kt.z),xt.scale(2/ot.x,1/ot.y,2/ot.z),Qe===0&&jc(e,xt,wo.material,ce,y);const He=wo.material;He.side=Mr,He.normalScale.set(1.15,1.15),He.map&&(He.map.anisotropy=8),Oe(He,!0,h,null,p,m);const Mo=Q.filter((se,Eo)=>(se.shape??1+Eo%7)===Qe&&Math.hypot(se.x-11.55,se.z-14.49)>.12&&(Eo<vr.length||!xr(se.x,se.z,se.r*.7)&&!xe(se)&&z(se.x,se.z)<.08)),Tt=new _e(xt,He,Mo.length);let yt=0;Mo.forEach(se=>{me.position.set(se.x,se.y,se.z),se.ratio?me.rotation.set(0,se.turn,0):me.rotation.set(O(-.12,.12),se.turn??O(0,Ct),O(-.1,.1)),me.scale.set(se.r,se.h,se.r*(se.ratio??O(.76,1.11)));const Eo=se.x>6&&se.x<16&&se.z>11&&se.z<25&&ce(se.x,se.z)>.15&&!se.ratio;if(Eo){const Ve=Math.max(.24,se.r*.78);co.set(ce(se.x-Ve,se.z)-ce(se.x+Ve,se.z),2*Ve,ce(se.x,se.z-Ve)-ce(se.x,se.z+Ve)).normalize(),co.lerp(Je,.17).normalize(),me.quaternion.premultiply(Lo.setFromUnitVectors(Je,co))}if(Math.hypot(se.x-13.777,se.z-17.899)<.04&&(me.position.y-=.51),me.updateMatrix(),Eo){const Ve=new Float32Array(12),We=new Float32Array(12).fill(1/0),lo=[];for(let bt=0;bt<xt.attributes.position.count;bt++){Ie.fromBufferAttribute(xt.attributes.position,bt).applyMatrix4(me.matrix);const ft=Ie.x-se.x,No=Ie.z-se.z,hn=ft*ft+No*No,Cr=Math.floor((Math.atan2(No,ft)/Ct+1)*We.length)%We.length;Ve[Cr]=Math.max(Ve[Cr],hn),lo.push([Cr,hn,Ie.y-ce(Ie.x,Ie.z)])}for(const[bt,ft,No]of lo)ft>.72*Ve[bt]&&(We[bt]=Math.min(We[bt],No));const Uo=Array.from(We).filter(Number.isFinite);Uo.length&&(me.position.y-=Math.max(0,Math.max(...Uo)+.07+.12*se.h)),me.updateMatrix()}const ja=Math.hypot(se.x+9.459,se.z-6.266)<.02&&e.getObjectByName("Scanned woodland river corridor");!se.ratio&&!vr.some(([Ve,We])=>Ve===se.x&&We===se.z)&&(A(se.x,se.z)>.15||ja)&&(me.position.y-=8+se.h,me.updateMatrix());const Ar=se.ratio?.96:O(.76,1.09);if(Ec(se)||se.oldBendTalus)return;let _r=xt;if(se.x===.7&&se.z===-16.7){const Ve=Ge[9],We=Ve.geometry.clone(),lo=Ve.material.clone();We.computeBoundingBox();const Uo=We.boundingBox.getCenter(new X),bt=We.boundingBox.getSize(new X);We.translate(-Uo.x,-We.boundingBox.min.y,-Uo.z),We.scale(2/bt.x,1/bt.y,2/bt.z),We.rotateY(3.76),lo.color.setRGB(.6,.71,.78),Oe(lo,!1,h,null,p),_a(lo,!1,F,U);const ft=new ye(We,lo);ft.name="Cleaved block below the bridge",ft.applyMatrix4(me.matrix),ft.castShadow=ft.receiveShadow=!0,e.add(ft),x.push(ft),_r=We}else Tt.setMatrixAt(yt,me.matrix),Tt.setColorAt(yt++,new ge().setRGB(Ar*.93,Ar,Ar*.96));let ir=0;for(let Ve=0;Math.abs(se.x)<11.5+se.r&&Ve<_r.attributes.position.count;Ve++)Ie.fromBufferAttribute(_r.attributes.position,Ve).applyMatrix4(me.matrix),Ie.y>Math.max(-.025,ce(Ie.x,Ie.z)+.16)&&(ir=Math.max(ir,(Ie.x-se.x)**2+(Ie.z-se.z)**2));ir>0&&y.push({x:se.x,z:se.z,r:Math.sqrt(ir)})}),Tt.count=yt,Tt.receiveShadow=!0,Tt.castShadow=!0,e.add(Tt),x.push(Tt),wo.geometry.dispose()}xl(e,O,ze,Ge[1].material,x,B),ll(e,ze,Ge[1].material,ce,N,et,$e)}),J={fullfir:[],scotspine:[],silverfir:[],hazel:[],brush:[],meadow:[],tuft:[]};function te(P,B,G){if(B>-33)return G;const O=11.2-B,fe=Math.abs((P-5.4)/O+.366),le=Math.max(1.2,O*.11-ce(P,B));return Z.lerp(Math.min(G,le),G,be(.085,.29,fe))}function ie(P,B,G,O,fe,le=1){J[P].push({x:B,z:G,h:te(B,G,O),y:ce(B,G)-Math.min(.09,O*.035),angle:i(0,Ct),tint:fe,width:le})}for(let P=0;P<450;P++){const B=c()<.5?-1:1,G=i(-67,62),O=et(G,B),fe=$e(G)+B*(O+i(2,31)),le=c();le<.34?ie("hazel",fe,G,i(4.8,13.8),i(.05,.82),i(1.14,1.71)):ie(le<.52?"scotspine":le<.92?"fullfir":"silverfir",fe,G,i(10,22),c(),i(1.18,1.91))}for(let P=0;P<55;P++){const B=i(-65,-48),G=i(-17,3);ce(G,B)>.95&&ie(P%3?"scotspine":"hazel",G,B,i(3,7.2),i(.15,.65))}for(let P=0;P<138;P++){const B=-45-15*(P%29)/28+.56*Math.sin(P*2.7),G=.8+P%5*1.14,O=$e(B)+et(B,1)+G+.68*Math.sin(P*5.57);ie(P%5===0?"hazel":"brush",O,B,.82+1.47*(1+Math.sin(P*1.28)),.24+.22*Math.sin(P*2),1.16)}const oe=P=>{const B=Math.sin(P*78.233+4.13)*43758.54;return B-Math.floor(B)};for(const P of[-1,1])for(let B=0;B<114;B++){const G=P*(58+oe(B*7+2)*24),O=(oe(B*9+3)-.5)*81,fe=ce(O,G);if(fe>1.5){const le=G<-57&&O>-29&&O<-11?"fullfir":B%4===0?"hazel":B%3===0?"fullfir":"scotspine";J[le].push({x:O,z:G,y:fe-.15,h:te(O,G,2.5+oe(B+4)*4.7),width:1.3,angle:oe(B+9)*Ct,tint:oe(B+12)*.62})}}const re=fo(56013);for(let P=0;P<380;P++){const B=re(-80,-58),G=re(-30,-10),O=ce(G,B);O>1.34&&J.brush.push({x:G,z:B,y:O-.16,h:re(.84,2.14),angle:re(0,Ct),width:re(1.15,1.68),tint:re(.12,.52)})}const ue=["fullfir","scotspine","silverfir","hazel"];for(const P of ue)J[P]=J[P].filter(({x:B,z:G})=>{const O=P!=="hazel";if(O&&G<=-55)return!1;const fe=Math.max(0,Math.abs(B)-7.5),le=Math.max(be(23,27,fe),be(-35,-40,G),be(38,43,G));return le===0?!0:.51+.26*Math.sin(.213*B+.104*G+1.23*Math.sin(.093*G))+.2*Math.cos(.105*B-.236*G)+.065*Math.sin(.49*B+.31*G)>le*((O?.77:.73)+.09*(1-be(6,17,Math.abs(B-$e(G)))))});for(const P of ue)for(const B of J[P]){const G=Math.min(1.15,B.h*.074);for(const[O,fe]of[[G,0],[-G,0],[0,G],[0,-G]])B.y=Math.min(B.y,ce(B.x+O,B.z+fe)-.12)}const ve=Promise.all([q,K,ee,E,W,H,V]).then(()=>N),we=uc(e,{gltf:r,texture:f,ground:ce,support:ve,clock:a,groveCover:h,upperPines:xa});for(let P=0;P<162;P++){const B=c()<.5?-1:1,G=i(-56,44),O=$e(G)+B*(et(G,B)+i(1.45,11)),fe=i(1.44,4.26),le=i(.03,.91);for(let xe=0;xe<3;xe++)ie(xe===0?"hazel":"brush",O+i(-1.1,1.1),G+i(-1.2,1.2),fe*i(.56,1.13),le,i(1.02,1.46))}for(let P=0;P<1500;P++){const B=c()<.5?-1:1,G=i(-47,40),O=$e(G)+B*(et(G,B)+i(.25,11));if(P%3===0)ie("brush",O,G,i(.57,1.94),i(.1,.88),i(.98,1.63));else{const fe=i(.28,.85),le=i(.26,.98);for(let xe=0;xe<3;xe++)ie(xe%2?"tuft":"meadow",O+i(-.27,.27),G+i(-.27,.27),fe*i(.74,1.2),le,i(1,1.64))}}for(let P=0;P<1650;P++){const B=c()<.5?-1:1,G=i(-28,18),O=B*(et(G,B)+i(.48,3.25)),fe=i(.36,.79),le=i(.34,.94);for(let xe=0;xe<3;xe++)ie(xe===0?"tuft":"meadow",O+i(-.18,.18),G+i(-.2,.2),fe*i(.72,1.12),le,i(.85,1.62))}for(let P=0;P<60;P++){const B=5.98+i(-.55,.67),G=5.28+i(-1.7,1.66);ce(B,G)>.14&&ie(P%4===0?"brush":"tuft",B,G,i(.23,.79),i(.59,.98),i(.83,1.37))}function Ue(P){const G=((P.x+7.55)*Ke.x+(P.z+4.6)*Ke.z)*Ke.y/(1-Ke.y*Ke.y)+ce(-7.55,-4.6);return G<P.y||G>P.y+P.h+1.2?!1:Math.abs((P.x+7.55)*pa+(P.z+4.6)*ma)<2.75+Math.min(6.2,P.h*P.width*.31)}for(const P of ue)J[P]=J[P].filter(B=>!Ue(B));function Me(P,B){return((P+7.42)/2.55)**2+((B+4.65)/4.53)**2<1||P>-7.65&&P<-4.8&&B>-2.29&&B<1.32}for(const P of["brush","hazel"])J[P]=J[P].filter(B=>!Me(B.x,B.z));const he=fo(815107);for(let P=0;P<82;P++){const B=he(-9.32,-6.62),G=he(-7.74,-1.95),O=ce(B,G);O>.08&&J[P%3===0?"meadow":"tuft"].push({x:B,z:G,y:O-.045,h:he(.46,1.04),width:he(1.15,1.89),angle:he(0,Ct),tint:he(.59,.9)})}for(const[P,B]of Object.entries(J))J[P]=B.filter(G=>!$r(G.x,G.z,Math.min(2.9,G.h*G.width*.2))&&!xr(G.x,G.z,Math.min(1.5,G.h*G.width*.17)));fl(J),Xs(J);let Pe=[];const ke=Promise.all([Fc(e,J,ce,a,h),E]).then(()=>{l&&Jc(e,N)}),Ne={},Ye={},Ze=f("near-woodland/pine-bark-color.jpg",!0,!0),Ut=f("near-woodland/pine-bark-normal.jpg",!1,!0),Nt={bark:Ze,leaves:f("canopy-timber/individual-leaves.webp")},vt=ve.then(P=>{l&&(Pe=Js(e,P,Nt,a))});for(const[P,,,B]of gr)if(P==="fullfir"||P==="silverfir"){const G="forest-light/"+(P==="fullfir"?"fir-a":"fir-b");Ne[P]=f(G+"-color.webp"),Ye[P]=f(G+"-frame.webp",!1)}else Ne[P]=f(B);for(const P of J.fullfir)P.width*=.76;for(const P of J.silverfir)P.width*=.58;const so=we.then(async({trees:P,addMiddlePines:B})=>{if(!l)return;J.scotspine.push(...qs(N));const G=[];for(const[O,fe,le]of gr)if(ue.includes(O)&&(J[O]=J[O].filter(({x:xe,z:ze,h:Ge,width:me})=>Math.hypot(Math.max(0,7.5-xe,xe-11.5),Math.max(0,12-ze,ze-30))<.85+Ge*me*fe*.5?!1:Ge<4||!P.some(Je=>Math.hypot(Je.x-xe,Je.z-ze)<3.9)&&!(O==="hazel"&&ze>-26&&ze<20&&Math.abs(xe)<19))),O==="fullfir"||O==="silverfir"){const xe=O==="fullfir"?"fir-a":"fir-b";G.push(Tc(e,xe,J[O],fe,a,h,Ne[O],Ye[O],Ze,Ut).then(ze=>s.add(ze)))}else{const xe=O==="scotspine"?B(J[O],fe):J[O];gl(e,Ne[O],xe,fe,a,le,h)}await Promise.all(G)}),$t=Promise.all([r.loadAsync(je+"sedges/model.gltf"),q,K,E]).then(([{scene:P}])=>{if(l){const B=P.children[0];vl(e,B,fo(311692),a,h),Gc(e,B,N,fo(77291)),Qc(e,N,B),oi(e,N,ce,B)}}),Kt=Promise.all([r.loadAsync(je+"fern_02/model.gltf"),r.loadAsync(je+"bracken/pinnae.gltf"),q,K,ee,E]).then(([{scene:P},{scene:B}])=>{if(!l)return;const G=fo(71288),O=P.children[0].material;O.side=Se,O.alphaTest=.4,O.transparent=!1,O.alphaToCoverage=!0,O.normalScale.setScalar(.85),O.map.anisotropy=8,Oe(O,!1,h);const fe=O.onBeforeCompile;O.onBeforeCompile=me=>{fe(me),me.uniforms.fernTime=a,me.vertexShader=`uniform float fernTime;varying float frondHeight;
`+me.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        ${Ca}
      `),me.fragmentShader=`varying float frondHeight;
`+me.fragmentShader.replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        #if defined(USE_NORMALMAP_TANGENTSPACE) && !defined(DIVIDED_BRACKEN)
          // Each scanned frond has paired leaflets that fold away from its rachis.
          vec2 uvFrond=vMapUv;
          float rib=uvFrond.x<.27 ? .18-.025*uvFrond.y : uvFrond.x<.49 ? .392 :
            uvFrond.x<.70 ? (uvFrond.y<.5 ? .602 : .606-.063*uvFrond.y) : .788;
          float fold=clamp((uvFrond.x-rib)*32.,-1.,1.);
          float tipCurl=sin(uvFrond.y*184.-abs(fold)*1.7)*abs(fold);
          normal=normalize(normal+.43*fold*tbn[0]+.19*tipCurl*tbn[1]);
        #endif
      `).replace("#include <color_fragment>",`
        #include <color_fragment>
        float age=smoothstep(1.02,1.47,vColor.r/max(vColor.g,.01));
        float mottle=.60*gn(vMapUv*82.)+.40*gn(vMapUv*207.);
        float pigment=smoothstep(.26,.85,age*.72+frondHeight*.13+.48*(mottle-.4));
        float leafValue=dot(diffuseColor.rgb,vec3(.24,.63,.13));
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.82,.98,1.04),leafValue*vec3(1.39,.88,.43),pigment*.73);
        diffuseColor.rgb*=mix(.76,1.,smoothstep(.03,.68,frondHeight))*(.90+.18*mottle);
        float pinnaTransmission=1.;
        #ifdef DIVIDED_BRACKEN
          float hydrated=smoothstep(.86,1.16,vColor.g/max(.01,vColor.r));
          pinnaTransmission=mix(.53,.92,hydrated)*(gl_FrontFacing?1.:.78);
          if(!gl_FrontFacing)diffuseColor.rgb*=vec3(.79,.83,.81);
        #endif
      `),La(me,"(.49+.47*frondHeight)*pinnaTransmission",".30")},O.customProgramCacheKey=()=>"bracken";const le=Oc(O,a),xe=[[6.09,5.2,1.18],[6.42,6.73,1.27],[7.64,3.39,1.28],[-6.1,-4.97,1.17],[-6.32,-3.26,1.25]];for(let me=0;me<92;me++){const Ie=G(0,1)<.5?-1:1,Je=G(-33,24),co=$e(Je)+Ie*(et(Je,Ie)+G(.97,4.52));xe.push([co,Je,G(.66,1.52)])}const ze=new Fe,Ge=new ge;for(const[me,Ie]of P.children.entries()){const Je=new _e(Ie.geometry,O,xe.length),co=me%2===0;let Lo=0;xe.forEach(([wo,xt,Bo],kt)=>{if(me!==kt%4&&!(kt%3===0&&me===(kt+2)%4))return;const ot=wo+G(-.38,.38),He=xt+G(-.38,.38),Mo=Bo*G(1.09,1.8)*(kt===1?1.18:1);if($r(ot,He,.32)||xr(ot,He,.32))return;ze.position.set(ot,ce(ot,He)-.041,He),ze.rotation.y=G(0,Ct),ze.scale.set(Mo,Mo*G(1.06,1.48),Mo);const Tt=kt===1||kt===3||!co&&kt%5===0;if(Tt?Ge.setRGB(1.19,.96,.78):Ge.setRGB(.86,1,.93),ot>8&&ot<14&&He>15&&He<21.6&&(ze.scale.multiplyScalar(.6+.16*Math.sin(ot*.83+He)**2),ze.scale.y*=.83,Tt?Ge.setRGB(1.35,.82,.59):Ge.setRGB(.85,.73,.62)),!(ot>=10.35&&ot<=12.78&&He>=13.5&&He<=17.4))if(ze.updateMatrix(),me===0&&Math.hypot(ot-9.28,He-3.76)<.35){const yt=new _e(B.children[0].geometry,le.mat,1);ze.scale.multiply(new X(.9,.88,.9)),ze.updateMatrix(),yt.name="Opening bracken",yt.setMatrixAt(0,ze.matrix),yt.setColorAt(0,Ge),yt.customDepthMaterial=le.depth,yt.castShadow=yt.receiveShadow=!0,e.add(yt)}else Je.setMatrixAt(Lo,ze.matrix),Je.setColorAt(Lo++,Ge)});const Qe=me===0?B.children[0]:me===2?B.children[1]:null;Wc(e,Qe?.geometry??Ie.geometry,Qe?le.mat:O,me,N,Qe?le.depth:null),Je.count=Lo,Je.receiveShadow=!0,e.add(Je)}qc(e,N,P.children,O,B.children[1],le),Zc(e,N,P.children,O),ei(e,N,ce,P.children,O)}),bo=Promise.all([r.loadAsync(je+"riparian-meadow/grasses.gltf"),$,ae,we,q,K,E]).then(([P])=>{l&&li(e,P.scene.children,N,y,a,h)}),io=Promise.all([we,so,$,Kt,$t,u.ready,ke,vt,ae,ne,q,H,E,V,bo,qi(e,ce),...t]).then(([{trees:P}])=>{if(!l)return;si(e,N);const B={...J,fullfir:[...J.fullfir],hazel:[...J.hazel,...Pe]};for(const G of P){y.push({x:G.x,z:G.z,r:G.radius*1.12});const O=G.autumn===void 0;B[O?"fullfir":"hazel"].push({...G,solidCrown:!0,width:2*G.spread/(G.h*(O?gr[0][1]:1))})}h.paint(B,Ne)});return{rocks:v,obstacles:y,bedMeshes:x,sideInlet:Vs,waterLevel:p,ground:ce,heightAt:N,groveCover:h.value,centerline:$e,ready:io,update(P){a.value=P,u.update?.(P)},dispose(){l=!1,n.remove(e),d.shadow.dispose();const P=new Set,B=new Set;e.traverse(G=>{if(G.geometry&&P.add(G.geometry),G.material)for(const O of[].concat(G.material))B.add(O);G.customDepthMaterial&&B.add(G.customDepthMaterial),G.isInstancedMesh&&G.dispose()});for(const G of P)G.dispose();for(const G of B){for(const O of Object.values(G))O?.isTexture&&s.add(O);G.dispose()}for(const G of s)G.dispose();u.dispose()}}}const Ho=new X;function dt(n,e,o,r,s,t){const a=2*Math.PI*s/4,l=Math.max(t-2*s,0),i=Math.PI/4;Ho.copy(e),Ho[r]=0,Ho.normalize();const c=.5*a/(a+l),f=1-Ho.angleTo(n)/i;return Math.sign(Ho[o])===1?f*c:l/(a+l)+c+c*(1-f)}class Jo extends Qr{constructor(e=1,o=1,r=1,s=2,t=.1){const a=s*2+1;if(t=Math.min(e/2,o/2,r/2,t),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:o,depth:r,segments:s,radius:t},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const i=new X,c=new X,f=new X(e,o,r).divideScalar(2).subScalar(t),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,m=new X,g=.5/a;for(let v=0,y=0;v<u.length;v+=3,y+=2)switch(i.fromArray(u,v),c.copy(i),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[v+0]=f.x*Math.sign(i.x)+c.x*t,u[v+1]=f.y*Math.sign(i.y)+c.y*t,u[v+2]=f.z*Math.sign(i.z)+c.z*t,d[v+0]=c.x,d[v+1]=c.y,d[v+2]=c.z,Math.floor(v/p)){case 0:m.set(1,0,0),h[y+0]=dt(m,c,"z","y",t,r),h[y+1]=1-dt(m,c,"y","z",t,o);break;case 1:m.set(-1,0,0),h[y+0]=1-dt(m,c,"z","y",t,r),h[y+1]=1-dt(m,c,"y","z",t,o);break;case 2:m.set(0,1,0),h[y+0]=1-dt(m,c,"x","z",t,e),h[y+1]=dt(m,c,"z","x",t,r);break;case 3:m.set(0,-1,0),h[y+0]=1-dt(m,c,"x","z",t,e),h[y+1]=1-dt(m,c,"z","x",t,r);break;case 4:m.set(0,0,1),h[y+0]=1-dt(m,c,"x","y",t,e),h[y+1]=1-dt(m,c,"y","x",t,o);break;case 5:m.set(0,0,-1),h[y+0]=dt(m,c,"x","y",t,e),h[y+1]=1-dt(m,c,"y","x",t,o);break}}static fromJSON(e){return new Jo(e.width,e.height,e.depth,e.segments,e.radius)}}const rt=14,nt=13.21,Ml=3.11,yr=58.782,at=n=>8-n*n/(yr+Math.sqrt(yr*yr-n*n)),hr=n=>-Math.asin(n/yr),Ur=[-10.3,8.15],Sl=[-2.48,0,2.48],Jt=n=>6.9-Math.max(0,-4.45-n)*.197-Math.max(0,n-2.55)*.163,Nr=n=>Jt(n)-.29;function zl(n,e){const o=new St;o.name="Shinkyo",o.position.z=-17,o.rotation.y=Z.degToRad(-17);const r=typeof document<"u"?new pt:null,s=r?.load("./gorge/painted-timber.webp"),t=r?.load("./gorge/shinkyo-joinery.webp"),a=r?.load("./gorge/shinkyo-endgrain.webp"),l=r?.load("./gorge/shinkyo-hewn.webp");t&&(t.wrapS=t.wrapT=ut,l.wrapS=l.wrapT=ut,t.anisotropy=l.anisotropy=a.anisotropy=8),s&&(s.wrapS=s.wrapT=nr,s.anisotropy=8);const i=T=>{const R=r?.load("./gorge/shinkyo-"+T+".webp");return R&&(R.channel=1,R.colorSpace=Xt,R.anisotropy=8),R||null},c=i("lacquer"),f=i("granite"),u=i("timber"),d=(T,R,E,N=0)=>new tt({color:T,roughness:R,metalness:N,map:E,vertexColors:!0}),h=new gt({color:c?15986390:12534315,map:c,roughness:.6,clearcoat:.36,clearcoatRoughness:.3,vertexColors:!0}),p=d(4471859,.83,null),m=d(u?16777215:5262153,.84,u),g=d(9797996,.89,null);if(s)for(const T of[h,p,m,g]){T.roughnessMap=T.bumpMap=T===m?l:T===g?s:t,T.bumpScale=T===h?.0011:T===m?.01:.005;const R=T===h?".95":T===m?"3.72":"1.95";T.customProgramCacheKey=()=>"shinkyo-joinery-"+[h,p,m,g].indexOf(T),T.onBeforeCompile=E=>{E.uniforms.timberEnd={value:a},E.vertexShader=`attribute vec4 joineryChart; varying vec4 woodCut; varying vec3 timberNormal, timberPoint;
`+E.vertexShader.replace("#include <project_vertex>",`woodCut=joineryChart; timberNormal=normal; timberPoint=position;
#include <project_vertex>`),E.fragmentShader=`varying vec4 woodCut; varying vec3 timberNormal, timberPoint; uniform sampler2D timberEnd;
`+E.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        // Both scans use physical coordinates. A cut across the fibres exposes growth rings.
        vec3 cut = texture2D(timberEnd,woodCut.xy).rgb;
        float grain = mix(texture2D(roughnessMap, vRoughnessMapUv).b-.49,(cut.g-.48)*1.54,woodCut.z);
        diffuseColor.rgb *= exp2(grain * ${R});
        diffuseColor.rgb *= mix(vec3(1.),vec3(1.13,.99,.80),woodCut.z);
      `).replace("#include <normal_fragment_maps>",`
        #ifdef USE_BUMPMAP
          vec2 heightGradient = mix(dHdxy_fwd(),vec2(dFdx(cut.r),dFdy(cut.r))*bumpScale,woodCut.z);
          normal = perturbNormalArb(-vViewPosition,normal,heightGradient,faceDirection);
        #endif
      `),T===h&&(E.fragmentShader=E.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          // Cinnabar scours first along the exposed arrises and the polished rail crown.
          float edge=1.-smoothstep(.004,.032,woodCut.w);
          float rubbed=edge*smoothstep(-.19,.22,grain);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.110,.036),rubbed*.37);
          roughnessFactor=mix(clamp(roughnessFactor+.12,.32,.73),.32,rubbed*.60);
        `),E.fragmentShader=E.fragmentShader.replace("#include <lights_physical_fragment>",`
          #include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            // The rounded handrail is polished by touch; the aprons retain a softer finish.
            float handrail = step(.50,vMapUv.y) * (1.-step(.625,vMapUv.y)) * smoothstep(-.2,.75,timberNormal.y);
            material.clearcoat *= mix(.54,1.19,handrail);
            material.clearcoatRoughness = mix(max(material.clearcoatRoughness,.37),material.clearcoatRoughness,handrail);
          #endif
        `)),T===m&&(E.fragmentShader=E.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          // Along the outer face the black finish survives in checks; the hewn ridges silver.
          float outside=smoothstep(.35,.82,abs(timberNormal.z)) * smoothstep(2.39,2.62,abs(timberPoint.z));
          float silver=smoothstep(-.11,.25,grain);
          diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.57,.61,.65),vec3(1.22,1.10,.96),silver),outside);
          roughnessFactor=clamp(roughnessFactor+.19+.15*silver,.44,.91);
        `)),T===g&&(E.fragmentShader=E.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          // Cross planks are plugged over each of the three longitudinal bearer lines.
          float pitch=28./118.;
          float boardIndex=floor((timberPoint.x+14.)/pitch);
          float stagger=.021*sin(boardIndex*7.13+timberPoint.z);
          float across=mod(timberPoint.x+14.,pitch)-.5*pitch-stagger;
          float line=min(abs(timberPoint.z),abs(abs(timberPoint.z)-2.48));
          float radial=length(vec2(across,line));
          float pixel=max(.001,fwidth(radial)), top=smoothstep(.72,.98,timberNormal.y);
          float plug=(1.-smoothstep(.010-pixel,.014+pixel,radial))*top;
          float rim=plug*smoothstep(.005-pixel,.011+pixel,radial);
          diffuseColor.rgb*=1.-.32*plug-.16*rim;
          roughnessFactor=clamp(roughnessFactor+.09-.08*plug,.57,.96);
        `)),(T===m||T===g||T===p)&&(E.fragmentShader=E.fragmentShader.replace("#include <lights_fragment_maps>",`
          #include <lights_fragment_maps>
          // The opening sees the pale river below and warm stone nearer the bearings.
          float openRiver = 1. - smoothstep(5.,13.7,abs(timberPoint.x));
          float riverView = .28 + .62 * max(-timberNormal.y,0.) + .31 * abs(timberNormal.z);
          irradiance += PI * riverView * mix(vec3(.074,.059,.042),vec3(.080,.112,.119),openRiver);
        `).replace("#include <aomap_fragment>",`
          #include <aomap_fragment>
          float toSeat = min(abs(timberPoint.x+10.3),abs(timberPoint.x-8.15));
          float blocked = (1.-smoothstep(.33,1.25,toSeat)) * smoothstep(1.7,2.25,abs(timberPoint.z));
          reflectedLight.indirectDiffuse *= 1.-.23*blocked;
          // Sky visibility between the girders falls towards the recessed plank soffit.
          float ceiling=8.-timberPoint.x*timberPoint.x/(58.782+sqrt(3455.32-timberPoint.x*timberPoint.x));
          float recess=(1.-smoothstep(2.50,3.13,abs(timberPoint.z)))*
                        smoothstep(-.75,-.20,timberPoint.y-ceiling)*(1.-smoothstep(-.08,-.01,timberPoint.y-ceiling));
          reflectedLight.indirectDiffuse*=1.-.49*recess;
        `))}}const v=d(f?16777215:11512482,.94,f),y=[];if(r){for(const[T,R]of[["roughnessMap","detail"],["normalMap","normal"]]){const E=r.load("./gorge/pier-granite-"+R+".jpg");E.wrapS=E.wrapT=ut,E.repeat.set(1.38,1.38),E.anisotropy=8,v[T]=E,y.push(E)}v.normalScale.set(.77,.77)}v.onBeforeCompile=T=>{T.vertexShader=`varying vec3 pierPosition, pierLocal;
`+T.vertexShader.replace("#include <project_vertex>",`pierLocal=position; pierPosition = (modelMatrix * vec4(transformed, 1.)).xyz;
#include <project_vertex>`),T.fragmentShader=`varying vec3 pierPosition, pierLocal;
`+T.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      #ifdef USE_ROUGHNESSMAP
        vec3 minerals = texture2D(roughnessMap, vRoughnessMapUv).rgb;
        float grains = exp2((minerals.r - .5) * 2.29);
        float seep = texture2D(roughnessMap, vRoughnessMapUv*vec2(.53,.09)).r;
        float streak = smoothstep(.44,.64,seep) * (.46+.54*smoothstep(.30,.66,minerals.r));
        diffuseColor.rgb *= grains * mix(vec3(1.04,1.01,.95),vec3(.58,.53,.44),streak);
        // Lichen catches above the splash band where the coarse granite holds water.
        float colony=texture2D(roughnessMap,vRoughnessMapUv*.21+vec2(.28,.65)).r;
        float lichen=smoothstep(.58,.68,colony+.16*(minerals.r-.5))*smoothstep(.16,.81,pierPosition.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.137,.147,.074)*grains,lichen*.43);
      #endif
      float stain = .12*sin(pierPosition.x*3.2+sin(pierPosition.z*2.8));
      float dry = smoothstep(.14, 1.43, pierPosition.y + stain);
      diffuseColor.rgb *= mix(vec3(.28,.34,.33), vec3(.90,.94,.92), dry);
      // Preserve the broad iron and mica variation in the rectified shaft photograph.
      #ifdef USE_MAP
      float shaftSide=smoothstep(.246,.27,vMapUv.y);
      float photoTone=dot(texture2D(map,vMapUv).rgb,vec3(.25,.61,.14));
      diffuseColor.rgb*=mix(1.,clamp(.42+photoTone*2.15,.62,1.29),shaftSide);
      #endif
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor *= mix(.64, 1., smoothstep(.06,.89,pierPosition.y));`).replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        float pierX=pierLocal.x<0.?-10.3:8.15;
        float capUnderside=pierX<0.?${(Nr(Ur[0])-1.006).toFixed(4)}:${(Nr(Ur[1])-1.006).toFixed(4)};
        float shaft=1.-smoothstep(.49,.64,abs(pierLocal.x-pierX));
        float joint=clamp(capUnderside-pierLocal.y,0.,1.);
        float sheltered=shaft*step(pierLocal.y,capUnderside+.005)*(1.-smoothstep(0.,.72,joint));
        reflectedLight.indirectDiffuse*=1.-.58*sheltered;
      `)};const x=d(5786171,.42,null,.64),w=d(13544290,.38,null,.69);if(v.roughnessMap)for(const T of[x,w])T.roughnessMap=v.roughnessMap,T.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float pits=texture2D(roughnessMap,vRoughnessMapUv*3.1).r;
        roughnessFactor=clamp(roughnessFactor+.16*pits,.19,.61);
        diffuseColor.rgb*=mix(vec3(.67,.77,.71),vec3(1.08,.99,.94),smoothstep(.21,.65,pits));
      `)};const b=new Map([h,p,m,g,v,x,w].map(T=>[T,[]]));let M=0;function z(T,R,E,N,V,j="x",I=0){if(R.index){const te=R;R=te.toNonIndexed(),te.dispose()}const L=R.getAttribute("position"),H=R.getAttribute("normal"),W=R.getAttribute("uv"),q=new Float32Array(L.count*3),K=T===h||T===v||T===m?new Float32Array(L.count*2):null,ee=T===h||T===p||T===m||T===g?new Float32Array(L.count*4):null,ae=++M*.618034%1,ne=.94+.12*ae;R.computeBoundingBox();const{min:Q,max:Y}=R.boundingBox,$=(te,ie,oe)=>Z.clamp((te-ie)/Math.max(1e-5,oe-ie),0,1);let J;for(let te=0;te<L.count;te++){const ie=L.getX(te),oe=L.getY(te),re=L.getZ(te),ue=Math.abs(H.getX(te)),ve=Math.abs(H.getY(te)),we=Math.abs(H.getZ(te));if(T===v){if(te%3===0){const Ut=Math.abs(H.getX(te)+H.getX(te+1)+H.getX(te+2)),Nt=Math.abs(H.getY(te)+H.getY(te+1)+H.getY(te+2)),vt=Math.abs(H.getZ(te)+H.getZ(te+1)+H.getZ(te+2));J=Nt>Ut&&Nt>vt?"top":Ut>vt?"side":"front"}W.setXY(te,(J==="side"?re:ie)*1.52+ae,(J==="top"?re:oe+N)*1.52+ae);const he=J==="side",Pe=he?$(re,Q.z,Y.z):$(ie,Q.x,Y.x),ke=J==="top"?$(re,Q.z,Y.z):$(oe,Q.y,Y.y),Ne=(he?1:0)^((j==="ashlar"?ae>.5:E<0)?1:0),Ye=j==="shaft"&&J!=="top",Ze=j==="ashlar"?.13+.19*ae+.61*(ae<.5?Pe:1-Pe):Pe;K.set([(.018+.964*Ze+Ne)*.5,Ye?.256+.736*ke:.009+.232*ke],2*te),L.setXYZ(te,ie+.012*Math.sin(oe*3.17+re*5.2+ae*9),oe+.009*Math.sin(ie*8.1+re*4.7+ae*12),re+.014*Math.sin(oe*2.29-ie*6.6+ae*7))}else if(ee){const he=j==="x"||j==="arch",Pe=he?ie:j==="z"?re:oe,ke=j==="arch"?oe-at(ie):oe,Ne=he?ve>we?re:ke:j==="z"?ve>ue?ie:oe:we>ue?ie:re,Ye=he?re-(Y.z+Q.z)*.5:ie,Ze=j==="arch"?ke+.64:j==="y"?re:oe,Ut=he?ue:j==="z"?we:ve,Nt=Z.smoothstep(Ut,.75,.94),vt=.5+Ye*.62+(ae-.5)*.21,so=.54+Ze*.62+(ae-.5)*.18;let $t=Y.y-oe;if(T===h||T===p?W.setXY(te,Pe*.96+ae,Ne*1.38+ae*2.71):T===m?W.setXY(te,Pe*.36+ae*.89,Ne*.9+ae*.76):W.setXY(te,Pe*.46+ae,Ne*1.84+ae),Nt>.88&&W.setXY(te,vt,so),T===m){const Kt=$(oe,Jt(ie),at(ie)-.36),io=we>.5&&Math.abs(re)>2.48&&re*H.getZ(te)>0?.501+.497*Kt:.012+.474*(we>.5?Kt:.5+.45*(re%1)),P=.013+.974*$(ie,-rt,rt);K.set([H.getZ(te)<0?1-P:P,io],2*te)}else if(T===h){const Kt=!he||j!=="arch"?1:ke<.105?0:ke<.54?1:ke<1.08?2:3,bo=[.005,.257,.795,1.285][Kt],io=[.19,.305,.238,.177][Kt],P=j==="arch"?$(ke,bo-io/2,bo+io/2):$(oe,Q.y,Y.y);j==="arch"&&($t=bo+io/2-ke);const B=j==="arch"?$(ie,-nt,nt):.2+ae*.58+Pe*.009;if(j==="y"&&Y.y-Q.y>1.13&&Math.abs(E)<=nt+.001){const G=Math.round(7*E/nt)+7,O=we>ue?$(ie,Q.x,Y.x):$(re,Q.z,Y.z);K.set([(G+.08+.84*O)/16,.001+.497*$(oe,Q.y,Y.y)],2*te)}else K.set([B,1-(Kt+.99-.98*P)*.125],2*te)}ee.set([vt,so,Nt,Math.max(0,$t)],4*te)}const Ue=T===v?Z.smoothstep(oe+N,.02,1.35):1,Me=ne*(.62+.38*Ue)*(.94+.06*Math.max(-1,H.getY(te)));q.set([Me,Me*(1-.012*ae),Me*(1-.025*ae)],te*3)}K&&R.setAttribute("uv1",new Xe(K,2)),ee&&R.setAttribute("joineryChart",new Xe(ee,4)),R.setAttribute("color",new Xe(q,3)),I&&R.rotateZ(I),R.translate(E,N,V),b.get(T).push(R)}function S(T,R,E,N,V,j,I,L,H,W){z(T,new Jo(V,j,I,1,L),R,E,N,H,W)}function k(T,R,E,N){const V=R.clone().sub(T),j=T.clone().lerp(R,.5),I=new Jo(V.length(),E,N,1,.018);I.applyQuaternion(new zt().setFromUnitVectors(new X(1,0,0),V.normalize())),z(h,I,j.x,j.y,j.z)}function A(T,R,E,N,V){z(T,new Fr(V.map(([j,I])=>new Ae(j,I)),20),R,E,N,"y")}function _(T,R,E,N,V){const j=new Fr([new Ae(V,0),new Ae(V*.97,V*.18),new Ae(V*.76,V*.4),new Ae(0,V*.61)],12);j.rotateX(N*Math.PI/2),z(x,j,T,R,E)}function C(T,R,E,N,V,j=!1,I=-rt,L=rt,H=!1){const W=j?20:8,q=H?.083:Math.min(.025,N*.15),K=V/2,ee=N/2,ae=j?Array.from({length:W},(oe,re)=>[Math.cos(re*2*Math.PI/W)*K,Math.sin(re*2*Math.PI/W)*ee]):[[K,ee-q],[K-q,ee],[-K+q,ee],[-K,ee-q],[-K,-ee+q],[-K+q,-ee],[K-q,-ee],[K,-ee+q]],ne=[],Q=[],Y=[],$=(oe,re)=>{const[ue,ve]=ae[re];if(!H)return[oe,at(oe)+E+ve,R+ue];const we=(ee-ve)/N,Ue=we*(.018+.011*Math.sin(oe*1.13+R)+.015*Math.sin(oe*2.23-R)),Me=Math.min(Math.abs(oe+4.45),Math.abs(oe-2.55))<.008?.16*ve/N:0;return[oe+Me,Z.lerp(Jt(oe),at(oe)-.36,1-we)+Ue,R+ue-Math.sign(ue)*Ue]},J=(oe,re,ue,ve=!1)=>{const we=new X(...re).sub(new X(...oe)),Ue=new X(...ue).sub(new X(...oe)),Me=we.cross(Ue).normalize();ne.push(...oe,...re,...ue);for(const[he,Pe,ke]of[oe,re,ue]){if(ve){const Ne=(Pe-at(he)-E)/(ee*ee),Ye=new X(-Math.tan(hr(he))*Ne,Ne,(ke-R)/(K*K)).normalize();Q.push(Ye.x,Ye.y,Ye.z)}else Q.push(Me.x,Me.y,Me.z);Y.push(0,0)}},te=Math.ceil((L-I)*1.35);for(let oe=0;oe<te;oe++){const re=I+(L-I)*oe/te,ue=I+(L-I)*(oe+1)/te;for(let ve=0;ve<W;ve++){const we=(ve+1)%W;J($(re,ve),$(ue,ve),$(ue,we),j),J($(re,ve),$(ue,we),$(re,we),j)}}for(let oe=1;oe<W-1;oe++)J($(I,0),$(I,oe),$(I,oe+1)),J($(L,0),$(L,oe+1),$(L,oe));const ie=new Re;for(const[oe,re,ue]of[["position",ne,3],["normal",Q,3],["uv",Y,2]])ie.setAttribute(oe,new pe(re,ue));z(T,ie,0,0,0,"arch")}function D(T,R,E,N,V){const j=T+.7*R,I=N-E,L=V?.07:.05,H=[0,.045,...Array.from({length:Math.floor((I-.18)/.21)},(Y,$)=>.14+$*.21),I-.06,I],W=[],q=[],K=6,ee=8*K,ae=(Y,$)=>{const J=Math.floor(Y/K)%8,te=Y%K/K,ie=$/I,oe=V&&($===0||$===I)?.042:0,re=(V?.595:.485-.052*ie)-oe,ue=(V?.635:.51-.05*ie)-oe,ve=[[-re+L,-ue],[-re,-ue+L],[-re,ue-L],[-re+L,ue],[re-L,ue],[re,ue-L],[re,-ue+L],[re-L,-ue]],we=ve[J],Ue=ve[(J+1)%8],Me=Z.lerp(we[0],Ue[0],te),he=Z.lerp(we[1],Ue[1],te),Pe=.009*Math.sin(9*Me+11*he+5.5*$+j)*Math.sin(18*Me-10*he+7*$-j)+.013*Math.sin(4*Me+8*he-3.6*$+2*j),ke=.024*Math.max(0,Math.sin(4.7*$+5*Me-8*he+j))*Math.pow(Math.abs(Me*he/(re*ue)),4),Ne=$===0||$===I?.017*Math.sin(8*Me+7*he+j):0;return[Me+(Pe-ke)*Me/re,E+$+Ne,he+(Pe-ke)*he/ue]},ne=(Y,$,J)=>{W.push(...Y,...$,...J),q.push(0,0,0,0,0,0)};for(let Y=0;Y<H.length-1;Y++)for(let $=0;$<ee;$++){const J=ae($,H[Y]),te=ae($+1,H[Y]),ie=ae($+1,H[Y+1]),oe=ae($,H[Y+1]);ne(J,te,ie),ne(J,ie,oe)}for(let Y=0;Y<ee;Y++)ne([0,N,0],ae(Y,I),ae(Y+1,I)),ne([0,E,0],ae(Y+1,0),ae(Y,0));const Q=new Re;Q.setAttribute("position",new pe(W,3)),Q.setAttribute("uv",new pe(q,2)),Q.computeVertexNormals(),z(v,Q,T,0,R,V?"capital":"shaft")}for(const T of Ur){const R=Nr(T);for(const V of[-2.39,2.39]){S(v,T,-.9,V,1.46,2.04,1.41,.072),D(T,V,-.08,R-.982,!1);for(const j of[.24,.72]){const I=.1+j*(R-1.1);S(v,T+.12,I,V+Math.sign(V)*.47,.25,.51,.2,.023,"y")}D(T,V,R-1.006,R+.006,!0),S(x,T,R+.007,V,1.02,.038,1.22,.009,"z")}const E=new Jo(.94,.31,6.17,1,.038),N=E.getAttribute("position");for(let V=0;V<N.count;V++){const j=N.getY(V),I=(j+.155)/.31;N.setY(V,j+I*(Jt(T+N.getX(V))-Jt(T)))}E.computeVertexNormals(),z(p,E,T,R+.145,0,"z")}for(const T of Sl){for(const[R,E]of[[-rt,-4.45],[-4.45,2.55],[2.55,rt]])C(m,T,0,.89,.69,!1,R+.003,E-.003,!0),C(p,T,-.331,.085,.73,!1,R,E);for(const R of[-4.45,2.55]){const E=at(R)-.36-Jt(R);S(p,R,Jt(R)+E*.5,T,.26,E-.018,.674,.005,"x");for(const N of[-1,1]){const V=T+N*.348,j=Jt(R)+.28;S(x,R,j,V,.52,.062,.021,.006,"x");for(const I of[-.205,.205])_(R+I,j,V+N*.014,N,.036)}}}const F=118,U=2*rt/F;C(p,0,-.076,.018,6.43);for(let T=0;T<F;T++){const R=-rt+U*(T+.5),E=hr(R);S(g,R,at(R)-.071,0,(U-.004)/Math.cos(E),.147,6.48,.006,"z",E),T%4===1&&S(p,R,at(R)-.242,0,.225,.205,6.43,.018,"z",E)}for(const T of[-1,1]){const R=T*(rt+.24),E=at(rt)-.15,N=[0,.115,.237,.343,.492,.632,.76,.872,1];for(let V=0;V<N.length-1;V++){let j=-3.39;const I=E*N[V],L=E*N[V+1],H=V%2?[1.25,2.24,1.9,1.39]:[2.17,1.58,2.05,.98];for(const W of H)S(v,R-T*.038*(8-V),(L+I)*.5,j+W/2,1.1,L-I+.01,W-.017,.042,"ashlar"),j+=W}for(let V=0;V<10;V++){const j=T*(rt+.34+V*.69),I=at(rt)-V*.252;for(const L of[-1,1])S(v,j,I-1.64,L*3.13,.7,3.29,.56,.035,"ashlar");S(v,j,I-.1,0,.7,.2,6.69,.025,"ashlar")}}for(const T of[-1,1]){const R=T*Ml;C(p,T*3.1,-.31,.158,.189),C(p,R,-.146,.209,.305),C(p,T*3.251,-.158,.053,.045),C(h,R,.005,.19,.282),C(h,R,.257,.305,.212,!1,-nt,nt),C(h,R,.795,.238,.207,!1,-nt,nt),C(h,R,1.285,.177,.206,!0,-nt,nt);const E=nt/7;for(let N=-7;N<=7;N++){const V=N*E,j=at(V),I=N%7===0,L=hr(V);if(I){A(h,V,j,R,[[0,-.075],[.29,-.075],[.292,.1],[.271,.32],[.264,1.72],[.254,1.795],[.228,1.825],[0,1.825]]),A(x,V,j+1.804,R,[[0,0],[.225,0],[.23,.023],[.219,.049],[.219,.17],[.211,.235],[.192,.246],[.184,.263],[.142,.281],[.119,.311],[.125,.332],[.176,.377],[.196,.419],[.194,.443],[.177,.483],[.124,.539],[.07,.577],[0,.627]]);for(const H of[1.847,2.054])A(w,V,j+H,R,[[.214,0],[.23,.006],[.23,.034],[.211,.04]]);for(const H of[.275,.824]){A(x,V,j+H,R,[[.27,-.034],[.281,-.032],[.281,.032],[.27,.034]]),S(x,V,j+H,R+T*.119,.83,.065,.023,.004,"x",L);for(const W of[-.366,.366])_(V+W,j+H+W*Math.tan(L),R+T*.134,T,.022)}}else{S(h,V,j+.66,R,.212,1.23,.239,.015,"y");const H=[[.987,-.149],[1.042,-.146],[1.042,-.13],[1.006,-.12],[1.006,.12],[1.042,.13],[1.042,.146],[.987,.149]],W=new Fr(H.map(([K,ee])=>new Ae(K,ee)),28);W.rotateZ(Math.PI/2),W.scale(1,.096,.112),z(w,W,V,j+1.285,R,"x",L);const q=R+T*.125;S(x,V,j+.539,q,.061,.869,.023,.003,"y"),S(x,V,j+.825,q+T*.006,.397,.066,.025,.004,"x",L);for(const K of[.18,.39,.61,.83,.944])_(V,j+K,q+T*.014,T,.016)}if(N<7){const H=V+E/2,W=at(H);S(h,H,W+.533,R,.295,.33,.179,.012,"y"),S(x,H,W+.104,R+T*.128,E*.6,.028,.074,.005,"x",hr(H));for(const q of[.272,.807])_(H,W+q,R+T*.111,T,.064),_(H,W+q,R-T*.111,-T,.035)}}for(const N of[-1,1]){const V=N<0&&T>0?3:1;let j=new X(N*nt,at(nt),R);for(let I=1;I<=V;I++){const L=N*(nt+I*1.48),H=Math.abs(L)-rt,W=new X(L,at(rt)-Math.max(0,Math.floor(H/.69))*.252,R+T*.12*I/V);for(const[q,K,ee]of[[.21,.157,.18],[.63,.16,.185],[1.13,.157,.21]]){const ae=new X(0,q,0);k(j.clone().add(ae),W.clone().add(ae),K,ee)}I===V?(A(h,W.x,W.y,W.z,[[.2,0],[.21,.12],[.19,1.4],[.16,1.49],[0,1.49]]),A(x,W.x,W.y+1.46,W.z,[[.163,0],[.163,.12],[.125,.17],[.088,.207],[.145,.265],[.137,.32],[0,.417]]),A(w,W.x,W.y+1.54,W.z,[[.16,0],[.171,.005],[.171,.031],[.158,.039]])):S(h,W.x,W.y+.59,W.z,.157,1.16,.196,.014,"y"),j=W}}}for(const[T,R]of b){if(e){const N=T.onBeforeCompile,V=T.customProgramCacheKey();T.onBeforeCompile=(j,I)=>{N.call(T,j,I),j.uniforms.bridgeCover={value:e},j.vertexShader=`varying vec3 bridgeWorld;
`+j.vertexShader.replace("#include <project_vertex>",`bridgeWorld=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`),j.fragmentShader=`varying vec3 bridgeWorld; uniform sampler2D bridgeCover;
`+ao+j.fragmentShader.replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          float beam = canopySun(bridgeCover,bridgeWorld,1.);
          reflectedLight.directDiffuse *= beam;
          reflectedLight.directSpecular *= beam;
          #ifdef USE_CLEARCOAT
            clearcoatSpecularDirect *= beam;
          #endif
        `)},T.customProgramCacheKey=()=>V+":bridge-cover"}const E=new ye(ui(R),T);E.castShadow=!0,E.receiveShadow=!0,o.add(E);for(const N of R)N.dispose()}return n.add(o),()=>{n.remove(o),c?.dispose();for(const T of y)T.dispose();for(const T of o.children)T.geometry.dispose(),T.material.dispose();s?.dispose(),t?.dispose(),a?.dispose(),l?.dispose(),f?.dispose(),u?.dispose()}}const Dt=44/244,Pt=84/466,Wo=.01,Be=300,wt=546,Le=[-26-56*Dt,-43-80*Pt,Be*Dt,wt*Pt];function kl(n,e,o){let r=!1,s=1/0;for(let t=0,a=o.length-1;t<o.length;a=t++){const[l,i]=o[a],[c,f]=o[t],u=c-l,d=f-i;i>e!=f>e&&n<l+(e-i)*u/d&&(r=!r);const h=Z.clamp(((n-l)*u+(e-i)*d)/Math.max(1e-10,u*u+d*d),0,1);s=Math.min(s,(n-l-h*u)**2+(e-i-h*d)**2)}return Math.sqrt(s)*(r?-1:1)}function Tl(n,e){const o=new Ee,r=new Ee,s=new X,t=new on;for(const a of e){const l=a.geometry,i=l.getAttribute("position"),c=l.index?.array,f=new Float32Array(3*i.count);a.updateWorldMatrix(!0,!1),l.boundingBox||l.computeBoundingBox();for(let u=0;u<(a.isInstancedMesh?a.count:1);u++)if(r.copy(a.matrixWorld),a.isInstancedMesh&&(a.getMatrixAt(u,o),r.multiply(o)),t.copy(l.boundingBox).applyMatrix4(r),!(t.max.x<Le[0]||t.max.z<Le[1]||t.min.x>Le[0]+Le[2]||t.min.z>Le[1]+Le[3])){for(let d=0;d<i.count;d++)s.fromBufferAttribute(i,d).applyMatrix4(r),f[3*d]=(s.x-Le[0])/Dt-.5,f[3*d+1]=s.y,f[3*d+2]=(s.z-Le[1])/Pt-.5;for(let d=0;d<(c?.length??i.count);d+=3){const h=3*(c?c[d]:d),p=3*(c?c[d+1]:d+1),m=3*(c?c[d+2]:d+2),g=f[h],v=f[h+2],y=f[p],x=f[p+2],w=f[m],b=f[m+2],M=Math.max(0,Math.ceil(Math.min(g,y,w))),z=Math.min(Be-1,Math.floor(Math.max(g,y,w))),S=Math.max(0,Math.ceil(Math.min(v,x,b))),k=Math.min(wt-1,Math.floor(Math.max(v,x,b)));if(z<M||k<S)continue;const A=y-g,_=x-v,C=w-g,D=b-v,F=A*D-_*C;if(Math.abs(F)<1e-9)continue;const U=f[h+1],T=f[p+1]-U,R=f[m+1]-U;for(let E=S;E<=k;E++)for(let N=M;N<=z;N++){const V=((N-g)*D-(E-v)*C)/F,j=((E-v)*A-(N-g)*_)/F;if(V<0||j<0||V+j>1)continue;const I=4*(N+E*Be);n[I]=Math.max(n[I],U+V*T+j*R)}}}}}function Al(n){const e=new Float32Array(Be*wt*4);for(let l=0;l<wt;l++){const i=Le[1]+(l+.5)*Pt,c=n.centerline(i),f=(n.centerline(i+.3)-n.centerline(i-.3))/.6;for(let u=0;u<Be;u++){const d=Le[0]+(u+.5)*Dt,h=4*(l*Be+u);if(Math.abs(d-c)>13){e[h]=1;continue}const p=Math.max(.46,1.45-.042*Math.abs(d-c))/Math.hypot(f,1);e[h]=n.ground(d,i),e[h+1]=p*f,e[h+2]=p}}if(n.bedMeshes)Tl(e,n.bedMeshes);else for(const l of n.waterRocks??[]){const i=Math.min(.85,Math.max(.18,l.r*.65)),c=l.r+i,f=Math.max(0,Math.floor((l.x-c-Le[0])/Dt)),u=Math.min(Be-1,Math.ceil((l.x+c-Le[0])/Dt)),d=Math.max(0,Math.floor((l.z-c-Le[1])/Pt)),h=Math.min(wt-1,Math.ceil((l.z+c-Le[1])/Pt));for(let p=d;p<=h;p++)for(let m=f;m<=u;m++){const g=Le[0]+(m+.5)*Dt,v=Le[1]+(p+.5)*Pt,y=kl(g,v,l.polygon);if(y>=i)continue;const x=4*(p*Be+m),w=1-Z.smoothstep(y,0,i),b=l.maxY>0&&y<0?l.maxY:Math.min(-.018,l.maxY);e[x]=Math.max(e[x],Z.lerp(e[x],b,w))}}const o=new Int32Array(Be*wt);let r=0,s=0;function t(l){e[4*l]<0&&e[4*l+3]===0&&(e[4*l+3]=1,o[s++]=l)}for(const l of[0,wt-1]){const i=n.centerline(Le[1]+(l+.5)*Pt);let c=1/0,f=-1;for(let u=0;u<Be;u++){const d=Math.abs(Le[0]+(u+.5)*Dt-i);d<c&&e[4*(l*Be+u)]<0&&(c=d,f=u)}f>=0&&t(l*Be+f)}for(;r<s;){const l=o[r++],i=l%Be;i>0&&t(l-1),i<Be-1&&t(l+1),l>=Be&&t(l-Be),l<Be*(wt-1)&&t(l+Be)}const a=new wr(e,Be,wt,it,yo);return a.minFilter=a.magFilter=Te,a.needsUpdate=!0,a}const _l=`
precision highp float;
uniform sampler2D uState,uBed;
uniform vec2 cell,inletVelocity;
uniform vec4 inlet;
uniform float time;
uniform bool initialize;
const float g=9.81,dt=.010;
vec4 readCell(sampler2D tex,ivec2 p){
  return texelFetch(tex,clamp(p,ivec2(0),textureSize(tex,0)-1),0);
}
// A dry face is impermeable until the adjacent free surface clears its crest.
vec3 flux(vec4 a,float ba,vec4 b,float bb,vec2 n) {
  float level=max(ba,bb),ha=max(0.,a.z+(ba-level)),hb=max(0.,b.z+(bb-level));
  float ua=dot(a.xy,n),ub=dot(b.xy,n);
  vec3 A=vec3(ha,ha*a.xy),B=vec3(hb,hb*b.xy);
  float signal=max(abs(ua)+sqrt(g*ha),abs(ub)+sqrt(g*hb));
  vec3 f=.5*(ua*A+ub*B-signal*(B-A));
  // Only the gravity waves move at the acoustic speed. Transverse momentum
  // crosses the face with the water; acoustic diffusion here erases lee vortices.
  vec2 tangent=vec2(-n.y,n.x);
  float shearFlux=f.x*dot(f.x>=0.?a.xy:b.xy,tangent);
  f.yz+=tangent*(shearFlux-dot(f.yz,tangent));
  f.yz+=g*(.25*(hb*hb-ha*ha)+.5*a.z*a.z)*n;
  return f;
}
void main(){
  ivec2 p=ivec2(gl_FragCoord.xy),sz=textureSize(uBed,0);
  vec4 bed=readCell(uBed,p);
  if(initialize){gl_FragColor=vec4(bed.gb*bed.a,max(0.,-bed.r)*bed.a,0.);return;}
  ivec2 ex=ivec2(1,0),ez=ivec2(0,1);
  vec4 a=readCell(uState,p);
  vec4 l=readCell(uState,p-ex),r=readCell(uState,p+ex),s=readCell(uState,p-ez),n=readCell(uState,p+ez);
  vec2 pos=(vec2(p)+.5)*cell,inletDelta=pos-inlet.xy;
  float plunge=inlet.z*exp(-dot(inletDelta,inletDelta)*inlet.w);
  if(max(max(max(l.z,r.z),max(s.z,n.z)),a.z)==0. && plunge<1e-7){gl_FragColor=vec4(0.);return;}
  vec4 bl=readCell(uBed,p-ex),br=readCell(uBed,p+ex),bs=readCell(uBed,p-ez),bn=readCell(uBed,p+ez);
  vec3 change=(flux(a,bed.r,l,bl.r,vec2(-1,0))+flux(a,bed.r,r,br.r,vec2(1,0)))/cell.x
             +(flux(a,bed.r,s,bs.r,vec2(0,-1))+flux(a,bed.r,n,bn.r,vec2(0,1)))/cell.y;
  vec3 next=vec3(a.z,a.z*a.xy)-dt*change+dt*plunge*vec3(1.,inletVelocity);
  float depth=max(0.,next.x);
  float reservoir=(1.-smoothstep(0.,14.,float(min(p.y,sz.y-1-p.y))))*.10*bed.a;
  float head=p.y<sz.y/2 ? .049*sin(time*1.45)+.023*sin(time*.73+pos.x*.14) : 0.;
  depth=mix(depth,max(0.,head-bed.r),reservoir);
  if(depth<.001){gl_FragColor=vec4(0.,0.,depth,0.);return;}
  vec2 velocity=next.yz/max(.004,next.x);
  // Gentle driving slope, with quadratic drag strongest in the shallows.
  velocity+=dt*(.22*(bed.gb-velocity)+.065*bed.gb-.036*velocity*length(velocity)/max(.2,depth));
  float eta=bed.r+depth;
  vec2 bedGradient=vec2(min(br.r,eta)-min(bl.r,eta),min(bn.r,eta)-min(bs.r,eta))/(2.*cell);
  float divergence=(r.x-l.x)/(2.*cell.x)+(n.y-s.y)/(2.*cell.y);
  float curl=(r.y-l.y)/(2.*cell.x)-(n.x-s.x)/(2.*cell.y);
  float eddy=sin(pos.y*2.3-time*3.1+1.4*sin(pos.x*.61+pos.y*.25));
  velocity.x+=dt*eddy*min(1.8,abs(curl))*.48;
  if(abs(curl)>.20){
    vec2 ne=readCell(uState,p+ex+ez).xy,nw=readCell(uState,p-ex+ez).xy;
    vec2 se=readCell(uState,p+ex-ez).xy,sw=readCell(uState,p-ex-ez).xy;
    float wr=(readCell(uState,p+2*ex).y-a.y)/(2.*cell.x)-(ne.x-se.x)/(2.*cell.y);
    float wl=(a.y-readCell(uState,p-2*ex).y)/(2.*cell.x)-(nw.x-sw.x)/(2.*cell.y);
    float wn=(ne.y-nw.y)/(2.*cell.x)-(readCell(uState,p+2*ez).x-a.x)/(2.*cell.y);
    float ws=(se.y-sw.y)/(2.*cell.x)-(a.x-readCell(uState,p-2*ez).x)/(2.*cell.y);
    vec2 confinement=vec2(abs(wn)-abs(ws),abs(wl)-abs(wr));
    velocity+=dt*min(.79,abs(curl)*min(cell.x,cell.y)*1.65)*sign(curl)*confinement/max(.22,length(confinement));
  }
  velocity=clamp(velocity,vec2(-3.2),vec2(3.2));
  vec2 incomingFlow=bed.gb*(1.+.12*sin(time*1.37+pos.x*.74)+.06*sin(time*.53-pos.x*.89));
  velocity=mix(velocity,incomingFlow,reservoir);
  vec2 back=(vec2(p)+.5-dt*velocity/cell)/vec2(sz);
  float carried=texture2D(uState,back).a;
  carried=mix(carried,(l.a+r.a+s.a+n.a)*.25,dt*min(3.,abs(curl)));
  float speed=length(velocity),froude=speed/sqrt(g*depth);
  float impact=max(0.,dot(velocity,bedGradient));
  vec2 slope=vec2((r.z>.008?br.r+r.z:eta)-(l.z>.008?bl.r+l.z:eta),
                  (n.z>.008?bn.r+n.z:eta)-(s.z>.008?bs.r+s.z:eta))/(2.*cell);
  float surge=.65+.35*sin(time*3.6-pos.y*2.45+1.7*sin(pos.x*2.6+time*.48));
  float produce=1.22*smoothstep(.16,1.7,impact)*smoothstep(.22,.94,speed)
               +.98*smoothstep(.18,1.8,-divergence)*smoothstep(.24,.98,froude)
               +.50*smoothstep(.61,2.9,abs(curl))*smoothstep(.33,1.45,speed)
               +.94*smoothstep(.05,.39,dot(slope,velocity)/max(.1,speed))*smoothstep(.43,1.02,froude);
  float air=carried*exp(-dt*(.24+.13*speed))+dt*(produce*surge+2.1*plunge)*smoothstep(.012,.07,depth);
  gl_FragColor=vec4(velocity,depth,clamp(air,0.,1.));
}`,Cl=`
precision highp float;
uniform sampler2D uHydro,uBed,uFilm;
uniform vec4 bounds;
uniform float time,elapsed;
uniform bool first;
float hash(vec2 p){return fract(sin(dot(p,vec2(139.63,267.12)))*43758.13);}
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
vec2 toUV(vec2 p){return (p-bounds.xy)/bounds.zw;}
vec3 freeSurface(vec2 uv,vec2 metres) {
  // A solid cell has no free-surface elevation. Renormalize the four wet
  // samples and differentiate that interpolation, not a fictitious ramp to zero.
  ivec2 sz=textureSize(uHydro,0);
  vec2 at=uv*vec2(sz)-.5, t=fract(at);
  ivec2 base=ivec2(floor(at));
  float heightSum=0.,weight=0.;vec2 heightGrad=vec2(0.),weightGrad=vec2(0.);
  for(int j=0;j<2;j++)for(int i=0;i<2;i++){
    ivec2 k=clamp(base+ivec2(i,j),ivec2(0),sz-1);
    float depth=texelFetch(uHydro,k,0).z;
    if(depth<.006)continue;
    float e=texelFetch(uBed,k,0).r+depth;
    vec2 f=vec2(i==0?1.-t.x:t.x,j==0?1.-t.y:t.y);
    float w=f.x*f.y;
    vec2 dw=vec2(i==0?-f.y:f.y,j==0?-f.x:f.x)/metres;
    heightSum+=w*e;weight+=w;heightGrad+=dw*e;weightGrad+=dw;
  }
  if(weight<.001)return vec3(min(0.,texture2D(uBed,uv).r-.035),0.,0.);
  float h=heightSum/weight;
  return vec3(h,clamp((heightGrad-h*weightGrad)/max(.035,weight),vec2(-.85),vec2(.85)));
}
void main(){
  vec2 texSize=vec2(textureSize(uFilm,0)),uv=gl_FragCoord.xy/texSize,p=bounds.xy+uv*bounds.zw;
  vec4 h=texture2D(uHydro,uv),bed=texture2D(uBed,uv);
  vec2 cell=1./vec2(textureSize(uHydro,0)),metres=cell*bounds.zw;
  vec3 surface=freeSurface(uv,metres);
  if(min(h.z,surface.x-bed.r)<.008){gl_FragColor=vec4(0.,min(surface.x,bed.r-.012),0.,0.);return;}
  vec4 hx=texture2D(uHydro,uv+vec2(cell.x,0.))-texture2D(uHydro,uv-vec2(cell.x,0.));
  vec4 hz=texture2D(uHydro,uv+vec2(0.,cell.y))-texture2D(uHydro,uv-vec2(0.,cell.y));
  float curl=hx.y/(2.*metres.x)-hz.x/(2.*metres.y);
  // A bounded divergence-free roll distorts the bubble rafts in the shear layer.
  float eddy=clamp(curl*.19,-.49,.49);
  vec2 phase=vec2(p.x*3.6+.58*sin(p.y*1.6),p.y*3.18-time*1.72+.37*sin(p.x*1.8));
  vec2 roll=eddy*vec2(sin(phase.x)*cos(phase.y),-1.13*cos(phase.x)*sin(phase.y));
  vec2 v=texture2D(uHydro,toUV(p-.5*elapsed*h.xy)).xy+roll;
  float carried=texture2D(uFilm,toUV(p-v*elapsed)).r;
  vec2 axis=h.xy/max(.1,length(h.xy)),crossFlow=vec2(-axis.y,axis.x);
  vec2 upstreamUV=toUV(p-axis*.65);
  vec4 approach=texture2D(uHydro,upstreamUV);
  float source=max(0.,h.a-approach.a)*8.2+max(0.,h.a-.16)*smoothstep(.65,2.4,abs(curl));
  // Air enters the roller after the shallow jet loses head. The water here
  // may already be subcritical, so use the approaching jet's Froude number.
  float incoming=length(approach.xy),froude=incoming/sqrt(9.81*max(.02,approach.z));
  float loss=texture2D(uBed,upstreamUV).r+approach.z-surface.x+(incoming*incoming-dot(h.xy,h.xy))/19.62;
  float roller=smoothstep(.74,1.24,froude)*smoothstep(.012,.08,approach.z)
    *smoothstep(.015,.18,h.z-approach.z)*max(0.,loss);
  source+=min(5.0,2.6*roller*incoming/(.65*max(.08,h.z)));
  float plume=noise2(vec2(dot(p,crossFlow)*4.5,dot(p,axis)*2.05)-vec2(0.,time*2.6)
                     +noise2(p*.95-vec2(0.,time*.48))*1.46);
  float boiling=smoothstep(.40,.71,plume)*(.57+.43*sin(time*2.8+dot(p,vec2(2.5,1.7))));
  float add=1.-exp(-elapsed*source*boiling);
  float amount=carried*exp(-elapsed*(.37+.10*abs(curl)));
  amount+=add*(1.-amount);
  if(first)amount=(1.-exp(-1.55*h.a))*(.3+.7*boiling);
  gl_FragColor=vec4(clamp(amount,0.,1.),surface);
}`;function Rl(n,e){const o=Al(e),r=Array.from({length:2},()=>new lt(Be,wt,{type:yo,minFilter:Te,magFilter:Te,depthBuffer:!1})),s=e.sideInlet,t=s?s.sigma**2:1,a={uState:{value:null},uBed:{value:o},initialize:{value:!0},time:{value:0},cell:{value:new Ae(Dt,Pt)},inlet:{value:new Ot((s?.x??0)-Le[0],(s?.z??0)-Le[1],(s?.rate??0)/(2*Math.PI*t),.5/t)},inletVelocity:{value:new Ae(s?.speedX??0,s?.speedZ??0)}},l=new Ce({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position,1.);}",fragmentShader:_l}),i=new Re;i.setAttribute("position",new pe([-1,-1,0,3,-1,0,-1,3,0],3));const c=new Ro,f=new br,u=new ye(i,l);u.frustumCulled=!1,c.add(u);const d=Array.from({length:2},()=>new lt(Be*2,wt*2,{type:qe,minFilter:Te,magFilter:Te,depthBuffer:!1})),h={uHydro:{value:null},uBed:{value:o},uFilm:{value:null},bounds:{value:new Ot(...Le)},time:{value:0},elapsed:{value:0},first:{value:!0}},p=new Ce({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:l.vertexShader,fragmentShader:Cl});let m=0,g=0,v=0,y=null;function x(){a.uState.value=r[m].texture,m=1-m,n.setRenderTarget(r[m]),n.render(c,f),a.time.value+=Wo}function w(M){h.uFilm.value=d[g].texture,g=1-g,h.uHydro.value=r[m].texture,h.elapsed.value=M,h.time.value=a.time.value,u.material=p,n.setRenderTarget(d[g]),n.render(c,f),u.material=l,h.first.value=!1}const b=n.getRenderTarget();x(),a.initialize.value=!1;for(let M=0;M<170;M++)x(),(M===89||M>89&&M%8===1)&&w(Wo*8);return n.setRenderTarget(b),{bounds:new Ot(...Le),cell:new Ae(Dt,Pt),bed:o,get film(){return d[g]},update(M){const z=n.getRenderTarget();v+=y===null?0:Math.min(.08,Math.max(0,M-y)),y=M;let S=0;for(;v>=Wo;)x(),v-=Wo,S+=Wo;return S>0&&w(S),n.setRenderTarget(z),r[m]}}}async function Fl(){const n=await new pt().loadAsync("./gorge/breaker-detail.webp"),e=224,o=56,r=document.createElement("canvas");r.width=e,r.height=e;const s=r.getContext("2d",{willReadFrequently:!0}),t=new Uint8Array(e*e*4*o);for(let l=0;l<o;l++)s.drawImage(n.image,l%8*e,Math.floor(l/8)*e,e,e,0,0,e,e),t.set(s.getImageData(0,0,e,e).data,l*e*e*4);n.dispose();const a=new Po(t,e,e,o);return a.format=it,a.wrapS=a.wrapT=nr,a.generateMipmaps=!0,a.minFilter=Bt,a.magFilter=Te,a.needsUpdate=!0,a}const Dl=`
uniform highp sampler2DArray uBreakerDetail;
vec3 breakingDetail(vec2 p,vec2 flow,float lod) {
  mat2 orient=mat2(.32,.9474,-.9474,.32);
  vec2 carrier=vec2(.04,1.03),slip=flow-carrier;
  float trace=uT*.57+.48*noise2(p*.38),a=fract(trace),b=fract(trace+.5);
  float fade=smoothstep(0.,1.,1.-abs(2.*a-1.));
  vec2 warp=vec2(noise2(p*.74),noise2(p*.68+14.))*.18;
  vec2 origin=p-carrier*uT+warp;
  vec2 qa=orient*(origin-slip*(a-.5)/.57)*vec2(.47,.66);
  vec2 qb=orient*(origin-slip*(b-.5)/.57)*vec2(.47,.66);
  float frame=mod(uT*13.0+15.*noise2(p*.34+5.3),56.);
  float first=floor(frame),next=mod(first+1.,56.),f=fract(frame);
  vec3 A=mix(textureLod(uBreakerDetail,vec3(qa,first),lod).rgb,textureLod(uBreakerDetail,vec3(qa,next),lod).rgb,f);
  vec3 B=mix(textureLod(uBreakerDetail,vec3(qb,first),lod).rgb,textureLod(uBreakerDetail,vec3(qb,next),lod).rgb,f);
  return mix(B,A,fade);
}
`;async function Pl(){const n=await new ct().setResponseType("arraybuffer").loadAsync("./gorge/tributary/whitewater.bin"),e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),o=new Uint8Array(await new Response(e).arrayBuffer()),r=new TextDecoder,s=new DataView(o.buffer).getUint32(4,!0);if(r.decode(o.subarray(0,4))!=="WWT2")throw new Error("Unknown tributary whitewater format");const t=JSON.parse(r.decode(o.subarray(8,8+s)));let a=8+s;function l(d,h){const p=h*d.BYTES_PER_ELEMENT,m=new d(o.slice(a,a+p).buffer);return a+=p,m}const i=l(Float32Array,t.packets*8),c=l(Float32Array,t.events*11),f=l(Uint16Array,t.frames*t.lanes*t.ages*4);if(a!==o.length)throw new Error("Incomplete tributary whitewater bake");const u=new Po(f,t.ages,t.lanes,t.frames);return u.format=it,u.type=qe,u.minFilter=u.magFilter=Lt,u.generateMipmaps=!1,u.unpackAlignment=1,u.needsUpdate=!0,{info:t,packets:i,events:c,map:u}}const un=`
  uniform vec3 sun,skyLight,sunLight;uniform sampler2D cover;
  uniform highp sampler2DShadow sunShadow;uniform mat4 shadowMatrix;
  vec3 diffuseWater(vec3 p){
    vec2 uv=(p.xz-p.y*sun.xz/sun.y+vec2(45.,63.))/vec2(90.,108.);
    float beam=textureLod(cover,clamp(uv,.001,.999),1.).r;
    vec3 shadow=(shadowMatrix*vec4(p,1.)).xyz;
    if(all(greaterThan(shadow,vec3(0.)))&&all(lessThan(shadow,vec3(1.))))
      beam*=texture(sunShadow,vec3(shadow.xy,shadow.z-.00032));
    return vec3(.111,.133,.143)+skyLight*.34+sunLight*(.048*beam);
  }`;function fn(n,e,o,r,s,t){const a=n.length/e,l=h=>n[h%a*e+o]+(h>=a?4:0);let i=0,c=0;for(let h=0;h<2*a;h++){for(;l(i)<l(h)-r;)i++;c=Math.max(c,h-i+1)}const f=new Float32Array((c+2)*e),u=t?new zs(f,e):new en(f,e);u.setUsage(ks);function d(h){let p=0,m=a;for(;p<m;){const g=p+m>>1;l(g)<=h?p=g+1:m=g}return p}return{buffer:u,update(h){const p=Z.euclideanModulo(h,4),m=p-r,g=d(m<0?m+4:m),v=d(p);let y;m<0?(f.set(n.subarray(g*e)),y=a-g,f.set(n.subarray(0,v*e),y*e),y+=v):(y=v-g,f.set(n.subarray(g*e,v*e))),u.clearUpdateRanges(),u.addUpdateRange(0,y*e),u.needsUpdate=!0,t?s.instanceCount=y:s.setDrawRange(0,y)}}}function Ba(n,e){const o=new ar,r=[],s=[];for(let t=0;t<n;t++)for(let a=0;a<e;a++){const l=2*Math.PI*a/e;if(r.push(Math.cos(l),Math.sin(l),t),t){const i=(t-1)*e+a,c=(t-1)*e+(a+1)%e;s.push(i,c+e,c,i,i+e,c+e)}}return o.setIndex(s),o.setAttribute("position",new pe(r,3)),o.boundingSphere=new Sr(new X(-10.15,1.57,-9.32),4.7),o}function Ll(n,e){const o=Ba(10,6),r=fn(n.packets,8,1,.3,o,!0);o.setAttribute("release",new oo(r.buffer,4,0)),o.setAttribute("source",new oo(r.buffer,4,4));const s=new Ce({name:"Detached tributary ligaments",uniforms:e,transparent:!0,depthWrite:!1,side:Se,forceSinglePass:!0,vertexShader:`
      precision highp sampler2DArray;
      uniform sampler2DArray paths;uniform float time,bufferHeight;
      uniform vec3 pathOrigin;uniform int frames,ages;uniform float stepSeconds;
      attribute vec4 release,source;
      varying vec3 radiance;varying float coverage,coherence,lightness;
      ${un}
      vec4 station(int k,int f,int g,float blend){
        ivec2 cell=ivec2(clamp(k,0,ages-1),int(release.x+.5));
        return mix(texelFetch(paths,ivec3(cell,f),0),texelFetch(paths,ivec3(cell,g),0),blend);
      }
      void main(){
        float duration=release.z,split=release.w,head=mod(time-release.y,4.);
        float along=position.z/9.,age=head-duration*(1.-along);
        if(head>split+duration+.016){gl_Position=vec4(2.,2.,2.,1.);
          coverage=0.;coherence=0.;radiance=vec3(0.);lightness=0.;return;}
        float coord=clamp(age/stepSeconds,0.,float(ages-1));
        int k=int(floor(coord));float s=fract(coord);
        float phase=mod(time*24.,float(frames)),fraction=fract(phase);
        int f=int(floor(phase)),g=(f+1)%frames;
        vec4 before=station(k,f,g,fraction),after=station(k+1,f,g,fraction);
        vec4 point=mix(before,after,s);
        vec3 P=point.xyz+pathOrigin;
        vec3 edge=after.xyz-before.xyz;
        float arc=length(edge);
        vec3 T=arc>.0001?edge/arc:vec3(0.,-1.,0.);
        vec3 A=normalize(cross(T,abs(T.z)>.94?vec3(1.,0.,0.):vec3(0.,0.,1.)));
        vec3 B=cross(T,A);
        float seed=source.y,detached=smoothstep(.025,split,age);
        float speed=arc/stepSeconds;
        float shape=sqrt(max(0.,sin(3.14159*along)));
        float pinch=.69+.31*cos(10.6*along+.7+seed*5.);
        float radius=.46*source.x*sqrt(1.65/max(1.65,speed))*shape*mix(1.,pinch,detached);
        // Near the lip a fragment retains a flattened section. As it detaches,
        // surface tension contracts its thin axis into separate round ligaments.
        float flatten=mix(.65,1.,detached);
        vec3 radial=A*(position.x*flatten)+B*(position.y/flatten);
        vec3 N=normalize(A*(position.x/flatten)+B*(position.y*flatten));
        vec4 view=viewMatrix*vec4(P,1.);
        float metrePixel=2.*max(.01,-view.z)/(projectionMatrix[1][1]*bufferHeight);
        float drawn=max(radius,.41*metrePixel);
        float subpixel=min(1.,radius/max(.00001,drawn));
        vec3 eye=normalize(cameraPosition-P);
        float rim=1.-abs(dot(eye,N));
        float air=.12+.25*detached+.21*seed;
        radiance=diffuseWater(P);
        lightness=.37+.22*air+.14*rim+.13*max(0.,N.y);
        coverage=point.w*subpixel*(.24+.24*air+.07*rim);
        coherence=smoothstep(.0,.017,age)*(1.-smoothstep(split-.015,split+.011,age));
        gl_Position=projectionMatrix*viewMatrix*vec4(P+radial*drawn,1.);
      }`,fragmentShader:`
      varying vec3 radiance;varying float coverage,coherence,lightness;
      void main(){
        float alpha=coverage*smoothstep(.025,.59,coherence);
        if(alpha<.018)discard;
        gl_FragColor=vec4(radiance*lightness,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new ye(o,s);return t.name="Streamlets separating from the three rock lips",t.renderOrder=3,{mesh:t,update:r.update}}function Bl(n){const e=[],o=[];for(let r=0;r<n.length;r+=11){const s=n[r+9]===1?e:o;for(let t=0;t<11;t++)s.push(n[r+t])}return{crowns:new Float32Array(e),drops:new Float32Array(o)}}function Ea(n,e){for(const[o,r,s]of[["origin",3,0],["launch",3,3],["timing",4,6],["seed",1,10]])n.setAttribute(o,new oo(e,r,s));return e}function El(n,e){const o=Ba(8,5),r=fn(n,11,6,.125,o,!0);Ea(o,r.buffer);const s=new Ce({name:"Rebounding water at the impact line",uniforms:e,transparent:!0,depthWrite:!1,side:Se,forceSinglePass:!0,vertexShader:`
      uniform float time,bufferHeight;
      attribute vec3 origin,launch;attribute vec4 timing;attribute float seed;
      varying vec3 radiance;varying float coverage;
      ${un}
      void main(){
        float age=mod(time-timing.x,4.),life=timing.y;
        if(age>life){gl_Position=vec4(2.,2.,2.,1.);coverage=0.;radiance=vec3(0.);return;}
        float tail=position.z/7.;
        float travel=max(0.,age-(1.-tail)*(.011+.014*seed));
        vec3 P=origin+launch*travel-vec3(0.,4.905*travel*travel,0.);
        vec3 T=normalize(launch-vec3(0.,9.81*travel,0.));
        vec3 A=normalize(cross(T,abs(T.y)>.94?vec3(1.,0.,0.):vec3(0.,1.,0.))),B=cross(T,A);
        float taper=.21+.79*sqrt(max(0.,sin(3.14159*tail)));
        float radius=timing.z*taper*(1.-.53*age/life);
        vec4 view=viewMatrix*vec4(P,1.);
        float metrePixel=2.*max(.01,-view.z)/(projectionMatrix[1][1]*bufferHeight);
        float drawn=max(radius,metrePixel*.38);
        vec3 N=A*position.x+B*position.y;
        radiance=diffuseWater(P)*(.72+.29*(1.-abs(dot(N,normalize(cameraPosition-P)))));
        coverage=.29*min(1.,radius/drawn)*smoothstep(.0,.012,age)*(1.-smoothstep(.57,1.,age/life));
        gl_Position=projectionMatrix*viewMatrix*vec4(P+N*drawn,1.);
      }`,fragmentShader:`
      varying vec3 radiance;varying float coverage;
      void main(){
        if(coverage<.012)discard;
        gl_FragColor=vec4(radiance,coverage);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new ye(o,s);return t.name="Small crowns where descending parcels strike the pools",t.renderOrder=4,{mesh:t,update:r.update}}function Ul(n,e){const o=new Re,r=fn(n,11,6,.5,o,!1);Ea(o,r.buffer),o.setAttribute("position",new oo(r.buffer,3,0)),o.boundingSphere=new Sr(new X(-10.15,1.57,-9.32),4.7);const s=new Ce({name:"Free cascade droplets",uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time,bufferHeight;
      attribute vec3 launch;attribute vec4 timing;attribute float seed;
      varying vec3 radiance;varying float coverage,aspect;varying vec2 direction;
      ${un}
      void main(){
        float age=mod(time-timing.x,4.);
        if(age>timing.y){
          gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;coverage=0.;
          radiance=vec3(0.);direction=vec2(0.,1.);aspect=1.;return;
        }
        bool mist=timing.w>1.5;
        float drag=mist?6.2:.74;
        float flight=(1.-exp(-drag*age))/drag;
        vec3 center=position+launch*flight-vec3(0.,(age-flight)*9.81/drag,0.);
        vec3 speed=launch*exp(-drag*age)-vec3(0.,9.81*flight,0.);
        vec4 view=viewMatrix*vec4(center,1.);
        vec3 motion=(viewMatrix*vec4(speed,0.)).xyz;
        vec2 projected=motion.xy-motion.z*view.xy/view.z;
        direction=normalize(projected+vec2(.0001));
        float diameter=timing.z*bufferHeight*projectionMatrix[1][1]/max(.10,-view.z);
        aspect=1.+min(.9,length(projected)*.14);
        gl_PointSize=clamp(max(1.2,diameter)*aspect,1.,11.);
        coverage=min(1.,diameter*diameter/1.44)*(.48+.29*seed)*(mist?.44:1.)
          *smoothstep(.0,.008,age)*(1.-smoothstep(.70,1.,age/timing.y));
        radiance=diffuseWater(center)*(.81+.22*seed);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec3 radiance;varying float coverage,aspect;varying vec2 direction;
      void main(){
        vec2 p=(gl_PointCoord*2.-1.)*vec2(1.,-1.);
        float d=length(vec2(dot(p,direction),dot(p,vec2(-direction.y,direction.x))*aspect));
        float alpha=coverage*(1.-smoothstep(.24,1.,d));if(alpha<.007)discard;
        gl_FragColor=vec4(radiance,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new tn(o,s);return t.name="Detached droplets and impact spray",t.renderOrder=5,{mesh:t,update:r.update}}function Nl(n,e){const o=n.mesh.material.uniforms,r={time:o.time,bufferHeight:o.bufferHeight,sun:o.sun,cover:o.cover,skyLight:o.skyLight,sunLight:o.sunLight,sunShadow:o.sunShadow,shadowMatrix:o.shadowMatrix,paths:{value:e.map},pathOrigin:{value:new X(...e.info.origin)},frames:{value:e.info.frames},ages:{value:e.info.ages},stepSeconds:{value:e.info.step}},{crowns:s,drops:t}=Bl(e.events),a=[Ll(e,r),El(s,r),Ul(t,r)];for(const{mesh:l}of a)n.mesh.add(l);return l=>{for(const i of a)i.update(l)}}function Il(n,e,o){const r=n*Math.cos(o),s=r*r;if(s>=9.81*e)return;let t=0,a=9.81/s;for(let f=0;f<18;f++){const u=(a+t)*.5;9.81*Math.tanh(u*e)>s*u?t=u:a=u}const l=(a+t)*.5,i=2*l*e;if(l<2.8||l>31)return;const c=.5*r*(1+(i<40?i/Math.sinh(i):0));return{k:l,down:n-c*Math.cos(o),side:c*Math.sin(o)}}function Vl(n,e,o){const{width:r,height:s,data:t}=n.image,a=o.x,l=o.y,i=Z.smoothstep,c=[];for(let y=6;y<s-6;y++)for(let x=6;x<r-6;x++){const w=x+y*r,b=t[4*w];if(b<-.48||b>.95)continue;const M=4*(w-4*r),z=Math.hypot(e[M],e[M+1]),S=e[M+2],k=b-t[M];if(z<.48||S<.055||k<.12)continue;const A=S+t[M],C=i(b-A,-.45,-.025)*Math.min(.78,k)*z;C>.055&&c.push({x,z:y,speed:z,depth:S,ex:e[M]/z,ez:e[M+1]/z,score:C})}c.sort((y,x)=>x.score-y.score);const f=new Uint8Array(r*s),u=r*2,d=s*2,h=new Float32Array(u*d),p=new Float32Array(u*d);for(const y of c){const{x,z:w,speed:b,depth:M,ex:z,ez:S,score:k}=y;if(f[x+w*r])continue;const A=Math.round((.48+Math.min(.56,k*.47))/a);for(let _=-A;_<=A;_++)for(let C=-A;C<=A;C++)C*C+_*_<=A*A&&(f[x+C+(w+_)*r]=1);for(const _ of[-.96,-.77,-.54,-.31,.16,.39,.65,.87,1.04]){const C=Il(b,M,_);if(!C)continue;const{k:D,down:F,side:U}=C,T=2+1.6*b,R=Math.ceil((T+.7)*2/Math.min(a,l)),E=2*x+.5,N=2*w+.5,V=-D*Math.cos(_),j=D*Math.sin(_),I=.018*Math.min(1.4,k)*Math.exp(-9e-4*D*D);for(let L=Math.max(0,Math.floor(N-R));L<Math.min(d,N+R);L++)for(let H=Math.max(0,Math.floor(E-R));H<Math.min(u,E+R);H++){const W=(H-E)*a*.5,q=(L-N)*l*.5,K=W*z+q*S,ee=W*S-q*z;if(K<=-.15||K>T)continue;const ae=ee-K*U/F,ne=.17+.17*K;if(Math.abs(ae)>2.5*ne)continue;const Q=I*Math.exp(-.5*(ae/ne)**2-.46*K)*i(K,-.15,.3)*(1-i(K,T*.63,T)),Y=V*K+j*ee,$=L*u+H;h[$]+=Q*Math.cos(Y),p[$]+=Q*Math.sin(Y)}}}const m=new Uint8Array(u*d*8).fill(128),g=y=>128+Math.round(127*Math.max(-1,Math.min(1,y)));for(const[y,x]of[h,p].entries())for(let w=1;w<d-1;w++)for(let b=1;b<u-1;b++){const M=b+w*u,z=4*(M+y*u*d);m[z]=g(x[M]/.16),m[z+1]=g((x[M+1]-x[M-1])/a),m[z+2]=g((x[M+u]-x[M-u])/l)}const v=new Po(m,u,d,2);return v.minFilter=v.magFilter=Te,v.needsUpdate=!0,v}const go=9,jl=1.02,Gl=1280,Qo=1344,Kr=704,Hl=[-5.5,11.5,17,13],Oo=1/30,jt=222;function Wl(n,e){const{width:o,height:r}=n.image,s=e.image.width,t=document.createElement("canvas");t.width=o,t.height=r;const a=t.getContext("2d",{willReadFrequently:!0});a.drawImage(n.image,0,0);const l=a.getImageData(0,0,o,r).data;let i=new Uint8Array(o*r),c=o,f=r,u=0;for(let d=0;d<f;d++)for(let h=0;h<c;h++)i[h+d*c]=l[4*(h+(n.flipY?f-1-d:d)*c)];for(;;){const d=Math.ceil(c/jt),h=Math.ceil(f/jt);for(let v=0;v<h;v++)for(let y=0;y<d;y++,u++)for(let x=0;x<s;x++)for(let w=0;w<s;w++){const b=Math.max(0,Math.min(c-1,y*jt+w-1)),M=Math.max(0,Math.min(f-1,v*jt+x-1));e.image.data[4*(w+s*(x+s*u))+3]=i[b+c*M]}if(c===1&&f===1)break;const p=Math.max(1,c>>1),m=Math.max(1,f>>1),g=new Uint8Array(p*m);for(let v=0;v<m;v++)for(let y=0;y<p;y++){const x=y*2+v*2*c,w=x+Math.min(1,c-1),b=Math.min(1,f-1)*c;g[y+v*p]=i[x]+i[w]+i[x+b]+i[w+b]+2>>2}i=g,c=p,f=m}return e.needsUpdate=!0,new Ae(o,r)}function Ol(n,e){const o=n.bed.image,r=o.width,s=o.height,t=n.bounds,a=n.cell.x,l=n.cell.y,i=[];for(let f=2;f<s-2;f++)for(let u=2;u<r-2;u++){const d=4*(u+f*r),h=t.x+(u+.5)*a,p=t.y+(f+.5)*l,m=e[d+2],g=e[d+3],v=e[d],y=e[d+1],x=Math.hypot(v,y);if(m<.045||m>1.45||x<.29||g<.017||p<t.y+3||p>t.y+t.w-3)continue;const w=u-Math.round(2.8*v/x),b=f-Math.round(2.8*y/x);if(w<0||w>=r||b<0||b>=s)continue;const M=4*(w+b*r),z=Math.max(0,g-e[M+3]),S=Math.abs((e[d+5]-e[d-3])/(2*a)-(e[d+4*r]-e[d-4*r])/(2*l)),k=(o.data[d+4]-o.data[d-4])*v/(2*a)+(o.data[d+4*r]-o.data[d-4*r])*y/(2*l),A=(2.9*z+Math.min(.18,.048*S)+Math.min(.17,.13*Math.max(0,k))+.25*g)*Math.min(1,m/.1);A>.078&&i.push({x:h,z:p,score:A})}i.sort((f,u)=>u.score-f.score);const c=[];for(const f of i)if(!c.some(u=>(u.x-f.x)**2+(u.z-f.z)**2<jl**2)&&(c.push(f),c.length===160))break;return c}const dn=`
float rnd(float n){return fract(sin(n*13.197+1.74)*4371.518);}
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  float a=dot(i,vec2(1.,117.));
  return mix(mix(rnd(a),rnd(a+1.),f.x),mix(rnd(a+117.),rnd(a+118.),f.x),f.y);
}`,ql=`
  uniform sampler2D previous,seeds,hydro;
  uniform vec4 bounds;uniform vec2 cell;
  uniform float clock,delta;uniform bool start;
  ${dn}
  vec2 uvFor(vec2 p){return (p-bounds.xy)/bounds.zw;}
  vec4 water(vec2 p){return texture2D(hydro,uvFor(p));}
  float wetDepth(vec2 p){
    vec2 uv=uvFor(p);ivec2 size=textureSize(hydro,0);
    return texelFetch(hydro,clamp(ivec2(uv*vec2(size)),ivec2(0),size-1),0).z;
  }
  float supply(vec2 p,vec2 dir){
    vec4 here=water(p),incoming=water(p-dir*.49);
    vec2 dx=vec2(cell.x/bounds.z,0.),dz=vec2(0.,cell.y/bounds.w),uv=uvFor(p);
    float curl=abs((texture2D(hydro,uv+dx).y-texture2D(hydro,uv-dx).y)/(2.*cell.x)
                  -(texture2D(hydro,uv+dz).x-texture2D(hydro,uv-dz).x)/(2.*cell.y));
    return (max(0.,here.a-incoming.a)*4.8+here.a*min(2.2,.36+.58*curl))
      *smoothstep(.018,.074,wetDepth(p));
  }
  void main(){
    ivec2 id=ivec2(gl_FragCoord.xy);float n=float(id.x),along=float(id.y)/float(${go-1});
    vec4 seed=texelFetch(seeds,ivec2(id.x,0),0),old=texelFetch(previous,id,0);
    float interval=3.7+2.8*rnd(n+.27),period=clock+seed.z*interval;
    float cycle=floor(period/interval),phase=mod(period,interval);
    float key=n*1.329+cycle*151.73;
    float release=(.14+.62*rnd(key+.78))*along;
    float age=phase-release,life=1.8+2.5*rnd(key+.19);
    if(age<0.||age>life){gl_FragColor=vec4(seed.xy,0.,age);return;}
    vec2 p=old.xy;float charge=old.z;
    if(start||age<old.w||old.w<0.){
      vec4 source=water(seed.xy);
      vec2 axis=length(source.xy)>.1?normalize(source.xy):vec2(0.,1.);
      vec2 crossFlow=vec2(-axis.y,axis.x);
      float offset=rnd(key+.37)-.5;
      p=seed.xy+crossFlow*(offset*.37+(along-.5)*(.025+.18*rnd(key+7.)))
               +axis*(rnd(key+27.)-.5)*.20;
      // The wet shoulder migrates several cells around a rock as the head
      // changes. Find the nearby producing face at this actual release time.
      vec2 proposal=p;float sourceAir=supply(p,axis);
      for(int i=0;i<4;i++){
        float signSide=(i%2==0?-1.:1.);
        vec2 offset=i<2?crossFlow*signSide*.30:axis*signSide*.33;
        vec2 trial=proposal+offset;
        float air=supply(trial,axis);
        if(air>sourceAir+.021){p=trial;sourceAir=air;}
      }
      charge=smoothstep(.018,.16,sourceAir)*(.57+.43*rnd(key+1.28))*(.71+.29*seed.w);
    }else if(charge>.001){
      vec2 first=water(p).xy,mid=p+.5*delta*first;
      vec2 velocity=water(mid).xy;
      vec2 next=p+delta*velocity;
      if(wetDepth(mid)<.018||wetDepth(next)<.018)charge=0.;
      else{
        p=next;
        charge*=exp(-delta*(.24+.075*length(velocity)));
      }
    }
    gl_FragColor=vec4(p,charge,age);
  }`,Xl=`
  uniform sampler2D particles;
  uniform vec4 chart;
  varying vec2 materialUV;varying float mass,identity;
  ${dn}
  void main(){
    int raft=gl_InstanceID/${go-1},k=gl_InstanceID%${go-1};
    vec4 a=texelFetch(particles,ivec2(raft,k),0),b=texelFetch(particles,ivec2(raft,k+1),0);
    vec2 edge=b.xy-a.xy;float gap=length(edge);
    if(min(a.z,b.z)<.008||gap<.002||gap>.79){
      gl_Position=vec4(2.,2.,2.,1.);mass=0.;materialUV=vec2(0.);identity=0.;return;
    }
    float t=position.x;int k1=k+int(t);
    vec4 lo=texelFetch(particles,ivec2(raft,max(0,k1-1)),0);
    vec4 hi=texelFetch(particles,ivec2(raft,min(${go-1},k1+1)),0);
    vec2 tangent=(hi.z>.008&&lo.z>.008&&distance(hi.xy,lo.xy)<1.2)?hi.xy-lo.xy:edge;
    tangent=normalize(tangent+vec2(.000001));
    float u=(float(k)+t)/float(${go-1}),n=float(raft);
    vec4 point=mix(a,b,t);
    float ends=.14+.86*pow(max(0.,sin(3.141592*u)),.46);
    float width=(.032+.185*pow(rnd(n+.61),1.65))*ends*(1.+.29*sin(n+u*9.1));
    // Conservation of area narrows a raft as the tracked surface elements
    // separate in the fast tongue. A long, disconnected segment tears.
    width*=clamp(sqrt(.089/max(.03,gap)),.53,1.28);
    vec2 p=point.xy+position.y*width*vec2(-tangent.y,tangent.x);
    materialUV=vec2(u,position.y);identity=n;
    mass=point.z*smoothstep(0.,.17,point.w)*(1.-smoothstep(.39,.79,gap));
    gl_Position=vec4((p-chart.xy)/chart.zw*2.-1.,0.,1.);
  }`,$l=`
  varying vec2 materialUV;varying float mass,identity;
  ${dn}
  void main(){
    vec2 p=materialUV;float along=p.x,side=p.y,n=identity;
    float fold=noise2(vec2(along*4.3,n*1.61))-.5;
    float cross=side+.40*fold;
    float border=1.-smoothstep(.56,1.,abs(cross));
    float clump=noise2(vec2(along*7.8+n,side*2.05+n*.121));
    float edge=abs(cross+.39*sin(along*6.4+n)+.19*fold);
    float ribbon=(1.-smoothstep(.10,.40,edge))*(.28+.72*smoothstep(.14,.66,clump));
    float scrap=smoothstep(.36,.72,clump+.18*fold)*(.52+.48*noise2(vec2(along*19.1+n,side*4.3)));
    float charge=mass*border*max(.66*ribbon,scrap);
    gl_FragColor=vec4(charge,charge*clump,0.,1.);
  }`,Kl=`
  uniform sampler2D uCurrentRafts;uniform float uRaftTravel;uniform vec2 uFoamPhotoSize;
  float photoLevel(vec2 uv,float level){
    vec2 dim=max(vec2(1.),floor(uFoamPhotoSize/exp2(level)));
    vec2 pixel=clamp(uv*dim,vec2(.5),dim-.5),tile=floor(pixel/float(${jt}));
    float cols=ceil(uFoamPhotoSize.x/float(${jt})),rows=ceil(uFoamPhotoSize.y/float(${jt}));
    float layer=level<.5?tile.x+cols*tile.y:cols*rows+level-1.;
    vec2 coordinate=(pixel-tile*float(${jt})+1.)/float(${jt+2});
    return textureLod(uBreakerDetail,vec3(coordinate,layer),0.).a;
  }
  float foamPhoto(vec2 p){
    vec2 a=dFdx(p)*uFoamPhotoSize,b=dFdy(p)*uFoamPhotoSize;
    float lod=clamp(.5*log2(max(1.,max(dot(a,a),dot(b,b)))),0.,floor(log2(max(uFoamPhotoSize.x,uFoamPhotoSize.y))));
    vec2 q=1.-abs(fract(p*.5)*2.-1.);
    float base=floor(lod);
    return mix(photoLevel(q,base),photoLevel(q,min(base+1.,floor(log2(max(uFoamPhotoSize.x,uFoamPhotoSize.y))))),fract(lod));
  }
  vec2 transportedRafts(vec2 p,vec2 velocity){
    p-=uRaftTravel*velocity;
    vec2 coarse=(p-uFlowBounds.xy)/uFlowBounds.zw;
    if(any(lessThan(coarse,vec2(0.)))||any(greaterThan(coarse,vec2(1.))))return vec2(0.);
    const float split=${Qo.toFixed(1)}/${(Qo+Kr).toFixed(1)};
    vec2 value=texture2D(uCurrentRafts,vec2(coarse.x,coarse.y*split)).rg;
    vec2 area=(p-vec2(-5.5,11.5))/vec2(17.,13.);
    vec2 inner=min(area,1.-area);
    float within=smoothstep(.0,.045,min(inner.x,inner.y));
    if(within>0.)value=mix(value,texture2D(uCurrentRafts,vec2(area.x,split+area.y*(1.-split))).rg,within);
    return value;
  }`;function Yl(n,e,o){const r=Ol(e,o),s=12,t=Math.max(1,r.length*s),a=new Float32Array(t*4);let l=21757;function i(){return l=Math.imul(l,1664525)+1013904223>>>0,l/4294967296}for(let F=0;F<r.length;F++)for(let U=0;U<s;U++){const T=4*(F*s+U),R=r[F];a.set([R.x,R.z,(U+i())/s,Math.min(1,R.score*1.8)],T)}const c=new wr(a,t,1,it,yo);c.needsUpdate=!0;const f=[0,1].map(()=>new lt(t,go,{type:yo,depthBuffer:!1,minFilter:Lt,magFilter:Lt})),u=new lt(Gl,Qo+Kr,{depthBuffer:!1,type:Ts,minFilter:Te,magFilter:Te});u.texture.name="Transported surface foam";const d={previous:{value:null},seeds:{value:c},hydro:{value:null},bounds:{value:e.bounds},cell:{value:e.cell},clock:{value:0},delta:{value:Oo},start:{value:!0}},h=new Re;h.setAttribute("position",new pe([-1,-1,0,3,-1,0,-1,3,0],3));const p=new Ce({uniforms:d,vertexShader:"void main(){gl_Position=vec4(position,1.);}",fragmentShader:ql,depthWrite:!1,depthTest:!1}),m=new Ro,g=new ye(h,p),v=new br;g.frustumCulled=!1,m.add(g);const y=new ar;y.setAttribute("position",new pe([0,-1,0,1,-1,0,0,1,0,1,1,0],3)),y.setIndex([0,1,2,2,1,3]),y.instanceCount=t*(go-1);const x={particles:{value:null},chart:{value:e.bounds}},w=new Ce({uniforms:x,vertexShader:Xl,fragmentShader:$l,depthWrite:!1,depthTest:!1,side:Se,transparent:!0,forceSinglePass:!0,blending:ca}),b=new Ro,M=new ye(y,w);M.frustumCulled=!1,b.add(M);const z=new Ot(...Hl),S=new ge;let k=0,A=0,_=null;function C(){d.previous.value=f[k].texture,k=1-k,n.setRenderTarget(f[k]),n.render(m,v),d.start.value=!1,d.clock.value+=Oo}function D(){n.getClearColor(S);const F=n.getClearAlpha(),U=n.autoClear;n.autoClear=!1,n.setClearColor(0,0),x.particles.value=f[k].texture,x.chart.value=e.bounds,u.viewport.set(0,0,u.width,Qo),n.setRenderTarget(u),n.clear(!0,!1,!1),n.render(b,v),x.chart.value=z,u.viewport.set(0,Qo,u.width,Kr),n.setRenderTarget(u),n.render(b,v),n.autoClear=U,n.setClearColor(S,F)}return{texture:u.texture,update(F,U){const T=n.getRenderTarget();if(d.hydro.value=U,_===null){for(let R=0;R<113;R++)C();D()}else if(A+=Math.min(.08,Math.max(0,F-_)),A>=Oo){for(;A>=Oo;)C(),A-=Oo;D()}return n.setRenderTarget(T),_=F,A}}}async function Zl(){const e=await new ct().setResponseType("arraybuffer").loadAsync("./gorge/current-spectrum.bin"),o=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),r=new Uint8Array(await new Response(o).arrayBuffer()),s=128,t=208;if(r.length!==s*s*t*4)throw new Error("Incomplete river wave spectrum");const a=new Po(r,s,s,t);return a.format=it,a.wrapS=a.wrapT=ut,a.minFilter=Bt,a.magFilter=Te,a.generateMipmaps=!0,a.needsUpdate=!0,a}const Jl=`
uniform highp sampler2DArray uWaves;
vec4 waveBand(vec2 uv,float phase,float start,float count,float lod){
  float f=fract(phase)*count,i=floor(f);
  vec4 a=textureLod(uWaves,vec3(uv,start+i),lod);
  vec4 b=textureLod(uWaves,vec3(uv,start+mod(i+1.,count)),lod);
  return mix(a,b,fract(f))*2.-1.;
}
`,It={start:-63,spacing:12,rows:10,halfWidth:3.8,side:128};async function Ql(){const n=await new ct().setResponseType("arraybuffer").loadAsync("./gorge/reach-reflections.bin"),e=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),o=await new Response(e).arrayBuffer(),{side:r,rows:s}=It,t=s*2;if(o.byteLength!==r*r*t*8)throw new Error("Incomplete river reflection survey");const a=new Po(new Uint16Array(o),r,r,t);return a.type=qe,a.format=it,a.minFilter=Bt,a.magFilter=Te,a.generateMipmaps=!0,a.needsUpdate=!0,a}function eu(n){const{rows:e,start:o,spacing:r,halfWidth:s}=It,t=[];for(let a=0;a<e;a++){const l=o+r*a,i=n(l);for(const c of[-s,s])t.push(new X(i+c,.29,l))}return t}const tu=`
uniform highp sampler2DArray uReachReflection;
uniform vec3 uReachPositions[${It.rows*2}];
vec2 octUV(vec3 r){
  r/=max(.0001,abs(r.x)+abs(r.y)+abs(r.z));
  vec2 uv=r.y>=0.?r.xz:(1.-abs(r.zx))*sign(r.xz+vec2(1e-7));
  return uv*.5+.5;
}
vec3 probeLight(int index,vec3 pos,vec3 dir,float lod){
  vec3 offset=pos-uReachPositions[index];
  vec2 uv=octUV(dir);
  if(lod>=4.)return textureLod(uReachReflection,vec3(uv,float(index)),lod).rgb;
  float along=dot(offset,dir),perpendicular=dot(offset,offset)-along*along;
  // Reproject the off-screen ray against a surveyed range shell. Sky and the
  // far mountain have negligible parallax. Nearby stone and bark do not.
  for(int i=0;i<2;i++){
    float distance=textureLod(uReachReflection,vec3(uv,float(index)),1.).a;
    float travel=max(.15,sqrt(max(.01,distance*distance-perpendicular))-along);
    uv=octUV(normalize(offset+dir*travel));
  }
  return textureLod(uReachReflection,vec3(uv,float(index)),lod).rgb;
}
vec3 reachLight(vec3 pos,vec3 direction,float angularRadius){
  float row=clamp((pos.z - (${It.start.toFixed(1)}))/${It.spacing.toFixed(1)},0.,${(It.rows-1).toFixed(1)});
  int i=2*min(int(row),${It.rows-2});
  float v=row-float(i/2);
  float left=mix(uReachPositions[i].x,uReachPositions[i+2].x,v);
  float u=smoothstep(0.,${(2*It.halfWidth).toFixed(1)},pos.x-left);
  float lod=clamp(log2(max(1.,${(It.side*.5).toFixed(1)}*angularRadius)),0.,5.);
  vec3 a=mix(probeLight(i,pos,direction,lod),probeLight(i+1,pos,direction,lod),u);
  vec3 b=mix(probeLight(i+2,pos,direction,lod),probeLight(i+3,pos,direction,lod),u);
  return mix(a,b,v);
}`,qo=192,pr=288,Ua=-48,Na=96,Ia=-72,Va=144;function ou(n,e){const o=new Uint8Array(qo*pr*4);for(let s=0;s<pr;s++){const t=Ia+(s+.5)*Va/pr,a=n(t),l=(n(t+.3)-n(t-.3))/.6,i=1/Math.hypot(l,1);for(let c=0;c<qo;c++){const f=Ua+(c+.5)*Na/qo;if(Math.abs(f-a)>13)continue;const u=(c+s*qo)*4,d=1.25-.045*Math.abs(f-a);o[u]=Z.clamp(.5+.5*l*i*d,0,1)*255,o[u+1]=.5*i*d*255,o[u+3]=Z.clamp(-e(f,t)/2.8,0,1)*255}}const r=new wr(o,qo,pr,it);return r.magFilter=r.minFilter=Te,r.needsUpdate=!0,r}const ra=`
uniform float uT;
uniform sampler2D uCurrent,uFlow,uBed,uFilm;
uniform vec4 uFlowBounds;
${Jl}
vec2 flowUV(vec2 p){return (p-uFlowBounds.xy)/uFlowBounds.zw;}
vec2 distantUV(vec2 p){return (p-vec2(${Ua.toFixed(1)},${Ia.toFixed(1)}))/vec2(${Na.toFixed(1)},${Va.toFixed(1)});}
float solvedWeight(vec2 uv){vec2 e=min(uv,1.-uv)*uFlowBounds.zw;return smoothstep(0.,2.5,min(e.x,e.y));}
vec4 current(vec2 p){
 vec4 base=texture2D(uCurrent,distantUV(p));
 vec2 uv=flowUV(p);
 vec4 flow=texture2D(uFlow,uv);
 float depth=max(0.,min(flow.z,texture2D(uFilm,uv).g-texture2D(uBed,uv).r));
 float aeration=1.-exp(-4.5*flow.a);
 return mix(base,vec4(.5+.5*flow.x,.5*flow.y,aeration,depth/2.8),solvedWeight(uv));
}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
${Dl}
// The spectrum stores two slopes, height and filtered curvature. Its long
// bands displace the mesh, and smaller bands break up individual reflections.
void materialTraces(vec2 p,vec2 flow,out vec2 q0,out vec2 q1,out float blend){
 vec2 warp=vec2(noise2(p*.26+.82),noise2(p*.32+4.9))-.5;
 vec2 q=p+warp*.61;
 vec2 carrier=vec2(.04,1.13);
 float clock=uT*.48+.18*noise2(p*.29),a0=fract(clock),a1=fract(clock+.5);
 blend=smoothstep(0.,1.,1.-abs(2.*a0-1.));
 // Backtrace along two overlapping characteristics. Samples in an eddy take
 // their direction from its upstream half-step, not the open-channel current.
 vec2 uv0=flowUV(p-flow*(.5*a0/.48)),uv1=flowUV(p-flow*(.5*a1/.48));
 vec4 h0=texture2D(uFlow,uv0),h1=texture2D(uFlow,uv1);
 vec2 v0=mix(flow,h0.xy,solvedWeight(uv0)*smoothstep(.01,.08,h0.z));
 vec2 v1=mix(flow,h1.xy,solvedWeight(uv1)*smoothstep(.01,.08,h1.z));
 q0=q-carrier*uT-(v0-carrier)*a0/.48;
 q1=q-carrier*uT-(v1-carrier)*a1/.48;
}
vec3 surface(vec2 p,vec4 f,float footprint){
 vec2 flow=vec2((f.r-.5)*2.,f.g*2.),q0,q1;float blend;
 materialTraces(p,flow,q0,q1,blend);
 mat2 rot=mat2(.827,.562,-.562,.827);
 float lod0=max(0.,log2(max(.0001,footprint)*128./8.8));
 float lod1=max(0.,log2(max(.0001,footprint)*128./1.16));
 vec4 a=mix(waveBand(q1/8.8,uT/8.,0.,96.,lod0),waveBand(q0/8.8,uT/8.,0.,96.,lod0),blend);
 vec4 b=mix(waveBand(rot*q1/1.16+.47,uT/4.,96.,112.,lod1),waveBand(rot*q0/1.16+.47,uT/4.,96.,112.,lod1),blend);
 float speed=length(flow),froude=speed/sqrt(9.81*max(.035,f.a*2.8));
 float rapid=smoothstep(.25,.93,froude);
 float lane=smoothstep(.26,.76,noise2(p*vec2(.41,.15)+.32*flow));
 float longWave=.18+.34*lane+.34*rapid+.55*f.b;
 float crossWave=.15+.24*lane+.46*rapid+.48*f.b;
 vec3 result=vec3(.16*a.b*longWave+.022*b.b*crossWave,
                  .65*(a.rg*longWave+(b.rg*rot)*crossWave));
 vec2 uv=flowUV(p);
 float weight=solvedWeight(uv);
 vec3 hydraulicSurface=texture2D(uFilm,uv).gba;
 result*=mix(1.,smoothstep(.008,.22,f.a*2.8),weight);
 result+=weight*hydraulicSurface;
 return result;
}`;function ru(n,e,o){const r=[],s=[],t=[];let a=70489;const l=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296),{data:i,width:c,height:f}=e.bed.image,{x:u,y:d}=e.bounds,{x:h,y:p}=e.cell;for(let y=2;y<f-2;y++)for(let x=2;x<c-2;x++){const w=x+y*c,b=i[4*w],M=i[4*(w+c)]-i[4*(w-c)];if(b<-.55||b>.28||M<.12||l()>.22)continue;const z=u+(x+.5)*h,S=d+(y+.5)*p,k=l(),A=.58+.54*l();for(let _=0;_<9;_++)r.push(z+(l()-.5)*h,0,S+(l()-.5)*p),s.push((l()-.5)*1.14,.62+1.52*l(),.18+l()*.7),t.push(k+l()*.06,A,.003+.007*l(),l())}const m=new Re;m.setAttribute("position",new pe(r,3)),m.setAttribute("launch",new pe(s,3)),m.setAttribute("seed",new pe(t,4));const g=new Ce({uniforms:{uT:o.uT,uFlow:o.uFlow,uFilm:o.uFilm,uFlowBounds:o.uFlowBounds,pixelHeight:{value:720}},transparent:!0,depthWrite:!1,vertexShader:`
      uniform sampler2D uFlow,uFilm;uniform vec4 uFlowBounds;uniform float uT,pixelHeight;
      attribute vec3 launch;attribute vec4 seed;varying float density;
      void main(){
        vec2 bedPoint=position.xz,uv=(bedPoint-uFlowBounds.xy)/uFlowBounds.zw;
        vec4 flux=texture2D(uFlow,uv);float head=texture2D(uFilm,uv).g;
        float activity=smoothstep(.055,.33,flux.a)*smoothstep(.022,.16,flux.z);
        float age=fract(uT*seed.y+seed.x)/seed.y;
        vec3 v=vec3(launch.x+flux.x*.61,launch.y*mix(.45,1.,activity),launch.z+flux.y*.46);
        vec3 p=vec3(bedPoint.x,head+.018,bedPoint.y)+v*age;
        p.y-=4.905*age*age;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float size=seed.z*pixelHeight*projectionMatrix[1][1]/max(1.,-mv.z);
        density=activity*min(1.,size*size)*(.50+.32*seed.w)*smoothstep(.0,.035,age)*(1.-smoothstep(.83,1.,age*4.905/max(.05,v.y)));
        gl_Position=projectionMatrix*mv;gl_PointSize=clamp(size,.75,3.);
      }`,fragmentShader:`varying float density;
      void main(){float edge=length((gl_PointCoord-.5)*2.);gl_FragColor=vec4(.69,.79,.81,density*(1.-smoothstep(.24,1.,edge)));}`}),v=new tn(m,g);return v.name="Breaking crest droplets",v.frustumCulled=!1,v.renderOrder=2,n.add(v),g.uniforms.pixelHeight}function nu(n){const e=[0];for(const[a,l]of[[7.8,.11],[9.4,.2],[11.5,.45]]){const i=e.at(-1),c=Math.ceil((a-i)/l);for(let f=1;f<=c;f++)e.push(i+(a-i)*f/c)}const o=e.slice(1).reverse().map(a=>-a).concat(e),r=[-72];for(const[a,l]of[[-38,.55],[-13,.21],[7,.097],[11,.21],[21,.084],[37,.21],[72,.55]]){const i=r.at(-1),c=Math.ceil((a-i)/l);for(let f=1;f<=c;f++)r.push(i+(a-i)*f/c)}const s=new rn(1,1,o.length-1,r.length-1),t=s.getAttribute("position");for(let a=0;a<t.count;a++){const l=r[Math.floor(a/o.length)];t.setXYZ(a,n(l)+o[a%o.length],-l,0)}return s.computeBoundingSphere(),s}async function su(n){const e=new Ro,o=Ws(n),r=wl(e);zl(e,r.groveCover);let s;e.traverse(I=>{I.isDirectionalLight&&I.castShadow&&(s=I)});const t=new pt,[a,l,i,c,f,u]=await Promise.all([Zl(),t.loadAsync("./gorge/river-froth.png"),Fl(),Fs(),Pl(),Ql(),r.ready]);await Sc(e);const d=zc(n,e,s);l.wrapS=l.wrapT=nr,a.anisotropy=l.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy());let h;e.traverse(I=>{I.geometry?.hasAttribute("bankSurface")&&(h=I.material.map)});const p=new lt(640,360,{type:qe,depthBuffer:!0});p.depthTexture=new Ir(640,360),s&&(s.shadow.autoUpdate=!1,s.shadow.needsUpdate=!0);const m=new As(192,{type:qe,generateMipmaps:!0,minFilter:Bt}),g=new _s(.06,1150,m);g.position.set(r.centerline(-18),.24,-18),g.update(n,e);const v=nu(r.centerline),y=new tr(v,{textureWidth:800,textureHeight:450,clipBias:.002,multisample:0,shader:{name:"River surface",uniforms:{...tr.ReflectorShader.uniforms,uT:{value:0},uCurrent:{value:null},uWaves:{value:null},uPebbles:{value:null},uCover:{value:null},uFloor:{value:null},uDepth:{value:null},uMirrorDepth:{value:null},uMirrorInverse:{value:new Ee},uCameraRange:{value:new Ae},uSunShadow:{value:null},uShadowMatrix:{value:new Ee},uSunDirection:{value:Ke.clone()}},vertexShader:`
        uniform mat4 textureMatrix; varying vec4 vMirror,vClip; varying vec3 vWorld; varying float vZ;
        uniform highp sampler2DArray uStanding;varying vec3 vStanding;
        ${ra}
        void main(){
          vec3 world=(modelMatrix*vec4(position,1.)).xyz;
          vec4 f=current(world.xz);
          // The standing wake stays at its obstacle as the changing head shifts
          // its phase. The moving short-wave spectrum passes through it.
          vec2 uv=flowUV(world.xz);
          float phase=.54*sin(.95*uT+dot(world.xz,vec2(.16,-.21)))+.18*sin(1.73*uT-.26*world.z);
          vec3 fixedCos=textureLod(uStanding,vec3(uv,0.),0.).rgb*255.-128.;
          vec3 fixedSin=textureLod(uStanding,vec3(uv,1.),0.).rgb*255.-128.;
          vStanding=(fixedCos*cos(phase)+fixedSin*sin(phase))*(1./127.)*vec3(.16,1.,1.)
            *solvedWeight(uv)*smoothstep(.018,.15,f.a*2.8);
          world.y+=surface(world.xz,f,.105).x+vStanding.x;
          if(f.b>.025){
            vec3 boil=breakingDetail(world.xz,vec2((f.r-.5)*2.,f.g*2.),2.);
            world.y+=.086*f.b*smoothstep(.025,.30,f.a*2.8)*(boil.b-.28);
          }
          vWorld=world;
          vMirror=textureMatrix*vec4(position,1.);
          vec4 eye=viewMatrix*vec4(world,1.);
          vZ=-eye.z; vClip=projectionMatrix*eye; gl_Position=vClip;
        }`,fragmentShader:`
        uniform sampler2D tDiffuse,uFloor,uDepth,uMirrorDepth,uPebbles,uCover;
        uniform highp sampler2DShadow uSunShadow;
        uniform mat4 uShadowMatrix,uMirrorInverse,textureMatrix,projectionMatrix;
        uniform vec3 uSunDirection;
        uniform vec3 uSunIrradiance,uSkyIrradiance;
        uniform float uBufferHeight;
        uniform vec2 uCameraRange;
        ${tu}
        varying vec4 vMirror,vClip; varying vec3 vWorld; varying float vZ;
        varying vec3 vStanding;
        ${ra}
        ${Kl}
        float depthAt(vec2 uv) {
          float n=uCameraRange.x,f=uCameraRange.y;
          return n*f/(f-texture2D(uDepth,uv).r*(f-n));
        }
        float foamParcel(vec2 p) {
          vec2 q=mat2(.79,-.61,.61,.79)*p*vec2(.83,.79);
          vec2 curl=vec2(noise2(q*1.21),noise2(q*1.49+9.));
          float lace=foamPhoto(q+curl*.29);
          float bubbles=foamPhoto(mat2(.37,.93,-.93,.37)*q*2.17-curl*.21+.36);
          return lace*(.64+.26*bubbles)+.18*bubbles;
        }
        float bubbleStrands(vec2 p,vec2 flow){
          // Foam rafts stretch along the current. Blend world-fixed charts either
          // side of its direction so a rotating eddy never spins the entire river.
          float angle=atan(flow.x,flow.y+.0001)*1.27324;
          float a=floor(angle)*.785398,b=a+.785398;
          p+=vec2(noise2(p*2.16),noise2(p*1.72+7.))*.19;
          vec2 qa=mat2(cos(a),sin(a),-sin(a),cos(a))*p*vec2(3.63,.84);
          vec2 qb=mat2(cos(b),sin(b),-sin(b),cos(b))*p*vec2(3.63,.84);
          return mix(foamPhoto(qa),foamPhoto(qb),smoothstep(0.,1.,fract(angle)));
        }
        // Millimetre-scale bubble pockets stay round in the surface plane. A
        // nearest-cell boundary makes centimetre-wide angular holes in a white crest.
        vec2 bubbleCells(vec2 trace) {
          vec2 cellsUV=trace*79.+vec2(noise2(trace*9.3),noise2(trace*9.1+3.))*.46;
          vec2 tile=floor(cellsUV),point=fract(cellsUV);
          float film=0.,pocket=0.;
          float width=clamp(.45*max(length(dFdx(cellsUV)),length(dFdy(cellsUV))),.065,.32);
          for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++) {
            vec2 d=vec2(x,y),id=tile+d;
            float s=hash(id);
            vec2 center=d+.12+.76*vec2(s,hash(id+vec2(19.6,4.7)));
            float radius=.10+.32*s*s,edge=length(center-point)-radius;
            film=max(film,1.-smoothstep(0.,width+.045,abs(edge)));
            pocket=max(pocket,(1.-smoothstep(-width,width,edge))*smoothstep(.24,.74,s));
          }
          return vec2(film,pocket);
        }
        vec4 mirrorProject(vec3 p){return textureMatrix*vec4(p.x,-p.z,p.y,1.);}
        vec3 reflection(vec3 ray,float spread) {
          // Follow the perturbed ray to its own bank, bridge, or sky pixel.
          // The depth of the flat mirror ray belongs to a different object at silhouettes.
          vec2 uv=vec2(-1.);bool found=false;
          float before=.06,after=.31;
          for(int i=0;i<9;i++){
            vec4 probe=mirrorProject(vWorld+after*ray);
            uv=probe.xy/max(.001,probe.w);
            if(probe.w<0.||any(lessThan(uv,vec2(.001)))||any(greaterThan(uv,vec2(.999))))break;
            float depth=textureLod(uMirrorDepth,uv,0.).r;
            vec4 hit=uMirrorInverse*vec4(uv*2.-1.,depth*2.-1.,1.);
            if(depth<.99999&&probe.w>mirrorProject(hit.xyz/hit.w).w){
              for(int j=0;j<3;j++){
                float mid=(before+after)*.5;
                probe=mirrorProject(vWorld+mid*ray);uv=probe.xy/probe.w;
                depth=textureLod(uMirrorDepth,uv,0.).r;
                hit=uMirrorInverse*vec4(uv*2.-1.,depth*2.-1.,1.);
                if(depth<.99999&&probe.w>mirrorProject(hit.xyz/hit.w).w)after=mid;else before=mid;
              }
              probe=mirrorProject(vWorld+after*ray);uv=probe.xy/probe.w;found=true;
              break;
            }
            before=after;after=after*2.24+.27;
          }
          // A ray that misses the captured bank sees its environment. Sampling
          // an arbitrary last marching step painted bright bars across pools.
          if(!found)return reachLight(vWorld,ray,spread);
          vec2 edges=min(uv,1.-uv);
          float onScreen=smoothstep(.001,.065,min(edges.x,edges.y));
          float angularPixel=.5*float(textureSize(tDiffuse,0).y)*projectionMatrix[1][1];
          float radius=spread*angularPixel*after/max(.1,mirrorProject(vWorld+after*ray).w);
          vec3 reflected=textureLod(tDiffuse,clamp(uv,.001,.999),clamp(log2(max(1.,radius)),0.,6.)).rgb;
          if(onScreen>=.9999)return reflected;
          return mix(reachLight(vWorld,ray,spread),reflected,onScreen);
        }
        float illumination(vec3 p) {
          vec4 projected=uShadowMatrix*vec4(p,1.);
          vec3 q=projected.xyz/projected.w;
          if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.)))) return 1.;
          vec2 texel=1./vec2(textureSize(uSunShadow,0));
          float lit=texture(uSunShadow,vec3(q.xy,q.z-.0008))*.4;
          lit+=texture(uSunShadow,vec3(q.xy+texel*vec2(.9,1.3),q.z-.0008))*.2;
          lit+=texture(uSunShadow,vec3(q.xy+texel*vec2(1.12,-.91),q.z-.0008))*.2;
          return lit+texture(uSunShadow,vec3(q.xy+texel*vec2(-1.4,-.2),q.z-.0008))*.2;
        }
        void main(){
          vec2 p=vWorld.xz,screenUV=vClip.xy/vClip.w*.5+.5;
          vec2 simUV=flowUV(p);
          float bedY=texture2D(uBed,simUV).r,stage=texture2D(uFilm,simUV).g;
          float waterColumn=min(texture2D(uFlow,simUV).z,stage-bedY);
          float shore=mix(1.,smoothstep(.008,.085,waterColumn),solvedWeight(simUV));
          if(solvedWeight(simUV)>.995 && waterColumn<=.008)discard;
          vec4 f=current(p);
          vec2 flow=vec2((f.r-.5)*2.,f.g*2.);
          vec3 V=normalize(cameraPosition-vWorld);
          vec2 hydraulicSlope=texture2D(uFilm,simUV).ba;
          // At the lip of a standing wave, adjacent raster triangles can face
          // almost edge-on. Filter the wave spectrum against the continuous
          // hydraulic slope to avoid triangle-shaped changes in its mip level.
          vec2 macroSlope=(hydraulicSlope*solvedWeight(simUV)+vStanding.yz)*shore;
          vec3 macroNormal=normalize(vec3(-macroSlope.x,1.,-macroSlope.y));
          float footprint=2.*vZ/(uBufferHeight*projectionMatrix[1][1]*max(.042,abs(dot(macroNormal,V))));
          vec3 w=surface(p,f,footprint)+vStanding;
          float grainLod=clamp(log2(max(.001,footprint)*88.),0.,3.7);
          vec3 boil=vec3(.28,.5,.28);
          if(f.b>.025)boil=breakingDetail(p,flow,grainLod);
          float boilHeight=.086*f.b*shore*(boil.b-.28);
          vec2 sx=dFdx(p),sy=dFdy(p);
          float det=sx.x*sy.y-sx.y*sy.x;
          if(abs(det)>1e-9){
            vec2 dh=vec2(dFdx(boilHeight),dFdy(boilHeight));
            w.yz+=clamp(vec2(sy.y*dh.x-sx.y*dh.y,sx.x*dh.y-sy.x*dh.x)/det,-.55,.55);
          }
          w.x+=boilHeight;
          mat2 capillaryAxes=mat2(.722,-.692,.692,.722);
          vec2 capillary=waveBand(capillaryAxes*(p-flow*.24-vec2(-.15,.87)*uT)/.42,uT*.42+.41,96.,112.,
            max(0.,log2(max(.0001,footprint)*128./.42))).rg*.65;
          float shear=smoothstep(.28,1.08,length(flow)/sqrt(9.81*max(.04,waterColumn)));
          float rippleStrength=.10+.26*shear+.24*f.b;
          vec2 slope=(w.yz+rippleStrength*(capillary*capillaryAxes))*shore;
          vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
          vec3 transmitted=refract(-V,N,1./1.333);
          float down=max(.17,-transmitted.y);
          float waveOffset=w.x-stage*solvedWeight(simUV);
          float path=max(.01,waveOffset+f.a*2.8)/down;
          // A refracted ray can run into the side of an upstream stone before it
          // reaches the gravel beneath its starting point. Intersect the local bed.
          float low=0.,high=path;
          for(int i=0;i<3;i++){
            vec2 at=p+transmitted.xz*high;
            float gap=vWorld.y-down*high-textureLod(uBed,flowUV(at),0.).r;
            if(gap<=0.)break;
            low=high; high+=max(.035,gap/down);
          }
          for(int i=0;i<4;i++){
            float mid=.5*(low+high);
            if(vWorld.y-down*mid>textureLod(uBed,flowUV(p+transmitted.xz*mid),0.).r)low=mid;else high=mid;
          }
          path=mix(path,.5*(low+high),solvedWeight(simUV));
          vec3 floorPoint=vWorld+transmitted*path;
          vec4 floorClip=projectionMatrix*viewMatrix*vec4(floorPoint,1.);
          vec2 under=floorClip.xy/floorClip.w*.5+.5;
          vec2 uv=clamp(under,.001,.999),edge=min(under,1.-under);
          float receiverZ=depthAt(uv);
          vec3 receiver=cameraPosition+(floorPoint-cameraPosition)*(receiverZ/max(.01,floorClip.w));
          float submerged=1.-smoothstep(-.015,.08,receiver.y-vWorld.y);
          float guard=smoothstep(.005,.12,min(edge.x,edge.y))*smoothstep(-.02,.12,receiverZ-vZ)*submerged;
          float direct=illumination(vWorld)*texture2D(uCover,clamp((p+vec2(45.,63.))/vec2(90.,108.),.001,.999)).r;
          // Match the submerged gravel's metre chart where a refracted ray leaves the capture.
          vec2 bedUV=(floorPoint.xz+vec2(.09*sin(.71*floorPoint.z+.31*floorPoint.x),
                                       .08*sin(.83*floorPoint.x-.27*floorPoint.z)))/2.16;
          vec3 scannedBed=texture2D(uPebbles,bedUV).rgb*mix(vec3(.16,.19,.21),vec3(.57,.48,.34),direct);
          float straightZ=depthAt(screenUV);
          vec3 straightHit=cameraPosition+(vWorld-cameraPosition)*(straightZ/max(.01,vZ));
          vec3 fallbackBed=mix(scannedBed,texture2D(uFloor,screenUV).rgb,
                   (1.-smoothstep(-.015,.08,straightHit.y-vWorld.y))*smoothstep(.01,.16,straightZ-vZ));
          vec3 bed=mix(fallbackBed,texture2D(uFloor,uv).rgb,guard);
          vec3 bedHit=mix(floorPoint,receiver,guard);
          // Focus only the light that reaches this part of the river bed.
          vec3 sunUnder=refract(-uSunDirection,vec3(0.,1.,0.),1./1.333);
          float sunDepth=clamp(vWorld.y-bedHit.y,.01,3.);
          vec2 source=bedHit.xz-sunUnder.xz*sunDepth/max(.2,-sunUnder.y);
          vec2 trace0,trace1;float traceMix;
          materialTraces(source,flow,trace0,trace1,traceMix);
          float lightLod=max(0.,log2(max(.0001,footprint)*128./8.8)+.6);
          vec2 crestNormal=.65*mix(waveBand(trace1/8.8,uT/8.,0.,96.,lightLod).rg,
                                   waveBand(trace0/8.8,uT/8.,0.,96.,lightLod).rg,traceMix);
          vec3 bent=refract(-uSunDirection,normalize(vec3(-crestNormal.x,1.,-crestNormal.y)),1./1.333);
          vec2 flatOffset=sunUnder.xz/max(.2,-sunUnder.y);
          vec2 landing=source+sunDepth*(bent.xz/max(.2,-bent.y)-flatOffset);
          vec2 ax=dFdx(source),ay=dFdy(source),bx=dFdx(landing),by=dFdy(landing);
          float sourceArea=abs(ax.x*ay.y-ax.y*ay.x),bedArea=abs(bx.x*by.y-bx.y*by.x);
          float focus=clamp((sourceArea+.00002)/(bedArea+.00002),.34,3.3);
          float sunOnBed=illumination(vec3(source.x,vWorld.y,source.y))
            *texture2D(uCover,clamp((source+vec2(45.,63.))/vec2(90.,108.),.001,.999)).r;
          vec3 extinction=vec3(.38,.143,.101);
          float causticResolved=(1.-smoothstep(.62,2.16,sunDepth))*(1.-smoothstep(.045,.18,footprint));
          focus=mix(1.,focus,causticResolved);
          // The solid prepass lit the gravel with a straight, air-side sun ray.
          // Replace that term with the light which actually crossed the moving
          // surface. Rocks above the gravel retain their captured scan material.
          vec2 buv=flowUV(bedHit.xz),texel=1./vec2(textureSize(uBed,0));
          float localBed=textureLod(uBed,buv,0.).r;
          float terrainBed=-2.8*textureLod(uCurrent,distantUV(bedHit.xz),0.).a;
          float gravel=solvedWeight(buv)*(1.-smoothstep(.045,.22,localBed-terrainBed));
          vec2 dx=vec2(texel.x,0.),dz=vec2(0.,texel.y);
          vec2 grade=vec2(textureLod(uBed,buv+dx,0.).r-textureLod(uBed,buv-dx,0.).r,
                          textureLod(uBed,buv+dz,0.).r-textureLod(uBed,buv-dz,0.).r)/(2.*texel*uFlowBounds.zw);
          vec3 bedNormal=normalize(vec3(-grade.x,1.,-grade.y));
          float litBefore=illumination(bedHit)*texture2D(uCover,clamp((bedHit.xz+vec2(45.,63.))/vec2(90.,108.),.001,.999)).r;
          float dryBeam=litBefore*max(0.,dot(bedNormal,uSunDirection));
          vec2 halfway=mix(source,bedHit.xz,.5);
          float bedShadow=smoothstep(-.02,.055,.5*(vWorld.y+bedHit.y)-textureLod(uBed,flowUV(halfway),0.).r);
          float wetBeam=sunOnBed*bedShadow*focus*uSunDirection.y*max(0.,dot(bedNormal,-bent))/max(.2,-bent.y);
          vec2 hitChart=(bedHit.xz+vec2(.09*sin(.71*bedHit.z+.31*bedHit.x),.08*sin(.83*bedHit.x-.27*bedHit.z)))/2.16;
          vec3 gravelResponse=texture2D(uPebbles,hitChart).rgb*vec3(.45,.50,.54)*uSunIrradiance/3.14159;
          vec3 throughWater=.96*exp(-extinction*sunDepth/max(.2,-bent.y));
          vec3 relit=max(bed-gravelResponse*dryBeam,bed*.28)+gravelResponse*wetBeam*throughWater;
          bed=mix(bed*(1.+sunOnBed*(focus-1.)*.84),relit,gravel);
          vec3 trans=exp(-extinction*path);
          vec3 body=bed*trans+vec3(.013,.032,.035)*(1.-trans);
          float entrained=texture2D(uFlow,simUV).a*solvedWeight(simUV);
          float falling=clamp(-dot(hydraulicSlope,flow)/max(.1,length(flow)),0.,1.);
          float glassLip=smoothstep(.12,.53,falling)*smoothstep(.45,1.32,length(flow)/sqrt(9.81*max(.03,waterColumn)));
          // Light reaches turbulent water both from the open sky and between the
          // crowns. Bubbles below the film scatter that incident light back through
          // the glass; a few centimetres of clear water still reveal the bed.
          vec3 skylight=reachLight(vWorld,vec3(0.,1.,0.),.38);
          vec3 diffuseIncident=skylight+uSkyIrradiance/3.14159+uSunIrradiance*(uSunDirection.y/3.14159)*direct;
          float phase=uT*.43+noise2(p*.39)*.64,a=fract(phase),b=fract(phase+.5);
          float fade=smoothstep(0.,1.,1.-abs(2.*a-1.));
          vec2 qa=p-flow*(a-.5)/.43,qb=p-flow*(b-.5)/.43;
          float parcel=mix(foamParcel(qb),foamParcel(qa),fade);
          float speck=mix(bubbleStrands(qb,flow),bubbleStrands(qa,flow),fade);
          float plumeDepth=min(path,(.09+.27*f.b)/down);
          float bubbleCloud=smoothstep(.25,.67,.66*boil.r+1.22*(boil.g-.5)+.16*parcel+.40*speck);
          float bubblesBelow=entrained*mix(.035,1.55,bubbleCloud);
          float subsurface=1.-exp(-5.4*bubblesBelow*plumeDepth*(1.-.85*glassLip));
          body=mix(body,diffuseIncident*vec3(.42,.56,.57),subsurface);
          vec3 ray=reflect(-V,N);
          float roughAngle=.008+.021*shear+.035*f.b+.014*smoothstep(.012,.10,footprint);
          vec3 refl=reflection(ray,roughAngle);
          float c=clamp(dot(V,N),.012,1.),ct=sqrt(1.-(1.-c*c)/(1.333*1.333));
          float rs=(c-1.333*ct)/(c+1.333*ct),rp=(ct-1.333*c)/(ct+1.333*c);
          float fres=.5*(rs*rs+rp*rp);
          // At grazing incidence neighbouring crests obscure facets tilted
          // away from the viewer. Rays below the local horizon stay in water.
          float nv=clamp(dot(macroNormal,V),.002,1.);
          float rms=.044+.103*shear+.073*f.b;
          float visibility=2.*nv/(nv+sqrt(rms*rms+(1.-rms*rms)*nv*nv));
          float horizon=dot(ray,macroNormal);
          float escape=smoothstep(-.008,roughAngle*1.6,horizon);
          vec3 color=mix(body,refl,fres*visibility*escape);
          vec3 halfRay=normalize(uSunDirection+V);
          // Integrate the sun over unresolved capillary slopes. A larger pixel
          // footprint spreads the specular energy instead of blinking it on and off.
          vec3 normalX=dFdx(N),normalY=dFdy(N);
          // Preserve the angular variance of short, unresolved wrinkles across the pixel.
          // Fast water and the aerated roller expose a wider spread of reflecting facets.
          float microRms=.049+.069*shear+.080*f.b;
          float variance=clamp(microRms*microRms+.35*(dot(normalX,normalX)+dot(normalY,normalY)),.0024,.061);
          float nh2=max(.015,pow(max(0.,dot(N,halfRay)),2.));
          float distribution=exp(-(1.-nh2)/(nh2*variance))/(3.14159*variance*nh2*nh2);
          float viewF=.0204+.9796*pow(1.-max(0.,dot(V,halfRay)),5.);
          float exposed=smoothstep(.015,.16,dot(N,uSunDirection));
          color+=uSunIrradiance*(viewF*distribution/(4.*max(.095,c)))*direct*exposed;
          float crest=smoothstep(-.013,.06,w.x);
          float white=smoothstep(.29,.87,parcel*.98+speck*.32+crest*.12+f.b*.27);
          float coverage=smoothstep(.045,.67,f.b)*white*shore;
          float film=texture2D(uFilm,simUV).r;
          float bubbles=1.-exp(-3.8*film);
          // The transported concentration controls the reach of a raft; holes and
          // bubble membranes remain visible even at its freshly aerated head.
          float grain=parcel*.76+speck*.35;
          float islands=smoothstep(.09,.65,grain+bubbles*.19+crest*.075-.067);
          float surge=smoothstep(.06,.64,f.b);
          float filmEdge=smoothstep(.33,.68,boil.r*.78+(boil.g-.5)*.57+.20*parcel+.22*speck);
          float recorded=clamp(.94*filmEdge+.28*(boil.g-.5),0.,1.);
          float aerated=clamp(bubbles*mix(.015+.94*islands,recorded,.82*surge)+f.b*white*.18+surge*recorded*.11,0.,.96);
          float stretched=smoothstep(.04,.26,film)*smoothstep(.36,1.45,length(flow));
          aerated=clamp(aerated*mix(1.,.58+.95*smoothstep(.06,.66,speck),stretched),0.,.96);
          coverage=mix(coverage,aerated*shore*(1.-.78*glassLip),solvedWeight(simUV));
          vec2 raft=transportedRafts(p,flow);
          float strands=(1.-exp(-3.65*raft.r))*(.62+.28*speck+.17*parcel)
            *shore*(1.-.64*glassLip);
          coverage+=clamp(strands,0.,.94)*(1.-coverage);
          vec3 frothLight=diffuseIncident*.90;
          frothLight*=1.+surge*((boil.g-.5)*.48+(boil.b-.42)*.18);
          if(coverage>.015 && footprint<.012){
            vec2 cells=mix(bubbleCells(qb),bubbleCells(qa),fade);
            float resolved=1.-smoothstep(.003,.012,footprint);
            coverage*=1.-resolved*cells.y*(.60-.24*bubbles);
            coverage+=resolved*cells.x*bubbles*islands*(1.-coverage)*.40;
            frothLight*=1.+resolved*(cells.x-.24)*.16;
          }
          color=mix(color,frothLight*(.57+.40*parcel+.18*speck),coverage);
          color=mix(texture2D(uFloor,screenUV).rgb,color,shore);
          gl_FragColor=vec4(color,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}}),x=y.material.uniforms;x.uBufferHeight={value:720},x.uSunIrradiance={value:s.color.clone().multiplyScalar(s.intensity)};const w=e.getObjectByProperty("isHemisphereLight",!0);x.uSkyIrradiance={value:w.color.clone().multiplyScalar(w.intensity)},x.uBreakerDetail={value:i},x.uFoamPhotoSize={value:Wl(l,i)};const b=[...r.bedMeshes];e.traverse(I=>{I.userData.exposedBank&&!b.includes(I)&&b.push(I)});const M=Rl(n,{...r,bedMeshes:b}),z=Ls(e,c,i,r.groveCover,m.texture,p,s,w),S=Nl(z,f),k=M.update(0),A=new Float32Array(k.width*k.height*4);n.readRenderTargetPixels(k,0,0,k.width,k.height,A);const _=Yl(n,M,A);x.uCurrentRafts={value:_.texture},x.uRaftTravel={value:_.update(0,k.texture)};function C(I){const L=M.update(I);return x.uRaftTravel.value=_.update(I,L.texture),L}o.setSpray(M.bed,A,M.bounds,r),x.uStanding={value:Vl(M.bed,A,M.cell)},x.uFlow={value:k.texture},x.uBed={value:M.bed},x.uFilm={value:M.film.texture},x.uFlowBounds={value:M.bounds},r.waterLevel.domain.value.copy(M.bounds),r.waterLevel.state.value=x.uFilm.value,x.uCurrent.value=ou(r.centerline,r.ground),x.uWaves.value=a,x.uPebbles.value=h,x.uReachReflection={value:u},x.uReachPositions={value:eu(r.centerline)},x.uCover.value=r.groveCover,x.uFloor.value=p.texture,x.uDepth.value=p.depthTexture;const D=y.getRenderTarget();D.texture.generateMipmaps=!0,D.texture.minFilter=Bt,D.depthTexture=new Ir(D.width,D.height,aa),x.uMirrorDepth.value=D.depthTexture;const F=y.onBeforeRender,U=new X,T=new zt;let R=-1/0,E=-1/0,N=0,V=!0;y.onBeforeRender=function(I,L,H){if(!V)return;z.mirror.value=1;try{F.call(this,I,L,H)}finally{z.mirror.value=0}const W=this.getReflectionCamera(H);x.uMirrorInverse.value.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse).invert()},y.rotation.x=-Math.PI/2,e.add(y);const j=ru(e,M,x);return{scene:e,obstacles:r.obstacles,heightAt:r.heightAt,resize(I,L){j.value=L,x.uBufferHeight.value=L,R=-1/0,o.resize(I,L);const H=Math.min(.74,1120/Math.max(I,L));p.setSize(Math.max(1,Math.round(I*H)),Math.max(1,Math.round(L*H))),y.getRenderTarget().setSize(Math.max(1,Math.round(I*H*.78)),Math.max(1,Math.round(L*H*.78)))},update(I,L){r.update(I),x.uFlow.value=C(I).texture,x.uFilm.value=M.film.texture,z.update(I,n.domElement.height),S(I),r.waterLevel.state.value=x.uFilm.value,x.uT.value=I,x.uCameraRange.value.set(L.near,L.far)},draw(I){o.draw(e,I,r.groveCover,s,x.uT.value,x.uFlow.value,M.bounds)},beforeRender(I,L){if(o.jitter(L),V=x.uT.value-R>=1/24||U.distanceToSquared(L.position)>1e-9||1-Math.abs(T.dot(L.quaternion))>1e-10||N!==L.fov,!V)return;U.copy(L.position),T.copy(L.quaternion),R=x.uT.value,N=L.fov;const H=L.userData.shutter;s&&(!H||H.index===0||Math.abs(x.uT.value-E)>=1/96)&&(s.shadow.needsUpdate=!0,E=x.uT.value),y.visible=!1,z.mesh.visible=!1,I.setRenderTarget(p);try{I.render(e,L)}finally{I.setRenderTarget(null),y.visible=!0,z.mesh.visible=!0}d(x.uT.value),s?.shadow.map&&(x.uSunShadow.value=s.shadow.map.depthTexture,x.uShadowMatrix.value.copy(s.shadow.matrix),x.uSunDirection.value.subVectors(s.position,s.target.position).normalize())}}}export{su as makeRiverLevel};
