/* 파동권 허브 설정 — tools/hub-build.mjs 생성(monsters). 손으로 고치지 말 것. */
(function () {
  var C = {"id":"monsters","title":"파동권 몬스터즈","titleEn":"FDK Monsters","accent":"#8B5CF6","isGame":false,"layout":"tabs","tabs":[{"key":"all","label":"전체","labelEn":"All","games":["hangul-monsters","math-monsters","english-monsters"]}],"daily":{"count":3,"pool":["hangul-monsters","math-monsters","english-monsters"],"rule":"date-seed"},"features":["daily-mission","streak","mission-pick"],"subtitle":"한글·수학·영어 몬스터 사냥","subtitleEn":"Hangul, math and English word monsters","ads":{},"adsByGame":{},"games":{"hangul-monsters":{"game":"hangul-monsters","reg":"hangul-monsters","name":"한글 몬스터","nameEn":"Hangul Monsters","emoji":"🗣️","icon":"icons/hangul-monsters.webp","tagline":"몬스터를 잡으며 배우는 한글!","taglineEn":"Say it right and catch monsters!"},"math-monsters":{"game":"math-monsters","reg":"math-monsters","name":"수학 몬스터","nameEn":"Math Monsters","emoji":"👾","icon":"icons/math-monsters.webp","tagline":"문제를 풀어 몬스터를 잡아라!","taglineEn":"Solve problems to catch monsters!"},"english-monsters":{"game":"english-monsters","reg":"english-monsters","name":"영어 몬스터","nameEn":"English Monsters","emoji":"🔤","icon":"icons/english-monsters.webp","tagline":"단어를 맞혀 몬스터를 잡아라!","taglineEn":"Know the word and catch monsters!"}},"kids":true,"notifyHour":18,"missionPick":{"ages":{"hangul-monsters":{"ko":"미취학","en":"Preschool"},"math-monsters":{"ko":"미취학~초등 저학년","en":"Preschool to early grades"},"english-monsters":{"ko":"초등~고등","en":"Elementary to high school"}}}};
  window.__HUB_CFG__ = C;
  window.__tossAdGroups = {};
  var s = document.currentScript;
  var g = s && s.getAttribute('data-hub-game');
  if (!g) return; // 허브 홈
  function clean(o) { var r = {}; for (var k in o || {}) if (o[k]) r[k] = o[k]; return r; }
  var ads = clean(C.ads); var per = clean((C.adsByGame || {})[g]); for (var k in per) ads[k] = per[k];
  window.__HUB__ = { id: C.id, game: g, page: s.getAttribute('data-hub-page') || g, home: s.getAttribute('data-hub-home') || '../../index.html', ads: ads, kids: true };
})();
