(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();function lf(i,e){return{get(){try{const t=localStorage.getItem(i);return t===null?e:JSON.parse(t)}catch{return e}},set(t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}},update(t){const n=t(this.get());return this.set(n),n}}}let Is=null;function vu(){if(!Is){const i=typeof AudioContext<"u"?AudioContext:window.webkitAudioContext;if(!i)return null;Is=new i}return Is.state==="suspended"&&Is.resume(),Is}typeof document<"u"&&document.addEventListener("pointerdown",()=>{vu()},{once:!0,capture:!0});let _u=null;function cf(i){_u=i}function df(){return _u}const Ca={ko:{title:"일시정지",body:"게임이 멈췄어요. 준비되면 이어서 하세요.",resume:"계속하기",quit:"처음으로",aria:"일시정지"},en:{title:"Paused",body:"The game is on hold. Resume when you are ready.",resume:"Resume",quit:"Home",aria:"Pause"},ja:{title:"一時停止",body:"ゲームを止めました。準備ができたら再開してください。",resume:"再開する",quit:"ホームへ",aria:"一時停止"},zh:{title:"已暂停",body:"游戏已暂停，准备好后继续。",resume:"继续",quit:"回到首页",aria:"暂停"},es:{title:"En pausa",body:"El juego está detenido. Sigue cuando quieras.",resume:"Continuar",quit:"Inicio",aria:"Pausa"},pt:{title:"Pausado",body:"O jogo está parado. Continue quando quiser.",resume:"Continuar",quit:"Início",aria:"Pausar"},de:{title:"Pausiert",body:"Das Spiel steht still. Mach weiter, wenn du bereit bist.",resume:"Weiter",quit:"Startseite",aria:"Pause"},fr:{title:"En pause",body:"Le jeu est arrêté. Reprends quand tu veux.",resume:"Reprendre",quit:"Accueil",aria:"Pause"},it:{title:"In pausa",body:"Il gioco è fermo. Riprendi quando vuoi.",resume:"Riprendi",quit:"Home",aria:"Pausa"}};function uf(){const e=(new URLSearchParams(location.search).get("lang")||navigator.language||"en").toLowerCase().split("-")[0]??"en";return e in Ca?e:"en"}function hf(i){const e=Ca[uf()]??Ca.en;let t=!1,n=null;const s=document.createElement("button");s.type="button",s.className=`${i.quitBtn.className} hud-pause`,s.id="btn-pause",s.setAttribute("aria-label",e.aria),s.innerHTML="<i></i><i></i>",i.quitBtn.insertAdjacentElement("afterend",s);try{const f=getComputedStyle(i.quitBtn);if(f.position==="absolute"||f.position==="fixed"){const d=parseFloat(f.width)||36;s.style.position=f.position,s.style.top=f.top,s.style.zIndex=f.zIndex==="auto"?"6":f.zIndex,s.style.marginLeft="0",f.left!=="auto"?s.style.left=`calc(${f.left} + ${d+8}px)`:f.right!=="auto"&&(s.style.right=`calc(${f.right} + ${d+8}px)`)}else{const d=i.quitBtn.parentElement;d&&getComputedStyle(d).justifyContent==="space-between"&&(s.style.marginRight="auto")}}catch{}const o=document.createElement("div");o.className="pause-overlay",o.hidden=!0,o.innerHTML='<div class="pause-card"><h3></h3><p class="dim"></p><button class="btn" type="button"></button><button class="btn secondary" type="button"></button></div>';const[r,a]=o.querySelectorAll("button");o.querySelector("h3").textContent=e.title,o.querySelector("p").textContent=e.body,r.textContent=e.resume,a.textContent=e.quit,document.body.appendChild(o);function l(){t||!i.canPause()||(t=!0,i.onPause(),o.hidden=!1,n=lo(()=>c()))}function c(){t&&(t=!1,o.hidden=!0,n?.(),n=null,i.onResume())}s.addEventListener("click",f=>{f.stopPropagation(),l()});let u=!1;return cf({hold(){return u||t||!i.canPause()?!1:(u=!0,i.onPause(),!0)},release(){u&&(u=!1,i.onResume())},drop(){u=!1}}),o.addEventListener("click",f=>{f.target===o&&c()}),r.addEventListener("click",()=>c()),a.addEventListener("click",()=>{t=!1,o.hidden=!0,n?.(),n=null,i.onQuit()}),{get paused(){return t},open:l,close:c}}const Nr={ko:{title:"🏆 온라인 랭킹",day:"오늘",week:"이번 주",all:"전체",loading:"순위를 불러오는 중...",empty:"아직 등록된 기록이 없어요. 첫 기록의 주인공이 되어보세요!",offline:"현재 오프라인이거나 랭킹 서버에 연결할 수 없어요.",localFallback:"내 기기 기록",myRank:(i,e,t)=>`내 순위 ${i}위 / ${e}명 (상위 ${t}%)`,noMyRank:"아직 이 기간에 내 기록이 없어요",editNick:"닉네임 변경",saveNick:"저장",cancel:"취소",nickPlaceholder:"2~12자 한글/영문/숫자",nickErrLength:"닉네임은 2~12자로 입력해 주세요.",nickErrChars:"한글·영문·숫자·공백·_ - . 만 사용할 수 있어요.",nickErrBanned:"사용할 수 없는 단어가 포함되어 있어요.",nickErrGeneric:"닉네임을 저장하지 못했어요.",close:"닫기",meTag:"나"},en:{title:"🏆 Online Ranking",day:"Today",week:"This week",all:"All time",loading:"Loading ranking...",empty:"No scores yet. Be the first on the board!",offline:"Offline or unable to reach the ranking server.",localFallback:"Local records",myRank:(i,e,t)=>`My rank #${i} / ${e} (Top ${t}%)`,noMyRank:"No score recorded in this period yet",editNick:"Edit name",saveNick:"Save",cancel:"Cancel",nickPlaceholder:"2-12 chars",nickErrLength:"Name must be 2–12 characters.",nickErrChars:"Letters, numbers, spaces, _ - . only.",nickErrBanned:"That name is not allowed.",nickErrGeneric:"Could not save nickname.",close:"Close",meTag:"ME"}};function ff(i){try{const e=new URLSearchParams(location.search).get("lang"),t=(i||e||navigator.language||"ko").toLowerCase().split("-")[0]??"ko";return Nr[t]??Nr.en}catch{return Nr.ko}}function Kt(i){return i.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function hc(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}function pf(i){const e=ff(i.lang),t=i.boards;if(!t.length)return()=>{};let n=t.find(C=>C.boardId===i.initialBoardId)??t[0],s=i.initialPeriod??"all",o=0;const r=document.getElementById("app")??document.body,a=document.createElement("div");a.className="mini-sheet mini-lb-sheet",a.innerHTML=`
    <div class="mini-sheet-body mini-lb-body">
      <div class="mini-lb-head">
        <h3 class="mini-lb-title"></h3>
        <button type="button" class="mini-lb-x" aria-label="${Kt(e.close)}">✕</button>
      </div>
      <div class="mini-lb-modes" hidden></div>
      <div class="mini-lb-periods">
        <button type="button" class="mini-lb-ptab" data-p="day">${Kt(e.day)}</button>
        <button type="button" class="mini-lb-ptab" data-p="week">${Kt(e.week)}</button>
        <button type="button" class="mini-lb-ptab" data-p="all">${Kt(e.all)}</button>
      </div>
      <div class="mini-lb-status dim"></div>
      <ol class="mini-lb-list"></ol>
      <div class="mini-lb-me"></div>
      <div class="mini-lb-nick-row" hidden>
        <span class="mini-lb-nick-cur"></span>
        <button type="button" class="mini-lb-nick-btn">${Kt(e.editNick)}</button>
      </div>
      <form class="mini-lb-nick-form" hidden>
        <input type="text" class="mini-lb-nick-input" maxlength="12" placeholder="${Kt(e.nickPlaceholder)}" />
        <button type="submit" class="mini-lb-nick-save">${Kt(e.saveNick)}</button>
        <button type="button" class="mini-lb-nick-cancel">${Kt(e.cancel)}</button>
      </form>
      <p class="mini-lb-nick-err" hidden></p>
      <div class="mini-lb-foot">
        <button type="button" class="btn secondary mini-lb-native" hidden></button>
        <button type="button" class="btn secondary mini-lb-close">${Kt(e.close)}</button>
      </div>
    </div>
  `;const l=a.querySelector(".mini-lb-title"),c=a.querySelector(".mini-lb-modes"),u=Array.from(a.querySelectorAll(".mini-lb-ptab")),f=a.querySelector(".mini-lb-status"),d=a.querySelector(".mini-lb-list"),h=a.querySelector(".mini-lb-me"),p=a.querySelector(".mini-lb-nick-row"),v=a.querySelector(".mini-lb-nick-cur"),g=a.querySelector(".mini-lb-nick-btn"),m=a.querySelector(".mini-lb-nick-form"),x=a.querySelector(".mini-lb-nick-input"),T=a.querySelector(".mini-lb-nick-cancel"),y=a.querySelector(".mini-lb-nick-err"),b=a.querySelector(".mini-lb-native");l.textContent=i.title??e.title,i.nativeButton&&(b.hidden=!1,b.textContent=i.nativeButton.label,b.addEventListener("click",()=>{N(),i.nativeButton.onClick()}));const S=[];if(t.length>1){c.hidden=!1;for(const C of t){const D=document.createElement("button");D.type="button",D.className="mini-lb-chip",D.textContent=C.label,D.addEventListener("click",()=>{n.boardId!==C.boardId&&(n=C,_(),R())}),c.appendChild(D),S.push({board:C,el:D})}}for(const C of u)C.addEventListener("click",()=>{const D=C.dataset.p;s!==D&&(s=D,_(),R())});function _(){for(const C of S)C.el.classList.toggle("on",C.board.boardId===n.boardId);for(const C of u)C.classList.toggle("on",C.dataset.p===s)}function w(){if(i.kids){p.hidden=!0,m.hidden=!0;return}const C=i.client.getProfile();p.hidden=!1,v.textContent=C.nickname}g.addEventListener("click",()=>{const C=i.client.getProfile();x.value=C.nickname,y.hidden=!0,p.hidden=!0,m.hidden=!1,x.focus()}),T.addEventListener("click",()=>{m.hidden=!0,y.hidden=!0,w()}),m.addEventListener("submit",async C=>{C.preventDefault(),y.hidden=!0;const D=await i.client.setNickname(x.value,{kids:i.kids});if(!D.ok){y.textContent=D.error==="NICKNAME_LENGTH"?e.nickErrLength:D.error==="NICKNAME_CHARS"?e.nickErrChars:D.error==="NICKNAME_BANNED"?e.nickErrBanned:e.nickErrGeneric,y.hidden=!1;return}m.hidden=!0,w(),R(!0)});function P(C){return n.formatScore?n.formatScore(C):String(C)}async function R(C=!1){const D=++o;f.hidden=!1,f.textContent=e.loading,d.innerHTML="",h.textContent="";const k=await i.client.getBoard(n.boardId,{period:s,dir:n.dir,limit:30,fresh:C,kids:i.kids});if(D!==o)return;const z=i.client.getProfile().playerId;if(!k){const H=n.localScores?.(s)??[];H.length>0?(f.textContent=`${e.offline} (${e.localFallback})`,d.innerHTML=H.slice(0,10).map((O,V)=>`<li class="mini-lb-row"><span class="mini-lb-rk">${hc(V+1)}</span><span class="mini-lb-nm">${Kt(e.localFallback)}</span><span class="mini-lb-sc">${Kt(P(O))}</span></li>`).join("")):f.textContent=e.offline,h.textContent="";return}if(k.entries.length===0){f.textContent=e.empty,h.textContent=e.noMyRank;return}f.hidden=!0,d.innerHTML=k.entries.map(H=>{const O=H.playerId===z,V=O?` <em class="mini-lb-tag">${Kt(e.meTag)}</em>`:"";return`<li class="mini-lb-row${O?" is-me":""}"><span class="mini-lb-rk">${hc(H.rank)}</span><span class="mini-lb-nm">${Kt(H.nickname)}${V}</span><span class="mini-lb-sc">${Kt(P(H.score))}</span></li>`}).join(""),k.me?h.textContent=`${e.myRank(k.me.rank,k.me.total,k.me.percentile)} · ${P(k.me.score)}`:h.textContent=e.noMyRank}let I=!1;const F=lo(()=>N());function N(){I||(I=!0,F(),a.remove())}return a.querySelector(".mini-lb-x")?.addEventListener("click",N),a.querySelector(".mini-lb-close")?.addEventListener("click",N),a.addEventListener("click",C=>{C.target===a&&N()}),r.appendChild(a),_(),w(),R(),N}function re(i){const e=document.querySelector(i);if(!e)throw new Error(`element not found: ${i}`);return e}function mf(i=15){navigator.userActivation&&!navigator.userActivation.hasBeenActive||navigator.vibrate?.(i)}function Pl(i){document.querySelectorAll(".screen").forEach(e=>{e.classList.toggle("active",e.dataset.screen===i)}),document.body.classList.toggle("on-game",i==="game"),Qs();try{window.dispatchEvent(new CustomEvent("mini:screen",{detail:i}))}catch{}}const xu=()=>typeof window<"u"&&!!window.TossAdsBridge;let Ll=!1;const ps=[];let sr=(()=>{try{return!!history.state?.miniBack}catch{return!1}})();function Qs(){if(!(!xu()||sr)){if(!ps.length){if(!Ll)return;const i=document.querySelector(".screen.active");if(!i||i.dataset.screen==="home")return}try{history.pushState({miniBack:1},""),sr=!0}catch{}}}typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("popstate",()=>{if(!xu())return;const i=sr;sr=!1;const e=ps.pop();if(e){try{e()}catch{}Qs();return}if(!Ll)return;let t=!1;try{t=window.__miniBack?.()??!1}catch{t=!1}if(t){Qs();return}i&&history.back()});function gf(){try{const i=window.__HUB__;if(!i?.home||!window.MiniBridge)return!1;const e=i.home;let t=0;try{const r=Number(history.state?.__hubD);Number.isFinite(r)&&r>0&&(t=Math.floor(r))}catch{t=0}let n=!1;const s=()=>{n=!0};window.addEventListener("pagehide",s,{once:!0});const o=()=>{if(window.removeEventListener("pagehide",s),!(n||document.visibilityState==="hidden"))try{location.replace(new URL(e,location.href).href)}catch{location.replace(e)}};return history.length<2?(o(),!0):(history.go(-(t+1)),window.setTimeout(o,800),!0)}catch{return!1}}function vf(i){Ll=!0,Qs(),window.__miniBack=()=>{const e=ps.pop();if(e){try{e()}catch{}return!0}const t=document.querySelector(".screen.active");return!t||t.dataset.screen==="home"?gf():Sr?.()?(yu().then(n=>{n&&i()}),!0):(i(),!0)}}const Ra={ko:{title:"게임을 그만두고 나갈까요?",body:"진행 중인 판의 기록은 저장되지 않아요.",ok:"나가기",cancel:"계속하기"},en:{title:"Quit this game?",body:"Progress in the current round will be lost.",ok:"Quit",cancel:"Keep playing"},ja:{title:"ゲームをやめますか？",body:"進行中のラウンドの記録は保存されません。",ok:"やめる",cancel:"続ける"},zh:{title:"要退出本局吗？",body:"当前这一局的进度不会保存。",ok:"退出",cancel:"继续游戏"},es:{title:"¿Salir de la partida?",body:"Se perderá el progreso de esta ronda.",ok:"Salir",cancel:"Seguir jugando"},pt:{title:"Sair da partida?",body:"O progresso desta rodada será perdido.",ok:"Sair",cancel:"Continuar"},de:{title:"Spiel beenden?",body:"Der Fortschritt dieser Runde geht verloren.",ok:"Beenden",cancel:"Weiterspielen"},fr:{title:"Quitter la partie ?",body:"La progression de cette manche sera perdue.",ok:"Quitter",cancel:"Continuer"},it:{title:"Uscire dalla partita?",body:"I progressi di questo round andranno persi.",ok:"Esci",cancel:"Continua"}};function _f(){try{const e=(new URLSearchParams(location.search).get("lang")||navigator.language||"en").toLowerCase().split("-")[0]??"en";return e in Ra?e:"en"}catch{return"en"}}function xf(){return window.__HUB__?.tossNongame?!1:document.querySelector(".screen.active")?.dataset.screen==="game"}let Sr=xf,Dr=!1;function yf(i){Sr=i}let bf=null;function yu(){if(!Sr?.())return Promise.resolve(!0);if(Dr)return Promise.resolve(!1);Dr=!0;const i=Ra[_f()]??Ra.en,e=df(),t=e?.hold()??!1;let n=i.body;try{n=bf?.()??i.body}catch{}return Sf({title:i.title,body:n,confirmLabel:i.ok,cancelLabel:i.cancel}).then(s=>(t&&(s?e.drop():e.release()),s)).finally(()=>{Dr=!1})}const wf="#btn-quit, .hud-quit, .quit-btn";typeof document<"u"&&document.addEventListener("click",i=>{const e=i.target?.closest(wf);!e||e.classList.contains("hud-pause")||e.id==="btn-pause"||e.dataset.leaveOk==="1"||!Sr?.()||(i.preventDefault(),i.stopImmediatePropagation(),yu().then(t=>{if(t){e.dataset.leaveOk="1";try{e.click()}finally{delete e.dataset.leaveOk}}}))},!0);function lo(i){ps.push(i),Qs();let e=!1;return()=>{if(e)return;e=!0;const t=ps.lastIndexOf(i);t>=0&&ps.splice(t,1)}}function Sf(i){return new Promise(e=>{const t=document.getElementById("app")??document.body,n=document.createElement("div");n.className="mini-sheet",n.innerHTML=`
      <div class="mini-sheet-body">
        <h3></h3>
        <p class="confirm-body dim"></p>
        <button type="button" class="btn danger confirm-ok"></button>
        <button type="button" class="btn secondary confirm-cancel"></button>
      </div>`,n.querySelector("h3").textContent=i.title;const s=n.querySelector(".confirm-body");s.textContent=i.body??"",s.hidden=!i.body,n.querySelector(".confirm-ok").textContent=i.confirmLabel,n.querySelector(".confirm-cancel").textContent=i.cancelLabel,t.appendChild(n);let o=!1;const r=lo(()=>a(!1));function a(l){o||(o=!0,r(),n.remove(),e(l))}n.querySelector(".confirm-ok")?.addEventListener("click",()=>a(!0)),n.querySelector(".confirm-cancel")?.addEventListener("click",()=>a(!1)),n.addEventListener("click",l=>{l.target===n&&a(!1)})})}const Mf=1/0,Ef=1/0;function or(i){const e=new Date(i);return`${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}`}function Tf(i={}){const e=i.rewardedMax??Mf,t=i.interstitialMax??Ef,n=i.storageKey??"mini.adcap",s=i.now??(()=>Date.now()),o=i.storage??(typeof localStorage<"u"?localStorage:void 0);let r=null;const a=()=>{const f=or(s());let d=r;if(!d&&o)try{const h=o.getItem(n);if(h){const p=JSON.parse(h);typeof p.d=="string"&&(d={d:p.d,i:Number(p.i)||0,r:Number(p.r)||0})}}catch{}return(!d||d.d!==f)&&(d={d:f,i:0,r:0}),r=d,d},l=f=>{r=f;try{o?.setItem(n,JSON.stringify(f))}catch{}},c=f=>f==="rewarded"?e:t,u=(f,d)=>d==="rewarded"?f.r:f.i;return{allow(f){return u(a(),f)<c(f)},note(f){const d=a();l(f==="rewarded"?{...d,r:d.r+1}:{...d,i:d.i+1})},left(f){return Math.max(0,c(f)-u(a(),f))}}}function fc(i,e=Tf()){return{async showInterstitial(){if(!e.allow("interstitial")){console.info("[ads] interstitial skipped — daily cap");return}e.note("interstitial"),await i.showInterstitial()},async showRewarded(){if(!e.allow("rewarded"))return console.info("[ads] rewarded skipped — daily cap -> unavailable"),"unavailable";const t=await i.showRewarded();return t!=="unavailable"&&e.note("rewarded"),t}}}function co(i){const t=(new URLSearchParams(location.search).get("lang")||navigator.language||"en").toLowerCase().split("-")[0]??"en";return t in i?t:"en"}const Af=30,Cf=1200,Rf="mini.adlimit";function Pf(i={}){const e=i.max??Af,t=i.storageKey??Rf,n=i.now??(()=>Date.now()),s=i.storage??(typeof localStorage<"u"?localStorage:void 0),o=i.ui??If(),r=i.schedule??((d,h)=>{setTimeout(d,h)});let a=null,l=!1;const c=()=>{const d=or(n());let h=null,p=!1;if(s&&!l)try{const v=s.getItem(t);if(p=!0,v){const g=JSON.parse(v);g.d===d&&(h={d,n:Number(g.n)||0})}}catch{}return!h&&!p&&a&&a.d===d&&(h=a),h||(h={d,n:0}),a=h,h},u=d=>{a=d;try{s?.setItem(t,JSON.stringify(d))}catch{l=!0}},f={max:e,count:()=>c().n,reached:()=>c().n>=e,noteShown(){const d=c(),h=d.n+1;u({d:d.d,n:h});try{o.toast(Math.min(h,e),e)}catch{}h>=e&&r(()=>f.blockIfReached(),Cf)},blockIfReached(){if(!f.reached())return!1;try{o.block(e)}catch{}return!0}};return f}function pc(i,e){return{async showInterstitial(){if(e.reached()){console.info("[ads] interstitial skipped — daily limit (ad-free until midnight)"),e.blockIfReached();return}await i.showInterstitial()},async showRewarded(){return e.reached()?(console.info("[ads] rewarded skipped — daily limit -> unavailable (ad-free until midnight)"),e.blockIfReached(),"unavailable"):i.showRewarded()}}}function mc(i,e){return i==="android"||i==="toss"?Pf(e):null}const _o={ko:{toast:(i,e)=>`오늘 광고 ${i}/${e}`,reached:i=>`오늘 광고 ${i}회 완료! 자정까지 광고 없이 즐겨요`},en:{toast:(i,e)=>`Ads today ${i}/${e}`,reached:i=>`${i} ads done! Enjoy ad-free until midnight`},ja:{toast:(i,e)=>`今日の広告 ${i}/${e}`,reached:i=>`今日の広告${i}回完了！0時まで広告なしで遊べます`},zh:{toast:(i,e)=>`今日广告 ${i}/${e}`,reached:i=>`今日 ${i} 次广告已完成！午夜前免广告畅玩`},es:{toast:(i,e)=>`Anuncios de hoy ${i}/${e}`,reached:i=>`¡${i} anuncios listos! Juega sin anuncios hasta medianoche`},pt:{toast:(i,e)=>`Anúncios hoje ${i}/${e}`,reached:i=>`${i} anúncios concluídos! Jogue sem anúncios até meia-noite`},de:{toast:(i,e)=>`Werbung heute ${i}/${e}`,reached:i=>`${i} Werbungen geschafft! Werbefrei bis Mitternacht`},fr:{toast:(i,e)=>`Pubs aujourd'hui ${i}/${e}`,reached:i=>`${i} pubs vues ! Profitez sans pub jusqu'à minuit`},it:{toast:(i,e)=>`Annunci oggi ${i}/${e}`,reached:i=>`${i} annunci completati! Gioca senza pubblicità fino a mezzanotte`}},gc=()=>{try{return _o[co(_o)]??_o.en}catch{return _o.en}};let Lf=null;function If(){return Lf??=Nf(()=>Date.now())}function vc(i){try{if(typeof window<"u"){const e=window.MiniBridge;e&&typeof e.setAdsBlocked=="function"&&e.setAdsBlocked(i);const t=window.TossAdsBridge;t&&typeof t.setAdsBlocked=="function"&&t.setAdsBlocked(i)}}catch{}try{if(typeof document>"u")return;const e=document.getElementById?.("toss-banner-host");if(e){e.style.display=i?"none":"";const t=i?"0px":`${e.offsetHeight||0}px`;document.documentElement?.style?.setProperty("--banner-h",t),document.body?.style&&(document.body.style.paddingBottom=t)}else i&&(document.documentElement?.style?.setProperty("--banner-h","0px"),document.body?.style&&(document.body.style.paddingBottom="0px"))}catch{}}function Nf(i){let e=null,t=0,n=!1;return{toast(s,o){if(typeof document>"u"||!document.body)return;e||(e=document.createElement("div"),e.className="mini-adlimit-toast",e.setAttribute("role","status"),e.style.cssText=["position:fixed","left:50%","transform:translateX(-50%)","bottom:calc(24px + var(--banner-h, 0px) + env(safe-area-inset-bottom, 0px))","z-index:2147483000","max-width:88vw","padding:8px 16px","border-radius:999px","background:rgba(20,22,30,0.9)","color:#fff","font:600 13.5px/1.35 system-ui,sans-serif","text-align:center","pointer-events:none","white-space:normal"].join(";"),document.body.append(e));const r=s>=o;e.textContent=r?gc().reached(o):gc().toast(s,o),e.style.display="",clearTimeout(t),t=window.setTimeout(()=>{e&&(e.style.display="none")},r?3800:2200)},block(s){if(n||typeof document>"u")return;n=!0;const o=or(i());vc(!0);const r=()=>{or(i())!==o&&(clearInterval(a),document.removeEventListener("visibilitychange",r),n=!1,vc(!1))},a=window.setInterval(r,3e4);document.addEventListener("visibilitychange",r)}}}const _c=i=>String(i).padStart(2,"0");function Df(i){return`${i.getFullYear()}-${_c(i.getMonth()+1)}-${_c(i.getDate())}`}const kf="부정 참여 시 지급되지 않고, 프로모션은 사전 고지 없이 끝날 수 있어요.";function Ff(i){const e=`${i.storageKey}.promo.v2`,t=()=>m()?`${e}.test.${l().code}`:e,n=i.marker??"promo",s=i.period??"once",o=i.now??(()=>new Date),r=()=>{if(i.storage!==void 0)return i.storage;try{return typeof localStorage>"u"?null:localStorage}catch{return null}},a=()=>{try{return i.initialUrl?i.initialUrl():typeof window>"u"?"":window.TossAdsBridge?.initialUrl?.()??""}catch{return""}},l=()=>{const b=typeof window<"u"&&!!window.__HUB__&&!i.hubShared,S=i.config?i.config():typeof window>"u"||b?void 0:window.__tossPromotion;return{code:(S?.code??"").trim(),amount:Number(S?.amount)||0}},c=()=>{if(i.grant!==void 0)return i.grant;if(typeof window>"u")return null;const b=window.TossAdsBridge;return typeof b?.grantPromotionReward=="function"?(S,_)=>b.grantPromotionReward(S,_):null},u=()=>s==="once"?"once":s==="daily"?Df(o()):s();let f=!1,d=!1,h=null;const p=()=>{const{code:b,amount:S}=l();return!d&&b.length>0&&S>0&&c()!==null},v=()=>{try{return r()?.getItem(t())===u()}catch{return!1}},g=b=>{try{r()?.setItem(t(),b)}catch{}},m=()=>/[?&]_deploymentId=/.test(a()),x=()=>{const b=a();return b.length>0&&new RegExp(`[?&]from=${n}(&|#|$)`).test(b)};return{available:p,fromPromo:x,claimed:v,pending:()=>p()&&x()&&!v(),spent:()=>p()&&x()&&v(),async claim(){if(!p()||!x())return"unsupported";if(v()||f)return"already";const b=c();if(!b)return"unsupported";f=!0;const S=u();try{const{code:_,amount:w}=l(),P=m()&&!_.startsWith("TEST_")?`TEST_${_}`:_,R=await b(P,w);return(R==="granted"||R==="already")&&g(S),R==="unsupported"&&(d=!0),R==="granted"&&h&&(h.el.textContent=h.text.granted??h.text.spent),R==="granted"?"granted":R==="already"?"already":R==="unsupported"?"unsupported":"failed"}catch{return"failed"}finally{f=!1}},mountNotice(b,S,_="prepend"){if(!b||typeof document>"u"||!p()||!x())return;const w=document.createElement("p");w.className="promo-note",w.textContent=v()?S.spent:S.pending;const P=document.createElement("span");P.className="promo-note-fine",P.textContent=kf;const R=document.createElement("div");R.className="promo-note-wrap",R.append(w,P),_==="after"?b.insertAdjacentElement("afterend",R):b.prepend(R),h={el:w,text:S}}}}function dn(){try{if(typeof window>"u")return null;const i=window.__HUB__;return i&&typeof i.id=="string"&&i.id&&typeof i.game=="string"&&i.game?i:null}catch{return null}}function Il(i){const e=t=>String(t).padStart(2,"0");return`${i.getFullYear()}-${e(i.getMonth()+1)}-${e(i.getDate())}`}function Uf(){try{if(typeof document>"u")return null;const i=document.querySelector(".screen.active");return i?i.dataset.screen??null:null}catch{return null}}let kr=null;function Bf(){return dn()?(kr||(kr=Ff({storageKey:"hub",period:"daily",hubShared:!0})),kr):null}function Of(i=new Date,e="run"){const t=dn();if(t&&!(e==="once"&&Uf()!=="result")){Bf()?.claim();try{const n=`hub.${t.id}.done.${Il(i)}`,s=localStorage.getItem(n),o=s?JSON.parse(s):[],r=Array.isArray(o)?o.filter(l=>typeof l=="string"):[];r.includes(t.game)||(r.push(t.game),localStorage.setItem(n,JSON.stringify(r)));const a=`hub.${t.id}.runs`;localStorage.setItem(a,String((Number(localStorage.getItem(a))||0)+1))}catch{}try{window.dispatchEvent(new CustomEvent("mini:hub-run",{detail:t.game}))}catch{}}}function bu(i){const e=dn();if(e)try{const t=`hub.${e.id}.q`,n=JSON.parse(localStorage.getItem(t)??"[]"),s=Array.isArray(n)?n:[],o={game:e.game};for(const r of["value","win","draw","level","levels"])i[r]!==void 0&&(o[r]=i[r]);s.push(o),localStorage.setItem(t,JSON.stringify(s.slice(-60)))}catch{}}const zf={reaction:"reaction.lb","odd-one-out":"oddoneout.lb.normal","shell-game":"shellgame.lb.normal","left-right":"leftright.lb.normal"};function Gf(i,e){const t=dn();if(!t||!Number.isFinite(e))return;const n=zf[t.game];n&&i!==n||bu({value:e})}const xc=["easy","normal","hard"];function Hf(i){if(!i||i.mode!=="ai")return;const e=i.winner===0||i.winner===null||i.winner===void 0,t=i.difficulty==="beginner"?1:xc.indexOf(String(i.difficulty))+1;bu({win:!e&&i.winner===i.me,draw:e||void 0,level:t||void 0,levels:xc.length})}function wu(){return dn()?.kids===!0}function Vf(){const i=dn()?.ads??{},e={};return i.banner&&(e.banner=i.banner),i.interstitial&&(e.interstitial=i.interstitial),i.rewarded&&(e.rewarded=i.rewarded),e}const Wf=()=>{try{return(new URLSearchParams(location.search).get("lang")||navigator.language||"ko").toLowerCase().startsWith("ko")}catch{return!0}};function Pa(i,e){try{if(e===void 0)return sessionStorage.getItem(i);e===null?sessionStorage.removeItem(i):sessionStorage.setItem(i,e)}catch{}return null}function qf(i=new Date){const e=dn();if(!e)return null;try{const t=JSON.parse(localStorage.getItem(`hub.${e.id}.missions`)??"null");return!t||t.date!==Il(i)||!Array.isArray(t.list)?null:t.list.filter(n=>!!n&&typeof n.game=="string"&&typeof n.page=="string")}catch{return null}}function Xf(i,e){try{const t=JSON.parse(localStorage.getItem(`hub.${i.id}.done.${Il(e)}`)??"[]");return Array.isArray(t)?t.filter(n=>typeof n=="string"):[]}catch{return[]}}function yc(i=new Date){const e=dn();if(!e)return{kind:"none"};const t=qf(i);if(!t)return{kind:"hub"};if(!t.length)return{kind:"none"};const n=Xf(e,i),s=t.find(o=>!n.includes(o.game)&&o.game!==e.game);return s?{kind:"next",mission:s}:{kind:"done"}}const La="__hubD";function rr(){try{const i=history.state,e=i&&typeof i=="object"?Number(i[La]):0;return Number.isFinite(e)&&e>0?Math.floor(e):0}catch{return 0}}function $f(){const i=(e,t)=>e==null?{[La]:t}:typeof e=="object"&&!Array.isArray(e)?{...e,[La]:t}:e;try{const e=history.pushState.bind(history),t=history.replaceState.bind(history);history.pushState=(n,s,o)=>e(i(n,rr()+1),s,o),history.replaceState=(n,s,o)=>{const r=rr();t(r?i(n,r):n,s,o)}}catch{}}function Su(i){try{return new URL(i,location.href).href}catch{return i}}function Yf(i,e){let t=!1;const n=()=>{t=!0};window.addEventListener("pagehide",n,{once:!0});try{history.go(i)}catch{e();return}window.setTimeout(()=>{window.removeEventListener("pagehide",n),!t&&document.visibilityState!=="hidden"&&e()},800)}function Kf(i,e){const t=Su(i.home),n=()=>location.replace(t);if(!e)return n();Yf(-(rr()+1),n)}function Zf(i,e,t){const n=Su(`${i.home.replace(/index\.html$/,"")}g/${e}/index.html`);t&&Pa(`hub.${i.id}.from`,e);const s=()=>location.replace(n),o=t?rr():0;if(!o)return s();let r=!1;const a=()=>{r||(r=!0,window.removeEventListener("popstate",a),s())};window.addEventListener("popstate",a);try{history.go(-o)}catch{a();return}window.setTimeout(a,800)}function jf(i){const e=Pa(`hub.${i.id}.from`)===i.page;e&&Pa(`hub.${i.id}.from`,null),$f();const t=Wf(),n=()=>{const s=document.querySelector('[data-screen="result"]');if(!s)return;let o=null;const r=()=>{if(!s.classList.contains("active"))return;const a=yc();if(a.kind==="none"){o&&(o.hidden=!0);return}o||(o=document.createElement("button"),o.type="button",o.id="hub-next",o.className="btn secondary hub-next",o.style.marginTop="12px",o.addEventListener("click",()=>{const u=yc();u.kind==="next"&&u.mission?Zf(i,u.mission.page,e):Kf(i,e)})),(o.parentElement!==s||s.lastElementChild!==o)&&s.appendChild(o),o.hidden=!1;const l=a.mission,c=l?(t?l.name:l.nameEn)||l.name||l.game:"";o.textContent=a.kind==="next"?t?`다음 미션: ${c} ▶`:`Next mission: ${c} ▶`:a.kind==="done"?t?"오늘 미션 완료! 허브에서 포인트 받기":"All missions done! Collect points":t?"오늘의 미션 보기":"Today's missions"};try{new MutationObserver(r).observe(s,{attributes:!0,attributeFilter:["class"]})}catch{}window.addEventListener("mini:hub-run",r),r()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n,{once:!0}):n()}if(typeof window<"u"&&typeof document<"u"){const i=dn();i&&(jf(i),window.addEventListener("mini:board-result",e=>Hf(e.detail)))}const Mu="iap.owned.v1";function Nl(){try{return new Set(JSON.parse(localStorage.getItem(Mu)??"[]"))}catch{return new Set}}function eo(i){try{localStorage.setItem(Mu,JSON.stringify([...i]))}catch{}}function Jf(){const i=Nl();return{async loadOwned(){return new Set(i)},async purchase(e){const t=window.confirm(`[dev] "${e}" 구매 시뮬레이션 — 확인=성공`);return t&&(i.add(e),eo(i)),t},owns(e){return i.has(e)}}}function Qf(){const i=Nl(),e=t=>new Promise(n=>{const s=setTimeout(()=>n(!1),12e4);window.__miniPurchaseResult=(o,r)=>{o===t&&(clearTimeout(s),window.__miniPurchaseResult=void 0,n(r))}});return{async loadOwned(){const t=await new Promise(n=>{if(!window.MiniBridge?.queryOwnedProducts)return n(null);const s=setTimeout(()=>n(null),1e4);window.__miniOwnedProducts=o=>{clearTimeout(s),window.__miniOwnedProducts=void 0,n(o?o.split(","):[])},window.MiniBridge.queryOwnedProducts()});if(t!==null){i.clear();for(const n of t)i.add(n);eo(i)}return new Set(i)},async purchase(t){if(!window.MiniBridge?.purchase)return!1;window.MiniBridge.purchase(t);const n=await e(t);return n&&(i.add(t),eo(i)),n},owns(t){return i.has(t)}}}function ep(){const i=Nl(),e=n=>window.__tossIapProducts?.[n]||n,t=n=>{const s=window.__tossIapProducts??{};for(const[o,r]of Object.entries(s))if(r===n)return o;return n};return{async loadOwned(){try{const n=await window.TossAdsBridge?.iapOwnedProducts?.();if(n!=null){i.clear();for(const s of n)i.add(t(s));eo(i)}}catch{}return new Set(i)},async purchase(n){try{const s=await window.TossAdsBridge?.iapPurchase?.(e(n))===!0;return s&&(i.add(n),eo(i)),s}catch{return!1}},owns(n){return i.has(n)}}}function tp(i=qn()){switch(i){case"android":return Qf();case"toss":return ep();default:return Jf()}}const xs="remove_ads",Dl="remove_ads_hub",np="iap.owned.v1",ip="mini:ads-removed";let Ia=null;function sp(){try{const i=localStorage.getItem(np);return new Set(JSON.parse(i??"[]"))}catch{return new Set}}function ys(i=xs){if(Ia!==null)return Ia;if(typeof localStorage>"u")return!1;const e=sp();return e.has(i)||e.has(xs)||e.has(Dl)}function xo(i){Ia=i;try{typeof window<"u"&&(window.MiniBridge?.setAdsBlocked?.(i),window.dispatchEvent(new CustomEvent(ip,{detail:i})))}catch{}}function op(i=xs,e=qn()){return typeof window>"u"?!1:e==="android"?typeof window.MiniBridge?.billingAvailable=="function"?window.MiniBridge.billingAvailable()&&typeof window.MiniBridge?.purchase=="function":typeof window.MiniBridge?.purchase=="function":e==="toss"?typeof window.TossAdsBridge?.iapPurchase=="function"&&!!window.__tossIapProducts?.[i]:!Eu()}function rp(i={}){const e=i.productId??xs,t=i.platform??qn(),n=i.iap??tp(t),s=o=>o.has(e)||o.has(xs)||o.has(Dl);return ys(e)&&xo(!0),{productId:e,supported(){return op(e,t)},isRemoved(){return ys(e)},async sync(){const o=await n.loadOwned(),r=s(o);return xo(r),r},async purchase(){const o=await n.purchase(e);return o&&xo(!0),o},async restore(){const o=await n.loadOwned(),r=s(o);return xo(r),r}}}function Eu(){return typeof window<"u"&&window.__miniPortal==="web-demo"}const Fr={ko:{title:"웹 무료 체험은 여기까지예요",descInterstitial:"앱에서는 제한 없이 계속 플레이할 수 있어요. 스토어에서 바로 이어서 즐겨보세요!",descRewarded:"이 기능은 앱에서 이용할 수 있어요. 스토어에서 설치하고 이어서 즐겨보세요!",playBtn:"Google Play에서 받기",tossBtn:"토스 앱에서 열기",qrHint:"PC에서는 휴대폰 카메라로 QR을 스캔해 바로 열 수 있어요",playQrLabel:"Google Play",tossQrLabel:"토스 앱",closeBtn:"닫기"},en:{title:"Free web preview ends here",descInterstitial:"Install the app to keep playing without limits!",descRewarded:"This feature is available in the mobile app. Install it to continue!",playBtn:"Get it on Google Play",tossBtn:"Open in Toss",qrHint:"On PC? Scan the QR code with your phone camera",playQrLabel:"Google Play",tossQrLabel:"Toss",closeBtn:"Close"},ja:{title:"Web無料体験はここまでです",descInterstitial:"アプリ版では制限なくプレイを続けられます！",descRewarded:"この機能はアプリ版でご利用いただけます！",playBtn:"Google Playで入手",tossBtn:"Tossで開く",qrHint:"PCの場合はスマホのカメラでQRコードを読み取ってください",playQrLabel:"Google Play",tossQrLabel:"Toss",closeBtn:"閉じる"},zh:{title:"网页免费试玩到此为止",descInterstitial:"下载应用即可畅玩完整版！",descRewarded:"此功能需在应用内使用，立即安装继续体验！",playBtn:"在 Google Play 获取",tossBtn:"在 Toss 打开",qrHint:"在电脑上可用手机相机扫描二维码打开",playQrLabel:"Google Play",tossQrLabel:"Toss",closeBtn:"关闭"}},bc="mini-web-demo-style";function ap(){if(document.getElementById(bc))return;const i=document.createElement("style");i.id=bc,i.textContent=`
.mwd-backdrop{position:fixed;inset:0;z-index:99999;background:rgba(10,12,18,.68);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif}
.mwd-card{width:100%;max-width:340px;background:#fff;color:#111827;border-radius:18px;padding:22px 20px 18px;box-shadow:0 20px 50px rgba(0,0,0,.35);text-align:center}
@media (prefers-color-scheme:dark){.mwd-card{background:#181b22;color:#f3f4f6;border:1px solid rgba(255,255,255,.1)}}
.mwd-app{font-size:12px;font-weight:700;color:#4f8cff;letter-spacing:.02em;margin-bottom:6px}
.mwd-title{font-size:18px;font-weight:800;margin:0 0 8px;line-height:1.35}
.mwd-desc{font-size:13.5px;color:#4b5563;line-height:1.5;margin:0 0 18px}
@media (prefers-color-scheme:dark){.mwd-desc{color:#9ca3af}}
.mwd-actions{display:flex;flex-direction:column;gap:9px}
.mwd-btn{display:block;width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;font-size:14px;font-weight:700;text-decoration:none;border:0;outline:none;cursor:pointer;transition:transform .08s ease,opacity .15s ease}
.mwd-btn:focus-visible{box-shadow:0 0 0 3px rgba(79,140,255,.45)}
.mwd-btn:active{transform:scale(.98)}
.mwd-play{background:#10b981;color:#fff}
.mwd-toss{background:#3182f6;color:#fff}
.mwd-qrs{display:flex;justify-content:center;gap:14px;margin:14px 0 6px}
.mwd-qr{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11.5px;font-weight:600;color:#4b5563}
@media (prefers-color-scheme:dark){.mwd-qr{color:#9ca3af}}
.mwd-qr img{width:88px;height:88px;padding:6px;background:#fff;border-radius:10px;border:1px solid rgba(0,0,0,.08);display:block}
.mwd-qr-hint{font-size:11.5px;color:#6b7280;margin:0 0 6px;line-height:1.4}
@media (prefers-color-scheme:dark){.mwd-qr-hint{color:#9ca3af}}
.mwd-close{background:transparent;color:#6b7280;padding:9px 12px;font-weight:600;margin-top:2px}
@media (prefers-color-scheme:dark){.mwd-close{color:#9ca3af}}
`,document.head.appendChild(i)}let Ns=null;function wc(i){return typeof document>"u"?Promise.resolve():Ns||(Ns=new Promise(e=>{ap();const t=co(Fr),n=Fr[t]??Fr.en,s=window.__miniWebApp??{},o=t==="ko"?s.name||s.nameEn||"":s.nameEn||s.name||"",r=document.createElement("div");r.className="mwd-backdrop",r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true");const a=document.createElement("div");if(a.className="mwd-card",o){const m=document.createElement("div");m.className="mwd-app",m.textContent=o,a.appendChild(m)}const l=document.createElement("h3");l.className="mwd-title",l.textContent=n.title,a.appendChild(l);const c=document.createElement("p");c.className="mwd-desc",c.textContent=i==="rewarded"?n.descRewarded:n.descInterstitial,a.appendChild(c);const u=document.createElement("div");if(u.className="mwd-actions",s.playUrl){const m=document.createElement("a");m.className="mwd-btn mwd-play",m.href=s.playUrl,m.target="_blank",m.rel="noopener noreferrer",m.textContent=n.playBtn,u.appendChild(m)}if(s.tossUrl&&t==="ko"){const m=document.createElement("a");m.className="mwd-btn mwd-toss",m.href=s.tossUrl,m.target="_blank",m.rel="noopener noreferrer",m.textContent=n.tossBtn,u.appendChild(m)}const f=document.createElement("button");f.type="button",f.className="mwd-btn mwd-close",f.textContent=n.closeBtn,u.appendChild(f);const d=!!s.playQrUrl,h=!!(s.tossQrUrl&&t==="ko");if(d||h){const m=document.createElement("div");m.className="mwd-qrs";const x=(y,b)=>{const S=document.createElement("div");S.className="mwd-qr";const _=document.createElement("img");_.src=y,_.alt=`${b} QR`;const w=document.createElement("span");w.textContent=b,S.appendChild(_),S.appendChild(w),m.appendChild(S)};d&&s.playQrUrl&&x(s.playQrUrl,n.playQrLabel),h&&s.tossQrUrl&&x(s.tossQrUrl,n.tossQrLabel),a.appendChild(m);const T=document.createElement("p");T.className="mwd-qr-hint",T.textContent=n.qrHint,a.appendChild(T)}a.appendChild(u),r.appendChild(a),document.body.appendChild(r);let p=!1,v=null;const g=()=>{p||(p=!0,v?.(),r.remove(),Ns=null,e())};v=lo(g),f.addEventListener("click",g),r.addEventListener("click",m=>{m.target===r&&g()})}),Ns)}function Tn(i,e={}){try{window.TossAdsBridge?.logEvent?.(i,e)}catch{}}function lp(i,e=qn()){const t=async()=>{if(e!=="toss")return`https://play.google.com/store/apps/details?id=${i.playPackage}`;try{const n=await window.TossAdsBridge?.createShareLink?.(i.tossScheme);if(n)return n}catch{}return i.tossScheme};return{async share(n){const s=`${n}
${await t()}`;if(e==="android"&&window.MiniBridge?.shareText)return window.MiniBridge.shareText(s),!0;if(e==="toss"&&window.TossAdsBridge?.shareMessage)try{if(await window.TossAdsBridge.shareMessage(s))return!0}catch{}try{if(navigator.share)return await navigator.share({text:s}),!0}catch{return!1}try{return await navigator.clipboard.writeText(s),!0}catch{return!1}}}}const cp=864e5,dp=60,Sc="mini-home-nudge";function up(){return typeof window>"u"||window.MiniBridge?!1:!!window.TossAdsBridge}function hp(){if(typeof window>"u")return"";try{return window.TossAdsBridge?.initialUrl?.()??window.location?.search??""}catch{return""}}function fp(i){return/[?&]from=promo(?:&|$)/i.test(i)}function Mc(i){return/[?&]_deploymentId=[^&]+/i.test(i)&&/[?&]nudgeTest=1(?:&|$)/i.test(i)}function pp(i){try{window.TossAdsBridge?.logEvent?.(i)}catch{}}function mp(i,e,t){if(typeof document>"u"||!document.body)return;const n=document.getElementById(Sc);n&&n.remove();const s=document.createElement("div");s.id=Sc,s.setAttribute("role","status"),s.setAttribute("aria-live","polite"),s.style.cssText=["position:fixed","left:16px","right:16px","bottom:calc(env(safe-area-inset-bottom, 0px) + var(--banner-h, 0px) + 12px)","z-index:9990","max-width:420px","margin:0 auto","padding:12px 14px","border-radius:14px","background:var(--surface, #1b1d25)","color:var(--text, #f2f3f7)","border:1px solid rgba(255,255,255,0.12)","box-shadow:0 8px 24px rgba(0,0,0,0.42)","display:flex","flex-direction:column","gap:4px","font-family:inherit","text-align:left","word-break:keep-all"].join(";");const o=document.createElement("div");o.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";const r=document.createElement("div");r.textContent="홈 화면에 바로가기 추가",r.style.cssText="font-size:13px;font-weight:700;line-height:1.4;word-break:keep-all;";const a=document.createElement("button");a.type="button",a.setAttribute("aria-label","닫기"),a.textContent="✕",a.style.cssText=["appearance:none","border:none","border-radius:8px","background:rgba(255,255,255,0.08)","color:var(--text, #f2f3f7)","font-size:12px","width:24px","height:24px","line-height:24px","text-align:center","cursor:pointer","flex-shrink:0"].join(";"),o.appendChild(r),o.appendChild(a);const l=document.createElement("div");l.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";const c=document.createElement("div");c.textContent="우측 상단 ⋯ → 홈 화면에 추가하기",c.style.cssText="font-size:12px;color:var(--text-dim, #9aa0ae);line-height:1.4;word-break:keep-all;";const u=document.createElement("button");u.type="button",u.textContent="다시 보지 않기",u.style.cssText=["appearance:none","border:none","background:transparent","color:var(--text-dim, #9aa0ae)","font-size:11px","padding:2px 0","cursor:pointer","white-space:nowrap","flex-shrink:0","text-decoration:underline","text-underline-offset:2px"].join(";"),l.appendChild(c),l.appendChild(u);let f=0;const d=()=>{f&&(window.clearTimeout(f),f=0),s.remove()};u.addEventListener("click",()=>{e(),t("home_nudge_dismissed"),d()}),a.addEventListener("click",()=>{e(),t("home_nudge_closed"),d()}),s.appendChild(o),s.appendChild(l),document.body.appendChild(s),i>0&&(f=window.setTimeout(d,i))}function gp(i={}){const e=i.storageKey??"home-shortcut-nudge",t=i.minRuns??2,n=i.promoMinRuns??1,s=i.minSessionRuns??1,o=(i.cooldownDays??14)*cp,r=i.maxShows??3,a=i.delayMs??1200,l=i.autoHideMs??1e4,c=i.enabled!==!1,u=i.now??(()=>Date.now()),f=i.storage??(typeof localStorage<"u"?localStorage:void 0),d=i.available??up,h=i.initialUrl??hp,p=i.schedule??((R,I)=>{window.setTimeout(R,I)}),v=i.visible??(()=>typeof document>"u"||document.visibilityState!=="hidden"),g=i.adBusy??(()=>typeof window<"u"&&(window.__miniAdBusy??0)>0),m=i.adLastEnd??(()=>typeof window<"u"?window.__miniAdLastEnd??0:0),x=i.allow??(()=>!0),T=i.logEvent??pp,y=i.show??(R=>mp(l,R,T));let b=0,S=!1;const _=()=>{try{const R=f?.getItem(e);if(R){const I=JSON.parse(R);return{runs:typeof I.runs=="number"?I.runs:0,shows:typeof I.shows=="number"?I.shows:0,last:typeof I.last=="number"?I.last:0,dismissed:I.dismissed===!0}}}catch{}return{runs:0,shows:0,last:0,dismissed:!1}},w=R=>{try{return f?(f.setItem(e,JSON.stringify(R)),!0):!1}catch{return!1}};return{noteRun:(R,I=!1,F=!0)=>{b++;const N=u(),C=_();if(C.runs=Math.max(C.runs+1,R??0),!w(C))return console.info("[home-nudge] skip: storage unavailable"),!1;if(!c||S)return!1;if(I)return console.info("[home-nudge] skip: blocked by another sheet"),S=!0,!1;if(!F)return console.info("[home-nudge] skip: negative mood"),!1;const D=h(),k=Mc(D)||typeof location<"u"&&Mc(location.search);if(!k){if(C.dismissed||C.shows>=r)return console.info("[home-nudge] skip: cap/dismissed",{dismissed:C.dismissed,shows:C.shows}),!1;if(C.last&&N-C.last<o)return console.info("[home-nudge] skip: cooldown",{runs:C.runs,shows:C.shows}),!1}const z=k?1:fp(D)?n:t;if(b<s||C.runs<z)return console.info("[home-nudge] skip: minRuns",{runs:C.runs,requiredRuns:z,sessionRuns:b}),!1;if(!d())return console.info("[home-nudge] skip: not toss"),!1;console.info("[home-nudge] scheduled",{forceTest:k,runs:C.runs,shows:C.shows}),S=!0;const H=O=>{if(g()){O<dp&&p(()=>H(O+1),1e3);return}const V=u()-m();if(m()&&V<a){p(()=>H(O+1),a-V);return}if(!v()){console.info("[home-nudge] abort: not visible");return}if(!x()){console.info("[home-nudge] abort: allow=false");return}const Y=_();!k&&(Y.dismissed||Y.shows>=r)||!k&&(Y.shows+=1,Y.last=u(),!w(Y))||(console.info("[home-nudge] shown"),T("home_nudge_shown"),y(()=>{const J=_();J.dismissed=!0,w(J)}))};return p(()=>H(0),a),!0}}}const vp=864e5;function _p(i){const e=new Date(i),t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Tu(){if(typeof window>"u")return null;const i=window.MiniBridge;return i&&typeof i.requestReview=="function"?i:null}function xp(){return typeof window>"u"?!1:window.MiniBridge?Tu()!==null:typeof window.TossAdsBridge?.requestReview=="function"}function yp(){const i=Tu();if(i)try{return Promise.resolve(String(i.requestReview()))}catch{return Promise.resolve("error")}return window.TossAdsBridge.requestReview()}function bp(i={}){const e=i.storageKey??"review-request",t=i.minRuns??5,n=i.minDays??2,s=i.minSessionRuns??2,o=(i.cooldownDays??60)*vp,r=i.maxAsks??3,a=i.delayMs??1500,l=i.enabled!==!1,c=i.now??(()=>Date.now()),u=i.storage??(typeof localStorage<"u"?localStorage:void 0),f=i.available??xp,d=i.request??yp,h=i.schedule??((w,P)=>{window.setTimeout(w,P)}),p=i.visible??(()=>typeof document>"u"||document.visibilityState!=="hidden"),v=i.adBusy??(()=>typeof window<"u"&&(window.__miniAdBusy??0)>0),g=i.allow??(()=>!0),m=i.adLastEnd??(()=>typeof window<"u"?window.__miniAdLastEnd??0:0),x=60;let T=0,y=!1;const b=()=>{try{const w=u?.getItem(e);if(w){const P=JSON.parse(w);return{days:Array.isArray(P.days)?P.days.filter(R=>typeof R=="string"):[],runs:typeof P.runs=="number"?P.runs:0,asks:typeof P.asks=="number"?P.asks:0,last:typeof P.last=="number"?P.last:0}}}catch{}return{days:[],runs:0,asks:0,last:0}},S=w=>{try{return u?(u.setItem(e,JSON.stringify(w)),!0):!1}catch{return!1}};return{noteRun:(w,P=!1,R=!0)=>{T++;const I=c(),F=b(),N=_p(I);if(F.days.includes(N)||(F.days=[...F.days,N].slice(-14)),F.runs=Math.max(F.runs+1,w??0),!S(F)||!l||y)return!1;if(P)return y=!0,!1;if(!R||T<s||F.runs<t||F.days.length<n||F.asks>=r||F.last&&I-F.last<o||!f())return!1;y=!0;const C=D=>{if(v()){D<x&&h(()=>C(D+1),1e3);return}const k=c()-m();if(m()&&k<a){h(()=>C(D+1),a-k);return}p()&&g()&&d().then(z=>{if(z!=="requested")return;const H=b();H.asks+=1,H.last=c(),S(H)}).catch(()=>{})};return h(()=>C(0),a),!0}}}const Ec=new Set(["newAgreement","alreadyAgreed","agreementRejected"]),Na={ko:"오늘도 잠깐 들러볼까요?",en:"Got a minute today?",ja:"今日も少しだけどうですか？",zh:"今天也来看看吧？",es:"¿Tienes un minuto hoy?",pt:"Tem um minuto hoje?",de:"Hast du heute kurz Zeit?",fr:"Une petite minute aujourd’hui ?",it:"Hai un minuto oggi?"},Tc={ko:["🔔 알림: 켬","🔔 알림: 끔"],en:["🔔 Reminder: on","🔔 Reminder: off"],ja:["🔔 通知: オン","🔔 通知: オフ"],zh:["🔔 提醒: 开","🔔 提醒: 关"],es:["🔔 Aviso: sí","🔔 Aviso: no"],pt:["🔔 Lembrete: sim","🔔 Lembrete: não"],de:["🔔 Erinnerung: an","🔔 Erinnerung: aus"],fr:["🔔 Rappel : oui","🔔 Rappel : non"],it:["🔔 Promemoria: sì","🔔 Promemoria: no"]};function Ac(){return co(Na)}function wp(i={}){const e=i.storageKey??"push-consent-asked",t=`${e}.progress`,n=i.minRuns??2,s=i.minMs??6e4,o=i.minSessionRuns??1;let r=0,a=!1,l=!1;const c=i.reviewScreens,u=()=>!c||c.includes(document.querySelector(".screen.active")?.dataset.screen??""),f=c||i.reviewAllow?()=>u()&&(i.reviewAllow?.()??!0):void 0,d=bp({...i.reviewGate,storageKey:`${e}.review`,enabled:i.reviewPrompt!==!1,allow:f}),h=gp({...i.homeNudgeGate,storageKey:`${e}.home-nudge`,enabled:i.homeNudge!==!1}),p=()=>(window.__tossPushConsent?.templateCode??"").trim(),v=()=>qn()==="toss"&&!!p()&&typeof window.TossAdsBridge?.requestNotificationAgreement=="function",g=()=>qn()==="android"&&typeof window.MiniBridge?.requestDailyReminder=="function",m=()=>v()||g(),x=()=>{try{return!!localStorage.getItem(e)}catch{return!0}},T=()=>{try{localStorage.setItem(e,"1")}catch{}},y=()=>{try{const H=localStorage.getItem(t);if(H){const O=JSON.parse(H);if(typeof O.first=="number"&&typeof O.runs=="number")return{first:O.first,runs:O.runs}}}catch{}return{first:0,runs:0}},b=H=>{try{localStorage.setItem(t,JSON.stringify(H))}catch{}},S=()=>({title:(i.reminder?.title??document.title).trim()||"Reminder",body:i.reminder?.body??Na[Ac()]??Na.en}),_=()=>new Promise(H=>{const{title:O,body:V}=S(),Y=window.setTimeout(()=>H("denied"),6e4);window.__miniReminderResult=J=>{window.clearTimeout(Y),window.__miniReminderResult=void 0,H(J),P()},window.MiniBridge.requestDailyReminder(i.reminder?.hour??20,i.reminder?.minute??0,O,V)});let w=null;const P=()=>{if(!w)return;const H=!!window.MiniBridge?.reminderScheduled?.()&&window.MiniBridge?.notificationsEnabled?.()==="granted",[O,V]=Tc[Ac()]??Tc.en;w.textContent=H?O:V,w.classList.toggle("on",H)},R=(H=8)=>{if(w||!g()||i.homeToggle===!1)return;const O=document.querySelector('.screen[data-screen="home"]'),V=O?.querySelector("#btn-start, #btn-free, #btn-generate, #btn-daily, .btn:not(.secondary)");if(!O||!V){H>0&&window.setTimeout(()=>R(H-1),400);return}let Y=O.querySelector(":scope > .opts");if(!Y){Y=document.createElement("div"),Y.className="opts";let J=V;for(;J.parentElement&&J.parentElement!==O;)J=J.parentElement;J.parentElement===O?O.insertBefore(Y,J):V.parentElement.insertBefore(Y,V)}w=document.createElement("button"),w.type="button",w.className="opt-chip",w.id="btn-reminder",w.addEventListener("click",()=>{!!window.MiniBridge?.reminderScheduled?.()?(window.MiniBridge.cancelDailyReminder(),P()):_().then(()=>T())}),Y.appendChild(w),P(),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&P()})};g()&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>R()):R());const I=(H,O)=>{Of(new Date,H),r++;const V=Date.now(),Y=y();Y.first||(Y.first=V),Y.runs++,b(Y);const J=!a&&m()&&!x()&&r>=o&&Y.runs>=n&&V-Y.first>=s,Le=d.noteRun(Y.runs,a||J||l,O!=="bad");if(h.noteRun(Y.runs,a||J||Le,!0)&&(l=!0),!(a||!m()||x())&&!(r<o)&&!(Y.runs<n)&&!(V-Y.first<s)){if(a=!0,g()){_().then(()=>T());return}window.TossAdsBridge.requestNotificationAgreement(p()).then(j=>{if(!Ec.has(String(j))){console.warn("[push-consent] 동의 시트가 뜨지 않았습니다:",j);return}T()}).catch(()=>{})}},F=H=>I("run",H);let N=!1;const C=()=>{N=!0},D=H=>{N&&(N=!1,I("once",H))},k=()=>m()&&!x()&&!a;return{available:m,noteRun:F,startRun:C,noteRunOnce:D,canAsk:k,requestNow:async()=>{if(!k())return!1;a=!0;try{if(g())return await _(),T(),!0;const H=await window.TossAdsBridge.requestNotificationAgreement(p());return Ec.has(String(H))?(T(),!0):(console.warn("[push-consent] 동의 시트가 뜨지 않았습니다:",H),a=!1,!1)}catch{return a=!1,!1}}}}const Sp="https://fdk-leaderboard.fdk-leaderboard.workers.dev",Da="mini.online.player.v1",Mp=4e3,Ep=15e3,Cc=["빠른","날랜","멋진","용감한","차분한","빛나는","즐거운","재빠른","영리한","든든한","상쾌한","활기찬"],Rc=["수달","여우","호랑이","독수리","고양이","판다","펭귄","돌고래","토끼","다람쥐","부엉이","치타"],Pc=["Swift","Brave","Calm","Bright","Clever","Nimble","Lucky","Happy","Sharp","Bold","Keen","Vivid"],Lc=["Otter","Fox","Tiger","Eagle","Cat","Panda","Penguin","Dolphin","Rabbit","Owl","Falcon","Cheetah"];function Tp(){try{return co({ko:1,en:1})==="ko"}catch{return!0}}function Ap(){try{if(typeof crypto<"u"&&typeof crypto.randomUUID=="function")return crypto.randomUUID()}catch{}const i=()=>Math.floor(Math.random()*65536).toString(16).padStart(4,"0");return`${i()}${i()}-${i()}-4${i().slice(1)}-a${i().slice(1)}-${i()}${i()}${i()}`}function Cp(){const i=Math.floor(10+Math.random()*90);if(Tp()){const n=Cc[Math.floor(Math.random()*Cc.length)],s=Rc[Math.floor(Math.random()*Rc.length)];return`${n}${s}${i}`}const e=Pc[Math.floor(Math.random()*Pc.length)],t=Lc[Math.floor(Math.random()*Lc.length)];return`${e}${t}${i}`}function Mr(){try{return((typeof window<"u"?window.__MINI_LB_URL__:void 0)||Sp||"").trim().replace(/\/+$/,"")}catch{return""}}function Er(i=!1){if(i||wu())return!0;try{if(typeof window<"u"&&window.__miniPortal==="crazygames")return!0}catch{}return!1}function Tr(){try{const e=localStorage.getItem(Da);if(e){const t=JSON.parse(e);if(typeof t.playerId=="string"&&t.playerId.length>=16&&typeof t.nickname=="string"&&t.nickname.trim())return{playerId:t.playerId,nickname:t.nickname.trim().slice(0,12),custom:t.custom===!0}}}catch{}const i={playerId:Ap(),nickname:Cp(),custom:!1};try{localStorage.setItem(Da,JSON.stringify(i))}catch{}return i}function Ic(i){try{localStorage.setItem(Da,JSON.stringify(i))}catch{}}async function Au(i){const e=typeof window<"u"?window.__MINI_LB_SECRET__:void 0;if(!e||typeof crypto>"u"||!crypto.subtle)return{};try{const t=String(Math.floor(Date.now()/1e3)),n=new TextEncoder,s=await crypto.subtle.importKey("raw",n.encode(e),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),o=await crypto.subtle.sign("HMAC",s,n.encode(`${t}.${i}`)),r=Array.from(new Uint8Array(o)).map(a=>a.toString(16).padStart(2,"0")).join("");return{"X-LB-Timestamp":t,"X-LB-Signature":r}}catch{return{}}}async function kl(i,e){const t=typeof AbortController<"u"?new AbortController:null,n=t?setTimeout(()=>t.abort(),Mp):null;try{const s=await fetch(i,{...e,signal:t?.signal}),o=await s.json();return{status:s.status,data:o}}catch{return null}finally{n&&clearTimeout(n)}}const bs=new Map;function Rp(i){const e=`${i}|`;for(const t of bs.keys())t.startsWith(e)&&bs.delete(t)}async function Pp(i,e={}){if(Er(e.kids))return{ok:!1,error:"BLOCKED"};const t=i.replace(/[\u0000-\u001F\u007F-\u009F<>]/g,"").replace(/\s+/g," ").trim();if(t.length<2||t.length>12)return{ok:!1,error:"NICKNAME_LENGTH"};if(!/^[\uAC00-\uD7A3\u3131-\u318Ea-zA-Z0-9 _.-]+$/.test(t))return{ok:!1,error:"NICKNAME_CHARS"};const n=Tr(),s=Mr();if(s){const r=JSON.stringify({playerId:n.playerId,nickname:t}),a=await Au(r),l=await kl(`${s}/v1/profile`,{method:"PUT",headers:{"Content-Type":"application/json",...a},body:r});if(l&&l.status>=400)return{ok:!1,error:String(l.data.error??"SERVER_ERROR")};if(l&&l.data.ok===!0&&typeof l.data.nickname=="string"){const c={...n,nickname:l.data.nickname,custom:!0};return Ic(c),bs.clear(),{ok:!0,nickname:c.nickname}}}const o={...n,nickname:t,custom:!0};return Ic(o),bs.clear(),{ok:!0,nickname:o.nickname}}async function Lp(i,e,t){if(Er(t.kids)||!Number.isFinite(e)||t.min!==void 0&&e<t.min||t.max!==void 0&&e>t.max)return null;const n=Mr();if(!n)return null;const s=Tr(),o=JSON.stringify({boardId:i,playerId:s.playerId,nickname:s.nickname,score:Math.round(e*100)/100,dir:t.dir}),r=await Au(o),a=await kl(`${n}/v1/scores`,{method:"POST",headers:{"Content-Type":"application/json",...r},body:o});return!a||a.status>=400||a.data.ok!==!0?null:(Rp(i),{updated:a.data.updated===!0,me:a.data.me??null})}async function Ip(i,e={}){if(Er(e.kids))return null;const t=Mr();if(!t)return null;const n=e.period??"all",s=e.dir??"desc",o=Math.max(1,Math.min(50,Math.floor(e.limit??30))),r=`${i}|${n}|${s}|${o}`;if(!e.fresh){const f=bs.get(r);if(f&&f.expiresAt>Date.now())return f.data}const a=Tr(),l=new URLSearchParams({period:n,dir:s,limit:String(o),playerId:a.playerId}),c=await kl(`${t}/v1/boards/${encodeURIComponent(i)}?${l.toString()}`,{method:"GET"});if(!c||c.status>=400||c.data.ok!==!0)return null;const u={boardId:String(c.data.boardId??i),period:c.data.period??n,periodKey:String(c.data.periodKey??""),dir:c.data.dir??s,total:Number(c.data.total??0),entries:Array.isArray(c.data.entries)?c.data.entries:[],me:c.data.me??null};return bs.set(r,{expiresAt:Date.now()+Ep,data:u}),u}const Np={getBoard:Ip,getProfile:Tr,setNickname:Pp};function Dp(i){const e=i.trim().toLowerCase().replace(/[^a-z0-9._-]+/g,"-").replace(/^\.+|\.+$/g,"");if(!e)return null;const t=e.split(".").filter(Boolean);if(!t.length)return null;const n=t[0].replace(/[^a-z0-9-]/g,"").replace(/^-+|-+$/g,"").slice(0,40);if(n.length<2)return null;const s=[];for(let a=1;a<t.length;a++){const l=t[a];l==="lb"||l==="m"||(l.startsWith("lb")&&l.length>2?s.push(l.slice(2)):s.push(l))}const o=(s.join("_")||"classic").replace(/[^a-z0-9_-]/g,"").replace(/^[-_]+|[-_]+$/g,"").slice(0,40),r=o&&/^[a-z0-9]/.test(o)?o:"classic";return`${n}:${r}`}const kp={freecell:"sec_ms",memory:"sec_ms",mentalmath:"sec_ms",minesweeper:"sec_ms",nonogram:"sec_ms",numbertap:"sec_ms",oddoneout:"sec_ms",slidepuzzle:"sec_ms",solitaire:"sec_ms",spider:"sec_ms",sudoku:"sec_ms","survivor-bird":"sec","billiards-castle":"star","block-escape":"star","box-push":"star","screw-fill":"star",gomoku:"streak","mini-go":"streak",rps:"streak",lightsoff:"level",pixelpong:"stage","merge-defense":"wave",seqmem:"round",towerstack:"floor",skyjump:"m","hangul-alchemy":"words",hangulword:"tries","yut-territory":"pct","fortune-tycoon":"honor"};function Fp(i,e,t="ko",n){const s=t.toLowerCase().startsWith("ko"),o=i.split(":")[0]??"",r=kp[o];if(r==="sec_ms"){const l=(e/1e3).toFixed(2);return s?`${l}초`:`${l}s`}if(r==="sec")return s?`${Math.round(e)}초`:`${Math.round(e)}s`;if(r==="star")return`★ ${Math.round(e).toLocaleString()}`;if(r==="streak")return s?`${Math.round(e)}연승`:`${Math.round(e)} streak`;if(r==="level")return s?`${Math.floor(e)}레벨`:`Lv.${Math.floor(e)}`;if(r==="stage")return s?`${Math.round(e)}스테이지`:`Stage ${Math.round(e)}`;if(r==="wave")return s?`${Math.round(e)}웨이브`:`Wave ${Math.round(e)}`;if(r==="round")return s?`${Math.round(e)}라운드`:`R${Math.round(e)}`;if(r==="floor")return s?`${Math.round(e)}층`:`${Math.round(e)}F`;if(r==="m")return`${Math.round(e).toLocaleString()}m`;if(r==="words")return s?`${Math.round(e)}단어`:`${Math.round(e)} words`;if(r==="tries")return s?`${Math.floor(e)}번`:`${Math.floor(e)} tries`;if(r==="pct")return`${Math.round(e)}%`;if(r==="honor")return s?`명예 ${Math.round(e)}`:`Honor ${Math.round(e)}`;if(n)return String(n(e));const a=Number.isInteger(e)?e.toLocaleString():String(e);return s?`${a}점`:`${a} pts`}const ka={ko:{records:"🏅 기록",day:"오늘",week:"이번 주",month:"이번 달",all:"명예의 전당",empty:"이 기간에는 아직 기록이 없어요.",openToss:"🏆 전체 순위",basis:i=>`${i} 기준`,basisAll:"전 모드 합산"},en:{records:"🏅 Records",day:"Today",week:"This week",month:"This month",all:"Hall of Fame",empty:"No records in this period yet.",openToss:"🏆 Online ranking",basis:i=>`${i} only`,basisAll:"all modes"},ja:{records:"🏅 記録",day:"今日",week:"今週",month:"今月",all:"殿堂",empty:"この期間の記録はまだありません。",openToss:"🏆 全体ランキング",basis:i=>`${i} 基準`,basisAll:"全モード合算"},zh:{records:"🏅 记录",day:"今天",week:"本周",month:"本月",all:"名人堂",empty:"这个时段还没有记录。",openToss:"🏆 全球排名",basis:i=>`仅 ${i}`,basisAll:"全部模式合计"},es:{records:"🏅 Récords",day:"Hoy",week:"Esta semana",month:"Este mes",all:"Salón de la fama",empty:"Aún no hay récords en este periodo.",openToss:"🏆 Ranking online",basis:i=>`solo ${i}`,basisAll:"todos los modos"},pt:{records:"🏅 Recordes",day:"Hoje",week:"Esta semana",month:"Este mês",all:"Hall da fama",empty:"Ainda não há recordes neste período.",openToss:"🏆 Ranking online",basis:i=>`só ${i}`,basisAll:"todos os modos"},de:{records:"🏅 Rekorde",day:"Heute",week:"Diese Woche",month:"Dieser Monat",all:"Ruhmeshalle",empty:"In diesem Zeitraum noch keine Rekorde.",openToss:"🏆 Online-Rangliste",basis:i=>`nur ${i}`,basisAll:"alle Modi"},fr:{records:"🏅 Records",day:"Aujourd'hui",week:"Cette semaine",month:"Ce mois-ci",all:"Temple de la renommée",empty:"Aucun record sur cette période.",openToss:"🏆 Classement en ligne",basis:i=>`${i} uniquement`,basisAll:"tous les modes"},it:{records:"🏅 Record",day:"Oggi",week:"Questa settimana",month:"Questo mese",all:"Albo d oro",empty:"Nessun record in questo periodo.",openToss:"🏆 Classifica online",basis:i=>`solo ${i}`,basisAll:"tutte le modalità"}},Nc={ko:"🏆 Play 게임즈 랭킹",en:"🏆 Play Games ranking",ja:"🏆 Play ゲーム ランキング",zh:"🏆 Play 游戏排行榜",es:"🏆 Ranking de Play Juegos",pt:"🏆 Ranking do Play Games",de:"🏆 Play Spiele-Rangliste",fr:"🏆 Classement Play Jeux",it:"🏆 Classifica Play Giochi"};function Ds(){try{return window.MiniBridge?.pgsAvailable?.()===!0}catch{return!1}}function Up(){return co(ka)}let Cu=0;(async()=>{try{const i=await window.TossAdsBridge?.serverTime?.();typeof i=="number"&&i>0&&(Cu=i-Date.now())}catch{}})();function Bp(){return Date.now()+Cu}function Op(i){const e=new Date(i);return new Date(i+(540+e.getTimezoneOffset())*6e4)}function Ur(i){const e=String(i.getMonth()+1).padStart(2,"0"),t=String(i.getDate()).padStart(2,"0");return`${i.getFullYear()}-${e}-${t}`}function zp(i,e){const t=Op(e);if(i==="day")return Ur(t);if(i==="month")return Ur(t).slice(0,7);const n=new Date(t.getTime());return n.setDate(n.getDate()-(n.getDay()+6)%7),"W"+Ur(n)}const Gp=["day","week","month"];function Hp(i){const e=i.top??10,t=i.submitToToss!==!1&&!dn(),n=i.online?.enabled===!1?null:i.online?.boardId??Dp(i.storageKey),s=i.online?.kids===!0,o=Up(),r=ka[o]??ka.en,a=Ds()?{...r,openToss:Nc[o]??Nc.en}:r;let l=null;function c(){return t?Ds()||typeof window.TossAdsBridge?.openLeaderboard=="function":!1}function u(){return typeof document<"u"&&!!n&&!Er(s)&&!!Mr()}async function f(){if(Ds()){Tn("leaderboard_open",{via:"pgs"});try{window.MiniBridge.pgsShowLeaderboard()}catch(y){console.warn("[leaderboard] Play 랭킹 열기 실패",y)}return}try{await window.TossAdsBridge?.openLeaderboard?.()}catch(y){console.warn("[leaderboard] 랭킹 열기 실패",y)}}const d=()=>({day:{key:"",top:[]},week:{key:"",top:[]},month:{key:"",top:[]},best:null});function h(){try{const y=localStorage.getItem(i.storageKey);if(y===null)return d();const b=JSON.parse(y),S=d();return{day:b.day??S.day,week:b.week??S.week,month:b.month??S.month,best:b.best??null,seeded:b.seeded??!1,pgsSeeded:b.pgsSeeded??!1,all:b.all??[]}}catch{return d()}}function p(y){try{localStorage.setItem(i.storageKey,JSON.stringify(y))}catch{}}function v(y,b){return i.dir==="desc"?y>b:y<b}function g(y){const b=[...y];return b.sort((S,_)=>v(i.value(S),i.value(_))?-1:1),b.slice(0,e)}function m(y,b){const S=zp(b,Bp()),_=y[b];return _.key===S?_:{key:S,top:[]}}async function x(y){if(!t)return;const b=window.TossAdsBridge;if(b?.submitScore)try{l=await b.submitScore(String(i.tossValue?i.tossValue(y):y)),l!=="SUCCESS"&&console.warn("[leaderboard] 토스 제출 실패:",l)}catch(S){l="THREW",console.warn("[leaderboard] 토스 제출 예외",S)}}function T(y){if(!(!t||!Ds()))try{window.MiniBridge.pgsSubmitScore(y,String(i.tossValue?i.tossValue(y):y))}catch(b){console.warn("[leaderboard] Play 제출 예외",b)}}return{text:a,submit(y,b={}){const S=i.value(y);if(!Number.isFinite(S))return;const _=h();for(const N of Gp){const C=m(_,N);_[N]={key:C.key,top:g([...C.top,y])}}i.keepAllTime&&(_.all=g([..._.all??[],y]));const w=i.best?.()??null;let P;w!==null?P=S===w:P=_.best===null||v(S,_.best),P&&(_.best===null||!v(_.best,S))&&(_.best=S),p(_),Gf(i.storageKey,S),i.analyticsMode&&Tn("round_end",{mode:i.analyticsMode});const R=i.tossBest?.()??null,I=R===null||!v(R,S);P&&I&&b.toToss!==!1&&x(S),b.toToss!==!1&&T(S);const F=b.boardId??n;F&&typeof document<"u"&&Lp(F,S,{dir:i.dir,min:i.online?.min,max:i.online?.max,kids:s})},seed(y){if(!t||y===null||!Number.isFinite(y))return;if(Ds()){const S=h();if(S.pgsSeeded)return;S.pgsSeeded=!0,p(S),T(y);return}if(typeof window.TossAdsBridge?.submitScore!="function")return;const b=h();b.seeded||(b.seeded=!0,(b.best===null||v(y,b.best))&&(b.best=y),p(b),x(y))},list(y){return m(h(),y).top},allTime(){return h().all??[]},canOpenToss(){return u()||c()},async openToss(){if(u()&&n){Tn("leaderboard_open",{via:"online",board:n}),pf({title:r.openToss,boards:[{boardId:n,label:n,dir:i.dir,formatScore:y=>Fp(n,y,o,i.tossValue),localScores:y=>{if(y==="all"){const b=h().all??[];if(b.length)return b.map(_=>i.value(_));const S=i.best?.()??h().best;return S!==null&&Number.isFinite(S)?[S]:[]}return m(h(),y).top.map(b=>i.value(b))}}],client:Np,kids:s,lang:o});return}await f()},lastStatus(){return l}}}function Ru(i,e=5e3){const t=()=>window.setTimeout(i,e);document.readyState==="complete"?t():window.addEventListener("load",t,{once:!0})}function qn(){return window.MiniBridge?"android":window.TossAdsBridge?"toss":"web"}function Pu(){return window.__miniPortal??null}const Vp={async showInterstitial(){console.info("[ads] interstitial (noop)")},async showRewarded(){return console.info("[ads] rewarded (noop) -> earned"),"earned"}};function Dc(i,e,t){return new Promise(n=>{const s=setTimeout(()=>n(t),e);i.then(o=>{clearTimeout(s),n(o)},()=>{clearTimeout(s),n(t)})})}const Lu=12e3,Iu=45e3;function Wp(i){const e=t=>new Promise(n=>{const s=setTimeout(()=>n("unavailable"),t==="rewarded"?Iu:Lu);window.__miniAdDone=(o,r)=>{o===t&&(clearTimeout(s),window.__miniAdDone=void 0,i&&r!=="unavailable"&&i.noteShown(),n(r))}});return{async showInterstitial(){ys()||(window.MiniBridge.showInterstitial(),await e("interstitial"))},async showRewarded(){return window.MiniBridge.showRewarded(),e("rewarded")}}}function Br(){return wu()?{}:{...window.__tossAdGroups??{},...Vf()}}function qp(i){const e=Br(),t=window.TossAdsBridge;return Ru(()=>{if(i?.reached()){i.blockIfReached();return}const n=window.TossAdsBridge??t;if(!n)return;const s=ys();!s&&e.banner&&!n.isAdRestricted?.(e.banner)&&n.attachBanner(e.banner),!s&&e.interstitial&&!n.isAdRestricted?.(e.interstitial)&&n.preloadInterstitial(e.interstitial),e.rewarded&&!n.isAdRestricted?.(e.rewarded)&&n.preloadRewarded(e.rewarded)},1500),{async showInterstitial(){if(ys())return;const n=Br().interstitial,s=window.TossAdsBridge;if(!n||!s||s.isAdRestricted?.(n))return;await Dc(s.showInterstitial(n),Lu,!1)&&i?.noteShown(),!i?.reached()&&!s.isAdRestricted?.(n)&&s.preloadInterstitial(n)},async showRewarded(){const n=Br().rewarded,s=window.TossAdsBridge;if(!n||!s||s.isAdRestricted?.(n))return"unavailable";const o=await Dc(s.showRewarded(n),Iu,"unavailable");return o!=="unavailable"&&i?.noteShown(),!i?.reached()&&!s.isAdRestricted?.(n)&&s.preloadRewarded(n),o}}}function kc(i){const e=t=>async()=>{window.__miniAdBusy=(window.__miniAdBusy??0)+1;try{return await t()}finally{window.__miniAdBusy=Math.max(0,(window.__miniAdBusy??1)-1),window.__miniAdLastEnd=Date.now()}};return{showInterstitial:e(()=>i.showInterstitial()),showRewarded:e(()=>i.showRewarded())}}const Xp={async showInterstitial(){await wc("interstitial")},async showRewarded(){return await wc("rewarded"),"dismissed"}};function $p(i=qn()){switch(i){case"android":{ys()&&window.MiniBridge?.setAdsBlocked?.(!0);const e=mc(i);return e.blockIfReached(),kc(fc(pc(Wp(e),e)))}case"toss":{const e=mc(i);return e.blockIfReached(),kc(fc(pc(qp(e),e)))}default:return Eu()?Xp:Vp}}const Fc="promo.csv.v2",Uc="promo.csv.v1",Yp=10080*60*1e3;function Kp(i,e){return JSON.stringify({t:e,csv:i})}function Zp(i){if(!i)return null;try{const e=JSON.parse(i);if(!e||typeof e!="object")return null;const{t,csv:n}=e;return typeof t!="number"||!Number.isFinite(t)||typeof n!="string"||n===""?null:{t,csv:n}}catch{return null}}function jp(i){const e=i.maxAgeMs??Yp,t=i.cached;return!!t&&i.now-t.t>=0&&i.now-t.t<=e?{csv:t.csv,source:"cache"}:i.bundleCsv?{csv:i.bundleCsv,source:"bundle"}:t?{csv:t.csv,source:"stale-cache"}:i.legacyCsv?{csv:i.legacyCsv,source:"legacy-cache"}:{csv:null,source:"none"}}function Jp(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Qp(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function em(){const i=new Date;return i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate()}function Bc(i){return/^hub-|-hub$/.test(i)}function tm(i){return i.kids||/^hub-/.test(i.id)}const nm=["cert-hub","hub-arcade","hub-board","hub-edu","hub-quiz"];function Nu(i,e,t,n,s,o){const r=i.filter(h=>Bc(h.id));if(r.length>0){const h=m=>{if(!o?.length)return Number.POSITIVE_INFINITY;const x=o.indexOf(m);return x>=0?x:Number.POSITIVE_INFINITY},p=m=>e===null||m.pos===null?Number.POSITIVE_INFINITY:Math.abs(m.pos-e),v=r.map((m,x)=>({a:m,i:x,p:h(m.id)})).sort((m,x)=>m.p-x.p||p(m.a)-p(x.a)||m.i-x.i).map(m=>m.a),g=i.filter(m=>!Bc(m.id));return[...v,...Nu(g,e,t,n,s)]}const l=(e===null?[]:i.filter(h=>h.pos!==null)).slice().sort((h,p)=>Math.abs(h.pos-e)-Math.abs(p.pos-e)||h.pos-p.pos).slice(0,t),c=new Set(l.map(h=>h.id)),u=i.filter(h=>!c.has(h.id));for(let h=u.length-1;h>0;h--){const p=Math.floor(s()*(h+1));[u[h],u[p]]=[u[p],u[h]]}const f=u.slice(0,n+Math.max(0,t-l.length)),d=[];for(let h=0;h<Math.max(l.length,f.length);h++)h<l.length&&d.push(l[h]),h<f.length&&d.push(f[h]);return d.slice(0,t+n)}function im(i){return!!i&&i.kids===!0}function sm(i){const e=new Set;if(!i||typeof i.id!="string"||!i.id)return e;e.add(`hub-${i.id}`);for(const[t,n]of Object.entries(i.games??{}))e.add(t),n?.game&&e.add(n.game),n?.reg&&e.add(n.reg);return e}const om="https://fadongkwon.com/apps.csv",rm=["ko","en","ja","zh","es","pt","de","fr","it"],am=["ja","zh","es","pt","de","fr","it"],ar={ko:{title:"🎮 이런 앱도 있어요",more:"더보기",share:"📣 친구에게 알리기",shared:"✅ 공유했어요!"},en:{title:"🎮 More from us",more:"Show more",share:"📣 Tell a friend",shared:"✅ Shared!"},ja:{title:"🎮 こんなアプリもあります",more:"もっと見る",share:"📣 友だちに教える",shared:"✅ 共有しました!"},zh:{title:"🎮 还有这些应用",more:"查看更多",share:"📣 告诉朋友",shared:"✅ 已分享!"},es:{title:"🎮 Más de nosotros",more:"Ver más",share:"📣 Cuéntaselo a un amigo",shared:"✅ ¡Compartido!"},pt:{title:"🎮 Mais do nosso time",more:"Ver mais",share:"📣 Conte a um amigo",shared:"✅ Compartilhado!"},de:{title:"🎮 Mehr von uns",more:"Mehr anzeigen",share:"📣 Freunden zeigen",shared:"✅ Geteilt!"},fr:{title:"🎮 Nos autres apps",more:"Voir plus",share:"📣 Partager à un ami",shared:"✅ Partagé !"},it:{title:"🎮 Altre nostre app",more:"Mostra altro",share:"📣 Dillo a un amico",shared:"✅ Condiviso!"}};function Oc(i){const e=(i||navigator.language||"en").toLowerCase().split("-")[0]??"en";return rm.includes(e)?e:"en"}function Du(i){return i.lang?Oc(i.lang):i.ko!==void 0?i.ko?"ko":"en":Oc()}function lm(i,e){return e==="ko"?i.name:i.i18n[e]?.name||i.nameEn||i.name}function cm(i,e,t){return t==="toss"&&e==="ko"&&i.taglineToss?i.taglineToss:e==="ko"?i.tagline:i.i18n[e]?.tagline||i.taglineEn||i.tagline}function dm(i,e){return i.langs.length===0||i.langs.indexOf(e)>=0}function um(i){const e=i.trim().split(/\r?\n/);if(e.length<2)return[];const t=e[0].split(",").map(s=>s.trim()),n=(s,o)=>s[t.indexOf(o)]?.trim()??"";return e.slice(1).map(s=>s.split(",")).filter(s=>s.length>=t.length).map(s=>({id:n(s,"id"),name:n(s,"name"),tagline:n(s,"tagline"),emoji:n(s,"emoji"),playPackage:n(s,"play_package"),tossScheme:n(s,"toss_scheme"),play:n(s,"play")==="1",toss:n(s,"toss")==="1",icon:n(s,"icon"),nameEn:n(s,"name_en"),taglineEn:n(s,"tagline_en"),taglineToss:n(s,"tagline_toss"),pos:/^\d+$/.test(n(s,"pos"))?Number(n(s,"pos")):null,kids:n(s,"kids")==="1",langs:n(s,"langs").split(";").filter(o=>o!==""),i18n:am.reduce((o,r)=>(o[r]={name:n(s,`name_${r}`),tagline:n(s,`tagline_${r}`)},o),{})})).filter(s=>s.id!=="")}function hm(i,e,t,n,s){return i.filter(o=>o.id!==e&&(t==="toss"?o.toss:o.play)&&(!n||tm(o))&&dm(o,s))}function fm(i,e=qn()){e==="toss"?window.TossAdsBridge?.openMiniApp?window.TossAdsBridge.openMiniApp(i.tossScheme):location.href=i.tossScheme:e==="android"&&window.MiniBridge?.openStore?window.MiniBridge.openStore(i.playPackage):window.open(`https://play.google.com/store/apps/details?id=${i.playPackage}`,"_blank")}function pm(i,e){if(Pu()||dn())return;const t=Du(e),n=ar[t].share,s=document.createElement("button");s.className="btn secondary share-app-btn",s.textContent=n,s.addEventListener("click",()=>{e.share.share(e.message).then(o=>{o&&(s.textContent=ar[t].shared,setTimeout(()=>{s.textContent=n},2e3))})}),i.parentElement?.insertBefore(s,i)}const ku="promo.icons.v1",mm=8e3,gm=6e5;function Fu(){try{const i=localStorage.getItem(ku),e=i?JSON.parse(i):null;return e&&typeof e=="object"?e:{}}catch{return{}}}function vm(i){try{let e=JSON.stringify(i);const t=Object.keys(i);for(;e.length>gm&&t.length;)delete i[t.shift()],e=JSON.stringify(i);localStorage.setItem(ku,e)}catch{}}function _m(i,e){document.querySelectorAll("[data-promo-icon]").forEach(t=>{if(t.dataset.promoIcon!==i||t.querySelector(".promo-icon"))return;const n=t.querySelector(".promo-emoji");if(!n)return;const s=new Image;s.className="promo-icon",s.alt="",s.decoding="async",s.onload=()=>{n.style.display="none",t.insertBefore(s,n)},s.src=e})}const zc=new Set;async function xm(i){const e=Fu(),t=i.filter(n=>n&&!e[n]&&!zc.has(n));for(const n of t)zc.add(n);for(const n of t)try{const s=await fetch(n,{signal:Uu(mm)});if(!s.ok)continue;const o=await s.blob();if(o.size>6e4)continue;const r=await new Promise((a,l)=>{const c=new FileReader;c.onload=()=>a(String(c.result)),c.onerror=()=>l(c.error),c.readAsDataURL(o)});e[n]=r,vm(e),_m(n,r)}catch{}}const Gc=new Map;function ym(i,e){let t=Gc.get(i);return t||(t=bm(i,e),Gc.set(i,t)),t}function Uu(i){if(typeof AbortSignal.timeout=="function")return AbortSignal.timeout(i);const e=new AbortController;return window.setTimeout(()=>e.abort(),i),e.signal}async function bm(i,e){try{const t=await fetch(i,{signal:Uu(e),cache:"no-cache"});if(!t.ok)return null;const n=await t.text();return n.split(/\r?\n/)[0]?.includes("id")?n:null}catch{return null}}function wm(){try{return sm(window.__HUB_CFG__)}catch{return new Set}}function Sm(){try{return im(window.__HUB_CFG__)}catch{return!1}}function Mm(i,e){if(Pu()){i.replaceChildren(),i.hidden=!0;return}if(dn()){i.replaceChildren(),i.hidden=!0;return}const t=wm(),n=(e.kidsOnly??!1)||Sm(),s=e.platform??qn(),o=e.url??om,r=Du(e);n||Tm(i,r,s);const a=e.title??ar[r].title,l=e.place??"home",c={collapsed:[5,5],expanded:[25,25]};let u=!1,f="",d=[];const h=new Set;let p=null;const v=P=>{typeof IntersectionObserver=="function"&&(p?.disconnect(),p=new IntersectionObserver(R=>{for(const I of R){if(!I.isIntersecting)continue;const F=I.target,N=Number(F.dataset.promoIndex),C=P[N];!C||h.has(C.id)||(h.add(C.id),p?.unobserve(F),Tn("promo_impression",{from:e.selfId,to:C.id,i:N,place:l}))}},{threshold:.5}),i.querySelectorAll("[data-promo-index]").forEach(R=>p?.observe(R)))},g=P=>{f=P;const R=um(P),I=R.find(V=>V.id===e.selfId)?.pos??null,F=hm(R,e.selfId,s,n,r).filter(V=>!t.has(V.id));if(F.length===0){p?.disconnect(),i.innerHTML="";return}const[N,C]=c[u?"expanded":"collapsed"],D=Qp((em()^Jp(e.selfId))>>>0),z=Nu(F,I,N,C,D,s==="toss"&&!n?nm:void 0),H=!u&&F.length>z.length,O=Fu();i.innerHTML=`
      <div class="promo-head"><div class="promo-title">${a}</div></div>
      ${z.map((V,Y)=>`
        <button class="promo-row" data-promo-index="${Y}"${V.icon?` data-promo-icon="${V.icon}"`:""}>
          ${V.icon&&O[V.icon]?`<img class="promo-icon" src="${O[V.icon]}" alt="" decoding="async">`:`<span class="promo-emoji">${V.emoji}</span>`}
          <span class="promo-text">
            <span class="promo-name">${lm(V,r)}</span>
            <span class="promo-tagline">${cm(V,r,s)}</span>
          </span>
          <span class="promo-arrow">›</span>
        </button>`).join("")}
      ${H?`<button class="promo-more">${ar[r].more}</button>`:""}`,e.headerAction&&i.querySelector(".promo-head")?.appendChild(e.headerAction),i.querySelectorAll("[data-promo-index]").forEach(V=>{V.addEventListener("click",()=>{const Y=Number(V.dataset.promoIndex),J=z[Y];J&&(Tn("promo_click",{from:e.selfId,to:J.id,i:Y,place:l}),fm(J,s))})}),i.querySelector(".promo-more")?.addEventListener("click",()=>{Tn("promo_more",{from:e.selfId,place:l}),u=!0,g(f)}),v(z),d=z.map(V=>V.icon).filter(V=>!!V)};let m=null,x=null;try{m=localStorage.getItem(Fc),x=localStorage.getItem(Uc)}catch{}const T=Zp(m),y=jp({cached:T,legacyCsv:x,bundleCsv:e.fallbackCsv,now:Date.now()}),b=y.csv;b&&g(b);const S=T?Math.max(0,Math.round((Date.now()-T.t)/864e5)):-1;let _=!1;const w=()=>{_||(_=!0,ym(o,e.timeoutMs??1e4).then(P=>{let R="fail";if(P){R=P===b?"same":"saved";try{localStorage.setItem(Fc,Kp(P,Date.now())),localStorage.removeItem(Uc)}catch{R="store-fail"}}Tn("promo_registry",{from:e.selfId,used:y.source,age_d:S,result:R})}),xm(d))};Ru(w),window.setTimeout(w,2e4)}function Em(){if(typeof document>"u"||document.getElementById("mini-ra-style"))return;const i=document.createElement("style");i.id="mini-ra-style",i.textContent=`
.mini-ra-wrap{width:100%;margin:10px 0 12px;box-sizing:border-box;}
.mini-ra-card{
  all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;
  padding:13px 14px;border-radius:16px;cursor:pointer;-webkit-tap-highlight-color:transparent;
  background:var(--surface,#1b1d25);
  background:linear-gradient(135deg,color-mix(in srgb,var(--accent,#4f7cff) 14%,var(--surface,#1b1d25)),var(--surface,#1b1d25));
  border:1px solid color-mix(in srgb,var(--accent,#4f7cff) 34%,rgba(128,128,128,.24));
  color:var(--text,#f2f3f7);text-align:left;
  box-shadow:0 2px 10px rgba(0,0,0,.12);
  transition:transform .12s ease,border-color .15s ease;
}
.mini-ra-card:active{transform:scale(.985);}
.mini-ra-card:focus-visible{outline:2px solid var(--accent,#4f7cff);outline-offset:2px;}
.mini-ra-badge{
  flex:0 0 40px;width:40px;height:40px;border-radius:12px;
  display:flex;align-items:center;justify-content:center;
  background:linear-gradient(135deg,#3182f6,#6b5bff);
  box-shadow:0 4px 12px rgba(49,130,246,.32);
}
.mini-ra-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}
.mini-ra-title{font-size:14.5px;font-weight:700;letter-spacing:-0.01em;line-height:1.25;color:var(--text,#f2f3f7);}
.mini-ra-sub{font-size:12px;line-height:1.35;color:var(--text-dim,rgba(154,160,174,.92));opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.mini-ra-right{flex:0 0 auto;display:flex;align-items:center;gap:6px;}
.mini-ra-pill{
  padding:6px 11px;border-radius:999px;font-size:12.5px;font-weight:700;white-space:nowrap;
  background:linear-gradient(135deg,#3182f6,#5b6cff);color:#fff;
  box-shadow:0 2px 8px rgba(49,130,246,.28);
}
.mini-ra-chev{font-size:16px;opacity:.55;line-height:1;}
dialog.mini-ra-dialog{
  margin:auto auto 0;padding:0;border:none;background:transparent;
  width:min(100%,440px);max-width:100%;max-height:90dvh;overflow:visible;
  color:var(--text,#f2f3f7);
}
dialog.mini-ra-dialog:modal{overscroll-behavior:contain;}
dialog.mini-ra-dialog::backdrop{
  background:rgba(0,0,0,.58);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);
  overflow:hidden;overscroll-behavior:contain;
}
.mini-ra-sheet{
  background:var(--surface,#1b1d25);color:var(--text,#f2f3f7);
  border-radius:22px 22px 0 0;padding:12px 20px calc(20px + env(safe-area-inset-bottom,0px));
  box-shadow:0 -8px 36px rgba(0,0,0,.35);
  border-top:1px solid rgba(255,255,255,.08);
  display:flex;flex-direction:column;gap:12px;box-sizing:border-box;
}
@media (min-width:520px){
  dialog.mini-ra-dialog{margin:auto;}
  .mini-ra-sheet{border-radius:22px;padding:16px 22px 22px;}
}
.mini-ra-handle{width:36px;height:4px;border-radius:999px;background:rgba(128,128,128,.36);margin:0 auto 4px;}
.mini-ra-head{display:flex;align-items:center;gap:12px;}
.mini-ra-h1{margin:0;font-size:18px;font-weight:800;letter-spacing:-0.02em;line-height:1.25;}
.mini-ra-desc{margin:0;font-size:13.5px;line-height:1.5;opacity:.82;}
.mini-ra-list{
  margin:0;padding:12px 14px;list-style:none;border-radius:14px;
  background:rgba(128,128,128,.11);display:flex;flex-direction:column;gap:7px;
  font-size:13px;line-height:1.45;
}
.mini-ra-list li{display:flex;align-items:flex-start;gap:8px;}
.mini-ra-chk{color:#4f8cff;font-weight:800;flex:0 0 auto;}
.mini-ra-status{margin:0;font-size:12.5px;min-height:18px;color:var(--accent,#4f8cff);font-weight:600;text-align:center;}
.mini-ra-cta{
  all:unset;box-sizing:border-box;width:100%;height:50px;border-radius:14px;
  display:flex;align-items:center;justify-content:center;cursor:pointer;
  font-size:15px;font-weight:700;color:#fff;
  background:linear-gradient(135deg,#3182f6,#5b6cff);
  box-shadow:0 4px 16px rgba(49,130,246,.35);
  transition:transform .12s ease,opacity .15s ease;
}
.mini-ra-cta:active{transform:scale(.985);}
.mini-ra-cta:disabled{opacity:.55;cursor:default;}
.mini-ra-actions{display:flex;gap:8px;}
.mini-ra-sec{
  all:unset;box-sizing:border-box;flex:1;height:42px;border-radius:12px;
  display:flex;align-items:center;justify-content:center;cursor:pointer;
  font-size:13.5px;font-weight:600;color:var(--text,#f2f3f7);
  background:rgba(128,128,128,.14);border:1px solid rgba(128,128,128,.18);
  transition:opacity .15s ease;
}
.mini-ra-sec:disabled{opacity:.5;cursor:default;}
`,document.head.appendChild(i)}const Hc='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5L4.5 5.6v5.9c0 4.9 3.2 9.3 7.5 10.5 4.3-1.2 7.5-5.6 7.5-10.5V5.6L12 2.5z" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.2 12.1l2 2 3.8-4.1" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';function Tm(i,e,t){if(typeof document>"u"||!i.parentElement||document.getElementById("remove-ads-slot")||document.getElementById("mini-auto-remove-ads"))return;Em();const n=!!(dn()||window.__HUB_CFG__),o=rp({productId:n?Dl:xs,platform:t}),r=e==="ko",a=t==="toss",l=n?r?a?"₩3,190":"₩2,900":"$2.49":r?a?"₩1,650":"₩1,500":"$1.49",c=n?r?"허브 전체 광고 제거":"Remove All Hub Ads":r?"광고 없이 플레이":"Play Ad-Free",u=n?r?"허브 전 게임 광고 영구 제거":"Ad-free across all hub games":r?"배너·전면 광고 영구 제거":"No banner or interstitial ads",f=document.createElement("div");f.id="mini-auto-remove-ads",f.className="mini-ra-wrap";const d=document.createElement("button");d.type="button",d.className="mini-ra-card",d.innerHTML=`
    <span class="mini-ra-badge">${Hc}</span>
    <span class="mini-ra-body">
      <span class="mini-ra-title">${c}</span>
      <span class="mini-ra-sub">${u}</span>
    </span>
    <span class="mini-ra-right">
      <span class="mini-ra-pill">${l}</span>
      <span class="mini-ra-chev" aria-hidden="true">›</span>
    </span>`,f.appendChild(d);const h=()=>{const p=o.supported()&&!o.isRemoved();f.hidden=!p};d.addEventListener("click",()=>{document.getElementById("mini-auto-ra-sheet")?.remove();const p=document.createElement("dialog");p.id="mini-auto-ra-sheet",p.className="mini-ra-dialog",p.setAttribute("closedby","any"),p.setAttribute("aria-labelledby","auto-ra-title");const v=n?r?"허브 전체 광고 제거":"Remove All Hub Ads":r?"광고 없이 집중하세요":"Play without interruptions",g=n?r?"한 번 결제하면 이 허브의 모든 게임에서 배너와 전면 광고가 영구적으로 사라집니다.":"One-time purchase permanently removes banner & interstitial ads across all games in this hub.":r?"한 번 결제하면 배너와 전면 광고가 영구적으로 사라집니다.":"One-time purchase permanently removes banner and interstitial ads.",m=r?[n?"허브 내 모든 게임의 배너·전면 광고 영구 제거":"배너·전면 광고 영구 제거","구독 없는 1회 결제로 평생 적용","힌트·충전 등 보상형 광고는 원할 때만 선택 이용"]:[n?"Removes banner & interstitial ads in every hub game":"Permanently removes banner & interstitial ads","One-time purchase — no subscription","Optional rewarded ads remain available when you choose"];p.innerHTML=`<div class="mini-ra-sheet">
      <div class="mini-ra-handle" aria-hidden="true"></div>
      <div class="mini-ra-head">
        <div class="mini-ra-badge">${Hc}</div>
        <h1 id="auto-ra-title" class="mini-ra-h1">${v}</h1>
      </div>
      <p class="mini-ra-desc">${g}</p>
      <ul class="mini-ra-list">
        ${m.map(_=>`<li><span class="mini-ra-chk" aria-hidden="true">✓</span><span>${_}</span></li>`).join("")}
      </ul>
      <p id="auto-ra-st" class="mini-ra-status" aria-live="polite"></p>
      <button type="button" id="auto-ra-buy" class="mini-ra-cta" autofocus>${r?`광고 제거하기 · ${l}`:`Remove Ads · ${l}`}</button>
      <div class="mini-ra-actions">
        <button type="button" id="auto-ra-rst" class="mini-ra-sec">${r?"이전 구매 복원":"Restore Purchase"}</button>
        <button type="button" id="auto-ra-cls" class="mini-ra-sec">${r?"닫기":"Close"}</button>
      </div>
    </div>`,document.body.appendChild(p);const x=p.querySelector("#auto-ra-st"),T=p.querySelector("#auto-ra-buy"),y=p.querySelector("#auto-ra-rst"),b=p.querySelector("#auto-ra-cls"),S=()=>{p.open?p.close():p.remove()};if(p.addEventListener("close",()=>p.remove(),{once:!0}),!("closedBy"in HTMLDialogElement.prototype)){const _=P=>{const R=p.querySelector(".mini-ra-sheet");if(!R)return!1;const I=R.getBoundingClientRect();return P.clientX<I.left||P.clientX>I.right||P.clientY<I.top||P.clientY>I.bottom};let w=!1;p.addEventListener("pointerdown",P=>{w=_(P)}),p.addEventListener("pointerup",P=>{w&&_(P)&&S()})}b.addEventListener("click",S),T.addEventListener("click",async()=>{T.disabled=y.disabled=!0,T.textContent=r?"결제 진행 중…":"Processing…",x.textContent="",await o.purchase()?(x.textContent=r?"광고 제거가 적용되었습니다!":"Ads have been removed!",h(),window.setTimeout(S,900)):(x.textContent=r?"결제가 취소되었거나 완료되지 않았습니다.":"Purchase cancelled or failed.",T.disabled=y.disabled=!1,T.textContent=r?`광고 제거하기 · ${l}`:`Remove Ads · ${l}`)}),y.addEventListener("click",async()=>{T.disabled=y.disabled=!0,x.textContent="",await o.restore()?(x.textContent=r?"이전 구매가 복원되었습니다!":"Purchase restored!",h(),window.setTimeout(S,900)):(x.textContent=r?"복원할 구매 내역이 없습니다.":"No previous purchase found.",T.disabled=y.disabled=!1)}),typeof p.showModal=="function"?p.showModal():p.setAttribute("open","")}),i.parentElement.insertBefore(f,i),h(),o.sync().then(h)}const Am=`id,name,tagline,emoji,play_package,toss_scheme,play,toss,name_en,tagline_en,icon,tagline_toss,tags,pos,kids,released,langs,name_ja,tagline_ja,name_zh,tagline_zh,name_es,tagline_es,name_pt,tagline_pt,name_de,tagline_de,name_fr,tagline_fr,name_it,tagline_it
juice-spinner,주스 스피너,오늘 주스는 누가 쏠까? 복불복 룰렛,🧃,com.fadongkwon.juice_spinner_ad,intoss://juice-spinner,1,0,Juice Spinner,Who buys the juice? Party roulette,https://fadongkwon.com/app-icons/juice-spinner.png,,파티;복불복;룰렛;모임;캐주얼,279,0,2025-03-15,ko;en;zh;ja;fr;it;es,,今日のジュースは誰のおごり？ ルーレットで決着,,今天的饮料谁请客？ 转盘说了算,,¿Quién paga el zumo? Ruleta de fiesta,,,,,,Qui paie les jus ? Roulette de soirée,,Chi offre il succo? Roulette per feste
spin-the-bottle,병 돌리기,모임을 달구는 병 돌리기 복불복,🍾,com.fadongkwon.spin_the_bottle_ad,intoss://spin-the-bottle,1,0,Spin the Bottle,The party classic bottle spin,https://fadongkwon.com/app-icons/spin-the-bottle.png,,파티;복불복;룰렛;모임;캐주얼,280,0,2024-12-29,ko;en;zh;ja;fr;it;es,,場が盛り上がるボトル回し,,派对必备的转瓶子游戏,,El clásico juego de la botella,,,,,,Le classique du tourne-bouteille,,Il classico gioco della bottiglia
saju-lotto,사주로또,내 사주로 뽑는 로또 번호,🔮,com.fadongkwon.saju_lotto,intoss://saju-lucky-number,1,1,Saju Lotto,Lucky lotto numbers from your saju,https://fadongkwon.com/app-icons/saju-lotto.png,,운세;사주;로또;콘텐츠;재미,847,0,2026-08-06,ko;en;ja;zh;es;pt;de;fr;it,ロト番号ジェネレーター,四柱推命で選ぶロト番号,乐透号码生成器,用生辰八字挑选乐透号码,Números de Lotería,Números de lotería según tu carta natal,Números da Loteria,Números da loteria pelo seu mapa natal,Lotto Zahlengenerator,Lottozahlen aus deinem Geburtsbild,Numéros de Loto,Numéros de loto tirés de votre thème,Numeri della Lotto,Numeri del lotto dal tuo tema natale
reaction,반응속도 챌린지,당신의 반응속도는 몇 ms?,⚡,com.fadongkwon.reaction,intoss://reaction-challenge,1,1,Reaction Challenge,How fast can you tap?,https://fadongkwon.com/app-icons/reaction.png,,게임;캐주얼;반응속도;순발력;기록도전,636,1,2026-08-16,ko;en;ja;zh;es;pt;de;fr;it,反応速度チャレンジ,あなたの反応速度は何ミリ秒？,反应速度挑战,你的反应速度是多少毫秒？,Reto de Reflejos,¿Cuántos milisegundos tardas?,Desafio de Reflexos,Quantos milissegundos você leva?,Reaktions-Challenge,Wie schnell tippst du wirklich?,Défi Réflexes,Quel est votre temps de réaction ?,Sfida di Riflessi,Qual è il tuo tempo di reazione?
memory-card,기억력 카드,카드를 뒤집어 짝을 맞추세요!,🃏,com.fadongkwon.memory_card,intoss://memory-card,1,0,Memory Cards,Flip and match the pairs!,https://fadongkwon.com/app-icons/memory-card.png,,게임;캐주얼;기억력;두뇌;기록도전,624,1,2026-08-16,ko;en;ja;zh;es;pt;de;fr;it,記憶力カード,カードをめくってペアを揃えよう,记忆翻牌,翻开卡片找出配对,Cartas de Memoria,Voltea las cartas y forma parejas,Cartas da Memória,Vire as cartas e forme os pares,Memory-Karten,Karten umdrehen und Paare finden,Cartes Mémoire,Retournez les cartes et trouvez les paires,Carte Memoria,Gira le carte e trova le coppie
math-monsters,수학 몬스터,문제를 풀어 몬스터를 잡아라!,👾,com.fadongkwon.math_monsters,intoss://math-monsters,1,1,Math Monsters,Solve problems to catch monsters!,https://fadongkwon.com/app-icons/math-monsters.png,,교육;아이학습;수학;몬스터;두뇌,558,1,2026-08-25,ko;en;ja;zh;es;pt;de;fr;it,さんすうモンスター,計算を解いてモンスターを捕まえよう,数学怪兽,解开算式抓住怪兽,Monstruos Matemáticos,Resuelve cuentas y atrapa monstruos,Monstros da Matemática,Resolva as contas e pegue monstros,Mathe-Monster,Rechne richtig und fang Monster,Monstres des Maths,Calcule et attrape les monstres,Mostri Matematici,Risolvi i calcoli e cattura i mostri
hangul-monsters,한글 몬스터,몬스터를 잡으며 배우는 한글!,🗣️,com.fadongkwon.hangul_monsters,intoss://hangul-monsters,1,1,Hangul Monsters,Say it right and catch monsters!,https://fadongkwon.com/app-icons/hangul-monsters.png,듣고 맞히며 배우는 한글!,교육;아이학습;한글;몬스터;듣기,509,1,2026-08-23,ko;en;ja;zh;es;pt;de;fr;it,ハングルモンスター,正しく発音してモンスターを捕まえよう,韩文怪兽,读对发音抓住怪兽,Monstruos del Hangul,Pronuncia bien y atrapa monstruos,Monstros do Hangul,Fale certo e pegue os monstros,Hangul-Monster,Sprich richtig und fang Monster,Monstres du Hangul,Prononce bien et attrape les monstres,Mostri dell\\,Pronuncia bene e cattura i mostri
nursing-quiz,간호조무사 모의고사,국가시험 대비 2400+ 문항 문제은행,🩺,com.fadongkwon.nursing_quiz,intoss://nursing-quiz,1,0,Nursing Exam Bank,Korean nursing exam question bank,https://fadongkwon.com/app-icons/nursing-quiz.png,,교육;시험;자격증;문제은행,435,0,2026-08-23,ko,,,,,,,,,,,,,,
tarot,타로 운세,카드 한 장으로 보는 오늘의 흐름,🔮,com.fadongkwon.tarot,intoss://fadong-tarot,1,1,Tarot Fortune,Your daily flow in a single card,https://fadongkwon.com/app-icons/tarot.png,,운세;타로;카드;콘텐츠;재미,843,0,2026-08-28,ko;en;ja;zh;es;pt;de;fr;it,タロット占い,カード1枚で今日の運気をチェック,塔罗运势,抽一张牌看看今天的运势,Tarot Fortune,Elige una carta para ver el flujo de hoy,Tarot Fortune,Escolha uma carta para ver o fluxo de hoje,Tarot Fortune,Zieh eine Karte für den heutigen Verlauf,Tarot Fortune,Tirez une carte pour voir le flux du jour,Tarot Fortune,Scegli una carta per il flusso di oggi
tarot-ping,운세 타로핑,귀여운 카드로 보는 오늘의 운세,🩷,com.fadongkwon.tarot_ping,intoss://fadong-tarot-ping,1,1,Tarot Ping,Your day in one cute card,https://fadongkwon.com/app-icons/tarot-ping.png,,운세;타로;카드;콘텐츠;재미,844,0,2026-08-28,ko;en;ja;zh;es;pt;de;fr;it,Tarot Ping,かわいいカードで今日の運勢,Tarot Ping,用可爱塔罗看今天运势,Tarot Ping,Tu día en una carta adorable,Tarot Ping,Seu dia em uma carta fofa,Tarot Ping,Dein Tag in einer süßen Karte,Tarot Ping,Votre journée en une carte mignonne,Tarot Ping,La tua giornata in una carta carina
sudoku,스도쿠,매일 만나는 오늘의 스도쿠,9️⃣,com.fadongkwon.sudoku,intoss://sudoku-daily,1,1,Sudoku,Your daily sudoku workout,https://fadongkwon.com/app-icons/sudoku.png,,게임;퍼즐;두뇌;숫자;데일리,612,1,2026-09-04,ko;en;ja;zh;es;pt;de;fr;it,ナンプレ,毎日新しいナンプレを1問,数独,每天一局新数独,Sudoku,Tu sudoku de cada día,Sudoku,O seu sudoku de cada dia,Sudoku,Dein tägliches Sudoku,Sudoku,Votre sudoku du jour,Sudoku,Il tuo sudoku quotidiano
nonogram,노노그램,숫자 힌트로 그림을 밝히는 퍼즐,🧩,com.fadongkwon.nonogram,intoss://nonogram-daily,1,1,Nonogram,Reveal pixel art with number clues,https://fadongkwon.com/app-icons/nonogram.png,,게임;퍼즐;두뇌;그림;데일리,611,1,2026-09-04,ko;en;ja;zh;es;pt;de;fr;it,ノノグラム,数字のヒントで絵を浮かび上がらせる,数织,靠数字提示还原图案,Nonograma,Descubre el dibujo con pistas numéricas,Nonograma,Revele o desenho com dicas numéricas,Nonogramm,Enthülle das Bild mit Zahlenhinweisen,Nonogramme,Révélez l'image grâce aux chiffres,Nonogramma,Svela il disegno con indizi numerici
lights-off,불끄기 퍼즐,모든 불을 꺼라! 두뇌 토글 퍼즐,💡,com.fadongkwon.lights_off,intoss://lights-off,1,1,All Lights Off,Turn off every light!,https://fadongkwon.com/app-icons/lights-off.png,,게임;퍼즐;두뇌;캐주얼;데일리,577,1,2026-09-04,ko;en;ja;zh;es;pt;de;fr;it,ライト消しパズル,すべてのライトを消す頭脳パズル,关灯谜题,关掉所有灯的益智谜题,Apaga las Luces,¡Apaga todas las luces!,Apague as Luzes,Apague todas as luzes!,Alle Lichter Aus,Schalte alle Lichter aus!,Toutes Lumières Éteintes,Éteignez toutes les lumières !,Spegni le Luci,Spegni tutte le luci!
hangul-word,단어 맞추기,여섯 자모로 한글 단어 추리!,📝,com.fadongkwon.hangul_word,intoss://hangul-word,1,1,Hangul Word Guess,Guess the Korean word in six jamo,https://fadongkwon.com/app-icons/hangul-word.png,,게임;퍼즐;단어;한글;데일리,581,1,2026-09-04,ko;en;ja;zh;es;pt;de;fr;it,ハングル単語当て,6つの字母からハングル単語を推理,韩文单词猜谜,用六个字母推理韩文单词,Palabra Hangul,Adivina la palabra coreana en seis jamo,Palavra Hangul,Adivinhe a palavra coreana em seis jamo,Hangul-Worträtsel,Errate das koreanische Wort aus sechs Jamo,Mot Hangul,Devinez le mot coréen en six jamo,Parola Hangul,Indovina la parola coreana in sei jamo
tap-bird,탭 버드,탭해서 장애물 사이를 날아라!,🐤,com.fadongkwon.tap_bird,intoss://tap-bird,1,1,Tap Bird,Tap to fly through the gaps!,https://fadongkwon.com/app-icons/tap-bird.png,,게임;캐주얼;아케이드;순발력;반응속도;기록도전,686,1,2026-09-04,ko;en;ja;zh;es;pt;de;fr;it,タップバード,タップして障害物の間を飛び抜けよう,点点鸟,点击穿越障碍物,Tap Bird,¡Toca para volar entre los obstáculos!,Tap Bird,Toque para voar entre os obstáculos!,Tap Bird,Tippe und flieg durch die Lücken!,Tap Bird,Touchez pour voler entre les obstacles !,Tap Bird,Tocca e vola tra gli ostacoli!
sky-jump,하늘 점프,발판을 밟고 무한히 높이!,🚀,com.fadongkwon.sky_jump,intoss://sky-jump,1,1,Sky Jump,Bounce higher and higher!,https://fadongkwon.com/app-icons/sky-jump.png,,게임;캐주얼;아케이드;점프;기록도전,687,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,スカイジャンプ,足場を踏んでどこまでも高く,天空跳跃,踩着踏板不断向上,Salto al Cielo,Salta de plataforma en plataforma,Salto no Céu,Pule de plataforma em plataforma,Himmelssprung,Spring von Plattform zu Plattform,Saut Céleste,Sautez de plateforme en plateforme,Salto nel Cielo,Salta di piattaforma in piattaforma
solitaire,솔리테어,클래식 카드 게임의 정석,♠️,com.fadongkwon.solitaire,intoss://solitaire-classic,1,1,Solitaire,The timeless classic card game,https://fadongkwon.com/app-icons/solitaire.png,,게임;카드;클래식;퍼즐;시간때우기,705,0,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,ソリティア,定番のソリティアをいつでも,纸牌接龙,经典纸牌接龙,Solitario,El clásico solitario de siempre,Paciência,O clássico jogo de paciência,Solitär,Der zeitlose Klassiker Solitär,Solitaire,Le grand classique du solitaire,Solitario,L'intramontabile solitario
number-tap,순발력 숫자판,숫자를 순서대로 빠르게 탭!,🔢,com.fadongkwon.number_tap,intoss://number-tap-rush,1,1,Number Rush,Tap the numbers in order - fast!,https://fadongkwon.com/app-icons/number-tap.png,,게임;캐주얼;순발력;반응속도;기록도전,635,1,2026-09-04,ko;en;ja;zh;es;pt;de;fr;it,数字タッチ,数字を順番に素早くタップ,数字速点,按顺序快速点数字,Números al Toque,Toca los números en orden y rápido,Números no Toque,Toque nos números em ordem e rápido,Zahlen-Tapp,Tippe die Zahlen der Reihe nach,Chiffres Express,Touchez les chiffres dans l'ordre,Numeri Veloci,Tocca i numeri in ordine e in fretta
game-2048,2048,숫자를 합쳐 2048을 만들어라!,🔢,com.fadongkwon.game_2048,intoss://game-2048,1,1,2048,Merge the tiles to reach 2048!,https://fadongkwon.com/app-icons/game-2048.png,,게임;퍼즐;두뇌;캐주얼;데일리,578,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,2048,数字を合わせて2048を作ろう,2048,合并数字凑出2048,2048,Une los números hasta llegar a 2048,2048,Junte os números até chegar a 2048,2048,Schiebe gleiche Zahlen bis zur 2048,2048,Fusionnez les nombres jusqu'à 2048,2048,Unisci i numeri fino a 2048
slide-puzzle,숫자 퍼즐,타일을 밀어 순서대로 맞추기,🧩,com.fadongkwon.slide_puzzle,intoss://slide-puzzle-15,1,1,Number Slide,Slide the tiles into order!,https://fadongkwon.com/app-icons/slide-puzzle.png,,게임;퍼즐;두뇌;클래식;데일리,604,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,数字スライドパズル,タイルをスライドして順番に並べる,数字华容道,滑动方块排好顺序,Puzle Deslizante,Desliza las fichas hasta ordenarlas,Quebra-Cabeça Deslizante,Deslize as peças até ordená-las,Schiebepuzzle,Schiebe die Kacheln in Reihenfolge,Puzzle Coulissant,Faites glisser les tuiles dans l'ordre,Puzzle Scorrevole,Fai scorrere le tessere in ordine
minesweeper,지뢰찾기,숫자 힌트로 지뢰를 피해라,💣,com.fadongkwon.minesweeper,intoss://minesweeper-classic,1,1,Minesweeper,Clear the field without hitting a mine,https://fadongkwon.com/app-icons/minesweeper.png,,게임;퍼즐;두뇌;클래식;데일리,603,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,マインスイーパー,数字を頼りに地雷を避けよう,扫雷,看数字避开地雷,Buscaminas,Esquiva las minas leyendo los números,Campo Minado,Desvie das minas lendo os números,Minesweeper,Weiche den Minen mit den Zahlen aus,Démineur,Évitez les mines grâce aux chiffres,Campo Minato,Evita le mine leggendo i numeri
snake,뱀 게임,먹이를 먹고 길어지는 클래식,🐍,com.fadongkwon.snake,intoss://snake-classic,1,1,Snake,Eat and grow without biting yourself!,https://fadongkwon.com/app-icons/snake.png,,게임;아케이드;클래식;순발력;기록도전,778,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,スネークゲーム,エサを食べて伸びる定番ゲーム,贪吃蛇,吃食变长的经典贪吃蛇,Snake,Come y crece sin morderte,Jogo da Cobrinha,Coma e cresça sem se morder,Snake,Friss und wachse ohne dich zu beißen,Snake,Mangez et grandissez sans vous mordre,Snake,Mangia e cresci senza morderti
breakout,벽돌깨기,공을 튕겨 벽돌을 모두 깨라,🧱,com.fadongkwon.breakout,intoss://breakout,1,1,Brick Breaker,Bounce the ball and clear the bricks,https://fadongkwon.com/app-icons/breakout.png,,게임;아케이드;클래식;순발력;기록도전,777,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,ブロック崩し,ボールを弾ませてブロックを全部壊そう,打砖块,弹球打碎所有砖块,Rompe Ladrillos,Rebota la bola y rompe los ladrillos,Quebra-Blocos,Rebata a bola e quebre os tijolos,Ballerburg,Lass den Ball alle Steine zerlegen,Casse-Briques,Faites rebondir la balle et cassez tout,Spacca Mattoni,Fai rimbalzare la palla e rompi tutto
pixel-pong,픽셀 탁구,AI 또는 친구와 1:1 탁구 대결,🏓,com.fadongkwon.pixel_pong,intoss://pixel-pong,1,0,Pixel Pong,1v1 table tennis vs AI or a friend,https://fadongkwon.com/app-icons/pixel-pong.png,,게임;아케이드;클래식;대전;2인,791,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,ピクセル卓球,AIか友だちと1対1の卓球対決,像素乒乓,和AI或好友1对1乒乓对决,Pixel Pong,Ping pong 1vs1 con la IA o un amigo,Pixel Pong,Pingue-pongue 1v1 com a IA ou um amigo,Pixel Pong,Tischtennis 1vs1 gegen KI oder Freund,Pixel Pong,Ping-pong 1v1 contre l'IA ou un ami,Pixel Pong,Ping pong 1v1 contro IA o un amico
tower-stack,타워 쌓기,타이밍 맞춰 블록을 높이 쌓자,🏗️,com.fadongkwon.tower_stack,intoss://tower-stack-game,1,1,Tower Stack,Tap in time and stack it high!,https://fadongkwon.com/app-icons/tower-stack.png,,게임;아케이드;순발력;캐주얼;기록도전,663,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,タワースタック,タイミングよくブロックを高く積もう,叠塔大师,掌握时机把方块叠高,Torre Apilada,Toca en el momento justo y apila alto,Torre Empilhada,Toque na hora certa e empilhe alto,Turmstapel,Tippe im richtigen Moment und stapel hoch,Tour Empilée,Touchez au bon moment et empilez haut,Torre Impilata,Tocca al momento giusto e impila in alto
gomoku,오목,다섯 알을 먼저 이어라,⚫,com.fadongkwon.gomoku,intoss://gomoku,1,1,Gomoku,Connect five to win,https://fadongkwon.com/app-icons/gomoku.png,,게임;보드;클래식;대전;두뇌,710,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,五目並べ,先に五つ並べたら勝ち,五子棋,先连成五子者胜,Gomoku,Conecta cinco antes que nadie,Gomoku,Conecte cinco antes do adversário,Gomoku,Verbinde als Erster fünf Steine,Gomoku,Alignez cinq pions avant l'adversaire,Gomoku,Allinea cinque pedine per primo
rock-paper-scissors,가위바위보,AI와 친구와 즐기는 가위바위보,✌️,com.fadongkwon.rock_paper_scissors,intoss://rock-paper-scissors,1,0,Rock Paper Scissors,Classic hand game vs AI or a friend,https://fadongkwon.com/app-icons/rock-paper-scissors.png,,게임;캐주얼;대전;2인;순발력,631,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,じゃんけん,AIや友だちと楽しむじゃんけん,剪刀石头布,和AI或好友玩剪刀石头布,Piedra Papel Tijera,Piedra papel o tijera con IA o amigos,Pedra Papel Tesoura,Pedra papel ou tesoura com IA ou amigos,Schere Stein Papier,Schere Stein Papier gegen KI oder Freunde,Pierre Feuille Ciseaux,Pierre feuille ciseaux contre IA ou amis,Sasso Carta Forbice,Sasso carta forbici con IA o amici
whack-a-mole,두더지 잡기,튀어나오는 두더지를 재빨리 탭!,🐹,com.fadongkwon.whack_a_mole,intoss://mole-tap,1,1,Mole Tap,Tap the moles before they hide!,https://fadongkwon.com/app-icons/whack-a-mole.png,,게임;캐주얼;순발력;아케이드;기록도전,664,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,モグラたたき,飛び出すモグラを素早くタップ,打地鼠,快速点击冒头的地鼠,Toca el Topo,Toca los topos antes de que se escondan,Toque na Toupeira,Toque nas toupeiras antes que sumam,Maulwurf-Tapp,Tippe die Maulwürfe bevor sie abtauchen,Tape la Taupe,Tapez les taupes avant qu'elles filent,Tocca la Talpa,Colpisci le talpe prima che spariscano
sequence-memory,순서 기억,불빛 순서를 기억해 따라 누르기,🎵,com.fadongkwon.sequence_memory,intoss://sequence-memory,1,1,Sequence Memory,Remember and repeat the pattern,https://fadongkwon.com/app-icons/sequence-memory.png,,게임;두뇌;기억력;캐주얼;데일리,576,1,2026-09-08,ko;en;ja;zh;es;pt;de;fr;it,順番メモリー,光る順番を覚えて同じように押す,顺序记忆,记住灯光顺序再按一遍,Memoria de Secuencias,Memoriza la secuencia de luces y repítela,Memória de Sequência,Memorize a sequência de luzes e repita,Sequenz-Gedächtnis,Merke dir die Lichtfolge und tippe nach,Mémoire de Séquence,Mémorisez la séquence puis reproduisez-la,Memoria di Sequenza,Memorizza la sequenza di luci e ripetila
daily-history,매일 한국사,하루 한 문제로 쌓는 한국사,📜,com.fadongkwon.daily_history,intoss://daily-history,1,0,Daily Korean History,One Korean history question a day,https://fadongkwon.com/app-icons/daily-history.png,,퀴즈;한국사;교육;상식;데일리,315,0,2026-09-21,ko,,,,,,,,,,,,,,
daily-econ,매일 경제 상식,하루 한 문제로 배우는 돈 공부,💰,com.fadongkwon.daily_econ,intoss://daily-econ,1,0,Daily Money Quiz,One money question a day,https://fadongkwon.com/app-icons/daily-econ.png,,퀴즈;경제;재테크;교육;데일리,395,0,2026-09-22,ko,,,,,,,,,,,,,,
car-lotto,차번호 로또,내 차 번호로 뽑는 로또 번호,🚗,com.fadongkwon.car_lotto,intoss://car-lotto,1,0,Car Number Lotto,Lotto numbers from your plate,https://fadongkwon.com/app-icons/car-lotto.png,,로또;운세;번호;콘텐츠;재미,848,0,2026-09-21,ko,,,,,,,,,,,,,,
star-lotto,별자리 로또,내 별자리 행운수로 뽑는 번호,✨,com.fadongkwon.star_lotto,intoss://star-lotto,1,0,Star Lotto,Lotto numbers from your zodiac sign,https://fadongkwon.com/app-icons/star-lotto.png,,로또;운세;별자리;콘텐츠,886,0,2026-09-21,ko,,,,,,,,,,,,,,
lotto-saving,로또 대신 저축,로또 살 돈을 모았다면 얼마일까,🏦,com.fadongkwon.lotto_saving,intoss://lotto-saving,1,0,Save Instead of Lotto,What if you saved it instead,https://fadongkwon.com/app-icons/lotto-saving.png,,재테크;저축;로또;시뮬레이터;계산,950,0,2026-09-21,ko,,,,,,,,,,,,,,
name-lotto,내 이름 로또,내 이름의 오행으로 뽑는 번호,✍️,com.fadongkwon.name_lotto,intoss://name-lotto,1,0,Name Lotto,Lotto numbers from your name,https://fadongkwon.com/app-icons/name-lotto.png,,로또;운세;이름;오행;콘텐츠,916,0,2026-09-21,ko,,,,,,,,,,,,,,
block-fill,블록 채우기,조각을 채워 줄을 지우는 블록 퍼즐,🟦,com.fadongkwon.block_fill,intoss://block-fill,1,1,Block Fill,Place blocks and clear the lines,https://fadongkwon.com/app-icons/block-fill.png,,게임;퍼즐;두뇌;블록;캐주얼,616,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,ブロック埋め,ブロックを置いて列を消すパズル,方块填充,放置方块消除整行的益智游戏,Llena Bloques,Coloca bloques y limpia las líneas,Preencha os Blocos,Encaixe blocos e limpe as linhas,Blöcke füllen,Blöcke setzen und Reihen leeren,Remplis les Blocs,Placez des blocs et videz les lignes,Riempi i Blocchi,Piazza i blocchi e svuota le righe
merge-pop,머지 팝,같은 것끼리 합쳐 더 크게 키우기,🍒,com.fadongkwon.merge_pop,intoss://merge-pop,1,0,Merge Pop,Drop and merge to grow bigger,https://fadongkwon.com/app-icons/merge-pop.png,,게임;퍼즐;머지;캐주얼;물리,608,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,マージポップ,同じもの同士を合体させて大きく,合并啵啵,相同的合在一起越变越大,Fusión Pop,Suelta y fusiona para crecer,Fusão Pop,Solte e funda para crescer,Fusions-Pop,Fallen lassen und verschmelzen,Fusion Pop,Lâchez et fusionnez pour grandir,Fusione Pop,Lascia cadere e fondi per crescere
make-ten,10 만들기,묶어서 합이 10이면 펑! 2분 숫자 퍼즐,🔟,com.fadongkwon.make_ten,intoss://make-ten-puzzle,1,1,Make Ten,Box numbers that sum to ten,https://fadongkwon.com/app-icons/make-ten.png,,게임;퍼즐;숫자;두뇌;순발력,699,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,10をつくろう,囲んで合計10で消す2分パズル,凑十,框选数字凑成10就消除,Suma Diez,Agrupa números que sumen diez,Soma Dez,Agrupe números que somem dez,Zehn machen,Zahlen markieren die zehn ergeben,Fais Dix,Encadrez des nombres qui font dix,Fai Dieci,Racchiudi numeri che fanno dieci
bubble-pop,버블 팝,조준해서 같은 색 세 개를 터뜨려요,🫧,com.fadongkwon.bubble_pop,intoss://bubble-pop-game,1,1,Bubble Pop,Aim and pop three of a color,https://fadongkwon.com/app-icons/bubble-pop.png,,게임;아케이드;캐주얼;조준;클래식,656,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,バブルポップ,狙って同じ色3つを割ろう,泡泡啪,瞄准后消除三个同色泡泡,Revienta Burbujas,Apunta y revienta tres del mismo color,Estoura Bolhas,Mire e estoure três da mesma cor,Blasenplatzer,Zielen und drei gleiche platzen,Éclate-Bulles,Visez et éclatez trois de même couleur,Scoppia Bolle,Mira e scoppia tre dello stesso colore
box-push,상자 밀기,상자를 밀어 제자리에 넣는 두뇌 퍼즐,📦,com.fadongkwon.box_push,intoss://box-push,1,1,Box Push,Push every box onto its spot,https://fadongkwon.com/app-icons/box-push.png,,게임;퍼즐;두뇌;레벨;클래식,695,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,箱押しパズル,箱を押してゴールへ運ぶ頭脳パズル,推箱子,推动箱子到目标位置的益智游戏,Empuja Cajas,Empuja cada caja a su sitio,Empurra Caixas,Empurre cada caixa ao seu lugar,Kisten schieben,Schiebe jede Kiste ins Ziel,Pousse-Caisses,Poussez chaque caisse à sa place,Spingi Casse,Spingi ogni scatola al suo posto
reversi,리버시,끼워서 뒤집고 판을 내 색으로,⚪,com.fadongkwon.reversi,intoss://reversi-classic,1,1,Reversi,Flip discs and paint the board your color,https://fadongkwon.com/app-icons/reversi.png,,게임;보드;클래식;대전;두뇌,708,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,リバーシ,はさんで裏返して盤を自分の色に,黑白棋,夹住翻转 让棋盘变成你的颜色,Reversi,Encierra y voltea las fichas rivales,Reversi,Cerque e vire as peças do adversário,Reversi,Steine einschließen und umdrehen,Reversi,Encadrez et retournez les pions,Reversi,Chiudi e gira le pedine avversarie
four-in-a-row,사목,돌을 떨어뜨려 네 개를 먼저 이어요,🔴,com.fadongkwon.four_in_a_row,intoss://four-in-a-row,1,1,Four in a Row,Drop discs and be first to line up four,https://fadongkwon.com/app-icons/four-in-a-row.png,,게임;보드;클래식;대전;두뇌,711,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,四目並べ,コマを落として先に4つ並べよう,四子棋,投下棋子抢先连成四子,Cuatro en raya,Deja caer fichas y alinea cuatro primero,Quatro Seguidos,Solte as peças e alinhe quatro primeiro,Vier in einer Reihe,Bring als Erster vier Steine in eine Reihe,Quatre en ligne,Alignez quatre jetons avant l’adversaire,Quattro in fila,Allinea quattro pedine per primo
gonu,고누,우물·호박·참고누 세 가지 전통 놀이,🪨,com.fadongkwon.gonu,intoss://gonu,1,1,Gonu,Three classic Korean strategy board games,https://fadongkwon.com/app-icons/gonu.png,,게임;보드;전통;클래식;대전;두뇌,741,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,コヌ,井戸・かぼちゃ・チャム 3つの伝統コヌ,Gonu 韩国传统棋,水井·南瓜·十二子 三种韩国传统棋,Gonu,Tres clásicos coreanos de estrategia,Gonu,Três clássicos coreanos de estratégia,Gonu,Drei koreanische Strategie-Klassiker,Gonu,Trois classiques coréens de stratégie,Gonu,Tre classici coreani di strategia
checkers,체커,뛰어넘어 잡고 킹이 되세요,🏁,com.fadongkwon.checkers,intoss://checkers,1,1,Checkers,Jump to capture and crown your kings,https://fadongkwon.com/app-icons/checkers.png,,게임;보드;클래식;대전;두뇌,713,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,チェッカー,飛び越えて取ってキングになろう,西洋跳棋,跳吃对手的棋子 升级成王,Damas,Salta para capturar y corona tu dama,Damas,Salte para capturar e coroe sua dama,Dame,Überspringe Steine und werde zur Dame,Dames,Capturez en sautant et faites dame,Dama,Salta per catturare e diventa dama
dots-boxes,점 잇기,선을 이어 네모를 더 많이 차지하라,🔳,com.fadongkwon.dots_boxes,intoss://dots-boxes,1,1,Dots and Boxes,Connect the dots and claim the most boxes,https://fadongkwon.com/app-icons/dots-boxes.png,,게임;보드;클래식;대전;두뇌,709,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,ドット＆ボックス,線を結んで四角をたくさん取ろう,点格棋,连线围方格 占得最多者胜,Puntos y Cajas,Une los puntos y cierra más cajas,Jogo dos Pontinhos,Ligue os pontos e feche mais caixas,Käsekästchen,Punkte verbinden und Kästchen schließen,Points et Carrés,Reliez les points et fermez des carrés,Punti e Quadrati,Unisci i punti e chiudi più quadrati
mancala,만칼라,씨앗을 뿌려 내 창고를 채워라,🌰,com.fadongkwon.mancala,intoss://mancala,1,1,Mancala,Sow seeds and fill your store to win,https://fadongkwon.com/app-icons/mancala.png,,게임;보드;클래식;대전;두뇌,712,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,マンカラ,種をまいて自分のストアを満たそう,曼卡拉,播下种子 装满你的仓库,Mancala,Siembra semillas y llena tu almacén,Mancala,Semeie as sementes e encha seu armazém,Mancala,Säe die Samen und fülle dein Lager,Mancala,Semez les graines et remplissez la réserve,Mancala,Semina i semi e riempi il tuo deposito
sea-battle,해전,숨은 적 함대를 먼저 모두 격침하세요,🚢,com.fadongkwon.sea_battle,intoss://sea-battle,1,0,Sea Battle,Find and sink the hidden enemy fleet first,https://fadongkwon.com/app-icons/sea-battle.png,,게임;보드;클래식;대전;두뇌;추리,738,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,海戦,見えない敵艦隊を先にすべて撃沈しよう,海战,先把隐藏的敌方舰队全部击沉,Combate naval,Hunde primero la flota enemiga escondida,Batalha no Mar,Afunde primeiro a frota inimiga escondida,Seeschlacht,Versenke zuerst die versteckte Feindflotte,Combat naval,Coulez d’abord la flotte ennemie cachée,Scontro navale,Affonda prima la flotta nemica nascosta
yut-nori,윷놀이,윷 던져 말 업고 지름길로 먼저 나가세요,🐎,com.fadongkwon.yut_nori,intoss://yut-nori,1,1,Yut Nori,Toss the sticks and race your pieces home,https://fadongkwon.com/app-icons/yut-nori.png,,게임;보드;전통;클래식;대전;두뇌;명절,751,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,ユンノリ,ユッを投げて近道で先にゴールしよう,尤茨棋,掷木棍抄近路 抢先让棋子回家,Yut Nori,Lanza los palos y lleva tus fichas a casa,Yut Nori,Lance os pauzinhos e corra para casa,Yut Nori,Stäbchen werfen und Figuren heimbringen,Yut Nori,Lancez les bâtonnets et ramenez vos pions,Yut Nori,Lancia i bastoncini e corri a casa
janggi,장기,컴퓨터와 한판 두는 정통 한국 장기,♟️,com.fadongkwon.janggi,intoss://janggi-classic,1,1,Janggi,Classic Korean chess vs computer or friend,https://fadongkwon.com/app-icons/janggi.png,,게임;보드;전통;클래식;대전;두뇌,742,1,2026-10-07,ko;en;ja;zh;es;pt;de;fr;it,チャンギ,韓国将棋チャンギをコンピュータと対局,韩国象棋,与电脑对弈的正宗韩国象棋,Janggi,Ajedrez coreano clásico contra la CPU,Janggi,Xadrez coreano clássico contra a IA,Janggi,Klassisches koreanisches Schach gegen KI,Janggi,Les échecs coréens contre l’ordinateur,Janggi,Scacchi coreani classici contro l’IA
castle-topple,파괴왕 공성전,대포로 성을 무너뜨리는 물리 퍼즐,🏰,com.fadongkwon.castle_topple,intoss://siege-king,1,1,Castle Topple,Fire the cannon and topple the castle,https://fadongkwon.com/app-icons/castle-topple.png,,게임;퍼즐;물리;조준;캐주얼;레벨,620,0,2026-10-12,ko;en;ja;zh;es;pt;de;fr;it,城くずし,大砲で城を崩す物理パズル,推倒城堡,用大炮轰塌城堡的物理解谜,Derriba el Castillo,Dispara el cañón y derriba el castillo,Derrube o Castelo,Dispare o canhão e derrube o castelo,Burgsturz,Feuere die Kanone ab und stürze die Burg,Chute du Château,Tirez au canon et renversez le château,Abbatti il Castello,Spara col cannone e abbatti il castello
billiards,당구,8볼·9볼부터 4구·3쿠션까지,🎱,com.fadongkwon.billiards,intoss://billiards-classic,1,0,Billiards,8-Ball to Four-Ball and 3-Cushion,https://fadongkwon.com/app-icons/billiards.png,,게임;스포츠;당구;물리;대전;2인,764,0,2026-10-12,ko;en;ja;zh;es;pt;de;fr;it,ビリヤード,8ボールから3クッションまで,台球,从8球9球到四球和三颗星,Billar,Del 8-Ball al 3 bandas,Bilhar,Do 8-Ball à sinuca de 3 tabelas,Billard,Von 8-Ball bis Dreiband,Billard,Du 8-Ball au billard 3 bandes,Biliardo,Dall'8-Ball alla 3 sponde
mini-golf,미니골프,당겨서 퍼트! 3코스 27홀,⛳,com.fadongkwon.mini_golf,intoss://mini-golf-game,1,1,Mini Golf,Pull back and putt across 27 holes,https://fadongkwon.com/app-icons/mini-golf.png,,게임;스포츠;골프;물리;캐주얼;2인,595,0,2026-10-12,ko;en;ja;zh;es;pt;de;fr;it,ミニゴルフ,引いて離してパット 全27ホール,迷你高尔夫,拉杆推杆 三条球场27洞,Minigolf,Tira y golpea en 27 hoyos,Minigolfe,Puxe e tacada em 27 buracos,Minigolf,Ziehen und putten auf 27 Bahnen,Minigolf,Tirez et puttez sur 27 trous,Minigolf,Tira e colpisci in 27 buche
mini-go,한판 바둑,9줄 입문부터 19줄까지 바둑 한 판,⚫,com.fadongkwon.mini_go,intoss://mini-go,1,1,Quick Go,Go from 9×9 to 19×19 vs AI or a friend,https://fadongkwon.com/app-icons/mini-go.png,,게임;보드;클래식;대전;두뇌;2인,739,0,2026-10-12,ko;en;ja;zh;es;pt;de;fr;it,クイック囲碁,9路の入門から19路まで囲碁一局,快速围棋,从9路入门到19路的围棋,Go Rápido,Go de 9×9 a 19×19 contra IA o amigos,Go Rápido,Go de 9×9 a 19×19 contra IA ou amigos,Schnelles Go,Go von 9×9 bis 19×19,Go Rapide,Go du 9×9 au 19×19,Go Veloce,Go dal 9×9 al 19×19
backgammon,백개먼,주사위 굴려 말 15개를 먼저 빼내기,🎲,com.fadongkwon.backgammon,intoss://backgammon,1,0,Backgammon,Roll the dice and bear off all 15 checkers first,https://fadongkwon.com/app-icons/backgammon.png,,게임;보드;클래식;대전;주사위;2인,790,0,2026-10-17,ko;en;ja;zh;es;pt;de;fr;it,バックギャモン,サイコロを振って15個の駒を先に上がろう,双陆棋,掷骰子 率先移出全部15枚棋子,Backgammon,Tira los dados y saca tus 15 fichas primero,Gamão,Role os dados e retire as 15 peças primeiro,Backgammon,Würfle und bring deine 15 Steine hinaus,Backgammon,Lancez les dés et sortez vos 15 pions,Backgammon,Tira i dadi e porta fuori le 15 pedine
morris,모리스,말 셋을 한 줄로 이어 상대 말 빼앗기,🟤,com.fadongkwon.morris,intoss://morris,1,0,Nine Men's Morris,Line up three to capture rival pieces,https://fadongkwon.com/app-icons/morris.png,,게임;보드;전략;클래식;대전;두뇌;2인,749,0,2026-10-17,ko;en;ja;zh;es;pt;de;fr;it,ナイン・メンズ・モリス,3つ並べて相手の駒を取る定番ボードゲーム,九子棋,三子连成一线 吃掉对方棋子,Molino,Alinea tres para quitar fichas rivales,Moinho,Alinhe três para tirar peças do rival,Mühle,Drei in einer Reihe: die klassische Mühle,Jeu du moulin,Alignez trois pions pour en retirer un,Mulino,Allinea tre pedine: il classico Mulino
hex,헥스,육각 판의 두 변을 내 색으로 먼저 잇기,🔷,com.fadongkwon.hex,intoss://hex,1,0,Hex,Link your two sides of the hex board first,https://fadongkwon.com/app-icons/hex.png,,게임;보드;클래식;대전;두뇌;2인,740,0,2026-10-17,ko;en;ja;zh;es;pt;de;fr;it,ヘックス,六角盤の2辺を先につなごう,六贯棋,抢先连通六边形棋盘的两条对边,Hex,Une antes tus dos lados del tablero,Hex,Ligue primeiro os seus dois lados,Hex,Verbinde als Erster deine zwei Seiten,Hex,Reliez le premier vos deux bords,Hex,Collega per primo i tuoi due lati
ultimate-ttt,얼티밋 틱택토,작은 판 9개로 이어 이기는 틱택토,❌,com.fadongkwon.ultimate_ttt,intoss://ultimate-ttt,1,0,Ultimate Tic-Tac-Toe,Tic-tac-toe on nine small boards,https://fadongkwon.com/app-icons/ultimate-ttt.png,,게임;보드;퍼즐;전략;대전;두뇌;2인,748,0,2026-10-17,ko;en;ja;zh;es;pt;de;fr;it,ウルティメット三目並べ,9つの小さな盤で遊ぶ三目並べ,终极井字棋,九个小棋盘上的井字棋,Tres en Raya Supremo,Tres en raya en nueve tableros pequeños,Jogo da Velha Supremo,Jogo da velha em nove tabuleiros,Ultimatives Tic-Tac-Toe,Tic-Tac-Toe auf neun kleinen Feldern,Morpion Ultime,Morpion sur neuf petites grilles,Tris Ultimate,Tris su nove piccole griglie
amazons,아마존스,여왕을 옮기고 화살로 상대를 가두기,👑,com.fadongkwon.amazons,intoss://amazons,1,0,Amazons,Move a queen and shoot arrows to trap your rival,https://fadongkwon.com/app-icons/amazons.png,,게임;보드;전략;클래식;대전;두뇌;2인,750,0,2026-10-17,ko;en;ja;zh;es;pt;de;fr;it,アマゾンズ,クイーンを動かし矢で相手を閉じ込めよう,亚马逊棋,移动皇后 射箭困住对手,Amazonas,Mueve reinas y encierra al rival con flechas,Amazonas,Mova rainhas e prenda o rival com flechas,Amazonen,Damen ziehen und Gegner mit Pfeilen fangen,Amazones,Déplacez les reines et enfermez l'adversaire,Amazzoni,Muovi le regine e blocca il rivale
freecell,프리셀,빈칸 네 개로 푸는 두뇌 카드 게임,🃏,com.fadongkwon.freecell,intoss://freecell,1,0,Free Cell Solitaire,Solve every deal with four free cells,https://fadongkwon.com/app-icons/freecell.png,,게임;카드;클래식;퍼즐;두뇌,676,0,2026-10-27,ko;en;ja;zh;es;pt;de;fr;it,フリーセル,4つの空きマスで解く頭脳カードゲーム,空当接龙,用四个空格解开每一局,Solitario Free Cell,Resuelve cada partida con cuatro celdas,Paciência Free Cell,Resolva cada partida com quatro células,Free Cell Solitär,Jedes Spiel mit vier freien Zellen lösen,Solitaire Free Cell,Chaque donne se résout avec quatre cases,Solitario Free Cell,Risolvi ogni partita con quattro celle
spider,스파이더,같은 무늬로 K부터 A까지 한 줄 완성,🕷️,com.fadongkwon.spider,intoss://spider,1,0,Spider Solitaire,Build King to Ace runs in one suit,https://fadongkwon.com/app-icons/spider.png,,게임;카드;클래식;퍼즐;시간때우기,704,0,2026-10-24,ko;en;ja;zh;es;pt;de;fr;it,スパイダー,同じマークでKからAまで一列を完成,蜘蛛纸牌,同花色从K到A排成一列,Solitario Spider,Escaleras del Rey al As de un palo,Paciência Spider,Sequências do Rei ao Ás do mesmo naipe,Spider Solitär,Reihen vom König bis zum Ass bauen,Solitaire Spider,Des suites du Roi à l'As d'une couleur,Solitario Spider,Scale dal Re all'Asso dello stesso seme
pyramid,피라미드,합이 13인 두 장을 짝지어 걷는 카드 게임,🔺,com.fadongkwon.pyramid,intoss://pyramid,1,0,Pyramid Solitaire,Pair cards that add up to 13,https://fadongkwon.com/app-icons/pyramid.png,,게임;카드;클래식;퍼즐;계산,744,0,2026-10-24,ko;en;ja;zh;es;pt;de;fr;it,ピラミッド,合計13の2枚をペアで取り除く,金字塔纸牌,两张相加为13即可配对移除,Solitario Pirámide,Empareja cartas que sumen 13,Paciência Pirâmide,Junte cartas que somem 13,Pyramiden Solitär,Paare Karten mit der Summe 13,Solitaire Pyramide,Associez des cartes qui font 13,Solitario Piramide,Abbina carte che fanno 13
hub-puzzle,파동권 퍼즐카페,매일 새 퍼즐을 푸는 퍼즐 모음,🧩,com.fadongkwon.hub_puzzle,intoss://merge-pop,1,1,FDK Puzzle Cafe,A puzzle collection with daily challenges,https://fadongkwon.com/app-icons/hub-puzzle.png,,게임;퍼즐;두뇌;모음;데일리;클래식,611,0,2026-10-24,ko;en;ja;zh;es;pt;de;fr;it,,毎日遊べるパズル集,,每日益智游戏合集,,Colección de puzles con retos diarios,,Coleção de quebra-cabeças com desafios,,Rätselsammlung mit Tagesaufgaben,,Collection de casse-têtes du jour,,Raccolta di rompicapi con sfide giornaliere
hub-brain,파동권 뇌나이,매일 두뇌 게임 모음으로 머리 운동,🧠,com.fadongkwon.hub_brain,intoss://memory-card,1,1,FDK Brain Check,Quick brain games for daily training,https://fadongkwon.com/app-icons/hub-brain.png,,게임;두뇌;기억력;순발력;데일리;모음,608,0,2026-10-25,ko;en;ja;zh;es;pt;de;fr;it,,毎日の脳トレにぴったりのミニゲーム集,,每日大脑训练小游戏合集,,Minijuegos para entrenar la mente cada día,,Minijogos para treinar a mente todo dia,,Schnelle Spiele fürs Gehirntraining,,Jeux rapides pour entraîner votre cerveau,,Giochi veloci per allenare la mente
hub-arcade,파동권 오락실,벽돌깨기·뱀 게임·두더지 잡기 등 아케이드 12종을 한 앱에,🕹️,com.fadongkwon.hub_arcade,intoss://rock-paper-scissors,1,1,FDK Arcade,12 classic arcade games and a weekly league,https://fadongkwon.com/app-icons/hub-arcade.png,,게임;아케이드;클래식;순발력;캐주얼;모음,687,0,2026-10-25,ko;en;ja;zh;es;pt;de;fr;it,,ブロック崩しやスネークなどアーケード7種,,打砖块和贪吃蛇等7款街机游戏合集,,7 juegos arcade clásicos y una liga semanal,,7 jogos de arcade clássicos e liga semanal,,7 klassische Arcade-Spiele und Wochenliga,,7 jeux d'arcade et une ligue hebdo,,7 giochi arcade e una lega settimanale
hub-board,파동권 한판승부,장기·바둑·오목 등 보드게임 16종을 한 앱에,♟️,com.fadongkwon.hub_board,intoss://sea-battle,1,1,FDK Board Duel,16 board games to play against the computer,https://fadongkwon.com/app-icons/hub-board.png,,게임;보드;클래식;대전;두뇌;모음,712,0,2026-10-25,ko;en;ja;zh;es;pt;de;fr;it,,チャンギや五目並べなどボードゲーム16種,,象棋和五子棋等16款棋盘游戏对战电脑,,16 juegos de mesa contra el ordenador,,16 jogos de tabuleiro contra o computador,,16 Brettspiele gegen den Computer,,16 jeux de plateau contre l'ordinateur,,16 giochi da tavolo contro il computer
hub-sports,파동권 올림픽,가볍게 즐기는 스포츠 미니게임 모음,🏅,com.fadongkwon.hub_sports,intoss://pixel-pong,1,1,FDK Olympics,Light sports mini games in one app,https://fadongkwon.com/app-icons/hub-sports.png,,게임;스포츠;골프;물리;대전;모음,595,0,2026-10-25,ko;en;ja;zh;es;pt;de;fr;it,,気軽に遊べるスポーツミニゲーム集,,轻松畅玩的体育小游戏合集,,Minijuegos deportivos para todos,,Minijogos de esporte para jogar leve,,Leichte Sport-Minispiele in einer App,,Mini-jeux de sport faciles à lancer,,Minigiochi sportivi leggeri in una app
hoop-shot,농구 슛,60초 동안 튕겨 올려 골을 넣어요,🏀,com.fadongkwon.hoop_shot,intoss://hoop-shot,1,0,Hoop Shot,Flick up and sink baskets in 60 seconds,https://fadongkwon.com/app-icons/hoop-shot.png,,게임;스포츠;농구;아케이드;캐주얼;물리,639,0,2026-10-24,ko;en;ja;zh;es;pt;de;fr;it,バスケシュート,60秒間はじいてシュートを決めよう,篮球投篮,60秒内向上弹射 投篮得分,Tiro a Canasta,Desliza y encesta en 60 segundos,Arremesso de Basquete,Deslize e acerte cestas em 60 segundos,Korbwurf,Wischen und in 60 Sekunden Körbe werfen,Tir au panier,Glissez et marquez en 60 secondes,Tiro a Canestro,Scorri in alto e fai canestro in 60 secondi
daily-spelling,매일 맞춤법,하루 한 문제로 다지는 우리말 맞춤법,✏️,com.fadongkwon.daily_spelling,intoss://daily-spelling,1,0,Daily Korean Spelling,One Korean spelling question a day,https://fadongkwon.com/app-icons/daily-spelling.png,,퀴즈;맞춤법;국어;교육;상식;데일리,377,0,2026-10-24,ko,,,,,,,,,,,,,,
bowling,볼링,당겼다 놓고 스트라이크! 10프레임 볼링,🎳,com.fadongkwon.bowling,intoss://bowling,1,0,Bowling,Pull back and spin for strikes in 10 frames,https://fadongkwon.com/app-icons/bowling.png,,게임;스포츠;볼링;물리;캐주얼,594,0,2026-10-27,ko;en;ja;zh;es;pt;de;fr;it,ボウリング,引いて離して ストライクを狙う10フレーム,保龄球,拉杆投球 转动球瞄准全中,Bolos,Tira y gira para hacer strikes,Boliche,Puxe e gire para fazer strikes,Bowling,Ziehen und drehen für Strikes,Bowling,Tirez et donnez de l'effet pour un strike,Bowling,Tira e dai effetto per fare strike
archery,양궁,바람 읽고 30·50·70m 과녁 맞히기,🏹,com.fadongkwon.archery,intoss://archery,1,0,Archery,Read the wind and shoot for gold,https://fadongkwon.com/app-icons/archery.png,,게임;스포츠;양궁;집중;캐주얼,289,0,2026-10-27,ko;en;ja;zh;es;pt;de;fr;it,アーチェリー,風を読んで30・50・70mの的を射抜こう,射箭,读懂风向 命中30·50·70米靶心,Tiro con Arco,Lee el viento y apunta al oro,Tiro com Arco,Leia o vento e acerte o ouro,Bogenschießen,Wind lesen und ins Gold treffen,Tir à l'Arc,Lisez le vent et visez le jaune,Tiro con l'Arco,Leggi il vento e centra l'oro
marble-race,구슬 레이스,구슬 굴려 당첨과 꼴찌 정하기,🔮,com.fadongkwon.marble_race,intoss://marble-race,1,0,Marble Race,Drop marbles and let the race decide,https://fadongkwon.com/app-icons/marble-race.png,,파티;복불복;추첨;모임;캐주얼,299,0,2026-10-27,ko;en;ja;zh;es;pt;de;fr;it,ビー玉レース抽選,ビー玉を転がして当たりとビリを決めよう,弹珠赛跑抽签,滚弹珠 用名次决定中奖和垫底,Sorteo de carrera de canicas,Suelta las canicas y que decida la carrera,Sorteio corrida de bolinhas,Solte as bolinhas e deixe a corrida decidir,Murmelrennen-Auslosung,Murmeln rollen und das Rennen entscheidet,Tirage course de billes,Lâchez les billes et la course décide,Estrazione corsa di biglie,Lancia le biglie e lascia decidere la gara
daily-idiom,매일 사자성어,하루 한 문제 사자성어 뜻과 유래,📖,com.fadongkwon.daily_idiom,intoss://daily-idiom,1,0,Daily Korean Idiom,One four-character idiom a day,https://fadongkwon.com/app-icons/daily-idiom.png,,퀴즈;사자성어;교육;상식;데일리,347,0,2026-10-27,ko,,,,,,,,,,,,,,
daily-science,매일 과학 상식,하루 한 문제로 쌓는 과학 상식,🔬,com.fadongkwon.daily_science,intoss://daily-science,1,0,Daily Science Quiz,One science question a day,https://fadongkwon.com/app-icons/daily-science.png,,퀴즈;과학;교육;상식;데일리,346,0,2026-10-27,ko,,,,,,,,,,,,,,
daily-geo,매일 세계지리,하루 한 문제 수도·국기·산과 강,🌍,com.fadongkwon.daily_geo,intoss://daily-geo,1,0,Daily World Geography,One world geography question a day,https://fadongkwon.com/app-icons/daily-geo.png,,퀴즈;지리;교육;상식;데일리,314,0,2026-11-02,ko,,,,,,,,,,,,,,
ladder,사다리타기,이름과 결과 적고 사다리 타기,🪜,com.fadongkwon.ladder,intoss://ladder,1,0,Ladder Game,Type names and draw the ladder,https://fadongkwon.com/app-icons/ladder.png,,파티;복불복;사다리;모임;캐주얼,300,0,2026-11-02,ko;en;ja;zh;es;pt;de;fr;it,あみだくじ,名前と結果を書いてあみだくじ,爬梯子抽签,写下名字和结果 画梯子决定,Escalera,Escribe nombres y juega a la escalera,Escadinha,Escreva nomes e jogue a escada,Leiterlos,Namen eintragen und Leiter ziehen,Échelle au hasard,Écrivez les noms et tirez l'échelle,Scaletta,Scrivi i nomi e gioca alla scala
draw-lots,제비뽑기,폰 돌려 제비 뽑아 당첨·벌칙 정하기,🎟️,com.fadongkwon.draw_lots,intoss://draw-lots,1,0,Draw Lots,Pass the phone and pick a slip,https://fadongkwon.com/app-icons/draw-lots.png,,파티;복불복;제비뽑기;모임;캐주얼,298,0,2026-11-02,ko;en;ja;zh;es;pt;de;fr;it,くじ引き,スマホを回してくじを引こう,抽签,传手机抽签 决定中奖和惩罚,Sorteo de papeletas,Pasa el móvil y saca una papeleta,Sorteio de papeizinhos,Passe o celular e tire um papel,Los ziehen,Handy weitergeben und Los ziehen,Tirage au sort,Passez le téléphone et tirez au sort,Estrazione,Passa il telefono e pesca un biglietto
penalty-roulette,벌칙 룰렛,돌려서 벌칙 정하는 모임 룰렛,🎡,com.fadongkwon.penalty_roulette,intoss://penalty-roulette,1,0,Penalty Wheel,Spin the wheel to pick a dare,https://fadongkwon.com/app-icons/penalty-roulette.png,,파티;복불복;룰렛;벌칙;모임,260,0,2026-11-02,ko;en;ja;zh,罰ゲームルーレット,回して罰ゲームを決めるルーレット,惩罚转盘,转动轮盘 决定惩罚,,,,,,,,,,
chosung-quiz,초성 퀴즈,초성만 보고 단어 맞히기 혼자·여럿이,🔤,com.fadongkwon.chosung_quiz,intoss://chosung-quiz,1,0,Chosung Quiz,Guess Korean words from initials,https://fadongkwon.com/app-icons/chosung-quiz.png,,퀴즈;초성;단어;파티;모임,275,0,2026-11-02,ko;en,,,,,,,,,,,,,,
hub-fortune,파동권 행운연구소,사주·타로·로또 운세를 한 앱에,🍀,com.fadongkwon.hub_fortune,intoss://lotto-saving,1,1,FDK Lucky Lab,Saju · tarot and lotto picks in one app,https://fadongkwon.com/app-icons/hub-fortune.png,,운세;사주;타로;로또;콘텐츠;모음,845,0,2026-10-26,ko;en;ja;zh;es;pt;de;fr;it,,四柱推命・タロット・ロトを1つのアプリで,,八字 塔罗 乐透号码合集,,Saju · tarot y lotería en una sola app,,Saju · tarô e loteria em um só app,,Saju · Tarot und Lotto in einer App,,Saju · tarot et loto dans une seule app,,Saju · tarocchi e lotto in una sola app
hub-edu,파동권 하루상식,하루 한 문제 상식 퀴즈 6과목,📚,com.fadongkwon.hub_edu,intoss://daily-econ,1,1,FDK Daily Quiz,A daily quiz across six subjects,https://fadongkwon.com/app-icons/hub-edu.png,,퀴즈;교육;상식;데일리;모음,346,0,2026-10-26,ko,,,,,,,,,,,,,,
hub-party,파동권 복불복,룰렛·사다리·제비뽑기·미터기 모임 도구 7종,🎯,com.fadongkwon.hub_party,intoss://juice-spinner,1,1,FDK Lucky Pick,Roulette · ladder · lots & gag meter for your group,https://fadongkwon.com/app-icons/hub-party.png,,파티;복불복;룰렛;모임;캐주얼;모음,279,0,2026-10-26,ko;en;zh;ja;fr;it;es,,ルーレット・あみだ・くじ引きの7つの道具,,转盘 阶梯 抽签等7种聚会工具,,Ruleta · escalera y sorteos para tu grupo,,,,,,Roulette · échelle et tirages pour le groupe,,Roulette · scala e sorteggi per il gruppo
hub-card,파동권 카드놀이,클래식 카드 솔리테어 모음,🃏,com.fadongkwon.hub_card,intoss://solitaire-classic,1,0,FDK Card Games,Classic card solitaire collection,https://fadongkwon.com/app-icons/hub-card.png,,게임;카드;클래식;퍼즐;모음,705,0,2026-11-02,ko;en;ja;zh;es;pt;de;fr;it,,定番カードソリティア集,,经典纸牌接龙合集,,Colección de solitarios de cartas,,Coleção de paciências de cartas,,Klassische Karten-Solitär-Sammlung,,Collection de solitaires de cartes,,Raccolta di solitari con le carte
cert-hub,파동권 자격증,자격증 시험 7종 문제은행을 한 앱에,🎓,com.fadongkwon.hub_cert,intoss://nursing-quiz,1,1,FDK Exam,Question banks for seven Korean exams,https://fadongkwon.com/app-icons/cert-hub.png,,교육;시험;자격증;문제은행;모음,435,0,2026-10-26,ko,,,,,,,,,,,,,,
quiz-battle,상식 대결,역사·경제·과학·지리 4지선다 퀴즈 대결,❓,com.fadongkwon.quiz_battle,intoss://quiz-battle,1,0,Trivia Battle,Four-choice trivia showdown for groups,https://fadongkwon.com/app-icons/quiz-battle.png,,퀴즈;상식;대결;파티;모임,271,0,2026-11-08,ko;en,,,,,,,,,,,,,,
twenty-q,스무고개,질문 스무 번 안에 정답 맞히기,🔍,com.fadongkwon.twenty_q,intoss://twenty-q,1,0,Twenty Questions,Guess the word in twenty questions,https://fadongkwon.com/app-icons/twenty-q.png,,퀴즈;스무고개;단어;파티;모임,276,0,2026-11-07,ko;en,,,,,,,,,,,,,,
nonsense-quiz,넌센스 퀴즈,말장난으로 웃는 넌센스 문제 300개,💡,com.fadongkwon.nonsense_quiz,intoss://nonsense-quiz,1,0,Nonsense Quiz,Korean pun riddles for a laugh,https://fadongkwon.com/app-icons/nonsense-quiz.png,,퀴즈;넌센스;말장난;파티;모임,267,0,2026-11-06,ko;en,,,,,,,,,,,,,,
hub-quiz,파동권 퀴즈한마당,상식·초성·스무고개·넌센스 퀴즈 4종,🧩,com.fadongkwon.hub_quiz,intoss://daily-history,1,1,FDK Quiz Fest,Four party quiz games in one app,https://fadongkwon.com/app-icons/hub-quiz.png,,퀴즈;파티;모임;상식;모음,273,0,2026-11-07,ko;en,,,,,,,,,,,,,,
mental-math,번개 암산,빨리 푸는 암산 대결 혼자·여럿이,➕,com.fadongkwon.mental_math,intoss://mental-math,1,0,Lightning Math,Fast mental math solo or with friends,https://fadongkwon.com/app-icons/mental-math.png,,게임;두뇌;계산;순발력;대결,781,0,2026-11-14,ko;en;ja;zh;es;pt;de;fr;it,いなずま暗算,ひとりでもみんなでも早解き暗算,闪电心算,单人或多人比拼快速心算,Mate Relámpago,Cálculo mental rápido solo o con amigos,Conta Rápida,Cálculo mental rápido sozinho ou com amigos,Blitzrechnen,Kopfrechnen im Tempo allein oder zu mehreren,Calcul Éclair,Calcul mental rapide seul ou entre amis,Calcolo Lampo,Calcolo mentale veloce da solo o con amici
golf-solitaire,골프 솔리테어,숫자 하나 위아래로 카드 걷는 솔리테어,⛳,com.fadongkwon.golf_solitaire,intoss://golf-solitaire,1,0,Golf Solitaire,Clear cards one rank up or down,https://fadongkwon.com/app-icons/golf-solitaire.png,,게임;카드;클래식;퍼즐;시간때우기,703,0,2026-11-13,ko;en;ja;zh;es;pt;de;fr;it,ゴルフ ソリティア,1つ上か下のカードを取っていくソリティア,高尔夫接龙,按大一或小一收牌的接龙,Solitario Golf,Retira cartas un número arriba o abajo,Paciência Golfe,Tire cartas um número acima ou abaixo,Golf-Solitär,Karten eins höher oder tiefer ablegen,Solitaire Golf,Retirez une carte au-dessus ou en dessous,Solitario Golf,Togli carte di un valore sopra o sotto
tripeaks,트라이픽스,세 봉우리 카드를 콤보로 걷는 솔리테어,🏔,com.fadongkwon.tripeaks,intoss://tripeaks,1,0,TriPeaks Solitaire,Clear three peaks with long card combos,https://fadongkwon.com/app-icons/tripeaks.png,,게임;카드;클래식;퍼즐;콤보,542,0,2026-11-14,ko;en;ja;zh;es;pt;de;fr;it,トライピークス,3つの山をコンボで崩すソリティア,三峰纸牌,连击清空三座牌山的接龙,Solitario TriPeaks,Despeja tres picos con largos combos,Paciência TriPeaks,Limpe três picos com longos combos,TriPeaks Solitär,Drei Gipfel mit langen Kombos abräumen,Solitaire TriPeaks,Videz trois pics avec de longs combos,Solitario TriPeaks,Svuota tre picchi con lunghe combo
care-quiz,요양보호사 모의 문제은행,요양보호사 필기·실기 모의고사 80문항,💚,com.fadongkwon.care_quiz,intoss://care-quiz,1,0,Care Worker Exam Bank,Korean care worker exam practice,https://fadongkwon.com/app-icons/care-quiz.png,,교육;시험;자격증;문제은행;요양,470,0,2026-11-02,ko,,,,,,,,,,,,,,
beauty-quiz,미용사 필기 문제은행,미용사 일반·피부·네일·메이크업 필기,💇,com.fadongkwon.beauty_quiz,intoss://beauty-quiz,1,0,Beautician Exam Bank,Korean beautician written exam practice,https://fadongkwon.com/app-icons/beauty-quiz.png,,교육;시험;자격증;문제은행;미용,468,0,2026-11-02,ko,,,,,,,,,,,,,,
cook-quiz,조리기능사 필기 문제은행,한식·양식·중식·일식 조리기능사 필기,🍳,com.fadongkwon.cook_quiz,intoss://cook-quiz,1,0,Korean Cook Exam Bank,Korean cook license written exam practice,https://fadongkwon.com/app-icons/cook-quiz.png,,교육;시험;자격증;문제은행;조리,466,0,2026-11-02,ko,,,,,,,,,,,,,,
bake-quiz,제과제빵기능사 필기 문제은행,제과·제빵기능사 필기 모의고사,🥐,com.fadongkwon.bake_quiz,intoss://bake-quiz,1,0,Baking Exam Bank,Korean baking license written exam practice,https://fadongkwon.com/app-icons/bake-quiz.png,,교육;시험;자격증;문제은행;제과제빵,469,0,2026-11-02,ko,,,,,,,,,,,,,,
heavy-quiz,지게차 굴착기 필기 문제은행,지게차·굴착기운전기능사 필기 모의고사,🚜,com.fadongkwon.heavy_quiz,intoss://heavy-quiz,1,0,Forklift Excavator Exam Bank,Korean forklift and excavator exam practice,https://fadongkwon.com/app-icons/heavy-quiz.png,,교육;시험;자격증;문제은행;중장비,467,0,2026-11-02,ko,,,,,,,,,,,,,,
drive-quiz,운전면허 학과시험 문제은행,운전면허 학과시험 공식 문제은행 965문항,🚗,com.fadongkwon.drive_quiz,intoss://drive-quiz,1,0,Korean Driving Test Bank,Korean driver license written test bank,https://fadongkwon.com/app-icons/drive-quiz.png,,교육;시험;자격증;문제은행;운전,471,0,2026-11-02,ko,,,,,,,,,,,,,,
english-monsters,영어 몬스터,단어를 맞혀 몬스터를 잡아라!,🔤,com.fadongkwon.english_monsters,intoss://english-monsters,1,0,English Monsters,Know the word and catch monsters!,https://fadongkwon.com/app-icons/english-monsters.png,,교육;아이학습;영어;영단어;몬스터,478,1,2026-11-14,ko;en,,,,,,,,,,,,,,
odd-one-out,다른 하나 찾기,딱 하나 다른 칸을 빨리 찾아요,🔍,com.fadongkwon.odd_one_out,intoss://odd-one-out,1,0,Odd One Out,Spot the one odd tile - fast!,https://fadongkwon.com/app-icons/odd-one-out.png,,게임;두뇌;집중력;순발력;기록도전,755,0,2026-11-08,ko;en;ja;zh;es;pt;de;fr;it,仲間はずれ探し,ひとつだけ違うマスを早く探そう,找不同,快速找出唯一不同的格子,El Diferente,Encuentra la casilla distinta,O Diferente,Ache o quadrado diferente rápido,Finde das Andere,Finde das eine andere Feld schnell,L'Intrus,Trouvez vite la case différente,L'Intruso,Trova in fretta la casella diversa
shell-game,야바위,공이 든 컵을 끝까지 따라가요,🥤,com.fadongkwon.shell_game,intoss://shell-game,1,0,Shell Game,Follow the cup hiding the ball,https://fadongkwon.com/app-icons/shell-game.png,,게임;두뇌;집중력;순발력;기록도전,753,0,2026-11-10,ko;en;ja;zh;es;pt;de;fr;it,カップシャッフル,ボールの入ったカップを追いかけよう,猜杯子,紧盯藏着球的那只杯子,El Cubilete,Sigue el vaso que esconde la bola,Jogo dos Copos,Siga o copo que esconde a bola,Hütchenspiel,Folge dem Becher mit der Kugel,Bonneteau,Suivez le gobelet avec la balle,Gioco dei Bicchieri,Segui il bicchiere con la pallina
left-right,좌우 분류,카드를 규칙대로 좌우로 보내요,↔️,com.fadongkwon.left_right,intoss://left-right,1,0,Left or Right,Sort cards left or right - fast!,https://fadongkwon.com/app-icons/left-right.png,,게임;두뇌;집중력;순발력;기록도전,754,0,2026-11-09,ko;en;ja;zh;es;pt;de;fr;it,左か右か,ルールどおりにカードを左右へ,左右分类,按规则把卡片分到左右,Izquierda o Derecha,Envía las cartas a izquierda o derecha,Esquerda ou Direita,Envie as cartas para esquerda ou direita,Links oder Rechts,Karten nach Regel links oder rechts,Gauche ou Droite,Envoyez les cartes à gauche ou à droite,Destra o Sinistra,Manda le carte a sinistra o a destra
wobbly-baseball,말랑 야구,당겨서 던지는 말랑 인형 야구공 대결,⚾,com.fadongkwon.wobbly_baseball,intoss://wobbly-baseball,1,0,Wobbly Baseball,Pull and throw to knock out wobbly batters,https://fadongkwon.com/app-icons/wobbly-baseball.png,,게임;캐주얼;물리;스포츠;야구;조준;액션;성장,411,0,2026-11-13,ko;en;ja;zh;es;pt;de;fr;it,ぷるぷる野球,引っ張って投げてぷるぷる打者を撃破,软糖棒球,拉动投球 击倒软趴趴的打者,Béisbol Blandito,Tira y lanza contra bateadores blandos,Beisebol Molenga,Puxe e arremesse contra rebatedores moles,Wackel-Baseball,Ziehen und werfen gegen wackelige Schläger,Baseball Gélatine,Tire et lance contre des frappeurs mous,Baseball Molliccio,Tira e lancia contro battitori molli
zodiac-pet,띠 운세 펫,내 띠 펫이 매일 운세 카드를 보여 줘요,🐣,com.fadongkwon.zodiac_pet,intoss://lotto-saving,1,0,Zodiac Pet,Your zodiac pet shows a daily fortune card,https://fadongkwon.com/app-icons/zodiac-pet.png,,운세;띠;펫;키우기;콘텐츠;재미,851,0,2026-11-07,ko;en;ja;zh;es;pt;de;fr;it,干支占いペット,干支のペットが毎日運勢カードを見せる,生肖运势宠物,生肖宠物每天为你翻开运势卡,Mascota del Zodiaco,Tu mascota del zodiaco y su carta diaria,Pet do Zodíaco,Seu pet do zodíaco e a carta do dia,Zodiak-Haustier,Dein Tierkreis-Haustier mit Tageskarte,Animal du Zodiaque,Un animal du zodiaque et sa carte du jour,Animaletto dello Zodiaco,Animaletto dello zodiaco e carta del giorno
block-escape,블록 탈출,블록을 끌어 같은 색 문으로 탈출시켜요,🟧,com.fadongkwon.block_escape,intoss://block-escape,1,0,Block Escape,Drag blocks out through the door of the same color,https://fadongkwon.com/app-icons/block-escape.png,,게임;퍼즐;블록;슬라이딩;두뇌;캐주얼;레벨,648,0,2026-11-06,ko;en;ja;zh;es;pt;de;fr;it,ブロック脱出,ブロックを引いて同じ色のドアから脱出,方块逃脱,拖动方块 从同色的门逃脱,Escape de Bloques,Arrastra bloques a la puerta de su color,Fuga dos Blocos,Arraste blocos até a porta da mesma cor,Block-Flucht,Blöcke zur gleichfarbigen Tür ziehen,Évasion de Blocs,Glissez les blocs vers la porte assortie,Fuga dei Blocchi,Trascina i blocchi alla porta del colore
hub-monsters,파동권 몬스터즈,한글·수학·영어 몬스터 3종을 한 앱에,🐲,com.fadongkwon.hub_monsters,intoss://spin-the-bottle,1,1,FDK Monsters,Hangul · math · English monsters in one app,https://fadongkwon.com/app-icons/hub-monsters.png,,교육;아이학습;몬스터;한글;수학;영어;모음,533,1,2026-11-07,ko;en;ja;zh;es;pt;de;fr;it,,ハングル・算数・英語のモンスター3種を1つに,,韩文 数学 英语怪兽三款合集,,Hangul · mates · inglés con monstruos,,Hangul · matemática · inglês com monstros,,Hangul · Mathe · Englisch mit Monstern,,Hangul · maths · anglais avec des monstres,,Hangul · mate · inglese con i mostri
senior-brain,매일 두뇌 체조,하루 네 종목 천천히 풀고 완주 도장 받기,🧠,com.fadongkwon.senior_brain,intoss://senior-brain,1,0,Daily Brain Workout,Four gentle brain games a day for a finish stamp,https://fadongkwon.com/app-icons/senior-brain.png,,게임;두뇌;기억력;퍼즐;데일리;시니어,613,0,2026-11-10,ko,,,,,,,,,,,,,,
mahjong-rogue,마작 원정,같은 패를 짝지어 걷고 유물을 모아 8판을 넘어요,🀄,com.fadongkwon.mahjong_rogue,intoss://mahjong-rogue,1,0,Mahjong Quest,Match tile pairs and collect relics to beat 8 stages,https://fadongkwon.com/app-icons/mahjong-rogue.png,,게임;퍼즐;마작;타일;로그라이크;두뇌;캐주얼,652,0,2026-11-28,ko;en;ja;zh;es;pt;de;fr;it,麻雀クエスト,同じ牌をペアで消し遺物を集めて8面を突破,麻将远征,配对相同麻将牌 收集遗物闯过8关,Aventura Mahjong,Empareja fichas y reúne reliquias en 8 fases,Missão Mahjong,Combine peças e junte relíquias em 8 fases,Mahjong-Quest,Steinpaare finden und Relikte sammeln,Quête Mahjong,Associez les tuiles et gagnez des reliques,Missione Mahjong,Abbina tessere e raccogli reliquie
travel-season,여행 언제 갈까,국내외 60곳 달마다 여행하기 좋은 정도,🗓️,com.fadongkwon.travel_season,intoss://travel-season,1,0,Best Time to Travel,Best months to visit 60 places by climate,https://fadongkwon.com/app-icons/travel-season.png,,여행;날씨;정보;생활;계절,59,0,2026-11-10,ko;en,,,,,,,,,,,,,,
museum-map,박물관 지도,전국 박물관·미술관 찾고 방문 도장 찍기,🏛️,com.fadongkwon.museum_map,intoss://museum-map,1,0,Korea Museum Map,Find museums across Korea and stamp your visits,https://fadongkwon.com/app-icons/museum-map.png,,여행;박물관;정보;생활;지도,118,0,2026-11-17,ko,,,,,,,,,,,,,,
exercise-count,홈트 카운터,횟수·세트·휴식을 목소리로 세어 주는 홈트,💪,com.fadongkwon.exercise_count,intoss://exercise-count,1,0,Rep Counter Voice,Counts your reps sets and rest out loud,https://fadongkwon.com/app-icons/exercise-count.png,,운동;홈트;건강;생활;도구,105,0,2026-11-13,ko;en;ja;zh;es;pt;de;fr;it,音声筋トレカウンター,回数とセットと休憩を声で数える宅トレ,语音运动计数器,用语音计数次数 组数和休息,Contador de Reps por Voz,Cuenta en voz alta tus reps y series,Contador de Treino por Voz,Conta em voz alta reps e séries,Wiederholungszähler mit Stimme,Zählt Wiederholungen und Sätze laut mit,Compteur de Reps Vocal,Compte à voix haute reps et séries,Conta Ripetizioni Vocale,Conta ad alta voce ripetizioni e serie
hub-weekend,파동권 주말생활,여행 시기·박물관·홈트 생활 도구 3종을 한 앱에,🏞️,com.fadongkwon.hub_weekend,intoss://car-lotto,1,1,Weekend Life,Travel timing · museums and home workouts,https://fadongkwon.com/app-icons/hub-weekend.png,,생활;여행;박물관;운동;모음,59,0,2026-11-13,ko;en,,,,,,,,,,,,,,
screw-fill,나사 퍼즐 블록,나사를 풀어 떨어진 조각으로 줄을 채워 지워요,🔩,com.fadongkwon.screw_fill,intoss://merge-pop,1,0,Bolt Drop Fill,Unscrew plates and fill lines with the pieces,https://fadongkwon.com/app-icons/screw-fill.png,,게임;퍼즐;두뇌;블록;나사;캐주얼,627,0,2026-11-24,ko;en;ja;zh;es;pt;de;fr;it,ネジパズルブロック,ネジを外して落ちたピースで列を消そう,螺丝拼图方块,拧下螺丝 用掉落的方块消除整行,Puzzle de Tornillos,Quita tornillos y llena líneas con piezas,Quebra-Cabeça de Parafusos,Solte parafusos e complete as linhas,Schrauben-Blockpuzzle,Schrauben lösen und Reihen füllen,Puzzle de Vis,Dévissez et remplissez les lignes,Puzzle di Viti,Svita e riempi le righe con i pezzi
merge-diner,분식집 머지,재료를 합쳐 분식을 만들고 손님에게 서빙해요,🍢,com.fadongkwon.merge_diner,intoss://merge-pop,1,0,Bunsik Snack Merge,Merge ingredients and serve Korean snacks,https://fadongkwon.com/app-icons/merge-diner.png,,게임;퍼즐;머지;캐주얼;요리;경영,659,0,2026-11-24,ko;en;ja;zh;es;pt;de;fr;it,軽食堂マージ,食材を合成して軽食をお客さんに出そう,小吃店合成,合成食材 做出小吃端给客人,Merge Bar de Tapas,Fusiona ingredientes y sirve a los clientes,Merge Lanchonete,Junte ingredientes e sirva os clientes,Imbiss-Merge,Zutaten verschmelzen und Gäste bedienen,Merge Snack-Bar,Fusionnez les ingrédients et servez,Merge Tavola Calda,Unisci ingredienti e servi i clienti
snake-2048,숫자 뱀,숫자를 먹고 같은 숫자끼리 합쳐 짧아지는 뱀,🐍,com.fadongkwon.snake_2048,intoss://rock-paper-scissors,1,0,Doubling Snake,Eat numbers and merge them like 2048,https://fadongkwon.com/app-icons/snake-2048.png,,게임;아케이드;퍼즐;숫자;머지;기록도전,809,0,2026-11-13,ko;en;ja;zh;es;pt;de;fr;it,数字ヘビ,数字を食べて同じ数字を合体させるヘビ,数字贪吃蛇,吃数字 相同数字合并的贪吃蛇,Serpiente Numérica,Come números y combínalos como en 2048,Cobra dos Números,Coma números e junte-os como no 2048,Zahlenschlange,Zahlen fressen und wie 2048 verschmelzen,Serpent Numérique,Mangez des nombres et fusionnez-les,Serpente Numerico,Mangia numeri e uniscili come nel 2048
survivor-bird,버드 서바이버,날갯짓으로 피하며 자동 공격으로 버텨요,🐦,com.fadongkwon.survivor_bird,intoss://rock-paper-scissors,1,0,Wingbeat Survivors,Flap to dodge while your weapons auto-fire,https://fadongkwon.com/app-icons/survivor-bird.png,,게임;아케이드;액션;서바이버;슈팅;기록도전,828,0,2026-11-14,ko;en;ja;zh;es;pt;de;fr;it,バードサバイバー,羽ばたいて避けて自動攻撃で生き残ろう,小鸟生存者,拍翅躲避 自动攻击坚持到底,Pájaro Superviviente,Aletea y esquiva mientras disparas solo,Pássaro Sobrevivente,Bata asas e sobreviva com tiro automático,Vogel-Überlebender,Flattern ausweichen und automatisch feuern,Oiseau Survivant,Battez des ailes et tirez en automatique,Uccello Sopravvissuto,Sbatti le ali e spara in automatico
rhythm-mole,박자 두더지,음악 박자에 맞춰 두더지를 두드리는 리듬 게임,🥁,com.fadongkwon.rhythm_mole,intoss://rock-paper-scissors,1,0,Drum Beat Moles,Whack the moles right on the beat,https://fadongkwon.com/app-icons/rhythm-mole.png,,게임;아케이드;리듬;음악;순발력;기록도전,533,0,2026-11-14,ko;en;ja;zh;es;pt;de;fr;it,リズムもぐら,音楽のリズムに合わせてもぐらを叩こう,节拍地鼠,跟着节拍敲打地鼠的节奏游戏,Topo al Ritmo,Golpea los topos al ritmo de la música,Toupeira no Ritmo,Acerte as toupeiras no ritmo da música,Takt-Maulwurf,Maulwürfe im Takt der Musik hauen,Taupe en Rythme,Tapez les taupes en rythme,Talpa a Ritmo,Colpisci le talpe a ritmo di musica
merge-defense,합체 수비대,같은 수비대를 합쳐 키우고 몰려오는 적을 막아요,🛡️,com.fadongkwon.merge_defense,intoss://rock-paper-scissors,1,0,Merge Gate Guards,Merge your guards and hold back the waves,https://fadongkwon.com/app-icons/merge-defense.png,,게임;디펜스;머지;전략;캐주얼;기록도전,667,0,2026-11-14,ko;en;ja;zh;es;pt;de;fr;it,合体ディフェンス,同じ守備隊を合体させて敵の波を防ごう,合体守卫,合体升级守卫 抵挡一波波敌人,Defensa Fusión,Fusiona guardias y frena las oleadas,Defesa Fusão,Junte guardas e segure as ondas inimigas,Fusions-Wache,Wachen verschmelzen und Wellen abwehren,Défense Fusion,Fusionnez vos gardes et tenez bon,Difesa Fusione,Unisci le guardie e ferma le ondate
fortune-tycoon,띠 운세 공방,열두 띠 동물과 공방을 키워 행운 조각을 모아요,🧧,com.fadongkwon.fortune_tycoon,intoss://rock-paper-scissors,1,0,Zodiac Fortune Workshop,Run a workshop with twelve zodiac animals,https://fadongkwon.com/app-icons/fortune-tycoon.png,,게임;방치형;키우기;띠;운세;캐주얼,729,0,2026-11-14,ko;en;ja;zh;es;pt;de;fr;it,干支の福工房,十二支の動物と工房を育てて福を集めよう,生肖运势工坊,和十二生肖一起经营工坊收集好运,Taller de la Fortuna Zodiacal,Dirige un taller con los doce animales,Oficina da Sorte Zodiacal,Cuide de uma oficina com os doze animais,Tierkreis-Glückswerkstatt,Werkstatt mit den zwölf Tierkreistieren,Atelier de la Chance Zodiacale,Gérez un atelier avec les douze animaux,Bottega della Fortuna Zodiacale,Gestisci una bottega con i dodici animali
board-cards,오목 카드 대국,능력 카드로 오목 고수 5명을 차례로 꺾어요,🃏,com.fadongkwon.board_cards,intoss://sea-battle,1,0,Gomoku Card Duel,Beat five Gomoku rivals with power cards,https://fadongkwon.com/app-icons/board-cards.png,,게임;보드;오목;카드;로그라이크;두뇌,800,0,2026-11-14,ko;en;ja;zh;es;pt;de;fr;it,五目カード対局,能力カードで五目の強敵5人に勝とう,五子棋卡牌对决,用能力卡击败五位五子棋高手,Duelo de Cartas Gomoku,Vence a cinco rivales de Gomoku con cartas,Duelo de Cartas Gomoku,Vença cinco rivais de Gomoku com cartas,Gomoku-Kartenduell,Fünf Gomoku-Gegner mit Karten besiegen,Duel de Cartes Gomoku,Battez 5 rivaux au Gomoku avec des cartes,Duello di Carte Gomoku,Batti cinque rivali a Gomoku con le carte
yut-territory,윷 땅따먹기,윷을 던진 만큼 나가 땅을 둘러싸 차지해요,🚩,com.fadongkwon.yut_territory,intoss://sea-battle,1,0,Yut Land Grab,Throw yut and fence in land to claim it,https://fadongkwon.com/app-icons/yut-territory.png,,게임;보드;전통;윷놀이;땅따먹기;대전,818,0,2026-11-13,ko;en;ja;zh;es;pt;de;fr;it,ユンノリ陣取り,ユンを投げて進み土地を囲んで陣取り,尤茨圈地,掷尤茨前进 圈地占领,Yut Territorio,Lanza el yut y encierra terreno,Yut Território,Jogue o yut e cerque territórios,Yut Landnahme,Yut werfen und Land einkreisen,Yut Territoire,Lancez le yut et encerclez des terres,Yut Territorio,Lancia lo yut e conquista territori
billiards-castle,당구 공성전,쿠션을 타고 블록 성을 무너뜨려 깃발을 쓰러뜨려요,🎱,com.fadongkwon.billiards_castle,intoss://pixel-pong,1,0,Cue Ball Siege,Bank shots off cushions to topple castles,https://fadongkwon.com/app-icons/billiards-castle.png,,게임;스포츠;당구;물리;퍼즐;레벨,720,0,2026-11-24,ko;en;ja;zh;es;pt;de;fr;it,ビリヤード攻城戦,クッションを使ってブロックの城を崩そう,台球攻城,借库边反弹击垮积木城堡,Asedio de Billar,Usa las bandas para derribar castillos,Cerco de Sinuca,Use as tabelas para derrubar castelos,Billard-Belagerung,Über Banden Burgen zum Einsturz bringen,Siège de Billard,Jouez les bandes pour abattre des châteaux,Assedio di Biliardo,Usa le sponde per abbattere i castelli
geo-history,역사 지도 찍기,한국사 사건이 일어난 곳을 지도에 콕 찍어요,📍,com.fadongkwon.geo_history,intoss://daily-econ,1,0,History Map Pin,Pin where Korean history happened on a map,https://fadongkwon.com/app-icons/geo-history.png,,퀴즈;한국사;지리;지도;교육;데일리,204,0,2026-11-13,ko,,,,,,,,,,,,,,
hangul-alchemy,한글 연금술,자모를 섞어 글자와 실제 낱말을 만들어요,⚗️,com.fadongkwon.hangul_alchemy,intoss://daily-econ,1,0,Hangul Alchemy,Combine Hangul letters to discover real words,https://fadongkwon.com/app-icons/hangul-alchemy.png,,게임;퍼즐;단어;한글;조합;교육,567,0,2026-11-13,ko,,,,,,,,,,,,,,
lotto-fishing,번호 낚시,연못의 번호 공을 낚아 서로 다른 6개를 모아요,🎣,com.fadongkwon.lotto_fishing,intoss://juice-spinner,1,0,Number Ball Angler,Catch six different numbered balls,https://fadongkwon.com/app-icons/lotto-fishing.png,,게임;캐주얼;낚시;번호;수집;재미,590,0,2026-11-24,ko;en;ja;zh;es;pt;de;fr;it,ナンバー釣り,池の番号ボールを釣って6個集めよう,号码钓鱼,钓起号码球 集齐六个不同号码,Pesca de números,Pesca seis bolas con números distintos,Pesca de números,Pesque seis bolas de números diferentes,Zahlen-Angeln,Sechs verschiedene Zahlenkugeln angeln,Pêche aux numéros,Pêchez six boules aux numéros différents,Pesca dei numeri,Pesca sei palline con numeri diversi
hub-siege,파동권 공성전,대포와 당구로 성을 무너뜨리는 물리 게임 모음,🏰,com.fadongkwon.hub_siege,intoss://hub-siege,1,0,FDK Siege,Physics games for toppling castles,https://fadongkwon.com/app-icons/hub-siege.png,,게임;퍼즐;물리;파괴;가로;모음,620,0,2026-11-24,ko;en;ja;zh;es;pt;de;fr;it,,城をくずす物理ゲーム集,,推倒城堡的物理游戏合集,,Juegos de física para derribar castillos,,Jogos de física para derrubar castelos,,Physikspiele zum Burgen-Umstürzen,,Jeux de physique pour abattre des châteaux,,Giochi di fisica per abbattere castelli
wrecking-siege,철퇴 공성전,철퇴를 휘둘러 성을 무너뜨리는 물리 게임,🏗️,com.fadongkwon.wrecking_siege,intoss://wrecking-siege,1,0,Wrecking Siege,Swing the wrecking ball and topple castles,https://fadongkwon.com/app-icons/wrecking-siege.png,,게임;퍼즐;물리;파괴;진자;레벨,768,0,2026-11-24,ko;en;ja;zh;es;pt;de;fr;it,鉄球攻城戦,,铁球攻城,,Asedio con Bola,,Cerco da Bola,,Abrissbirnen-Belagerung,,Siège au Boulet,,Assedio a Palla,
stretch-routine,스트레칭 루틴,부위별 3~5분 스트레칭을 그림·음성으로 따라 해요,🧘,com.fadongkwon.stretch_routine,intoss://name-lotto,1,0,Stretch Routine,Stretch routines with pictures and voice,https://fadongkwon.com/app-icons/stretch-routine.png,,스트레칭;운동;건강;생활;도구,127,0,2026-11-26,ko;en,,,,,,,,,,,,,,
food-calorie,칼로리 사전,음식 열량·영양 성분 찾고 먹은 것 기록하기,🍚,com.fadongkwon.food_calorie,intoss://name-lotto,1,0,Korean Food Calories,Look up Korean food calories and log meals,https://fadongkwon.com/app-icons/food-calorie.png,,칼로리;영양;식단;건강;생활,87,0,2026-11-26,ko,,,,,,,,,,,,,,
forest-map,자연휴양림 지도,전국 자연휴양림 찾고 방문 도장 찍기,🌲,com.fadongkwon.forest_map,intoss://car-lotto,1,0,Korea Forest Map,Find forest retreats across Korea,https://fadongkwon.com/app-icons/forest-map.png,,휴양림;숲;나들이;여행;지도,50,0,2026-11-28,ko,,,,,,,,,,,,,,
hub-health,파동권 건강생활,홈트·스트레칭·칼로리·아이 성장 도구 4종을 한 앱에,🌿,com.fadongkwon.hub_health,intoss://name-lotto,1,1,Health Life,Workouts · stretches · food calories & child growth,https://fadongkwon.com/app-icons/hub-health.png,,생활;운동;건강;스트레칭;칼로리;육아;성장;모음,116,0,2026-11-26,ko;en,,,,,,,,,,,,,,
face-fortune,AI 관상 · 손금,사진 한 장으로 보는 전통 관상과 손금 이야기,✨,com.fadongkwon.face_fortune,intoss://lotto-saving,1,0,AI Face & Palm Reading,On-device face and palm fortune from a single photo,https://fadongkwon.com/app-icons/face-fortune.png,,운세;관상;손금;궁합;콘텐츠;재미,855,0,2026-12-08,,,,,,,,,,,,,,,
child-growth,우리 애 커서 몇 cm?,질병관리청 성장도표 백분위 · 예상 성인 키 · 사진 실측 계산,📏,com.fadongkwon.child_growth,intoss://name-lotto,1,0,Future Height,KDCA growth percentiles · adult height prediction · photo ruler,https://fadongkwon.com/app-icons/child-growth.png,,육아;성장;키;몸무게;건강;생활,131,0,2026-12-29,,,,,,,,,,,,,,,
funny-meter,킹받는 미터기,친구 차 택시·회의비·모임 1/N 레트로 LED 미터기,🚕,com.fadongkwon.funny_meter,intoss://juice-spinner,1,0,Gag Taxi Meter,Retro LED meter for friend rides · meeting burn & party splits,https://fadongkwon.com/app-icons/funny-meter.png,,파티;복불복;모임;택시;회의비;정산;유머,264,0,2026-12-22,,,,,,,,,,,,,,,
pocket-synth,포켓 신스,아무 데나 톡톡 누르면 완성되는 한 손 즉흥 악기,🎹,com.fadongkwon.pocket_synth,intoss://star-lotto,1,0,Pocket Synth,Tap anywhere to jam in tune — one-hand synth pad,https://fadongkwon.com/app-icons/pocket-synth.png,,생활;도구;음악;악기;신디사이저;로파이,101,0,2026-12-22,,,,,,,,,,,,,,,
face-challenge,AI 얼굴 챌린지,카메라 앞에서 버텨봐! 리얼 보이스 참참참 · 웃음 참기,🎭,com.fadongkwon.face_challenge,intoss://juice-spinner,0,0,AI Face Challenge,On-device camera challenges — Voice Look Away & Try Not to Laugh,https://fadongkwon.com/app-icons/face-challenge.png,,파티;복불복;모임;카메라;챌린지;참참참;웃음참기;재미,190,0,2026-12-22,,,,,,,,,,,,,,,
turtle-neck,거북목 잔소리 알리미,고개가 앞으로 나올 때마다 화면 블러·음성 잔소리 알림,🐢,com.fadongkwon.turtle_neck,intoss://name-lotto,1,0,Turtle Neck Alert,On-device posture reminder with screen blur & voice nags,https://fadongkwon.com/app-icons/turtle-neck.png,,생활;건강;자세;거북목;집중;공부;알림,90,0,2026-12-23,,,,,,,,,,,,,,,
ai-cham,AI 참참참,참! 참! 참!! 박자에 맞춰 고개를 돌리는 온디바이스 대결,👉,com.fadongkwon.ai_cham,intoss://juice-spinner,1,0,AI Look Away,Turn your head on the beat to dodge the AI finger,https://fadongkwon.com/app-icons/ai-cham.png,,파티;복불복;모임;카메라;참참참;챌린지;재미,191,0,2026-12-29,,,,,,,,,,,,,,,
no-laugh,웃음 참기 챌린지,헬륨·악마·로봇 랜덤 변조 보이스 폭격 속에서 버텨라!,😐,com.fadongkwon.no_laugh,intoss://juice-spinner,1,0,Try Not to Laugh,Survive random pitch-shifted voice roasts without smiling,https://fadongkwon.com/app-icons/no-laugh.png,,파티;복불복;모임;카메라;웃음참기;챌린지;재미,192,0,2026-12-29,,,,,,,,,,,,,,,
snapwake,정신차려 알람,2~5단계 연속 미션을 모두 깨야 꺼지는 극악 기상 콤보 알람,⏰,com.fadongkwon.snapwake,intoss://star-lotto,1,0,SnapWake,Brutal 2-5 stage combo mission alarm clock,https://fadongkwon.com/app-icons/snapwake.png,,알람;기상;미션;콤보;생활;도구,109,0,2026-12-22,,,,,,,,,,,,,,,
dotpocket,도트포켓,영수증·일회용 필름·4색 도트·2003 피처폰 감성의 1-탭 레트로 카메라,📷,com.fadongkwon.dotpocket,intoss://star-lotto,1,0,DotPocket,1-tap retro toy camera: receipt · film · dot & 2003 VGA,https://fadongkwon.com/app-icons/dotpocket.png,,카메라;사진;레트로;필터;영수증;필름;도트;생활;도구,140,0,2026-12-23,ko;en,,,,,,,,,,,,,,
body-rush,바디러시,몸으로 부수고 피하고 춤춰라! 전면 카메라 7종 AR 모션 홈트,🏃,com.fadongkwon.body_rush,intoss://name-lotto,1,0,BodyRush,7 AR motion workout games — catch · run · box · head & K-POP dance,https://fadongkwon.com/app-icons/body-rush.png,,생활;건강;운동;홈트;카메라;AR;모션;댄스;복싱;러닝,153,0,2026-12-24,,,,,,,,,,,,,,,
tukmemo,툭메모,생각나면 바로 툭 적어두는 초고속 미니멀 메모·할 일,📝,com.fadongkwon.tukmemo,intoss://star-lotto,1,0,TukMemo,Ultra-fast minimalist notes & daily checklist,https://fadongkwon.com/app-icons/tukmemo.png,,생활;편의;도구;메모;할일;루틴;생산성,78,0,2026-12-26,,,,,,,,,,,,,,,
retro-photobooth,레트로 네컷,3초 타이머 4컷 촬영·5종 프레임의 레트로 포토부스,🎞️,com.fadongkwon.retro_photobooth,intoss://star-lotto,0,0,Retro 4-Cut,1-tap 4-cut retro photo booth with 5 frames & film filters,https://fadongkwon.com/app-icons/retro-photobooth.png,,카메라;사진;네컷;포토부스;레트로;생활;도구,144,0,2026-12-26,ko;en,,,,,,,,,,,,,,
pixel-paint,픽셀 그림판,8×8~32×32 캔버스에 손가락으로 톡톡 그리는 도트 그림판,🎨,com.fadongkwon.pixel_paint,intoss://star-lotto,1,0,Pixel Paint,Draw retro pixel art with mirror mode & curated palettes,https://fadongkwon.com/app-icons/pixel-paint.png,,그림판;픽셀;도트;드로잉;크리에이티브;생활;도구,68,0,2026-12-27,ko;en,,,,,,,,,,,,,,
lofi-mixer,로파이 백색소음 믹서,빗소리·모닥불·파도·로파이 패드 7채널 실시간 사운드 믹서,🎧,com.fadongkwon.lofi_mixer,intoss://star-lotto,1,0,Lo-Fi Noise Mixer,7-channel real-time rain · fireplace & lo-fi ambient mixer,https://fadongkwon.com/app-icons/lofi-mixer.png,,백색소음;로파이;ASMR;집중;수면;생활;도구,98,0,2026-12-27,ko;en,,,,,,,,,,,,,,
vibe-pomodoro,감성 뽀모도로,4종 감성 테마·빗소리와 함께하는 아날로그 집중 타이머,🍅,com.fadongkwon.vibe_pomodoro,intoss://star-lotto,1,0,Vibe Pomodoro,Cozy focus timer with 4 aesthetic themes & soft rain sound,https://fadongkwon.com/app-icons/vibe-pomodoro.png,,뽀모도로;타이머;집중;공부;생산성;생활;도구,94,0,2026-12-27,ko;en,,,,,,,,,,,,,,
hub-studio,파동권 스튜디오,레트로 카메라·네컷·그림판·악기·백색소음·뽀모도로·메모·알람 8종을 한 앱에,🎬,com.fadongkwon.hub_studio,intoss://star-lotto,0,0,FDK Studio,8 creative & daily tools: cam · 4-cut · pixel · synth · lo-fi · timer · notes & alarm,https://fadongkwon.com/app-icons/hub-studio.png,,생활;편의;도구;카메라;네컷;그림판;악기;백색소음;뽀모도로;메모;알람;모음,99,0,2026-12-26,ko;en,,,,,,,,,,,,,,
sword-forge,대장간 +30,망치질 한 번에 운명이 갈리는 +30 신검 제련,⚔️,com.fadongkwon.sword_forge,intoss://rock-paper-scissors,1,0,Forge +30,Strike the anvil and forge your blade from +0 to +30,https://fadongkwon.com/app-icons/sword-forge.png,,강화;대장간;검;RPG;시뮬레이터;아케이드;오락실,941,0,2026-12-31,ko;en;ja;zh;es;pt;de;fr;it,鍛冶屋 +30,一撃で運命が決まる+30神剣強化シミュレーター,铁匠铺 +30,一锤定胜负打造+30创世神剑,Forja +30,Forja tu espada desde +0 hasta +30,Forja +30,Forje sua espada de +0 até +30,Schmiede +30,Schmiede dein Schwert bis auf +30,Forge +30,Forgez votre épée de +0 à +30,Fucina +30,Forgia la tua spada da +0 a +30
bungeoppang-tycoon,레트로 붕어빵 타이쿤,겨울 포장마차 황금 붕어빵 스피드 굽기,🐟,com.fadongkwon.bungeoppang_tycoon,intoss://rock-paper-scissors,0,1,Bungeoppang Tycoon,Bake golden winter fish-shaped pastries at full speed,https://fadongkwon.com/app-icons/bungeoppang-tycoon.png,,붕어빵;타이쿤;요리;겨울;포장마차;아케이드;오락실,932,0,2026-12-31,ko;en;ja;zh;es;pt;de;fr;it,レトロたい焼きタイクーン,冬の屋台で黄金たい焼きスピード焼き,复古鲷鱼烧大亨,冬日路边摊金黄鲷鱼烧极速烘焙,Bungeoppang Tycoon,Hornea pastelitos dorados de invierno,Bungeoppang Tycoon,Asse bolinhos dourados de inverno rápido,Bungeoppang Tycoon,Backe goldene Winter-Fischwaffeln schnell,Bungeoppang Tycoon,Préparez des gaufres dorées d’hiver,Bungeoppang Tycoon,Cuoci dolcetti dorati invernali veloci
claw-machine,오락실 인형 뽑기,2D 물리 크레인으로 인형 24종 도감 수집,🧸,com.fadongkwon.claw_machine,intoss://rock-paper-scissors,0,0,Arcade Claw Machine,2D physics crane game — collect all 24 plushies,https://fadongkwon.com/app-icons/claw-machine.png,,인형뽑기;크레인;오락실;물리;아케이드;도감;수집,901,0,2026-12-31,ko;en;ja;zh;es;pt;de;fr;it,ゲームセンターUFOキャッチャー,2D物理クレーンでぬいぐるみ24種をコレクション,街机抓娃娃机,2D物理抓娃娃机 收集24款原创公仔图鉴,Máquina de Garra Arcade,Grúa física 2D — colecciona 24 peluches,Máquina de Garra Arcade,Garra física 2D — colecione 24 bichinhos,Arcade Greifautomat,2D-Physik-Greifer — sammle 24 Plüschtiere,Machine à Pince Arcade,Grue physique 2D — 24 peluches à gagner,Macchina Artiglio Arcade,Gru fisica 2D — colleziona 24 peluche
parking-master,주차의 달인,리얼 조향 감각으로 80단계 무사고 주차 도전,🚗,com.fadongkwon.parking_master,intoss://rock-paper-scissors,0,0,Parking Master,Realistic steering & 80 parking stages,https://fadongkwon.com/app-icons/parking-master.png,,주차;운전;자동차;조향;시뮬레이터;아케이드;오락실;퍼즐,870,0,2027-01-01,ko;en;ja;zh;es;pt;de;fr;it,駐車の達人,リアル操舵で80ステージ無事故駐車に挑戦,停车大师,真实转向手感 挑战80关无事故停车,Maestro del Estacionamiento,Dirección realista y 80 niveles de parking,Mestre do Estacionamento,Direção realista e 80 fases para estacionar,Einpark-Meister,Realistische Lenkung & 80 Park-Level,Maître du Stationnement,Direction réaliste et 80 niveaux de parking,Maestro del Parcheggio,Sterzo realistico e 80 livelli di parcheggio
`,Gi=[{id:"bear",rarity:"common",shape:"round",radius:.62,density:.95,friction:.62,restitution:.16,color:"#c98a5b",accent:"#8c5530",belly:"#f5d9be",dupPoints:30},{id:"cat",rarity:"common",shape:"round",radius:.6,density:.9,friction:.58,restitution:.18,color:"#f5a962",accent:"#d97724",belly:"#fff4e0",dupPoints:30},{id:"chick",rarity:"common",shape:"round",radius:.56,density:.82,friction:.55,restitution:.22,color:"#fde047",accent:"#f97316",belly:"#fef9c3",dupPoints:30},{id:"octo",rarity:"common",shape:"round",radius:.63,density:.92,friction:.68,restitution:.2,color:"#f472b6",accent:"#db2777",belly:"#fbcfe8",dupPoints:30},{id:"bunny",rarity:"common",shape:"oval",radius:.58,density:.88,friction:.64,restitution:.16,color:"#f8fafc",accent:"#f9a8d4",belly:"#ffffff",dupPoints:30},{id:"frog",rarity:"common",shape:"round",radius:.6,density:.92,friction:.56,restitution:.24,color:"#4ade80",accent:"#16a34a",belly:"#dcfce7",dupPoints:30},{id:"panda",rarity:"common",shape:"oval",radius:.62,density:1.05,friction:.66,restitution:.14,color:"#f1f5f9",accent:"#1e293b",belly:"#ffffff",dupPoints:30},{id:"duck",rarity:"common",shape:"round",radius:.58,density:.86,friction:.52,restitution:.24,color:"#facc15",accent:"#ea580c",belly:"#fef08a",dupPoints:30},{id:"donut",rarity:"common",shape:"round",radius:.6,density:.85,friction:.6,restitution:.18,color:"#fb7185",accent:"#e2a36b",belly:"#fff1f2",dupPoints:30},{id:"onigiri",rarity:"common",shape:"box",radius:.56,density:.96,friction:.7,restitution:.12,color:"#f8fafc",accent:"#1e293b",belly:"#fca5a5",dupPoints:30},{id:"star_cap",rarity:"common",shape:"capsule",radius:.56,density:.84,friction:.42,restitution:.28,color:"#60a5fa",accent:"#fde047",belly:"#e0f2fe",dupPoints:35},{id:"retropad",rarity:"common",shape:"box",radius:.6,density:1.08,friction:.74,restitution:.1,color:"#94a3b8",accent:"#ef4444",belly:"#e2e8f0",dupPoints:35},{id:"shiba",rarity:"rare",shape:"oval",radius:.62,density:1.08,friction:.62,restitution:.15,color:"#ea9b4c",accent:"#9a4e16",belly:"#fff7ed",dupPoints:80},{id:"penguin",rarity:"rare",shape:"oval",radius:.61,density:1.12,friction:.5,restitution:.18,color:"#38bdf8",accent:"#0f172a",belly:"#f8fafc",dupPoints:80},{id:"dino",rarity:"rare",shape:"oval",radius:.64,density:1.18,friction:.65,restitution:.14,color:"#34d399",accent:"#059669",belly:"#d1fae5",dupPoints:80},{id:"alpaca",rarity:"rare",shape:"oval",radius:.63,density:1.02,friction:.68,restitution:.16,color:"#fbcfe8",accent:"#ec4899",belly:"#fff1f2",dupPoints:80},{id:"whale",rarity:"rare",shape:"round",radius:.66,density:1.15,friction:.48,restitution:.2,color:"#2dd4bf",accent:"#0d9488",belly:"#ccfbf1",dupPoints:85},{id:"robot",rarity:"rare",shape:"box",radius:.62,density:1.28,friction:.72,restitution:.1,color:"#818cf8",accent:"#38bdf8",belly:"#e0e7ff",dupPoints:85},{id:"gem_cap",rarity:"rare",shape:"capsule",radius:.58,density:1.06,friction:.38,restitution:.26,color:"#c084fc",accent:"#f472b6",belly:"#f3e8ff",dupPoints:90},{id:"bungeo",rarity:"rare",shape:"oval",radius:.62,density:1,friction:.66,restitution:.14,color:"#f59e0b",accent:"#92400e",belly:"#fef3c7",dupPoints:90},{id:"astro",rarity:"legendary",shape:"oval",radius:.65,density:1.24,friction:.54,restitution:.18,color:"#e2e8f0",accent:"#3b82f6",belly:"#1e293b",dupPoints:200},{id:"crown",rarity:"legendary",shape:"box",radius:.64,density:1.38,friction:.66,restitution:.12,color:"#fbbf24",accent:"#ef4444",belly:"#fef08a",dupPoints:220},{id:"unicorn",rarity:"legendary",shape:"oval",radius:.66,density:1.22,friction:.58,restitution:.16,color:"#f5d0fe",accent:"#a855f7",belly:"#ffffff",dupPoints:220},{id:"dragon",rarity:"legendary",shape:"round",radius:.68,density:1.32,friction:.56,restitution:.18,color:"#fb7185",accent:"#fbbf24",belly:"#fef08a",dupPoints:250}],Bu=Object.fromEntries(Gi.map(i=>[i.id,i])),Yi={common:Gi.filter(i=>i.rarity==="common"),rare:Gi.filter(i=>i.rarity==="rare"),legendary:Gi.filter(i=>i.rarity==="legendary")},Ou=[{id:"pastel",cost:0,cabinetBgTop:"#fff0f6",cabinetBgBot:"#e0f2fe",frameColor:"#ff7eb6",neonColor:"#ff4d94",chuteColor:"#fbcfe8",railColor:"#f472b6",floorColor:"#fce7f3"},{id:"neon",cost:250,cabinetBgTop:"#161130",cabinetBgBot:"#25184d",frameColor:"#7c3aed",neonColor:"#22d3ee",chuteColor:"#312e81",railColor:"#38bdf8",floorColor:"#1e1b4b"},{id:"space",cost:600,cabinetBgTop:"#090d24",cabinetBgBot:"#132043",frameColor:"#3b82f6",neonColor:"#a78bfa",chuteColor:"#1e293b",railColor:"#60a5fa",floorColor:"#0f172a"},{id:"gold",cost:1200,cabinetBgTop:"#2a1a08",cabinetBgBot:"#42280c",frameColor:"#d97706",neonColor:"#fde047",chuteColor:"#451a03",railColor:"#fbbf24",floorColor:"#3b2108"}],zu=Object.fromEntries(Ou.map(i=>[i.id,i])),si=8,Zo=180*1e3,Cm=5,Rm=5;function Gu(i=Date.now()){const e=new Date(i),t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${s}`}function Pm(i=Date.now()){return{coins:si,lastCoinTick:i,lastDailyDate:Gu(i),points:0,collection:{},unlockedThemes:["pastel"],activeTheme:"pastel",totalDrops:0,totalCatches:0,currentStreak:0,bestStreak:0,hapticOn:!0}}function Lm(i,e=Date.now()){const t=Pm(e);if(!i||typeof i!="object")return t;const n=i,s=["pastel","neon","space","gold"],o=Array.isArray(n.unlockedThemes)?n.unlockedThemes.filter(l=>s.includes(l)):["pastel"];o.includes("pastel")||o.unshift("pastel");const r=n.activeTheme&&o.includes(n.activeTheme)?n.activeTheme:"pastel",a={};if(n.collection&&typeof n.collection=="object")for(const[l,c]of Object.entries(n.collection))Bu[l]&&typeof c=="number"&&c>0&&(a[l]=Math.floor(c));return{coins:typeof n.coins=="number"&&Number.isFinite(n.coins)?Math.max(0,Math.floor(n.coins)):t.coins,lastCoinTick:typeof n.lastCoinTick=="number"&&Number.isFinite(n.lastCoinTick)?n.lastCoinTick:e,lastDailyDate:typeof n.lastDailyDate=="string"?n.lastDailyDate:t.lastDailyDate,points:typeof n.points=="number"&&Number.isFinite(n.points)?Math.max(0,Math.floor(n.points)):0,collection:a,unlockedThemes:o,activeTheme:r,totalDrops:typeof n.totalDrops=="number"?Math.max(0,Math.floor(n.totalDrops)):0,totalCatches:typeof n.totalCatches=="number"?Math.max(0,Math.floor(n.totalCatches)):0,currentStreak:typeof n.currentStreak=="number"?Math.max(0,Math.floor(n.currentStreak)):0,bestStreak:typeof n.bestStreak=="number"?Math.max(0,Math.floor(n.bestStreak)):0,hapticOn:typeof n.hapticOn=="boolean"?n.hapticOn:!0}}function Fl(i,e=Date.now()){let t=!1,n=0;const s=Gu(e);if(i.lastDailyDate!==s)return i.lastDailyDate=s,i.coins=Math.max(i.coins,si)+Rm,i.lastCoinTick=e,t=!0,{dailyGranted:t,regenAdded:n};if(i.coins>=si)return i.lastCoinTick=e,{dailyGranted:t,regenAdded:n};const o=Math.max(0,e-i.lastCoinTick);if(o>=Zo){const r=Math.floor(o/Zo),a=Math.min(si,i.coins+r);n=a-i.coins,i.coins=a,i.lastCoinTick=a>=si?e:i.lastCoinTick+r*Zo}return{dailyGranted:t,regenAdded:n}}function Hu(i,e=Date.now()){if(i.coins>=si)return 0;const t=Math.max(0,e-i.lastCoinTick);return Math.max(0,Zo-t)}function Im(i,e=Date.now()){if(Fl(i,e),i.coins<=0)return!1;const t=i.coins>=si;return i.coins-=1,i.totalDrops+=1,t&&i.coins<si&&(i.lastCoinTick=e),!0}function Nm(i,e=Cm,t=Date.now()){i.coins+=e,i.coins>=si&&(i.lastCoinTick=t)}function Dm(i,e){const t=Bu[e];if(!t)return null;const n=i.collection[e]??0,s=n===0;i.collection[e]=n+1,i.totalCatches+=1,i.currentStreak+=1,i.currentStreak>i.bestStreak&&(i.bestStreak=i.currentStreak);const o=s?Math.round(t.dupPoints*.5):t.dupPoints;return i.points+=o,{plush:t,isNew:s,pointsAwarded:o,countNow:n+1,streak:i.currentStreak}}function km(i){i.currentStreak=0}function Ul(i){const e=Gi.length,t=Object.keys(i.collection).filter(s=>(i.collection[s]??0)>0).length,n=e>0?Math.round(t/e*100):0;return{owned:t,total:e,pct:n}}function Fm(i,e){if(i.unlockedThemes.includes(e))return i.activeTheme=e,"selected";const t=zu[e];return!t||i.points<t.cost?"insufficient":(i.points-=t.cost,i.unlockedThemes.push(e),i.activeTheme=e,"unlocked")}function Um(i,e=new Set,t=Math.random){const n=o=>{const r=o.map(c=>e.has(c.id)?1:1.6),a=r.reduce((c,u)=>c+u,0);let l=t()*a;for(let c=0;c<o.length;c++)if(l-=r[c]??1,l<=0)return o[c];return o[o.length-1]},s=[];if(i){for(let o=0;o<2;o++)s.push(n(Yi.legendary));for(let o=0;o<4;o++)s.push(n(Yi.rare));for(let o=0;o<8;o++)s.push(n(Yi.common))}else{const o=t()<.35?1:0;for(let r=0;r<o;r++)s.push(n(Yi.legendary));for(let r=0;r<3;r++)s.push(n(Yi.rare));for(;s.length<14;)s.push(n(Yi.common))}for(let o=s.length-1;o>0;o--){const r=Math.floor(t()*(o+1)),a=s[o];s[o]=s[r],s[r]=a}return s}class An{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){const e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){const e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){const t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new E);const t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new E);const n=this.elements,s=e.x,o=e.y,r=e.z;return t.x=n[0]*s+n[1]*o+n[2]*r,t.y=n[3]*s+n[4]*o+n[5]*r,t.z=n[6]*s+n[7]*o+n[8]*r,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new An);const n=this.elements,s=e.elements,o=t.elements,r=n[0],a=n[1],l=n[2],c=n[3],u=n[4],f=n[5],d=n[6],h=n[7],p=n[8],v=s[0],g=s[1],m=s[2],x=s[3],T=s[4],y=s[5],b=s[6],S=s[7],_=s[8];return o[0]=r*v+a*x+l*b,o[1]=r*g+a*T+l*S,o[2]=r*m+a*y+l*_,o[3]=c*v+u*x+f*b,o[4]=c*g+u*T+f*S,o[5]=c*m+u*y+f*_,o[6]=d*v+h*x+p*b,o[7]=d*g+h*T+p*S,o[8]=d*m+h*y+p*_,t}scale(e,t){t===void 0&&(t=new An);const n=this.elements,s=t.elements;for(let o=0;o!==3;o++)s[3*o+0]=e.x*n[3*o+0],s[3*o+1]=e.y*n[3*o+1],s[3*o+2]=e.z*n[3*o+2];return t}solve(e,t){t===void 0&&(t=new E);const n=3,s=4,o=[];let r,a;for(r=0;r<n*s;r++)o.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)o[r+s*a]=this.elements[r+3*a];o[3]=e.x,o[7]=e.y,o[11]=e.z;let l=3;const c=l;let u;const f=4;let d;do{if(r=c-l,o[r+s*r]===0){for(a=r+1;a<c;a++)if(o[r+s*a]!==0){u=f;do d=f-u,o[d+s*r]+=o[d+s*a];while(--u);break}}if(o[r+s*r]!==0)for(a=r+1;a<c;a++){const h=o[r+s*a]/o[r+s*r];u=f;do d=f-u,o[d+s*a]=d<=r?0:o[d+s*a]-o[d+s*r]*h;while(--u)}}while(--l);if(t.z=o[2*s+3]/o[2*s+2],t.y=(o[1*s+3]-o[1*s+2]*t.z)/o[1*s+1],t.x=(o[0*s+3]-o[0*s+2]*t.z-o[0*s+1]*t.y)/o[0*s+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new An);const t=3,n=6,s=Bm;let o,r;for(o=0;o<3;o++)for(r=0;r<3;r++)s[o+n*r]=this.elements[o+3*r];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3;const l=a;let c;const u=n;let f;do{if(o=l-a,s[o+n*o]===0){for(r=o+1;r<l;r++)if(s[o+n*r]!==0){c=u;do f=u-c,s[f+n*o]+=s[f+n*r];while(--c);break}}if(s[o+n*o]!==0)for(r=o+1;r<l;r++){const d=s[o+n*r]/s[o+n*o];c=u;do f=u-c,s[f+n*r]=f<=o?0:s[f+n*r]-s[f+n*o]*d;while(--c)}}while(--a);o=2;do{r=o-1;do{const d=s[o+n*r]/s[o+n*o];c=n;do f=n-c,s[f+n*r]=s[f+n*r]-s[f+n*o]*d;while(--c)}while(r--)}while(--o);o=2;do{const d=1/s[o+n*o];c=n;do f=n-c,s[f+n*o]=s[f+n*o]*d;while(--c)}while(o--);o=2;do{r=2;do{if(f=s[t+r+n*o],isNaN(f)||f===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(o,r,f)}while(r--)}while(o--);return e}setRotationFromQuaternion(e){const t=e.x,n=e.y,s=e.z,o=e.w,r=t+t,a=n+n,l=s+s,c=t*r,u=t*a,f=t*l,d=n*a,h=n*l,p=s*l,v=o*r,g=o*a,m=o*l,x=this.elements;return x[0]=1-(d+p),x[1]=u-m,x[2]=f+g,x[3]=u+m,x[4]=1-(c+p),x[5]=h-v,x[6]=f-g,x[7]=h+v,x[8]=1-(c+d),this}transpose(e){e===void 0&&(e=new An);const t=this.elements,n=e.elements;let s;return n[0]=t[0],n[4]=t[4],n[8]=t[8],s=t[1],n[1]=t[3],n[3]=s,s=t[2],n[2]=t[6],n[6]=s,s=t[5],n[5]=t[7],n[7]=s,e}}const Bm=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class E{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new E);const n=e.x,s=e.y,o=e.z,r=this.x,a=this.y,l=this.z;return t.x=a*o-l*s,t.y=l*n-r*o,t.z=r*s-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new E(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new E(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new An([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const e=this.x,t=this.y,n=this.z,s=Math.sqrt(e*e+t*t+n*n);if(s>0){const o=1/s;this.x*=o,this.y*=o,this.z*=o}else this.x=0,this.y=0,this.z=0;return s}unit(e){e===void 0&&(e=new E);const t=this.x,n=this.y,s=this.z;let o=Math.sqrt(t*t+n*n+s*s);return o>0?(o=1/o,e.x=t*o,e.y=n*o,e.z=s*o):(e.x=1,e.y=0,e.z=0),e}length(){const e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z;return Math.sqrt((o-t)*(o-t)+(r-n)*(r-n)+(a-s)*(a-s))}distanceSquared(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z;return(o-t)*(o-t)+(r-n)*(r-n)+(a-s)*(a-s)}scale(e,t){t===void 0&&(t=new E);const n=this.x,s=this.y,o=this.z;return t.x=e*n,t.y=e*s,t.z=e*o,t}vmul(e,t){return t===void 0&&(t=new E),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new E),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new E),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){const n=this.length();if(n>0){const s=Om,o=1/n;s.set(this.x*o,this.y*o,this.z*o);const r=zm;Math.abs(s.x)<.9?(r.set(1,0,0),s.cross(r,e)):(r.set(0,1,0),s.cross(r,e)),s.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){const s=this.x,o=this.y,r=this.z;n.x=s+(e.x-s)*t,n.y=o+(e.y-o)*t,n.z=r+(e.z-r)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(Vc),Vc.almostEquals(e,t)}clone(){return new E(this.x,this.y,this.z)}}E.ZERO=new E(0,0,0);E.UNIT_X=new E(1,0,0);E.UNIT_Y=new E(0,1,0);E.UNIT_Z=new E(0,0,1);const Om=new E,zm=new E,Vc=new E;class un{constructor(e){e===void 0&&(e={}),this.lowerBound=new E,this.upperBound=new E,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,s){const o=this.lowerBound,r=this.upperBound,a=n;o.copy(e[0]),a&&a.vmult(o,o),r.copy(o);for(let l=1;l<e.length;l++){let c=e[l];a&&(a.vmult(c,Wc),c=Wc),c.x>r.x&&(r.x=c.x),c.x<o.x&&(o.x=c.x),c.y>r.y&&(r.y=c.y),c.y<o.y&&(o.y=c.y),c.z>r.z&&(r.z=c.z),c.z<o.z&&(o.z=c.z)}return t&&(t.vadd(o,o),t.vadd(r,r)),s&&(o.x-=s,o.y-=s,o.z-=s,r.x+=s,r.y+=s,r.z+=s),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new un().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){const t=this.lowerBound,n=this.upperBound,s=e.lowerBound,o=e.upperBound,r=s.x<=n.x&&n.x<=o.x||t.x<=o.x&&o.x<=n.x,a=s.y<=n.y&&n.y<=o.y||t.y<=o.y&&o.y<=n.y,l=s.z<=n.z&&n.z<=o.z||t.z<=o.z&&o.z<=n.z;return r&&a&&l}volume(){const e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){const t=this.lowerBound,n=this.upperBound,s=e.lowerBound,o=e.upperBound;return t.x<=s.x&&n.x>=o.x&&t.y<=s.y&&n.y>=o.y&&t.z<=s.z&&n.z>=o.z}getCorners(e,t,n,s,o,r,a,l){const c=this.lowerBound,u=this.upperBound;e.copy(c),t.set(u.x,c.y,c.z),n.set(u.x,u.y,c.z),s.set(c.x,u.y,u.z),o.set(u.x,c.y,u.z),r.set(c.x,u.y,c.z),a.set(c.x,c.y,u.z),l.copy(u)}toLocalFrame(e,t){const n=qc,s=n[0],o=n[1],r=n[2],a=n[3],l=n[4],c=n[5],u=n[6],f=n[7];this.getCorners(s,o,r,a,l,c,u,f);for(let d=0;d!==8;d++){const h=n[d];e.pointToLocal(h,h)}return t.setFromPoints(n)}toWorldFrame(e,t){const n=qc,s=n[0],o=n[1],r=n[2],a=n[3],l=n[4],c=n[5],u=n[6],f=n[7];this.getCorners(s,o,r,a,l,c,u,f);for(let d=0;d!==8;d++){const h=n[d];e.pointToWorld(h,h)}return t.setFromPoints(n)}overlapsRay(e){const{direction:t,from:n}=e,s=1/t.x,o=1/t.y,r=1/t.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*o,u=(this.upperBound.y-n.y)*o,f=(this.lowerBound.z-n.z)*r,d=(this.upperBound.z-n.z)*r,h=Math.max(Math.max(Math.min(a,l),Math.min(c,u)),Math.min(f,d)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,u)),Math.max(f,d));return!(p<0||h>p)}}const Wc=new E,qc=[new E,new E,new E,new E,new E,new E,new E,new E];class Xc{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:s}=t;if(s>n){const o=s;s=n,n=o}return this.matrix[(n*(n+1)>>1)+s-1]}set(e,t,n){let{index:s}=e,{index:o}=t;if(o>s){const r=o;o=s,s=r}this.matrix[(s*(s+1)>>1)+o-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}}class Vu{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;const n=this._listeners;if(n[e]===void 0)return this;const s=n[e].indexOf(t);return s!==-1&&n[e].splice(s,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;const n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let s=0,o=n.length;s<o;s++)n[s].call(this,e)}return this}}let jt=class Bi{constructor(e,t,n,s){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=e,this.y=t,this.z=n,this.w=s}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){const n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new E),this.normalize();const t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){const n=Gm,s=Hm;e.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{const n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new Bi);const n=this.x,s=this.y,o=this.z,r=this.w,a=e.x,l=e.y,c=e.z,u=e.w;return t.x=n*u+r*a+s*c-o*l,t.y=s*u+r*l+o*a-n*c,t.z=o*u+r*c+n*l-s*a,t.w=r*u-n*a-s*l-o*c,t}inverse(e){e===void 0&&(e=new Bi);const t=this.x,n=this.y,s=this.z,o=this.w;this.conjugate(e);const r=1/(t*t+n*n+s*s+o*o);return e.x*=r,e.y*=r,e.z*=r,e.w*=r,e}conjugate(e){return e===void 0&&(e=new Bi),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){const e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new E);const n=e.x,s=e.y,o=e.z,r=this.x,a=this.y,l=this.z,c=this.w,u=c*n+a*o-l*s,f=c*s+l*n-r*o,d=c*o+r*s-a*n,h=-r*n-a*s-l*o;return t.x=u*c+h*-r+f*-l-d*-a,t.y=f*c+h*-a+d*-r-u*-l,t.z=d*c+h*-l+u*-a-f*-r,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,s,o;const r=this.x,a=this.y,l=this.z,c=this.w;switch(t){case"YZX":const u=r*a+l*c;if(u>.499&&(n=2*Math.atan2(r,c),s=Math.PI/2,o=0),u<-.499&&(n=-2*Math.atan2(r,c),s=-Math.PI/2,o=0),n===void 0){const f=r*r,d=a*a,h=l*l;n=Math.atan2(2*a*c-2*r*l,1-2*d-2*h),s=Math.asin(2*u),o=Math.atan2(2*r*c-2*a*l,1-2*f-2*h)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=s,e.x=o}setFromEuler(e,t,n,s){s===void 0&&(s="XYZ");const o=Math.cos(e/2),r=Math.cos(t/2),a=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),u=Math.sin(n/2);return s==="XYZ"?(this.x=l*r*a+o*c*u,this.y=o*c*a-l*r*u,this.z=o*r*u+l*c*a,this.w=o*r*a-l*c*u):s==="YXZ"?(this.x=l*r*a+o*c*u,this.y=o*c*a-l*r*u,this.z=o*r*u-l*c*a,this.w=o*r*a+l*c*u):s==="ZXY"?(this.x=l*r*a-o*c*u,this.y=o*c*a+l*r*u,this.z=o*r*u+l*c*a,this.w=o*r*a-l*c*u):s==="ZYX"?(this.x=l*r*a-o*c*u,this.y=o*c*a+l*r*u,this.z=o*r*u-l*c*a,this.w=o*r*a+l*c*u):s==="YZX"?(this.x=l*r*a+o*c*u,this.y=o*c*a+l*r*u,this.z=o*r*u-l*c*a,this.w=o*r*a-l*c*u):s==="XZY"&&(this.x=l*r*a-o*c*u,this.y=o*c*a-l*r*u,this.z=o*r*u+l*c*a,this.w=o*r*a+l*c*u),this}clone(){return new Bi(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new Bi);const s=this.x,o=this.y,r=this.z,a=this.w;let l=e.x,c=e.y,u=e.z,f=e.w,d,h,p,v,g;return h=s*l+o*c+r*u+a*f,h<0&&(h=-h,l=-l,c=-c,u=-u,f=-f),1-h>1e-6?(d=Math.acos(h),p=Math.sin(d),v=Math.sin((1-t)*d)/p,g=Math.sin(t*d)/p):(v=1-t,g=t),n.x=v*s+g*l,n.y=v*o+g*c,n.z=v*r+g*u,n.w=v*a+g*f,n}integrate(e,t,n,s){s===void 0&&(s=new Bi);const o=e.x*n.x,r=e.y*n.y,a=e.z*n.z,l=this.x,c=this.y,u=this.z,f=this.w,d=t*.5;return s.x+=d*(o*f+r*u-a*c),s.y+=d*(r*f+a*l-o*u),s.z+=d*(a*f+o*c-r*l),s.w+=d*(-o*l-r*c-a*u),s}};const Gm=new E,Hm=new E,Vm={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class Se{constructor(e){e===void 0&&(e={}),this.id=Se.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}Se.idCounter=0;Se.types=Vm;class Qe{constructor(e){e===void 0&&(e={}),this.position=new E,this.quaternion=new jt,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return Qe.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return Qe.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new E),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,s){return s===void 0&&(s=new E),n.vsub(e,s),t.conjugate($c),$c.vmult(s,s),s}static pointToWorldFrame(e,t,n,s){return s===void 0&&(s=new E),t.vmult(n,s),s.vadd(e,s),s}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new E),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,s){return s===void 0&&(s=new E),t.w*=-1,t.vmult(n,s),t.w*=-1,s}}const $c=new jt;class ms extends Se{constructor(e){e===void 0&&(e={});const{vertices:t=[],faces:n=[],normals:s=[],axes:o,boundingSphereRadius:r}=e;super({type:Se.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=o?o.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;const s=new E;for(let o=0;o!==e.length;o++){const r=e[o],a=r.length;for(let l=0;l!==a;l++){const c=(l+1)%a;t[r[l]].vsub(t[r[c]],s),s.normalize();let u=!1;for(let f=0;f!==n.length;f++)if(n[f].almostEquals(s)||n[f].almostEquals(s)){u=!0;break}u||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let s=0;s<this.faces[e].length;s++)if(!this.vertices[this.faces[e][s]])throw new Error(`Vertex ${this.faces[e][s]} not found!`);const t=this.faceNormals[e]||new E;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;const n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[e].length;s++)console.warn(`.vertices[${this.faces[e][s]}] = Vec3(${this.vertices[this.faces[e][s]].toString()})`)}}}getFaceNormal(e,t){const n=this.faces[e],s=this.vertices[n[0]],o=this.vertices[n[1]],r=this.vertices[n[2]];ms.computeNormal(s,o,r,t)}static computeNormal(e,t,n,s){const o=new E,r=new E;t.vsub(e,r),n.vsub(t,o),o.cross(r,s),s.isZero()||s.normalize()}clipAgainstHull(e,t,n,s,o,r,a,l,c){const u=new E;let f=-1,d=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){u.copy(n.faceNormals[p]),o.vmult(u,u);const v=u.dot(r);v>d&&(d=v,f=p)}const h=[];for(let p=0;p<n.faces[f].length;p++){const v=n.vertices[n.faces[f][p]],g=new E;g.copy(v),o.vmult(g,g),s.vadd(g,g),h.push(g)}f>=0&&this.clipFaceAgainstHull(r,e,t,h,a,l,c)}findSeparatingAxis(e,t,n,s,o,r,a,l){const c=new E,u=new E,f=new E,d=new E,h=new E,p=new E;let v=Number.MAX_VALUE;const g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],c);const x=g.testSepAxis(c,e,t,n,s,o);if(x===!1)return!1;x<v&&(v=x,r.copy(c))}else{const m=a?a.length:g.faces.length;for(let x=0;x<m;x++){const T=a?a[x]:x;c.copy(g.faceNormals[T]),n.vmult(c,c);const y=g.testSepAxis(c,e,t,n,s,o);if(y===!1)return!1;y<v&&(v=y,r.copy(c))}}if(e.uniqueAxes)for(let m=0;m!==e.uniqueAxes.length;m++){o.vmult(e.uniqueAxes[m],u);const x=g.testSepAxis(u,e,t,n,s,o);if(x===!1)return!1;x<v&&(v=x,r.copy(u))}else{const m=l?l.length:e.faces.length;for(let x=0;x<m;x++){const T=l?l[x]:x;u.copy(e.faceNormals[T]),o.vmult(u,u);const y=g.testSepAxis(u,e,t,n,s,o);if(y===!1)return!1;y<v&&(v=y,r.copy(u))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],d);for(let x=0;x!==e.uniqueEdges.length;x++)if(o.vmult(e.uniqueEdges[x],h),d.cross(h,p),!p.almostZero()){p.normalize();const T=g.testSepAxis(p,e,t,n,s,o);if(T===!1)return!1;T<v&&(v=T,r.copy(p))}}return s.vsub(t,f),f.dot(r)>0&&r.negate(r),!0}testSepAxis(e,t,n,s,o,r){const a=this;ms.project(a,e,n,s,Or),ms.project(t,e,o,r,zr);const l=Or[0],c=Or[1],u=zr[0],f=zr[1];if(l<f||u<c)return!1;const d=l-f,h=u-c;return d<h?d:h}calculateLocalInertia(e,t){const n=new E,s=new E;this.computeLocalAABB(s,n);const o=n.x-s.x,r=n.y-s.y,a=n.z-s.z;t.x=1/12*e*(2*r*2*r+2*a*2*a),t.y=1/12*e*(2*o*2*o+2*a*2*a),t.z=1/12*e*(2*r*2*r+2*o*2*o)}getPlaneConstantOfFace(e){const t=this.faces[e],n=this.faceNormals[e],s=this.vertices[t[0]];return-n.dot(s)}clipFaceAgainstHull(e,t,n,s,o,r,a){const l=new E,c=new E,u=new E,f=new E,d=new E,h=new E,p=new E,v=new E,g=this,m=[],x=s,T=m;let y=-1,b=Number.MAX_VALUE;for(let R=0;R<g.faces.length;R++){l.copy(g.faceNormals[R]),n.vmult(l,l);const I=l.dot(e);I<b&&(b=I,y=R)}if(y<0)return;const S=g.faces[y];S.connectedFaces=[];for(let R=0;R<g.faces.length;R++)for(let I=0;I<g.faces[R].length;I++)S.indexOf(g.faces[R][I])!==-1&&R!==y&&S.connectedFaces.indexOf(R)===-1&&S.connectedFaces.push(R);const _=S.length;for(let R=0;R<_;R++){const I=g.vertices[S[R]],F=g.vertices[S[(R+1)%_]];I.vsub(F,c),u.copy(c),n.vmult(u,u),t.vadd(u,u),f.copy(this.faceNormals[y]),n.vmult(f,f),t.vadd(f,f),u.cross(f,d),d.negate(d),h.copy(I),n.vmult(h,h),t.vadd(h,h);const N=S.connectedFaces[R];p.copy(this.faceNormals[N]);const C=this.getPlaneConstantOfFace(N);v.copy(p),n.vmult(v,v);const D=C-v.dot(t);for(this.clipFaceAgainstPlane(x,T,v,D);x.length;)x.shift();for(;T.length;)x.push(T.shift())}p.copy(this.faceNormals[y]);const w=this.getPlaneConstantOfFace(y);v.copy(p),n.vmult(v,v);const P=w-v.dot(t);for(let R=0;R<x.length;R++){let I=v.dot(x[R])+P;if(I<=o&&(console.log(`clamped: depth=${I} to minDist=${o}`),I=o),I<=r){const F=x[R];if(I<=1e-6){const N={point:F,normal:v,depth:I};a.push(N)}}}}clipFaceAgainstPlane(e,t,n,s){let o,r;const a=e.length;if(a<2)return t;let l=e[e.length-1],c=e[0];o=n.dot(l)+s;for(let u=0;u<a;u++){if(c=e[u],r=n.dot(c)+s,o<0)if(r<0){const f=new E;f.copy(c),t.push(f)}else{const f=new E;l.lerp(c,o/(o-r),f),t.push(f)}else if(r<0){const f=new E;l.lerp(c,o/(o-r),f),t.push(f),t.push(c)}l=c,o=r}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new E);const n=this.vertices,s=this.worldVertices;for(let o=0;o!==this.vertices.length;o++)t.vmult(n[o],s[o]),e.vadd(s[o],s[o]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){const n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){const o=n[s];o.x<e.x?e.x=o.x:o.x>t.x&&(t.x=o.x),o.y<e.y?e.y=o.y:o.y>t.y&&(t.y=o.y),o.z<e.z?e.z=o.z:o.z>t.z&&(t.z=o.z)}}computeWorldFaceNormals(e){const t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new E);const n=this.faceNormals,s=this.worldFaceNormals;for(let o=0;o!==t;o++)e.vmult(n[o],s[o]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0;const t=this.vertices;for(let n=0;n!==t.length;n++){const s=t[n].lengthSquared();s>e&&(e=s)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,s){const o=this.vertices;let r,a,l,c,u,f,d=new E;for(let h=0;h<o.length;h++){d.copy(o[h]),t.vmult(d,d),e.vadd(d,d);const p=d;(r===void 0||p.x<r)&&(r=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(u===void 0||p.y>u)&&(u=p.y),(l===void 0||p.z<l)&&(l=p.z),(f===void 0||p.z>f)&&(f=p.z)}n.set(r,a,l),s.set(c,u,f)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new E);const t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){const n=this.vertices.length,s=this.vertices;if(t){for(let o=0;o<n;o++){const r=s[o];t.vmult(r,r)}for(let o=0;o<this.faceNormals.length;o++){const r=this.faceNormals[o];t.vmult(r,r)}}if(e)for(let o=0;o<n;o++){const r=s[o];r.vadd(e,r)}}pointIsInside(e){const t=this.vertices,n=this.faces,s=this.faceNormals,o=new E;this.getAveragePointLocal(o);for(let r=0;r<this.faces.length;r++){let a=s[r];const l=t[n[r][0]],c=new E;e.vsub(l,c);const u=a.dot(c),f=new E;o.vsub(l,f);const d=a.dot(f);if(u<0&&d>0||u>0&&d<0)return!1}return-1}static project(e,t,n,s,o){const r=e.vertices.length,a=Wm;let l=0,c=0;const u=qm,f=e.vertices;u.setZero(),Qe.vectorToLocalFrame(n,s,t,a),Qe.pointToLocalFrame(n,s,u,u);const d=u.dot(a);c=l=f[0].dot(a);for(let h=1;h<r;h++){const p=f[h].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=d,l-=d,c>l){const h=c;c=l,l=h}o[0]=l,o[1]=c}}const Or=[],zr=[];new E;const Wm=new E,qm=new E;class to extends Se{constructor(e){super({type:Se.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,s=E,o=[new s(-e,-t,-n),new s(e,-t,-n),new s(e,t,-n),new s(-e,t,-n),new s(-e,-t,n),new s(e,-t,n),new s(e,t,n),new s(-e,t,n)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new ms({vertices:o,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new E),to.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){const s=e;n.x=1/12*t*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*t*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*t*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(e,t){const n=e,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),t!==void 0)for(let o=0;o!==n.length;o++)t.vmult(n[o],n[o]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){const s=this.halfExtents,o=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let r=0;r<o.length;r++)fi.set(o[r][0],o[r][1],o[r][2]),t.vmult(fi,fi),e.vadd(fi,fi),n(fi.x,fi.y,fi.z)}calculateWorldAABB(e,t,n,s){const o=this.halfExtents;Ln[0].set(o.x,o.y,o.z),Ln[1].set(-o.x,o.y,o.z),Ln[2].set(-o.x,-o.y,o.z),Ln[3].set(-o.x,-o.y,-o.z),Ln[4].set(o.x,-o.y,-o.z),Ln[5].set(o.x,o.y,-o.z),Ln[6].set(-o.x,o.y,-o.z),Ln[7].set(o.x,-o.y,o.z);const r=Ln[0];t.vmult(r,r),e.vadd(r,r),s.copy(r),n.copy(r);for(let a=1;a<8;a++){const l=Ln[a];t.vmult(l,l),e.vadd(l,l);const c=l.x,u=l.y,f=l.z;c>s.x&&(s.x=c),u>s.y&&(s.y=u),f>s.z&&(s.z=f),c<n.x&&(n.x=c),u<n.y&&(n.y=u),f<n.z&&(n.z=f)}}}const fi=new E,Ln=[new E,new E,new E,new E,new E,new E,new E,new E],Bl={DYNAMIC:1,STATIC:2,KINEMATIC:4},Ol={AWAKE:0,SLEEPY:1,SLEEPING:2};class be extends Vu{constructor(e){e===void 0&&(e={}),super(),this.id=be.idCounter++,this.index=-1,this.world=null,this.vlambda=new E,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new E,this.previousPosition=new E,this.interpolatedPosition=new E,this.initPosition=new E,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new E,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new E,this.force=new E;const t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?be.STATIC:be.DYNAMIC,typeof e.type==typeof be.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=be.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new E,this.quaternion=new jt,this.initQuaternion=new jt,this.previousQuaternion=new jt,this.interpolatedQuaternion=new jt,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new E,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new E,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new E,this.invInertia=new E,this.invInertiaWorld=new An,this.invMassSolve=0,this.invInertiaSolve=new E,this.invInertiaWorldSolve=new An,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new E(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new E(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new un,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new E,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){const e=this.sleepState;this.sleepState=be.AWAKE,this.wakeUpAfterNarrowphase=!1,e===be.SLEEPING&&this.dispatchEvent(be.wakeupEvent)}sleep(){this.sleepState=be.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){const t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;t===be.AWAKE&&n<s?(this.sleepState=be.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(be.sleepyEvent)):t===be.SLEEPY&&n>s?this.wakeUp():t===be.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(be.sleepEvent))}}updateSolveMassProperties(){this.sleepState===be.SLEEPING||this.type===be.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new E),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new E),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new E),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new E),this.quaternion.vmult(e,t),t}addShape(e,t,n){const s=new E,o=new jt;return t&&s.copy(t),n&&o.copy(n),this.shapes.push(e),this.shapeOffsets.push(s),this.shapeOrientations.push(o),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){const t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){const e=this.shapes,t=this.shapeOffsets,n=e.length;let s=0;for(let o=0;o!==n;o++){const r=e[o];r.updateBoundingSphereRadius();const a=t[o].length(),l=r.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){const e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,s=e.length,o=Xm,r=$m,a=this.quaternion,l=this.aabb,c=Ym;for(let u=0;u!==s;u++){const f=e[u];a.vmult(t[u],o),o.vadd(this.position,o),a.mult(n[u],r),f.calculateWorldAABB(o,r,c.lowerBound,c.upperBound),u===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){const t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){const n=Km,s=Zm;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(t,n),n.mmult(s,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new E),this.type!==be.DYNAMIC)return;this.sleepState===be.SLEEPING&&this.wakeUp();const n=jm;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new E),this.type!==be.DYNAMIC)return;const n=Jm,s=Qm;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyForce(n,s)}applyTorque(e){this.type===be.DYNAMIC&&(this.sleepState===be.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new E),this.type!==be.DYNAMIC)return;this.sleepState===be.SLEEPING&&this.wakeUp();const n=t,s=eg;s.copy(e),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);const o=tg;n.cross(e,o),this.invInertiaWorld.vmult(o,o),this.angularVelocity.vadd(o,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new E),this.type!==be.DYNAMIC)return;const n=ng,s=ig;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyImpulse(n,s)}updateMassProperties(){const e=sg;this.invMass=this.mass>0?1/this.mass:0;const t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),to.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){const n=new E;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===be.DYNAMIC||this.type===be.KINEMATIC)||this.sleepState===be.SLEEPING)return;const s=this.velocity,o=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,u=this.invMass,f=this.invInertiaWorld,d=this.linearFactor,h=u*e;s.x+=a.x*h*d.x,s.y+=a.y*h*d.y,s.z+=a.z*h*d.z;const p=f.elements,v=this.angularFactor,g=l.x*v.x,m=l.y*v.y,x=l.z*v.z;o.x+=e*(p[0]*g+p[1]*m+p[2]*x),o.y+=e*(p[3]*g+p[4]*m+p[5]*x),o.z+=e*(p[6]*g+p[7]*m+p[8]*x),r.x+=s.x*e,r.y+=s.y*e,r.z+=s.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}be.idCounter=0;be.COLLIDE_EVENT_NAME="collide";be.DYNAMIC=Bl.DYNAMIC;be.STATIC=Bl.STATIC;be.KINEMATIC=Bl.KINEMATIC;be.AWAKE=Ol.AWAKE;be.SLEEPY=Ol.SLEEPY;be.SLEEPING=Ol.SLEEPING;be.wakeupEvent={type:"wakeup"};be.sleepyEvent={type:"sleepy"};be.sleepEvent={type:"sleep"};const Xm=new E,$m=new jt,Ym=new un,Km=new An,Zm=new An;new An;const jm=new E,Jm=new E,Qm=new E,eg=new E,tg=new E,ng=new E,ig=new E,sg=new E;class Wu{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&be.STATIC)!==0||e.sleepState===be.SLEEPING)&&((t.type&be.STATIC)!==0||t.sleepState===be.SLEEPING))}intersectionTest(e,t,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,s):this.doBoundingSphereBroadphase(e,t,n,s)}doBoundingSphereBroadphase(e,t,n,s){const o=og;t.position.vsub(e.position,o);const r=(e.boundingRadius+t.boundingRadius)**2;o.lengthSquared()<r&&(n.push(e),s.push(t))}doBoundingBoxBroadphase(e,t,n,s){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),s.push(t))}makePairsUnique(e,t){const n=rg,s=ag,o=lg,r=e.length;for(let a=0;a!==r;a++)s[a]=e[a],o[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==r;a++){const l=s[a].id,c=o[a].id,u=l<c?`${l},${c}`:`${c},${l}`;n[u]=a,n.keys.push(u)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];e.push(s[c]),t.push(o[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){const n=new E;e.position.vsub(t.position,n);const s=e.shapes[0],o=t.shapes[0];return Math.pow(s.boundingSphereRadius+o.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const og=new E;new E;new jt;new E;const rg={keys:[]},ag=[],lg=[];new E;new E;new E;class cg extends Wu{constructor(){super()}collisionPairs(e,t,n){const s=e.bodies,o=s.length;let r,a;for(let l=0;l!==o;l++)for(let c=0;c!==l;c++)r=s[l],a=s[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let s=0;s<e.bodies.length;s++){const o=e.bodies[s];o.aabbNeedsUpdate&&o.updateAABB(),o.aabb.overlaps(t)&&n.push(o)}return n}}class lr{constructor(){this.rayFromWorld=new E,this.rayToWorld=new E,this.hitNormalWorld=new E,this.hitPointWorld=new E,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,s,o,r,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=o,this.body=r,this.distance=a}}let qu,Xu,$u,Yu,Ku,Zu,ju;const zl={CLOSEST:1,ANY:2,ALL:4};qu=Se.types.SPHERE;Xu=Se.types.PLANE;$u=Se.types.BOX;Yu=Se.types.CYLINDER;Ku=Se.types.CONVEXPOLYHEDRON;Zu=Se.types.HEIGHTFIELD;ju=Se.types.TRIMESH;let Vn=class Un{get[qu](){return this._intersectSphere}get[Xu](){return this._intersectPlane}get[$u](){return this._intersectBox}get[Yu](){return this._intersectConvex}get[Ku](){return this._intersectConvex}get[Zu](){return this._intersectHeightfield}get[ju](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new E),t===void 0&&(t=new E),this.from=e.clone(),this.to=t.clone(),this.direction=new E,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Un.ANY,this.result=new lr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||Un.ANY,this.result=t.result||new lr,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Yc),Gr.length=0,e.broadphase.aabbQuery(e,Yc,Gr),this.intersectBodies(Gr),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;const s=dg,o=ug;for(let r=0,a=e.shapes.length;r<a;r++){const l=e.shapes[r];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[r],o),e.quaternion.vmult(e.shapeOffsets[r],s),s.vadd(e.position,s),this.intersectShape(l,o,s,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,s=e.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,s){const o=this.from;if(Eg(o,this.direction,n)>e.boundingSphereRadius)return;const a=this[e.type];a&&a.call(this,e,t,n,s,e)}_intersectBox(e,t,n,s,o){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,s,o)}_intersectPlane(e,t,n,s,o){const r=this.from,a=this.to,l=this.direction,c=new E(0,0,1);t.vmult(c,c);const u=new E;r.vsub(n,u);const f=u.dot(c);a.vsub(n,u);const d=u.dot(c);if(f*d>0||r.distanceTo(a)<f)return;const h=c.dot(l);if(Math.abs(h)<this.precision)return;const p=new E,v=new E,g=new E;r.vsub(n,p);const m=-c.dot(p)/h;l.scale(m,v),r.vadd(v,g),this.reportIntersection(c,g,o,s,-1)}getAABB(e){const{lowerBound:t,upperBound:n}=e,s=this.to,o=this.from;t.x=Math.min(s.x,o.x),t.y=Math.min(s.y,o.y),t.z=Math.min(s.z,o.z),n.x=Math.max(s.x,o.x),n.y=Math.max(s.y,o.y),n.z=Math.max(s.z,o.z)}_intersectHeightfield(e,t,n,s,o){e.data,e.elementSize;const r=hg;r.from.copy(this.from),r.to.copy(this.to),Qe.pointToLocalFrame(n,t,r.from,r.from),Qe.pointToLocalFrame(n,t,r.to,r.to),r.updateDirection();const a=fg;let l,c,u,f;l=c=0,u=f=e.data.length-1;const d=new un;r.getAABB(d),e.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),e.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),u=Math.min(u,a[0]+1),f=Math.min(f,a[1]+1);for(let h=l;h<u;h++)for(let p=c;p<f;p++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(h,p,d),!!d.overlapsRay(r)){if(e.getConvexTrianglePillar(h,p,!1),Qe.pointToWorldFrame(n,t,e.pillarOffset,yo),this._intersectConvex(e.pillarConvex,t,yo,s,o,Kc),this.result.shouldStop)return;e.getConvexTrianglePillar(h,p,!0),Qe.pointToWorldFrame(n,t,e.pillarOffset,yo),this._intersectConvex(e.pillarConvex,t,yo,s,o,Kc)}}}_intersectSphere(e,t,n,s,o){const r=this.from,a=this.to,l=e.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,u=2*((a.x-r.x)*(r.x-n.x)+(a.y-r.y)*(r.y-n.y)+(a.z-r.z)*(r.z-n.z)),f=(r.x-n.x)**2+(r.y-n.y)**2+(r.z-n.z)**2-l**2,d=u**2-4*c*f,h=pg,p=mg;if(!(d<0))if(d===0)r.lerp(a,d,h),h.vsub(n,p),p.normalize(),this.reportIntersection(p,h,o,s,-1);else{const v=(-u-Math.sqrt(d))/(2*c),g=(-u+Math.sqrt(d))/(2*c);if(v>=0&&v<=1&&(r.lerp(a,v,h),h.vsub(n,p),p.normalize(),this.reportIntersection(p,h,o,s,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(r.lerp(a,g,h),h.vsub(n,p),p.normalize(),this.reportIntersection(p,h,o,s,-1))}}_intersectConvex(e,t,n,s,o,r){const a=gg,l=Zc,c=r&&r.faceList||null,u=e.faces,f=e.vertices,d=e.faceNormals,h=this.direction,p=this.from,v=this.to,g=p.distanceTo(v),m=c?c.length:u.length,x=this.result;for(let T=0;!x.shouldStop&&T<m;T++){const y=c?c[T]:T,b=u[y],S=d[y],_=t,w=n;l.copy(f[b[0]]),_.vmult(l,l),l.vadd(w,l),l.vsub(p,l),_.vmult(S,a);const P=h.dot(a);if(Math.abs(P)<this.precision)continue;const R=a.dot(l)/P;if(!(R<0)){h.scale(R,Zt),Zt.vadd(p,Zt),xn.copy(f[b[0]]),_.vmult(xn,xn),w.vadd(xn,xn);for(let I=1;!x.shouldStop&&I<b.length-1;I++){In.copy(f[b[I]]),Nn.copy(f[b[I+1]]),_.vmult(In,In),_.vmult(Nn,Nn),w.vadd(In,In),w.vadd(Nn,Nn);const F=Zt.distanceTo(p);!(Un.pointInTriangle(Zt,xn,In,Nn)||Un.pointInTriangle(Zt,In,xn,Nn))||F>g||this.reportIntersection(a,Zt,o,s,y)}}}}_intersectTrimesh(e,t,n,s,o,r){const a=vg,l=Sg,c=Mg,u=Zc,f=_g,d=xg,h=yg,p=wg,v=bg,g=e.indices;e.vertices;const m=this.from,x=this.to,T=this.direction;c.position.copy(n),c.quaternion.copy(t),Qe.vectorToLocalFrame(n,t,T,f),Qe.pointToLocalFrame(n,t,m,d),Qe.pointToLocalFrame(n,t,x,h),h.x*=e.scale.x,h.y*=e.scale.y,h.z*=e.scale.z,d.x*=e.scale.x,d.y*=e.scale.y,d.z*=e.scale.z,h.vsub(d,f),f.normalize();const y=d.distanceSquared(h);e.tree.rayQuery(this,c,l);for(let b=0,S=l.length;!this.result.shouldStop&&b!==S;b++){const _=l[b];e.getNormal(_,a),e.getVertex(g[_*3],xn),xn.vsub(d,u);const w=f.dot(a),P=a.dot(u)/w;if(P<0)continue;f.scale(P,Zt),Zt.vadd(d,Zt),e.getVertex(g[_*3+1],In),e.getVertex(g[_*3+2],Nn);const R=Zt.distanceSquared(d);!(Un.pointInTriangle(Zt,In,xn,Nn)||Un.pointInTriangle(Zt,xn,In,Nn))||R>y||(Qe.vectorToWorldFrame(t,a,v),Qe.pointToWorldFrame(n,t,Zt,p),this.reportIntersection(v,p,o,s,_))}l.length=0}reportIntersection(e,t,n,s,o){const r=this.from,a=this.to,l=r.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof o<"u"?o:-1,this.mode){case Un.ALL:this.hasHit=!0,c.set(r,a,e,t,n,s,l),c.hasHit=!0,this.callback(c);break;case Un.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,e,t,n,s,l));break;case Un.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,e,t,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,s){s.vsub(t,Oi),n.vsub(t,ks),e.vsub(t,Hr);const o=Oi.dot(Oi),r=Oi.dot(ks),a=Oi.dot(Hr),l=ks.dot(ks),c=ks.dot(Hr);let u,f;return(u=l*a-r*c)>=0&&(f=o*c-r*a)>=0&&u+f<o*l-r*r}};Vn.CLOSEST=zl.CLOSEST;Vn.ANY=zl.ANY;Vn.ALL=zl.ALL;const Yc=new un,Gr=[],ks=new E,Hr=new E,dg=new E,ug=new jt,Zt=new E,xn=new E,In=new E,Nn=new E;new E;new lr;const Kc={faceList:[0]},yo=new E,hg=new Vn,fg=[],pg=new E,mg=new E,gg=new E;new E;new E;const Zc=new E,vg=new E,_g=new E,xg=new E,yg=new E,bg=new E,wg=new E;new un;const Sg=[],Mg=new Qe,Oi=new E,bo=new E;function Eg(i,e,t){t.vsub(i,Oi);const n=Oi.dot(e);return e.scale(n,bo),bo.vadd(i,bo),t.distanceTo(bo)}class hs extends Wu{static checkBounds(e,t,n){let s,o;n===0?(s=e.position.x,o=t.position.x):n===1?(s=e.position.y,o=t.position.y):n===2&&(s=e.position.z,o=t.position.z);const r=e.boundingRadius,a=t.boundingRadius,l=s+r;return o-a<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){const s=e[t];let o;for(o=t-1;o>=0&&!(e[o].aabb.lowerBound.x<=s.aabb.lowerBound.x);o--)e[o+1]=e[o];e[o+1]=s}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){const s=e[t];let o;for(o=t-1;o>=0&&!(e[o].aabb.lowerBound.y<=s.aabb.lowerBound.y);o--)e[o+1]=e[o];e[o+1]=s}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){const s=e[t];let o;for(o=t-1;o>=0&&!(e[o].aabb.lowerBound.z<=s.aabb.lowerBound.z);o--)e[o+1]=e[o];e[o+1]=s}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;const t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{const s=t.indexOf(n.body);s!==-1&&t.splice(s,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){const s=this.axisList,o=s.length,r=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==o;a++){const c=s[a];for(l=a+1;l<o;l++){const u=s[l];if(this.needBroadphaseCollision(c,u)){if(!hs.checkBounds(c,u,r))break;this.intersectionTest(c,u,t,n)}}}}sortList(){const e=this.axisList,t=this.axisIndex,n=e.length;for(let s=0;s!==n;s++){const o=e[s];o.aabbNeedsUpdate&&o.updateAABB()}t===0?hs.insertionSortX(e):t===1?hs.insertionSortY(e):t===2&&hs.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,s=0,o=0,r=0;const a=this.axisList,l=a.length,c=1/l;for(let h=0;h!==l;h++){const p=a[h],v=p.position.x;e+=v,t+=v*v;const g=p.position.y;n+=g,s+=g*g;const m=p.position.z;o+=m,r+=m*m}const u=t-e*e*c,f=s-n*n*c,d=r-o*o*c;u>f?u>d?this.axisIndex=0:this.axisIndex=2:f>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);const s=this.axisIndex;let o="x";s===1&&(o="y"),s===2&&(o="z");const r=this.axisList;t.lowerBound[o],t.upperBound[o];for(let a=0;a<r.length;a++){const l=r[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}}class Tg{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}}class jc{constructor(){this.spatial=new E,this.rotational=new E}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}}class uo{constructor(e,t,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=uo.idCounter++,this.minForce=n,this.maxForce=s,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new jc,this.jacobianElementB=new jc,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){const s=t,o=e,r=n;this.a=4/(r*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(r*r*o*(1+4*s))}computeB(e,t,n){const s=this.computeGW(),o=this.computeGq(),r=this.computeGiMf();return-o*e-s*t-r*n}computeGq(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,o=n.position,r=s.position;return e.spatial.dot(o)+t.spatial.dot(r)}computeGW(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,o=n.velocity,r=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return e.multiplyVectors(o,a)+t.multiplyVectors(r,l)}computeGWlambda(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,o=n.vlambda,r=s.vlambda,a=n.wlambda,l=s.wlambda;return e.multiplyVectors(o,a)+t.multiplyVectors(r,l)}computeGiMf(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,o=n.force,r=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,u=s.invMassSolve;return o.scale(c,Jc),a.scale(u,Qc),n.invInertiaWorldSolve.vmult(r,ed),s.invInertiaWorldSolve.vmult(l,td),e.multiplyVectors(Jc,ed)+t.multiplyVectors(Qc,td)}computeGiMGt(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,o=n.invMassSolve,r=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve;let c=o+r;return a.vmult(e.rotational,wo),c+=wo.dot(e.rotational),l.vmult(t.rotational,wo),c+=wo.dot(t.rotational),c}addToWlambda(e){const t=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,o=this.bj,r=Ag;s.vlambda.addScaledVector(s.invMassSolve*e,t.spatial,s.vlambda),o.vlambda.addScaledVector(o.invMassSolve*e,n.spatial,o.vlambda),s.invInertiaWorldSolve.vmult(t.rotational,r),s.wlambda.addScaledVector(e,r,s.wlambda),o.invInertiaWorldSolve.vmult(n.rotational,r),o.wlambda.addScaledVector(e,r,o.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}uo.idCounter=0;const Jc=new E,Qc=new E,ed=new E,td=new E,wo=new E,Ag=new E;class Cg extends uo{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new E,this.rj=new E,this.ni=new E}computeB(e){const t=this.a,n=this.b,s=this.bi,o=this.bj,r=this.ri,a=this.rj,l=Rg,c=Pg,u=s.velocity,f=s.angularVelocity;s.force,s.torque;const d=o.velocity,h=o.angularVelocity;o.force,o.torque;const p=Lg,v=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;r.cross(m,l),a.cross(m,c),m.negate(v.spatial),l.negate(v.rotational),g.spatial.copy(m),g.rotational.copy(c),p.copy(o.position),p.vadd(a,p),p.vsub(s.position,p),p.vsub(r,p);const x=m.dot(p),T=this.restitution+1,y=T*d.dot(m)-T*u.dot(m)+h.dot(c)-f.dot(l),b=this.computeGiMf();return-x*t-y*n-e*b}getImpactVelocityAlongNormal(){const e=Ig,t=Ng,n=Dg,s=kg,o=Fg;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(s,t),e.vsub(t,o),this.ni.dot(o)}}const Rg=new E,Pg=new E,Lg=new E,Ig=new E,Ng=new E,Dg=new E,kg=new E,Fg=new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;class nd extends uo{constructor(e,t,n){super(e,t,-n,n),this.ri=new E,this.rj=new E,this.t=new E}computeB(e){this.a;const t=this.b;this.bi,this.bj;const n=this.ri,s=this.rj,o=Ug,r=Bg,a=this.t;n.cross(a,o),s.cross(a,r);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),o.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);const u=this.computeGW(),f=this.computeGiMf();return-u*t-e*f}}const Ug=new E,Bg=new E;class ws{constructor(e,t,n){n=Tg.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=ws.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}ws.idCounter=0;let cr=class Ju{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=Ju.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};cr.idCounter=0;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new Vn;new E;new E;new E;new E(1,0,0),new E(0,1,0),new E(0,0,1);new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;let Fs=class extends Se{constructor(e){if(super({type:Se.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new E);const n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,s){const o=this.radius,r=["x","y","z"];for(let a=0;a<r.length;a++){const l=r[a];n[l]=e[l]-o,s[l]=e[l]+o}}};new E;new E;new E;new E;new E;new E;new E;new E;new E;class Vr extends ms{constructor(e,t,n,s){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),s===void 0&&(s=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");const o=s,r=[],a=[],l=[],c=[],u=[],f=Math.cos,d=Math.sin;r.push(new E(-t*d(0),-n*.5,t*f(0))),c.push(0),r.push(new E(-e*d(0),n*.5,e*f(0))),u.push(1);for(let p=0;p<o;p++){const v=2*Math.PI/o*(p+1),g=2*Math.PI/o*(p+.5);p<o-1?(r.push(new E(-t*d(v),-n*.5,t*f(v))),c.push(2*p+2),r.push(new E(-e*d(v),n*.5,e*f(v))),u.push(2*p+3),l.push([2*p,2*p+1,2*p+3,2*p+2])):l.push([2*p,2*p+1,1,0]),(o%2===1||p<o/2)&&a.push(new E(-d(g),0,f(g)))}l.push(c),a.push(new E(0,1,0));const h=[];for(let p=0;p<u.length;p++)h.push(u[u.length-p-1]);l.push(h),super({vertices:r,faces:l,axes:a}),this.type=Se.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=s}}new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new E;new un;new E;new un;new E;new E;new E;new E;new E;new E;new E;new un;new E;new Qe;new un;class Og{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){const t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}}class zg extends Og{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0;const s=this.iterations,o=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=t.bodies,c=l.length,u=e;let f,d,h,p,v,g;if(a!==0)for(let y=0;y!==c;y++)l[y].updateSolveMassProperties();const m=Hg,x=Vg,T=Gg;m.length=a,x.length=a,T.length=a;for(let y=0;y!==a;y++){const b=r[y];T[y]=0,x[y]=b.computeB(u),m[y]=1/b.computeC()}if(a!==0){for(let S=0;S!==c;S++){const _=l[S],w=_.vlambda,P=_.wlambda;w.set(0,0,0),P.set(0,0,0)}for(n=0;n!==s;n++){p=0;for(let S=0;S!==a;S++){const _=r[S];f=x[S],d=m[S],g=T[S],v=_.computeGWlambda(),h=d*(f-v-_.eps*g),g+h<_.minForce?h=_.minForce-g:g+h>_.maxForce&&(h=_.maxForce-g),T[S]+=h,p+=h>0?h:-h,_.addToWlambda(h)}if(p*p<o)break}for(let S=0;S!==c;S++){const _=l[S],w=_.velocity,P=_.angularVelocity;_.vlambda.vmul(_.linearFactor,_.vlambda),w.vadd(_.vlambda,w),_.wlambda.vmul(_.angularFactor,_.wlambda),P.vadd(_.wlambda,P)}let y=r.length;const b=1/u;for(;y--;)r[y].multiplier=T[y]*b}return n}}const Gg=[],Hg=[],Vg=[];class Wg{constructor(){this.objects=[],this.type=Object}release(){const e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){const t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}}class qg extends Wg{constructor(){super(...arguments),this.type=E}constructObject(){return new E}}const lt={sphereSphere:Se.types.SPHERE,spherePlane:Se.types.SPHERE|Se.types.PLANE,boxBox:Se.types.BOX|Se.types.BOX,sphereBox:Se.types.SPHERE|Se.types.BOX,planeBox:Se.types.PLANE|Se.types.BOX,convexConvex:Se.types.CONVEXPOLYHEDRON,sphereConvex:Se.types.SPHERE|Se.types.CONVEXPOLYHEDRON,planeConvex:Se.types.PLANE|Se.types.CONVEXPOLYHEDRON,boxConvex:Se.types.BOX|Se.types.CONVEXPOLYHEDRON,sphereHeightfield:Se.types.SPHERE|Se.types.HEIGHTFIELD,boxHeightfield:Se.types.BOX|Se.types.HEIGHTFIELD,convexHeightfield:Se.types.CONVEXPOLYHEDRON|Se.types.HEIGHTFIELD,sphereParticle:Se.types.PARTICLE|Se.types.SPHERE,planeParticle:Se.types.PLANE|Se.types.PARTICLE,boxParticle:Se.types.BOX|Se.types.PARTICLE,convexParticle:Se.types.PARTICLE|Se.types.CONVEXPOLYHEDRON,cylinderCylinder:Se.types.CYLINDER,sphereCylinder:Se.types.SPHERE|Se.types.CYLINDER,planeCylinder:Se.types.PLANE|Se.types.CYLINDER,boxCylinder:Se.types.BOX|Se.types.CYLINDER,convexCylinder:Se.types.CONVEXPOLYHEDRON|Se.types.CYLINDER,heightfieldCylinder:Se.types.HEIGHTFIELD|Se.types.CYLINDER,particleCylinder:Se.types.PARTICLE|Se.types.CYLINDER,sphereTrimesh:Se.types.SPHERE|Se.types.TRIMESH,planeTrimesh:Se.types.PLANE|Se.types.TRIMESH};class Xg{get[lt.sphereSphere](){return this.sphereSphere}get[lt.spherePlane](){return this.spherePlane}get[lt.boxBox](){return this.boxBox}get[lt.sphereBox](){return this.sphereBox}get[lt.planeBox](){return this.planeBox}get[lt.convexConvex](){return this.convexConvex}get[lt.sphereConvex](){return this.sphereConvex}get[lt.planeConvex](){return this.planeConvex}get[lt.boxConvex](){return this.boxConvex}get[lt.sphereHeightfield](){return this.sphereHeightfield}get[lt.boxHeightfield](){return this.boxHeightfield}get[lt.convexHeightfield](){return this.convexHeightfield}get[lt.sphereParticle](){return this.sphereParticle}get[lt.planeParticle](){return this.planeParticle}get[lt.boxParticle](){return this.boxParticle}get[lt.convexParticle](){return this.convexParticle}get[lt.cylinderCylinder](){return this.convexConvex}get[lt.sphereCylinder](){return this.sphereConvex}get[lt.planeCylinder](){return this.planeConvex}get[lt.boxCylinder](){return this.boxConvex}get[lt.convexCylinder](){return this.convexConvex}get[lt.heightfieldCylinder](){return this.heightfieldCylinder}get[lt.particleCylinder](){return this.particleCylinder}get[lt.sphereTrimesh](){return this.sphereTrimesh}get[lt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new qg,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,s,o,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new Cg(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&s.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||e.material,u=s.material||t.material;return c&&u&&c.restitution>=0&&u.restitution>=0&&(a.restitution=c.restitution*u.restitution),a.si=o||n,a.sj=r||s,a}createFrictionEquationsFromContact(e,t){const n=e.bi,s=e.bj,o=e.si,r=e.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const u=o.material||n.material,f=r.material||s.material;if(u&&f&&u.friction>=0&&f.friction>=0&&(c=u.friction*f.friction),c>0){const d=c*(a.frictionGravity||a.gravity).length();let h=n.invMass+s.invMass;h>0&&(h=1/h);const p=this.frictionEquationPool,v=p.length?p.pop():new nd(n,s,d*h),g=p.length?p.pop():new nd(n,s,d*h);return v.bi=g.bi=n,v.bj=g.bj=s,v.minForce=g.minForce=-d*h,v.maxForce=g.maxForce=d*h,v.ri.copy(e.ri),v.rj.copy(e.rj),g.ri.copy(e.ri),g.rj.copy(e.rj),e.ni.tangents(v.t,g.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=g.enabled=e.enabled,t.push(v,g),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;const n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];Ii.setZero(),Ki.setZero(),Zi.setZero();const o=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==o?(Ii.vadd(t.ni,Ii),Ki.vadd(t.ri,Ki),Zi.vadd(t.rj,Zi)):(Ii.vsub(t.ni,Ii),Ki.vadd(t.rj,Ki),Zi.vadd(t.ri,Zi));const r=1/e;Ki.scale(r,n.ri),Zi.scale(r,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),Ii.normalize(),Ii.tangents(n.t,s.t)}getContacts(e,t,n,s,o,r,a){this.contactPointPool=o,this.frictionEquationPool=a,this.result=s,this.frictionResult=r;const l=Kg,c=Zg,u=$g,f=Yg;for(let d=0,h=e.length;d!==h;d++){const p=e[d],v=t[d];let g=null;p.material&&v.material&&(g=n.getContactMaterial(p.material,v.material)||null);const m=p.type&be.KINEMATIC&&v.type&be.STATIC||p.type&be.STATIC&&v.type&be.KINEMATIC||p.type&be.KINEMATIC&&v.type&be.KINEMATIC;for(let x=0;x<p.shapes.length;x++){p.quaternion.mult(p.shapeOrientations[x],l),p.quaternion.vmult(p.shapeOffsets[x],u),u.vadd(p.position,u);const T=p.shapes[x];for(let y=0;y<v.shapes.length;y++){v.quaternion.mult(v.shapeOrientations[y],c),v.quaternion.vmult(v.shapeOffsets[y],f),f.vadd(v.position,f);const b=v.shapes[y];if(!(T.collisionFilterMask&b.collisionFilterGroup&&b.collisionFilterMask&T.collisionFilterGroup)||u.distanceTo(f)>T.boundingSphereRadius+b.boundingSphereRadius)continue;let S=null;T.material&&b.material&&(S=n.getContactMaterial(T.material,b.material)||null),this.currentContactMaterial=S||g||n.defaultContactMaterial;const _=T.type|b.type,w=this[_];if(w){let P=!1;T.type<b.type?P=w.call(this,T,b,u,f,l,c,p,v,T,b,m):P=w.call(this,b,T,f,u,c,l,v,p,T,b,m),P&&m&&(n.shapeOverlapKeeper.set(T.id,b.id),n.bodyOverlapKeeper.set(p.id,v.id))}}}}}sphereSphere(e,t,n,s,o,r,a,l,c,u,f){if(f)return n.distanceSquared(s)<(e.radius+t.radius)**2;const d=this.createContactEquation(a,l,e,t,c,u);s.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(e.radius,d.ri),d.rj.scale(-t.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(s,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(e,t,n,s,o,r,a,l,c,u,f){const d=this.createContactEquation(a,l,e,t,c,u);if(d.ni.set(0,0,1),r.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(e.radius,d.ri),n.vsub(s,So),d.ni.scale(d.ni.dot(So),id),So.vsub(id,d.rj),-So.dot(d.ni)<=e.radius){if(f)return!0;const h=d.ri,p=d.rj;h.vadd(n,h),h.vsub(a.position,h),p.vadd(s,p),p.vsub(l.position,p),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(e,t,n,s,o,r,a,l,c,u,f){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,s,o,r,a,l,e,t,f)}sphereBox(e,t,n,s,o,r,a,l,c,u,f){const d=this.v3pool,h=w0;n.vsub(s,Mo),t.getSideNormals(h,r);const p=e.radius;let v=!1;const g=M0,m=E0,x=T0;let T=null,y=0,b=0,S=0,_=null;for(let k=0,z=h.length;k!==z&&v===!1;k++){const H=x0;H.copy(h[k]);const O=H.length();H.normalize();const V=Mo.dot(H);if(V<O+p&&V>0){const Y=y0,J=b0;Y.copy(h[(k+1)%3]),J.copy(h[(k+2)%3]);const Le=Y.length(),j=J.length();Y.normalize(),J.normalize();const pe=Mo.dot(Y),we=Mo.dot(J);if(pe<Le&&pe>-Le&&we<j&&we>-j){const Re=Math.abs(V-O-p);if((_===null||Re<_)&&(_=Re,b=pe,S=we,T=O,g.copy(H),m.copy(Y),x.copy(J),y++,f))return!0}}}if(y){v=!0;const k=this.createContactEquation(a,l,e,t,c,u);g.scale(-p,k.ri),k.ni.copy(g),k.ni.negate(k.ni),g.scale(T,g),m.scale(b,m),g.vadd(m,g),x.scale(S,x),g.vadd(x,k.rj),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.vadd(s,k.rj),k.rj.vsub(l.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}let w=d.get();const P=S0;for(let k=0;k!==2&&!v;k++)for(let z=0;z!==2&&!v;z++)for(let H=0;H!==2&&!v;H++)if(w.set(0,0,0),k?w.vadd(h[0],w):w.vsub(h[0],w),z?w.vadd(h[1],w):w.vsub(h[1],w),H?w.vadd(h[2],w):w.vsub(h[2],w),s.vadd(w,P),P.vsub(n,P),P.lengthSquared()<p*p){if(f)return!0;v=!0;const O=this.createContactEquation(a,l,e,t,c,u);O.ri.copy(P),O.ri.normalize(),O.ni.copy(O.ri),O.ri.scale(p,O.ri),O.rj.copy(w),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(s,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}d.release(w),w=null;const R=d.get(),I=d.get(),F=d.get(),N=d.get(),C=d.get(),D=h.length;for(let k=0;k!==D&&!v;k++)for(let z=0;z!==D&&!v;z++)if(k%3!==z%3){h[z].cross(h[k],R),R.normalize(),h[k].vadd(h[z],I),F.copy(n),F.vsub(I,F),F.vsub(s,F);const H=F.dot(R);R.scale(H,N);let O=0;for(;O===k%3||O===z%3;)O++;C.copy(n),C.vsub(N,C),C.vsub(I,C),C.vsub(s,C);const V=Math.abs(H),Y=C.length();if(V<h[O].length()&&Y<p){if(f)return!0;v=!0;const J=this.createContactEquation(a,l,e,t,c,u);I.vadd(N,J.rj),J.rj.copy(J.rj),C.negate(J.ni),J.ni.normalize(),J.ri.copy(J.rj),J.ri.vadd(s,J.ri),J.ri.vsub(n,J.ri),J.ri.normalize(),J.ri.scale(p,J.ri),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),J.rj.vadd(s,J.rj),J.rj.vsub(l.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}}d.release(R,I,F,N,C)}planeBox(e,t,n,s,o,r,a,l,c,u,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,s,o,r,a,l,e,t,f)}convexConvex(e,t,n,s,o,r,a,l,c,u,f,d,h){const p=G0;if(!(n.distanceTo(s)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,o,s,r,p,d,h)){const v=[],g=H0;e.clipAgainstHull(n,o,t,s,r,p,-100,100,v);let m=0;for(let x=0;x!==v.length;x++){if(f)return!0;const T=this.createContactEquation(a,l,e,t,c,u),y=T.ri,b=T.rj;p.negate(T.ni),v[x].normal.negate(g),g.scale(v[x].depth,g),v[x].point.vadd(g,y),b.copy(v[x].point),y.vsub(n,y),b.vsub(s,b),y.vadd(n,y),y.vsub(a.position,y),b.vadd(s,b),b.vsub(l.position,b),this.result.push(T),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(T,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(e,t,n,s,o,r,a,l,c,u,f){const d=this.v3pool;n.vsub(s,A0);const h=t.faceNormals,p=t.faces,v=t.vertices,g=e.radius;let m=!1;for(let x=0;x!==v.length;x++){const T=v[x],y=L0;r.vmult(T,y),s.vadd(y,y);const b=P0;if(y.vsub(n,b),b.lengthSquared()<g*g){if(f)return!0;m=!0;const S=this.createContactEquation(a,l,e,t,c,u);S.ri.copy(b),S.ri.normalize(),S.ni.copy(S.ri),S.ri.scale(g,S.ri),y.vsub(s,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),S.rj.vadd(s,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);return}}for(let x=0,T=p.length;x!==T&&m===!1;x++){const y=h[x],b=p[x],S=I0;r.vmult(y,S);const _=N0;r.vmult(v[b[0]],_),_.vadd(s,_);const w=D0;S.scale(-g,w),n.vadd(w,w);const P=k0;w.vsub(_,P);const R=P.dot(S),I=F0;if(n.vsub(_,I),R<0&&I.dot(S)>0){const F=[];for(let N=0,C=b.length;N!==C;N++){const D=d.get();r.vmult(v[b[N]],D),s.vadd(D,D),F.push(D)}if(_0(F,S,n)){if(f)return!0;m=!0;const N=this.createContactEquation(a,l,e,t,c,u);S.scale(-g,N.ri),S.negate(N.ni);const C=d.get();S.scale(-R,C);const D=d.get();S.scale(-g,D),n.vsub(s,N.rj),N.rj.vadd(D,N.rj),N.rj.vadd(C,N.rj),N.rj.vadd(s,N.rj),N.rj.vsub(l.position,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),d.release(C),d.release(D),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let k=0,z=F.length;k!==z;k++)d.release(F[k]);return}else for(let N=0;N!==b.length;N++){const C=d.get(),D=d.get();r.vmult(v[b[(N+1)%b.length]],C),r.vmult(v[b[(N+2)%b.length]],D),s.vadd(C,C),s.vadd(D,D);const k=C0;D.vsub(C,k);const z=R0;k.unit(z);const H=d.get(),O=d.get();n.vsub(C,O);const V=O.dot(z);z.scale(V,H),H.vadd(C,H);const Y=d.get();if(H.vsub(n,Y),V>0&&V*V<k.lengthSquared()&&Y.lengthSquared()<g*g){if(f)return!0;const J=this.createContactEquation(a,l,e,t,c,u);H.vsub(s,J.rj),H.vsub(n,J.ni),J.ni.normalize(),J.ni.scale(g,J.ri),J.rj.vadd(s,J.rj),J.rj.vsub(l.position,J.rj),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult);for(let Le=0,j=F.length;Le!==j;Le++)d.release(F[Le]);d.release(C),d.release(D),d.release(H),d.release(Y),d.release(O);return}d.release(C),d.release(D),d.release(H),d.release(Y),d.release(O)}for(let N=0,C=F.length;N!==C;N++)d.release(F[N])}}}planeConvex(e,t,n,s,o,r,a,l,c,u,f){const d=U0,h=B0;h.set(0,0,1),o.vmult(h,h);let p=0;const v=O0;for(let g=0;g!==t.vertices.length;g++)if(d.copy(t.vertices[g]),r.vmult(d,d),s.vadd(d,d),d.vsub(n,v),h.dot(v)<=0){if(f)return!0;const x=this.createContactEquation(a,l,e,t,c,u),T=z0;h.scale(h.dot(v),T),d.vsub(T,T),T.vsub(n,x.ri),x.ni.copy(h),d.vsub(s,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(s,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(e,t,n,s,o,r,a,l,c,u,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,s,o,r,a,l,e,t,f)}sphereHeightfield(e,t,n,s,o,r,a,l,c,u,f){const d=t.data,h=e.radius,p=t.elementSize,v=ev,g=Q0;Qe.pointToLocalFrame(s,r,n,g);let m=Math.floor((g.x-h)/p)-1,x=Math.ceil((g.x+h)/p)+1,T=Math.floor((g.y-h)/p)-1,y=Math.ceil((g.y+h)/p)+1;if(x<0||y<0||m>d.length||T>d[0].length)return;m<0&&(m=0),x<0&&(x=0),T<0&&(T=0),y<0&&(y=0),m>=d.length&&(m=d.length-1),x>=d.length&&(x=d.length-1),y>=d[0].length&&(y=d[0].length-1),T>=d[0].length&&(T=d[0].length-1);const b=[];t.getRectMinMax(m,T,x,y,b);const S=b[0],_=b[1];if(g.z-h>_||g.z+h<S)return;const w=this.result;for(let P=m;P<x;P++)for(let R=T;R<y;R++){const I=w.length;let F=!1;if(t.getConvexTrianglePillar(P,R,!1),Qe.pointToWorldFrame(s,r,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(F=this.sphereConvex(e,t.pillarConvex,n,v,o,r,a,l,e,t,f)),f&&F||(t.getConvexTrianglePillar(P,R,!0),Qe.pointToWorldFrame(s,r,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(F=this.sphereConvex(e,t.pillarConvex,n,v,o,r,a,l,e,t,f)),f&&F))return!0;if(w.length-I>2)return}}boxHeightfield(e,t,n,s,o,r,a,l,c,u,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,s,o,r,a,l,e,t,f)}convexHeightfield(e,t,n,s,o,r,a,l,c,u,f){const d=t.data,h=t.elementSize,p=e.boundingSphereRadius,v=j0,g=J0,m=Z0;Qe.pointToLocalFrame(s,r,n,m);let x=Math.floor((m.x-p)/h)-1,T=Math.ceil((m.x+p)/h)+1,y=Math.floor((m.y-p)/h)-1,b=Math.ceil((m.y+p)/h)+1;if(T<0||b<0||x>d.length||y>d[0].length)return;x<0&&(x=0),T<0&&(T=0),y<0&&(y=0),b<0&&(b=0),x>=d.length&&(x=d.length-1),T>=d.length&&(T=d.length-1),b>=d[0].length&&(b=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);const S=[];t.getRectMinMax(x,y,T,b,S);const _=S[0],w=S[1];if(!(m.z-p>w||m.z+p<_))for(let P=x;P<T;P++)for(let R=y;R<b;R++){let I=!1;if(t.getConvexTrianglePillar(P,R,!1),Qe.pointToWorldFrame(s,r,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(I=this.convexConvex(e,t.pillarConvex,n,v,o,r,a,l,null,null,f,g,null)),f&&I||(t.getConvexTrianglePillar(P,R,!0),Qe.pointToWorldFrame(s,r,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(I=this.convexConvex(e,t.pillarConvex,n,v,o,r,a,l,null,null,f,g,null)),f&&I))return!0}}sphereParticle(e,t,n,s,o,r,a,l,c,u,f){const d=X0;if(d.set(0,0,1),s.vsub(n,d),d.lengthSquared()<=e.radius*e.radius){if(f)return!0;const p=this.createContactEquation(l,a,t,e,c,u);d.normalize(),p.rj.copy(d),p.rj.scale(e.radius,p.rj),p.ni.copy(d),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(e,t,n,s,o,r,a,l,c,u,f){const d=V0;d.set(0,0,1),a.quaternion.vmult(d,d);const h=W0;if(s.vsub(a.position,h),d.dot(h)<=0){if(f)return!0;const v=this.createContactEquation(l,a,t,e,c,u);v.ni.copy(d),v.ni.negate(v.ni),v.ri.set(0,0,0);const g=q0;d.scale(d.dot(s),g),s.vsub(g,g),v.rj.copy(g),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,s,o,r,a,l,c,u,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,s,o,r,a,l,e,t,f)}convexParticle(e,t,n,s,o,r,a,l,c,u,f){let d=-1;const h=Y0,p=K0;let v=null;const g=$0;if(g.copy(s),g.vsub(n,g),o.conjugate(sd),sd.vmult(g,g),e.pointIsInside(g)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,o),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(o);for(let m=0,x=e.faces.length;m!==x;m++){const T=[e.worldVertices[e.faces[m][0]]],y=e.worldFaceNormals[m];s.vsub(T[0],od);const b=-y.dot(od);if(v===null||Math.abs(b)<Math.abs(v)){if(f)return!0;v=b,d=m,h.copy(y)}}if(d!==-1){const m=this.createContactEquation(l,a,t,e,c,u);h.scale(v,p),p.vadd(s,p),p.vsub(n,p),m.rj.copy(p),h.negate(m.ni),m.ri.set(0,0,0);const x=m.ri,T=m.rj;x.vadd(s,x),x.vsub(l.position,x),T.vadd(n,T),T.vsub(a.position,T),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,s,o,r,a,l,c,u,f){return this.convexHeightfield(t,e,s,n,r,o,l,a,c,u,f)}particleCylinder(e,t,n,s,o,r,a,l,c,u,f){return this.convexParticle(t,e,s,n,r,o,l,a,c,u,f)}sphereTrimesh(e,t,n,s,o,r,a,l,c,u,f){const d=s0,h=o0,p=r0,v=a0,g=l0,m=c0,x=f0,T=i0,y=t0,b=p0;Qe.pointToLocalFrame(s,r,n,g);const S=e.radius;x.lowerBound.set(g.x-S,g.y-S,g.z-S),x.upperBound.set(g.x+S,g.y+S,g.z+S),t.getTrianglesInAABB(x,b);const _=n0,w=e.radius*e.radius;for(let N=0;N<b.length;N++)for(let C=0;C<3;C++)if(t.getVertex(t.indices[b[N]*3+C],_),_.vsub(g,y),y.lengthSquared()<=w){if(T.copy(_),Qe.pointToWorldFrame(s,r,T,_),_.vsub(n,y),f)return!0;let D=this.createContactEquation(a,l,e,t,c,u);D.ni.copy(y),D.ni.normalize(),D.ri.copy(D.ni),D.ri.scale(e.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.copy(_),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}for(let N=0;N<b.length;N++)for(let C=0;C<3;C++){t.getVertex(t.indices[b[N]*3+C],d),t.getVertex(t.indices[b[N]*3+(C+1)%3],h),h.vsub(d,p),g.vsub(h,m);const D=m.dot(p);g.vsub(d,m);let k=m.dot(p);if(k>0&&D<0&&(g.vsub(d,m),v.copy(p),v.normalize(),k=m.dot(v),v.scale(k,m),m.vadd(d,m),m.distanceTo(g)<e.radius)){if(f)return!0;const H=this.createContactEquation(a,l,e,t,c,u);m.vsub(g,H.ni),H.ni.normalize(),H.ni.scale(e.radius,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),Qe.pointToWorldFrame(s,r,m,m),m.vsub(l.position,H.rj),Qe.vectorToWorldFrame(r,H.ni,H.ni),Qe.vectorToWorldFrame(r,H.ri,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}const P=d0,R=u0,I=h0,F=e0;for(let N=0,C=b.length;N!==C;N++){t.getTriangleVertices(b[N],P,R,I),t.getNormal(b[N],F),g.vsub(P,m);let D=m.dot(F);if(F.scale(D,m),g.vsub(m,m),D=m.distanceTo(g),Vn.pointInTriangle(m,P,R,I)&&D<e.radius){if(f)return!0;let k=this.createContactEquation(a,l,e,t,c,u);m.vsub(g,k.ni),k.ni.normalize(),k.ni.scale(e.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),Qe.pointToWorldFrame(s,r,m,m),m.vsub(l.position,k.rj),Qe.vectorToWorldFrame(r,k.ni,k.ni),Qe.vectorToWorldFrame(r,k.ri,k.ri),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}}b.length=0}planeTrimesh(e,t,n,s,o,r,a,l,c,u,f){const d=new E,h=jg;h.set(0,0,1),o.vmult(h,h);for(let p=0;p<t.vertices.length/3;p++){t.getVertex(p,d);const v=new E;v.copy(d),Qe.pointToWorldFrame(s,r,v,d);const g=Jg;if(d.vsub(n,g),h.dot(g)<=0){if(f)return!0;const x=this.createContactEquation(a,l,e,t,c,u);x.ni.copy(h);const T=Qg;h.scale(g.dot(h),T),d.vsub(T,T),x.ri.copy(T),x.ri.vsub(a.position,x.ri),x.rj.copy(d),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}}}const Ii=new E,Ki=new E,Zi=new E,$g=new E,Yg=new E,Kg=new jt,Zg=new jt,jg=new E,Jg=new E,Qg=new E,e0=new E,t0=new E;new E;const n0=new E,i0=new E,s0=new E,o0=new E,r0=new E,a0=new E,l0=new E,c0=new E,d0=new E,u0=new E,h0=new E,f0=new un,p0=[],So=new E,id=new E,m0=new E,g0=new E,v0=new E;function _0(i,e,t){let n=null;const s=i.length;for(let o=0;o!==s;o++){const r=i[o],a=m0;i[(o+1)%s].vsub(r,a);const l=g0;a.cross(e,l);const c=v0;t.vsub(r,c);const u=l.dot(c);if(n===null||u>0&&n===!0||u<=0&&n===!1){n===null&&(n=u>0);continue}else return!1}return!0}const Mo=new E,x0=new E,y0=new E,b0=new E,w0=[new E,new E,new E,new E,new E,new E],S0=new E,M0=new E,E0=new E,T0=new E,A0=new E,C0=new E,R0=new E,P0=new E,L0=new E,I0=new E,N0=new E,D0=new E,k0=new E,F0=new E;new E;new E;const U0=new E,B0=new E,O0=new E,z0=new E,G0=new E,H0=new E,V0=new E,W0=new E,q0=new E,X0=new E,sd=new jt,$0=new E;new E;const Y0=new E,od=new E,K0=new E,Z0=new E,j0=new E,J0=[0],Q0=new E,ev=new E;class rd{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){const n=t;t=e,e=n}return e<<16|t}set(e,t){const n=this.getKey(e,t),s=this.current;let o=0;for(;n>s[o];)o++;if(n!==s[o]){for(let r=s.length-1;r>=o;r--)s[r+1]=s[r];s[o]=n}}tick(){const e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){const n=this.current,s=this.previous,o=n.length,r=s.length;let a=0;for(let l=0;l<o;l++){let c=!1;const u=n[l];for(;u>s[a];)a++;c=u===s[a],c||ad(e,u)}a=0;for(let l=0;l<r;l++){let c=!1;const u=s[l];for(;u>n[a];)a++;c=n[a]===u,c||ad(t,u)}}}function ad(i,e){i.push((e&4294901760)>>16,e&65535)}const Wr=(i,e)=>i<e?`${i}-${e}`:`${e}-${i}`;class tv{constructor(){this.data={keys:[]}}get(e,t){const n=Wr(e,t);return this.data[n]}set(e,t,n){const s=Wr(e,t);this.get(e,t)||this.data.keys.push(s),this.data[s]=n}delete(e,t){const n=Wr(e,t),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){const e=this.data,t=e.keys;for(;t.length>0;){const n=t.pop();delete e[n]}}}class nv extends Vu{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new E,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new E,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new cg,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new zg,this.constraints=[],this.narrowphase=new Xg(this),this.collisionMatrix=new Xc,this.collisionMatrixPrevious=new Xc,this.bodyOverlapKeeper=new rd,this.shapeOverlapKeeper=new rd,this.contactmaterials=[],this.contactMaterialTable=new tv,this.defaultMaterial=new cr("default"),this.defaultContactMaterial=new ws(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){const e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){const t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof lr?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,s){return n===void 0&&(n={}),n.mode=Vn.ALL,n.from=e,n.to=t,n.callback=s,qr.intersectWorld(this,n)}raycastAny(e,t,n,s){return n===void 0&&(n={}),n.mode=Vn.ANY,n.from=e,n.to=t,n.result=s,qr.intersectWorld(this,n)}raycastClosest(e,t,n,s){return n===void 0&&(n={}),n.mode=Vn.CLOSEST,n.from=e,n.to=t,n.result=s,qr.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof be&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;const t=this.bodies.length-1,n=this.bodies,s=n.indexOf(e);if(s!==-1){n.splice(s,1);for(let o=0;o!==n.length;o++)n[o].index=o;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){const t=this.bodies;for(let n=0;n<t.length;n++){const s=t[n].shapes;for(let o=0;o<s.length;o++){const r=s[o];if(r.id===e)return r}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){const t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);const n=St.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{const s=n-this.lastCallTime;this.step(e,s,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;const s=St.now();let o=0;for(;this.accumulator>=e&&o<n&&(this.internalStep(e),this.accumulator-=e,o++,!(St.now()-s>e*1e3)););this.accumulator=this.accumulator%e;const r=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;const t=this.contacts,n=av,s=lv,o=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,u=this.profile,f=be.DYNAMIC;let d=-1/0;const h=this.constraints,p=rv;l.length();const v=l.x,g=l.y,m=l.z;let x=0;for(c&&(d=St.now()),x=0;x!==o;x++){const N=r[x];if(N.type===f){const C=N.force,D=N.mass;C.x+=D*v,C.y+=D*g,C.z+=D*m}}for(let N=0,C=this.subsystems.length;N!==C;N++)this.subsystems[N].update();c&&(d=St.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(u.broadphase=St.now()-d);let T=h.length;for(x=0;x!==T;x++){const N=h[x];if(!N.collideConnected)for(let C=n.length-1;C>=0;C-=1)(N.bodyA===n[C]&&N.bodyB===s[C]||N.bodyB===n[C]&&N.bodyA===s[C])&&(n.splice(C,1),s.splice(C,1))}this.collisionMatrixTick(),c&&(d=St.now());const y=ov,b=t.length;for(x=0;x!==b;x++)y.push(t[x]);t.length=0;const S=this.frictionEquations.length;for(x=0;x!==S;x++)p.push(this.frictionEquations[x]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,t,y,this.frictionEquations,p),c&&(u.narrowphase=St.now()-d),c&&(d=St.now()),x=0;x<this.frictionEquations.length;x++)a.addEquation(this.frictionEquations[x]);const _=t.length;for(let N=0;N!==_;N++){const C=t[N],D=C.bi,k=C.bj,z=C.si,H=C.sj;let O;if(D.material&&k.material?O=this.getContactMaterial(D.material,k.material)||this.defaultContactMaterial:O=this.defaultContactMaterial,O.friction,D.material&&k.material&&(D.material.friction>=0&&k.material.friction>=0&&D.material.friction*k.material.friction,D.material.restitution>=0&&k.material.restitution>=0&&(C.restitution=D.material.restitution*k.material.restitution)),a.addEquation(C),D.allowSleep&&D.type===be.DYNAMIC&&D.sleepState===be.SLEEPING&&k.sleepState===be.AWAKE&&k.type!==be.STATIC){const V=k.velocity.lengthSquared()+k.angularVelocity.lengthSquared(),Y=k.sleepSpeedLimit**2;V>=Y*2&&(D.wakeUpAfterNarrowphase=!0)}if(k.allowSleep&&k.type===be.DYNAMIC&&k.sleepState===be.SLEEPING&&D.sleepState===be.AWAKE&&D.type!==be.STATIC){const V=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),Y=D.sleepSpeedLimit**2;V>=Y*2&&(k.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(D,k,!0),this.collisionMatrixPrevious.get(D,k)||(Us.body=k,Us.contact=C,D.dispatchEvent(Us),Us.body=D,k.dispatchEvent(Us)),this.bodyOverlapKeeper.set(D.id,k.id),this.shapeOverlapKeeper.set(z.id,H.id)}for(this.emitContactEvents(),c&&(u.makeContactConstraints=St.now()-d,d=St.now()),x=0;x!==o;x++){const N=r[x];N.wakeUpAfterNarrowphase&&(N.wakeUp(),N.wakeUpAfterNarrowphase=!1)}for(T=h.length,x=0;x!==T;x++){const N=h[x];N.update();for(let C=0,D=N.equations.length;C!==D;C++){const k=N.equations[C];a.addEquation(k)}}a.solve(e,this),c&&(u.solve=St.now()-d),a.removeAllEquations();const w=Math.pow;for(x=0;x!==o;x++){const N=r[x];if(N.type&f){const C=w(1-N.linearDamping,e),D=N.velocity;D.scale(C,D);const k=N.angularVelocity;if(k){const z=w(1-N.angularDamping,e);k.scale(z,k)}}}this.dispatchEvent(sv),c&&(d=St.now());const R=this.stepnumber%(this.quatNormalizeSkip+1)===0,I=this.quatNormalizeFast;for(x=0;x!==o;x++)r[x].integrate(e,R,I);this.clearForces(),this.broadphase.dirty=!0,c&&(u.integrate=St.now()-d),this.stepnumber+=1,this.dispatchEvent(iv);let F=!0;if(this.allowSleep)for(F=!1,x=0;x!==o;x++){const N=r[x];N.sleepTick(this.time),N.sleepState!==be.SLEEPING&&(F=!0)}this.hasActiveBodies=F}emitContactEvents(){const e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(Kn,Zn),e){for(let o=0,r=Kn.length;o<r;o+=2)Bs.bodyA=this.getBodyById(Kn[o]),Bs.bodyB=this.getBodyById(Kn[o+1]),this.dispatchEvent(Bs);Bs.bodyA=Bs.bodyB=null}if(t){for(let o=0,r=Zn.length;o<r;o+=2)Os.bodyA=this.getBodyById(Zn[o]),Os.bodyB=this.getBodyById(Zn[o+1]),this.dispatchEvent(Os);Os.bodyA=Os.bodyB=null}Kn.length=Zn.length=0;const n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Kn,Zn),n){for(let o=0,r=Kn.length;o<r;o+=2){const a=this.getShapeById(Kn[o]),l=this.getShapeById(Kn[o+1]);jn.shapeA=a,jn.shapeB=l,a&&(jn.bodyA=a.body),l&&(jn.bodyB=l.body),this.dispatchEvent(jn)}jn.bodyA=jn.bodyB=jn.shapeA=jn.shapeB=null}if(s){for(let o=0,r=Zn.length;o<r;o+=2){const a=this.getShapeById(Zn[o]),l=this.getShapeById(Zn[o+1]);Jn.shapeA=a,Jn.shapeB=l,a&&(Jn.bodyA=a.body),l&&(Jn.bodyB=l.body),this.dispatchEvent(Jn)}Jn.bodyA=Jn.bodyB=Jn.shapeA=Jn.shapeB=null}}clearForces(){const e=this.bodies,t=e.length;for(let n=0;n!==t;n++){const s=e[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}}new un;const qr=new Vn,St=globalThis.performance||{};if(!St.now){let i=Date.now();St.timing&&St.timing.navigationStart&&(i=St.timing.navigationStart),St.now=()=>Date.now()-i}new E;const iv={type:"postStep"},sv={type:"preStep"},Us={type:be.COLLIDE_EVENT_NAME,body:null,contact:null},ov=[],rv=[],av=[],lv=[],Kn=[],Zn=[],Bs={type:"beginContact",bodyA:null,bodyB:null},Os={type:"endContact",bodyA:null,bodyB:null},jn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Jn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},at=3.2,Bt=2.5,Pt=7.6,$t=-1.05,Ut=.55,rn=1.95,dr=-2.1,ur=1.5,cv=.25,zs=6.25,ld=-2.55,cd=2.55,dd=-1.95,ud=1.95,Xr=1.48,$r=.64,ht=1/60,Yr=3.4,dv=2.75,uv=2.25,hd=2.9,Gs=1,Ni=2,hv=4;class fv{world;matWall;matPlush;plushies=[];nextUid=1;phase="idle";phaseTimer=0;moveX=0;moveZ=0;targetXZ=null;cx=.6;cy=zs;cz=-.3;vx=0;vz=0;swayX=0;swayZ=0;swayVx=0;swayVz=0;prongAngle=.7;targetProngAngle=.7;superGrip=!1;cycleCaught=[];grabbed=null;descendStopY=Xr;targetPlushOnDrop=null;constructor(){this.world=new nv({gravity:new E(0,-13.5,0)}),this.world.broadphase=new hs(this.world),this.world.allowSleep=!0,this.world.solver.iterations=10,this.matWall=new cr("wall"),this.matPlush=new cr("plush"),this.world.addContactMaterial(new ws(this.matPlush,this.matWall,{friction:.45,restitution:.14})),this.world.addContactMaterial(new ws(this.matPlush,this.matPlush,{friction:.55,restitution:.12})),this.buildCabinet()}buildCabinet(){const t=(u,f,d,h,p,v)=>{const g=new be({type:be.STATIC,material:this.matWall,collisionFilterGroup:Gs,collisionFilterMask:Ni,shape:new to(new E(u,f,d)),position:new E(h,p,v)});this.world.addBody(g)};t(.3,Pt/2,Bt+.3,-at-.3,Pt/2,0),t(.3,Pt/2,Bt+.3,at+.3,Pt/2,0),t(at+.3,Pt/2,.3,0,Pt/2,-Bt-.3),t(at+.3,Pt/2,.3,0,Pt/2,Bt+.3);const n=(at-$t)/2;t(n,.25,Bt,$t+n,-.25,0);const s=($t- -at)/2,o=(Ut- -Bt)/2;t(s,.25,o,-at+s,-.25,-Bt+o);const r=(Bt-Ut)/2,a=($t- -at)/2;t(.07,rn/2,r,$t,rn/2,Ut+r),t(a,rn/2,.07,-at+a,rn/2,Ut);const l=new be({type:be.STATIC,material:this.matWall,collisionFilterGroup:Gs,collisionFilterMask:Ni,shape:new Vr(.09,.09,r*2,8),position:new E($t,rn,Ut+r)});l.quaternion.setFromEuler(Math.PI/2,0,0),this.world.addBody(l);const c=new be({type:be.STATIC,material:this.matWall,collisionFilterGroup:Gs,collisionFilterMask:Ni,shape:new Vr(.09,.09,a*2,8),position:new E(-at+a,rn,Ut)});c.quaternion.setFromEuler(0,0,Math.PI/2),this.world.addBody(c)}spawnPlushies(e,t=Math.random){this.releaseGrabbed(!1);for(const n of this.plushies)this.world.removeBody(n.body);this.plushies=[];for(let n=0;n<e.length;n++){const s=e[n];let o=0,r=0;for(let d=0;d<20&&(o=-2.4+t()*4.8,r=-1.8+t()*3.6,o<$t+.45&&r>Ut-.45);d++);const l=.85+Math.floor(n/6)*1.15+t()*.4,c=s.radius*.86,u=Math.max(.7,s.density*1.25),f=new be({mass:u,material:this.matPlush,collisionFilterGroup:Ni,collisionFilterMask:Gs|Ni,position:new E(o,l,r),linearDamping:.25,angularDamping:.42});f.quaternion.setFromEuler((t()-.5)*.6,t()*Math.PI*2,(t()-.5)*.6),s.shape==="round"?f.addShape(new Fs(c)):s.shape==="oval"?(f.addShape(new Fs(c*.76),new E(0,c*.34,0)),f.addShape(new Fs(c*.84),new E(0,-c*.26,0))):s.shape==="capsule"?(f.addShape(new Vr(c*.66,c*.66,c*.9,8)),f.addShape(new Fs(c*.66),new E(0,c*.45,0)),f.addShape(new Fs(c*.66),new E(0,-c*.45,0))):f.addShape(new to(new E(c*.84,c*.74,c*.84))),this.world.addBody(f),this.plushies.push({uid:this.nextUid++,spec:s,body:f,radius:c,mass:u,caught:!1})}for(let n=0;n<100;n++)this.world.step(ht);for(const n of this.plushies)n.body.position.x<$t+.25&&n.body.position.z>Ut-.25&&(n.body.position.set(.5+(t()-.5)*3,3.2+t()*.8,-.4+(t()-.5)*2.4),n.body.velocity.set(0,0,0));for(let n=0;n<50;n++)this.world.step(ht)}getPlushCount(){return this.plushies.length}setMoveInput(e,t){this.moveX=e,this.moveZ=t,(e!==0||t!==0)&&(this.targetXZ=null)}setTargetXZ(e,t){this.targetXZ={x:Math.max(ld,Math.min(cd,e)),z:Math.max(dd,Math.min(ud,t))}}clearTargetXZ(){this.targetXZ=null}setSuperGrip(e){this.superGrip=e}findPlushUnderClaw(e=.72){let t=null,n=-1/0;for(const s of this.plushies){if(s.caught)continue;const o=Math.hypot(s.body.position.x-this.cx,s.body.position.z-this.cz);if(o<=e){const r=s.body.position.y*2-o;r>n&&(n=r,t=s)}}return t}computeAimSpotY(){let e=.02;for(const t of this.plushies){if(t.caught)continue;const n=t.body.position.x-this.cx,s=t.body.position.z-this.cz;if(n*n+s*s<=t.radius*t.radius*1.15){const o=t.body.position.y+t.radius*.9;o>e&&(e=o)}}return e}startDrop(){if(this.phase!=="idle")return!1;this.moveX=0,this.moveZ=0,this.targetXZ=null,this.cycleCaught=[],this.releaseGrabbed(!1),this.prongAngle=.7,this.targetProngAngle=.7,this.targetPlushOnDrop=this.findPlushUnderClaw(this.superGrip?.92:.76);const t=this.cx<$t+.3&&this.cz>Ut-.3?rn+1.05:Xr;return this.targetPlushOnDrop?this.descendStopY=Math.max(t,Math.min(zs-.6,this.targetPlushOnDrop.body.position.y+$r)):this.descendStopY=t,this.phase="descending",this.phaseTimer=0,!0}lockPlushIntoClaw(){const e=this.findPlushUnderClaw(this.superGrip?.95:.74);if(!e){this.targetProngAngle=.02;return}const t=e.body,n=Math.hypot(t.position.x-this.cx,t.position.z-this.cz);if(Math.abs(t.position.y-(this.cy-$r))>.85){this.targetProngAngle=.02;return}const o=Math.max(.16,Math.min(.32,(e.radius-.34)*.95));this.targetProngAngle=o;const r=Math.max(0,1-n/.85);let a=null;if(!this.superGrip){const l=r*.62+e.spec.friction*.42-(e.spec.density-.9)*.25;l<.56&&(a=.55+l*1.6)}t.type=be.KINEMATIC,t.collisionFilterGroup=hv,t.collisionFilterMask=0,t.velocity.set(0,0,0),t.angularVelocity.set(0,0,0),this.grabbed={plush:e,relQuat:t.quaternion.clone(),fitAngle:o,slipAtSec:a,elapsedSec:0,offX:(t.position.x-this.cx)*.22,offZ:(t.position.z-this.cz)*.22};for(const l of this.plushies){if(l===e||l.caught)continue;if(t.position.distanceTo(l.body.position)<1.35){l.body.wakeUp();const u=l.body.position.vsub(t.position);u.normalize(),l.body.applyImpulse(u.scale(.8))}}}releaseGrabbed(e){if(!this.grabbed)return;const t=this.grabbed.plush.body;t.type=be.DYNAMIC,t.mass=this.grabbed.plush.mass,t.collisionFilterGroup=Ni,t.collisionFilterMask=Gs|Ni,t.updateMassProperties(),t.wakeUp(),t.velocity.set(this.vx*.45,-.3,this.vz*.45),t.angularVelocity.set((Math.random()-.5)*2.2,0,(Math.random()-.5)*2.2),this.grabbed=null,e&&(this.targetProngAngle=.52)}syncGrabbedPlush(){if(!this.grabbed)return;if(this.grabbed.elapsedSec+=ht,this.grabbed.slipAtSec!==null&&this.grabbed.elapsedSec>=this.grabbed.slipAtSec){this.releaseGrabbed(!0);return}const e=this.cx+Math.sin(this.swayX)*.35,t=this.cz+Math.sin(this.swayZ)*.35,n=e+this.grabbed.offX,s=this.cy-$r,o=t+this.grabbed.offZ,r=this.grabbed.plush.body,a=this.grabbed.elapsedSec<.2?.35:.85;r.position.x+=(n-r.position.x)*a,r.position.y+=(s-r.position.y)*a,r.position.z+=(o-r.position.z)*a;const l=new jt;l.setFromEuler(this.swayZ*.8,0,-this.swayX*.8),l.mult(this.grabbed.relQuat,r.quaternion)}step(){const e={caught:[],phaseChanged:null,dropFinished:null},t=this.phase,n=this.vx,s=this.vz;switch(this.phase){case"idle":{this.targetProngAngle=.7,this.cy+=(zs-this.cy)*.15;let l=0,c=0;if(this.moveX!==0||this.moveZ!==0){const u=Math.hypot(this.moveX,this.moveZ)||1;l=this.moveX/u*Yr,c=this.moveZ/u*Yr}else if(this.targetXZ){const u=this.targetXZ.x-this.cx,f=this.targetXZ.z-this.cz,d=Math.hypot(u,f);if(d>.05){const h=Math.min(Yr,d*7);l=u/d*h,c=f/d*h}}this.vx=l,this.vz=c,this.cx=Math.max(ld,Math.min(cd,this.cx+this.vx*ht)),this.cz=Math.max(dd,Math.min(ud,this.cz+this.vz*ht));break}case"descending":{this.phaseTimer+=ht,this.vx=0,this.vz=0,this.targetProngAngle=.72,this.cy-=dv*ht,(this.cy<=this.descendStopY||this.phaseTimer>2.5)&&(this.cy=Math.max(Xr,this.descendStopY),this.phase="closing",this.phaseTimer=0,this.lockPlushIntoClaw());break}case"closing":{this.phaseTimer+=ht,this.vx=0,this.vz=0,this.syncGrabbedPlush(),this.phaseTimer>=.48&&(this.phase="lifting",this.phaseTimer=0);break}case"lifting":{this.phaseTimer+=ht,this.vx=0,this.vz=0,this.cy+=uv*ht,this.syncGrabbedPlush(),this.cy>=zs&&(this.cy=zs,this.phase="returning",this.phaseTimer=0);break}case"returning":{this.phaseTimer+=ht;const l=dr-this.cx,c=ur-this.cz,u=Math.hypot(l,c);u<=.12?(this.cx=dr,this.cz=ur,this.vx=0,this.vz=0,this.releaseGrabbed(!1),this.targetProngAngle=.72,this.phase="opening",this.phaseTimer=0):(this.vx=l/u*hd,this.vz=c/u*hd,this.cx+=this.vx*ht,this.cz+=this.vz*ht,this.syncGrabbedPlush());break}case"opening":{this.phaseTimer+=ht,this.vx=0,this.vz=0,this.targetProngAngle=.72,this.phaseTimer>=.42&&(this.phase="settling",this.phaseTimer=0);break}case"settling":{this.phaseTimer+=ht,this.vx=0,this.vz=0;const l=this.cycleCaught.length>0?.6:1.35;if(this.phaseTimer>=l){const c=[...this.cycleCaught];this.cycleCaught=[],this.superGrip=!1,this.phase="idle",this.phaseTimer=0,e.dropFinished={caughtAny:c.length>0,caughtSpecs:c}}break}}this.prongAngle+=(this.targetProngAngle-this.prongAngle)*.2;const o=(this.vx-n)/ht,r=(this.vz-s)/ht;this.swayVx+=(-o*.022-this.swayX*18-this.swayVx*5.5)*ht,this.swayVz+=(-r*.022-this.swayZ*18-this.swayVz*5.5)*ht,this.swayX=Math.max(-.24,Math.min(.24,this.swayX+this.swayVx*ht)),this.swayZ=Math.max(-.24,Math.min(.24,this.swayZ+this.swayVz*ht)),this.world.step(ht);const a=[];for(const l of this.plushies){const c=l.body.position;!l.caught&&c.x<$t-.08&&c.z>Ut+.08&&c.y<cv?(l.caught=!0,e.caught.push(l.spec),this.cycleCaught.push(l.spec),this.world.removeBody(l.body)):(!l.caught&&c.y<-3&&(l.body.position.set(.5,3,0),l.body.velocity.set(0,0,0)),a.push(l))}return this.plushies=a,this.phase!==t&&(e.phaseChanged=this.phase),e}getSnapshot(){return{phase:this.phase,carriageX:this.cx,carriageY:this.cy,carriageZ:this.cz,swayX:this.swayX,swayZ:this.swayZ,prongAngle:this.prongAngle,superGrip:this.superGrip,aimSpotY:this.computeAimSpotY(),plushies:this.plushies.map(e=>({uid:e.uid,spec:e.spec,x:e.body.position.x,y:e.body.position.y,z:e.body.position.z,qx:e.body.quaternion.x,qy:e.body.quaternion.y,qz:e.body.quaternion.z,qw:e.body.quaternion.w}))}}}const Gl="187",pv=0,fd=1,mv=2,jo=1,Qu=2,Ys=3,Wi=0,en=1,ln=2,gs=0,Zs=1,pd=2,md=3,gd=4,gv=5,cs=100,vv=101,_v=102,xv=103,yv=104,bv=200,wv=201,Sv=202,Mv=203,eh=204,th=205,Ev=206,Tv=207,Av=208,Cv=209,Rv=210,Pv=211,Lv=212,Iv=213,Nv=214,Fa=0,Ua=1,Ba=2,no=3,Oa=4,za=5,Ga=6,Ha=7,nh=0,Dv=1,kv=2,ri=0,ih=1,sh=2,oh=3,Hl=4,rh=5,ah=6,lh=7,ch=300,Ss=301,io=302,Kr=303,Zr=304,Va=1e3,oi=1001,Wa=1002,Ot=1003,Fv=1004,Eo=1005,Qt=1006,jr=1007,bi=1008,cn=1009,dh=1010,uh=1011,so=1012,Vl=1013,Xn=1014,Gn=1015,$n=1016,Wl=1017,ql=1018,Ms=1020,hh=35902,fh=35899,ph=1021,mh=1022,Hn=1023,Ti=1026,wi=1027,gh=1028,Xl=1029,qi=1030,$l=1031,Yl=1033,Jo=33776,Qo=33777,er=33778,tr=33779,qa=35840,Xa=35841,$a=35842,Ya=35843,Ka=36196,Za=37492,ja=37496,Ja=37488,Qa=37489,hr=37490,el=37491,tl=37808,nl=37809,il=37810,sl=37811,ol=37812,rl=37813,al=37814,ll=37815,cl=37816,dl=37817,ul=37818,hl=37819,fl=37820,pl=37821,ml=36492,gl=36494,vl=36495,_l=36283,xl=36284,fr=36285,yl=36286,Uv=3200,bl=0,Bv=1,yi="",an="srgb",pr="srgb-linear",mr="linear",it="srgb",Jr=7680,Ov=519,zv=512,Gv=513,Hv=514,vh=515,Vv=516,Wv=517,_h=518,xh=519,qv=35044,vd="300 es",Cn=2e3,oo=2001;function Xv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $v(){const i=gr("canvas");return i.style.display="block",i}const _d={};function xd(...i){const e="THREE."+i.shift();console.log(e,...i)}function yh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=yh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=yh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vs(...i){const e=i.join(" ");e in _d||(_d[e]=!0,ke(...i))}function Yv(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}const Kv={[Fa]:Fa,[Ba]:Ga,[Oa]:Oa,[no]:za,[Ua]:Ua,[Ga]:Ba,[Ha]:Ha,[za]:no};class $i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qr=Math.PI/180,wl=180/Math.PI;function ho(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Zv(i,e){return(i%e+e)%e}function ea(i,e,t){return(1-t)*i+t*e}function jv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jv(i,e){if(e.constructor===Float32Array)return i;const t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qv(i,e){if(e.constructor===Float32Array)return i;const t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}class Ze{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Cs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=o[r+0],h=o[r+1],p=o[r+2],v=o[r+3];if(f!==v||l!==d||c!==h||u!==p){let g=l*d+c*h+u*p+f*v;g<0&&(d=-d,h=-h,p=-p,v=-v,g=-g);let m=1-a;if(g<.9995){const x=Math.acos(g),T=Math.sin(x);m=Math.sin(m*x)/T,a=Math.sin(a*x)/T,l=l*m+d*a,c=c*m+h*a,u=u*m+p*a,f=f*m+v*a}else{l=l*m+d*a,c=c*m+h*a,u=u*m+p*a,f=f*m+v*a;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=o[r],d=o[r+1],h=o[r+2],p=o[r+3];return e[t]=a*p+u*f+l*h-c*d,e[t+1]=l*p+u*d+c*f-a*h,e[t+2]=c*p+u*h+a*d-l*f,e[t+3]=u*p-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(o/2),d=l(n/2),h=l(s/2),p=l(o/2);switch(r){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(o-c)*h,this._z=(r-s)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(o+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(o-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(r-s)/h,this._x=(o+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-n*c,this._z=o*u+r*c+n*l-s*a,this._w=r*u-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),u=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+l*c+r*f-a*u,this.y=n+l*u+a*c-o*f,this.z=s+l*f+o*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ta.copy(this).projectOnVector(e),this.sub(ta)}reflect(e){return this.sub(ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ta=new X,yd=new Cs;class Oe{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=o,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],v=s[0],g=s[3],m=s[6],x=s[1],T=s[4],y=s[7],b=s[2],S=s[5],_=s[8];return o[0]=r*v+a*x+l*b,o[3]=r*g+a*T+l*S,o[6]=r*m+a*y+l*_,o[1]=c*v+u*x+f*b,o[4]=c*g+u*T+f*S,o[7]=c*m+u*y+f*_,o[2]=d*v+h*x+p*b,o[5]=d*g+h*T+p*S,o[8]=d*m+h*y+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*a*c-n*o*u+n*a*l+s*o*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*r-a*c,d=a*l-u*o,h=c*o-r*l,p=t*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*r)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*o-a*t)*v,e[6]=h*v,e[7]=(n*l-c*t)*v,e[8]=(r*t-n*o)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(na.makeScale(e,t)),this}rotate(e){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(na.makeRotation(-e)),this}translate(e,t){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const na=new Oe,bd=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e_(){const i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===it&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===it&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:it,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const Ke=e_();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ji;class t_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=gr("canvas")),ji.width=e.width,ji.height=e.height;const s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ai(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let n_=0;class Zl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ia(s[r].image)):o.push(ia(s[r]))}else o=ia(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?t_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let i_=0;const sa=new X;class Wt extends $i{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=oi,s=oi,o=Qt,r=bi,a=Hn,l=cn,c=Wt.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=ho(),this.name="",this.source=new Zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sa).x}get height(){return this.source.getSize(sa).y}get depth(){return this.source.getSize(sa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Va:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Va:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=ch;Wt.DEFAULT_ANISOTROPY=1;class gt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,y=(h+1)/2,b=(m+1)/2,S=(u+d)/4,_=(f+v)/4,w=(p+g)/4;return T>y&&T>b?T<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(T),s=S/n,o=_/n):y>b?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=S/s,o=w/s):b<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),n=_/o,s=w/o),this.set(n,s,o,t),this}let x=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s_ extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=new Wt({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends s_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class bh extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class o_ extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ft{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,o,r,a,l,c,u,f,d,h,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,u,f,d,h,p,v,g)}set(e,t,n,s,o,r,a,l,c,u,f,d,h,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),o=1/Ji.setFromMatrixColumn(e,1).length(),r=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const d=r*u,h=r*f,p=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+h*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,p=c*u,v=c*f;t[0]=d+v*a,t[4]=p*a-h,t[8]=r*c,t[1]=r*f,t[5]=r*u,t[9]=-a,t[2]=h*a-p,t[6]=v+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,p=c*u,v=c*f;t[0]=d-v*a,t[4]=-r*f,t[8]=p+h*a,t[1]=h+p*a,t[5]=r*u,t[9]=v-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*u,h=r*f,p=a*u,v=a*f;t[0]=l*u,t[4]=p*c-h,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,h=r*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-d*f,t[8]=p*f+h,t[1]=f,t[5]=r*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+p,t[10]=d-v*f}else if(e.order==="XZY"){const d=r*l,h=r*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+v,t[5]=r*u,t[9]=h*f-p,t[2]=p*f-h,t[6]=a*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r_,e,a_)}lookAt(e,t,n){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),pi.crossVectors(n,sn),pi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),pi.crossVectors(n,sn)),pi.normalize(),To.crossVectors(sn,pi),s[0]=pi.x,s[4]=To.x,s[8]=sn.x,s[1]=pi.y,s[5]=To.y,s[9]=sn.y,s[2]=pi.z,s[6]=To.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],T=n[7],y=n[11],b=n[15],S=s[0],_=s[4],w=s[8],P=s[12],R=s[1],I=s[5],F=s[9],N=s[13],C=s[2],D=s[6],k=s[10],z=s[14],H=s[3],O=s[7],V=s[11],Y=s[15];return o[0]=r*S+a*R+l*C+c*H,o[4]=r*_+a*I+l*D+c*O,o[8]=r*w+a*F+l*k+c*V,o[12]=r*P+a*N+l*z+c*Y,o[1]=u*S+f*R+d*C+h*H,o[5]=u*_+f*I+d*D+h*O,o[9]=u*w+f*F+d*k+h*V,o[13]=u*P+f*N+d*z+h*Y,o[2]=p*S+v*R+g*C+m*H,o[6]=p*_+v*I+g*D+m*O,o[10]=p*w+v*F+g*k+m*V,o[14]=p*P+v*N+g*z+m*Y,o[3]=x*S+T*R+y*C+b*H,o[7]=x*_+T*I+y*D+b*O,o[11]=x*w+T*F+y*k+b*V,o[15]=x*P+T*N+y*z+b*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],p=e[3],v=e[7],g=e[11],m=e[15],x=l*h-c*d,T=a*h-c*f,y=a*d-l*f,b=r*h-c*u,S=r*d-l*u,_=r*f-a*u;return t*(v*x-g*T+m*y)-n*(p*x-g*b+m*S)+s*(p*T-v*b+m*_)-o*(p*y-v*S+g*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[1],r=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-a*c)-n*(o*u-a*l)+s*(o*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],v=e[13],g=e[14],m=e[15],x=t*a-n*r,T=t*l-s*r,y=t*c-o*r,b=n*l-s*a,S=n*c-o*a,_=s*c-o*l,w=u*v-f*p,P=u*g-d*p,R=u*m-h*p,I=f*g-d*v,F=f*m-h*v,N=d*m-h*g,C=x*N-T*F+y*I+b*R-S*P+_*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/C;return e[0]=(a*N-l*F+c*I)*D,e[1]=(s*F-n*N-o*I)*D,e[2]=(v*_-g*S+m*b)*D,e[3]=(d*S-f*_-h*b)*D,e[4]=(l*R-r*N-c*P)*D,e[5]=(t*N-s*R+o*P)*D,e[6]=(g*y-p*_-m*T)*D,e[7]=(u*_-d*y+h*T)*D,e[8]=(r*F-a*R+c*w)*D,e[9]=(n*R-t*F-o*w)*D,e[10]=(p*S-v*y+m*x)*D,e[11]=(f*y-u*S-h*x)*D,e[12]=(a*P-r*I-l*w)*D,e[13]=(t*I-n*P+s*w)*D,e[14]=(v*T-p*b-g*x)*D,e[15]=(u*b-f*T+d*x)*D,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,u=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,u=r+r,f=a+a,d=o*c,h=o*u,p=o*f,v=r*u,g=r*f,m=a*f,x=l*c,T=l*u,y=l*f,b=n.x,S=n.y,_=n.z;return s[0]=(1-(v+m))*b,s[1]=(h+y)*b,s[2]=(p-T)*b,s[3]=0,s[4]=(h-y)*S,s[5]=(1-(d+m))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(p+T)*_,s[9]=(g-x)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let r=Ji.set(s[0],s[1],s[2]).length();const a=Ji.set(s[4],s[5],s[6]).length(),l=Ji.set(s[8],s[9],s[10]).length();o<0&&(r=-r),yn.copy(this);const c=1/r,u=1/a,f=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,t.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,s,o,r,a=Cn,l=!1){const c=this.elements,u=2*o/(t-e),f=2*o/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let p,v;if(l)p=o/(r-o),v=r*o/(r-o);else if(a===Cn)p=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===oo)p=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Cn,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let p,v;if(l)p=1/(r-o),v=r/(r-o);else if(a===Cn)p=-2/(r-o),v=-(r+o)/(r-o);else if(a===oo)p=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ji=new X,yn=new ft,r_=new X(0,0,0),a_=new X(1,1,1),pi=new X,To=new X,sn=new X,Sd=new ft,Md=new Cs;class Ai{constructor(e=0,t=0,n=0,s=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class wh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let l_=0;const Ed=new X,Qi=new Cs,Qn=new ft,Ao=new X,Hs=new X,c_=new X,d_=new Cs,Td=new X(1,0,0),Ad=new X(0,1,0),Cd=new X(0,0,1),Rd={type:"added"},u_={type:"removed"},es={type:"childadded",child:null},oa={type:"childremoved",child:null};class It extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new X,t=new Ai,n=new Cs,s=new X(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Oe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Hs,Ao,this.up):Qn.lookAt(Ao,Hs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Qn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),es.child=e,this.dispatchEvent(es),es.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u_),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,c_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,d_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*s,o[13]+=n-o[1]*t-o[5]*n-o[9]*s,o[14]+=s-o[2]*t-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),f=r(e.shapes),d=r(e.skeletons),h=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}It.DEFAULT_UP=new X(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class On extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const h_={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Co={h:0,s:0,l:0};function aa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Zv(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=aa(r,o,e+1/3),this.g=aa(r,o,e),this.b=aa(r,o,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(o){o!==void 0&&parseFloat(o)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=Sh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Ke.workingToColorSpace(Vt.copy(this),e),Math.round(Ye(Vt.r*255,0,255))*65536+Math.round(Ye(Vt.g*255,0,255))*256+Math.round(Ye(Vt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,s=Vt.g,o=Vt.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const f=r-a;switch(c=u<=.5?f/(r+a):f/(2-r-a),r){case n:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-n)/f+2;break;case o:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=an){Ke.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,s=Vt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Co);const n=ea(mi.h,Co.h,t),s=ea(mi.s,Co.s,t),o=ea(mi.l,Co.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new We;We.NAMES=Sh;class f_ extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bn=new X,ei=new X,la=new X,ti=new X,ts=new X,ns=new X,Pd=new X,ca=new X,da=new X,ua=new X,ha=new gt,fa=new gt,pa=new gt;class En{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){bn.subVectors(s,t),ei.subVectors(n,t),la.subVectors(e,t);const r=bn.dot(bn),a=bn.dot(ei),l=bn.dot(la),c=ei.dot(ei),u=ei.dot(la),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,p=(r*u-a*l)*d;return o.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ti.x),l.addScaledVector(r,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return ha.setScalar(0),fa.setScalar(0),pa.setScalar(0),ha.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ha,o.x),r.addScaledVector(fa,o.y),r.addScaledVector(pa,o.z),r}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),ei.subVectors(e,t),bn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),bn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return En.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;ts.subVectors(s,n),ns.subVectors(o,n),ca.subVectors(e,n);const l=ts.dot(ca),c=ns.dot(ca);if(l<=0&&c<=0)return t.copy(n);da.subVectors(e,s);const u=ts.dot(da),f=ns.dot(da);if(u>=0&&f<=u)return t.copy(s);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(n).addScaledVector(ts,r);ua.subVectors(e,o);const h=ts.dot(ua),p=ns.dot(ua);if(p>=0&&h<=p)return t.copy(o);const v=h*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ns,a);const g=u*p-h*f;if(g<=0&&f-u>=0&&h-p>=0)return Pd.subVectors(o,s),a=(f-u)/(f-u+(h-p)),t.copy(s).addScaledVector(Pd,a);const m=1/(g+v+d);return r=v*m,a=d*m,t.copy(n).addScaledVector(ts,r).addScaledVector(ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fo{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,wn):wn.fromBufferAttribute(o,r),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),Po.subVectors(this.max,Vs),is.subVectors(e.a,Vs),ss.subVectors(e.b,Vs),os.subVectors(e.c,Vs),gi.subVectors(ss,is),vi.subVectors(os,ss),Di.subVectors(is,os);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Di.z,Di.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Di.z,0,-Di.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Di.y,Di.x,0];return!ma(t,is,ss,os,Po)||(t=[1,0,0,0,1,0,0,0,1],!ma(t,is,ss,os,Po))?!1:(Lo.crossVectors(gi,vi),t=[Lo.x,Lo.y,Lo.z],ma(t,is,ss,os,Po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new X,new X,new X,new X,new X,new X,new X,new X],wn=new X,Ro=new fo,is=new X,ss=new X,os=new X,gi=new X,vi=new X,Di=new X,Vs=new X,Po=new X,Lo=new X,ki=new X;function ma(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ki.fromArray(i,o);const a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const yt=new X,Io=new Ze;let p_=0;class Hi extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qv,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qv(e,this.array)}}class Mh extends Hi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Eh extends Hi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends Hi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const m_=new fo,Ws=new X,ga=new X;class Ar{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):m_.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);const t=Ws.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(ga)),this.expandByPoint(Ws.copy(e.center).sub(ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let g_=0;const gn=new ft,va=new It,rs=new X,on=new fo,qs=new fo,Rt=new X;class nn extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xv(e)?Eh:Mh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Oe().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ct(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];on.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(on.min,qs.min),on.expandByPoint(Rt),Rt.addVectors(on.max,qs.max),on.expandByPoint(Rt)):(on.expandByPoint(qs.min),on.expandByPoint(qs.max))}on.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)Rt.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Rt.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(e,c),Rt.add(rs)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Hi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new X,l[P]=new X;const u=new X,f=new X,d=new X,h=new Ze,p=new Ze,v=new Ze,g=new X,m=new X;function x(P,R,I){c[P]=c[R]=c[I]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),h.fromBufferAttribute(o,P),p.fromBufferAttribute(o,R),v.fromBufferAttribute(o,I),f.sub(u),d.sub(u),p.sub(h),v.sub(h);const F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(F),a[P].add(g),a[R].add(g),a[I].add(g),l[P].add(m),l[R].add(m),l[I].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,R=T.length;P<R;++P){const I=T[P],F=I.start,N=I.count;for(let C=F,D=F+N;C<D;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const y=new X,b=new X,S=new X,_=new X;function w(P){S.fromBufferAttribute(s,P),_.copy(S);const R=a[P];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),b.crossVectors(_,R);const F=b.dot(l[P])<0?-1:1;r.setXYZW(P,y.x,y.y,y.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Hi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new X,o=new X,r=new X,a=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let d=0,h=e.count;d<h;d+=3){const p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let m=0;m<u;m++)d[p++]=c[h++]}return new Hi(d,u,f)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const o=e.morphAttributes;for(const c in o){const u=[],f=o[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _a=new X,v_=new X,__=new Oe;class xi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=_a.subVectors(n,t).cross(v_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(_a),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||__.getNormalMatrix(e),s=this.coplanarPoint(_a).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let x_=0;class Rs extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=ho(),this.name="",this.type="Material",this.blending=Zs,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=th,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ov,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ii=new X,xa=new X,No=new X,Do=new X;class Th{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xa.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(xa);const o=e.distanceTo(t)*.5,r=-this.direction.dot(No),a=Do.dot(this.direction),l=-Do.dot(No),c=Do.lengthSq(),u=Math.abs(1-r*r);let f,d,h,p;if(u>0)if(f=r*l-a,d=r*a-l,p=o*u,f>=0)if(d>=-p)if(d<=p){const v=1/u;f*=v,d*=v,h=f*(f+r*d+2*a)+d*(r*f+d+2*l)+c}else d=o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+c;else d=-o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-l),o),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-o,-l),o),h=d*(d+2*l)+c):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-l),o),h=-f*f+d*(d+2*l)+c);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xa).addScaledVector(No,d),h}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(o=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(o=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-r.x,d=e.y-r.y,h=e.z-r.z,p=t.x-r.x,v=t.y-r.y,g=t.z-r.z,m=n.x-r.x,x=n.y-r.y,T=n.z-r.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(u);let _,w,P,R,I,F,N,C,D,k,z,H;if(y>=b&&y>=S?(P=l,F=f,D=p,H=m,l>=0?(_=c,w=u,R=d,I=h,N=v,C=g,k=x,z=T):(_=u,w=c,R=h,I=d,N=g,C=v,k=T,z=x)):b>=S?(P=c,F=d,D=v,H=x,c>=0?(_=u,w=l,R=h,I=f,N=g,C=p,k=T,z=m):(_=l,w=u,R=f,I=h,N=p,C=g,k=m,z=T)):(P=u,F=h,D=g,H=T,u>=0?(_=l,w=c,R=f,I=d,N=p,C=v,k=m,z=x):(_=c,w=l,R=d,I=f,N=v,C=p,k=x,z=m)),P===0)return null;const O=_/P,V=w/P,Y=1/P,J=R-O*F,Le=I-V*F,j=N-O*D,pe=C-V*D,we=k-O*H,Re=z-V*H,_e=we*pe-Re*j,Be=J*Re-Le*we,_t=j*Le-pe*J;if(s){if(_e<0||Be<0||_t<0)return null}else if((_e<0||Be<0||_t<0)&&(_e>0||Be>0||_t>0))return null;const Ne=_e+Be+_t;if(Ne===0)return null;const tt=Y*(_e*F+Be*D+_t*H);return(Ne>0?tt<0:tt>0)?null:this.at(tt/Ne,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ds extends Rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ld=new ft,Fi=new Th,ko=new Ar,Id=new X,Fo=new X,Uo=new X,Bo=new X,ya=new X,Oo=new X,Nd=new X,zo=new X;class De extends It{constructor(e=new nn,t=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Oo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],f=o[l];u!==0&&(ya.fromBufferAttribute(f,e),r?Oo.addScaledVector(ya,u):Oo.addScaledVector(ya.sub(t),u))}t.add(Oo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(o),Fi.copy(e.ray).recast(e.near),!(ko.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(ko,Id)===null||Fi.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Ld.copy(o).invert(),Fi.copy(e.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,d=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],x=Math.max(g.start,h.start),T=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let y=x,b=T;y<b;y+=3){const S=a.getX(y),_=a.getX(y+1),w=a.getX(y+2);s=Go(this,m,e,n,c,u,f,S,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let g=p,m=v;g<m;g+=3){const x=a.getX(g),T=a.getX(g+1),y=a.getX(g+2);s=Go(this,r,e,n,c,u,f,x,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],x=Math.max(g.start,h.start),T=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=x,b=T;y<b;y+=3){const S=y,_=y+1,w=y+2;s=Go(this,m,e,n,c,u,f,S,_,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=p,m=v;g<m;g+=3){const x=g,T=g+1,y=g+2;s=Go(this,r,e,n,c,u,f,x,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function y_(i,e,t,n,s,o,r,a){let l;if(e.side===en?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===Wi,a),l===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:i}}function Go(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,Fo),i.getVertexPosition(l,Uo),i.getVertexPosition(c,Bo);const u=y_(i,e,t,n,Fo,Uo,Bo,Nd);if(u){const f=new X;En.getBarycoord(Nd,Fo,Uo,Bo,f),s&&(u.uv=En.getInterpolatedAttribute(s,a,l,c,f,new Ze)),o&&(u.uv1=En.getInterpolatedAttribute(o,a,l,c,f,new Ze)),r&&(u.normal=En.getInterpolatedAttribute(r,a,l,c,f,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new X,materialIndex:0};En.getNormal(Fo,Uo,Bo,d.normal),u.face=d,u.barycoord=f}return u}class b_ extends Wt{constructor(e=null,t=1,n=1,s,o,r,a,l,c=Ot,u=Ot,f,d){super(null,r,a,l,c,u,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ui=new Ar,w_=new Ze(.5,.5),Ho=new X;class ro{constructor(e=new xi,t=new xi,n=new xi,s=new xi,o=new xi,r=new xi){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],c=o[3],u=o[4],f=o[5],d=o[6],h=o[7],p=o[8],v=o[9],g=o[10],m=o[11],x=o[12],T=o[13],y=o[14],b=o[15];if(s[0].setComponents(c-r,h-u,m-p,b-x).normalize(),s[1].setComponents(c+r,h+u,m+p,b+x).normalize(),s[2].setComponents(c+a,h+f,m+v,b+T).normalize(),s[3].setComponents(c-a,h-f,m-v,b-T).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,h-d,m-g,b-y).normalize();else if(s[4].setComponents(c-l,h-d,m-g,b-y).normalize(),t===Cn)s[5].setComponents(c+l,h+d,m+g,b+y).normalize();else if(t===oo)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);const t=w_.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dd=new ft;class jl{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const o=t[s];Dd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new ro),n[s].setFromProjectionMatrix(Dd,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ro),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new jl().copy(this)}}class Ah extends Rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vr=new X,_r=new X,kd=new ft,Xs=new Th,Vo=new Ar,ba=new X,Fd=new X;class S_ extends It{constructor(e=new nn,t=new Ah){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)vr.fromBufferAttribute(t,s-1),_r.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vr.distanceTo(_r);e.setAttribute("lineDistance",new ct(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=o,e.ray.intersectsSphere(Vo)===!1)return;kd.copy(s).invert(),Xs.copy(e.ray).applyMatrix4(kd);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const h=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=h,g=p-1;v<g;v+=c){const m=u.getX(v),x=u.getX(v+1),T=Wo(this,e,Xs,l,m,x,v);T&&t.push(T)}if(this.isLineLoop){const v=u.getX(p-1),g=u.getX(h),m=Wo(this,e,Xs,l,v,g,p-1);m&&t.push(m)}}else{const h=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let v=h,g=p-1;v<g;v+=c){const m=Wo(this,e,Xs,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=Wo(this,e,Xs,l,p-1,h,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Wo(i,e,t,n,s,o,r){const a=i.geometry.attributes.position;if(vr.fromBufferAttribute(a,s),_r.fromBufferAttribute(a,o),t.distanceSqToSegment(vr,_r,ba,Fd)>n)return;ba.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ba);if(!(c<e.near||c>e.far))return{distance:c,point:Fd.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Ch extends Wt{constructor(e=[],t=Ss,n,s,o,r,a,l,c,u){super(e,t,n,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class M_ extends Wt{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Es extends Wt{constructor(e,t,n=Xn,s,o,r,a=Ot,l=Ot,c,u=Ti,f=1){if(u!==Ti&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,s,o,r,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Rh extends Es{constructor(e,t=Xn,n=Ss,s,o,r=Ot,a=Ot,l,c=Ti){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,o,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ph extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ft extends nn{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],u=[],f=[];let d=0,h=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,o,4),p("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function p(v,g,m,x,T,y,b,S,_,w,P){const R=y/_,I=b/w,F=y/2,N=b/2,C=S/2,D=_+1,k=w+1;let z=0,H=0;const O=new X;for(let V=0;V<k;V++){const Y=V*I-N;for(let J=0;J<D;J++){const Le=J*R-F;O[v]=Le*x,O[g]=Y*T,O[m]=C,c.push(O.x,O.y,O.z),O[v]=0,O[g]=0,O[m]=S>0?1:-1,u.push(O.x,O.y,O.z),f.push(J/_),f.push(1-V/w),z+=1}}for(let V=0;V<w;V++)for(let Y=0;Y<_;Y++){const J=d+Y+D*V,Le=d+Y+D*(V+1),j=d+(Y+1)+D*(V+1),pe=d+(Y+1)+D*V;l.push(J,Le,pe),l.push(Le,j,pe),H+=6}a.addGroup(h,H,P),h+=H,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xr extends nn{constructor(e=1,t=1,n=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:o},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,p=n*2+o,v=s+1,g=new X,m=new X;for(let x=0;x<=p;x++){let T=0,y=0,b=0,S=0;if(x<=n){const P=x/n,R=P*Math.PI/2;y=-u-e*Math.cos(R),b=e*Math.sin(R),S=-e*Math.cos(R),T=P*f}else if(x<=n+o){const P=(x-n)/o;y=-u+P*t,b=e,S=0,T=f+P*d}else{const P=(x-n-o)/n,R=P*Math.PI/2;y=u+e*Math.sin(R),b=e*Math.cos(R),S=e*Math.sin(R),T=f+d+P*f}const _=Math.max(0,Math.min(1,T/h));let w=0;x===0?w=.5/s:x===p&&(w=-.5/s);for(let P=0;P<=s;P++){const R=P/s,I=R*Math.PI*2,F=Math.sin(I),N=Math.cos(I);m.x=-b*N,m.y=y,m.z=b*F,a.push(m.x,m.y,m.z),g.set(-b*N,S,b*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+w,_)}if(x>0){const P=(x-1)*v;for(let R=0;R<s;R++){const I=P+R,F=P+R+1,N=x*v+R,C=x*v+R+1;r.push(I,F,N),r.push(F,C,N)}}}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Sn extends nn{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],f=[],d=[],h=[];let p=0;const v=[],g=n/2;let m=0;x(),r===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(h,2));function x(){const y=new X,b=new X;let S=0;const _=(t-e)/n;for(let w=0;w<=o;w++){const P=[],R=w/o,I=R*(t-e)+e;for(let F=0;F<=s;F++){const N=F/s,C=N*l+a,D=Math.sin(C),k=Math.cos(C);b.x=I*D,b.y=-R*n+g,b.z=I*k,f.push(b.x,b.y,b.z),y.set(D,_,k).normalize(),d.push(y.x,y.y,y.z),h.push(N,1-R),P.push(p++)}v.push(P)}for(let w=0;w<s;w++)for(let P=0;P<o;P++){const R=v[P][w],I=v[P+1][w],F=v[P+1][w+1],N=v[P][w+1];(e>0||P!==0)&&(u.push(R,I,N),S+=3),(t>0||P!==o-1)&&(u.push(I,F,N),S+=3)}c.addGroup(m,S,0),m+=S}function T(y){const b=p,S=new Ze,_=new X;let w=0;const P=y===!0?e:t,R=y===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*R,0),d.push(0,R,0),h.push(.5,.5),p++;const I=p;for(let F=0;F<=s;F++){const C=F/s*l+a,D=Math.cos(C),k=Math.sin(C);_.x=P*k,_.y=g*R,_.z=P*D,f.push(_.x,_.y,_.z),d.push(0,R,0),S.x=D*.5+.5,S.y=k*.5*R+.5,h.push(S.x,S.y),p++}for(let F=0;F<s;F++){const N=b+F,C=I+F;y===!0?u.push(C,C+1,N):u.push(C+1,C,N),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fs extends Sn{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new fs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Si extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,d=t/l,h=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const x=m*d-r;for(let T=0;T<c;T++){const y=T*f-o;p.push(y,-x,0),v.push(0,0,1),g.push(T/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const T=x+c*m,y=x+c*(m+1),b=x+1+c*(m+1),S=x+1+c*m;h.push(T,y,S),h.push(y,b,S)}this.setIndex(h),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.widthSegments,e.heightSegments)}}class yr extends nn{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let f=e;const d=(t-e)/s,h=new X,p=new Ze;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const m=o+g/n*r;h.x=f*Math.cos(m),h.y=f*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}f+=d}for(let v=0;v<s;v++){const g=v*(n+1);for(let m=0;m<n;m++){const x=m+g,T=x,y=x+n+1,b=x+n+2,S=x+1;a.push(T,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Bn extends nn{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const u=[],f=new X,d=new X,h=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],T=m/n,y=r+T*a,b=e*Math.cos(y),S=Math.sqrt(e*e-b*b);let _=0;m===0&&r===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const P=w/t,R=s+P*o;f.x=-S*Math.cos(R),f.y=b,f.z=S*Math.sin(R),p.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(P+_,1-T),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const T=u[m][x+1],y=u[m][x],b=u[m+1][x],S=u[m+1][x+1];(m!==0||r>0)&&h.push(T,y,S),(m!==n-1||l<Math.PI)&&h.push(y,b,S)}this.setIndex(h),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jl extends nn{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],d=new X,h=new X,p=new X;for(let v=0;v<=n;v++){const g=r+v/n*a;for(let m=0;m<=s;m++){const x=m/s*o;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),c.push(h.x,h.y,h.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const m=(s+1)*v+g-1,x=(s+1)*(v-1)+g-1,T=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(m,x,y),l.push(x,T,y)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ts(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Ud(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();e[t][n]=o}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xt(i){const e={};for(let t=0;t<i.length;t++){const n=Ts(i[t]);for(const s in n)e[s]=n[s]}return e}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function E_(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const T_={clone:Ts,merge:Xt};var A_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends Rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=E_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class R_ extends Xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kt extends Rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bd extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class P_ extends Rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class L_ extends Rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ql extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class I_ extends Ql{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const wa=new ft,Od=new X,zd=new X;class Ih{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wa,e.coordinateSystem,e.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const qo=new X,Xo=new Cs,Dn=new X;class Nh extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qo,Xo,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Xo,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qo,Xo,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Xo,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _i=new X,Gd=new Ze,Hd=new Ze;class vn extends Nh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Hd),t.subVectors(Hd,Gd)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class N_ extends Ih{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}}class Vd extends Ql{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new N_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Dh extends Nh{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class D_ extends Ih{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class k_ extends Ql{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new D_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const as=-90,ls=1;class Sl extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(as,ls,e,t);s.layers=this.layers,this.add(s);const o=new vn(as,ls,e,t);o.layers=this.layers,this.add(o);const r=new vn(as,ls,e,t);r.layers=this.layers,this.add(r);const a=new vn(as,ls,e,t);a.layers=this.layers,this.add(a);const l=new vn(as,ls,e,t);l.layers=this.layers,this.add(l);const c=new vn(as,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class F_ extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Wd(i,e,t,n){const s=U_(n);switch(t){case ph:return i*e;case gh:return i*e/s.components*s.byteLength;case Xl:return i*e/s.components*s.byteLength;case qi:return i*e*2/s.components*s.byteLength;case $l:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case Hn:return i*e*4/s.components*s.byteLength;case Yl:return i*e*4/s.components*s.byteLength;case Jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(e,8)/4;case qa:case $a:return Math.max(i,8)*Math.max(e,8)/2;case Ka:case Za:case Ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case hr:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fr:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U_(i){switch(i){case cn:case dh:return{byteLength:1,components:1};case so:case uh:case $n:return{byteLength:2,components:1};case Wl:case ql:return{byteLength:2,components:4};case Xn:case Vl:case Gn:return{byteLength:4,components:1};case hh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gl}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gl);function kh(){let i=null,e=!1,t=null,n=null;function s(o,r){n=i.requestAnimationFrame(s),t(o,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function B_(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){const p=f[d],v=f[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){const v=f[h];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var O_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z_=`#ifdef USE_ALPHAHASH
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
#endif`,G_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q_=`#ifdef USE_AOMAP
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
#endif`,X_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$_=`#ifdef USE_BATCHING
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
#endif`,Y_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J_=`#ifdef USE_IRIDESCENCE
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
#endif`,Q_=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Fx=`uniform sampler2D dfgLUT;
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
}`,Ux=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sy=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const By=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oy=`uniform sampler2D t2D;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform float backgroundBlurriness;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Xy=`#define DISTANCE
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
}`,$y=`#define DISTANCE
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,eb=`#define LAMBERT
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
}`,tb=`#define LAMBERT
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
}`,nb=`#define MATCAP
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
}`,ib=`#define MATCAP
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
}`,sb=`#define NORMAL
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
}`,ob=`#define NORMAL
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
}`,rb=`#define PHONG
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
}`,ab=`#define PHONG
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
}`,lb=`#define STANDARD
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
}`,cb=`#define STANDARD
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
}`,db=`#define TOON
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
}`,ub=`#define TOON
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
}`,hb=`uniform float size;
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
}`,fb=`uniform vec3 diffuse;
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
}`,pb=`#include <common>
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
}`,mb=`uniform vec3 color;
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
}`,gb=`uniform float rotation;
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
}`,vb=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:O_,alphahash_pars_fragment:z_,alphamap_fragment:G_,alphamap_pars_fragment:H_,alphatest_fragment:V_,alphatest_pars_fragment:W_,aomap_fragment:q_,aomap_pars_fragment:X_,batching_pars_vertex:$_,batching_vertex:Y_,begin_vertex:K_,beginnormal_vertex:Z_,bsdfs:j_,iridescence_fragment:J_,bumpmap_pars_fragment:Q_,clipping_planes_fragment:ex,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:ox,color_pars_vertex:rx,color_vertex:ax,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:dx,displacementmap_vertex:ux,emissivemap_fragment:hx,emissivemap_pars_fragment:fx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:vx,envmap_pars_fragment:_x,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Px,envmap_vertex:yx,fog_vertex:bx,fog_pars_vertex:wx,fog_fragment:Sx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Cx,lights_pars_begin:Rx,lights_toon_fragment:Lx,lights_toon_pars_fragment:Ix,lights_phong_fragment:Nx,lights_phong_pars_fragment:Dx,lights_physical_fragment:kx,lights_physical_pars_fragment:Fx,lights_fragment_begin:Ux,lights_fragment_maps:Bx,lights_fragment_end:Ox,lightprobes_pars_fragment:zx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Wx,map_fragment:qx,map_pars_fragment:Xx,map_particle_fragment:$x,map_particle_pars_fragment:Yx,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:jx,morphcolor_vertex:Jx,morphnormal_vertex:Qx,morphtarget_pars_vertex:ey,morphtarget_vertex:ty,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:sy,normal_pars_vertex:oy,normal_vertex:ry,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:dy,iridescence_pars_fragment:uy,opaque_fragment:hy,packing:fy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:vy,roughnessmap_fragment:_y,roughnessmap_pars_fragment:xy,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:by,shadowmap_vertex:wy,shadowmask_pars_fragment:Sy,skinbase_vertex:My,skinning_pars_vertex:Ey,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:Cy,specularmap_pars_fragment:Ry,tonemapping_fragment:Py,tonemapping_pars_fragment:Ly,transmission_fragment:Iy,transmission_pars_fragment:Ny,uv_pars_fragment:Dy,uv_pars_vertex:ky,uv_vertex:Fy,worldpos_vertex:Uy,background_vert:By,background_frag:Oy,backgroundCube_vert:zy,backgroundCube_frag:Gy,cube_vert:Hy,cube_frag:Vy,depth_vert:Wy,depth_frag:qy,distance_vert:Xy,distance_frag:$y,equirect_vert:Yy,equirect_frag:Ky,linedashed_vert:Zy,linedashed_frag:jy,meshbasic_vert:Jy,meshbasic_frag:Qy,meshlambert_vert:eb,meshlambert_frag:tb,meshmatcap_vert:nb,meshmatcap_frag:ib,meshnormal_vert:sb,meshnormal_frag:ob,meshphong_vert:rb,meshphong_frag:ab,meshphysical_vert:lb,meshphysical_frag:cb,meshtoon_vert:db,meshtoon_frag:ub,points_vert:hb,points_frag:fb,shadow_vert:pb,shadow_frag:mb,sprite_vert:gb,sprite_frag:vb},ve={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},zn={basic:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Xt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Xt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Xt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new We(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Xt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Xt([ve.points,ve.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Xt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Xt([ve.common,ve.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Xt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Xt([ve.sprite,ve.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Xt([ve.common,ve.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Xt([ve.lights,ve.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};zn.physical={uniforms:Xt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const $o={r:0,b:0,g:0},_b=new ft,Fh=new Oe;Fh.set(-1,0,0,0,1,0,0,0,1);function xb(i,e,t,n,s,o){const r=new We(0);let a=s===!0?0:1,l,c,u=null,f=0,d=null;function h(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){const y=x.backgroundBlurriness>0;T=e.get(T,y)}return T}function p(x){let T=!1;const y=h(x);y===null?g(r,a):y&&y.isColor&&(g(y,1),T=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,T){const y=h(T);y&&y.isCubeTexture?(c===void 0&&(c=new De(new Ft(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:Ts(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_b.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fh),c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==it,(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new De(new Si(2,2),new Xi({name:"BackgroundMaterial",uniforms:Ts(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,T){x.getRGB($o,Lh(i)),t.buffers.color.setClear($o.r,$o.g,$o.b,T,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,T=1){r.set(x),a=T,g(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(r,a)},render:p,addToRenderList:v,dispose:m}}function yb(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(I,F,N,C,D){let k=!1;const z=f(I,C,N,F);o!==z&&(o=z,c(o.object)),k=h(I,C,N,D),k&&p(I,C,N,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,y(I,F,N,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,F,N,C){const D=C.wireframe===!0;let k=n[F.id];k===void 0&&(k={},n[F.id]=k);const z=I.isInstancedMesh===!0?I.id:0;let H=k[z];H===void 0&&(H={},k[z]=H);let O=H[N.id];O===void 0&&(O={},H[N.id]=O);let V=O[D];return V===void 0&&(V=d(l()),O[D]=V),V}function d(I){const F=[],N=[],C=[];for(let D=0;D<t;D++)F[D]=0,N[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:C,object:I,attributes:{},index:null}}function h(I,F,N,C){const D=o.attributes,k=F.attributes;let z=0;const H=N.getAttributes();for(const O in H)if(H[O].location>=0){const Y=D[O];let J=k[O];if(J===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;z++}return o.attributesNum!==z||o.index!==C}function p(I,F,N,C){const D={},k=F.attributes;let z=0;const H=N.getAttributes();for(const O in H)if(H[O].location>=0){let Y=k[O];Y===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor));const J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),D[O]=J,z++}o.attributes=D,o.attributesNum=z,o.index=C}function v(){const I=o.newAttributes;for(let F=0,N=I.length;F<N;F++)I[F]=0}function g(I){m(I,0)}function m(I,F){const N=o.newAttributes,C=o.enabledAttributes,D=o.attributeDivisors;N[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),D[I]!==F&&(i.vertexAttribDivisor(I,F),D[I]=F)}function x(){const I=o.newAttributes,F=o.enabledAttributes;for(let N=0,C=F.length;N<C;N++)F[N]!==I[N]&&(i.disableVertexAttribArray(N),F[N]=0)}function T(I,F,N,C,D,k,z){z===!0?i.vertexAttribIPointer(I,F,N,D,k):i.vertexAttribPointer(I,F,N,C,D,k)}function y(I,F,N,C){v();const D=C.attributes,k=N.getAttributes(),z=F.defaultAttributeValues;for(const H in k){const O=k[H];if(O.location>=0){let V=D[H];if(V===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){const Y=V.normalized,J=V.itemSize,Le=e.get(V);if(Le===void 0)continue;const j=Le.buffer,pe=Le.type,we=Le.bytesPerElement,Re=pe===i.INT||pe===i.UNSIGNED_INT||V.gpuType===Vl;if(V.isInterleavedBufferAttribute){const _e=V.data,Be=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,_t=V.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ne=0;Ne<O.locationSize;Ne++)m(O.location+Ne,_e.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ne=0;Ne<O.locationSize;Ne++)g(O.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ne=0;Ne<O.locationSize;Ne++)T(O.location+Ne,J/O.locationSize,pe,Y,Be*we,(_t+J/O.locationSize*Ne)*we,Re)}else{if(V.isInstancedBufferAttribute){for(let _e=0;_e<O.locationSize;_e++)m(O.location+_e,V.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let _e=0;_e<O.locationSize;_e++)g(O.location+_e);i.bindBuffer(i.ARRAY_BUFFER,j);for(let _e=0;_e<O.locationSize;_e++)T(O.location+_e,J/O.locationSize,pe,Y,J*we,J/O.locationSize*_e*we,Re)}}else if(z!==void 0){const Y=z[H];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(O.location,Y);break;case 3:i.vertexAttrib3fv(O.location,Y);break;case 4:i.vertexAttrib4fv(O.location,Y);break;default:i.vertexAttrib1fv(O.location,Y)}}}}x()}function b(){P();for(const I in n){const F=n[I];for(const N in F){const C=F[N];for(const D in C){const k=C[D];for(const z in k)u(k[z].object),delete k[z];delete C[D]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;const F=n[I.id];for(const N in F){const C=F[N];for(const D in C){const k=C[D];for(const z in k)u(k[z].object),delete k[z];delete C[D]}}delete n[I.id]}function _(I){for(const F in n){const N=n[F];for(const C in N){const D=N[C];if(D[I.id]===void 0)continue;const k=D[I.id];for(const z in k)u(k[z].object),delete k[z];delete D[I.id]}}}function w(I){for(const F in n){const N=n[F],C=I.isInstancedMesh===!0?I.id:0,D=N[C];if(D!==void 0){for(const k in D){const z=D[k];for(const H in z)u(z[H].object),delete z[H];delete D[k]}delete N[C],Object.keys(N).length===0&&delete n[F]}}}function P(){R(),r=!0,o!==s&&(o=s,c(o.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function bb(i,e,t){let n;function s(l){n=l}function o(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function wb(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==Hn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==cn&&_!==Gn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:y,maxSamples:b,samples:S}}function Sb(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new xi,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||o&&!g)o?u(null):c();else{const x=o?0:n,T=x*4;let y=m.clippingState||null;l.value=y,y=u(p,d,T,h);for(let b=0;b!==T;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,p){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=h+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,y=h;T!==v;++T,y+=4)r.copy(f[T]).applyMatrix4(x,a),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class ec extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ch(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),o=new Xi({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:gs});o.uniforms.tEquirect.value=t;const r=new De(s,o),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=Qt),new Sl(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}const qd=256,Mb=3,Eb=20,Uh=256,Bh=16,Tb=3,Ab=new X,Cb=new We;class br{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sl(1,10,null),this._boxMesh=new De(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){const{size:r=256,position:a=Ab}=o,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Cb));const g=new Sl(n,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qd,jv(e))}_fromTexture(e,t){e.mapping===Ss||e.mapping===io?this._setSize(e.image.length===0?qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Xd(e,!1,!1),n=Math.log2(e)-Mb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=e,o.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ss||e.mapping===io?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rb(),this._integrationMaterial=Pb());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Bh);for(let r=0;r<=n;r++){const a=br.lodToRoughness(r,n);if(r>n-Tb)o.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Uh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Lb());const n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(o,0,n)}}function Xd(i,e,t){return new ec(i,{minFilter:bi,generateMipmaps:e,type:$n,colorSpace:pr,depthBuffer:t})}function po(i,e,t){return new Xi({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:en,blending:gs,depthTest:!1,depthWrite:!1})}function Rb(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uh}u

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
	`)}function Pb(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bh}},`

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
	`)}function Lb(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eb}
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
	`)}function $d(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ib(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?r(d):o(d)}function o(d){if(d&&d.isTexture){const h=d.mapping;if(h===Kr||h===Zr)if(e.has(d)){const p=e.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new ec(p.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,p=h===Kr||h===Zr,v=h===Ss||h===io;if(p||v){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new br(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const x=d.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new br(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,h){return h===Kr?d.mapping=Ss:h===Zr&&(d.mapping=io),d}function l(d){let h=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&h++;return h===p}function c(d){const h=d.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Nb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&vs("WebGLRenderer: "+n+" extension not supported."),s}}}function Db(i,e,t,n){const s={},o=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],r.unregister(p);const v=o.get(p);v&&(e.remove(v),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function u(p){const v=p.attributes;for(const g in v)e.update(v[g],i.ARRAY_BUFFER)}function f(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,T=g.count>=65535?Eh:Mh,y=new T(Math.ceil(x/3)*6,1),b=y.array;if(v!==null){const _=v.array;m=v.version;for(let w=0,P=0;w<x;w+=3){const R=_[w+0],I=_[w+1],F=_[w+2];b[P++]=R,b[P++]=I,b[P++]=I,b[P++]=F,b[P++]=F,b[P++]=R}}else{m=g.version;for(let _=0,w=0;_<x;_+=3){const P=_+0,R=_+1,I=_+2;b[w++]=P,b[w++]=R,b[w++]=R,b[w++]=I,b[w++]=I,b[w++]=P}}y.version=m;const S=o.get(p);S&&e.remove(S),o.set(p,y)}function d(p){const v=o.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return o.get(p)}function h(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function kb(i,e,t){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,o,f*r),t.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,o,f*r,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,h);let v=0;for(let g=0;g<h;g++)v+=d[g];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Fb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:et("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ub(i,e,t){const n=new WeakMap,s=new gt;function o(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let R=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",R)};var h=R;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let b=a.attributes.position.count*y,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const _=new Float32Array(b*S*4*f),w=new bh(_,b,S,f);w.type=Gn,w.needsUpdate=!0;const P=y*4;for(let I=0;I<f;I++){const F=m[I],N=x[I],C=T[I],D=b*S*4*I;for(let k=0;k<F.count;k++){const z=k*P;p===!0&&(s.fromBufferAttribute(F,k),_[D+z+0]=s.x,_[D+z+1]=s.y,_[D+z+2]=s.z,_[D+z+3]=0),v===!0&&(s.fromBufferAttribute(N,k),_[D+z+4]=s.x,_[D+z+5]=s.y,_[D+z+6]=s.z,_[D+z+7]=0),g===!0&&(s.fromBufferAttribute(C,k),_[D+z+8]=s.x,_[D+z+9]=s.y,_[D+z+10]=s.z,_[D+z+11]=C.itemSize===4?s.w:1)}}d={count:f,texture:w,size:new Ze(b,S)},n.set(a,d),a.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function Bb(i,e,t,n,s){let o=new WeakMap;function r(c){const u=s.render.frame,f=c.geometry,d=e.get(c,f);if(o.get(d)!==u&&(e.update(d),o.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;o.get(h)!==u&&(h.update(),o.set(h,u))}return d}function a(){o=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}const Ob={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[Hl]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function zb(i,e,t,n,s,o){const r=new Wn(e,t,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new nn;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));const f=new R_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new De(u,f),h=new Dh(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,x=null,T=[],y=!1;this.setSize=function(b,S){r.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let _=0;_<T.length;_++){const w=T[_];w.setSize&&w.setSize(b,S)}},this.setEffects=function(b){T=b,y=T.length>0&&T[0].isRenderPass===!0;const S=r.width,_=r.height;T.length>0&&a===null&&(a=new Wn(S,_,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(S,_,{type:$n,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&T.some(P=>P.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&c===null&&(c=new Es(S,_),o===!0&&(c.format=wi,c.type=Ms)),r.dispose(),r.depthTexture=w?c:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let P=0;P<T.length;P++){const R=T[P];R.setSize&&R.setSize(S,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,S){if(g||b.toneMapping===ri&&T.length===0)return!1;if(x=S,S!==null){const _=S.width,w=S.height;(r.width!==_||r.height!==w)&&this.setSize(_,w)}return y===!1&&b.setRenderTarget(r),m=b.toneMapping,b.toneMapping=ri,!0},this.hasRenderPass=function(){return y},this.end=function(b,S){b.toneMapping=m,g=!0;let _=r,w=a;for(let P=0;P<T.length;P++){const R=T[P];R.enabled!==!1&&(R.render(b,w,_,S),R.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,f.defines={},Ke.getTransfer(p)===it&&(f.defines.SRGB_TRANSFER="");const P=Ob[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(d,h),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const Oh=new Wt,zh=new Es(1,1),Gh=new Rh(1),Hh=new bh,Vh=new o_,Wh=new Ch,Kd=[],Zd=[],jd=new Float32Array(16),Jd=new Float32Array(9),Qd=new Float32Array(4);function Ps(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=Kd[s];if(o===void 0&&(o=new Float32Array(s),Kd[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cr(i,e){let t=Zd[e];t===void 0&&(t=new Int32Array(e),Zd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function Vb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Wb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function qb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),Et(t,n)}}function Xb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),Et(t,n)}}function $b(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),Et(t,n)}}function Yb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Zb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function jb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Jb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function ew(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function tw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Rr(i){return i.version===0&&(i.compareFunction=xh,i.needsUpdate=!0),i}function nw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=Rr(zh):o=Oh,t.setTexture2D(e||o,s)}function iw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vh,s)}function sw(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rr(Gh):o=Wh,t.setTextureCube(e||o,s)}function ow(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hh,s)}function rw(i){switch(i){case 5126:return Gb;case 35664:return Hb;case 35665:return Vb;case 35666:return Wb;case 35674:return qb;case 35675:return Xb;case 35676:return $b;case 5124:case 35670:return Yb;case 35667:case 35671:return Kb;case 35668:case 35672:return Zb;case 35669:case 35673:return jb;case 5125:return Jb;case 36294:return Qb;case 36295:return ew;case 36296:return tw;case 35678:case 36198:case 36298:case 36306:case 35682:return nw;case 35679:case 36299:case 36307:return iw;case 35680:case 36300:case 36308:case 36293:return sw;case 36289:case 36303:case 36311:case 36292:return ow}}function aw(i,e){i.uniform1fv(this.addr,e)}function lw(i,e){const t=Ps(e,this.size,2);i.uniform2fv(this.addr,t)}function cw(i,e){const t=Ps(e,this.size,3);i.uniform3fv(this.addr,t)}function dw(i,e){const t=Ps(e,this.size,4);i.uniform4fv(this.addr,t)}function uw(i,e){const t=Ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hw(i,e){const t=Ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fw(i,e){const t=Ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pw(i,e){i.uniform1iv(this.addr,e)}function mw(i,e){i.uniform2iv(this.addr,e)}function gw(i,e){i.uniform3iv(this.addr,e)}function vw(i,e){i.uniform4iv(this.addr,e)}function _w(i,e){i.uniform1uiv(this.addr,e)}function xw(i,e){i.uniform2uiv(this.addr,e)}function yw(i,e){i.uniform3uiv(this.addr,e)}function bw(i,e){i.uniform4uiv(this.addr,e)}function ww(i,e,t){const n=this.cache,s=e.length,o=Cr(t,s);Mt(n,o)||(i.uniform1iv(this.addr,o),Et(n,o));let r;this.type===i.SAMPLER_2D_SHADOW?r=Rr(zh):r=Oh;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function Sw(i,e,t){const n=this.cache,s=e.length,o=Cr(t,s);Mt(n,o)||(i.uniform1iv(this.addr,o),Et(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Vh,o[r])}function Mw(i,e,t){const n=this.cache,s=e.length,o=Cr(t,s);Mt(n,o)||(i.uniform1iv(this.addr,o),Et(n,o));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rr(Gh):r=Wh;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||r,o[a])}function Ew(i,e,t){const n=this.cache,s=e.length,o=Cr(t,s);Mt(n,o)||(i.uniform1iv(this.addr,o),Et(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Hh,o[r])}function Tw(i){switch(i){case 5126:return aw;case 35664:return lw;case 35665:return cw;case 35666:return dw;case 35674:return uw;case 35675:return hw;case 35676:return fw;case 5124:case 35670:return pw;case 35667:case 35671:return mw;case 35668:case 35672:return gw;case 35669:case 35673:return vw;case 5125:return _w;case 36294:return xw;case 36295:return yw;case 36296:return bw;case 35678:case 36198:case 36298:case 36306:case 35682:return ww;case 35679:case 36299:case 36307:return Sw;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return Ew}}class Aw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rw(t.type)}}class Cw{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tw(t.type)}}class Rw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const Sa=/(\w+)(\])?(\[|\.)?/g;function eu(i,e){i.seq.push(e),i.map[e.id]=e}function Pw(i,e,t){const n=i.name,s=n.length;for(Sa.lastIndex=0;;){const o=Sa.exec(n),r=Sa.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){eu(t,c===void 0?new Aw(a,i,e):new Cw(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Rw(a),eu(t,f)),t=f}}}class nr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);Pw(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function tu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Lw=37297;let Iw=0;function Nw(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const nu=new Oe;function Dw(i){Ke._getMatrix(nu,Ke.workingColorSpace,i);const e=`mat3( ${nu.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case mr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function iu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+Nw(i.getShaderSource(e),a)}else return o}function kw(i,e){const t=Dw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Fw={[ih]:"Linear",[sh]:"Reinhard",[oh]:"Cineon",[Hl]:"ACESFilmic",[ah]:"AgX",[lh]:"Neutral",[rh]:"Custom"};function Uw(i,e){const t=Fw[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yo=new X;function Bw(){Ke.getLuminanceCoefficients(Yo);const i=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ow(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function zw(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gw(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Ks(i){return i!==""}function su(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Hw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(Hw,Vw)}function Vw(i,e){const t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ml(t)}const Ww=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(i){return i.replace(Ww,qw)}function qw(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function au(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Xw={[jo]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function $w(i){return Xw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Yw={[io]:"ENVMAP_MODE_REFRACTION"};function Kw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zw={[nh]:"ENVMAP_BLENDING_MULTIPLY",[Dv]:"ENVMAP_BLENDING_MIX",[kv]:"ENVMAP_BLENDING_ADD"};function jw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zw[i.combine]||"ENVMAP_BLENDING_NONE"}function Jw(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=$w(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Kw(t),f=jw(t),d=Ow(t),h=zw(o),p=s.createProgram();let v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ks).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ks).join(`
`),g.length>0&&(g+=`
`)):(v=[au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),g=[au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?He.tonemapping_pars_fragment:"",t.toneMapping!==ri?Uw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,kw("linearToOutputTexel",t.outputColorSpace),Bw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),r=Ml(r),r=su(r,t),r=ou(r,t),a=Ml(a),a=su(a,t),a=ou(a,t),r=ru(r),a=ru(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=m+v+r,T=m+g+a,y=tu(s,s.VERTEX_SHADER,x),b=tu(s,s.FRAGMENT_SHADER,T);s.attachShader(p,y),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(b)||"",C=I.trim(),D=F.trim(),k=N.trim();let z=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,b);else{const O=iu(s,y,"vertex"),V=iu(s,b,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+O+`
`+V)}else C!==""?ke("WebGLProgram: Program Info Log:",C):(D===""||k==="")&&(H=!1);H&&(R.diagnostics={runnable:z,programLog:C,vertexShader:{log:D,prefix:v},fragmentShader:{log:k,prefix:g}})}s.deleteShader(y),s.deleteShader(b),_=new nr(s,p),w=Gw(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Lw)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}let Qw=0;class eS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new tS(e),t.set(e,n)),n}}class tS{constructor(e){this.id=Qw++,this.code=e,this.usedTimes=0}}function nS(i){return i===qi||i===hr||i===fr}function iS(i,e,t,n,s,o){const r=new wh,a=new eS,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,P,R,I,F){const N=R.fog,C=I.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||D,k),H=d[_.type];let O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));const V=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=V!==void 0?V.length:0;let J=0;C.morphAttributes.position!==void 0&&(J=1),C.morphAttributes.normal!==void 0&&(J=2),C.morphAttributes.color!==void 0&&(J=3);let Le,j,pe,we;if(H){const ge=zn[H];Le=ge.vertexShader,j=ge.fragmentShader}else{Le=_.vertexShader,j=_.fragmentShader;const ge=a.getVertexShaderStage(_),nt=a.getFragmentShaderStage(_);a.update(_,ge,nt),pe=ge.id,we=nt.id}const Re=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Be=I.isInstancedMesh===!0,_t=I.isBatchedMesh===!0,Ne=!!_.map,tt=!!_.matcap,st=!!z,qe=st&&z.isPMREMTexture===!0,Nt=!!_.aoMap,bt=!!_.lightMap,Yt=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,Pn=!!_.displacementMap,Tt=!!_.emissiveMap,hn=!!_.metalnessMap,fn=!!_.roughnessMap,pn=_.anisotropy>0,G=_.clearcoat>0,mn=_.diffuseRoughness>0,dt=_.dispersion>0,ut=_.retroreflectivity>0,me=_.iridescence>0,wt=_.sheen>0,Ie=_.transmission>0,Fe=pn&&!!_.anisotropyMap,L=G&&!!_.clearcoatMap,M=G&&!!_.clearcoatNormalMap,q=G&&!!_.clearcoatRoughnessMap,ie=mn&&!!_.diffuseRoughnessMap,ne=me&&!!_.iridescenceMap,ae=me&&!!_.iridescenceThicknessMap,he=wt&&!!_.sheenColorMap,Q=wt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,ce=!!_.specularColorMap,U=!!_.specularIntensityMap,te=Ie&&!!_.transmissionMap,Z=Ie&&!!_.thicknessMap,de=!!_.gradientMap,oe=!!_.alphaMap,le=_.alphaTest>0,Ce=!!_.alphaHash,Ge=!!_.extensions;let se=ri;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(se=i.toneMapping);const Pe=qe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ze={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:j,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:_t,batchingColor:_t&&I._colorsTexture!==null,instancing:Be,instancingColor:Be&&I.instanceColor!==null,instancingMorph:Be&&I.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:tt,envMap:st,envMapMode:st&&z.mapping,envMapPMREM:qe,envMapMaxLod:qe?Pe.length-1:null,envMapSize:qe?Pe[0].width:null,aoMap:Nt,lightMap:bt,bumpMap:Yt,normalMap:pt,displacementMap:Pn,emissiveMap:Tt,normalMapObjectSpace:pt&&_.normalMapType===Bv,normalMapTangentSpace:pt&&_.normalMapType===bl,packedNormalMap:pt&&_.normalMapType===bl&&nS(_.normalMap.format),metalnessMap:hn,roughnessMap:fn,anisotropy:pn,anisotropyMap:Fe,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:mn,diffuseRoughnessMap:ie,dispersion:dt,retroreflection:ut,iridescence:me,iridescenceMap:ne,iridescenceThicknessMap:ae,sheen:wt,sheenColorMap:he,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ce,specularIntensityMap:U,transmission:Ie,transmissionMap:te,thicknessMap:Z,gradientMap:de,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:le,alphaHash:Ce,combine:_.combine,mapUv:Ne&&h(_.map.channel),aoMapUv:Nt&&h(_.aoMap.channel),lightMapUv:bt&&h(_.lightMap.channel),bumpMapUv:Yt&&h(_.bumpMap.channel),normalMapUv:pt&&h(_.normalMap.channel),displacementMapUv:Pn&&h(_.displacementMap.channel),emissiveMapUv:Tt&&h(_.emissiveMap.channel),metalnessMapUv:hn&&h(_.metalnessMap.channel),roughnessMapUv:fn&&h(_.roughnessMap.channel),anisotropyMapUv:Fe&&h(_.anisotropyMap.channel),clearcoatMapUv:L&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:he&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(_.sheenRoughnessMap.channel),specularMapUv:ee&&h(_.specularMap.channel),specularColorMapUv:ce&&h(_.specularColorMap.channel),specularIntensityMapUv:U&&h(_.specularIntensityMap.channel),transmissionMapUv:te&&h(_.transmissionMap.channel),thicknessMapUv:Z&&h(_.thicknessMap.channel),alphaMapUv:oe&&h(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(pt||pn),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Ne||oe),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&Ke.getTransfer(_.map.colorSpace)===it,decodeVideoTextureEmissive:Tt&&_.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(_.emissiveMap.colorSpace)===it,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ge&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&_.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function x(_){const w=d[_.type];let P;if(w){const R=zn[w];P=T_.clone(R.uniforms)}else P=_.uniforms;return P}function T(_,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new Jw(i,w,_,s),c.push(P),u.set(w,P)),P}function y(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:T,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function sS(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function oS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cu(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,p,v,g,m){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:h,material:p,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},i[e]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=p,x.materialVariant=r(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=m),e++,x}function l(d,h,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);const T=a(d,h,p,v,g,m);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(d,h,p,v,g,m){const x=a(d,h,p,v,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,h){t.length>1&&t.sort(d||oS),n.length>1&&n.sort(h||lu),s.length>1&&s.sort(h||lu)}function f(){for(let d=e,h=i.length;d<h;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:l,unshift:c,finish:f,sort:u}}function rS(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new cu,i.set(n,[r])):s>=o.length?(r=new cu,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function aS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function lS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let cS=0;function dS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uS(i){const e=new aS,t=lS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);const s=new X,o=new ft,r=new ft;function a(c){let u=0,f=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let h=0,p=0,v=0,g=0,m=0,x=0,T=0,y=0,b=0,S=0,_=0,w=0,P=0,R=0;c.sort(dS);for(let F=0,N=c.length;F<N;F++){const C=c[F],D=C.color,k=C.intensity,z=C.distance;let H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===qi?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=D.r*k,f+=D.g*k,d+=D.b*k;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],k);R++}else if(C.isSunLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,Y=t.get(C);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=H;const J=V.getViewportCount();for(let Le=0;Le<J;Le++)n.sunShadowMatrix[v+Le]=V.getMatrix(Le),n.sunShadowCascade[v+Le]=V._cascadeData[Le];v+=J,p++}n.sun[h]=O,h++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,Y=t.get(C);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=C.shadow.matrix,b++}n.directional[g]=O,g++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(k),O.distance=z,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;const V=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,V.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[x]=V.matrix,C.castShadow){const Y=t.get(C);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=H,_++}x++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(D).multiplyScalar(k),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=O,T++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const V=C.shadow,Y=t.get(C);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=O,m++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(k),O.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[y]=O,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const I=n.hash;(I.sunLength!==h||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==T||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==R)&&(n.sun.length=h,n.directional.length=g,n.spot.length=x,n.rectArea.length=T,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,I.sunLength=h,I.directionalLength=g,I.pointLength=m,I.spotLength=x,I.rectAreaLength=T,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=R,n.version=cS++)}function l(c,u){let f=0,d=0,h=0,p=0,v=0,g=0;const m=u.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){const y=c[x];if(y.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),f++}else if(y.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(y.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),r.identity(),o.copy(y.matrixWorld),o.premultiply(m),r.extractRotation(o),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function du(i){const e=new uS(i),t=[],n=[],s=[];function o(f){u.camera=f,t.length=0,n.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function hS(i){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new du(i),e.set(s,[a])):o>=r.length?(a=new du(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const fS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pS=`uniform sampler2D shadow_pass;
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
}`,mS=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],gS=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],uu=new ft,$s=new X,Ma=new X;function vS(i,e,t){let n=new ro;const s=new Ze,o=new Ze,r=new gt,a=new P_,l=new L_,c={},u=t.maxTextureSize,f={[Wi]:en,[en]:Wi,[ln]:ln},d=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:fS,fragmentShader:pS}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const p=new nn;p.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new De(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let m=this.type;this.render=function(S,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Qu&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(gs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=m!==this.type;N&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=S.length;C<D;C++){const k=S[C],z=k.shadow;if(z===void 0){ke("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const H=z.getFrameExtents();s.multiply(H),o.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/H.x),s.x=o.x*H.x,z.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/H.y),s.y=o.y*H.y,z.mapSize.y=o.y));const O=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ys){if(k.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Wn(s.x,s.y,{format:qi,type:$n,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new Es(s.x,s.y,Gn),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Ti,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ot,z.map.depthTexture.magFilter=Ot}else k.isPointLight?(z.map=new ec(s.x),z.map.depthTexture=new Rh(s.x,Xn)):(z.map=new Wn(s.x,s.y),z.map.depthTexture=new Es(s.x,s.y,Xn)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Ti,this.type===jo?(z.map.depthTexture.compareFunction=O?_h:vh,z.map.depthTexture.minFilter=Qt,z.map.depthTexture.magFilter=Qt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ot,z.map.depthTexture.magFilter=Ot);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const V=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,w);const Y=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let J=0;J<V;J++){const Le=z.getCamera(J);if(k.isPointLight){const j=z.camera,pe=z.matrix,we=k.distance||j.far;we!==j.far&&(j.far=we,j.updateProjectionMatrix()),$s.setFromMatrixPosition(k.matrixWorld),j.position.copy($s),Ma.copy(j.position),Ma.add(mS[J]),j.up.copy(gS[J]),j.lookAt(Ma),j.updateMatrixWorld(),pe.makeTranslation(-$s.x,-$s.y,-$s.z),uu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(uu,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,J),i.clear();else{J===0&&(i.setRenderTarget(z.map),i.clear());const j=z.getViewport(J);r.set(o.x*j.x,o.y*j.y,o.x*j.z,o.y*j.w),F.viewport(r)}n=z.getFrustum(J),y(_,w,Le,k,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Ys&&x(z,w),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,I)};function x(S,_){const w=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new Wn(s.x,s.y,{format:qi,type:$n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,w,d,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,w,h,v,null)}function T(S,_,w,P){let R=null;const I=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=R.uuid,N=_.uuid;let C=c[F];C===void 0&&(C={},c[F]=C);let D=C[N];D===void 0&&(D=R.clone(),C[N]=D,_.addEventListener("dispose",b)),R=D}if(R.visible=_.visible,R.wireframe=_.wireframe,P===Ys?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=i.properties.get(R);F.light=w}return R}function y(S,_,w,P,R,I){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ys)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const C=e.update(S),D=S.material;if(Array.isArray(D)){const k=C.groups;for(let z=0,H=k.length;z<H;z++){const O=k[z],V=D[O.materialIndex];if(V&&V.visible){const Y=T(S,V,P,I);S.onBeforeShadow(i,S,_,w,C,Y,O),i.renderBufferDirect(w,null,C,Y,S,O),S.onAfterShadow(i,S,_,w,C,Y,O)}}}else if(D.visible){const k=T(S,D,P,I);S.onBeforeShadow(i,S,_,w,C,k,null),i.renderBufferDirect(w,null,C,k,S,null),S.onAfterShadow(i,S,_,w,C,k,null)}}const N=S.children;for(let C=0,D=N.length;C<D;C++)y(N[C],_,w,P,R,I)}function b(S){S.target.removeEventListener("dispose",b);for(const w in c){const P=c[w],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function _S(i,e){function t(){let U=!1;const te=new gt;let Z=null;const de=new gt(0,0,0,0);return{setMask:function(oe){Z!==oe&&!U&&(i.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){U=oe},setClear:function(oe,le,Ce,Ge,se){se===!0&&(oe*=Ge,le*=Ge,Ce*=Ge),te.set(oe,le,Ce,Ge),de.equals(te)===!1&&(i.clearColor(oe,le,Ce,Ge),de.copy(te))},reset:function(){U=!1,Z=null,de.set(-1,0,0,0)}}}function n(){let U=!1,te=!1,Z=null,de=null,oe=null;return{setReversed:function(le){if(te!==le){const Ce=e.get("EXT_clip_control");le?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),te=le;const Ge=oe;oe=null,this.setClear(Ge)}},getReversed:function(){return te},setTest:function(le){le?_e(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(le){Z!==le&&!U&&(i.depthMask(le),Z=le)},setFunc:function(le){if(te&&(le=Kv[le]),de!==le){switch(le){case Fa:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case no:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=le}},setLocked:function(le){U=le},setClear:function(le){oe!==le&&(oe=le,te&&(le=1-le),i.clearDepth(le))},reset:function(){U=!1,Z=null,de=null,oe=null,te=!1}}}function s(){let U=!1,te=null,Z=null,de=null,oe=null,le=null,Ce=null,Ge=null,se=null;return{setTest:function(Pe){U||(Pe?_e(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Pe){te!==Pe&&!U&&(i.stencilMask(Pe),te=Pe)},setFunc:function(Pe,ze,ge){(Z!==Pe||de!==ze||oe!==ge)&&(i.stencilFunc(Pe,ze,ge),Z=Pe,de=ze,oe=ge)},setOp:function(Pe,ze,ge){(le!==Pe||Ce!==ze||Ge!==ge)&&(i.stencilOp(Pe,ze,ge),le=Pe,Ce=ze,Ge=ge)},setLocked:function(Pe){U=Pe},setClear:function(Pe){se!==Pe&&(i.clearStencil(Pe),se=Pe)},reset:function(){U=!1,te=null,Z=null,de=null,oe=null,le=null,Ce=null,Ge=null,se=null}}}const o=new t,r=new n,a=new s;let l={};const c=new WeakMap;let u={},f={},d={},h=new WeakMap,p=[],v=null,g=!1,m=null,x=null,T=null,y=null,b=null,S=null,_=null,w=new We(0,0,0),P=0,R=!1,I=null,F=null,N=null,C=null,D=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=H>=2);let V=null,Y={};const J=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),j=new gt().fromArray(J),pe=new gt().fromArray(Le);function we(U,te,Z,de){const oe=new Uint8Array(4),le=i.createTexture();i.bindTexture(U,le),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<Z;Ce++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(te+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return le}const Re={};Re[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),r.setFunc(no),Yt(!1),pt(fd),_e(i.CULL_FACE),Nt(gs);function _e(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Be(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function _t(U,te){return d[U]!==te?(i.bindFramebuffer(U,te),d[U]=te,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ne(U,te){let Z=p,de=!1;if(U){Z=h.get(te),Z===void 0&&(Z=[],h.set(te,Z));const oe=U.textures;if(Z.length!==oe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Ce=oe.length;le<Ce;le++)Z[le]=i.COLOR_ATTACHMENT0+le;Z.length=oe.length,de=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,de=!0);de&&i.drawBuffers(Z)}function tt(U){return v!==U?(i.useProgram(U),v=U,!0):!1}const st={[cs]:i.FUNC_ADD,[vv]:i.FUNC_SUBTRACT,[_v]:i.FUNC_REVERSE_SUBTRACT};st[xv]=i.MIN,st[yv]=i.MAX;const qe={[bv]:i.ZERO,[wv]:i.ONE,[Sv]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[Rv]:i.SRC_ALPHA_SATURATE,[Av]:i.DST_COLOR,[Ev]:i.DST_ALPHA,[Mv]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[Cv]:i.ONE_MINUS_DST_COLOR,[Tv]:i.ONE_MINUS_DST_ALPHA,[Pv]:i.CONSTANT_COLOR,[Lv]:i.ONE_MINUS_CONSTANT_COLOR,[Iv]:i.CONSTANT_ALPHA,[Nv]:i.ONE_MINUS_CONSTANT_ALPHA};function Nt(U,te,Z,de,oe,le,Ce,Ge,se,Pe){if(U===gs){g===!0&&(Be(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),U!==gv){if(U!==m||Pe!==R){if((x!==cs||b!==cs)&&(i.blendEquation(i.FUNC_ADD),x=cs,b=cs),Pe)switch(U){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pd:i.blendFunc(i.ONE,i.ONE);break;case md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",U);break}else switch(U){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case md:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gd:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",U);break}T=null,y=null,S=null,_=null,w.set(0,0,0),P=0,m=U,R=Pe}return}oe=oe||te,le=le||Z,Ce=Ce||de,(te!==x||oe!==b)&&(i.blendEquationSeparate(st[te],st[oe]),x=te,b=oe),(Z!==T||de!==y||le!==S||Ce!==_)&&(i.blendFuncSeparate(qe[Z],qe[de],qe[le],qe[Ce]),T=Z,y=de,S=le,_=Ce),(Ge.equals(w)===!1||se!==P)&&(i.blendColor(Ge.r,Ge.g,Ge.b,se),w.copy(Ge),P=se),m=U,R=!1}function bt(U,te){U.side===ln?Be(i.CULL_FACE):_e(i.CULL_FACE);let Z=U.side===en;te&&(Z=!Z),Yt(Z),U.blending===Zs&&U.transparent===!1?Nt(gs):Nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);const de=U.stencilWrite;a.setTest(de),de&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function pt(U){U!==pv?(_e(i.CULL_FACE),U!==F&&(U===fd?i.cullFace(i.BACK):U===mv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),F=U}function Pn(U){U!==N&&(z&&i.lineWidth(U),N=U)}function Tt(U,te,Z){U?(_e(i.POLYGON_OFFSET_FILL),(C!==te||D!==Z)&&(C=te,D=Z,r.getReversed()&&(te=-te,Z=-Z),i.polygonOffset(te,Z))):Be(i.POLYGON_OFFSET_FILL)}function hn(U){U?_e(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function fn(U){U===void 0&&(U=i.TEXTURE0+k-1),V!==U&&(i.activeTexture(U),V=U)}function pn(U,te,Z){Z===void 0&&(V===null?Z=i.TEXTURE0+k-1:Z=V);let de=Y[Z];de===void 0&&(de={type:void 0,texture:void 0},Y[Z]=de),(de.type!==U||de.texture!==te)&&(V!==Z&&(i.activeTexture(Z),V=Z),i.bindTexture(U,te||Re[U]),de.type=U,de.texture=te)}function G(){const U=Y[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function mn(){try{i.compressedTexImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function ut(){try{i.texSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function me(){try{i.texSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function Fe(){try{i.texStorage2D(...arguments)}catch(U){et("WebGLState:",U)}}function L(){try{i.texStorage3D(...arguments)}catch(U){et("WebGLState:",U)}}function M(){try{i.texImage2D(...arguments)}catch(U){et("WebGLState:",U)}}function q(){try{i.texImage3D(...arguments)}catch(U){et("WebGLState:",U)}}function ie(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function ne(U,te){f[U]!==te&&(i.pixelStorei(U,te),f[U]=te)}function ae(U){j.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function he(U){pe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),pe.copy(U))}function Q(U,te){let Z=c.get(te);Z===void 0&&(Z=new WeakMap,c.set(te,Z));let de=Z.get(U);de===void 0&&(de=i.getUniformBlockIndex(te,U.name),i.uniformBlockBinding(te,de,de),Z.set(U,de))}function ee(U,te,Z){const oe=c.get(te).get(U);l[oe]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,Z),l[oe]=Z)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},V=null,Y={},d={},l={},h=new WeakMap,p=[],v=null,g=!1,m=null,x=null,T=null,y=null,b=null,S=null,_=null,w=new We(0,0,0),P=0,R=!1,I=null,F=null,N=null,C=null,D=null,j.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:_e,disable:Be,bindFramebuffer:_t,drawBuffers:Ne,useProgram:tt,setBlending:Nt,setMaterial:bt,setFlipSided:Yt,setCullFace:pt,setLineWidth:Pn,setPolygonOffset:Tt,setScissorTest:hn,activeTexture:fn,bindTexture:pn,unbindTexture:G,compressedTexImage2D:mn,compressedTexImage3D:dt,texImage2D:M,texImage3D:q,pixelStorei:ne,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Fe,texStorage3D:L,texSubImage2D:ut,texSubImage3D:me,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ie,scissor:ae,viewport:he,reset:ce}}function xS(i,e,t,n,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,f=new Set;let d;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,M){return g?new OffscreenCanvas(L,M):gr("canvas")}function x(L,M,q){let ie=1;const ne=Fe(L);if((ne.width>q||ne.height>q)&&(ie=q/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ae=Math.floor(ie*ne.width),he=Math.floor(ie*ne.height);d===void 0&&(d=m(ae,he));const Q=M?m(ae,he):d;return Q.width=ae,Q.height=he,Q.getContext("2d").drawImage(L,0,0,ae,he),ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ae+"x"+he+")."),Q}else return"data"in L&&ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function T(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,M,q,ie,ne,ae=!1){if(L!==null){if(i[L]!==void 0)return i[L];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let he;ie&&(he=e.get("EXT_texture_norm16"),he||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8),q===i.UNSIGNED_SHORT&&he&&(Q=he.R16_EXT),q===i.SHORT&&he&&(Q=he.R16_SNORM_EXT)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),M===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8),q===i.UNSIGNED_SHORT&&he&&(Q=he.RG16_EXT),q===i.SHORT&&he&&(Q=he.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&(q===i.UNSIGNED_SHORT&&he&&(Q=he.RGB16_EXT),q===i.SHORT&&he&&(Q=he.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),M===i.RGBA){const ee=ae?mr:Ke.getTransfer(ne);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=ee===it?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&he&&(Q=he.RGBA16_EXT),q===i.SHORT&&he&&(Q=he.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(L,M){let q;return L?M===null||M===Xn||M===Ms?q=i.DEPTH24_STENCIL8:M===Gn?q=i.DEPTH32F_STENCIL8:M===so&&(q=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xn||M===Ms?q=i.DEPTH_COMPONENT24:M===Gn?q=i.DEPTH_COMPONENT32F:M===so&&(q=i.DEPTH_COMPONENT16),q}function w(L,M){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ot&&L.minFilter!==Qt?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function P(L){const M=new WeakRef(L);n.get(L).__ref=M,p.add(M),v.register(L,M,M)}function R(L){const M=n.get(L).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function I(L){N(L.target)}function F(L){C(L.target)}function N(L){L.removeEventListener("dispose",I),R(L),k(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function C(L){L.removeEventListener("dispose",F),R(L),H(L)}function D(){for(const L of p){const M=L.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):N(M))}p.clear(),f.clear()}function k(L){const M=n.get(L);if(M.__webglInit===void 0)return;const q=L.source,ie=h.get(q);if(ie){const ne=ie[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(L),Object.keys(ie).length===0&&h.delete(q)}n.remove(L)}function z(L){const M=n.get(L);i.deleteTexture(M.__webglTexture);const q=L.source,ie=h.get(q);delete ie[M.__cacheKey],r.memory.textures--}function H(L){const M=n.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();const q=L.depthTexture;if(q&&q.renderTarget===L&&N(q),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let ae=0;ae<M.__webglFramebuffer[ne].length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[ne][ae]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ie=L.textures;for(let ne=0,ae=ie.length;ne<ae;ne++){const he=n.get(ie[ne]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),r.memory.textures--),n.remove(ie[ne])}n.remove(L)}let O=0;function V(){O=0}function Y(){return O}function J(L){O=L}function Le(){const L=O;return L>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function j(L){const M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function pe(L,M){const q=n.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){const ie=L.image;if(ie===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(q,L,M);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function we(L,M){const q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){bt(q,L,M);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function Re(L,M){const q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){bt(q,L,M);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function _e(L,M){const q=n.get(L);if(L.version>0&&q.__version!==L.version){Yt(q,L,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}const Be={[Va]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},_t={[Ot]:i.NEAREST,[Fv]:i.NEAREST_MIPMAP_NEAREST,[Eo]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ne={[zv]:i.NEVER,[xh]:i.ALWAYS,[Gv]:i.LESS,[vh]:i.LEQUAL,[Hv]:i.EQUAL,[_h]:i.GEQUAL,[Vv]:i.GREATER,[Wv]:i.NOTEQUAL};function tt(L,M){if(M.type===Gn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Qt||M.magFilter===jr||M.magFilter===Eo||M.magFilter===bi||M.minFilter===Qt||M.minFilter===jr||M.minFilter===Eo||M.minFilter===bi)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Be[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Be[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Be[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,_t[M.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,_t[M.minFilter]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ot||M.minFilter!==Eo&&M.minFilter!==bi||M.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function st(L,M){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",I),P(M));const ie=M.source;let ne=h.get(ie);ne===void 0&&(ne={},h.set(ie,ne));const ae=j(M);if(ae!==L.__cacheKey){ne[ae]===void 0&&(ne[ae]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,q=!0),ne[ae].usedTimes++;const he=ne[L.__cacheKey];he!==void 0&&(ne[L.__cacheKey].usedTimes--,he.usedTimes===0&&z(M)),L.__cacheKey=ae,L.__webglTexture=ne[ae].texture}return q}function qe(L,M,q){return Math.floor(Math.floor(L/q)/M)}function Nt(L,M,q,ie){const ae=L.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,ie,M.data);else{ae.sort((U,te)=>U.start-te.start);let he=0;for(let U=1;U<ae.length;U++){const te=ae[he],Z=ae[U],de=te.start+te.count,oe=qe(Z.start,M.width,4),le=qe(te.start,M.width,4);Z.start<=de+1&&oe===le&&qe(Z.start+Z.count-1,M.width,4)===oe?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++he,ae[he]=Z)}ae.length=he+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let U=0,te=ae.length;U<te;U++){const Z=ae[U],de=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),le=de%M.width,Ce=Math.floor(de/M.width),Ge=oe,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,le,Ce,Ge,se,q,ie,M.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function bt(L,M,q){let ie=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=i.TEXTURE_3D);const ne=st(L,M),ae=M.source;t.bindTexture(ie,L.__webglTexture,i.TEXTURE0+q);const he=n.get(ae);if(ae.version!==he.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const se=Ke.getPrimaries(Ke.workingColorSpace),Pe=M.colorSpace===yi?null:Ke.getPrimaries(M.colorSpace),ze=M.colorSpace===yi||se===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=x(M.image,!1,s.maxTextureSize);ee=Ie(M,ee);const ce=o.convert(M.format,M.colorSpace),U=o.convert(M.type);let te=S(M.internalFormat,ce,U,M.normalized,M.colorSpace,M.isVideoTexture);tt(ie,M);let Z;const de=M.mipmaps,oe=M.isVideoTexture!==!0,le=he.__version===void 0||ne===!0,Ce=ae.dataReady,Ge=w(M,ee);if(M.isDepthTexture)te=_(M.format===wi,M.type),le&&(oe?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ce,U,null));else if(M.isDataTexture)if(de.length>0){oe&&le&&t.texStorage2D(i.TEXTURE_2D,Ge,te,de[0].width,de[0].height);for(let se=0,Pe=de.length;se<Pe;se++)Z=de[se],oe?Ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ce,U,Z.data):t.texImage2D(i.TEXTURE_2D,se,te,Z.width,Z.height,0,ce,U,Z.data);M.generateMipmaps=!1}else oe?(le&&t.texStorage2D(i.TEXTURE_2D,Ge,te,ee.width,ee.height),Ce&&Nt(M,ee,ce,U)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,ce,U,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,te,de[0].width,de[0].height,ee.depth);for(let se=0,Pe=de.length;se<Pe;se++)if(Z=de[se],M.format!==Hn)if(ce!==null)if(oe){if(Ce)if(M.layerUpdates.size>0){const ze=Wd(Z.width,Z.height,M.format,M.type);for(const ge of M.layerUpdates){const nt=Z.data.subarray(ge*ze/Z.data.BYTES_PER_ELEMENT,(ge+1)*ze/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ge,Z.width,Z.height,1,ce,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,ee.depth,ce,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,te,Z.width,Z.height,ee.depth,0,Z.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,ee.depth,ce,U,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,te,Z.width,Z.height,ee.depth,0,ce,U,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{oe&&le&&t.texStorage2D(i.TEXTURE_2D,Ge,te,de[0].width,de[0].height);for(let se=0,Pe=de.length;se<Pe;se++)Z=de[se],M.format!==Hn?ce!==null?oe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ce,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,se,te,Z.width,Z.height,0,Z.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ce,U,Z.data):t.texImage2D(i.TEXTURE_2D,se,te,Z.width,Z.height,0,ce,U,Z.data)}else if(M.isDataArrayTexture)if(oe){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,te,ee.width,ee.height,ee.depth),Ce)if(M.layerUpdates.size>0){const se=Wd(ee.width,ee.height,M.format,M.type);for(const Pe of M.layerUpdates){const ze=ee.data.subarray(Pe*se/ee.data.BYTES_PER_ELEMENT,(Pe+1)*se/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,ee.width,ee.height,1,ce,U,ze)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,U,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ce,U,ee.data);else if(M.isData3DTexture)oe?(le&&t.texStorage3D(i.TEXTURE_3D,Ge,te,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,U,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ce,U,ee.data);else if(M.isFramebufferTexture){if(le)if(oe)t.texStorage2D(i.TEXTURE_2D,Ge,te,ee.width,ee.height);else{let se=ee.width,Pe=ee.height;for(let ze=0;ze<Ge;ze++)t.texImage2D(i.TEXTURE_2D,ze,te,se,Pe,0,ce,U,null),se>>=1,Pe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),ee.parentNode!==se){se.appendChild(ee),f.add(M),se.onpaint=Pe=>{const ze=Pe.changedElements;for(const ge of f)ze.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const ze=i.RGBA,ge=i.RGBA,nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ze,ge,nt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(oe&&le){const se=Fe(de[0]);t.texStorage2D(i.TEXTURE_2D,Ge,te,se.width,se.height)}for(let se=0,Pe=de.length;se<Pe;se++)Z=de[se],oe?Ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,U,Z):t.texImage2D(i.TEXTURE_2D,se,te,ce,U,Z);M.generateMipmaps=!1}else if(oe){if(le){const se=Fe(ee);t.texStorage2D(i.TEXTURE_2D,Ge,te,se.width,se.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,U,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,ce,U,ee);T(M)&&M.mipmapsAutoUpdate===!0&&y(ie),he.__version=ae.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Yt(L,M,q){if(M.image.length!==6)return;const ie=st(L,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);const ae=n.get(ne);if(ne.version!==ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);const he=Ke.getPrimaries(Ke.workingColorSpace),Q=M.colorSpace===yi?null:Ke.getPrimaries(M.colorSpace),ee=M.colorSpace===yi||he===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ce=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,te=[];for(let ge=0;ge<6;ge++)!ce&&!U?te[ge]=x(M.image[ge],!0,s.maxCubemapSize):te[ge]=U?M.image[ge].image:M.image[ge],te[ge]=Ie(M,te[ge]);const Z=te[0],de=o.convert(M.format,M.colorSpace),oe=o.convert(M.type);let le=S(M.internalFormat,de,oe,M.normalized,M.colorSpace);const Ce=M.isVideoTexture!==!0,Ge=ae.__version===void 0||ie===!0,se=ne.dataReady;let Pe=w(M,Z);tt(i.TEXTURE_CUBE_MAP,M);let ze;if(M.isDepthTexture){if(le=_(M.format===wi,M.type),Ge)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,Z.width,Z.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,Z.width,Z.height,0,de,oe,null)}else if(ce){Ce&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,le,Z.width,Z.height);for(let ge=0;ge<6;ge++){ze=te[ge].mipmaps;for(let nt=0;nt<ze.length;nt++){const At=ze[nt];M.format!==Hn?de!==null?Ce?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,nt,0,0,At.width,At.height,de,At.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,nt,le,At.width,At.height,0,At.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,nt,0,0,At.width,At.height,de,oe,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,nt,le,At.width,At.height,0,de,oe,At.data)}}}else{if(ze=M.mipmaps,Ce&&Ge){ze.length>0&&Pe++;const ge=Fe(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,le,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(U){Ce?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te[ge].width,te[ge].height,de,oe,te[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,te[ge].width,te[ge].height,0,de,oe,te[ge].data);for(let nt=0;nt<ze.length;nt++){const ui=ze[nt].image[ge].image;Ce?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,nt+1,0,0,ui.width,ui.height,de,oe,ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,nt+1,le,ui.width,ui.height,0,de,oe,ui.data)}}else{Ce?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,de,oe,te[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,le,de,oe,te[ge]);for(let nt=0;nt<ze.length;nt++){const At=ze[nt];Ce?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,nt+1,0,0,de,oe,At.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,nt+1,le,de,oe,At.image[ge])}}}T(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ae.__version=ne.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function pt(L,M,q,ie,ne,ae){const he=o.convert(q.format,q.colorSpace),Q=o.convert(q.type),ee=S(q.internalFormat,he,Q,q.normalized,q.colorSpace),ce=n.get(M),U=n.get(q);if(U.__renderTarget=M,!ce.__hasExternalTextures){const te=Math.max(1,M.width>>ae),Z=Math.max(1,M.height>>ae);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ae,ee,te,Z,M.depth,0,he,Q,null):t.texImage2D(ne,ae,ee,te,Z,0,he,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ne,U.__webglTexture,0,ut(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ne,U.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(L,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){const ie=M.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,ae=_(M.stencilBuffer,ne),he=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(M),ae,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(M),ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,L)}else{const ie=M.textures;for(let ne=0;ne<ie.length;ne++){const ae=ie[ne],he=o.convert(ae.format,ae.colorSpace),Q=o.convert(ae.type),ee=S(ae.internalFormat,he,Q,ae.normalized,ae.colorSpace);me(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(M),ee,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(M),ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(L,M,q){const ie=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(M.depthTexture);ne.__renderTarget=M;const ae=ie?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||ae.width!==M.width||ae.height!==M.height)&&(ae.width=M.width,ae.height=M.height,M.depthTexture.needsUpdate=!0),ie?_e(M.depthTexture,0):pe(M.depthTexture,0);const he=ne.__webglTexture,Q=ut(M),ee=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ce=M.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ti)me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ee,he,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ce,ee,he,0);else if(M.depthTexture.format===wi)me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ee,he,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ce,ee,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(L){const M=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){const ie=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){const ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=ie}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let ie=0;ie<6;ie++)Tt(M.__webglFramebuffer[ie],L,ie);else L.texture.mipmaps.length>0?Tt(M.__webglFramebuffer[0],L,0):Tt(M.__webglFramebuffer,L,0);else if(q){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=i.createRenderbuffer(),Pn(M.__webglDepthbuffer[ie],L,!1);else{const ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ae)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Pn(M.__webglDepthbuffer,L,!1);else{const ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(L,M,q){const ie=n.get(L);M!==void 0&&pt(ie.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&hn(L)}function pn(L){const M=L.texture,q=n.get(L),ie=n.get(M);L.addEventListener("dispose",F),P(L);const ne=L.textures,ae=L.isWebGLCubeRenderTarget===!0,he=ne.length>1;if(he||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=M.version,r.memory.textures++),ae){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let ee=0;ee<M.mipmaps.length;ee++)q.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else q.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)q.__webglFramebuffer[Q]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(he)for(let Q=0,ee=ne.length;Q<ee;Q++){const ce=n.get(ne[Q]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&me(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const ee=ne[Q];q.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);const ce=o.convert(ee.format,ee.colorSpace),U=o.convert(ee.type),te=S(ee.internalFormat,ce,U,ee.normalized,ee.colorSpace,L.isXRRenderTarget===!0),Z=ut(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,te,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Pn(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),tt(i.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)pt(q.__webglFramebuffer[Q][ee],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else pt(q.__webglFramebuffer[Q],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Q=0,ee=ne.length;Q<ee;Q++){const ce=ne[Q],U=n.get(ce);let te=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,U.__webglTexture),tt(te,ce),pt(q.__webglFramebuffer,L,ce,i.COLOR_ATTACHMENT0+Q,te,0),T(ce)&&y(te)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ie.__webglTexture),tt(Q,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)pt(q.__webglFramebuffer[ee],L,M,i.COLOR_ATTACHMENT0,Q,ee);else pt(q.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,Q,0);T(M)?y(Q):M.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&hn(L)}function G(L){const M=L.textures;for(let q=0,ie=M.length;q<ie;q++){const ne=M[q];if(T(ne)&&ne.mipmapsAutoUpdate===!0){const ae=b(L),he=n.get(ne).__webglTexture;t.bindTexture(ae,he),y(ae),t.unbindTexture()}}}const mn=[];function dt(L){if(L.samples>0){if(me(L)===!1){const M=L.textures,q=L.width,ie=L.height;let ne=i.COLOR_BUFFER_BIT;const ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(L),Q=M.length>1;if(Q)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const U=n.get(M[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,ne,i.NEAREST),l===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+ce),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&mn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const U=n.get(M[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ut(L){return Math.min(s.maxSamples,L.samples)}function me(L){const M=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wt(L){const M=r.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function Ie(L,M){const q=L.colorSpace,ie=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==pr&&q!==yi&&(Ke.getTransfer(q)===it?(ie!==Hn||ne!==cn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",q)),M}function Fe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=V,this.getTextureUnits=Y,this.setTextureUnits=J,this.setTexture2D=pe,this.setTexture2DArray=we,this.setTexture3D=Re,this.setTextureCube=_e,this.rebindTextures=fn,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=me,this.dispose=D}function yS(i,e){function t(n,s=yi){let o;const r=Ke.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===uh)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===Hn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===Jo||n===Qo||n===er||n===tr)if(r===it)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Xa||n===$a||n===Ya)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===qa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Za||n===ja||n===Ja||n===Qa||n===hr||n===el)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ka||n===Za)return r===it?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ja)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ja)return o.COMPRESSED_R11_EAC;if(n===Qa)return o.COMPRESSED_SIGNED_R11_EAC;if(n===hr)return o.COMPRESSED_RG11_EAC;if(n===el)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tl||n===nl||n===il||n===sl||n===ol||n===rl||n===al||n===ll||n===cl||n===dl||n===ul||n===hl||n===fl||n===pl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===tl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return r===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===vl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===ml)return r===it?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===xl||n===fr||n===yl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===_l)return o.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const bS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wS=`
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

}`;class SS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ph(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xi({vertexShader:bS,fragmentShader:wS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MS extends $i{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",g=new SS,m={},x=t.getContextAttributes();let T=null,y=null;const b=[],S=[],_=new Ze;let w=null,P=null;const R=new vn;R.viewport=new gt;const I=new vn;I.viewport=new gt;const F=[R,I],N=new F_;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pe=b[j];return pe===void 0&&(pe=new ra,b[j]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(j){let pe=b[j];return pe===void 0&&(pe=new ra,b[j]=pe),pe.getGripSpace()},this.getHand=function(j){let pe=b[j];return pe===void 0&&(pe=new ra,b[j]=pe),pe.getHandSpace()};function k(j){const pe=S.indexOf(j.inputSource);if(pe===-1)return;const we=b[pe];we!==void 0&&(we.update(j.inputSource,j.frame,c||r),we.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let j=0;j<b.length;j++){const pe=S[j];pe!==null&&(S[j]=null,b[j].disconnect(pe))}C=null,D=null,g.reset();for(const j in m)delete m[j];if(e.setRenderTarget(T),h=null,d=null,f=null,s=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){const j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Re=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=x.stencil?wi:Ti,Re=x.stencil?Ms:Xn);const Be={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Wn(d.textureWidth,d.textureHeight,{format:Hn,type:cn,depthTexture:new Es(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Wn(h.framebufferWidth,h.framebufferHeight,{format:Hn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(j){for(let pe=0;pe<j.removed.length;pe++){const we=j.removed[pe],Re=S.indexOf(we);Re>=0&&(S[Re]=null,b[Re].disconnect(we))}for(let pe=0;pe<j.added.length;pe++){const we=j.added[pe];let Re=S.indexOf(we);if(Re===-1){for(let Be=0;Be<b.length;Be++)if(Be>=S.length){S.push(we),Re=Be;break}else if(S[Be]===null){S[Be]=we,Re=Be;break}if(Re===-1)break}const _e=b[Re];_e&&_e.connect(we)}}function O(j,pe){pe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pe=j.near,we=j.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),N.near=I.near=R.near=pe,N.far=I.far=R.far=we,(C!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,D=N.far),N.layers.mask=j.layers.mask|6,R.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;const Re=j.parent,_e=N.cameras;O(N,Re);for(let Be=0;Be<_e.length;Be++)O(_e[Be],Re);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),V(j,N,Re)};function V(j,pe,we){we===null?j.matrix.copy(pe.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(pe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pe.projectionMatrix),j.projectionMatrixInverse.copy(pe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=wl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(j){return m[j]};let Y=null;function J(j,pe){if(u=pe.getViewerPose(c||r),p=pe,u!==null){const we=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Re=!1;we.length!==N.cameras.length&&(N.cameras.length=0,Re=!0);for(let Ne=0;Ne<we.length;Ne++){const tt=we[Ne];let st=null;if(h!==null)st=h.getViewport(tt);else{const Nt=f.getViewSubImage(d,tt);st=Nt.viewport,Ne===0&&(e.setRenderTargetTextures(y,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(y))}let qe=F[Ne];qe===void 0&&(qe=new vn,qe.layers.enable(Ne),qe.viewport=new gt,F[Ne]=qe),qe.matrix.fromArray(tt.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(tt.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(st.x,st.y,st.width,st.height),Ne===0&&(N.matrix.copy(qe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Re===!0&&N.cameras.push(qe)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const Ne=f.getDepthInformation(we[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(Ne,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Ne=0;Ne<we.length;Ne++){const tt=we[Ne].camera;if(tt){let st=m[tt];st||(st=new Ph,m[tt]=st);const qe=f.getCameraImage(tt);st.sourceTexture=qe}}}}for(let we=0;we<b.length;we++){const Re=S[we],_e=b[we];Re!==null&&_e!==void 0&&_e.update(Re,pe,c||r)}Y&&Y(j,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}const Le=new kh;Le.setAnimationLoop(J),this.setAnimationLoop=function(j){Y=j},this.dispose=function(){}}}const ES=new ft,qh=new Oe;qh.set(-1,0,0,0,1,0,0,0,1);function TS(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Lh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(g,m):m.isMeshLambertMaterial?(o(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(g,m),f(g,m)):m.isMeshPhongMaterial?(o(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,y)):m.isMeshMatcapMaterial?(o(g,m),p(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),v(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===en&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===en&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=e.get(m),T=x.envMap,y=x.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(ES.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AS(i,e,t,n){let s={},o={};function r(x,T){const y=T.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,T){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",g));const b=T.program;n.updateUBOMapping(x,b);const S=e.render.frame;o[x.id]!==S&&(c(x),o[x.id]=S)}function l(x){const T=i.createBuffer(),y=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){const T=s[x.id],y=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,_=y.length;S<_;S++){const w=y[S];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)u(w[P],S,P,b);else u(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,T,y,b){if(d(x,T,y,b)===!0){const S=x.__offset,_=x.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){const R=_[P],I=v(R,!0);f(R,x.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function f(x,T,y){typeof x=="number"||typeof x=="boolean"?T[y]=x:x.isMatrix3?(T[y]=x.elements[0],T[y+1]=x.elements[1],T[y+2]=x.elements[2],T[y+3]=0,T[y+4]=x.elements[3],T[y+5]=x.elements[4],T[y+6]=x.elements[5],T[y+7]=0,T[y+8]=x.elements[6],T[y+9]=x.elements[7],T[y+10]=x.elements[8],T[y+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-y),y):x.toArray(T,y)}function d(x,T,y,b){const S=x.value,_=T+"_"+y;if(Array.isArray(S)){b[_]===void 0&&(b[_]=[]);const w=b[_];let P=!1;for(let R=0;R<S.length;R++)h(S[R],w,R)===!0&&(P=!0);return P}return h(S,b,_)}function h(x,T,y){if(T[y]===void 0)return typeof x=="number"||typeof x=="boolean"?T[y]=x:ArrayBuffer.isView(x)?T[y]=x.slice():T[y]=x.clone(),!0;{const b=T[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return T[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){const T=x.uniforms;let y=0;const b=16;for(let _=0,w=T.length;_<w;_++){const P=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,I=P.length;R<I;R++){const F=P[R],N=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(T[_])||Array.isArray(F.value);let D=y;for(let z=0,H=N.length;z<H;z++){const O=N[z],V=v(O,C),Y=y%b,J=Y%V.boundary,Le=Y+J;y+=J,Le!==0&&b-Le<V.storage&&(y+=b-Le),z===0&&(D=y),y+=V.storage}const k=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new k((y-D)/Float32Array.BYTES_PER_ELEMENT),F.__offset=D}}const S=y%b;return S>0&&(y+=b-S),x.__size=y,x.__cache={},this}function v(x,T){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){const T=x.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete o[T.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);s={},o={}}return{bind:r,update:a,dispose:m}}const CS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function RS(){return kn===null&&(kn=new b_(CS,16,16,qi,$n),kn.name="DFG_LUT",kn.minFilter=Qt,kn.magFilter=Qt,kn.wrapS=oi,kn.wrapT=oi,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class PS{constructor(e={}){const{canvas:t=$v(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const v=h,g=new Set([Yl,$l,Xl]),m=new Set([cn,Xn,so,Ms,Wl,ql]),x=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let b=null,S=null;const _=[],w=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,F=null,N=null,C=null,D=null;this._outputColorSpace=an;let k=0,z=0,H=null,O=-1,V=null;const Y=new gt,J=new gt;let Le=null;const j=new We(0);let pe=0,we=t.width,Re=t.height,_e=1,Be=null,_t=null;const Ne=new gt(0,0,we,Re),tt=new gt(0,0,we,Re);let st=!1;const qe=new ro,Nt=new jl;let bt=!1,Yt=!1;const pt=new ft,Pn=new X,Tt=new gt,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fn=!1;function pn(){return H===null?_e:1}let G=n;function mn(A,B){return t.getContext(A,B)}let dt,ut,me,wt,Ie,Fe,L,M,q,ie,ne,ae,he,Q,ee,ce,U,te,Z,de,oe,le,Ce;try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gl}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",ge,!1),G===null){const B="webgl2";if(G=mn(B,A),G===null)throw mn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(A){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),et("WebGLRenderer: "+A.message),A}function Ge(){dt=new Nb(G),dt.init(),oe=new yS(G,dt),ut=new wb(G,dt,e,oe),me=new _S(G,dt),ut.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),N=G.createFramebuffer(),C=G.createFramebuffer(),D=G.createFramebuffer(),wt=new Fb(G),Ie=new sS,Fe=new xS(G,dt,me,Ie,ut,oe,wt),L=new Ib(R),M=new B_(G),le=new yb(G,M),q=new Db(G,M,wt,le),ie=new Bb(G,q,M,le,wt),te=new Ub(G,ut,Fe),ee=new Sb(Ie),ne=new iS(R,L,dt,ut,le,ee),ae=new TS(R,Ie),he=new rS,Q=new hS(dt),U=new xb(R,L,me,ie,p,l),ce=new vS(R,ie,ut),Ce=new AS(G,wt,ut,me),Z=new bb(G,dt,wt),de=new kb(G,dt,wt),wt.programs=ne.programs,R.capabilities=ut,R.extensions=dt,R.properties=Ie,R.renderLists=he,R.shadowMap=ce,R.state=me,R.info=wt}v!==cn&&(P=new zb(v,t.width,t.height,a,s,o));const se=new MS(R,G);this.xr=se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A!==void 0&&(_e=A,this.setSize(we,Re,!1))},this.getSize=function(A){return A.set(we,Re)},this.setSize=function(A,B,K=!0){if(se.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}we=A,Re=B,t.width=Math.floor(A*_e),t.height=Math.floor(B*_e),K===!0&&(t.style.width=A+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(we*_e,Re*_e).floor()},this.setDrawingBufferSize=function(A,B,K){we=A,Re=B,_e=K,t.width=Math.floor(A*K),t.height=Math.floor(B*K),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(v===cn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(Ne)},this.setViewport=function(A,B,K,W){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,B,K,W),me.viewport(Y.copy(Ne).multiplyScalar(pn()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,B,K,W){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,B,K,W),me.scissor(J.copy(tt).multiplyScalar(pn()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(A){me.setScissorTest(st=A)},this.setOpaqueSort=function(A){Be=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,K=!0){let W=0;if(A){let $=!1;if(H!==null){const fe=H.texture.format;$=g.has(fe)}if($){const fe=H.texture.type,Me=m.has(fe),ue=U.getClearColor(),xe=U.getClearAlpha(),Ae=ue.r,Ue=ue.g,Xe=ue.b;Me?(x[0]=Ae,x[1]=Ue,x[2]=Xe,x[3]=xe,G.clearBufferuiv(G.COLOR,0,x)):(T[0]=Ae,T[1]=Ue,T[2]=Xe,T[3]=xe,G.clearBufferiv(G.COLOR,0,T))}else W|=G.COLOR_BUFFER_BIT}B&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),U.dispose(),he.dispose(),Q.dispose(),Fe.dispose(),Ie.dispose(),L.dispose(),ie.dispose(),q.dispose(),le.dispose(),Ce.dispose(),ne.dispose(),se.dispose(),se.removeEventListener("sessionstart",nc),se.removeEventListener("sessionend",ic),Ri.stop()};function Pe(A){A.preventDefault(),xd("WebGLRenderer: Context Lost."),I=!0}function ze(){xd("WebGLRenderer: Context Restored."),I=!1;const A=wt.autoReset,B=ce.enabled,K=ce.autoUpdate,W=ce.needsUpdate,$=ce.type;Ge(),wt.autoReset=A,ce.enabled=B,ce.autoUpdate=K,ce.needsUpdate=W,ce.type=$}function ge(A){et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){const B=A.target;B.removeEventListener("dispose",nt),At(B)}function At(A){ui(A),Ie.remove(A)}function ui(A){const B=Ie.get(A).programs;B!==void 0&&(B.forEach(function(K){ne.releaseProgram(K)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,K,W,$,fe){B===null&&(B=hn);const Me=$.isMesh&&$.matrixWorld.determinantAffine()<0,ue=of(A,B,K,W,$);me.setMaterial(W,Me);let xe=K.index,Ae=1;if(W.wireframe===!0){if(xe=q.getWireframeAttribute(K),xe===void 0)return;Ae=2}const Ue=K.drawRange,Xe=K.attributes.position;let Ee=Ue.start*Ae,$e=(Ue.start+Ue.count)*Ae;fe!==null&&(Ee=Math.max(Ee,fe.start*Ae),$e=Math.min($e,(fe.start+fe.count)*Ae)),xe!==null?(Ee=Math.max(Ee,0),$e=Math.min($e,xe.count)):Xe!=null&&(Ee=Math.max(Ee,0),$e=Math.min($e,Xe.count));const xt=$e-Ee;if(xt<0||xt===1/0)return;le.setup($,W,ue,K,xe);let rt,ot=Z;if(xe!==null&&(rt=M.get(xe),ot=de,ot.setIndex(rt)),$.isMesh)W.wireframe===!0?(me.setLineWidth(W.wireframeLinewidth*pn()),ot.setMode(G.LINES)):ot.setMode(G.TRIANGLES);else if($.isLine){let zt=W.linewidth;zt===void 0&&(zt=1),me.setLineWidth(zt*pn()),$.isLineSegments?ot.setMode(G.LINES):$.isLineLoop?ot.setMode(G.LINE_LOOP):ot.setMode(G.LINE_STRIP)}else $.isPoints?ot.setMode(G.POINTS):$.isSprite&&ot.setMode(G.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))ot.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const zt=$._multiDrawStarts,Te=$._multiDrawCounts,qt=$._multiDrawCount,Je=xe?M.get(xe).bytesPerElement:1,Pi=Ie.get(W).currentProgram.getUniforms();for(let Gt=0;Gt<qt;Gt++)Pi.setValue(G,"_gl_DrawID",Gt),ot.render(zt[Gt]/Je,Te[Gt])}else if($.isInstancedMesh)ot.renderInstances(Ee,xt,$.count);else if(K.isInstancedBufferGeometry){const zt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Te=Math.min(K.instanceCount,zt);ot.renderInstances(Ee,xt,Te)}else ot.render(Ee,xt)};function tc(A,B,K,W){F!==null&&A.isNodeMaterial&&F.setObject(W,A),bt===!0&&ee.setState(A,K,!1),A.transparent===!0&&A.side===ln&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Ls(A,B,W),A.side=Wi,A.needsUpdate=!0,Ls(A,B,W),A.side=ln):Ls(A,B,W)}this.compile=function(A,B,K=null){K===null&&(K=A),F!==null&&F.renderStart(A,B,K),S=Q.get(K),S.init(B),w.push(S),K.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),A!==K&&A.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Yt=this.localClippingEnabled,bt=ee.init(this.clippingPlanes,Yt),bt===!0&&ee.setGlobalState(this.clippingPlanes,B),F!==null&&ce.render(S.state.shadowsArray,K,B);const W=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const fe=$.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){const ue=fe[Me];tc(ue,K,B,$),W.add(ue)}else tc(fe,K,B,$),W.add(fe)}),S=w.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(A,B,K=null){const W=this.compile(A,B,K);return new Promise($=>{function fe(){if(W.forEach(function(Me){const xe=Ie.get(Me).currentProgram;(xe===void 0||xe.isReady())&&W.delete(Me)}),W.size===0){$(A);return}setTimeout(fe,10)}dt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Lr=null;function nf(A){Lr&&Lr(A)}function nc(){Ri.stop()}function ic(){Ri.start()}const Ri=new kh;Ri.setAnimationLoop(nf),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(A){Lr=A,se.setAnimationLoop(A),A===null?Ri.stop():Ri.start()},se.addEventListener("sessionstart",nc),se.addEventListener("sessionend",ic),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(A,B);const K=se.enabled===!0&&se.isPresenting===!0,W=P!==null&&(H===null||K)&&P.begin(R,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,H),S=Q.get(A,w.length),S.init(B),S.state.textureUnits=Fe.getTextureUnits(),w.push(S),pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Nt.setFromArrayCamera(B):qe.setFromProjectionMatrix(pt,Cn,B.reversedDepth),Yt=this.localClippingEnabled,bt=ee.init(this.clippingPlanes,Yt),b=he.get(A,_.length),b.init(),_.push(b),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Me=R.xr.getDepthSensingMesh();Me!==null&&Ir(Me,B,-1/0,R.sortObjects)}Ir(A,B,0,R.sortObjects),b.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(Be,_t),fn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,fn&&U.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ee.beginShadows();const $=S.state.shadowsArray;if(ce.render($,A,B),bt===!0&&ee.endShadows(),(W&&P.hasRenderPass())===!1){const Me=b.opaque,ue=b.transmissive;if(S.setupLights(),B.isArrayCamera){const xe=B.cameras;if(ue.length>0)for(let Ae=0,Ue=xe.length;Ae<Ue;Ae++){const Xe=xe[Ae];oc(Me,ue,A,Xe)}fn&&U.render(A);for(let Ae=0,Ue=xe.length;Ae<Ue;Ae++){const Xe=xe[Ae];sc(b,A,Xe,Xe.viewport)}}else ue.length>0&&oc(Me,ue,A,B),fn&&U.render(A),sc(b,A,B)}H!==null&&z===0&&(Fe.updateMultisampleRenderTarget(H),Fe.updateRenderTargetMipmap(H)),W&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),le.resetDefaultState(),O=-1,V=null,w.pop(),w.length>0?(S=w[w.length-1],Fe.setTextureUnits(S.state.textureUnits),bt===!0&&ee.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,F!==null&&F.renderEnd()};function Ir(A,B,K,W){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){const Me=B.isArrayCamera?Nt:qe;if(!A.frustumCulled||A.intersectsFrustum(Me)){W&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pt);const ue=ie.update(A),xe=A.material;xe.visible&&b.push(A,ue,xe,K,Tt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Me=B.isArrayCamera?Nt:qe;if(!A.frustumCulled||A.intersectsFrustum(Me)){const ue=ie.update(A),xe=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Tt.copy(ue.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(pt)),Array.isArray(xe)){const Ae=ue.groups;for(let Ue=0,Xe=Ae.length;Ue<Xe;Ue++){const Ee=Ae[Ue],$e=xe[Ee.materialIndex];$e&&$e.visible&&b.push(A,ue,$e,K,Tt.z,Ee,B)}}else xe.visible&&b.push(A,ue,xe,K,Tt.z,null,B)}}}const fe=A.children;for(let Me=0,ue=fe.length;Me<ue;Me++)Ir(fe[Me],B,K,W)}function sc(A,B,K,W){const{opaque:$,transmissive:fe,transparent:Me}=A;S.setupLightsView(K),bt===!0&&ee.setGlobalState(R.clippingPlanes,K),W&&me.viewport(Y.copy(W)),$.length>0&&go($,B,K),fe.length>0&&go(fe,B,K),Me.length>0&&go(Me,B,K),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function oc(A,B,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){const Ee=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Wn(1,1,{generateMipmaps:!0,type:Ee?$n:cn,minFilter:bi,samples:Math.max(4,ut.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const fe=S.state.transmissionRenderTarget[W.id],Me=W.viewport||Y;fe.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);const ue=R.getRenderTarget(),xe=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(j),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),fn&&U.render(K);const Ue=R.toneMapping;R.toneMapping=ri;const Xe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),bt===!0&&ee.setGlobalState(R.clippingPlanes,W),go(A,K,W),Fe.updateMultisampleRenderTarget(fe),Fe.updateRenderTargetMipmap(fe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let $e=0,xt=B.length;$e<xt;$e++){const rt=B[$e],{object:ot,geometry:zt,material:Te,group:qt}=rt;if(Te.side===ln&&ot.layers.test(W.layers)){const Je=Te.side;Te.side=en,Te.needsUpdate=!0,rc(ot,K,W,zt,Te,qt),Te.side=Je,Te.needsUpdate=!0,Ee=!0}}Ee===!0&&(Fe.updateMultisampleRenderTarget(fe),Fe.updateRenderTargetMipmap(fe))}R.setRenderTarget(ue,xe,Ae),R.setClearColor(j,pe),Xe!==void 0&&(W.viewport=Xe),R.toneMapping=Ue}function go(A,B,K){const W=B.isScene===!0?B.overrideMaterial:null;for(let $=0,fe=A.length;$<fe;$++){const Me=A[$],{object:ue,geometry:xe,group:Ae}=Me;let Ue=Me.material;Ue.allowOverride===!0&&W!==null&&(Ue=W),ue.layers.test(K.layers)&&rc(ue,B,K,xe,Ue,Ae)}}function rc(A,B,K,W,$,fe){F!==null&&$.isNodeMaterial&&F.setObject(A,$),A.onBeforeRender(R,B,K,W,$,fe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(R,B,K,W,A,fe),$.transparent===!0&&$.side===ln&&$.forceSinglePass===!1?($.side=en,$.needsUpdate=!0,R.renderBufferDirect(K,B,W,$,A,fe),$.side=Wi,$.needsUpdate=!0,R.renderBufferDirect(K,B,W,$,A,fe),$.side=ln):R.renderBufferDirect(K,B,W,$,A,fe),A.onAfterRender(R,B,K,W,$,fe)}function ac(A){let B=0;for(const K of A)K.texture!==null&&B++;return B}function Ls(A,B,K){B.isScene!==!0&&(B=hn);const W=Ie.get(A),$=S.state.lights,fe=S.state.shadowsArray,Me=$.state.version,ue=ne.getParameters(A,$.state,fe,B,K,S.state.lightProbeGridArray),xe=ne.getProgramCacheKey(ue);let Ae=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const Ue=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=L.get(A.envMap||W.environment,Ue),W.envMapRotation=W.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ae===void 0&&(A.addEventListener("dispose",nt),Ae=new Map,W.programs=Ae,W.programVariants=new Map);let Xe=Ae.get(xe);if(Xe!==void 0){if(W.currentProgram===Xe&&W.lightsStateVersion===Me)return cc(A,ue),Xe}else ue.uniforms=ne.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,K,ue),A.onBeforeCompile(ue,R),Xe=ne.acquireProgram(ue,xe),Ae.set(xe,Xe),W.uniforms=ue.uniforms;const Ee=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ee.clippingPlanes=ee.uniform),cc(A,ue),W.needsLights=af(A),W.lightsStateVersion=Me,W.needsLights&&(Ee.ambientLightColor.value=$.state.ambient,Ee.lightProbe.value=$.state.probe,Ee.sunLights.value=$.state.sun,Ee.sunLightShadows.value=$.state.sunShadow,Ee.directionalLights.value=$.state.directional,Ee.directionalLightShadows.value=$.state.directionalShadow,Ee.spotLights.value=$.state.spot,Ee.spotLightShadows.value=$.state.spotShadow,Ee.rectAreaLights.value=$.state.rectArea,Ee.ltc_1.value=$.state.rectAreaLTC1,Ee.ltc_2.value=$.state.rectAreaLTC2,Ee.pointLights.value=$.state.point,Ee.pointLightShadows.value=$.state.pointShadow,Ee.hemisphereLights.value=$.state.hemi,Ee.sunShadowMatrix.value=$.state.sunShadowMatrix,Ee.sunShadowCascade.value=$.state.sunShadowCascade,Ee.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ee.spotLightMatrix.value=$.state.spotLightMatrix,Ee.spotLightMap.value=$.state.spotLightMap,Ee.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=ac(S.state.lightProbeGridArray),W.currentProgram=Xe,W.uniformsList=null,Xe}function sf(A,B,K,W,$){const fe=Ie.get(A),Me=fe.currentProgram.id+","+W+","+$;let ue=fe.programVariants.get(Me);return ue===void 0?(ue=Ls(A,B,K),fe.programVariants.set(Me,ue)):(fe.currentProgram=ue,fe.uniformsList=null,fe.outputColorSpace=W,fe.toneMapping=$),ue}function lc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=nr.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function cc(A,B){const K=Ie.get(A);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function of(A,B,K,W,$){B.isScene!==!0&&(B=hn),Fe.resetTextureUnits();const fe=B.fog,Me=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,ue=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ke.workingColorSpace,xe=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ae=L.get(W.envMap||Me,xe),Ue=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xe=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!K.morphAttributes.position,$e=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color;let rt=ri;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(rt=R.toneMapping);const ot=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,zt=ot!==void 0?ot.length:0,Te=Ie.get(W),qt=S.state.lights;if(bt===!0&&(Yt===!0||A!==V)){const mt=A===V&&W.id===O;ee.setState(W,A,mt)}let Je=!1,Pi=!1;W.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==qt.state.version||$.isBatchedMesh&&Te.batching===!1||!$.isBatchedMesh&&Te.batching===!0||$.isBatchedMesh&&Te.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Te.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Te.instancing===!1||!$.isInstancedMesh&&Te.instancing===!0||$.isSkinnedMesh&&Te.skinning===!1||!$.isSkinnedMesh&&Te.skinning===!0||$.isInstancedMesh&&Te.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Te.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Te.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Te.instancingMorph===!1&&$.morphTexture!==null||Te.envMap!==Ae||W.fog===!0&&Te.fog!==fe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ee.numPlanes||Te.numIntersection!==ee.numIntersection)||Te.vertexAlphas!==Ue||Te.vertexTangents!==Xe||Te.morphTargets!==Ee||Te.morphNormals!==$e||Te.morphColors!==xt||Te.morphTargetsCount!==zt||Te.numLightProbeGrids!==ac(S.state.lightProbeGridArray)?Je=!0:(Te.outputColorSpace!==ue||Te.toneMapping!==rt)&&(Pi=!0):(Je=!0,Te.__version=W.version);let Gt=Te.currentProgram;(Je===!0||Pi===!0)&&(Gt=Pi===!0?sf(W,B,$,ue,rt):Ls(W,B,$),F&&W.isNodeMaterial&&F.onUpdateProgram(W,Gt,Te));let vo=!1,hi=!1,Li=!1;const je=Gt.getUniforms(),Dt=Te.uniforms;if(me.useProgram(Gt.program)&&(vo=!0,hi=!0,Li=!0),W.id!==O&&(O=W.id,hi=!0),vo||V!==A){me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),je.setValue(G,"projectionMatrix",A.projectionMatrix),je.setValue(G,"viewMatrix",A.matrixWorldInverse);const Ct=je.map.cameraPosition;Ct!==void 0&&Ct.setValue(G,Pn.setFromMatrixPosition(A.matrixWorld)),ut.logarithmicDepthBuffer&&je.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&je.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,hi=!0,Li=!0)}if(Te.needsLights&&(qt.state.sunShadowMap.length>0&&je.setValue(G,"sunShadowMap",qt.state.sunShadowMap,Fe),qt.state.directionalShadowMap.length>0&&je.setValue(G,"directionalShadowMap",qt.state.directionalShadowMap,Fe),qt.state.spotShadowMap.length>0&&je.setValue(G,"spotShadowMap",qt.state.spotShadowMap,Fe),qt.state.pointShadowMap.length>0&&je.setValue(G,"pointShadowMap",qt.state.pointShadowMap,Fe)),$.isSkinnedMesh){je.setOptional(G,$,"bindMatrix"),je.setOptional(G,$,"bindMatrixInverse");const mt=$.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),je.setValue(G,"boneTexture",mt.boneTexture,Fe))}$.isBatchedMesh&&(je.setOptional(G,$,"batchingTexture"),je.setValue(G,"batchingTexture",$._matricesTexture,Fe),je.setOptional(G,$,"batchingIdTexture"),je.setValue(G,"batchingIdTexture",$._indirectTexture,Fe),je.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&je.setValue(G,"batchingColorTexture",$._colorsTexture,Fe));const _n=K.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&te.update($,K,Gt),(hi||Te.receiveShadow!==$.receiveShadow)&&(Te.receiveShadow=$.receiveShadow,je.setValue(G,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Dt.envMapIntensity.value=B.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=RS()),hi){if(je.setValue(G,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&rf(Dt,Li),fe&&W.fog===!0&&ae.refreshFogUniforms(Dt,fe),ae.refreshMaterialUniforms(Dt,W,_e,Re,S.state.transmissionRenderTarget[A.id]),Te.needsLights&&Te.numLightProbeGrids>0){const mt=y;let Ct=0;for(const Yn of S.state.lightProbeGridArray)Yn.texture!==null&&(mt.textures[Ct]=Yn.texture,mt.min[Ct]=Yn.boundingBox.min,mt.max[Ct]=Yn.boundingBox.max,mt.resolution[Ct]=Yn.resolution,Ct++);for(const Yn in mt)mt[Yn].length=Ct;Dt.probesSH.value=mt.textures,Dt.probesMin.value=mt.min,Dt.probesMax.value=mt.max,Dt.probesResolution.value=mt.resolution}nr.upload(G,lc(Te),Dt,Fe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(nr.upload(G,lc(Te),Dt,Fe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&je.setValue(G,"center",$.center),je.setValue(G,"modelViewMatrix",$.modelViewMatrix),je.setValue(G,"normalMatrix",$.normalMatrix),je.setValue(G,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){const mt=W.uniformsGroups;for(let Ct=0,Yn=mt.length;Ct<Yn;Ct++){const uc=mt[Ct];Ce.update(uc,Gt),Ce.bind(uc,Gt)}}return Gt}function rf(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function af(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,B,K){const W=Ie.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ie.get(A.texture).__webglTexture=B,Ie.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const K=Ie.get(A);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,K=0){H=A,k=B,z=K;let W=null,$=!1,fe=!1;if(A){const ue=Ie.get(A);if(ue.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(G.FRAMEBUFFER,ue.__webglFramebuffer),Y.copy(A.viewport),J.copy(A.scissor),Le=A.scissorTest,me.viewport(Y),me.scissor(J),me.setScissorTest(Le),O=-1;return}else if(ue.__webglFramebuffer===void 0)Fe.setupRenderTarget(A);else if(ue.__hasExternalTextures)Fe.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ue=A.depthTexture;if(ue.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(A)}}const xe=A.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(fe=!0);const Ae=Ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ae[B])?W=Ae[B][K]:W=Ae[B],$=!0):A.samples>0&&Fe.useMultisampledRTT(A)===!1?W=Ie.get(A).__webglMultisampledFramebuffer:Array.isArray(Ae)?W=Ae[K]:W=Ae,Y.copy(A.viewport),J.copy(A.scissor),Le=A.scissorTest}else Y.copy(Ne).multiplyScalar(_e).floor(),J.copy(tt).multiplyScalar(_e).floor(),Le=st;if(K!==0&&(W=N),me.bindFramebuffer(G.FRAMEBUFFER,W)&&me.drawBuffers(A,W),me.viewport(Y),me.scissor(J),me.setScissorTest(Le),$){const ue=Ie.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,ue.__webglTexture,K)}else if(fe){const ue=B;for(let xe=0;xe<A.textures.length;xe++){const Ae=Ie.get(A.textures[xe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+xe,Ae.__webglTexture,K,ue)}}else if(A!==null&&K!==0){const ue=Ie.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ue.__webglTexture,K)}O=-1};function dc(A){const B=Ie.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=ut.textureFormatReadable(A.format),B.__typeReadable=ut.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,K,W,$,fe,Me,ue=0){if(!(A&&A.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(xe=xe[Me],Array.isArray(xe)&&(xe=xe[0])),xe){me.bindFramebuffer(G.FRAMEBUFFER,xe);try{const Ae=A.textures[ue],Ue=Ae.format,Xe=Ae.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ue);const Ee=dc(Ae);if(Ee.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-W&&K>=0&&K<=A.height-$&&G.readPixels(B,K,W,$,oe.convert(Ue),oe.convert(Xe),fe)}finally{const Ae=H!==null?Ie.get(H).__webglFramebuffer:null;me.bindFramebuffer(G.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(A,B,K,W,$,fe,Me,ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(xe=xe[Me],Array.isArray(xe)&&(xe=xe[0])),xe)if(B>=0&&B<=A.width-W&&K>=0&&K<=A.height-$){me.bindFramebuffer(G.FRAMEBUFFER,xe);const Ae=A.textures[ue],Ue=Ae.format,Xe=Ae.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ue);const Ee=dc(Ae);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.bufferData(G.PIXEL_PACK_BUFFER,fe.byteLength,G.STREAM_READ),G.readPixels(B,K,W,$,oe.convert(Ue),oe.convert(Xe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const xt=H!==null?Ie.get(H).__webglFramebuffer:null;me.bindFramebuffer(G.FRAMEBUFFER,xt);const rt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Yv(G,rt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,fe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer($e),G.deleteSync(rt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,K=0){const W=Math.pow(2,-K),$=Math.floor(A.image.width*W),fe=Math.floor(A.image.height*W),Me=B!==null?B.x:0,ue=B!==null?B.y:0;Fe.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Me,ue,$,fe),me.unbindTexture()},this.copyTextureToTexture=function(A,B,K=null,W=null,$=0,fe=0){let Me,ue,xe,Ae,Ue,Xe,Ee,$e,xt;const rt=A.isCompressedTexture?A.mipmaps[fe]:A.image;if(K!==null)Me=K.max.x-K.min.x,ue=K.max.y-K.min.y,xe=K.isBox3?K.max.z-K.min.z:1,Ae=K.min.x,Ue=K.min.y,Xe=K.isBox3?K.min.z:0;else{const je=Math.pow(2,-$);Me=Math.floor(rt.width*je),ue=Math.floor(rt.height*je),A.isDataArrayTexture?xe=rt.depth:A.isData3DTexture?xe=Math.floor(rt.depth*je):xe=1,Ae=0,Ue=0,Xe=0}W!==null?(Ee=W.x,$e=W.y,xt=W.z):(Ee=0,$e=0,xt=0);const ot=oe.convert(B.format),zt=oe.convert(B.type);let Te;B.isData3DTexture?(Fe.setTexture3D(B,0),Te=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Fe.setTexture2DArray(B,0),Te=G.TEXTURE_2D_ARRAY):(Fe.setTexture2D(B,0),Te=G.TEXTURE_2D),me.activeTexture(G.TEXTURE0),me.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),me.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),me.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);const qt=me.getParameter(G.UNPACK_ROW_LENGTH),Je=me.getParameter(G.UNPACK_IMAGE_HEIGHT),Pi=me.getParameter(G.UNPACK_SKIP_PIXELS),Gt=me.getParameter(G.UNPACK_SKIP_ROWS),vo=me.getParameter(G.UNPACK_SKIP_IMAGES);me.pixelStorei(G.UNPACK_ROW_LENGTH,rt.width),me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,rt.height),me.pixelStorei(G.UNPACK_SKIP_PIXELS,Ae),me.pixelStorei(G.UNPACK_SKIP_ROWS,Ue),me.pixelStorei(G.UNPACK_SKIP_IMAGES,Xe);const hi=A.isDataArrayTexture||A.isData3DTexture,Li=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const je=Ie.get(A),Dt=Ie.get(B),_n=Ie.get(je.__renderTarget),mt=Ie.get(Dt.__renderTarget);me.bindFramebuffer(G.READ_FRAMEBUFFER,_n.__webglFramebuffer),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Ct=0;Ct<xe;Ct++)hi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ie.get(A).__webglTexture,$,Xe+Ct),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ie.get(B).__webglTexture,fe,xt+Ct)),G.blitFramebuffer(Ae,Ue,Ae+Me,Ue+ue,Ee,$e,Ee+Me,$e+ue,G.DEPTH_BUFFER_BIT,G.NEAREST);me.bindFramebuffer(G.READ_FRAMEBUFFER,null),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Ie.has(A)){const je=Ie.get(A),Dt=Ie.get(B);me.bindFramebuffer(G.READ_FRAMEBUFFER,C),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let _n=0;_n<xe;_n++)hi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.__webglTexture,$,Xe+_n):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,je.__webglTexture,$),Li?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,fe,xt+_n):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dt.__webglTexture,fe),$!==0?G.blitFramebuffer(Ae,Ue,Ae+Me,Ue+ue,Ee,$e,Ee+Me,$e+ue,G.COLOR_BUFFER_BIT,G.NEAREST):Li?G.copyTexSubImage3D(Te,fe,Ee,$e,xt+_n,Ae,Ue,Me,ue):G.copyTexSubImage2D(Te,fe,Ee,$e,Ae,Ue,Me,ue);me.bindFramebuffer(G.READ_FRAMEBUFFER,null),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Li?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Te,fe,Ee,$e,xt,Me,ue,xe,ot,zt,rt.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Te,fe,Ee,$e,xt,Me,ue,xe,ot,rt.data):G.texSubImage3D(Te,fe,Ee,$e,xt,Me,ue,xe,ot,zt,rt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,fe,Ee,$e,Me,ue,ot,zt,rt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,fe,Ee,$e,rt.width,rt.height,ot,rt.data):G.texSubImage2D(G.TEXTURE_2D,fe,Ee,$e,Me,ue,ot,zt,rt);me.pixelStorei(G.UNPACK_ROW_LENGTH,qt),me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Je),me.pixelStorei(G.UNPACK_SKIP_PIXELS,Pi),me.pixelStorei(G.UNPACK_SKIP_ROWS,Gt),me.pixelStorei(G.UNPACK_SKIP_IMAGES,vo),fe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Te),me.unbindTexture()},this.initRenderTarget=function(A){Ie.get(A).__webglFramebuffer===void 0&&Fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Fe.setTextureCube(A,0):A.isData3DTexture?Fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Fe.setTexture2DArray(A,0):Fe.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){k=0,z=0,H=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class LS{renderer;scene;camera;matBackWall;matFloor;matFrame;matNeon;matRail;matChuteRim;railZBeam;trolley;cable;clawRoot;clawHubMesh;clawLampMat;clawMetalMat;clawTipMat;prongPivots=[];aimLine;aimRing;aimMat;plushMeshes=new Map;plushContainer=new On;confetti=[];confettiGeo=new Ft(.16,.16,.04);view="front";orbitYawOffset=0;curCamPos=new X(0,5.4,11.4);curLookAt=new X(0,2.7,0);currentTheme="pastel";faceTexCache=new Map;constructor(e){this.renderer=new PS({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Qu,this.renderer.toneMapping=Hl,this.renderer.toneMappingExposure=1.12,this.scene=new f_,this.scene.background=new We("#231635"),this.camera=new vn(44,.75,.1,60),this.camera.position.copy(this.curCamPos),this.camera.lookAt(this.curLookAt);const t=new I_("#fff5fc","#3b2454",1.15);this.scene.add(t);const n=new k_("#ffffff",1.45);n.position.set(4.5,11.5,7.5),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=1,n.shadow.camera.far=25,n.shadow.camera.left=-5,n.shadow.camera.right=5,n.shadow.camera.top=8,n.shadow.camera.bottom=-4,n.shadow.bias=-.0015,this.scene.add(n);const s=new Vd("#ff7eb6",1.8,16);s.position.set(-3.2,6.2,-2.5),this.scene.add(s);const o=new Vd("#60a5fa",1.2,16);o.position.set(3.4,4,3.2),this.scene.add(o),this.matBackWall=new kt({color:"#ffe8f3",roughness:.75}),this.matFloor=new kt({color:"#fce7f3",roughness:.65}),this.matFrame=new kt({color:"#ff6fb5",roughness:.3,metalness:.25}),this.matNeon=new kt({color:"#ff4d94",emissive:"#ff4d94",emissiveIntensity:.9,roughness:.2}),this.matRail=new kt({color:"#e2e8f0",roughness:.25,metalness:.7}),this.matChuteRim=new kt({color:"#ff4d94",emissive:"#ff4d94",emissiveIntensity:.45,roughness:.3}),this.buildCabinet3D(),this.clawMetalMat=new kt({color:"#e2e8f0",roughness:.22,metalness:.82}),this.clawTipMat=new kt({color:"#f43f5e",roughness:.4,metalness:.1}),this.clawLampMat=new kt({color:"#fb7185",emissive:"#fb7185",emissiveIntensity:.9});const r=this.buildClaw3D();this.railZBeam=r.railZBeam,this.trolley=r.trolley,this.cable=r.cable,this.clawRoot=r.clawRoot,this.clawHubMesh=r.clawHubMesh,this.prongPivots=r.prongPivots,this.aimMat=new ds({color:"#ff4d94",transparent:!0,opacity:.75,side:ln});const a=new nn().setFromPoints([new X(0,0,0),new X(0,-5,0)]);this.aimLine=new S_(a,new Ah({color:"#ff4d94",transparent:!0,opacity:.45})),this.scene.add(this.aimLine);const l=new yr(.32,.48,28);l.rotateX(-Math.PI/2),this.aimRing=new De(l,this.aimMat),this.scene.add(this.aimRing),this.scene.add(this.plushContainer),this.applyTheme("pastel")}buildCabinet3D(){const e=at*2,t=Bt*2,n=new De(new Si(e,Pt),this.matBackWall);n.position.set(0,Pt/2,-Bt),n.receiveShadow=!0,this.scene.add(n);const s=new Bd({color:"#ffffff",transparent:!0,opacity:.1,roughness:.08,metalness:.05,side:ln}),o=new De(new Si(t,Pt),s);o.rotation.y=Math.PI/2,o.position.set(-at,Pt/2,0),this.scene.add(o);const r=new De(new Si(t,Pt),s);r.rotation.y=-Math.PI/2,r.position.set(at,Pt/2,0),this.scene.add(r);const a=at-$t,l=new De(new Ft(a,.3,t),this.matFloor);l.position.set($t+a/2,-.15,0),l.receiveShadow=!0,this.scene.add(l);const c=$t- -at,u=Ut- -Bt,f=new De(new Ft(c,.3,u),this.matFloor);f.position.set(-at+c/2,-.15,-Bt+u/2),f.receiveShadow=!0,this.scene.add(f);const d=Bt-Ut,h=new De(new Ft(c,2,d),new kt({color:"#140c22",roughness:.9}));h.position.set(-at+c/2,-1.15,Ut+d/2),this.scene.add(h);const p=new De(new yr(.45,.65,24),new ds({color:"#fde047",side:ln,transparent:!0,opacity:.7}));p.rotation.x=-Math.PI/2,p.position.set(dr,-.02,ur),this.scene.add(p);const v=new Bd({color:"#ffffff",transparent:!0,opacity:.32,roughness:.1,side:ln}),g=new De(new Ft(.1,rn,d),v);g.position.set($t,rn/2,Ut+d/2),this.scene.add(g);const m=new De(new Ft(c,rn,.1),v);m.position.set(-at+c/2,rn/2,Ut),this.scene.add(m);const x=new De(new Sn(.085,.085,d,12),this.matChuteRim);x.rotation.x=Math.PI/2,x.position.set($t,rn,Ut+d/2),this.scene.add(x);const T=new De(new Sn(.085,.085,c,12),this.matChuteRim);T.rotation.z=Math.PI/2,T.position.set(-at+c/2,rn,Ut),this.scene.add(T);const y=new Ft(.28,Pt+.4,.28),b=new Ft(.08,Pt-.5,.08),S=[[-at,-Bt],[at,-Bt],[-at,Bt],[at,Bt]];for(const[w,P]of S){const R=new De(y,this.matFrame);R.position.set(w,Pt/2,P),this.scene.add(R);const I=new De(b,this.matNeon);I.position.set(w*.94,Pt/2,P*.94),this.scene.add(I)}const _=new Sn(.08,.08,t,10);_.rotateX(Math.PI/2);for(const w of[-at+.2,at-.2]){const P=new De(_,this.matRail);P.position.set(w,7.15,0),this.scene.add(P)}}buildClaw3D(){const e=new De(new Sn(.09,.09,at*2-.3,10),this.matRail);e.rotation.z=Math.PI/2,e.position.set(0,7.15,0),this.scene.add(e);const t=new On,n=new De(new Ft(.85,.42,.85),this.matFrame);n.castShadow=!0,t.add(n),t.position.set(0,7.15,0),this.scene.add(t);const s=new De(new Sn(.035,.035,1,8),new kt({color:"#cbd5e1",metalness:.85,roughness:.2}));this.scene.add(s);const o=new On,r=new De(new Sn(.26,.34,.36,16),this.clawMetalMat);r.castShadow=!0,o.add(r);const a=new De(new Bn(.14,12,12),this.clawLampMat);a.position.set(0,-.18,0),o.add(a);const l=[];for(let c=0;c<3;c++){const u=c*Math.PI*2/3,f=new On;f.rotation.y=u,f.position.set(Math.cos(u)*.24,-.14,Math.sin(u)*.24);const d=new On,h=new De(new Ft(.09,.56,.09),this.clawMetalMat);h.position.set(.14,-.24,0),h.rotation.z=.46,h.castShadow=!0,d.add(h);const p=new De(new Ft(.08,.52,.08),this.clawMetalMat);p.position.set(.14,-.7,0),p.rotation.z=-.42,p.castShadow=!0,d.add(p);const v=new De(new Bn(.085,10,10),this.clawTipMat);v.position.set(.02,-.94,0),d.add(v),f.add(d),o.add(f),l.push(d)}return this.scene.add(o),{railZBeam:e,trolley:t,cable:s,clawRoot:o,clawHubMesh:r,prongPivots:l}}applyTheme(e){this.currentTheme=e;const t=zu[e];this.scene.background=new We(e==="pastel"?"#2c1b3e":e==="neon"?"#120c29":e==="space"?"#070b1e":"#241506"),this.matBackWall.color.set(t.cabinetBgTop),this.matFloor.color.set(t.floorColor),this.matFrame.color.set(t.frameColor),this.matNeon.color.set(t.neonColor),this.matNeon.emissive.set(t.neonColor),this.matChuteRim.color.set(t.neonColor),this.matChuteRim.emissive.set(t.neonColor),this.aimMat.color.set(t.neonColor),this.aimLine.material.color.set(t.neonColor)}setCameraView(e){this.view=e,this.orbitYawOffset=0}getCameraView(){return this.view}cycleCameraView(){const e=["front","side","top"],t=e.indexOf(this.view);return this.view=e[(t+1)%e.length],this.orbitYawOffset=0,this.view}addOrbitYaw(e){this.orbitYawOffset=Math.max(-.95,Math.min(.95,this.orbitYawOffset+e))}resize(e,t){const n=Math.max(240,Math.floor(e)),s=Math.max(240,Math.floor(t));this.camera.aspect=n/s,this.camera.updateProjectionMatrix(),this.renderer.setSize(n,s,!1)}burstConfetti(e,t=26){const n=[e,"#fde047","#38bdf8","#f472b6","#4ade80"];for(let s=0;s<t;s++){const o=new ds({color:n[s%n.length]}),r=new De(this.confettiGeo,o);r.position.set(dr,1.4,ur),this.scene.add(r);const a=Math.PI*2*s/t+Math.random()*.3,l=1.8+Math.random()*2.8;this.confetti.push({mesh:r,vx:Math.cos(a)*l,vy:3.5+Math.random()*3.5,vz:Math.sin(a)*l,rotX:(Math.random()-.5)*12,rotY:(Math.random()-.5)*12,life:0,maxLife:.9+Math.random()*.45})}}render(e,t,n){t!==this.currentTheme&&this.applyTheme(t),this.railZBeam.position.z=e.carriageZ,this.trolley.position.set(e.carriageX,7.15,e.carriageZ);const s=e.carriageX+Math.sin(e.swayX)*.35,o=e.carriageZ+Math.sin(e.swayZ)*.35,r=e.carriageY;this.clawRoot.position.set(s,r,o),this.clawRoot.rotation.set(e.swayZ,0,-e.swayX);const a=Math.max(.1,7.15-r);this.cable.scale.set(1,a,1),this.cable.position.set((e.carriageX+s)/2,r+a/2,(e.carriageZ+o)/2);for(const d of this.prongPivots)d.rotation.z=e.prongAngle;e.superGrip?(this.clawMetalMat.color.set("#fbbf24"),this.clawMetalMat.emissive.set("#d97706"),this.clawMetalMat.emissiveIntensity=.35+Math.sin(n*8)*.15,this.clawTipMat.color.set("#fef08a")):(this.clawMetalMat.color.set("#e2e8f0"),this.clawMetalMat.emissive.set("#000000"),this.clawMetalMat.emissiveIntensity=0,this.clawTipMat.color.set("#f43f5e"));const l=e.phase==="idle";if(this.aimLine.visible=l,this.aimRing.visible=l,l){const d=this.aimLine.geometry.getAttribute("position");d.setXYZ(0,s,r-.5,o),d.setXYZ(1,e.carriageX,e.aimSpotY+.04,e.carriageZ),d.needsUpdate=!0,this.aimRing.position.set(e.carriageX,e.aimSpotY+.05,e.carriageZ);const h=1+Math.sin(n*6)*.1;this.aimRing.scale.set(h,h,h)}const c=new Set;for(const d of e.plushies){c.add(d.uid);let h=this.plushMeshes.get(d.uid);h||(h=this.buildPlushMesh3D(d.spec),this.plushMeshes.set(d.uid,h),this.plushContainer.add(h)),h.position.set(d.x,d.y,d.z),h.quaternion.set(d.qx,d.qy,d.qz,d.qw)}for(const[d,h]of this.plushMeshes.entries())c.has(d)||(this.plushContainer.remove(h),this.plushMeshes.delete(d));for(let d=this.confetti.length-1;d>=0;d--){const h=this.confetti[d];if(h.life+=1/60,h.life>=h.maxLife){this.scene.remove(h.mesh),h.mesh.material.dispose(),this.confetti.splice(d,1);continue}h.mesh.position.x+=h.vx/60,h.mesh.position.y+=h.vy/60,h.mesh.position.z+=h.vz/60,h.vy-=12/60,h.mesh.rotation.x+=h.rotX/60,h.mesh.rotation.y+=h.rotY/60}const u=new X,f=new X(0,2.55,0);if(this.view==="front"){const d=this.orbitYawOffset,h=11.4;u.set(Math.sin(d)*h,5.1,Math.cos(d)*h)}else if(this.view==="side"){const d=Math.PI*.44+this.orbitYawOffset*.5,h=11.2;u.set(Math.sin(d)*h,4.9,Math.cos(d)*h)}else u.set(e.carriageX*.35,11.8,3.2),f.set(e.carriageX*.25,1.5,e.carriageZ*.25);this.curCamPos.lerp(u,.12),this.curLookAt.lerp(f,.12),this.camera.position.copy(this.curCamPos),this.camera.lookAt(this.curLookAt),this.renderer.render(this.scene,this.camera)}buildPlushMesh3D(e){const t=new On,n=e.radius*.86,s=e.rarity==="legendary",o=e.rarity==="rare",r=new kt({color:e.color,roughness:s?.28:.62,metalness:e.id==="crown"?.65:s?.22:.05}),a=new kt({color:e.accent,roughness:.5,metalness:e.id==="crown"?.5:.08}),l=new kt({color:e.belly,roughness:.7});let c;if(e.shape==="round")c=new De(new Bn(n,18,16),r);else if(e.shape==="oval")c=new De(new Bn(n*.92,18,16),r),c.scale.set(.95,1.18,.95);else if(e.shape==="capsule"){c=new De(new xr(n*.66,n*.72,8,16),r);const p=new De(new Sn(n*.68,n*.68,n*.16,16),a);t.add(p);const v=new De(new Bn(n*.66,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2),l);v.position.y=-n*.36,t.add(v)}else c=new De(new Ft(n*1.62,n*1.44,n*1.62),r);c.castShadow=!0,c.receiveShadow=!0,t.add(c);const u=e.id;if(u==="bear"||u==="panda"){const p=u==="panda"?a:r;for(const v of[-1,1]){const g=new De(new Bn(n*.32,12,10),p);g.position.set(v*n*.62,n*.7,0),g.castShadow=!0,t.add(g)}}else if(u==="cat"||u==="shiba"||u==="dragon")for(const p of[-1,1]){const v=new De(new fs(n*.28,n*.52,8),r);v.position.set(p*n*.52,n*.84,0),v.rotation.z=-p*.28,v.castShadow=!0,t.add(v)}else if(u==="bunny"||u==="alpaca")for(const p of[-1,1]){const v=new De(new xr(n*.16,n*.45,6,10),r);v.position.set(p*n*.32,n*1.05,0),v.rotation.z=-p*.16,v.castShadow=!0,t.add(v)}else if(u==="unicorn"){const p=new De(new fs(n*.16,n*.66,10),new kt({color:"#fbbf24",metalness:.7,roughness:.2}));p.position.set(0,n*1.18,n*.12),p.rotation.x=.2,t.add(p)}else if(u==="dino")for(let p=0;p<3;p++){const v=new De(new fs(n*.16,n*.32,6),a);v.position.set(0,n*(.9-p*.32),-n*(.35+p*.22)),v.rotation.x=-.6,t.add(v)}else if(u==="crown")for(let p=0;p<4;p++){const v=p*Math.PI/2,g=new De(new fs(n*.2,n*.45,6),r);g.position.set(Math.cos(v)*n*.52,n*.88,Math.sin(v)*n*.52),t.add(g)}else if(u==="robot"){const p=new De(new Sn(.03,.03,n*.45,6),a);p.position.set(0,n*.92,0),t.add(p);const v=new De(new Bn(n*.14,10,10),new kt({color:"#fde047",emissive:"#fbbf24",emissiveIntensity:.8}));v.position.set(0,n*1.15,0),t.add(v)}else if(u==="frog")for(const p of[-1,1]){const v=new De(new Bn(n*.26,12,10),r);v.position.set(p*n*.46,n*.72,n*.24),t.add(v)}const f=this.getFaceTexture(e),d=new De(new Si(n*1.35,n*1.35),new ds({map:f,transparent:!0,depthWrite:!1})),h=e.shape==="box"?n*.83:e.shape==="capsule"?n*.68:n*.93;if(d.position.set(0,.02,h),t.add(d),s||o){const p=new De(new Jl(n*.96,.035,6,20),new ds({color:s?"#fde047":"#c084fc",transparent:!0,opacity:s?.85:.55}));p.rotation.x=Math.PI/2,t.add(p)}return t}getFaceTexture(e){const t=this.faceTexCache.get(e.id);if(t)return t;const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d");s.clearRect(0,0,128,128);const o=e.id;o==="astro"?(s.fillStyle="#1e293b",s.beginPath(),s.roundRect(22,26,84,52,24),s.fill(),s.fillStyle="#38bdf8",s.beginPath(),s.ellipse(46,44,15,8,-.3,0,Math.PI*2),s.fill()):o==="robot"?(s.fillStyle="#0f172a",s.beginPath(),s.roundRect(20,34,88,36,10),s.fill(),s.fillStyle="#38bdf8",s.beginPath(),s.arc(46,52,9,0,Math.PI*2),s.arc(82,52,9,0,Math.PI*2),s.fill()):o==="retropad"?(s.fillStyle="#1e293b",s.fillRect(22,54,34,14),s.fillRect(32,44,14,34),s.fillStyle="#ef4444",s.beginPath(),s.arc(88,52,10,0,Math.PI*2),s.arc(72,70,10,0,Math.PI*2),s.fill()):o==="crown"?(s.fillStyle="#ef4444",s.beginPath(),s.arc(64,64,16,0,Math.PI*2),s.fill(),s.fillStyle="#fef08a",s.beginPath(),s.arc(58,58,5,0,Math.PI*2),s.fill()):o==="star_cap"||o==="gem_cap"?(s.fillStyle=e.accent,s.beginPath(),s.arc(64,64,22,0,Math.PI*2),s.fill(),s.fillStyle="#ffffff",s.beginPath(),s.arc(57,57,6,0,Math.PI*2),s.fill()):(o==="panda"&&(s.fillStyle="#1e293b",s.beginPath(),s.ellipse(42,52,16,13,-.25,0,Math.PI*2),s.ellipse(86,52,16,13,.25,0,Math.PI*2),s.fill()),s.fillStyle="rgba(251, 113, 133, 0.65)",s.beginPath(),s.arc(30,66,11,0,Math.PI*2),s.arc(98,66,11,0,Math.PI*2),s.fill(),s.fillStyle="#1e1b2e",s.beginPath(),s.arc(44,52,8.5,0,Math.PI*2),s.arc(84,52,8.5,0,Math.PI*2),s.fill(),s.fillStyle="#ffffff",s.beginPath(),s.arc(41,49,3,0,Math.PI*2),s.arc(81,49,3,0,Math.PI*2),s.fill(),o==="chick"||o==="duck"||o==="penguin"?(s.fillStyle="#f97316",s.beginPath(),s.moveTo(54,60),s.lineTo(74,60),s.lineTo(64,75),s.closePath(),s.fill()):(s.strokeStyle="#1e1b2e",s.lineWidth=4.5,s.lineCap="round",s.beginPath(),s.arc(64,62,9,.15*Math.PI,.85*Math.PI),s.stroke()));const r=new M_(n);return r.colorSpace=an,this.faceTexCache.set(e.id,r),r}}function IS(i,e,t){i.save();const n=Math.max(1.5,t*.08);i.lineWidth=n,i.strokeStyle="#33262a",i.lineJoin="round",i.lineCap="round";const s=e.id;if(s==="bear"||s==="panda"){i.fillStyle=s==="panda"?e.accent:e.color;for(const o of[-1,1])i.beginPath(),i.arc(o*t*.64,-t*.66,t*.34,0,Math.PI*2),i.fill(),i.stroke()}else if(s==="cat"||s==="shiba"||s==="dragon"){i.fillStyle=e.color;for(const o of[-1,1])i.beginPath(),i.moveTo(o*t*.25,-t*.72),i.lineTo(o*t*.78,-t*1.05),i.lineTo(o*t*.8,-t*.32),i.closePath(),i.fill(),i.stroke()}else if(s==="bunny"||s==="alpaca"){i.fillStyle=e.color;for(const o of[-1,1])i.beginPath(),i.ellipse(o*t*.34,-t*.96,t*.2,t*.44,o*.14,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=e.accent,i.beginPath(),i.ellipse(o*t*.34,-t*.94,t*.1,t*.26,o*.14,0,Math.PI*2),i.fill(),i.fillStyle=e.color}else if(s==="frog"){i.fillStyle=e.color;for(const o of[-1,1])i.beginPath(),i.arc(o*t*.48,-t*.72,t*.3,0,Math.PI*2),i.fill(),i.stroke()}else if(s==="unicorn")i.fillStyle="#fbbf24",i.beginPath(),i.moveTo(-t*.16,-t*.78),i.lineTo(0,-t*1.32),i.lineTo(t*.16,-t*.78),i.closePath(),i.fill(),i.stroke();else if(s==="dino"){i.fillStyle=e.accent;for(let o=0;o<3;o++)i.beginPath(),i.arc(-t*.35+o*t*.35,-t*.88,t*.18,0,Math.PI*2),i.fill(),i.stroke()}else s==="robot"&&(i.strokeStyle="#33262a",i.beginPath(),i.moveTo(0,-t*.82),i.lineTo(0,-t*1.15),i.stroke(),i.fillStyle="#fbbf24",i.beginPath(),i.arc(0,-t*1.18,t*.14,0,Math.PI*2),i.fill(),i.stroke());if(i.fillStyle=e.color,e.shape==="round"?(i.beginPath(),i.arc(0,0,t*.94,0,Math.PI*2),i.fill(),i.stroke()):e.shape==="oval"?(i.beginPath(),i.ellipse(0,0,t*.86,t*1.02,0,0,Math.PI*2),i.fill(),i.stroke()):e.shape==="capsule"?(i.beginPath(),i.roundRect(-t*.66,-t*1,t*1.32,t*2,t*.66),i.fill(),i.save(),i.clip(),i.fillStyle=e.belly,i.fillRect(-t,0,t*2,t*1.2),i.fillStyle=e.accent,i.fillRect(-t,-t*.08,t*2,t*.16),i.restore(),i.beginPath(),i.roundRect(-t*.66,-t*1,t*1.32,t*2,t*.66),i.stroke()):(i.beginPath(),i.roundRect(-t*.9,-t*.82,t*1.8,t*1.64,t*.28),i.fill(),i.stroke()),s==="donut"){i.fillStyle=e.accent,i.beginPath(),i.arc(0,0,t*.92,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=e.color,i.beginPath(),i.arc(0,-t*.05,t*.78,0,Math.PI*2),i.fill(),i.fillStyle="#fff5f7",i.beginPath(),i.arc(0,0,t*.28,0,Math.PI*2),i.fill(),i.stroke();const o=["#fde047","#38bdf8","#4ade80","#ffffff"];for(let r=0;r<6;r++){const a=r*Math.PI/3;i.fillStyle=o[r%o.length]??"#ffffff",i.fillRect(Math.cos(a)*t*.52-2,Math.sin(a)*t*.52-2,t*.16,t*.09)}}else s==="onigiri"?(i.fillStyle=e.accent,i.beginPath(),i.roundRect(-t*.42,t*.15,t*.84,t*.66,4),i.fill(),hu(i,t,0,-t*.18,e.belly)):s==="retropad"?(i.fillStyle="#1e293b",i.fillRect(-t*.58,-t*.12,t*.44,t*.16),i.fillRect(-t*.44,-t*.26,t*.16,t*.44),i.fillStyle="#ef4444",i.beginPath(),i.arc(t*.42,-t*.12,t*.14,0,Math.PI*2),i.arc(t*.2,t*.14,t*.14,0,Math.PI*2),i.fill()):s==="star_cap"||s==="gem_cap"?(i.fillStyle=e.accent,i.beginPath(),i.arc(0,0,t*.34,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.arc(-t*.1,-t*.1,t*.1,0,Math.PI*2),i.fill()):s==="crown"?(i.fillStyle="#fef08a",i.beginPath(),i.moveTo(-t*.65,t*.3),i.lineTo(-t*.65,-t*.38),i.lineTo(-t*.25,-t*.05),i.lineTo(0,-t*.52),i.lineTo(t*.25,-t*.05),i.lineTo(t*.65,-t*.38),i.lineTo(t*.65,t*.3),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#ef4444",i.beginPath(),i.arc(0,t*.08,t*.15,0,Math.PI*2),i.fill()):s==="astro"?(i.fillStyle="#1e293b",i.beginPath(),i.roundRect(-t*.56,-t*.45,t*1.12,t*.64,t*.28),i.fill(),i.stroke(),i.fillStyle="#38bdf8",i.beginPath(),i.ellipse(-t*.22,-t*.24,t*.18,t*.1,-.3,0,Math.PI*2),i.fill(),i.fillStyle=e.accent,i.fillRect(-t*.22,t*.35,t*.44,t*.24)):s==="robot"?(i.fillStyle="#0f172a",i.beginPath(),i.roundRect(-t*.58,-t*.35,t*1.16,t*.44,6),i.fill(),i.fillStyle="#38bdf8",i.beginPath(),i.arc(-t*.24,-t*.13,t*.12,0,Math.PI*2),i.arc(t*.24,-t*.13,t*.12,0,Math.PI*2),i.fill()):(i.fillStyle=e.belly,i.beginPath(),i.ellipse(0,t*.26,t*.52,t*.42,0,0,Math.PI*2),i.fill(),s==="panda"&&(i.fillStyle="#1e293b",i.beginPath(),i.ellipse(-t*.3,-t*.12,t*.2,t*.16,-.25,0,Math.PI*2),i.ellipse(t*.3,-t*.12,t*.2,t*.16,.25,0,Math.PI*2),i.fill()),hu(i,t,0,-t*.1,"#fda4af",s==="chick"||s==="duck"||s==="penguin"));i.fillStyle="rgba(255,255,255,0.28)",i.beginPath(),i.ellipse(-t*.3,-t*.48,t*.22,t*.11,-.5,0,Math.PI*2),i.fill(),i.restore()}function hu(i,e,t,n,s,o=!1){i.fillStyle=s,i.globalAlpha=.65,i.beginPath(),i.arc(t-e*.42,n+e*.14,e*.14,0,Math.PI*2),i.arc(t+e*.42,n+e*.14,e*.14,0,Math.PI*2),i.fill(),i.globalAlpha=1,i.fillStyle="#1e1b2e",i.beginPath(),i.arc(t-e*.28,n,e*.1,0,Math.PI*2),i.arc(t+e*.28,n,e*.1,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(t-e*.31,n-e*.03,e*.035,0,Math.PI*2),i.arc(t+e*.25,n-e*.03,e*.035,0,Math.PI*2),i.fill(),o?(i.fillStyle="#f97316",i.beginPath(),i.moveTo(t-e*.14,n+e*.06),i.lineTo(t+e*.14,n+e*.06),i.lineTo(t,n+e*.24),i.closePath(),i.fill()):(i.strokeStyle="#1e1b2e",i.lineWidth=Math.max(1.2,e*.065),i.beginPath(),i.arc(t,n+e*.09,e*.11,.15*Math.PI,.85*Math.PI),i.stroke())}function Xh(i,e,t=!1){const n=i.getContext("2d");if(!n)return;const s=i.width,o=i.height;n.clearRect(0,0,s,o),n.save(),n.translate(s/2,o/2+4),t&&(n.filter="brightness(0) opacity(0.25)"),IS(n,e,Math.min(s,o)*.34),n.restore()}function NS(){const i="claw-machine:sound";let e=(()=>{try{return localStorage.getItem(i)==="off"}catch{return!1}})(),t=0;function n(){return e?null:vu()}function s(r,a,l="sine",c=.14,u=0,f){const d=n();if(!d)return;const h=d.currentTime+u,p=d.createOscillator(),v=d.createGain();p.type=l,p.frequency.setValueAtTime(r,h),f!==void 0&&p.frequency.exponentialRampToValueAtTime(Math.max(40,f),h+a),v.gain.setValueAtTime(1e-4,h),v.gain.linearRampToValueAtTime(c,h+.012),v.gain.exponentialRampToValueAtTime(1e-4,h+a),p.connect(v),v.connect(d.destination),p.start(h),p.stop(h+a+.02)}function o(r,a=.07,l=1400,c=0){const u=n();if(!u)return;const f=u.currentTime+c,d=Math.max(1,Math.floor(u.sampleRate*r)),h=u.createBuffer(1,d,u.sampleRate),p=h.getChannelData(0);for(let x=0;x<d;x++)p[x]=Math.random()*2-1;const v=u.createBufferSource();v.buffer=h;const g=u.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(l,f);const m=u.createGain();m.gain.setValueAtTime(a,f),m.gain.exponentialRampToValueAtTime(1e-4,f+r),v.connect(g),g.connect(m),m.connect(u.destination),v.start(f),v.stop(f+r+.02)}return{get muted(){return e},toggle(){e=!e;try{localStorage.setItem(i,e?"off":"on")}catch{}return e},coin(){s(1046,.09,"sine",.14,0),s(1568,.22,"sine",.15,.07)},motorTick(){const r=performance.now();r-t<90||(t=r,s(135,.06,"sawtooth",.035,0,155))},dropStart(){s(520,.18,"triangle",.12,0,240),o(.08,.05,1100,.02)},clawClose(r){o(.07,.1,2200,0),s(220,.09,"square",.09,.01,140),r&&s(660,.12,"triangle",.12,.04,990)},clawOpen(){o(.05,.06,1800,0),s(340,.08,"triangle",.08,0,460)},catchNormal(){[523,659,784,1046].forEach((a,l)=>{s(a,l===3?.34:.13,"triangle",.15,l*.085)})},catchLegendary(){const r=[523,659,784,1046,988,1046,1318];r.forEach((a,l)=>{s(a,l===r.length-1?.45:.12,"triangle",.16,l*.08),l>=3&&s(a*.5,.16,"sine",.08,l*.08)})},miss(){s(300,.14,"sawtooth",.08,0,220),s(210,.22,"sawtooth",.08,.14,150)},refill(){[392,494,587,784].forEach((r,a)=>{s(r,.1,"sine",.1,a*.05)})},powerup(){[440,554,659,880].forEach((r,a)=>{s(r,.12,"triangle",.12,a*.055)})}}}const DS={bear:"Honey Bear",cat:"Cheese Cat",chick:"Chirp Chick",octo:"Pink Octo",bunny:"Mochi Bunny",frog:"Hoppy Frog",panda:"Bamboo Panda",duck:"Rubber Duck",donut:"Berry Donut",onigiri:"Onigiri Plush",star_cap:"Star Capsule",retropad:"Retro Gamepad",shiba:"Shiba Inu",penguin:"Tux Penguin",dino:"Mini Dino",alpaca:"Cloud Alpaca",whale:"Mint Whale",robot:"Pocket Bot",gem_cap:"Gem Capsule",bungeo:"Bungeo Plush",astro:"Astro Buddy",crown:"Golden Crown",unicorn:"Star Unicorn",dragon:"Rainbow Dragon"},kS={bear:"꿀곰돌이",cat:"치즈냥",chick:"삐약 병아리",octo:"핑크 문어",bunny:"모찌 토끼",frog:"폴짝 개구리",panda:"대나무 판다",duck:"노랑 오리",donut:"베리 도넛",onigiri:"삼각 주먹밥",star_cap:"별빛 캡슐",retropad:"레트로 패드",shiba:"시바견",penguin:"턱시도 펭귄",dino:"아기 공룡",alpaca:"구름 알파카",whale:"민트 고래",robot:"포켓 로봇",gem_cap:"보석 캡슐",bungeo:"붕어빵 인형",astro:"우주인",crown:"황금 왕관",unicorn:"별빛 유니콘",dragon:"무지개 용"},FS={title:"오락실 인형 뽑기",tagline:"3D 물리 크레인으로 인형 24종 도감 수집",startBtn:"인형 뽑기 시작",homeBest:"도감 {o}/{t} · 총 {c}개 · 최고 {s}연속",soundAria:"소리 켜기/끄기",quitAria:"나가기",hapticOn:"📳 진동 ON",hapticOff:"📴 진동 OFF",btnCollection:"📖 도감",btnThemes:"🎨 머신 테마",btnGuide:"❓ 방법",btnShare:"📤 공유",shared:"링크를 복사했어요!",shareMsg:"오락실 인형 뽑기에서 도감 {o}/{t}종 모았어요!",close:"닫기",chuteLabel:"출구",dropBtn:"뽑기!",droppingBtn:"집는 중...",superGripBtn:"⚡ 슈퍼집게",superGripActive:"⚡ 슈퍼집게 ON",refillLegBtn:"🎁 전설리필",refillFreeBtn:"🔄 새판",adCoinsBtn:"🪙 +5",coinsLabel:"코인",pointsLabel:"포인트",regenFull:"최대 보유",regenNext:"다음 무료 코인 {t}",rarities:{common:"일반",rare:"희귀",legendary:"전설"},plushNames:kS,themes:{pastel:"파스텔 오락실",neon:"미드나잇 네온",space:"우주 아케이드",gold:"골드 VIP"},catchNewBadge:"NEW! 신규 도감",catchDupBadge:"중복 환산 +{p}pt",catchTitle:"인형 뽑기 성공!",catchPoints:"+{p} pt",catchStreak:"{s}연속 뽑기!",continueBtn:"계속 뽑기",collectionTitle:"인형 도감",collectionProgress:"수집률 {o}/{t} ({p}%)",collectionStats:"총 뽑기 {c}회 · 최고 {s}연속 · {pt}pt",filterAll:"전체",themesTitle:"머신 테마",themeEquipped:"적용 중",themeEquip:"적용하기",themeUnlock:"{c}pt 열기",coinSheetTitle:"코인이 부족해요",coinSheetDesc:"광고를 보고 무료 코인 5개를 바로 받을 수 있어요.",coinSheetAdBtn:"📺 광고 보고 코인 +5 받기",coinSheetLater:"나중에",guideTitle:"플레이 방법",guideSteps:["4방향 패드(▲▼◀▶)로 3D 크레인을 좌우·앞뒤로 옮기고, 바닥 조준 링을 인형 중앙에 맞추세요.","🎥 시점 버튼(정면/측면/위)이나 화면 드래그로 각도를 돌려 깊이를 정확히 확인할 수 있어요.","뽑기 버튼을 누르면 3발 3D 집게가 내려와 인형을 집어 앞쪽 출구 슈트로 옮깁니다!"],guideKeyHint:"키보드: WASD / 방향키 이동 · Space 뽑기 · V 시점 전환",viewFront:"🎥 정면",viewSide:"🎥 측면",viewTop:"🎥 위",toastDailyCoins:"일일 보너스 코인 +5 지급!",toastCoinsAdded:"무료 코인 +5 충전 완료!",toastSuperOn:"⚡ 이번 판 슈퍼 악력 집게 적용!",toastRefillLeg:"🎁 전설 인형 포함 새 판을 채웠어요!",toastRefillFree:"🔄 인형을 새로 채웠어요!",toastMiss:"아깝다! 조금만 더 정확히 노려보세요",toastAdDismissed:"광고를 끝까지 시청해야 보상이 지급돼요",toastThemeUnlocked:"새 머신 테마를 적용했어요!",toastNoPoints:"포인트가 부족해요 (중복 인형으로 모아요)",toastBusy:"크레인이 움직이는 중이에요"},di={title:"Arcade Claw Machine",tagline:"3D physics crane game — collect all 24 plushies",startBtn:"Play Claw Machine",homeBest:"Dex {o}/{t} · {c} caught · Best {s} streak",soundAria:"Toggle sound",quitAria:"Quit",hapticOn:"📳 Haptic ON",hapticOff:"📴 Haptic OFF",btnCollection:"📖 Collection",btnThemes:"🎨 Themes",btnGuide:"❓ How to Play",btnShare:"📤 Share",shared:"Link copied!",shareMsg:"I collected {o}/{t} plushies in Arcade Claw Machine!",close:"Close",chuteLabel:"PRIZE",dropBtn:"DROP!",droppingBtn:"GRABBING...",superGripBtn:"⚡ Super",superGripActive:"⚡ Super ON",refillLegBtn:"🎁 Leg. Refill",refillFreeBtn:"🔄 Refill",adCoinsBtn:"🪙 +5",coinsLabel:"Coins",pointsLabel:"Points",regenFull:"Full",regenNext:"Next free coin in {t}",rarities:{common:"Common",rare:"Rare",legendary:"Legendary"},plushNames:DS,themes:{pastel:"Pastel Arcade",neon:"Midnight Neon",space:"Cosmic Space",gold:"Golden VIP"},catchNewBadge:"NEW COLLECTION!",catchDupBadge:"Duplicate +{p}pt",catchTitle:"Plushie Caught!",catchPoints:"+{p} pt",catchStreak:"{s} Streak!",continueBtn:"Keep Playing",collectionTitle:"Plushie Collection",collectionProgress:"Collected {o}/{t} ({p}%)",collectionStats:"{c} caught · Best {s} streak · {pt}pt",filterAll:"All",themesTitle:"Machine Themes",themeEquipped:"Active",themeEquip:"Select",themeUnlock:"Unlock {c}pt",coinSheetTitle:"Out of Coins",coinSheetDesc:"Watch a short ad to get 5 free coins right away.",coinSheetAdBtn:"📺 Watch Ad for +5 Coins",coinSheetLater:"Later",guideTitle:"How to Play",guideSteps:["Use the 4-way D-pad (▲▼◀▶) to move the 3D claw left/right & back/front over a plushie.","Tap the 🎥 View button (Front/Side/Top) or drag the glass to check depth accurately.","Press DROP! The 3-prong 3D claw grabs prizes and carries them to the front-left chute!"],guideKeyHint:"Keyboard: WASD / Arrows Move · Space Drop · V View",viewFront:"🎥 Front",viewSide:"🎥 Side",viewTop:"🎥 Top",toastDailyCoins:"Daily bonus: +5 free coins!",toastCoinsAdded:"+5 free coins added!",toastSuperOn:"⚡ Super Grip activated for this drop!",toastRefillLeg:"🎁 Refilled with Legendary plushies!",toastRefillFree:"🔄 Machine refilled!",toastMiss:"So close! Try aiming right over the center",toastAdDismissed:"Watch the full ad to claim the reward",toastThemeUnlocked:"New machine theme unlocked!",toastNoPoints:"Not enough points (catch duplicates to earn)",toastBusy:"Claw is currently moving"},US={...di,title:"ゲームセンターUFOキャッチャー",tagline:"2D物理クレーンでぬいぐるみ24種をコレクション",startBtn:"プレイ開始",btnCollection:"📖 図鑑",btnThemes:"🎨 テーマ",btnGuide:"❓ 遊び方",dropBtn:"キャッチ!",chuteLabel:"取出口",rarities:{common:"ノーマル",rare:"レア",legendary:"レジェンド"},catchTitle:"ゲット成功！",continueBtn:"続ける"},BS={...di,title:"街机抓娃娃机",tagline:"2D物理抓娃娃机，收集24款原创公仔图鉴",startBtn:"开始抓娃娃",btnCollection:"📖 图鉴",btnThemes:"🎨 主题",btnGuide:"❓ 玩法",dropBtn:"抓取!",chuteLabel:"出口",rarities:{common:"普通",rare:"稀有",legendary:"传说"},catchTitle:"抓到啦！",continueBtn:"继续玩"},OS={...di,title:"Máquina de Garra Arcade",tagline:"Grúa física 2D — colecciona los 24 peluches",startBtn:"Jugar",dropBtn:"¡SOLTAR!",chuteLabel:"PREMIO",catchTitle:"¡Peluche atrapado!"},zS={...di,title:"Máquina de Garra Arcade",tagline:"Garra física 2D — colecione todos os 24 bichinhos",startBtn:"Jogar",dropBtn:"PEGAR!",chuteLabel:"SAÍDA",catchTitle:"Você pegou!"},GS={...di,title:"Arcade Greifautomat",tagline:"2D-Physik-Greifer — sammle alle 24 Plüschtiere",startBtn:"Spielen",dropBtn:"GREIFEN!",chuteLabel:"AUSGABE",catchTitle:"Gefangen!"},HS={...di,title:"Machine à Pince Arcade",tagline:"Grue physique 2D — collectionnez les 24 peluches",startBtn:"Jouer",dropBtn:"LÂCHER!",chuteLabel:"SORTIE",catchTitle:"Peluche attrapée !"},VS={...di,title:"Macchina Artiglio Arcade",tagline:"Gru fisica 2D — colleziona tutti i 24 peluche",startBtn:"Gioca",dropBtn:"PRENDI!",chuteLabel:"PREMIO",catchTitle:"Preso!"},El={ko:FS,en:di,ja:US,zh:BS,es:OS,pt:zS,de:GS,fr:HS,it:VS};function WS(){try{const e=new URLSearchParams(window.location.search).get("lang");if(e&&El[e.toLowerCase().slice(0,2)])return e.toLowerCase().slice(0,2)}catch{}const i=(typeof navigator<"u"?navigator.language:"en").toLowerCase().slice(0,2);return El[i]?i:"en"}const ao=WS(),ye=El[ao]??di;function li(i,e){return i.replace(/\{(\w+)\}/g,(t,n)=>String(e[n]??""))}function $h(i){const e=Math.max(0,Math.ceil(i/1e3)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}const Yh=qn();document.body.classList.add(`platform-${Yh}`);document.title=ye.title;document.documentElement.lang=ao;console.info("[claw-machine-3d] boot",{platform:Yh,lang:ao});const Kh=lf("claw-machine:save",null);let Ve=Lm(Kh.get());const Ci=()=>Kh.set(Ve),Jt=NS(),mo=$p(),fu=wp({reviewScreens:["home"],reminder:{title:ye.title,body:ye.tagline}}),qS=lp({playPackage:"com.fadongkwon.claw_machine",tossScheme:"intoss://rock-paper-scissors"}),Zh=Hp({storageKey:"claw-machine.lb",analyticsMode:"std",value:i=>i.catches,dir:"desc",top:10,submitToToss:!0,best:()=>Ve.totalCatches>0?Ve.totalCatches:null});Ve.totalCatches>0&&Zh.seed(Ve.totalCatches);const vt=new fv,us=re("#claw-canvas"),XS=re("#canvas-stage"),Ei=new LS(us);let Mi=!1,As=!1,Tl=null,js=0,Ea=0,pu=0,Js=0,Ta=null,Vi=null,Ko="all",wr=[],jh=!1;const Lt={left:!1,right:!1,up:!1,down:!1};function Fn(){const i=(Lt.right?1:0)-(Lt.left?1:0),e=(Lt.down?1:0)-(Lt.up?1:0);Ei.getCameraView()==="side"?vt.setMoveInput(e,-i):vt.setMoveInput(i,e)}function Rn(i){Ve.hapticOn&&mf(i)}function tn(i){const e=re("#toast");e.textContent=i,e.hidden=!1,Ta&&clearTimeout(Ta),Ta=window.setTimeout(()=>{e.hidden=!0},2100)}function zi(i,e,t=!0){Mn();const n=re(`#${i}`);e?.(),n.hidden=!1;const s=lo(()=>{t&&(n.hidden=!0,Vi=null)});Vi=()=>{n.hidden=!0,s(),Vi=null}}function Mn(){Vi?.()}function Jh(){const i=XS.getBoundingClientRect();Ei.resize(i.width,i.height)}function Al(i){re("#btn-cam").textContent=i==="front"?ye.viewFront:i==="side"?ye.viewSide:ye.viewTop}function $S(){re("#home-title").textContent=ye.title,re("#home-tagline").textContent=ye.tagline,re("#btn-start").textContent=ye.startBtn,re("#btn-home-collection").textContent=ye.btnCollection,re("#btn-home-themes").textContent=ye.btnThemes,re("#btn-home-guide").textContent=ye.btnGuide,re("#btn-sound").setAttribute("aria-label",ye.soundAria),re("#btn-quit").setAttribute("aria-label",ye.quitAria),re("#btn-refill-leg").textContent=`${ye.refillLegBtn} 📺`,re("#btn-refill-free").textContent=ye.refillFreeBtn,re("#coin-sheet-title").textContent=ye.coinSheetTitle,re("#coin-sheet-desc").textContent=ye.coinSheetDesc,re("#btn-coin-ad").textContent=ye.coinSheetAdBtn,re("#btn-coin-later").textContent=ye.coinSheetLater,re("#guide-title").textContent=ye.guideTitle,re("#guide-key").textContent=ye.guideKeyHint,re("#btn-guide-ok").textContent=ye.close,re("#col-title").textContent=ye.collectionTitle,re("#themes-title").textContent=ye.themesTitle,re("#catch-title").textContent=ye.catchTitle,re("#btn-catch-ok").textContent=ye.continueBtn,Al(Ei.getCameraView());const i=re("#guide-list");i.innerHTML="";for(const e of ye.guideSteps){const t=document.createElement("li");t.textContent=e,i.appendChild(t)}}function ir(){const i=Ul(Ve),e=re("#home-best");Ve.totalCatches>0?(e.textContent=li(ye.homeBest,{o:i.owned,t:i.total,c:Ve.totalCatches,s:Ve.bestStreak}),e.hidden=!1):e.hidden=!0,re("#btn-haptic").textContent=Ve.hapticOn?ye.hapticOn:ye.hapticOff,re("#btn-sound").textContent=Jt.muted?"🔇":"🔊"}function ci(){const{dailyGranted:i}=Fl(Ve);i&&(Ci(),tn(ye.toastDailyCoins));const e=Ul(Ve);re("#hud-coins").textContent=String(Ve.coins),re("#hud-dex").textContent=`${e.owned}/${e.total}`,re("#hud-points").textContent=String(Ve.points);const t=Hu(Ve);re("#hud-regen").textContent=t>0?li(ye.regenNext,{t:$h(t)}):ye.regenFull;const n=re("#btn-drop"),s=vt.phase!=="idle";n.disabled=s,n.textContent=s?ye.droppingBtn:ye.dropBtn;const o=re("#btn-super-grip");o.classList.toggle("active",vt.superGrip),o.textContent=vt.superGrip?ye.superGripActive:`${ye.superGripBtn} 📺`;const r=re("#cabinet-wrap");r.className=`cabinet-wrap theme-${Ve.activeTheme}`,re("#sign-text").textContent=ye.themes[Ve.activeTheme].toUpperCase()}function Pr(i){const e=new Set(Object.keys(Ve.collection)),t=Um(i,e);vt.spawnPlushies(t),jh=!0,Jt.refill(),Rn(25),console.info("[claw-machine-3d] refill",{legendaryMode:i,count:t.length})}function mu(){if(vt.phase==="idle"){if(!Im(Ve)){ef();return}Ci(),Jt.coin(),Jt.dropStart(),Rn(20),vt.startDrop(),ci(),Tn("claw_drop_3d",{super_grip:vt.superGrip?1:0,theme:Ve.activeTheme})}}function Qh(){const i=wr.shift();i&&zi("modal-catch",()=>{const e=re("#catch-rarity");e.textContent=ye.rarities[i.plush.rarity],e.className=`rarity-badge rarity-${i.plush.rarity}`,re("#catch-name").textContent=ye.plushNames[i.plush.id]??i.plush.id;const t=re("#catch-new-badge");t.textContent=i.isNew?`${ye.catchNewBadge} (${li(ye.catchPoints,{p:i.pointsAwarded})})`:li(ye.catchDupBadge,{p:i.pointsAwarded});const n=re("#catch-streak");i.streak>=2?(n.textContent=li(ye.catchStreak,{s:i.streak}),n.hidden=!1):n.hidden=!0,Xh(re("#catch-portrait"),i.plush,!1)},!0)}function ef(){zi("modal-coins",()=>{const i=Hu(Ve);re("#coin-sheet-regen").textContent=i>0?li(ye.regenNext,{t:$h(i)}):""})}async function YS(){const i=await mo.showRewarded();if(i==="dismissed"){tn(ye.toastAdDismissed);return}Nm(Ve),Ci(),Jt.coin(),Rn([20,40,30]),Mn(),ci(),tn(ye.toastCoinsAdded),Tn("claw_ad_coins",{result:i})}async function KS(){if(vt.phase!=="idle"){tn(ye.toastBusy);return}if(vt.superGrip)return;const i=await mo.showRewarded();if(i==="dismissed"){tn(ye.toastAdDismissed);return}vt.setSuperGrip(!0),Jt.powerup(),Rn([25,30,45]),ci(),tn(ye.toastSuperOn),Tn("claw_ad_super_grip",{result:i})}async function ZS(){if(vt.phase!=="idle"){tn(ye.toastBusy);return}const i=await mo.showRewarded();if(i==="dismissed"){tn(ye.toastAdDismissed);return}Pr(!0),ci(),tn(ye.toastRefillLeg),Tn("claw_ad_refill_leg",{result:i})}function Cl(){const i=Ul(Ve);re("#col-progress").textContent=li(ye.collectionProgress,{o:i.owned,t:i.total,p:i.pct}),re("#col-bar").style.width=`${i.pct}%`,re("#col-stats").textContent=li(ye.collectionStats,{c:Ve.totalCatches,s:Ve.bestStreak,pt:Ve.points});const e=re("#col-filters");e.innerHTML="";const t=[{key:"all",label:ye.filterAll},{key:"common",label:ye.rarities.common},{key:"rare",label:ye.rarities.rare},{key:"legendary",label:ye.rarities.legendary}];for(const o of t){const r=document.createElement("button");r.type="button",r.className=`filter-chip${Ko===o.key?" active":""}`,r.textContent=o.label,r.addEventListener("click",()=>{Ko=o.key,Cl()}),e.appendChild(r)}const n=re("#dex-grid");n.innerHTML="";const s=Ko==="all"?Gi:Gi.filter(o=>o.rarity===Ko);for(const o of s){const r=Ve.collection[o.id]??0,a=r>0,l=document.createElement("div");l.className=`dex-cell ${a?"owned":"locked"} rarity-${o.rarity}`;const c=document.createElement("canvas");c.width=96,c.height=96,Xh(c,o,!a);const u=document.createElement("div");u.className="dex-name",u.textContent=a?ye.plushNames[o.id]??o.id:"???";const f=document.createElement("div");f.className="dex-count",f.textContent=a?`×${r}`:ye.rarities[o.rarity],l.append(c,u,f),n.appendChild(l)}}function Rl(){re("#themes-points").textContent=`${ye.pointsLabel}: ⭐ ${Ve.points} pt`;const i=re("#theme-list");i.innerHTML="";for(const e of Ou){const t=Ve.unlockedThemes.includes(e.id),n=Ve.activeTheme===e.id,s=document.createElement("div");s.className="theme-row";const o=document.createElement("div");o.className="theme-info";const r=document.createElement("div");r.className="theme-swatch",r.style.background=`linear-gradient(135deg, ${e.frameColor}, ${e.neonColor})`;const a=document.createElement("strong");a.textContent=ye.themes[e.id],o.append(r,a);const l=document.createElement("button");l.type="button",l.className=`theme-btn${n?" equipped":""}`,l.disabled=n,l.textContent=n?ye.themeEquipped:t?ye.themeEquip:li(ye.themeUnlock,{c:e.cost}),l.addEventListener("click",()=>{const c=Fm(Ve,e.id);if(c==="insufficient"){tn(ye.toastNoPoints);return}Ci(),Jt.powerup(),Rn(25),c==="unlocked"&&tn(ye.toastThemeUnlocked),Rl(),ci()}),s.append(o,l),i.appendChild(s)}}let Aa=0;function tf(i){if(Tl=requestAnimationFrame(tf),!Mi||As){js=i;return}const e=Math.min(.05,(i-js)/1e3);for(js=i,Ea+=e,pu+=e,Aa+=e;Ea>=ht;){Ea-=ht;const t=vt.step();if(t.phaseChanged==="closing"?(Jt.clawClose(vt.superGrip),Rn(25)):t.phaseChanged==="opening"&&Jt.clawOpen(),t.caught.length>0){for(const n of t.caught){const s=Dm(Ve,n.id);s&&(wr.push(s),Ei.burstConfetti(n.rarity==="legendary"?"#fbbf24":"#ff5ca8",28),n.rarity==="legendary"?(Jt.catchLegendary(),Rn([40,40,60,40,80])):(Jt.catchNormal(),Rn([30,35,50])))}Ci(),Zh.submit({catches:Ve.totalCatches,at:Date.now()}),ci()}t.dropFinished&&(Js+=1,t.dropFinished.caughtAny?(fu.noteRun("good"),Qh()):(km(Ve),Ci(),Jt.miss(),Rn(40),tn(ye.toastMiss),fu.noteRun("bad")),vt.getPlushCount()<=3&&Pr(!1),Js>=5&&wr.length===0&&!t.dropFinished.caughtAny&&(Js=0,mo.showInterstitial()),ci())}Aa>=1&&(Aa=0,ci()),Ei.render(vt.getSnapshot(),Ve.activeTheme,pu)}function jS(){Mi=!0,As=!1,document.body.classList.add("in-game"),Pl("game"),Jh(),jh||Pr(!1),ci(),js=performance.now(),Tl||(Tl=requestAnimationFrame(tf)),console.info("[claw-machine-3d] enterGame",{coins:Ve.coins,plushCount:vt.getPlushCount()})}function gu(){Mn(),Mi=!1,As=!1,document.body.classList.remove("in-game"),Lt.left=Lt.right=Lt.up=Lt.down=!1,vt.setMoveInput(0,0),Pl("home"),ir()}function JS(){const i=(s,o)=>{const r=re(`#${s}`),a=c=>{c.preventDefault(),Lt[o]=!0,r.classList.add("pressed"),Fn(),Jt.motorTick()},l=()=>{Lt[o]=!1,r.classList.remove("pressed"),Fn()};r.addEventListener("pointerdown",a),r.addEventListener("pointerup",l),r.addEventListener("pointerleave",l),r.addEventListener("pointercancel",l)};i("btn-left","left"),i("btn-right","right"),i("btn-up","up"),i("btn-down","down"),re("#btn-drop").addEventListener("click",()=>mu()),re("#btn-cam").addEventListener("click",()=>{const s=Ei.cycleCameraView();Al(s),Rn(15)});let e=!1,t=0;us.addEventListener("pointerdown",s=>{e=!0,t=s.clientX,us.setPointerCapture(s.pointerId)}),us.addEventListener("pointermove",s=>{if(!e)return;const o=s.clientX-t;t=s.clientX,Ei.addOrbitYaw(-o*.008)});const n=()=>{e=!1};us.addEventListener("pointerup",n),us.addEventListener("pointercancel",n),window.addEventListener("keydown",s=>{if(!Mi||As||Vi)return;const o=s.key.toLowerCase();if(o==="arrowleft"||o==="a")Lt.left=!0,re("#btn-left").classList.add("pressed"),Fn();else if(o==="arrowright"||o==="d")Lt.right=!0,re("#btn-right").classList.add("pressed"),Fn();else if(o==="arrowup"||o==="w")Lt.up=!0,re("#btn-up").classList.add("pressed"),Fn();else if(o==="arrowdown"||o==="s")Lt.down=!0,re("#btn-down").classList.add("pressed"),Fn();else if(o===" "||o==="enter")s.preventDefault(),mu();else if(o==="v"){const r=Ei.cycleCameraView();Al(r)}}),window.addEventListener("keyup",s=>{const o=s.key.toLowerCase();o==="arrowleft"||o==="a"?(Lt.left=!1,re("#btn-left").classList.remove("pressed"),Fn()):o==="arrowright"||o==="d"?(Lt.right=!1,re("#btn-right").classList.remove("pressed"),Fn()):o==="arrowup"||o==="w"?(Lt.up=!1,re("#btn-up").classList.remove("pressed"),Fn()):(o==="arrowdown"||o==="s")&&(Lt.down=!1,re("#btn-down").classList.remove("pressed"),Fn())})}function QS(){$S(),Fl(Ve),Ci(),ir(),re("#btn-sound").addEventListener("click",()=>{Jt.toggle(),ir()}),re("#btn-haptic").addEventListener("click",()=>{Ve.hapticOn=!Ve.hapticOn,Ci(),Rn(20),ir()}),re("#btn-start").addEventListener("click",()=>jS()),re("#btn-home-collection").addEventListener("click",()=>zi("modal-collection",Cl)),re("#btn-home-themes").addEventListener("click",()=>zi("modal-themes",Rl)),re("#btn-home-guide").addEventListener("click",()=>zi("modal-guide")),re("#btn-hud-coins").addEventListener("click",()=>ef()),re("#btn-hud-dex").addEventListener("click",()=>zi("modal-collection",Cl)),re("#btn-hud-themes").addEventListener("click",()=>zi("modal-themes",Rl)),re("#btn-super-grip").addEventListener("click",()=>{KS()}),re("#btn-refill-leg").addEventListener("click",()=>{ZS()}),re("#btn-refill-free").addEventListener("click",()=>{if(vt.phase!=="idle"){tn(ye.toastBusy);return}Pr(!1),tn(ye.toastRefillFree)}),re("#btn-coin-ad").addEventListener("click",()=>{YS()}),re("#btn-coin-later").addEventListener("click",()=>Mn()),re("#btn-col-close").addEventListener("click",()=>Mn()),re("#btn-themes-close").addEventListener("click",()=>Mn()),re("#btn-guide-close").addEventListener("click",()=>Mn()),re("#btn-guide-ok").addEventListener("click",()=>Mn()),re("#btn-catch-ok").addEventListener("click",()=>{Mn(),wr.length>0?Qh():Js>=5&&(Js=0,mo.showInterstitial())});for(const i of["modal-catch","modal-collection","modal-themes","modal-coins","modal-guide"])re(`#${i}`).addEventListener("click",e=>{e.target===e.currentTarget&&Mn()});JS(),hf({quitBtn:re("#btn-quit"),canPause:()=>Mi&&!Vi,onPause:()=>{As=!0},onResume:()=>{As=!1,js=performance.now()},onQuit:()=>gu()}),yf(()=>Mi&&vt.phase!=="idle"),vf(()=>Vi?(Mn(),!0):Mi?(gu(),!0):!1),pm(re("#promo"),{share:qS,message:ye.shareMsg,lang:ao}),Mm(re("#promo"),{selfId:"claw-machine",fallbackCsv:Am,lang:ao}),window.addEventListener("resize",()=>{Mi&&Jh()}),Pl("home")}QS();
