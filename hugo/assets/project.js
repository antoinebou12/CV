// Project pages: code that follows its explanation, sequence diagrams that draw as you scroll, current section in the contents.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = (items, fn, margin) => {
    const watcher = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && fn(e.target)), { rootMargin: margin });
    items.forEach(i => watcher.observe(i));
  };

  document.querySelectorAll('[data-walk]').forEach(walk => {
    const notes = [...walk.querySelectorAll('.walk-notes li')], box = walk.querySelector('pre');
    const show = note => {
      const lines = [...box.querySelectorAll('code > span')]; // the copy button rebuilds them once
      const from = +note.dataset.from, to = +note.dataset.to;
      notes.forEach(n => n.classList.toggle('on', n === note));
      lines.forEach((l, i) => l.classList.toggle('on', i + 1 >= from && i + 1 <= to));
      if (lines[from - 1]) box.scrollTo({ top: lines[from - 1].offsetTop - box.clientHeight / 4, behavior: still ? 'auto' : 'smooth' });
    };
    walk.classList.add('live');
    notes.forEach(n => n.querySelector('button').addEventListener('click', () => show(n)));
    show(notes[0]);
    seen(notes, show, '-45% 0px -45% 0px');
  });

  if (!still) document.querySelectorAll('[data-seq]').forEach(seq => {
    const steps = [...seq.querySelectorAll('.seq-steps li')].filter(s => s.getBoundingClientRect().top > innerHeight);
    steps.forEach(s => s.classList.add('wait'));
    seen(steps, s => s.classList.remove('wait'), '0px 0px -18% 0px');
  });

  const links = [...document.querySelectorAll('.proj-toc a')], id = a => decodeURIComponent(a.hash.slice(1));
  const heads = links.map(a => document.getElementById(id(a)));
  let due = 0;
  const mark = () => {
    due = 0;
    const now = heads.findLastIndex(h => h && h.getBoundingClientRect().top < innerHeight * .3);
    links.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  if (links.length) { addEventListener('scroll', () => { due ||= requestAnimationFrame(mark); }, { passive: true }); mark(); }
})();
