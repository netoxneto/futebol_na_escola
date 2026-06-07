var answered = {};

  function showSection(id, event) {
    document.querySelectorAll('.section').forEach(function(s){ s.classList.remove('active'); });
    document.querySelectorAll('.nav-tab').forEach(function(t){ t.classList.remove('active'); });
    document.getElementById(id).classList.add('active');
    if (event && event.currentTarget) event.currentTarget.classList.add('active');
  }

  function toggleCard(el) { el.classList.toggle('open'); }

  function checkTask(el) {
    el.classList.toggle('done');
    var done = document.querySelectorAll('.task-item.done').length;
    var total = document.querySelectorAll('.task-item').length;
    document.getElementById('progress-count').textContent = done + ' / ' + total;
    document.getElementById('progress-fill').style.width = (done / total * 100) + '%';
  }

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
      var msgs = ['Continue estudando — você vai chegar lá! 💪','Bom começo! Revise o conteúdo e tente de novo. 📖','Quase lá! Você está evoluindo. 👏','Muito bem! Você entendeu bem a aula. ⭐','Excelente! Parabéns, você dominou o conteúdo! 🏆'];
      document.getElementById('score-msg').textContent = msgs[score] || msgs[4];
      document.getElementById('score-card').classList.add('show');
    }
  }

  /* ─── FORMAÇÕES ─── */
  var formacoes = {
    '442': {
      name: '4-4-2',
      desc: 'Defensivamente equilibrado',
      players: [
        // goleiro
        {x:170, y:460, label:'GK'},
        // 4 defensores
        {x:60,  y:390, label:'LD'},
        {x:120, y:395, label:'ZG'},
        {x:220, y:395, label:'ZG'},
        {x:280, y:390, label:'LE'},
        // 4 meio-campistas
        {x:60,  y:300, label:'MC'},
        {x:130, y:305, label:'MC'},
        {x:210, y:305, label:'MC'},
        {x:280, y:300, label:'MC'},
        // 2 atacantes
        {x:130, y:200, label:'AT'},
        {x:210, y:200, label:'AT'}
      ]
    },
    '433': {
      name: '4-3-3',
      desc: 'Mais ofensivo',
      players: [
        {x:170, y:460, label:'GK'},
        {x:60,  y:390, label:'LD'},
        {x:120, y:395, label:'ZG'},
        {x:220, y:395, label:'ZG'},
        {x:280, y:390, label:'LE'},
        {x:100, y:305, label:'MC'},
        {x:170, y:295, label:'MC'},
        {x:240, y:305, label:'MC'},
        {x:80,  y:185, label:'PT'},
        {x:170, y:175, label:'CA'},
        {x:260, y:185, label:'PT'}
      ]
    },
    '352': {
      name: '3-5-2',
      desc: 'Controle do meio-campo',
      players: [
        {x:170, y:460, label:'GK'},
        {x:100, y:395, label:'ZG'},
        {x:170, y:400, label:'ZG'},
        {x:240, y:395, label:'ZG'},
        {x:50,  y:305, label:'AL'},
        {x:110, y:300, label:'MC'},
        {x:170, y:295, label:'MC'},
        {x:230, y:300, label:'MC'},
        {x:290, y:305, label:'AL'},
        {x:130, y:195, label:'AT'},
        {x:210, y:195, label:'AT'}
      ]
    },
    '532': {
      name: '5-3-2',
      desc: 'Mais defensivo',
      players: [
        {x:170, y:460, label:'GK'},
        {x:45,  y:385, label:'AL'},
        {x:100, y:395, label:'ZG'},
        {x:170, y:400, label:'ZG'},
        {x:240, y:395, label:'ZG'},
        {x:295, y:385, label:'AL'},
        {x:100, y:300, label:'MC'},
        {x:170, y:295, label:'MC'},
        {x:240, y:300, label:'MC'},
        {x:130, y:195, label:'AT'},
        {x:210, y:195, label:'AT'}
      ]
    }
  };

  function showFormation(key, btn) {
    document.querySelectorAll('.form-btn').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    var f = formacoes[key];
    document.getElementById('form-name').textContent = f.name;
    document.getElementById('form-desc').textContent = f.desc;
    var g = document.getElementById('players');
    g.innerHTML = '';
    f.players.forEach(function(p) {
      var isGK = p.label === 'GK';
      // círculo
      var circle = document.createElementNS('http://www.w3.org/2000/svg','circle');
      circle.setAttribute('cx', p.x);
      circle.setAttribute('cy', p.y);
      circle.setAttribute('r', '16');
      circle.setAttribute('fill', isGK ? 'rgba(255,200,0,0.9)' : 'rgba(255,255,255,0.92)');
      circle.setAttribute('stroke', isGK ? '#c8a000' : 'rgba(255,255,255,0.3)');
      circle.setAttribute('stroke-width', '1.5');
      g.appendChild(circle);
      // texto
      var text = document.createElementNS('http://www.w3.org/2000/svg','text');
      text.setAttribute('x', p.x);
      text.setAttribute('y', p.y + 4);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('font-size', '9');
      text.setAttribute('font-weight', '600');
      text.setAttribute('fill', isGK ? '#5a3a00' : '#1a6b2e');
      text.setAttribute('font-family', 'DM Sans, sans-serif');
      text.textContent = p.label;
      g.appendChild(text);
    });
  }

  // inicializar formação padrão
  showFormation('442', document.querySelector('.form-btn.active'));