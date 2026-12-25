// $300 in two days, divided by three guesses.
mini('kiosk', k => {
  const L = k.L, TOTAL = 300, DAYS = 2, $ = v => L(`$${k.num(v, 0)}`, `${k.num(v, 0)}\u00a0$`);
  k.live(v => {
    const sold = Math.ceil(TOTAL / v.price), minutes = v.hours * 60 * DAYS, talks = sold * v.stops;
    k.$('[data-p]').textContent = $(v.price); k.$('[data-h]').textContent = L(`${v.hours} h`, `${v.hours}\u00a0h`); k.$('[data-s]').textContent = v.stops;
    k.say(L(`About ${sold} pouches, or one every ${k.num(minutes / sold, 0)} minutes. That makes ${k.num(talks)} conversations, one every ${k.num(minutes / talks, 1)} minutes, for ${$(TOTAL / (v.hours * DAYS))} an hour before paying for the olives.`,
      `Environ ${sold} sachets, soit un toutes les ${k.num(minutes / sold, 0)} minutes. Cela fait ${k.num(talks)} conversations, une toutes les ${k.num(minutes / talks, 1)} minutes, pour ${$(TOTAL / (v.hours * DAYS))} de l’heure avant de payer les olives.`));
  });
});
