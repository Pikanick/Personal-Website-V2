(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const focusData = {
    engineer: ['</>', 'Engineer at heart.', 'From memory allocation to machine learning. I like knowing how things work.'],
    product: ['↗', 'Start with the why.', 'Customer interviews, prototypes, and roadmaps. Turning a real need into a clear direction.'],
    people: ['&', 'Better, together.', 'From student leadership to nonprofit software. Great work starts with a team.']
  };
  const panel = document.querySelector('.playground');
  document.querySelectorAll('[data-focus]').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.focus;
      document.querySelectorAll('[data-focus]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      panel.dataset.mode = key;
      const [symbol, title, text] = focusData[key];
      document.querySelector('#focus-symbol').textContent = symbol;
      document.querySelector('#focus-title').textContent = title;
      document.querySelector('#focus-text').textContent = text;
      if (!reduced.matches) panel.querySelector('.focus-orbit').animate([{transform:'scale(.88) rotate(-12deg)'},{transform:'scale(1) rotate(0deg)'}], {duration:450,easing:'cubic-bezier(.2,.8,.2,1)'});
    });
  });
  document.querySelectorAll('.project,.repo-card,.playground').forEach(card => {
    let frame;
    card.addEventListener('pointermove', event => {
      if (reduced.matches || !fine.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = card.getBoundingClientRect();
        const x = (event.clientX-box.left)/box.width, y = (event.clientY-box.top)/box.height;
        card.style.setProperty('--mx',`${x*100}%`);
        card.style.setProperty('--my',`${y*100}%`);
        card.style.setProperty('--rx',`${(0.5-y)*5}deg`);
        card.style.setProperty('--ry',`${(x-0.5)*5}deg`);
      });
    });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');
    });
  });
  // Native details retain click, touch, and keyboard behavior without scripting.
  document.querySelectorAll('.project details').forEach(details => {
    details.addEventListener('toggle', () => details.closest('.project').classList.toggle('expanded',details.open));
  });
  const links = [...document.querySelectorAll('nav a')];
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => {
          if (a.hash === '#'+entry.target.id) a.setAttribute('aria-current','location');
          else a.removeAttribute('aria-current');
        });
      });
    }, {rootMargin:'-15% 0px -55% 0px'});
    links.forEach(a => {const target=document.querySelector(a.hash);if(target) navObserver.observe(target);});
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (!reduced.matches) entry.target.animate([{opacity:.45,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,easing:'cubic-bezier(.2,.7,.2,1)'});
        reveal.unobserve(entry.target);
      });
    }, {threshold:.12});
    document.querySelectorAll('.section-heading,.repo-card,.about,.details-grid').forEach(el=>reveal.observe(el));
  }
})();
