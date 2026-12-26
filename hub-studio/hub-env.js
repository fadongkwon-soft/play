/* 파동권 허브 설정 — tools/hub-build.mjs 생성(studio). 손으로 고치지 말 것. */
(function () {
  var C = {"id":"studio","title":"파동권 스튜디오","titleEn":"FDK Studio","accent":"#F97316","isGame":false,"layout":"tabs","tabs":[{"key":"all","label":"전체","labelEn":"All","games":["dotpocket","pocket-synth","tukmemo"]}],"daily":{"count":1,"pool":["dotpocket","pocket-synth","tukmemo"],"rule":"date-seed"},"features":["daily-mission","streak"],"subtitle":"레트로 카메라·즉흥 악기·초고속 메모를 한 앱에","subtitleEn":"Retro camera, pocket synth & instant notes","ads":{},"adsByGame":{},"games":{"dotpocket":{"game":"dotpocket","reg":"dotpocket","name":"도트포켓","nameEn":"DotPocket","emoji":"📷","icon":"icons/dotpocket.webp","tagline":"영수증·일회용 필름·4색 도트·2003 피처폰 감성의 1-탭 레트로 카메라","taglineEn":"1-tap retro toy camera: receipt · film · dot & 2003 VGA"},"pocket-synth":{"game":"pocket-synth","reg":"pocket-synth","name":"포켓 신스","nameEn":"Pocket Synth","emoji":"🎹","icon":"icons/pocket-synth.webp","tagline":"아무 데나 톡톡 누르면 완성되는 한 손 즉흥 악기","taglineEn":"Tap anywhere to jam in tune — one-hand synth pad"},"tukmemo":{"game":"tukmemo","reg":"tukmemo","name":"툭메모","nameEn":"TukMemo","emoji":"📝","icon":"icons/tukmemo.webp","tagline":"생각나면 바로 툭 적어두는 초고속 미니멀 메모·할 일","taglineEn":"Ultra-fast minimalist notes & daily checklist"}}};
  window.__HUB_CFG__ = C;
  var s = document.currentScript;
  var g = s && s.getAttribute('data-hub-game');
  if (!g) return; // 허브 홈
  function clean(o) { var r = {}; for (var k in o || {}) if (o[k]) r[k] = o[k]; return r; }
  var ads = clean(C.ads); var per = clean((C.adsByGame || {})[g]); for (var k in per) ads[k] = per[k];
  window.__HUB__ = { id: C.id, game: g, page: s.getAttribute('data-hub-page') || g, home: s.getAttribute('data-hub-home') || '../../index.html', ads: ads };
})();
