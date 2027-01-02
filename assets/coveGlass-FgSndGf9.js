import{j as A}from"./PrayerIcon-DFUggOYU.js";import{r as $}from"./phone-DLulR-_E.js";import{a5 as oe,g9 as te,eU as ae,a8 as ie,_ as E,a1 as O,$ as ne,dB as re}from"./kit-Ch8hqRTe.js";import{ba as se,bG as x,aQ as G,G as le,a9 as ce,t as ve,bH as y,bI as B}from"./world-CSFMQ3RT.js";import{s as Y,W as N}from"./terrainHeight-BuufeufB.js";import{ca as me,da as H}from"./work-D3rMYD-e.js";import{ep as fe,bX as D,eq as ue,b2 as de,b3 as he,er as pe}from"./covePale-vMFpZOHs.js";import{C as L,a as _,B as V,e as R,a5 as ge,M as T,d as M,w as W,Q as we,c as xe,S as ye,am as be,l as Ae,H as Oe,D as _e,A as Pe}from"./three.core-D8j2SteW.js";import"./gameData-iJdarBgY.js";import"./rules-C5Hpmmof.js";import"./EffectIcons-BR-iwr09.js";import"./harpTune-DdbNLdjD.js";import"./effects.setting-CY5N_77E.js";import"./tileTextures-Ck9S8rlZ.js";import"./x-B5aS6P6F.js";import"./createLucideIcon-5PgKz5Tb.js";const p=t=>t-15.5,g=t=>t-11.5,j={uTime:{value:0},uVoices:{value:0},uWatch:{value:0},uAir:{value:new L},uSky:{value:new L},uDark:{value:0}},w=new _(p(x.x),le(x.x,x.y),g(x.y)),Me=`const vec2 BAY = vec2(${p(y.x).toFixed(2)}, ${g(y.y).toFixed(2)}), REACH = vec2(${y.wide.toFixed(2)}, ${y.deep.toFixed(2)});
/** 0 in the middle of the bay, 1 at its edge. Out towards the open sea it goes on a little. */
float bayAt(vec2 at) { vec2 off = (at - BAY) / REACH; if (off.y > 0.0) off.y *= 0.86; if (off.x < 0.0 && off.y > 0.0) off *= 0.94; return length(off); }
`,F=`uniform float uTime, uVoices, uWatch, uDark; uniform vec3 uAir, uSky;
${Me}`;function P(t,e,o,v={}){const a=new ye({name:t,fog:!0,transparent:!0,depthWrite:!1,...v,vertexShader:`${F}
#include <common>
#include <fog_pars_vertex>
${e.replace("/*fog*/",`
#include <fog_vertex>
`)}`,fragmentShader:`${F}
#include <common>
#include <fog_pars_fragment>
${o.replace("/*end*/",`
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
`)}`});return a.uniforms={...be.clone(re.fog),...j},a}const Q=(t,e)=>!ce(t,e)&&ve(t,e)!=="water";function Se(t,e,o=2.5){let v=o;for(let a=Math.floor(e-o);a<=e+o+1;a+=1)for(let c=Math.floor(t-o);c<=t+o+1;c+=1)Q(c,a)&&(v=Math.min(v,Math.max(0,Math.hypot(t-c,e-a)-.6)));return v}const Ee=E(()=>{const s=[],m=[],f=[];for(let r=0;r<35;r+=1)for(let i=0;i<45;i+=1){const n=134+i*.5,d=175+r*.5;s.push(p(n),N+.012,g(d)),m.push(Se(n,d))}const u=r=>Math.hypot((s[r*3]-p(y.x))/y.wide,(s[r*3+2]-g(y.y))/y.deep)<1.75;for(let r=0;r+1<35;r+=1)for(let i=0;i+1<45;i+=1){const n=r*45+i,d=[n,n+1,n+45,n+45+1];d.some(u)&&d.some(b=>m[b]>0)&&f.push(n,n+45,n+1,n+1,n+45,n+45+1)}const l=new V;return l.setAttribute("position",new M(s,3)),l.setAttribute("shore",new M(m,1)),l.setIndex(f),l.computeBoundingSphere(),l}),Le=P("cove glass",`
  attribute float shore; varying float vShore; varying vec3 vAt;
  void main() { vShore = shore; vAt = position; vec4 mvPosition = viewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition; /*fog*/ }`,`
  varying float vShore; varying vec3 vAt;
  float grain(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(rand(i), rand(i + vec2(1.0, 0.0)), f.x), mix(rand(i + vec2(0.0, 1.0)), rand(i + vec2(1.0)), f.x), f.y); }
  void main() {
    vec3 eye = normalize(cameraPosition - vAt); vec2 at = vAt.xz; float e = bayAt(at), solid = 1.0 - smoothstep(1.0, 1.42, e + (grain(at * 0.7) - 0.5) * 0.24);
    if (solid < 0.004) discard;
    float slant = pow(1.0 - eye.y, 2.2);
    // As deep as the night, and the sky lies on it.
    vec3 deep = mix(vec3(0.016, 0.026, 0.066), uAir * 0.10 + vec3(0.004, 0.012, 0.034), 0.55), color = mix(deep, mix(uAir, uSky, 0.4) * 0.8, 0.03 + 0.75 * slant);
    // Seen from far it is one more eye of a moth's wing: rings in the depth round a bright middle.
    float spread = length(at - BAY), wave = e + (grain(at * 0.9 + 7.0) - 0.5) * 0.07;
    color += vec3(0.05, 0.24, 0.23) * smoothstep(0.20, 0.34, wave) * (1.0 - smoothstep(0.44, 0.62, wave)) * 0.20 + vec3(0.17, 0.10, 0.27) * smoothstep(0.62, 0.74, wave) * (1.0 - smoothstep(0.80, 0.98, wave)) * 0.17;
    // The fibres of an iris, hardly to be seen
    vec2 way = (at - BAY) / max(0.3, spread); color *= 1.0 + 0.30 * (grain(vec2(atan(way.y, way.x) * 13.0 + 60.0, e * 2.2)) - 0.5) * smoothstep(0.22, 0.34, wave) * (1.0 - smoothstep(0.7, 0.95, wave));
    // The moon lies in the water, at noon as well, and always round to whoever looks.
    vec2 flat_ = normalize(eye.xz + vec2(1e-4)), off = at - (BAY + vec2(0.0, 0.25) - eye.xz * 0.7); vec2 disc = vec2(dot(off, vec2(-flat_.y, flat_.x)), dot(off, flat_) * eye.y);
    float far = length(disc), moon = smoothstep(1.02, 0.95, far), seas = grain(disc * 2.1 + 3.0) * 0.6 + grain(disc * 4.7) * 0.4;
    color = mix(color, mix(vec3(0.80, 0.87, 1.0), vec3(0.50, 0.58, 0.78), smoothstep(0.42, 0.72, seas)) * (0.94 + uDark * 0.36), moon);
    color += vec3(0.42, 0.55, 0.85) * (1.0 - moon) * (0.20 * exp(-max(0.0, far - 1.0) * 2.6) + 0.05 * exp(-far * 0.6));
    // Stars, when there are any above
    vec2 cell = floor(at * 2.6); float star = rand(cell); vec2 in_ = fract(at * 2.6) - 0.5 - (vec2(rand(cell + 3.0), rand(cell + 5.0)) - 0.5) * 0.7;
    color += vec3(0.8, 0.9, 1.0) * step(0.86, star) * smoothstep(0.11, 0.02, length(in_)) * uDark * (1.0 - moon) * (0.6 + 0.4 * sin(uTime * 0.7 + star * 90.0));
    // Nothing moves on it. Once they sing, it answers: one ring after the other, very low.
    float ring = fract(uTime * 0.085) * 11.0, sung = clamp(uVoices / 7.0, 0.0, 1.0) * (1.0 - smoothstep(2.5, 9.0, ring)) * smoothstep(0.9, 1.6, spread);
    color = color * (1.0 - 0.25 * sung * exp(-pow((spread - ring + 0.5) * 3.0, 2.0))) + vec3(0.07, 0.13, 0.16) * sung * (exp(-pow((spread - ring) * 7.0, 2.0)) + 0.5 * exp(-pow((spread - ring + 0.55) * 8.0, 2.0)));
    // Towards the shore one sees the ground through it.
    gl_FragColor = vec4(color, solid * 0.96 * smoothstep(0.02, 0.85, vShore));
    /*end*/
  }`),S={gate:2.7,crystal:1.5},Te=E(()=>{const t=G.map(({x:o,y:v,voice:a,grown:c,turn:h})=>de(a,he[a]).applyMatrix4(new W().compose(new _(p(o),Y(o,v)+S.crystal*Math.min(1,c),g(v)),new we().setFromAxisAngle(new _(0,1,0),h),new _(c,c,c)))),e=ne([...t,pe(0).applyMatrix4(new W().makeTranslation(w.x,w.y+S.gate,w.z))],!1);return t.forEach(o=>o.dispose()),e.deleteAttribute("normal"),e}),Fe=P("cove mirror",`
  attribute vec3 color; varying vec3 vPaint; varying vec4 vOn; varying float vHigh; varying float vFoot;
  void main() {
    const float LEVEL = ${N.toFixed(3)};
    vec3 below = vec3(position.x, 2.0 * LEVEL - position.y, position.z); vec4 mvPosition = viewMatrix * vec4(below, 1.0); gl_Position = projectionMatrix * mvPosition;
    // Where the look from the eye to the image goes through the water: that is how near it is.
    float over = cameraPosition.y - LEVEL, down = cameraPosition.y - below.y, lift = 0.02; vec3 on = cameraPosition + (below - cameraPosition) * (over / max(0.01, down));
    vec4 there = projectionMatrix * viewMatrix * vec4(on.x, LEVEL + lift, on.z, 1.0); gl_Position.z = there.z / there.w * gl_Position.w;
    vOn = vec4(cameraPosition.xz * down + (below.xz - cameraPosition.xz) * over, down, 0.0); vPaint = color; vHigh = position.y; vFoot = position.x > ${p(143).toFixed(1)} ? ${S.gate.toFixed(1)} : ${(S.crystal*.85).toFixed(2)}; /*fog*/
  }`,`
  varying vec3 vPaint; varying vec4 vOn; varying float vHigh; varying float vFoot;
  void main() {
    vec2 at = vOn.xy / vOn.z; float solid = 1.0 - smoothstep(0.92, 1.3, bayAt(at)); if (solid < 0.01 || vHigh < -0.2) discard;
    vec3 color = vPaint * (0.72 + 0.3 * uDark) * mix(vec3(1.0), uAir + 0.35, 0.3) + vPaint * vPaint * 0.35;
    // Their feet are lost in the dark under the shore.
    solid *= smoothstep(0.0, 1.0, vHigh - vFoot);
    gl_FragColor = vec4(color, solid * mix(0.86, 0.6, clamp((vHigh - 2.0) / 7.5, 0.0, 1.0)));
    /*end*/
  }`,{side:Oe}),k=P("cove wings",`
  attribute vec3 color; attribute float voice; varying vec3 vPaint; varying float vOn; varying float vEye;
  void main() { vEye = step(8.0, voice); vOn = mix(clamp(uVoices - voice, 0.0, 1.0), 0.3 + 0.7 * uWatch, vEye); vPaint = color; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition; /*fog*/ }`,`
  varying vec3 vPaint; varying float vOn; varying float vEye; uniform float uLeft;
  void main() {
    if (vOn * uLeft < 0.01) discard;
    float breath = 0.92 + 0.08 * sin(uTime * 0.9 + vPaint.r * 9.0);
    gl_FragColor = vec4(vPaint * mix(1.05 + 0.35 * uDark, 0.85 + 0.25 * uDark, vEye) * breath, vOn * mix(0.92, 0.95, vEye) * uLeft);
    /*end*/
  }`,{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});k.uniforms.uLeft={value:1};const z=P("cove window light",`
  attribute vec3 color; attribute float voice; varying vec3 vPaint; varying float vOn; varying vec2 vAt;
  void main() {
    vec3 at = (modelMatrix * vec4(position, 1.0)).xyz; float high = at.y - ${w.y.toFixed(3)}; at.xz += vec2(-0.12, 0.78) * high; at.y = ${(w.y+.07).toFixed(3)};
    vOn = voice > 8.0 ? 0.0 : clamp(uVoices - voice, 0.0, 1.0); vPaint = color; vAt = at.xz - vec2(${w.x.toFixed(2)}, ${w.z.toFixed(2)}); vec4 mvPosition = viewMatrix * vec4(at, 1.0); gl_Position = projectionMatrix * mvPosition; /*fog*/
  }`,`
  varying vec3 vPaint; varying float vOn; varying vec2 vAt; uniform float uPlain;
  void main() {
    float near = smoothstep(0.7, 1.5, vAt.y) * (1.0 - smoothstep(2.6, 4.2, vAt.y)); if (near < 0.01) discard;
    vec3 color = mix(vec3(0.10, 0.12, 0.17), vPaint * vPaint * 0.62 + vPaint * 0.10, vOn) * (0.45 + 0.75 * uDark);
    gl_FragColor = vec4(color * near * 0.55, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb *= uPlain;
    #include <fog_fragment>
  }`,{blending:Pe,side:_e,defines:me});z.uniforms.uPlain={value:1};function q(t,e){let o={along:0,off:1e9,at:[0,0]},v=0;const a=B.slice(1).map((s,m)=>[B[m],s]),c=a.map(([[s,m],[f,u]])=>Math.hypot(f-s,u-m)),h=c.reduce((s,m)=>s+m,0);return a.forEach(([[s,m],[f,u]],l)=>{const r=Math.max(0,Math.min(1,((t-s)*(f-s)+(e-m)*(u-m))/c[l]**2)),i=s+(f-s)*r,n=m+(u-m)*r,d=Math.hypot(t-i,e-n);d<o.off&&(o={along:(v+c[l]*r)/h,off:d,at:[i,n]}),v+=c[l]}),o}const ke=E(()=>{const s=[],m=[],f=[];for(let l=0;l<45;l+=1)for(let r=0;r<61;r+=1){const i=131+r*.5,n=168+l*.5,{along:d,off:b}=q(i,n),K=Math.hypot((i-149)/6.4,(n-174.6)/3.4),X=Math.max(1-T.smoothstep(b+(O(r*71+l*13)-.5)*.5,2.7,4),1-T.smoothstep(K+(O(r*31+l*97)-.5)*.12,.9,1.3)),J=[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].every(([Z,ee])=>Q(Math.round(i+Z),Math.round(n+ee)));s.push(p(i),Y(i,n)+.025,g(n)),m.push(d,b,J?X:0)}for(let l=0;l+1<45;l+=1)for(let r=0;r+1<61;r+=1){const i=l*61+r;[i,i+1,i+61,i+61+1].some(n=>m[n*3+2]>0)&&f.push(i,i+61,i+1,i+1,i+61,i+61+1)}const u=new V;return u.setAttribute("position",new M(s,3)),u.setAttribute("lies",new M(m,3)),u.setIndex(f),u.computeVertexNormals(),u.computeBoundingSphere(),u}),I=G.map(({x:t,y:e})=>{const{at:o,along:v}=q(t,e);return{from:new Ae(p(t),g(e),p(o[0]),g(o[1])),along:v}}),ze=(()=>{const t=new xe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return t.name="cove slate",t.onBeforeCompile=e=>{Object.assign(e.uniforms,j,{uVein:{value:I.map(({from:o})=>o)},uAlong:{value:I.map(({along:o})=>o)}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 lies; varying vec3 vLies; varying vec2 vOn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLies = lies; vOn = position.xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      ${F}
      varying vec3 vLies; varying vec2 vOn; uniform vec4 uVein[7]; uniform float uAlong[7]; vec3 veinLight = vec3(0.0);
      float lineTo(vec2 p, vec2 a, vec2 b) { vec2 ab = b - a; return length(p - a - ab * clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0)); }`).replace("#include <color_fragment>",`#include <color_fragment>
      {
        // Scales, as on the wing of a moth, in rings round the bay: each lies over the next.
        vec2 off = vOn - BAY; float r = length(off * vec2(1.0, 1.12)) / 0.98, row = floor(r), v = r - row, around = atan(off.y, off.x) / 6.28318 + 0.5, count = floor(6.4 * (row + 0.5)), cell = around * count + mod(row, 2.0) * 0.5, u = fract(cell) - 0.5, bow = 1.5 * u * u;
        if (v < bow) { row -= 1.0; v += 1.0; count = floor(6.4 * (row + 0.5)); cell = around * count + mod(row, 2.0) * 0.5; u = fract(cell) - 0.5; bow = 0.0; }
        float own = rand(vec2(row, floor(cell))), wide = max(length(dFdx(vOn)), length(dFdy(vOn))), rim = v > 1.0 ? v - 1.0 : v - bow, clear = 1.0 - smoothstep(0.05, 0.22, wide);
        vec3 stone = mix(vec3(0.255, 0.240, 0.345), vec3(0.500, 0.485, 0.600), 0.42 + own * 0.34 + smoothstep(0.0, 0.8, v - bow) * 0.24);
        stone *= 1.0 - (1.0 - smoothstep(0.02, 0.09, rim)) * 0.34 * clear; stone += 0.07 * smoothstep(0.03, 0.0, abs(u) * 0.6) * smoothstep(0.2, 0.7, v) * clear;
        // The tiles of the ground can still be read.
        vec2 tile = abs(fract(vOn) - 0.5); stone *= 1.0 - 0.10 * smoothstep(0.478, 0.492, max(tile.x, tile.y)) * clear;
        // With the voices some colour comes back into it.
        stone = mix(stone, stone * vec3(0.93, 1.0, 1.10) + vec3(0.0, 0.012, 0.022), clamp(uVoices / 7.0, 0.0, 1.0));
        // Veins of glass: one along the arm, and one from it to each crystal.
        float trunk = max(0.045, 0.085 * (1.0 - vLies.x)), line = (vLies.y - trunk) * step(0.004, vLies.x) + (1.0 - step(0.004, vLies.x)) * 9.0, lit = 0.0, reach = 0.0;
        for (int n = 0; n < 7; n++) { float on = clamp(uVoices - float(n), 0.0, 1.0), one = lineTo(vOn, uVein[n].xy, uVein[n].zw) - 0.045; line = min(line, one); lit = max(lit, on * smoothstep(0.16, 0.0, one)); reach = max(reach, uAlong[n] * on); }
        lit = max(lit, step(0.001, reach) * (1.0 - smoothstep(reach - 0.01, reach + 0.03, vLies.x)) * smoothstep(0.2, 0.0, vLies.y - trunk) * step(0.004, vLies.x));
        float glass = smoothstep(0.02, -0.01, line);
        stone = mix(stone, vec3(0.62, 0.66, 0.76), glass * 0.75);
        // Light runs along them towards the gate.
        float run = pow(0.5 + 0.5 * sin(vLies.x * 34.0 + uTime * 1.5), 5.0);
        veinLight = mix(vec3(0.25, 0.85, 0.76), vec3(0.68, 0.45, 1.0), 0.5 + 0.5 * sin(vLies.x * 9.0)) * lit * (glass * (0.5 + 0.8 * run) + (1.0 - glass) * 0.10) * (0.7 + 0.5 * uDark);
        diffuseColor.rgb = stone; diffuseColor.a = vLies.z * 0.94;
      }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += veinLight;`)},t.customProgramCacheKey=()=>"cove-slate",t})(),Ce=E(()=>{const e=new Float32Array(450),o=new Float32Array(300);for(let a=0;a<150;a+=1){const c=O(a*3+1)*Math.PI*2,h=Math.sqrt(O(a*3+2)),s=a%5<3,m=s?x.x+Math.sin(c)*h*6.5:144+Math.sin(c)*h*10,f=s?x.y+1.4+Math.cos(c)*h*3:179.5+Math.cos(c)*h*7;e.set([p(m),O(a*3+3)*(s?6:3.2),g(f)],a*3),o.set([O(a+500),O(a+900)],a*2)}const v=new V;return v.setAttribute("position",new R(e,3)),v.setAttribute("own",new R(o,2)),v.boundingSphere=new ge(new _(p(146),3,g(178)),16),v}),C=P("cove dust",`
  attribute vec2 own; varying float vShine; varying float vOwn; uniform float uSize;
  void main() {
    vec3 at = position; float t = uTime * (0.10 + own.x * 0.08), high = 6.4;
    // It sinks as slowly as it can, and rocks like a feather.
    at.y = 0.15 + mod(position.y - t * 0.9, high); at.x += sin(t * 2.1 + own.y * 40.0) * 0.55; at.z += cos(t * 1.7 + own.x * 40.0) * 0.45;
    vOwn = own.y; vShine = (0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (0.6 + own.x) + own.y * 60.0), 3.0)) * smoothstep(0.1, 0.7, at.y) * (1.0 - smoothstep(high - 1.2, high, at.y));
    vec4 mvPosition = viewMatrix * vec4(at, 1.0); gl_Position = projectionMatrix * mvPosition; vShine *= smoothstep(3.0, 8.0, gl_Position.w); gl_PointSize = uSize * (0.034 + own.x * 0.036) / max(7.0, gl_Position.w); /*fog*/
  }`,`
  varying float vShine; varying float vOwn;
  void main() {
    // A scale of a wing: longer than wide.
    vec2 at = gl_PointCoord * 2.0 - 1.0; float turn = vOwn * 6.28 + uTime * 0.4 * (vOwn - 0.5); at = vec2(at.x * cos(turn) - at.y * sin(turn), at.x * sin(turn) + at.y * cos(turn)); float round_ = 1.0 - smoothstep(0.25, 0.95, length(at * vec2(1.0, 1.9)));
    vec3 color = mix(mix(vec3(0.42, 0.92, 0.84), vec3(0.74, 0.56, 1.0), step(0.45, vOwn)), vec3(1.0, 0.76, 0.40), step(0.8, vOwn));
    gl_FragColor = vec4(color * (1.0 + 0.6 * uDark), round_ * vShine * 0.85); if (gl_FragColor.a < 0.01) discard;
    /*end*/
  }`);C.uniforms.uSize={value:900};const U=T.smoothstep;function Xe(){const t=$.useRef(!0),e=$.useMemo(()=>({sheet:Ee(),mirrored:Te(),slate:ke(),light:fe(),dust:Ce()}),[]);oe(({clock:v,scene:a,gl:c,camera:h},s)=>{const{uTime:m,uVoices:f,uWatch:u,uAir:l,uSky:r,uDark:i}=j,n=t.current?1:1-Math.exp(-1.2*Math.min(s,.1)),{voices:d}=ue;t.current=!1,m.value=v.elapsedTime,f.value+=(d-f.value)*n,Math.abs(d-f.value)<.004&&(f.value=d),u.value+=(U(se(D.value.x+15.5,D.value.y+11.5),.35,1)-u.value)*n,a.fog&&l.value.copy(a.fog.color),a.background instanceof L&&r.value.copy(a.background),i.value=1-U(l.value.r*.3+l.value.g*.6+l.value.b*.1,.03,.2);const b=te("gate-sevenfold_grotto",x.x,x.y)?.veil;k.uniforms.uLeft.value=b?ae(b)**2:1,z.uniforms.uPlain.value=H.low?.3:1,C.uniforms.uSize.value=c.domElement.height*(h.projectionMatrix.elements[5]??2)*(H.low?.8:1)});const o={raycast:ie,dispose:null};return A.jsxs("group",{name:"cove",children:[A.jsx("mesh",{...o,geometry:e.slate,material:ze,renderOrder:-1,receiveShadow:!0}),A.jsx("mesh",{...o,geometry:e.sheet,material:Le,renderOrder:1}),A.jsx("mesh",{...o,geometry:e.mirrored,material:Fe,renderOrder:2,frustumCulled:!1}),A.jsx("mesh",{...o,geometry:e.light,material:z,position:w,renderOrder:1,frustumCulled:!1}),A.jsx("mesh",{...o,geometry:e.light,material:k,position:w,renderOrder:3}),A.jsx("points",{...o,geometry:e.dust,material:C,renderOrder:4})]})}export{Xe as CoveGlass};
