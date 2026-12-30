function checkQuiz() {
  const answers = {
    q1: 'b',
    q2: 'b',
    q3: 'b',
    q4: 'b'
  };

  let score = 0;
  let total = Object.keys(answers).length;

  for (let q in answers) {
    const selected = document.querySelector(`input[name="${q}"]:checked`);
    if (selected && selected.value === answers[q]) {
      score++;
    }
  }

  const result = document.getElementById('result');
  result.classList.add('show');
  result.classList.remove('good', 'ok', 'bad');

  if (score === total) {
    result.classList.add('good');
    result.innerHTML = `🎉 Perfect! ${score}/${total}. You're ready to explore Banff responsibly. Enjoy the park!`;
  } else if (score >= total / 2) {
    result.classList.add('ok');
    result.innerHTML = `Good effort — ${score}/${total}. Review the sections above and you'll be all set.`;
  } else {
    result.classList.add('bad');
    result.innerHTML = `${score}/${total}. Please re-read the wildlife, fire, and litter rules before heading out. The park depends on visitors like you!`;
  }
}