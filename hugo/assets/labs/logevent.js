// Follows Emit() and EmitWithoutTracing() in src/Serilog.Sinks.SentrySDK/SentrySink.cs, for a log without an exception.
mini('logevent', k => {
  const LEVELS = ['Verbose', 'Debug', 'Information', 'Warning', 'Error', 'Fatal'], SHORT = ['VRB', 'DBG', 'INF', 'WRN', 'ERR', 'FTL'];
  const SENTRY = ['debug', 'debug', 'info', 'warning', 'error', 'fatal'], MINIMUM = 2; // GetSentryLevel, and the default restrictedToMinimumLevel
  const HOLE = /\{[@$]?(\w+)(?:,-?\d+)?(?::[^{}]*)?\}/g;
  const line = k.$('[data-line]'), table = k.$('[data-event]');
  const row = (name, parts) => {
    const tr = document.createElement('tr'), th = document.createElement('th'), td = document.createElement('td');
    th.scope = 'row'; th.textContent = name;
    if (typeof parts === 'string') td.textContent = parts;
    else if (!parts.length) td.textContent = k.L('none', 'aucun');
    else parts.forEach(([key, value], i) => { const b = document.createElement('b'); b.textContent = key; td.append(...(i ? [document.createElement('br')] : []), b, ` = ${value}`); });
    tr.append(th, td); return tr;
  };
  k.live(({ template, values, tags, level }) => {
    const n = LEVELS.indexOf(level), given = values.split(',').map(v => v.trim()).filter(Boolean), names = [...template.matchAll(HOLE)].map(m => m[1]);
    // Serilog hands out the values from left to right. The names come from the template.
    const props = new Map(); names.forEach((name, i) => { if (i < given.length) props.set(name, given[i]); });
    const wanted = new Set(tags.split(',').map(t => t.trim()).filter(Boolean)), all = [...props];
    line.textContent = `[14:03:27 ${SHORT[n]}] ${template.replace(HOLE, (hole, name) => props.get(name) ?? hole)}`;
    const missing = names.find(name => !props.has(name)), twice = names.find((name, i) => names.indexOf(name) !== i && !wanted.has(name));
    const stop = n < MINIMUM ? k.L(`Nothing is sent. The sink ignores levels below Information by default, so your ${level} lines cost no quota.`, `Rien ne part. Par défaut, le puits ignore les niveaux sous Information : vos lignes ${level} ne coûtent aucun quota.`)
      : missing ? k.L(`{${missing}} has no value. Serilog can still write the line, but this sink looks the name up, does not find it, and the event is lost.`, `{${missing}} n’a pas de valeur. Serilog peut quand même écrire la ligne, mais ce puits cherche le nom, ne le trouve pas, et l’événement est perdu.`)
        : twice ? k.L(`{${twice}} appears twice. The sink builds a list with one entry per name and stops on the second one, so the event is lost.`, `{${twice}} apparaît deux fois. Le puits bâtit une liste avec une entrée par nom et s’arrête à la deuxième : l’événement est perdu.`) : '';
    if (stop) { table.replaceChildren(row(k.L('Event', 'Événement'), k.L('none', 'aucun'))); k.say(stop); return; }
    const extras = all.filter(([name]) => !wanted.has(name)), tagged = all.filter(([name]) => wanted.has(name));
    table.replaceChildren(
      row('message', template), row('level', SENTRY[n]), row('tags', tagged), row('extra', extras),
      row('breadcrumb', [['category', level], ['data', all.map(([name, v]) => `${name}: ${v}`).join(', ') || k.L('empty', 'vide')]]));
    k.say(!all.length ? k.L('No name in braces, so there is no field to filter on. Write one, such as {OrderId}, and give it a value.', 'Aucun nom entre accolades, donc aucun champ à filtrer. Écrivez-en un, comme {OrderId}, et donnez-lui une valeur.')
      : k.L(`The message Sentry gets still says {${all[0][0]}}. Change ${all[0][1]} to anything else: the line of text changes, the message does not, and the value waits under its own name.`, `Le message que reçoit Sentry dit toujours {${all[0][0]}}. Remplacez ${all[0][1]} par autre chose : la ligne de texte change, le message non, et la valeur attend sous son propre nom.`));
  });
});
