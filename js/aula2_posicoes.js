var answered = {};

  var posInfos = {
    goleiro:  { nome: 'Goleiro (GK)', desc: 'Defende o gol. Único jogador que pode usar as mãos, somente dentro da grande área.' },
    zagueiro: { nome: 'Zagueiro (ZAG)', desc: 'Protege a defesa. Briga por bolas aéreas e fecha espaços para os atacantes adversários.' },
    lateral:  { nome: 'Lateral (LAT)', desc: 'Atua pelos lados do campo. Sobe para o ataque e retorna para defender — muita resistência física.' },
    volante:  { nome: 'Volante (VOL)', desc: 'Marca e ajuda na saída de bola. É o "filtro" defensivo do meio-campo.' },
    meia:     { nome: 'Meio-campista (MEI)', desc: 'Organiza as jogadas. Liga a defesa ao ataque com passes precisos e visão de jogo.' },
    atacante: { nome: 'Atacante (ATA)', desc: 'Busca fazer gols. Atua perto da área adversária com velocidade e finalização.' }
  };

  function showSection(id, btn) {
    document.querySelectorAll('.section').forEach(function(s){ s.classList.remove('active'); });
    document.querySelectorAll('.nav-tab').forEach(function(t){ t.classList.remove('active'); });
    document.getElementById(id).classList.add('active');
    if (btn) btn.classList.add('active');
  }

  function toggleCard(el) {
    el.classList.toggle('open');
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

  var activePos = null;

  function filterPos(pos, btn) {
    document.querySelectorAll('.pos-btn').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    activePos = pos === 'todos' ? null : pos;
    renderJogadores();
    var infoBox = document.getElementById('pos-info-box');
    if (activePos && posInfos[activePos]) {
      document.getElementById('pos-info-name').textContent = posInfos[activePos].nome;
      document.getElementById('pos-info-desc').textContent = posInfos[activePos].desc;
      infoBox.classList.add('show');
    } else {
      infoBox.classList.remove('show');
    }
  }

  function selectJogador(el) {
    var pos = el.getAttribute('data-pos');
    activePos = activePos === pos ? null : pos;
    document.querySelectorAll('.pos-btn').forEach(function(b){ b.classList.remove('active'); });
    if (activePos) {
      document.querySelectorAll('.pos-btn').forEach(function(b){
        if (b.getAttribute('onclick') && b.getAttribute('onclick').indexOf("'" + activePos + "'") > -1) b.classList.add('active');
      });
    } else {
      document.querySelector('.all-btn').classList.add('active');
    }
    renderJogadores();
    var infoBox = document.getElementById('pos-info-box');
    if (activePos && posInfos[activePos]) {
      document.getElementById('pos-info-name').textContent = posInfos[activePos].nome;
      document.getElementById('pos-info-desc').textContent = posInfos[activePos].desc;
      infoBox.classList.add('show');
    } else {
      infoBox.classList.remove('show');
    }
  }

  function renderJogadores() {
    var jogadores = document.querySelectorAll('#campo-svg .jogador');
    jogadores.forEach(function(j) {
      var pos = j.getAttribute('data-pos');
      var circle = j.querySelector('circle');
      var isActive = !activePos || pos === activePos;
      if (isActive) {
        circle.setAttribute('fill', pos === activePos ? '#4ade80' : '#1a6b2e');
        circle.setAttribute('stroke', 'white');
        circle.setAttribute('r', pos === activePos ? '20' : '18');
        j.style.opacity = '1';
        var texts = j.querySelectorAll('text');
        texts.forEach(function(t){ t.setAttribute('fill', pos === activePos ? '#0f4d1e' : 'white'); });
        if (pos === activePos) {
          texts[1] && texts[1].setAttribute('fill', 'rgba(15,77,30,0.8)');
        }
      } else {
        circle.setAttribute('fill', '#1a6b2e');
        circle.setAttribute('r', '18');
        j.style.opacity = '0.3';
        var texts = j.querySelectorAll('text');
        texts.forEach(function(t){ t.setAttribute('fill', 'white'); });
      }
    });
  }