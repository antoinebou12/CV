// The rules of playLine() in WordsEnigma/web/src/pages/MotDuJourPhilPage/App.tsx: six tries, exact letters first, then letters found elsewhere.
mini('wordgame', k => {
  const rounds = k.L([['TRADE', 'ERECT'], ['PIANO', 'MANIA'], ['MOUSE', 'SLEEP']], [['LIVRE', 'LEVER'], ['PIANO', 'MAMAN'], ['SUCRE', 'ASSEZ']]);
  const board = k.$('[data-board]'), input = k.$('[data-in="word"]'), TRIES = 6;
  const clean = text => text.normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
  let round = 0, guesses = [rounds[0][1]], warn = false;

  const colour = (guess, answer, fix) => {
    const found = Array(5).fill(false), marks = [...guess].map((letter, i) => (letter === answer[i] ? (found[i] = true, 'ok') : ''));
    [...guess].forEach((letter, i) => {
      if (marks[i]) return;
      for (let j = 0; j < 5; j++) if (letter === answer[j] && !found[j]) {
        marks[i] = 'near';
        if (fix) { found[j] = true; break; } // the two marks missing in the original
      }
      marks[i] ||= 'no';
    });
    return marks;
  };
  const count = (list, x) => list.filter(y => y === x).length;

  const draw = k.live(({ word, fix }) => {
    const answer = rounds[round][0], last = guesses.at(-1), won = last === answer, over = won || guesses.length === TRIES, typed = clean(word);
    board.replaceChildren();
    for (let r = 0; r < TRIES; r++) {
      const text = guesses[r] ?? (r === guesses.length && !over ? typed : ''), marks = guesses[r] ? colour(text, answer, fix) : [];
      for (let i = 0; i < 5; i++) { const box = document.createElement('span'); box.textContent = text[i] ?? ''; box.className = marks[i] ?? ''; board.append(box); }
    }
    k.$('[data-play]').disabled = input.disabled = over;
    if (won) return k.say(k.L(`${answer} it is, on try ${guesses.length} of ${TRIES}.`, `C’est bien ${answer}, à l’essai ${guesses.length} sur ${TRIES}.`));
    if (over) return k.say(k.L(`No tries left. The word was ${answer}.`, `Plus d’essai. Le mot était ${answer}.`));
    if (warn && typed.length < 5) return k.say(k.L('Type five letters first.', 'Tapez d’abord cinq lettres.'));
    const marks = colour(last, answer, fix), pick = m => [...last].filter((_, i) => marks[i] === m), list = m => pick(m).join(', ') || k.L('none', 'aucune');
    const twice = pick('near').find(l => count([...last].filter((_, i) => marks[i] !== 'no'), l) > count([...answer], l));
    k.say(k.L(`Try ${guesses.length} of ${TRIES}, ${last}. Right place: ${list('ok')}. Elsewhere: ${list('near')}.`, `Essai ${guesses.length} sur ${TRIES}, ${last}. Bonne place : ${list('ok')}. Ailleurs : ${list('near')}.`)
      + (twice ? k.L(` Careful: ${twice} is marked too many times for this answer.`, ` Attention : ${twice} est marqué trop de fois pour cette réponse.`) : ''));
  });
  k.$('[data-form]').addEventListener('submit', e => {
    e.preventDefault();
    const word = clean(input.value);
    warn = word.length < 5;
    if (!warn) { guesses.push(word); input.value = ''; }
    draw();
  });
  k.$('[data-next]').addEventListener('click', () => { round = (round + 1) % rounds.length; guesses = [rounds[round][1]]; input.value = ''; warn = false; draw(); });
});
