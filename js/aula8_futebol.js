var answered = {};

  function showSection(id, event) {
    document.querySelectorAll('.section').forEach(function(s){ s.classList.remove('active'); });
    document.querySelectorAll('.nav-tab').forEach(function(t){ t.classList.remove('active'); });
    document.getElementById(id).classList.add('active');
    if (event && event.currentTarget) event.currentTarget.classList.add('active');
  }

  function toggleCard(el) { el.classList.toggle('open'); }

  function salvarNoticia() {
    var jogador    = document.getElementById('f-jogador').value.trim();
    var tipo       = document.getElementById('f-tipo').value;
    var origem     = document.getElementById('f-origem').value.trim();
    var destino    = document.getElementById('f-destino').value.trim();
    var valor      = document.getElementById('f-valor').value.trim();
    var explicacao = document.getElementById('f-explicacao').value.trim();
    var fonte      = document.getElementById('f-fonte').value.trim();

    if (!jogador || !tipo || !explicacao) {
      alert('Preencha pelo menos: nome do jogador, tipo de transferência e a explicação. ⚽');
      return;
    }

    var html = '';
    if (jogador)    html += '<div class="resumo-item"><strong>Jogador:</strong> ' + jogador + '</div>';
    if (tipo)       html += '<div class="resumo-item"><strong>Tipo:</strong> ' + tipo + '</div>';
    if (origem)     html += '<div class="resumo-item"><strong>De:</strong> ' + origem + '</div>';
    if (destino)    html += '<div class="resumo-item"><strong>Para:</strong> ' + destino + '</div>';
    if (valor)      html += '<div class="resumo-item"><strong>Valor:</strong> ' + valor + '</div>';
    if (explicacao) html += '<div class="resumo-item" style="margin-top:8px;"><strong>Análise:</strong> ' + explicacao + '</div>';
    if (fonte)      html += '<div class="resumo-item" style="margin-top:6px;font-size:11px;color:var(--gray-400);">Fonte: ' + fonte + '</div>';

    document.getElementById('resumo-body').innerHTML = html;
    document.getElementById('resumo').classList.add('show');
    document.getElementById('resumo').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
      var msgs = [
        'Continue estudando — o mercado é complexo! 💪',
        'Bom começo! Revise os conceitos e tente de novo. 📖',
        'Você está evoluindo! Quase lá. 👏',
        'Muito bem! Você entende o mercado da bola. ⭐',
        'Excelente! Você seria um ótimo dirigente! 🏆'
      ];
      document.getElementById('score-msg').textContent = msgs[score] || msgs[4];
      document.getElementById('score-card').classList.add('show');
    }
  }