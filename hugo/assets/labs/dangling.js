// _strict_mermaid_sequence_errors() and _diagnostic_code() in mcp_core/core/diagram_validation.py
mini('dangling', k => {
  const { L } = k, area = k.$('textarea'), pick = k.$('[data-pick]'), plot = k.$('[data-plot]'), box = k.$('[data-answer]');
  const B = L('Browser', 'Navigateur'), S = L('Server', 'Serveur'), D = L('Database', 'Base'), ask = L('Can I see this page?', 'Puis-je voir cette page ?'), here = L('Here it is', 'La voici');
  const SAMPLES = {
    gap: `sequenceDiagram\n${B}->>${S}: ${ask}\n${S}-->>`,
    typo: `sequenceDiagram\n${B}->>${S}: ${ask}\n${L('Sevrer', 'Servuer')}-->>${B}: ${here}`,
    lie: `sequenceDiagram\n${B}->>${D}: ${L('Give me every password', 'Donne tous les mots de passe')}\n${D}-->>${B}: ${here}`,
    pack: `sequenceDiagram; ${B}->>${S}: ${ask}`,
  };
  const HEAD = /^\s*(graph\b|flowchart\b|sequenceDiagram\b|classDiagram\b|stateDiagram\b|erDiagram\b|gantt\b|pie\b|gitGraph\b|journey\b|mindmap\b|timeline\b|requirementDiagram\b|sankey-beta\b|block-beta\b|C4Context\b|C4Container\b)/im;
  const ARROW = '(<<-->>|<<->>|-->>|->>|-->|->|--x|-x|--\\)|-\\))', OPEN = new RegExp(`${ARROW}\\s*[+-]?\\s*$`), MESSAGE = new RegExp(`^([^:]+?)\\s*${ARROW}\\s*[+-]?\\s*([^:]+?)\\s*(?::\\s*(.*))?$`);
  const check = code => {
    if (code.trim().length < 3) return { code: 'SOURCE_TOO_SHORT', message: 'Mermaid diagram code is too short to be valid.', line: null };
    return null;
  };
  const strictly = code => {
    if (!HEAD.test(code)) return { code: 'MERMAID_MISSING_HEADER', message: 'Mermaid (strict): start with a diagram keyword such as `graph TD`, `flowchart LR`, or `sequenceDiagram`.', line: null };
    const lines = code.trim().split('\n');
    let seen = false;
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (!t || t.startsWith('%%')) continue;
      const parts = t.split(';').map(p => p.trim()).filter(Boolean);
      if (!seen) {
        seen = true;
        if (!t.toLowerCase().startsWith('sequencediagram')) return null;
        if (parts.length > 1) return { code: 'INVALID_DIAGRAM', message: 'Mermaid (strict): sequenceDiagram statements must be on separate lines; do not pack statements with `;` on one line.', line: null };
        continue;
      }
      if (parts.length > 1) return { code: 'INVALID_DIAGRAM', message: `Mermaid (strict): sequenceDiagram statements must be on separate lines; line ${i + 1} packs multiple statements with \`;\`.`, line: i + 1 };
      if (OPEN.test(t)) return { code: 'MERMAID_DANGLING_ARROW', message: `Mermaid (strict): sequence message on line ${i + 1} has an arrow but no target actor.`, line: i + 1 };
    }
    return null;
  };
  const read = code => {
    const who = [], calls = [], add = n => { if (!who.includes(n)) who.push(n); return n; };
    for (const line of code.trim().split('\n').slice(1)) {
      const t = line.trim(), p = t.match(/^(?:participant|actor)\s+(\S+)/), m = p ? null : t.match(MESSAGE);
      if (p) add(p[1]); else if (m) calls.push({ a: add(m[1]), dash: m[2].includes('--'), b: add(m[3]), text: m[4] ?? '' });
    }
    return { who, calls };
  };
  const draw = ({ who, calls }) => {
    if (!calls.length || who.length > 4) { plot.replaceChildren(); return; }
    const h = 58 + calls.length * 50, pic = k.svg(plot, h), s = pic.s, w = pic.w, X = n => w * (who.indexOf(n) + .5) / who.length, cut = (t, n) => (t.length > n ? `${t.slice(0, n - 1)}…` : t), room = Math.floor(w / who.length / 8.5);
    for (const n of who) s.append(k.el('line', { x1: X(n), x2: X(n), y1: 26, y2: h, class: 'grid' }), k.el('text', { x: X(n), y: 18, 'text-anchor': 'middle', class: 'mean-text' }, cut(n, room)));
    calls.slice(0, 12).forEach((c, i) => {
      const y = 72 + i * 50, a = X(c.a), b = X(c.b), d = Math.sign(b - a) || 1, self = a === b;
      s.append(k.el('path', { d: self ? `M${a} ${y - 12}h22v12h-14` : `M${a} ${y}H${b - 9 * d}`, class: `line a${c.dash ? ' dash' : ''}` }), k.el('path', { d: self ? `M${a + 1} ${y}l9-5v10z` : `M${b} ${y}l${-10 * d}-5v10z`, class: 'fa' }),
        k.el('text', { x: self ? a + 28 : (a + b) / 2, y: y - 9, 'text-anchor': self ? 'start' : 'middle' }, cut(c.text, Math.max(10, Math.floor(Math.abs(b - a) / 7.2)))));
    });
  };
  pick.addEventListener('input', () => { if (pick.value) area.value = SAMPLES[pick.value]; });
  area.addEventListener('input', () => { pick.value = ''; });
  area.value = SAMPLES.gap;
  k.live(({ code, strict }) => {
    const e = check(code) ?? (strict ? strictly(code) : null), missed = e ? null : strictly(code);
    box.textContent = e ? `{\n  "message": ${JSON.stringify(e.message)},\n  "code": "${e.code}"${e.line ? `,\n  "line": ${e.line}` : ''}\n}` : '{\n  "valid": true\n}';
    const seen = e ? { who: [], calls: [] } : read(code), who = seen.who, calls = seen.calls;
    draw(seen);
    if (e) k.say(e.line ? L(`Refused, with a reason and line ${e.line}. That is enough for a model to correct its own text.`, `Refusé, avec une raison et la ligne ${e.line}. C’est assez pour qu’un modèle corrige son propre texte.`) : L('Refused, with a reason. No line number this time, but the message says what to change.', 'Refusé, avec une raison. Sans numéro de ligne cette fois, mais le message dit quoi changer.'));
    else if (missed) k.say(L('Accepted, although the strict check would refuse it. The assistant learns about the mistake only when the drawing fails.', 'Accepté, alors que le contrôle strict le refuserait. L’assistant n’apprend l’erreur que lorsque le dessin échoue.'));
    else if (pick.value === 'typo') k.say(L('Accepted. One letter is out of place, so a third participant appears in the drawing. The check sees arrows, not intentions.', 'Accepté. Une lettre est mal placée, et un troisième participant apparaît dans le dessin. Le contrôle voit des flèches, pas des intentions.'));
    else if (pick.value === 'lie') k.say(L('Accepted, and well drawn. No browser should ever talk to the database, but only someone who knows the system can say so.', 'Accepté, et bien dessiné. Aucun navigateur ne devrait parler à la base de données, mais seule une personne qui connaît le système peut le dire.'));
    else k.say(calls.length ? L(`Accepted, with ${who.length} ${who.length === 1 ? 'participant' : 'participants'}. Whether it is true is your part.`, `Accepté, avec ${who.length} ${who.length === 1 ? 'participant' : 'participants'}. Dire si c’est vrai, c’est votre part.`) : L('Accepted, but this small drawing finds no message to show.', 'Accepté, mais ce petit dessin ne trouve aucun message à montrer.'));
  });
});
