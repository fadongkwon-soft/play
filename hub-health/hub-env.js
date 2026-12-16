/* 파동권 허브 설정 — tools/hub-build.mjs 생성(health). 손으로 고치지 말 것. */
(function () {
  var C = {"id":"health","title":"파동권 건강생활","titleEn":"Health Life","accent":"#F97316","isGame":false,"layout":"tabs","tabs":[{"key":"all","label":"전체","labelEn":"All","games":["exercise-count","stretch-routine","food-calorie","child-growth"]}],"daily":{"count":1,"pool":["exercise-count","stretch-routine","food-calorie","child-growth"],"rule":"date-seed"},"features":["daily-mission","streak"],"subtitle":"운동·스트레칭·칼로리·자녀 성장을 한 앱에","subtitleEn":"Workouts, stretches, calories & child growth","ads":{},"adsByGame":{},"games":{"exercise-count":{"game":"exercise-count","reg":"exercise-count","name":"홈트 카운터","nameEn":"Rep Counter Voice","emoji":"💪","icon":"icons/exercise-count.webp","tagline":"횟수·세트·휴식을 목소리로 세어 주는 홈트","taglineEn":"Counts your reps sets and rest out loud"},"stretch-routine":{"game":"stretch-routine","reg":"stretch-routine","name":"스트레칭 루틴","nameEn":"Stretch Routine","emoji":"🧘","icon":"icons/stretch-routine.webp","tagline":"부위별 3~5분 스트레칭을 그림·음성으로 따라 해요","taglineEn":"Stretch routines with pictures and voice"},"food-calorie":{"game":"food-calorie","reg":"food-calorie","name":"칼로리 사전","nameEn":"Korean Food Calories","emoji":"🍚","icon":"icons/food-calorie.webp","tagline":"음식 열량·영양 성분 찾고 먹은 것 기록하기","taglineEn":"Look up Korean food calories and log meals"},"child-growth":{"game":"child-growth","reg":"child-growth","name":"우리 애 커서 몇 cm?","nameEn":"Future Height","emoji":"📏","icon":"icons/child-growth.webp","tagline":"질병관리청 성장도표 백분위 · 예상 성인 키 · 사진 실측 계산","taglineEn":"KDCA growth percentiles · adult height prediction · photo ruler"}}};
  window.__HUB_CFG__ = C;
  var s = document.currentScript;
  var g = s && s.getAttribute('data-hub-game');
  if (!g) return; // 허브 홈
  function clean(o) { var r = {}; for (var k in o || {}) if (o[k]) r[k] = o[k]; return r; }
  var ads = clean(C.ads); var per = clean((C.adsByGame || {})[g]); for (var k in per) ads[k] = per[k];
  window.__HUB__ = { id: C.id, game: g, page: s.getAttribute('data-hub-page') || g, home: s.getAttribute('data-hub-home') || '../../index.html', ads: ads };
})();
