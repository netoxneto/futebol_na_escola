var STORAGE_KEY = 'futebol_escola_done';

function getDone() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { return []; }
}
function saveDone(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { }
}

function markDone(card) {
  // mark as done when user clicks to open
  var href = card.getAttribute('href');
  var done = getDone();
  if (!done.includes(href)) { done.push(href); saveDone(done); }
  // allow navigation
}

function applyDone() {
  var done = getDone();
  var cards = document.querySelectorAll('.aula-card');
  var count = 0;
  cards.forEach(function (card) {
    if (done.includes(card.getAttribute('href'))) {
      card.classList.add('done');
      count++;
    }
  });
  var pct = Math.round(count / cards.length * 100);
  document.getElementById('prog-bar').style.width = pct + '%';
  document.getElementById('prog-pct').textContent = count + ' / ' + cards.length + ' aulas';
}

document.addEventListener('DOMContentLoaded', () => {
  const btnReset = document.getElementById('btn-reset-progresso');
  
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      // Mensagem de confirmação amigável
      const confirmar = confirm('Tem certeza de que deseja resetar todo o seu progresso nas aulas?');
      
      if (confirmar) {
        // Remove EXATAMENTE a chave que o seu projeto usa para salvar as aulas concluídas
        localStorage.removeItem('futebol_escola_done');

        alert('Progresso resetado com sucesso!');
        window.location.reload(); // Recarrega a página para atualizar os elementos visuais
      }
    });
  }
});

applyDone();