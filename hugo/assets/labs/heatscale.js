// A signal map, one letter per 20 cm square: A is 0 dBm, B is -1 dBm, and so on. A dot was not walked.
mini('heatscale', k => {
  const W = 64, { L } = k, canvas = k.$('[data-canvas]'), ctx = canvas.getContext('2d');
  const KEY = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const MAP = 'xxxxxxxxxxxxyyzzz000zzzzz.......................................xxxxxxxxxxxxyzzzz0000zzzzz.....................yyyyyyyyyyyyyxx..xxxxxxxxxxxxyzzz000000zzzzz.....yyy.........yyxyyyyyxxxxyyyxxxxxxxxxxxxxxxyyyzzz011000zzzzyy.yyyyyyyyyy...yyyzyyyyyxxxxxyyxxxxxxxxxxxxxxyyyyyzz0111110zzzzyyyyyyyyxyzyyyyyyyyzyyyyxxxxxxyyxxxxxxxxxxxxwwzyyyzzz01222110zzyyyyyyyyyxyzzyyyyyyyzyyyyxxxxxxyxyyyyxxxxxxxxxxxx1zyz013343210zyyyyyyyyyyxyyzzyyyyzzzyyyyxxxxxxyyyyyyyxxxxxxxxxxvzzyz02456531zzyyyyyyyyyxxyyzzyyyzzzzyyyyxxxxxxxyyyyyyxyyyyyxxxxwxyyz02578630zyyxxxyyxxxxxyyyzyyzzzzzyyyyxwwxxxyyzzyyyyyyyyyyyyxxxyy01147852zxxxxxxxxxxxxxyyyzzyzzzzzzzzzxvwwxxyz0zzyyxyyyyzz0zuxyyz0113442zxwwwwxxxxxxxxyyyyzzzzzzzzzzz1wtvwwxyz00zyyxyyyzz027zyyyz000111ywvvvvwxxxxxxwxyyyyzz0zzzzzzzz0xuvwwxxy0zyyxxxxxyz0121zzyz0z00zywvvuuuvwxxxxxwxzyyzzz0zzzzzzzzzxwwwwwyyxxxxxxxwxxyz00zzyzzzzzzyxvurqsuvwxyyyyxxyyyzzz0zzz0zzzzyxxwwvuuvvwwwxxwwwwxyyyyyyyyzzyyxwutrqsuvwxyzzzzyyyzzzz00z0000zzyyxwwutpptvvwwwvvwwwwwxxxxyyxxyywvutsstuwwyyz0000zzzzz0000zz0000zyxxvutsstuvwwwvvvvvvvvvwwxxwwwwwvtuttuvvxyyz01110zzz00000zy0110zzyxwvuttuuvwwwvuuuuuuuuvwwwwwvvvuutuvvvvwxz012210zzzz00000z13210zyxwvvuuvvvwwwuuutttuttuvuuvvwvuttutvuvwwxyz01210zyz000000135320zyxwwvvvvvvwwwuuttssusssssstutussssttvvwwxxyz00zzyyyz00001134310zxxwwwwwwwwwwwuttssqpqrrrsstrsrrrrssssvvwwxxxxyyxxxyzyzz00122210yxxwwwwwwwwwvvtsrrrqqqqrrqrooqqrrrrssstuuwwwvwxwwwwxxyyzz000100zyxxwvwwwwvvvvvrrrrrqqqqqqqoooqopqrssstttuvvvuuxwvvwvwxxxyyyzzzzyyxxwvvwwwwvvvvrrqqqqqqqqqoonnnopqrrsstttttvusqqtuvvuvvxxxxxxyyyyyyyywwwwwwvvvvrqqqqqqqpoonnnnnopqrsrstttttutsqrtuuuuuvwwwwvwwxxxxyyyxwwvvvvvuupppoooononnmmmmmnoqrtvxvtssstttssttttuuvwwwvuuvwxxxxxxxwvvvvvuuunnnnnnnmmnmmmllmmnprtyzussssttuuttttttuvvwxvrtvwwxxwwwwwvuuuuuuunnnnmmmmlllllllllmopqqqqqrssuvvvutsststuwxy0uuvwwvwwwwvvuuuuuuuu.mmmmmlllkklllkkklmnmjoopqrsuwxyurrssstuvwxywvvvvvvvvvvuuuttuuu..mmmmlllkjjjlmljjkllljlnoprsuwxytpqssssstvwwwwvvvvuuuuuuuuutttt..lllljjjjiiiknmjijkkllmnnorstvvvsqrssssstuuvvuvvuuuuttttttttttt.llkjjjihiiihiieghijkkllllmpsruttsrrrrrrrsttttuuttuttssssstttttttiiiiihihiihggdadgiijkkhhiiimqqssrrrrrqqrrrssssttttssssssssttttttiiiiiiihhhhfedcdfggggdddccfgloppppqqqppqqqrrrrrssssssrrsssstttttiiiiiiiihgeedddeefcbaWVVUUVdgimnooopoooopppqqrrrsssrrrrrsssttttthhiiiiihgfedccdddeZYUTQQQRRUZgklmnnnnnnnooppqqqrrrrrrrrrsssttttthiiijjjihgecbbbcbbXRONNNNOORUdjlmnnmlllmnnoppqqrrrrrqqrrrsstttttijjjkkkkigdcbbbbZZSOMLLLLMNPSVdlnopmkkklmmnoppqqrrrrqqrrssttttuuijjklmmljgdbbbabaXSNLKKKKLMOQUZgmqsmjjjklmnoppqqrrrrrrrssttuuuuuijjklnokhhcaaZabZYSNLKKKKKLNPTYekoqnkjjklmnoopqqrrrrrrsstuvvuuuuijjklmmkigbZcabbZYRMKKJJKKKMPSXchlnmlkkllmnoopqqrrrrrsstuvwvvvuuiijjkkkjhfbbcdcbZXRMKJJIIJKLORWaehkkkkklmmnoppqqrrrrsstuvwwwvvvuiiijjjihgfcccccbZXRMKJIGFHJLORUYcfgijjjlmmnoppqqrrrssstuvwwwwvvuiiiiiihhgfcccccbZVQMKIHEEHJLNQTXacefhiijlmnoppqqrrrssstuvwwwvvvuhhhhhhhgfdccccbZYUQMKJHGGIJLNQTVYacdegijlnooppqqrrrssttuvvvvvvuuhhhhhhggfdccccbYXUQMLJIIIJKLNQSUXZacddfjjnooppqqrrrsstttuuvvuuuuhhhhhgggfddcccaYXUQNLKJJIKLMOPSUWXZabccgjooopqqqrrrsssttuuuuuuuuhhhgggggfddcccaXWTQNMLKJJKLNOQRTVWYZabbdiloopq....rsssttttuuuuuu';
  const cells = [...MAP].map(c => (c === '.' ? null : -KEY.indexOf(c))), walked = cells.filter(v => v !== null), H = cells.length / W;
  const weakest = Math.min(...walked), RANGE = { own: [-51, -40], fixed: [-85, -40] }, RAMP = [[179, 69, 47], [232, 184, 74], [47, 143, 131]];
  let last, spot = null;
  const dbm = v => `${String(v).replace('-', '\u2212')}\u00a0dBm`;
  const colour = t => { const u = k.clamp(t, 0, 1) * 2, i = Math.min(1, Math.floor(u)); return `rgb(${RAMP[i].map((v, n) => Math.round(v + (RAMP[i + 1][n] - v) * (u - i))).join()})`; };
  const draw = ({ scale, need }) => {
    const w = canvas.clientWidth, S = Math.min(w / W, 420 / H), dpr = Math.min(2, devicePixelRatio || 1), [lo, hi] = RANGE[scale], x0 = (w - S * W) / 2, snap = v => Math.round(v * dpr) / dpr;
    canvas.style.height = `${S * H}px`; canvas.width = w * dpr; canvas.height = S * H * dpr; ctx.scale(dpr, dpr);
    cells.forEach((v, n) => {
      if (v === null) return;
      ctx.fillStyle = v < need ? '#8b9096' : colour((v - lo) / (hi - lo));
      const x = snap(x0 + (n % W) * S), y = snap(Math.floor(n / W) * S);
      ctx.fillRect(x, y, snap(x0 + (n % W + 1) * S) - x, snap((Math.floor(n / W) + 1) * S) - y);
    });
    if (spot !== null) {
      ctx.beginPath(); ctx.arc(x0 + (spot % W + .5) * S, (Math.floor(spot / W) + .5) * S, 7, 0, 7);
      ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = '#111'; ctx.stroke();
    }
    k.$('[data-lo]').textContent = dbm(lo); k.$('[data-hi]').textContent = dbm(hi); k.$('[data-needout]').textContent = dbm(need);
  };
  const tell = ({ scale, need }) => {
    if (spot !== null) {
      const v = cells[spot];
      return v >= need ? L(`This point reads ${dbm(v)}. That is enough for the ${dbm(need)} you want, whatever its colour.`, `Ce point indique ${dbm(v)}. C’est assez pour les ${dbm(need)} voulus, quelle que soit sa couleur.`)
        : L(`This point reads ${dbm(v)}, below the ${dbm(need)} you want.`, `Ce point indique ${dbm(v)}, sous les ${dbm(need)} voulus.`);
    }
    const share = walked.filter(v => v >= need).length / walked.length;
    if (share < 1) return L(`${k.pct(share)} of the floor reaches ${dbm(need)}. The rest is in grey.`, `${k.pct(share)} de l’étage atteint ${dbm(need)}. Le reste est en gris.`);
    if (scale === 'own') return L('The red areas look bad. Switch to the colours that are the same for every house.', 'Les zones rouges semblent mauvaises. Choisissez les couleurs qui sont les mêmes pour toute maison.');
    return L(`Same numbers, and the red is gone. The weakest point reads ${dbm(weakest)}, so the whole floor reaches ${dbm(need)}. This house needs no second box.`, `Mêmes nombres, et le rouge a disparu. Le point le plus faible indique ${dbm(weakest)}\u00a0: tout l’étage atteint donc ${dbm(need)}. Cette maison n’a pas besoin d’un deuxième boîtier.`);
  };
  const go = k.live(v => {
    if (last && (v.scale !== last.scale || v.need !== last.need)) spot = null;
    last = v; draw(v); k.say(tell(v));
  });
  canvas.addEventListener('click', e => {
    const b = canvas.getBoundingClientRect(), S = b.height / H, x = Math.floor((e.clientX - b.left - (b.width - S * W) / 2) / S), y = Math.floor((e.clientY - b.top) / S);
    spot = x >= 0 && x < W && y >= 0 && y < H && cells[y * W + x] !== null ? y * W + x : null;
    go();
  });
});
