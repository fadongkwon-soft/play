/* 파동권 허브 설정 — tools/hub-build.mjs 생성(weekend). 손으로 고치지 말 것. */
(function () {
  var C = {"id":"weekend","title":"파동권 주말생활","titleEn":"Weekend Life","accent":"#06B6D4","isGame":false,"layout":"tabs","tabs":[{"key":"all","label":"전체","labelEn":"All","games":["travel-season","museum-map","forest-map"]}],"daily":{"count":1,"pool":["travel-season","museum-map","forest-map"],"rule":"date-seed"},"features":["daily-mission","streak"],"subtitle":"여행·박물관·휴양림을 한 앱에","subtitleEn":"Trips, museums, forests","ads":{},"adsByGame":{},"games":{"travel-season":{"game":"travel-season","reg":"travel-season","name":"여행 언제 갈까","nameEn":"Best Time to Travel","emoji":"🗓️","icon":"icons/travel-season.webp","tagline":"국내외 60곳 달마다 여행하기 좋은 정도","taglineEn":"Best months to visit 60 places by climate"},"museum-map":{"game":"museum-map","reg":"museum-map","name":"박물관 지도","nameEn":"Korea Museum Map","emoji":"🏛️","icon":"icons/museum-map.webp","tagline":"전국 박물관·미술관 찾고 방문 도장 찍기","taglineEn":"Find museums across Korea and stamp your visits"},"forest-map":{"game":"forest-map","reg":"forest-map","name":"자연휴양림 지도","nameEn":"Korea Forest Map","emoji":"🌲","icon":"icons/forest-map.webp","tagline":"전국 자연휴양림 찾고 방문 도장 찍기","taglineEn":"Find forest retreats across Korea"}}};
  window.__HUB_CFG__ = C;
  var s = document.currentScript;
  var g = s && s.getAttribute('data-hub-game');
  if (!g) return; // 허브 홈
  function clean(o) { var r = {}; for (var k in o || {}) if (o[k]) r[k] = o[k]; return r; }
  var ads = clean(C.ads); var per = clean((C.adsByGame || {})[g]); for (var k in per) ads[k] = per[k];
  window.__HUB__ = { id: C.id, game: g, page: s.getAttribute('data-hub-page') || g, home: s.getAttribute('data-hub-home') || '../../index.html', ads: ads };
})();
