function showSection(id, btn) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
  }

  function toggleCard(el) {
    el.classList.toggle('open');
  }

  function checkSearch(el) {
    el.classList.toggle('done');
    updateProg();
  }

  function updateProg() {
    const done = document.querySelectorAll('.search-card.done').length;
    const total = document.querySelectorAll('.search-card').length;
    document.getElementById('prog-count').textContent = done + ' / ' + total;
    document.getElementById('prog-fill').style.width = (done / total * 100) + '%';
  }

  const answered = {};
  function ans(qid, btn, correct, msg) {
    if (answered[qid]) return;
    answered[qid] = correct;
    const container = document.getElementById(qid);
    container.querySelectorAll('.opt').forEach(b => b.disabled = true);
    btn.classList.add(correct ? 'correct' : 'wrong');
    if (!correct) {
      container.querySelectorAll('.opt').forEach(b => {
        if (b.getAttribute('onclick').includes('true')) b.classList.add('correct');
      });
    }
    const fb = document.getElementById(qid + '-fb');
    fb.textContent = msg;
    fb.className = 'q-fb show ' + (correct ? 'c' : 'w');

    if (Object.keys(answered).length === 6) {
      const score = Object.values(answered).filter(Boolean).length;
      document.getElementById('score-num').textContent = score + '/6';
      const msgs = [
        'Revise o conteúdo e tente de novo! 💪',
        'Continue estudando, você vai melhorar! 📖',
        'Quase lá! Você está evoluindo. 👏',
        'Bom trabalho! Você entendeu bem a aula. ⭐',
        'Muito bem! Quase perfeito! 🌟',
        'Incrível! Você gabaritou! Parabéns! 🏆'
      ];
      document.getElementById('score-msg').textContent = msgs[score] || msgs[5];
      document.getElementById('score-card').classList.add('show');
    }
  }