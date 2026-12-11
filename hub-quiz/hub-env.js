/* 파동권 허브 설정 — tools/hub-build.mjs 생성(quiz). 손으로 고치지 말 것. */
(function () {
  var C = {"id":"quiz","title":"파동권 퀴즈한마당","titleEn":"FDK Quiz Fest","accent":"#6366F1","isGame":false,"layout":"tabs","tabs":[{"key":"all","label":"전체","labelEn":"All","games":["quiz-battle","chosung-quiz","twenty-q","nonsense-quiz"]}],"daily":{"count":2,"pool":["quiz-battle","chosung-quiz","twenty-q","nonsense-quiz"],"rule":"date-seed"},"features":["daily-mission","streak","shared-participants"],"subtitle":"모여서 즐기는 퀴즈 대결","subtitleEn":"Party quiz games","ads":{},"adsByGame":{},"games":{"quiz-battle":{"game":"quiz-battle","reg":"quiz-battle","name":"상식 대결","nameEn":"Trivia Battle","emoji":"❓","icon":"icons/quiz-battle.webp","tagline":"역사·경제·과학·지리 4지선다 퀴즈 대결","taglineEn":"Four-choice trivia showdown for groups"},"chosung-quiz":{"game":"chosung-quiz","reg":"chosung-quiz","name":"초성 퀴즈","nameEn":"Chosung Quiz","emoji":"🔤","icon":"icons/chosung-quiz.webp","tagline":"초성만 보고 단어 맞히기 혼자·여럿이","taglineEn":"Guess Korean words from initials"},"twenty-q":{"game":"twenty-q","reg":"twenty-q","name":"스무고개","nameEn":"Twenty Questions","emoji":"🔍","icon":"icons/twenty-q.webp","tagline":"질문 스무 번 안에 정답 맞히기","taglineEn":"Guess the word in twenty questions"},"nonsense-quiz":{"game":"nonsense-quiz","reg":"nonsense-quiz","name":"넌센스 퀴즈","nameEn":"Nonsense Quiz","emoji":"💡","icon":"icons/nonsense-quiz.webp","tagline":"말장난으로 웃는 넌센스 문제 300개","taglineEn":"Korean pun riddles for a laugh"}}};
  window.__HUB_CFG__ = C;
  var s = document.currentScript;
  var g = s && s.getAttribute('data-hub-game');
  if (!g) return; // 허브 홈
  function clean(o) { var r = {}; for (var k in o || {}) if (o[k]) r[k] = o[k]; return r; }
  var ads = clean(C.ads); var per = clean((C.adsByGame || {})[g]); for (var k in per) ads[k] = per[k];
  window.__HUB__ = { id: C.id, game: g, page: s.getAttribute('data-hub-page') || g, home: s.getAttribute('data-hub-home') || '../../index.html', ads: ads };
  if (window.TossAdsBridge) {
    window.__HUB__.tossNongame = true;
    var st = document.createElement('style');
    st.textContent = ".hud-quit{display:none!important}";
    (document.head || document.documentElement).appendChild(st);
  }
})();
