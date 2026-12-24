(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function e(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(a){if(a.ep)return;a.ep=!0;const r=e(a);fetch(a.href,r)}})();const ue=`
attribute vec2 aPosition;
attribute vec2 aTexCoord;
varying vec2 vTexCoord;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
  vTexCoord = aTexCoord;
}
`,me=`
precision mediump float;

uniform sampler2D uTexture;
uniform int uMode;
uniform vec2 uResolution;
uniform float uTime;
uniform float uExposure;
uniform float uMirror;
uniform vec2 uUvScale;
uniform vec2 uUvOffset;

varying vec2 vTexCoord;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float bayer4(vec2 coord) {
  int x = int(mod(coord.x, 4.0));
  int y = int(mod(coord.y, 4.0));
  int idx = y * 4 + x;
  if (idx == 0) return 0.0 / 16.0;
  if (idx == 1) return 8.0 / 16.0;
  if (idx == 2) return 2.0 / 16.0;
  if (idx == 3) return 10.0 / 16.0;
  if (idx == 4) return 12.0 / 16.0;
  if (idx == 5) return 4.0 / 16.0;
  if (idx == 6) return 14.0 / 16.0;
  if (idx == 7) return 6.0 / 16.0;
  if (idx == 8) return 3.0 / 16.0;
  if (idx == 9) return 11.0 / 16.0;
  if (idx == 10) return 1.0 / 16.0;
  if (idx == 11) return 9.0 / 16.0;
  if (idx == 12) return 15.0 / 16.0;
  if (idx == 13) return 7.0 / 16.0;
  if (idx == 14) return 13.0 / 16.0;
  return 5.0 / 16.0;
}

vec2 sampleUv(vec2 uv) {
  vec2 s = uv;
  if (uMirror > 0.5) s.x = 1.0 - s.x;
  return clamp(s * uUvScale + uUvOffset, 0.0, 1.0);
}

vec3 applyReceipt(vec2 uv) {
  float gridCols = 190.0;
  float aspect = max(uResolution.y, 1.0) / max(uResolution.x, 1.0);
  vec2 grid = vec2(gridCols, gridCols * aspect);
  vec2 cell = floor(uv * grid);
  vec2 snappedUv = (cell + 0.5) / grid;

  vec3 rgb = texture2D(uTexture, sampleUv(snappedUv)).rgb;
  float luma = dot(rgb, vec3(0.299, 0.587, 0.114));
  luma = clamp((luma - 0.5) * 1.32 + 0.52 + uExposure, 0.0, 1.0);

  float threshold = bayer4(cell);
  float ink = step(threshold, luma);

  vec3 paper = vec3(0.955, 0.945, 0.915);
  vec3 darkInk = vec3(0.11, 0.11, 0.12);
  float paperGrain = (hash12(cell * 1.3) - 0.5) * 0.035;
  return mix(darkInk, paper, ink) + paperGrain;
}

vec3 applyDisposableFilm(vec2 uv) {
  vec3 rgb = texture2D(uTexture, sampleUv(uv)).rgb;
  rgb = clamp(rgb + uExposure * 0.6, 0.0, 1.0);

  vec3 col;
  col.r = pow(rgb.r, 0.92) * 1.06 + 0.03;
  col.g = pow(rgb.g, 0.98) * 1.02 + 0.02;
  col.b = pow(rgb.b, 1.08) * 0.90 + 0.035;

  col = mix(col, col * col * (3.0 - 2.0 * col), 0.35);

  float grain = (hash12(uv * uResolution * 0.45 + vec2(uTime * 17.0, uTime * 31.0)) - 0.5) * 0.085;
  col += grain;

  vec2 centered = uv - 0.5;
  float dist = length(centered);
  float vignette = smoothstep(0.86, 0.28, dist);
  col *= mix(0.62, 1.0, vignette);

  float leak = smoothstep(0.18, 0.0, uv.x) * 0.11;
  col += vec3(leak, leak * 0.42, leak * 0.08);
  return clamp(col, 0.0, 1.0);
}

vec3 applyDotGb(vec2 uv) {
  float cols = 144.0;
  float aspect = max(uResolution.y, 1.0) / max(uResolution.x, 1.0);
  vec2 grid = vec2(cols, cols * aspect);
  vec2 cell = floor(uv * grid);
  vec2 snappedUv = (cell + 0.5) / grid;

  vec3 rgb = texture2D(uTexture, sampleUv(snappedUv)).rgb;
  float luma = dot(rgb, vec3(0.299, 0.587, 0.114));
  luma = clamp((luma - 0.5) * 1.25 + 0.5 + uExposure, 0.0, 1.0);

  float d = (bayer4(cell) - 0.5) * 0.28;
  float q = floor(clamp(luma + d, 0.0, 0.999) * 4.0);

  vec3 c0 = vec3(0.059, 0.220, 0.059);
  vec3 c1 = vec3(0.188, 0.384, 0.188);
  vec3 c2 = vec3(0.545, 0.675, 0.059);
  vec3 c3 = vec3(0.608, 0.737, 0.059);

  vec3 outCol = c3;
  if (q < 0.5) outCol = c0;
  else if (q < 1.5) outCol = c1;
  else if (q < 2.5) outCol = c2;

  vec2 fracCell = fract(uv * grid);
  float lcdGrid = step(0.09, fracCell.x) * step(0.09, fracCell.y);
  outCol *= mix(0.90, 1.0, lcdGrid);
  return outCol;
}

vec3 applyFeature00s(vec2 uv) {
  float cols = 220.0;
  float aspect = max(uResolution.y, 1.0) / max(uResolution.x, 1.0);
  vec2 grid = vec2(cols, cols * aspect);
  vec2 snappedUv = (floor(uv * grid) + 0.5) / grid;

  float shift = 1.6 / cols;
  float r = texture2D(uTexture, sampleUv(snappedUv + vec2(shift, 0.0))).r;
  float g = texture2D(uTexture, sampleUv(snappedUv)).g;
  float b = texture2D(uTexture, sampleUv(snappedUv - vec2(shift, 0.0))).b;
  vec3 col = clamp(vec3(r, g, b) + uExposure * 0.5, 0.0, 1.0);

  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, 0.78);
  col *= vec3(0.91, 1.01, 1.07);

  col = floor(col * 28.0 + 0.5) / 28.0;
  float noise = (hash12(snappedUv * 310.0 + vec2(uTime * 11.0, uTime * 23.0)) - 0.5) * 0.09;
  col += noise;

  float scan = 0.96 + 0.04 * sin(uv.y * uResolution.y * 1.1);
  return clamp(col * scan, 0.0, 1.0);
}

void main() {
  vec2 uv = clamp(vTexCoord, 0.0, 1.0);
  vec3 color;
  if (uMode == 0) color = applyReceipt(uv);
  else if (uMode == 1) color = applyDisposableFilm(uv);
  else if (uMode == 2) color = applyDotGb(uv);
  else color = applyFeature00s(uv);
  gl_FragColor = vec4(color, 1.0);
}
`;class fe{gl;program;texture;locs;constructor(o){const e=o.getContext("webgl",{preserveDrawingBuffer:!0});if(!e)throw new Error("WebGL을 지원하지 않는 브라우저입니다.");this.gl=e;const n=this.compile(e.VERTEX_SHADER,ue),a=this.compile(e.FRAGMENT_SHADER,me),r=e.createProgram();if(e.attachShader(r,n),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(r)||"Shader link failed");this.program=r,e.useProgram(r);const s=new Float32Array([-1,-1,0,1,1,-1,1,1,-1,1,0,0,1,1,1,0]),T=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW);const p=e.getAttribLocation(r,"aPosition"),v=e.getAttribLocation(r,"aTexCoord");e.enableVertexAttribArray(p),e.vertexAttribPointer(p,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(v),e.vertexAttribPointer(v,2,e.FLOAT,!1,16,8);const h=e.createTexture();e.bindTexture(e.TEXTURE_2D,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),this.texture=h,this.locs={uMode:e.getUniformLocation(r,"uMode"),uResolution:e.getUniformLocation(r,"uResolution"),uTime:e.getUniformLocation(r,"uTime"),uExposure:e.getUniformLocation(r,"uExposure"),uMirror:e.getUniformLocation(r,"uMirror"),uUvScale:e.getUniformLocation(r,"uUvScale"),uUvOffset:e.getUniformLocation(r,"uUvOffset")}}compile(o,e){const n=this.gl.createShader(o);if(this.gl.shaderSource(n,e),this.gl.compileShader(n),!this.gl.getShaderParameter(n,this.gl.COMPILE_STATUS))throw new Error(this.gl.getShaderInfoLog(n)||"Shader compile failed");return n}render(o,e,n,a,r,s,T,p=0,v=0,h=1){const i=this.gl,B=i.canvas.width,D=i.canvas.height;i.viewport(0,0,B,D),i.useProgram(this.program),i.bindTexture(i.TEXTURE_2D,this.texture),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,o);const P=e/Math.max(1,n),_=B/Math.max(1,D);let w=1,R=1;P>_?w=_/P:R=P/_;const q=Math.max(1,Math.min(3,h));w/=q,R/=q;const ce=Math.max(0,1-w),se=Math.max(0,1-R),le=ce*(.5+Math.max(-1,Math.min(1,p))*.5),de=se*(.5+Math.max(-1,Math.min(1,v))*.5);i.uniform1i(this.locs.uMode,a),i.uniform2f(this.locs.uResolution,B,D),i.uniform1f(this.locs.uTime,T),i.uniform1f(this.locs.uExposure,r),i.uniform1f(this.locs.uMirror,s?1:0),i.uniform2f(this.locs.uUvScale,w,R),i.uniform2f(this.locs.uUvOffset,le,de),i.drawArrays(i.TRIANGLE_STRIP,0,4)}}const pe=document.querySelector(".dp-stage-wrap"),z=document.getElementById("dp-bezel"),d=document.getElementById("dp-video"),c=document.getElementById("dp-canvas"),W=document.getElementById("dp-pan-hint"),$=document.getElementById("dp-flash"),Z=document.getElementById("dp-empty"),k=document.getElementById("dp-err"),ve=document.getElementById("btn-start-cam"),he=document.getElementById("btn-flip"),V=document.getElementById("btn-stamp"),ge=document.getElementById("btn-shutter"),G=document.getElementById("btn-back-cam"),xe=document.getElementById("btn-reset-pan"),F=document.getElementById("photo-upload"),Y=document.getElementById("dp-ev"),Ee=document.getElementById("dp-ev-val"),U=document.getElementById("dp-zoom"),X=document.getElementById("dp-zoom-val"),O=document.getElementById("dp-thumb-link"),ye=document.getElementById("dp-thumb-img"),Te=document.getElementById("dp-thumb-placeholder"),J=document.getElementById("dp-right-spacer"),H=Array.from(document.querySelectorAll(".dp-skin")),j=Array.from(document.querySelectorAll(".dp-ratio")),K=new fe(c);let f=0,M="free",g=0,u=1,E=0,y=0,A=!0,b="user",x=null,m=null,l="none";function Q(){return l==="image"&&m?{w:m.naturalWidth||4,h:m.naturalHeight||3}:l==="camera"&&d.videoWidth>0?{w:d.videoWidth,h:d.videoHeight}:{w:3,h:4}}function be(){if(M==="1:1")return 1;if(M==="3:4")return 3/4;if(M==="4:3")return 4/3;const t=Q();return Math.max(.45,Math.min(2.2,t.w/Math.max(1,t.h)))}function L(){const t=pe.getBoundingClientRect(),o=Math.max(200,t.width-24),e=Math.max(200,t.height-12),n=be();let a=o,r=a/n;r>e&&(r=e,a=r*n),z.style.width=`${Math.round(a)}px`,z.style.height=`${Math.round(r)}px`;const s=Math.min(window.devicePixelRatio||1,2);c.width=Math.max(320,Math.round(a*s)),c.height=Math.max(320,Math.round(r*s)),S()}function S(){if(l==="none"){W.classList.add("hidden");return}const t=Q(),o=t.w/Math.max(1,t.h),e=c.width/Math.max(1,c.height),n=u>1.01||Math.abs(o-e)>.04;W.classList.toggle("hidden",!n)}window.addEventListener("resize",L);L();function C(){E=0,y=0,u=1,U.value="1",X.textContent="1.0x",S()}function Le(){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const o=new t,e=o.currentTime,n=o.createOscillator(),a=o.createGain();n.type="triangle",n.frequency.setValueAtTime(920,e),n.frequency.exponentialRampToValueAtTime(140,e+.045),a.gain.setValueAtTime(.22,e),a.gain.exponentialRampToValueAtTime(.001,e+.055),n.connect(a),a.connect(o.destination),n.start(e),n.stop(e+.06)}catch{}}function ee(){x&&(x.getTracks().forEach(t=>t.stop()),x=null)}async function I(){k.classList.add("hidden"),ee();try{if(!navigator.mediaDevices?.getUserMedia)throw new Error("이 브라우저는 카메라를 지원하지 않습니다.");try{x=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:b},width:{ideal:1280},height:{ideal:960}},audio:!1})}catch{x=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})}d.srcObject=x,await d.play(),m=null,l="camera",Z.classList.add("hidden"),G.classList.add("hidden"),J.classList.remove("hidden"),C(),L()}catch(t){k.textContent=(t instanceof Error?t.message:"카메라를 열 수 없습니다.")+" — '📁 사진 불러오기'로도 바로 변환할 수 있어요!",k.classList.remove("hidden")}}ve.addEventListener("click",()=>{I()});G.addEventListener("click",()=>{I()});xe.addEventListener("click",C);he.addEventListener("click",()=>{b=b==="user"?"environment":"user",l==="camera"&&I()});V.addEventListener("click",()=>{A=!A,V.classList.toggle("active",A)});H.forEach(t=>{t.addEventListener("click",()=>{H.forEach(o=>o.classList.remove("active")),t.classList.add("active"),f=Number(t.dataset.mode)||0})});j.forEach(t=>{t.addEventListener("click",()=>{j.forEach(o=>o.classList.remove("active")),t.classList.add("active"),M=t.dataset.ratio||"free",E=0,y=0,L()})});Y.addEventListener("input",()=>{g=Number(Y.value)||0,Ee.textContent=g>=0?`+${g.toFixed(1)}`:g.toFixed(1)});U.addEventListener("input",()=>{u=Number(U.value)||1,X.textContent=`${u.toFixed(1)}x`,S()});let N=!1,te=0,oe=0,re=0,ae=0;c.addEventListener("pointerdown",t=>{l!=="none"&&(N=!0,te=t.clientX,oe=t.clientY,re=E,ae=y,c.setPointerCapture(t.pointerId))});c.addEventListener("pointermove",t=>{if(!N)return;const o=c.getBoundingClientRect(),e=(t.clientX-te)/Math.max(1,o.width),n=(t.clientY-oe)/Math.max(1,o.height),a=l==="camera"&&b==="user"?1:-1;E=Math.max(-1,Math.min(1,re+e*2.4*a)),y=Math.max(-1,Math.min(1,ae-n*2.4))});const ne=()=>{N=!1};c.addEventListener("pointerup",ne);c.addEventListener("pointercancel",ne);c.addEventListener("dblclick",C);c.addEventListener("wheel",t=>{l!=="none"&&(t.preventDefault(),u=Math.max(1,Math.min(2.5,u-t.deltaY*.001)),U.value=u.toFixed(2),X.textContent=`${u.toFixed(1)}x`,S())},{passive:!1});F.addEventListener("change",()=>{const t=F.files?.[0];if(!t)return;const o=URL.createObjectURL(t),e=new Image;e.onload=()=>{ee(),m=e,l="image",Z.classList.add("hidden"),G.classList.remove("hidden"),J.classList.add("hidden"),C(),L(),URL.revokeObjectURL(o)},e.src=o,F.value=""});function we(){if(l==="none"){I();return}Le(),$.classList.add("pop"),requestAnimationFrame(()=>{requestAnimationFrame(()=>$.classList.remove("pop"))});const t=document.createElement("canvas");t.width=c.width,t.height=c.height;const o=t.getContext("2d");if(o.drawImage(c,0,0),A){const s=new Date,T=String(s.getFullYear()).slice(-2),p=String(s.getMonth()+1).padStart(2,"0"),v=String(s.getDate()).padStart(2,"0"),h=`'${T} ${p} ${v}`,i=Math.max(18,Math.round(Math.min(t.width,t.height)*.045));o.save(),o.font=`900 ${i}px 'Courier New', monospace`,o.textAlign="right",o.textBaseline="bottom",o.fillStyle=f===0?"#1c1917":f===2?"#0f380f":"#ff7b29",(f===1||f===3)&&(o.shadowColor="#ff4500",o.shadowBlur=10),o.fillText(h,t.width-i*.8,t.height-i*.7),o.restore()}const e=t.toDataURL("image/png"),a=`dotpocket-${["receipt","film","dot89","vga03"][f]}-${Date.now()}.png`;ye.src=e,O.href=e,O.download=a,O.classList.remove("hidden"),Te.classList.add("hidden");const r=document.createElement("a");r.href=e,r.download=a,r.click()}ge.addEventListener("click",we);function ie(t){const o=t*.001;l==="camera"&&d.readyState>=2&&d.videoWidth>0?K.render(d,d.videoWidth,d.videoHeight,f,g,b==="user",o,E,y,u):l==="image"&&m&&K.render(m,m.naturalWidth,m.naturalHeight,f,g,!1,o,E,y,u),requestAnimationFrame(ie)}requestAnimationFrame(ie);
