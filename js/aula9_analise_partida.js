var answered = {};

  function showSection(id, event) {
    document.querySelectorAll('.section').forEach(function(s){ s.classList.remove('active'); });
    document.querySelectorAll('.nav-tab').forEach(function(t){ t.classList.remove('active'); });
    document.getElementById(id).classList.add('active');
    if (event && event.currentTarget) event.currentTarget.classList.add('active');
  }

  function toggleCard(el) { el.classList.toggle('open'); }

  function selectRating(btn, rowId) {
    document.querySelectorAll('#' + rowId + ' .rating-btn').forEach(function(b){ b.classList.remove('selected'); });
    btn.classList.add('selected');
  }

  function salvarFicha() {
    document.getElementById('ficha-saved').classList.add('show');
    setTimeout(function(){ document.getElementById('ficha-saved').classList.remove('show'); }, 3500);
  }

  function limparFicha() {
    ['f-casa','f-visit','f-placar','f-comp','f-posse','f-chances','f-final','f-defesa','f-destaque'].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.value = '';
    });
    document.querySelectorAll('#justo-row .rating-btn').forEach(function(b){ b.classList.remove('selected'); });
    document.getElementById('ficha-saved').classList.remove('show');
  }

  function checkTask(el) {
    el.classList.toggle('done');
    updateProgress();
  }

  function updateProgress() {
    var done = document.querySelectorAll('.task-item.done').length;
    var total = document.querySelectorAll('.task-item').length;
    document.getElementById('progress-count').textContent = done + ' / ' + total;
    document.getElementById('progress-fill').style.width = (done / total * 100) + '%';
  }

  function answer(qid, btn, correct, msg) {
    if (answered[qid]) return;
    answered[qid] = correct;
    var container = document.getElementById(qid);
    var btns = container.querySelectorAll('.opt');
    btns.forEach(function(b){ b.disabled = true; });
    btn.classList.add(correct ? 'correct' : 'wrong');
    if (!correct) {
      btns.forEach(function(b){
        if (b.getAttribute('onclick').indexOf('true') > -1) b.classList.add('correct');
      });
    }
    var fb = document.getElementById(qid + '-fb');
    fb.textContent = msg;
    fb.className = 'feedback show ' + (correct ? 'correct-fb' : 'wrong-fb');

    if (Object.keys(answered).length === 5) {
      var score = Object.values(answered).filter(Boolean).length;
      document.getElementById('score-num').textContent = score + '/5';
      var msgs = ['Continue estudando — você vai chegar lá! 💪', 'Bom começo! Revise o conteúdo e tente de novo. 📖', 'Quase lá! Você está evoluindo. 👏', 'Muito bem! Você entendeu bem a aula. ⭐', 'Excelente! Parabéns, você dominou o conteúdo! 🏆'];
      document.getElementById('score-msg').textContent = msgs[score] || msgs[4];
      document.getElementById('score-card').classList.add('show');
    }
  }