// What response.text() does to a file that is not text. The browser's own decoder and encoder do the work.
mini('astext', k => {
  const L = k.L, bytes = s => Uint8Array.from(s.split(' '), h => parseInt(h, 16)), hex = b => b.toString(16).toUpperCase().padStart(2, '0');
  // First 16 bytes of each file; `whole` is the size of the full icon before and after, measured with the same two calls.
  const F = {
    png: { b: bytes('89 50 4E 47 0D 0A 1A 0A 00 00 00 0D 49 48 44 52'), whole: [8190, 14539] },
    json: { b: new TextEncoder().encode('{\n  "manifest_ver'.slice(0, 16)), whole: [1391, 1391] },
    old: { b: bytes('43 61 66 E9 20 63 72 E8 6D 65') },
    utf8: { b: new TextEncoder().encode('Café crème') },
  };
  const show = (sel, arr, bad) => k.$(sel).replaceChildren(...[...arr].flatMap((b, i) => { const n = document.createElement(bad(i) ? 'mark' : 'span'); n.textContent = hex(b); return [n, ' ']; }));
  k.live(v => {
    const f = F[v.file], text = new TextDecoder().decode(f.b), out = v.how === 'text' ? new TextEncoder().encode(text) : f.b;
    const lost = v.how === 'text' ? [...text].filter(c => c === '\uFFFD').length : 0;
    // Three bytes EF BF BD stand for "I could not read this".
    const hole = [...out].map((b, i) => [i, i - 1, i - 2].some(s => out[s] === 0xEF && out[s + 1] === 0xBF && out[s + 2] === 0xBD));
    // In the two files that break, one byte gives one character.
    show('[data-before]', f.b, i => lost > 0 && [...text][i] === '\uFFFD'); show('[data-after]', out, i => hole[i]);
    const size = f.whole ? [f.whole[0], v.how === 'text' ? f.whole[1] : f.whole[0]] : [f.b.length, out.length];
    k.$('[data-size]').textContent = L(`${k.num(size[0])} bytes on the site, ${k.num(size[1])} bytes saved`, `${k.num(size[0])} octets sur le site, ${k.num(size[1])} octets enregistrés`);
    k.say(!lost ? (v.how === 'text' ? L('Identical. This file really is text, so reading it as text changes nothing.', 'Identique. Ce fichier est vraiment du texte : le lire comme du texte ne change rien.')
      : L('Identical. The bytes are copied without trying to understand them, so any file survives.', 'Identique. Les octets sont copiés sans chercher à les comprendre : tout fichier survit.'))
      : v.file === 'png' ? L('Broken. The very first byte is the one that says "I am a PNG picture", and it is gone. No program will open this file.', 'Abîmé. Le tout premier octet est celui qui dit « je suis une image PNG », et il a disparu. Aucun programme n’ouvrira ce fichier.')
        : L(`Damaged. The page now reads "${text}": both accents are lost for good, because the same mark replaces them all.`, `Abîmé. On lit maintenant « ${text} » : les deux accents sont perdus pour de bon, car le même signe les remplace tous.`));
  });
});
