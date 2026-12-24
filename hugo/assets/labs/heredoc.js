// install.sh writes its zsh theme with `cat > … << EOF`: bash replaces the $names first, zsh reads what is left.
mini('heredoc', k => {
  const { L } = k, area = k.$('[data-in="line"]'), theme = area.value, me = L('you', 'vous');
  const HOME = `/home/${me}`, TOKEN = /\\(\$)|\$(fg_bold|fg)\[(green|yellow)\]|\$\{(USER|HOME|reset_color)\}|\$(USER|HOME|reset_color)(?![\w[])|\$(?=\s|$)|(?!\\\\)[^$]/y;
  const ESC = '\u001b'; // Stands for a terminal colour code: ESC + letter.
  // Both shells turn \$ into $ here: bash in an unquoted block, zsh when a theme fills its prompt.
  const expand = (text, value) => {
    let result = '';
    for (TOKEN.lastIndex = 0; TOKEN.lastIndex < text.length;) {
      const at = TOKEN.lastIndex, m = TOKEN.exec(text);
      if (!m) throw text.slice(at).match(/^(?:\\\\|\$(?:\{[^}]*\}?|\(?\w*(?:\[\w*\]?)?))/)[0];
      const name = m[2] || m[4] || m[5];
      result += m[1] ?? (name ? value(name, m[3]) : m[0]);
    }
    return result;
  };
  const inBash = (name, colour) => ({ USER: me, HOME })[name] ?? (colour ? `[${colour}]` : '');
  const inZsh = (name, colour) => ({ USER: me, HOME, reset_color: `${ESC}0` })[name] ?? ESC + (name === 'fg_bold' ? colour[0].toUpperCase() : colour[0]);
  const CODES = { '%n': me, '%m': L('laptop', 'portable'), '%~': '~/projects/site', '%2~': 'projects/site', '%#': '%', '%%': '%', '%{': '', '%}': '', '%B': `${ESC}B`, '%b': `${ESC}b`, '%F{green}': `${ESC}g`, '%F{yellow}': `${ESC}y`, '%f': `${ESC}f` };
  const prompt = text => text.replace(/%(?:F\{\w*\}|2~|[^]|$)/g, code => { if (!(code in CODES)) throw code; return CODES[code]; });
  const paint = (box, text) => {
    let colour = '', bold = false, seen = false;
    box.replaceChildren(...text.split(ESC).map((part, i) => {
      const c = i ? part[0] : '', span = document.createElement('span');
      if (c === '0') { colour = ''; bold = false; } else if (c === 'f') colour = ''; else if (/[gy]/i.test(c)) colour = c.toLowerCase();
      if (/[GYB]/.test(c)) bold = true; else if (c === 'b') bold = false;
      span.className = `${colour && `is-${colour}`} ${bold ? 'is-bold' : ''}`;
      span.textContent = i ? part.slice(1) : part;
      seen ||= Boolean(colour && span.textContent.trim());
      return span;
    }));
    return seen;
  };
  k.live(({ line, quotes }) => {
    const file = k.$('[data-file]'), shown = k.$('[data-prompt]'), text = line.replace(/\n/g, ''), quoted = quotes === 'yes';
    try {
      const bad = text.match(/['`]/);
      if (bad) throw bad[0];
      const plain = expand(text, inBash), written = quoted ? text : plain, coloured = paint(shown, prompt(expand(written, inZsh)));
      file.textContent = `PROMPT='${written}'`;
      const lost = [...text.matchAll(/(\\\$)|\$\{?(fg_bold|fg|reset_color)/g)].filter(m => m[2]).length, escaped = /\\\$/.test(text), left = plain.match(/\[(green|yellow)\]/);
      k.say(!/\$/.test(text) ? L('No $ in the line, so bash has nothing to replace. With or without quotes, the file is the same.', 'Aucun $ dans la ligne\u00a0: bash n’a rien à remplacer. Avec ou sans apostrophes, le fichier est le même.')
        : quoted && escaped ? L('Two protections are one too many. The quotes copy the backslash too, so zsh takes the $ as an ordinary character and prints the name.', 'Deux protections, c’est une de trop. Les apostrophes copient aussi la barre oblique\u00a0: zsh prend le $ pour un simple caractère et affiche le nom.')
          : quoted ? L(`Copied letter for letter. zsh finds the names it knows${coloured ? ', and the colour is back' : ''}. Two small quotes made the difference.`, `Copié à la lettre. zsh retrouve les noms qu’il connaît${coloured ? ', et la couleur revient' : ''}. Deux petites apostrophes ont fait la différence.`)
            : lost ? L(`Bash does not know these colour names, so it wrote nothing in their place, without any error.${left ? ` What was left, ${left[0]}, is now ordinary text in the prompt.` : ''}`, `Bash ne connaît pas ces noms de couleurs\u00a0: il a écrit du vide à leur place, sans aucune erreur.${left ? ` Ce qui restait, ${left[0]}, est maintenant du texte ordinaire dans l’invite.` : ''}`)
              : escaped ? L('Each backslash protects its $, and bash removes it while writing. The result is the same as with quotes, but forgetting one is enough to break it.', 'Chaque barre oblique protège son $, et bash la retire en écrivant. Le résultat est le même qu’avec les apostrophes, mais en oublier une suffit à tout casser.')
                : L('Bash did know this name, so its value was written once and for all. zsh will never ask again.', 'Bash connaissait ce nom\u00a0: sa valeur est écrite une fois pour toutes. zsh ne la redemandera jamais.'));
    } catch (what) {
      if (typeof what !== 'string') throw what;
      file.textContent = shown.textContent = '…';
      k.say(what === "'" ? L('An apostrophe would close PROMPT=\'…\' too early. Remove it to continue.', 'Une apostrophe fermerait PROMPT=\'…\' trop tôt. Retirez-la pour continuer.')
        : L(`This demo does not know ${what} and will not guess. The note below lists what it understands.`, `Cette démo ne connaît pas ${what} et ne devinera pas. La note plus bas dit ce qu’elle comprend.`));
    }
  });
  const put = text => { area.value = text; area.dispatchEvent(new Event('input', { bubbles: true })); };
  k.$('[data-escape]').addEventListener('click', () => put(area.value.replace(/\\?\$/g, '\\$')));
  k.$('[data-reset]').addEventListener('click', () => put(theme));
});
