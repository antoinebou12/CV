// The checks of validate_sql() in helpers/common/ckan_api.py, in the same order, with a tokenizer in place of sqlglot.
mini('sqlguard', k => {
  const { L } = k, area = k.$('textarea'), pick = k.$('[data-pick]'), list = k.$('[data-steps]');
  const SAMPLES = {
    hidden: 'WITH gone AS (DELETE FROM trees RETURNING *)\nSELECT COUNT(*) FROM gone',
    count: 'SELECT species, COUNT(*) AS n FROM trees\nGROUP BY species ORDER BY n DESC LIMIT 5',
    drop: 'DROP TABLE trees', two: 'SELECT * FROM trees; DROP TABLE trees',
    into: 'SELECT * INTO my_trees FROM trees', shop: "SELECT * FROM shops WHERE name = 'Copy Nova'",
  };
  const FORBIDDEN = /\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|TRUNCATE|GRANT|REVOKE|EXEC|EXECUTE|COPY|MERGE)\b/i;
  // Words that may stand before "(" in a query this copy can judge.
  const KNOWN = /^(SELECT|FROM|WHERE|AND|OR|NOT|IN|AS|ON|USING|BY|HAVING|EXISTS|ANY|ALL|SOME|UNION|INTERSECT|EXCEPT|JOIN|LATERAL|OVER|FILTER|WHEN|THEN|ELSE|DISTINCT|LIMIT|COUNT|SUM|AVG|MIN|MAX|ROUND|ABS|LOWER|UPPER|LENGTH|TRIM|COALESCE|NULLIF|CAST|EXTRACT)$/;
  const quoted = x => /^['"]/.test(x);
  const judge = sql => {
    if (/--|\/\*|\$\$|\\/.test(sql)) return { unsure: L('This small copy reads neither comments nor special quotes. Remove them to test your query.', 'Cette petite copie ne lit ni les commentaires ni les guillemets spéciaux. Retirez-les pour tester votre requête.') };
    const clean = sql.trim().replace(/;+$/, '').trim(), raw = (clean.match(/'(?:[^']|'')*'|"(?:[^"]|"")*"|[\p{L}_][\p{L}\p{N}_$]*|\d+(?:\.\d+)?|\S/gu) ?? []), t = raw.filter(x => x !== ';'), up = t.map(x => x.toUpperCase());
    if (!t.length) return { at: 2, why: 'select' };
    let depth = 0, broken = t.includes("'") || t.includes('"');
    const top = up.map(x => { if (x === ')' && --depth < 0) broken = true; const d = depth; if (x === '(') depth++; return d === 0; });
    if (depth || broken) return { at: 0, why: 'read' };
    if (raw.filter((x, i) => x !== ';' && (!i || raw[i - 1] === ';')).length > 1) return { at: 1, why: 'one' };
    const verb = up[0] === 'WITH' ? up.find((x, i) => top[i] && /^(SELECT|INSERT|UPDATE|DELETE|MERGE)$/.test(x)) : up[0];
    if (verb === '(') return { unsure: L('This small copy cannot read a query that starts with a parenthesis.', 'Cette petite copie ne sait pas lire une requête qui commence par une parenthèse.') };
    if (verb !== 'SELECT') return { at: 2, why: 'select' };
    if (up.some((x, i) => x === 'INTO' && !/^(INSERT|MERGE)$/.test(up[i - 1] ?? ''))) return { at: 3, why: 'into' };
    const word = clean.match(FORBIDDEN);
    if (word) return { at: 4, why: 'word', word: word[0].toUpperCase(), text: !t.some(x => !quoted(x) && FORBIDDEN.test(x)) };
    if (up.some((x, i) => up[i + 1] === '(' && /^[\p{L}_"]/u.test(x) && !KNOWN.test(x))) return { unsure: L('This small copy knows only a few common functions, such as COUNT and LOWER. Try one of those.', 'Cette petite copie ne connaît que quelques fonctions courantes, comme COUNT et LOWER. Essayez l’une d’elles.') };
    return { at: 5 };
  };
  const RULES = [L('It can be read as SQL', 'Elle se lit comme du SQL'), L('It holds a single command', 'Elle contient une seule commande'), L('That command is a read (SELECT)', 'Cette commande est une lecture (SELECT)'), L('It creates no table (INTO)', 'Elle ne crée pas de table (INTO)'), L('It holds no forbidden word', 'Elle ne contient aucun mot interdit')];
  const STATE = { ok: L('Passed', 'Passé'), no: L('Refused', 'Refusé'), wait: L('Not judged', 'Pas jugé') };
  const WHY = {
    read: () => L('Refused. A quote or a parenthesis is not paired, so the query cannot be read.', 'Refusé. Un guillemet ou une parenthèse n’a pas sa paire\u00a0: la requête est illisible.'),
    one: () => L('Refused. The first command may be harmless, but another one waits behind the semicolon.', 'Refusé. La première commande est peut-être sans danger, mais une autre attend derrière le point-virgule.'),
    select: () => L('Refused. This rule holds no list of bad commands. It accepts a read, and nothing else.', 'Refusé. Cette règle ne contient aucune liste de mauvaises commandes. Elle accepte une lecture, et rien d’autre.'),
    into: () => L('Refused. It starts with SELECT like a read, but INTO would create a table.', 'Refusé. Elle commence par SELECT comme une lecture, mais INTO créerait une table.'),
    word: r => (r.text ? L(`Refused, though nothing was dangerous. ${r.word} is only part of a name or a text you look for. This last filter sees words, not their meaning.`, `Refusé, et pourtant rien n’était dangereux. ${r.word} fait seulement partie d’un nom ou d’un texte cherché. Ce dernier filtre voit les mots, pas leur sens.`)
      : L(`Refused at the very last step. The query passes for a read everywhere else, and only the list of forbidden words catches ${r.word}.`, `Refusé à la toute dernière étape. La requête passe pour une lecture partout ailleurs, et seule la liste des mots interdits attrape ${r.word}.`)),
  };
  pick.addEventListener('input', () => { if (pick.value) area.value = SAMPLES[pick.value]; });
  area.addEventListener('input', () => { pick.value = ''; });
  area.value = SAMPLES.hidden;
  k.live(({ sql }) => {
    const r = judge(sql);
    list.replaceChildren(...RULES.map((rule, i) => {
      const li = document.createElement('li'), b = document.createElement('b');
      li.className = r.unsure || i > r.at ? 'wait' : i < r.at ? 'ok' : 'no';
      li.textContent = rule; b.textContent = STATE[li.className];
      li.append(b);
      return li;
    }));
    k.say(r.unsure ?? WHY[r.why]?.(r) ?? L('Accepted. The query only reads, so it leaves for the portal, which applies its own permissions.', 'Accepté. La requête ne fait que lire\u00a0: elle part vers le portail, qui applique ses propres permissions.'));
  });
});
