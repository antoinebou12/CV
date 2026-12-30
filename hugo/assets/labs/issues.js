// What Serilog.Sinks.SentrySDK 1.0.7.2 sends: one event per log, one transaction per log and a unique fingerprint when tracing is on.
mini('issues', k => {
  const body = k.$('[data-rows]'), n = v => k.num(v, 0);
  k.live(({ errors, lines, tracing, only }) => {
    k.$('[data-errorsout]').textContent = n(errors); k.$('[data-linesout]').textContent = n(lines);
    const sent = only ? 0 : lines, events = errors + sent, spans = tracing ? events : 0, problems = tracing ? events : 1 + (sent ? 1 : 0);
    body.replaceChildren(...[
      [k.L('Events sent', 'Événements envoyés'), events],
      [k.L('Performance records sent', 'Mesures de performance envoyées'), spans],
      [k.L('Lines in the list of problems', 'Lignes dans la liste des problèmes'), problems],
    ].map(([name, v]) => {
      const tr = document.createElement('tr'), th = document.createElement('th'), td = document.createElement('td');
      th.scope = 'row'; th.textContent = name; td.textContent = n(v); tr.append(th, td); return tr;
    }));
    k.say(tracing
      ? k.L(`Each event carries its own stamp, so Sentry cannot see that they are the same. Your fault is spread over ${n(errors)} ${errors > 1 ? 'separate problems' : 'problem'}${sent ? `, among ${n(sent)} that are not faults at all` : ''}.`,
        `Chaque événement porte son propre cachet, alors Sentry ne voit pas que ce sont les mêmes. Votre panne occupe ${n(errors)} ${errors > 1 ? 'problèmes distincts' : 'problème'}${sent ? `, parmi ${n(sent)} qui ne sont pas des pannes` : ''}.`)
      : sent ? k.L(`The fault is one line again, seen ${n(errors)} times. But ${n(sent)} ordinary lines still use up your quota.`, `La panne tient de nouveau sur une ligne, vue ${n(errors)} fois. Mais ${n(sent)} lignes ordinaires mangent encore votre quota.`)
        : k.L(`One fault, one problem, seen ${n(errors)} ${errors > 1 ? 'times' : 'time'}. This is the setting to start with.`, `Une panne, un problème, vu ${n(errors)} fois. C’est le réglage pour commencer.`));
  });
});
