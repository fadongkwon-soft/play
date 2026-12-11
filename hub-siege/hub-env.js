/* 파동권 허브 설정 — tools/hub-build.mjs 생성(siege). 손으로 고치지 말 것. */
(function () {
  var C = {"id":"siege","title":"파동권 공성전","titleEn":"FDK Siege","accent":"#B45309","isGame":true,"layout":"landscape","tabs":[{"key":"all","label":"전체","labelEn":"All","games":["castle-topple","billiards-castle","wrecking-siege"]}],"daily":{"count":2,"pool":["castle-topple","billiards-castle","wrecking-siege"],"rule":"date-seed"},"features":["daily-mission","streak"],"subtitle":"대포·당구·철퇴로 성을 무너뜨려요","subtitleEn":"Topple castles with physics","ads":{},"adsByGame":{},"games":{"castle-topple":{"game":"castle-topple","reg":"castle-topple","name":"파괴왕 공성전","nameEn":"Castle Topple","emoji":"🏰","icon":"icons/castle-topple.webp","tagline":"대포로 성을 무너뜨리는 물리 퍼즐","taglineEn":"Fire the cannon and topple the castle"},"billiards-castle":{"game":"billiards-castle","reg":"billiards-castle","name":"당구 공성전","nameEn":"Cue Ball Siege","emoji":"🎱","icon":"icons/billiards-castle.webp","tagline":"쿠션을 타고 블록 성을 무너뜨려 깃발을 쓰러뜨려요","taglineEn":"Bank shots off cushions to topple castles"},"wrecking-siege":{"game":"wrecking-siege","reg":"wrecking-siege","name":"철퇴 공성전","nameEn":"Wrecking Siege","emoji":"🏗️","icon":"icons/wrecking-siege.webp","tagline":"철퇴를 휘둘러 성을 무너뜨리는 물리 게임","taglineEn":"Swing the wrecking ball and topple castles"}}};
  window.__HUB_CFG__ = C;
  var s = document.currentScript;
  var g = s && s.getAttribute('data-hub-game');
  if (!g) return; // 허브 홈
  function clean(o) { var r = {}; for (var k in o || {}) if (o[k]) r[k] = o[k]; return r; }
  var ads = clean(C.ads); var per = clean((C.adsByGame || {})[g]); for (var k in per) ads[k] = per[k];
  window.__HUB__ = { id: C.id, game: g, page: s.getAttribute('data-hub-page') || g, home: s.getAttribute('data-hub-home') || '../../index.html', ads: ads };
})();
