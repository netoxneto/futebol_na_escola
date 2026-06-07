var answered = {};

  function showSection(id, event) {
    document.querySelectorAll('.section').forEach(function(s){ s.classList.remove('active'); });
    document.querySelectorAll('.nav-tab').forEach(function(t){ t.classList.remove('active'); });
    document.getElementById(id).classList.add('active');
    if (event && event.currentTarget) event.currentTarget.classList.add('active');
  }

  function toggleCard(el) { el.classList.toggle('open'); }

  function answer(qid, btn, correct, msg) {
    if (answered[qid]) return;
    answered[qid] = correct;
    var container = document.getElementById(qid);
    container.querySelectorAll('.opt').forEach(function(b){ b.disabled = true; });
    btn.classList.add(correct ? 'correct' : 'wrong');
    if (!correct) {
      container.querySelectorAll('.opt').forEach(function(b){
        if (b.getAttribute('onclick').indexOf('true') > -1) b.classList.add('correct');
      });
    }
    var fb = document.getElementById(qid + '-fb');
    fb.textContent = msg;
    fb.className = 'feedback show ' + (correct ? 'correct-fb' : 'wrong-fb');
    if (Object.keys(answered).length === 5) {
      var score = Object.values(answered).filter(Boolean).length;
      document.getElementById('score-num').textContent = score + '/5';
      var msgs = [
        'Continue estudando — você vai chegar lá! 💪',
        'Bom começo! Revise os conceitos e tente de novo. 📖',
        'Quase lá! Você está evoluindo. 👏',
        'Muito bem! Você entendeu bem a aula. ⭐',
        'Excelente! Você pensa como um analista de futebol! 🏆'
      ];
      document.getElementById('score-msg').textContent = msgs[score] || msgs[4];
      document.getElementById('score-card').classList.add('show');
    }
  }

  function salvarRespostas() {
    var textos = document.querySelectorAll('.question-textarea');
    var todas = Array.from(textos).every(function(t){ return t.value.trim().length > 0; });
    var succ = document.getElementById('save-success');
    if (!todas) {
      succ.textContent = '⚠️ Preencha todas as respostas antes de salvar.';
      succ.style.color = '#c0392b';
    } else {
      succ.textContent = '✅ Respostas salvas com sucesso!';
      succ.style.color = 'var(--green)';
    }
    succ.classList.add('show');
    setTimeout(function(){ succ.classList.remove('show'); }, 3000);
  }