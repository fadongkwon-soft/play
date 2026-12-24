(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const q=`
attribute vec2 aPosition;
attribute vec2 aTexCoord;
varying vec2 vTexCoord;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
  vTexCoord = aTexCoord;
}
`,X=`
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
`;class V{gl;program;texture;locs;constructor(t){const e=t.getContext("webgl",{preserveDrawingBuffer:!0});if(!e)throw new Error("WebGL을 지원하지 않는 브라우저입니다.");this.gl=e;const n=this.compile(e.VERTEX_SHADER,q),i=this.compile(e.FRAGMENT_SHADER,X),o=e.createProgram();if(e.attachShader(o,n),e.attachShader(o,i),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o)||"Shader link failed");this.program=o,e.useProgram(o);const c=new Float32Array([-1,-1,0,1,1,-1,1,1,-1,1,0,0,1,1,1,0]),x=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,c,e.STATIC_DRAW);const a=e.getAttribLocation(o,"aPosition"),s=e.getAttribLocation(o,"aTexCoord");e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(s),e.vertexAttribPointer(s,2,e.FLOAT,!1,16,8);const l=e.createTexture();e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),this.texture=l,this.locs={uMode:e.getUniformLocation(o,"uMode"),uResolution:e.getUniformLocation(o,"uResolution"),uTime:e.getUniformLocation(o,"uTime"),uExposure:e.getUniformLocation(o,"uExposure"),uMirror:e.getUniformLocation(o,"uMirror"),uUvScale:e.getUniformLocation(o,"uUvScale"),uUvOffset:e.getUniformLocation(o,"uUvOffset")}}compile(t,e){const n=this.gl.createShader(t);if(this.gl.shaderSource(n,e),this.gl.compileShader(n),!this.gl.getShaderParameter(n,this.gl.COMPILE_STATUS))throw new Error(this.gl.getShaderInfoLog(n)||"Shader compile failed");return n}render(t,e,n,i,o,c,x){const a=this.gl,s=a.canvas.width,l=a.canvas.height;a.viewport(0,0,s,l),a.useProgram(this.program),a.bindTexture(a.TEXTURE_2D,this.texture),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t);const u=e/Math.max(1,n),b=s/Math.max(1,l);let R=1,L=1,S=0,I=0;u>b?(R=b/u,S=(1-R)*.5):(L=u/b,I=(1-L)*.5),a.uniform1i(this.locs.uMode,i),a.uniform2f(this.locs.uResolution,s,l),a.uniform1f(this.locs.uTime,x),a.uniform1f(this.locs.uExposure,o),a.uniform1f(this.locs.uMirror,c?1:0),a.uniform2f(this.locs.uUvScale,R,L),a.uniform2f(this.locs.uUvOffset,S,I),a.drawArrays(a.TRIANGLE_STRIP,0,4)}}const m=document.getElementById("dp-video"),f=document.getElementById("dp-canvas"),D=document.getElementById("dp-flash"),k=document.getElementById("dp-empty"),U=document.getElementById("dp-err"),W=document.getElementById("btn-start-cam"),$=document.getElementById("btn-flip"),M=document.getElementById("btn-stamp"),z=document.getElementById("btn-shutter"),C=document.getElementById("btn-back-cam"),w=document.getElementById("photo-upload"),_=document.getElementById("dp-ev"),H=document.getElementById("dp-ev-val"),A=document.getElementById("dp-thumb-link"),Y=document.getElementById("dp-thumb-img"),j=document.getElementById("dp-thumb-placeholder"),F=document.getElementById("dp-right-spacer"),P=Array.from(document.querySelectorAll(".dp-skin")),B=new V(f);let d=0,v=0,E=!0,T="user",g=null,p=null,h="none";function O(){const r=f.parentElement.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2);f.width=Math.max(320,Math.floor(r.width*t)),f.height=Math.max(320,Math.floor(r.height*t))}window.addEventListener("resize",O);O();function K(){try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;const t=new r,e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(920,e),n.frequency.exponentialRampToValueAtTime(140,e+.045),i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(.001,e+.055),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.06)}catch{}}function G(){g&&(g.getTracks().forEach(r=>r.stop()),g=null)}async function y(){U.classList.add("hidden"),G();try{if(!navigator.mediaDevices?.getUserMedia)throw new Error("이 브라우저는 카메라를 지원하지 않습니다.");try{g=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:T},width:{ideal:1280},height:{ideal:960}},audio:!1})}catch{g=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})}m.srcObject=g,await m.play(),p=null,h="camera",k.classList.add("hidden"),C.classList.add("hidden"),F.classList.remove("hidden")}catch(r){U.textContent=(r instanceof Error?r.message:"카메라를 열 수 없습니다.")+" — '📁 사진 불러오기'로도 바로 변환할 수 있어요!",U.classList.remove("hidden")}}W.addEventListener("click",()=>{y()});C.addEventListener("click",()=>{y()});$.addEventListener("click",()=>{T=T==="user"?"environment":"user",h==="camera"&&y()});M.addEventListener("click",()=>{E=!E,M.classList.toggle("active",E)});P.forEach(r=>{r.addEventListener("click",()=>{P.forEach(t=>t.classList.remove("active")),r.classList.add("active"),d=Number(r.dataset.mode)||0})});_.addEventListener("input",()=>{v=Number(_.value)||0,H.textContent=v>=0?`+${v.toFixed(1)}`:v.toFixed(1)});w.addEventListener("change",()=>{const r=w.files?.[0];if(!r)return;const t=URL.createObjectURL(r),e=new Image;e.onload=()=>{G(),p=e,h="image",k.classList.add("hidden"),C.classList.remove("hidden"),F.classList.add("hidden"),URL.revokeObjectURL(t)},e.src=t,w.value=""});function J(){if(h==="none"){y();return}K(),D.classList.add("pop"),requestAnimationFrame(()=>{requestAnimationFrame(()=>D.classList.remove("pop"))});const r=document.createElement("canvas");r.width=f.width,r.height=f.height;const t=r.getContext("2d");if(t.drawImage(f,0,0),E){const c=new Date,x=String(c.getFullYear()).slice(-2),a=String(c.getMonth()+1).padStart(2,"0"),s=String(c.getDate()).padStart(2,"0"),l=`'${x} ${a} ${s}`,u=Math.max(18,Math.round(r.width*.042));t.save(),t.font=`900 ${u}px 'Courier New', monospace`,t.textAlign="right",t.textBaseline="bottom",t.fillStyle=d===0?"#1c1917":d===2?"#0f380f":"#ff7b29",(d===1||d===3)&&(t.shadowColor="#ff4500",t.shadowBlur=10),t.fillText(l,r.width-u*.8,r.height-u*.7),t.restore()}const e=r.toDataURL("image/png"),i=`dotpocket-${["receipt","film","dot89","vga03"][d]}-${Date.now()}.png`;Y.src=e,A.href=e,A.download=i,A.classList.remove("hidden"),j.classList.add("hidden");const o=document.createElement("a");o.href=e,o.download=i,o.click()}z.addEventListener("click",J);function N(r){const t=r*.001;h==="camera"&&m.readyState>=2&&m.videoWidth>0?B.render(m,m.videoWidth,m.videoHeight,d,v,T==="user",t):h==="image"&&p&&B.render(p,p.naturalWidth,p.naturalHeight,d,v,!1,t),requestAnimationFrame(N)}requestAnimationFrame(N);
