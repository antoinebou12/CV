// The section rule of applySpecPatch() in Spec-Driven-Helper: a changed answer reopens every approved section that depends on it, directly or not.
mini('ripple', k => {
  const { L } = k, box = k.$('[data-sections]'), S = [
    ['discovery', 'Business and discovery', 'Métier et découverte', []],
    ['scope', 'Scope and requirements', 'Périmètre et exigences', ['discovery']],
    ['workflows', 'Users and workflows', 'Utilisateurs et processus', ['scope']],
    ['architecture', 'Architecture', 'Architecture', ['scope', 'workflows']],
    ['data', 'Data and APIs', 'Données et API', ['architecture', 'workflows']],
    ['quality', 'Nonfunctional requirements', 'Exigences non fonctionnelles', ['scope', 'architecture']],
    ['security', 'Security and privacy', 'Sécurité et confidentialité', ['architecture', 'data']],
    ['design', 'UX and design system', 'UX et système de design', ['workflows']],
    ['technology', 'Technology and tooling', 'Technologies et outils', ['architecture', 'quality']],
    ['conventions', 'Engineering conventions', 'Conventions de développement', ['technology', 'architecture']],
    ['testing', 'Testing and quality', 'Tests et qualité', ['scope', 'quality', 'security']],
    ['delivery', 'Delivery and environments', 'Livraison et environnements', ['architecture', 'technology']],
    ['operations', 'Operations', 'Exploitation', ['quality', 'delivery']],
    ['governance', 'Governance and handoff', 'Gouvernance et transmission', ['scope']],
  ].map(([id, en, fr, needs]) => ({ id, name: L(en, fr), needs }));
  let changed = null;
  const reached = id => {
    const hit = new Set([id]);
    for (let grew = true; grew;) {
      grew = false;
      for (const s of S) if (!hit.has(s.id) && s.needs.some(n => hit.has(n))) { hit.add(s.id); grew = true; }
    }
    return hit;
  };
  const words = { ok: L('Approved', 'Approuvée'), again: L('Review again', 'À relire'), draft: L('Changed', 'Modifiée') };
  const tiles = S.map(s => {
    const b = document.createElement('button'), name = document.createElement('b'), state = document.createElement('span');
    b.type = 'button'; b.dataset.id = s.id; name.textContent = s.name; b.append(name, state);
    b.addEventListener('click', () => { changed = s; draw(); });
    return b;
  });
  const reset = k.$('[data-reset]');
  box.replaceChildren(...tiles);
  const draw = k.live(() => {
    const hit = changed ? reached(changed.id) : new Set();
    tiles.forEach((b, i) => {
      const state = !hit.has(S[i].id) ? 'ok' : S[i] === changed ? 'draft' : 'again';
      b.dataset.state = state; b.lastChild.textContent = words[state]; b.setAttribute('aria-pressed', S[i] === changed);
    });
    reset.disabled = !changed;
    if (!changed) return k.say(L('All 14 sections are approved. Pick the one where an answer changes.', 'Les 14 sections sont approuvées. Choisissez celle où une réponse change.'));
    const n = hit.size - 1, direct = S.filter(s => s.needs.includes(changed.id)).length, name = changed.name;
    if (!n) return k.say(L(`Only “${name}” has to be approved again. No other section relies on it.`, `Seule « ${name} » est à approuver de nouveau. Aucune autre section ne s’appuie sur elle.`));
    const why = direct < n
      ? L(`Only ${direct === 1 ? 'one relies' : `${direct} rely`} on it directly. The rest follow from there.`, `${direct === 1 ? 'Une seule s’appuie' : `Seulement ${direct} s’appuient`} directement dessus. Les autres suivent.`)
      : n === 1 ? L('It relies on it directly.', 'Elle s’appuie directement dessus.') : L('They all rely on it directly.', 'Elles s’appuient toutes directement dessus.');
    k.say(L(`“${name}” goes back to draft, and ${n} of the 13 others must be read again. ${why}`, `« ${name} » redevient un brouillon, et ${n} des 13 autres ${n === 1 ? 'est' : 'sont'} à relire. ${why}`));
  });
  reset.addEventListener('click', () => { changed = null; draw(); });
});
