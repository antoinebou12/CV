// SUSPICIOUS_PATTERNS from the log report: the first pattern found in each family counts.
mini('suspect', k => {
  const L = k.L;
  const FAMILIES = [
    [L('database injection', 'injection dans une base de données'), ['%27|\'|--|%23|#', 'union.*select', 'select.*from', 'insert.*into', 'drop.*table']],
    [L('script injection', 'injection de script'), ['<script', 'javascript:', 'onerror=', 'onload=', 'eval\\(']],
    [L('climbing out of the folder', 'sortie du dossier'), ['\\.\\./', '\\.\\.\\\\', '%2e%2e', '/etc/passwd', '/etc/shadow']],
    [L('known scanner', 'outil de balayage connu'), ['nikto', 'sqlmap', 'nmap', 'masscan', 'acunetix', 'nessus']],
    [L('system command', 'commande système'), ['\\(\\)\\s*\\{', 'bash', '/bin/sh']],
    [L('looking for WordPress', 'recherche de WordPress'), ['wp-admin', 'wp-login', 'wp-content', 'xmlrpc\\.php']],
    [L('looking for PHP', 'recherche de PHP'), ['\\.php', 'phpmyadmin', 'phpinfo']],
    [L('sensitive file', 'fichier sensible'), ['\\.env', '\\.git', '\\.htaccess', 'config\\.', 'backup', '\\.sql', '\\.bak']],
  ];
  const FALSE_ALARMS = ['/posts/backup-plan/', '/search?q=l%27orage'];
  const box = k.$('[data-in="uri"]'), pick = k.$('[data-pick]');
  box.value = pick.value;
  const go = k.live(v => {
    const found = FAMILIES.flatMap(([name, list]) => {
      const hit = list.map(p => v.uri.match(new RegExp(p, 'i'))).find(Boolean);
      return hit ? [L(`${name}, because of “${hit[0]}”`, `${name}, à cause de «\u00a0${hit[0]}\u00a0»`)] : [];
    });
    if (!v.uri) k.say(L('Type an address.', 'Écrivez une adresse.'));
    else if (!found.length) k.say(L('Nothing flagged. That is no guarantee: the script only knows the patterns on its list.', 'Rien n’est signalé. Ce n’est pas une garantie\u00a0: le script ne connaît que les motifs de sa liste.'));
    else k.say(`${L('Flagged: ', 'Signalée\u00a0: ')}${found.join(L('; ', '\u00a0; '))}.${FALSE_ALARMS.includes(v.uri) ? L(' It is a false alarm: this person only wants to read.', ' C’est une fausse alerte\u00a0: cette personne veut seulement lire.') : ''}`);
  });
  pick.addEventListener('input', () => { if (pick.value) box.value = pick.value; go(); });
  box.addEventListener('input', () => { pick.value = [...pick.options].some(o => o.value === box.value) ? box.value : ''; go(); });
});
