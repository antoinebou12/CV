// The per-bar timing of generate_bar_css in api/orchestrator.py of novatorem.
mini('barbeat', k => {
  const L = k.L;
  let bars = [], now = 0, floor = 0;
  const pose = () => bars.forEach(b => { const h = 14 + 96 * Math.abs(Math.sin(Math.PI * (now + b.delay) / b.dur)); b.node.setAttribute('y', (floor - h).toFixed(1)); b.node.setAttribute('height', h.toFixed(1)); });
  k.live(v => {
    const beat = Math.trunc(60000 / v.tempo), factor = 0.5 + v.energy / 100 * 0.5, vary = k.random(7), g = k.svg(k.$('[data-plot]'), 130), step = g.w / v.bars;
    floor = 122;
    bars = Array.from({ length: v.bars }, (_, i) => {
      const node = k.el('rect', { x: (i * step + step * 0.12).toFixed(1), width: (step * 0.76).toFixed(1), class: 'fa' });
      g.s.append(node);
      return { node, dur: k.clamp(Math.trunc(beat * (0.9 + vary() * 0.2) * (2 - factor)), 200, 1500), delay: Math.trunc((i + 1) / v.bars * beat * 0.5) };
    });
    pose();
    k.$('[data-tempoout]').textContent = v.tempo; k.$('[data-energyout]').textContent = k.pct(v.energy / 100); k.$('[data-barsout]').textContent = v.bars;
    k.$('[data-css]').textContent = `.bar:nth-child(1) { animation-duration: ${bars[0].dur}ms, 45000ms; animation-delay: -${bars[0].delay}ms, -0ms; }`;
    const plain = v.tempo === 120 && v.energy === 60;
    k.say(`${L(`One beat lasts ${beat} ms, and a bar bounces in about ${Math.round(beat * (2 - factor))} ms.`, `Un battement dure ${beat} ms, et une barre rebondit en environ ${Math.round(beat * (2 - factor))} ms.`)} ${plain ? L('These are the values the code uses when Spotify gives none.', 'Ce sont les valeurs du code quand Spotify n’en donne aucune.')
      : v.energy === 100 ? L('At full energy, the bars keep the beat.', 'À pleine énergie, les barres suivent le battement.') : L('A calmer song makes them lag behind the beat.', 'Une chanson plus calme les fait traîner derrière le battement.')}`);
  });
  k.loop(ms => { now += ms; pose(); });
});
