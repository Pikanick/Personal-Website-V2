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
  const galleryFigures = document.querySelectorAll('.work-gallery figure, .nus-gallery figure');
  if (galleryFigures.length) {
    const lightbox = document.createElement('dialog');
    lightbox.className = 'photo-lightbox';
    lightbox.setAttribute('aria-label', 'Enlarged photo');
    lightbox.innerHTML = '<button type="button" class="photo-lightbox-close" aria-label="Close photo">×</button><img alt=""><p class="photo-lightbox-caption"></p>';
    document.body.appendChild(lightbox);
    const lbImg = lightbox.querySelector('img');
    const lbCap = lightbox.querySelector('.photo-lightbox-caption');
    const closeBtn = lightbox.querySelector('.photo-lightbox-close');
    const openLightbox = figure => {
      const img = figure.querySelector('img');
      const caption = figure.querySelector('figcaption');
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || '';
      lbCap.textContent = caption ? caption.textContent.trim() : '';
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');
      closeBtn.focus();
    };
    const closeLightbox = () => {
      if (lightbox.open) lightbox.close();
      lbImg.removeAttribute('src');
      lbImg.alt = '';
      lbCap.textContent = '';
    };
    galleryFigures.forEach(figure => {
      const label = figure.querySelector('figcaption')?.textContent.trim() || 'photo';
      figure.tabIndex = 0;
      figure.setAttribute('role', 'button');
      figure.setAttribute('aria-label', `View larger: ${label}`);
      figure.addEventListener('click', () => openLightbox(figure));
      figure.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        openLightbox(figure);
      });
    });
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('close', () => {
      lbImg.removeAttribute('src');
      lbImg.alt = '';
      lbCap.textContent = '';
    });
  }

  // Artboard: mouse/touch-reactive glowing spheres, revisiting the old
  // nicolasramirez.ca Three.js scene (physics worker + custom shader) with
  // plain canvas: balls are always attracted toward the pointer, bounce off
  // it and each other, and drift slowly in a Lissajous path when idle.
  const fx = document.querySelector('.artboard-fx');
  if (fx) {
    const ctx = fx.getContext('2d');
    const wrap = fx.parentElement;
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    let W = 0, H = 0;
    const balls = [
      {x:.20,y:.30,r:.11, hue:20, spin:8,  vx:0,vy:0},
      {x:.45,y:.18,r:.095,hue:150,spin:-10,vx:0,vy:0},
      {x:.72,y:.30,r:.12, hue:280,spin:7,  vx:0,vy:0},
      {x:.15,y:.66,r:.10, hue:340,spin:-9, vx:0,vy:0},
      {x:.42,y:.62,r:.115,hue:60, spin:11, vx:0,vy:0},
      {x:.68,y:.70,r:.09, hue:200,spin:-8, vx:0,vy:0},
      {x:.86,y:.52,r:.10, hue:100,spin:13, vx:0,vy:0}
    ];
    function seed() {
      balls.forEach(b => { b.px = b.x*W; b.py = b.y*H; b.pr = b.r*Math.min(W,H); b.vx = 0; b.vy = 0; });
    }
    function resize() {
      const ow = W, oh = H;
      W = wrap.clientWidth; H = wrap.clientHeight;
      fx.width = Math.round(W*dpr); fx.height = Math.round(H*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      if (ow && oh) balls.forEach(b => { b.px = b.px/ow*W; b.py = b.py/oh*H; b.pr = b.r*Math.min(W,H); });
      else seed();
    }
    const pointer = {x:0,y:0,active:false};
    function localPoint(e) {
      const rect = fx.getBoundingClientRect();
      return {x:e.clientX-rect.left, y:e.clientY-rect.top};
    }
    fx.addEventListener('pointermove', e => { const p = localPoint(e); pointer.x = p.x; pointer.y = p.y; pointer.active = true; if (reduced.matches) { snap(); draw(); } });
    fx.addEventListener('pointerdown', e => { const p = localPoint(e); pointer.x = p.x; pointer.y = p.y; pointer.active = true; });
    fx.addEventListener('pointerenter', () => pointer.active = true);
    ['pointerleave','pointerup','pointercancel'].forEach(ev => fx.addEventListener(ev, () => pointer.active = false));

    function idleTarget(t, i) {
      const p = i*1.8;
      return {x: W*.5 + Math.cos(t*.5+p)*W*.3, y: H*.5 + Math.sin(t*.4+p*1.3)*H*.32};
    }
    function hsl(h,s,l) { return `hsl(${h} ${s}% ${l}%)`; }

    function snap() {
      // reduced-motion: move directly toward the pointer, no inertia
      balls.forEach(b => { b.px += (pointer.x-b.px)*.4; b.py += (pointer.y-b.py)*.4; });
    }

    let t = 0;
    function step(dt) {
      t += dt;
      const mouseR = 20;
      balls.forEach((b, i) => {
        const target = pointer.active ? pointer : idleTarget(t, i);
        b.vx += (target.x-b.px)*.8*dt; b.vy += (target.y-b.py)*.8*dt;
        b.vx *= .985; b.vy *= .985;
        b.px += b.vx*dt; b.py += b.vy*dt;
        b.hue = (b.hue + b.spin*dt*12 + 360) % 360;
        if (b.px < b.pr) { b.px = b.pr; b.vx = Math.abs(b.vx)*.85; }
        if (b.px > W-b.pr) { b.px = W-b.pr; b.vx = -Math.abs(b.vx)*.85; }
        if (b.py < b.pr) { b.py = b.pr; b.vy = Math.abs(b.vy)*.85; }
        if (b.py > H-b.pr) { b.py = H-b.pr; b.vy = -Math.abs(b.vy)*.85; }
        if (pointer.active) {
          const mdx = b.px-pointer.x, mdy = b.py-pointer.y, dist = Math.hypot(mdx,mdy)||.001, minDist = b.pr+mouseR;
          if (dist < minDist) {
            const nx = mdx/dist, ny = mdy/dist, push = minDist-dist;
            b.px += nx*push; b.py += ny*push;
            const rel = b.vx*nx+b.vy*ny;
            if (rel < 0) { b.vx -= rel*nx*2.2; b.vy -= rel*ny*2.2; }
          }
        }
      });
      for (let i=0;i<balls.length;i++) for (let j=i+1;j<balls.length;j++) {
        const a=balls[i], b=balls[j], dx=b.px-a.px, dy=b.py-a.py, dist=Math.hypot(dx,dy)||.001, minDist=a.pr+b.pr;
        if (dist < minDist) {
          const nx=dx/dist, ny=dy/dist, overlap=(minDist-dist)/2;
          a.px -= nx*overlap; a.py -= ny*overlap; b.px += nx*overlap; b.py += ny*overlap;
          const rel = (b.vx-a.vx)*nx + (b.vy-a.vy)*ny;
          if (rel < 0) { const imp = -rel*.9; a.vx -= imp*nx; a.vy -= imp*ny; b.vx += imp*nx; b.vy += imp*ny; }
        }
      }
    }

    function draw() {
      ctx.clearRect(0,0,W,H);
      balls.forEach(b => {
        const g = ctx.createRadialGradient(b.px-b.pr*.32, b.py-b.pr*.38, b.pr*.05, b.px, b.py, b.pr);
        g.addColorStop(0, hsl(b.hue,85,88));
        g.addColorStop(.45, hsl(b.hue,80,58));
        g.addColorStop(1, hsl((b.hue+18)%360,70,26));
        ctx.beginPath(); ctx.fillStyle = g; ctx.arc(b.px,b.py,b.pr,0,Math.PI*2); ctx.fill();
      });
      if (pointer.active && fine.matches) {
        ctx.beginPath(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.5;
        ctx.arc(pointer.x,pointer.y,9,0,Math.PI*2); ctx.stroke();
      }
    }

    let last = 0, raf = null;
    function loop(now) {
      const dt = Math.min((now-last)/1000, 1/30) || 1/60;
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(loop);
    }

    function start() {
      resize();
      if (reduced.matches) { draw(); return; }
      fx.style.cursor = fine.matches ? 'none' : '';
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', () => { resize(); if (reduced.matches) draw(); });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) { start(); io.disconnect(); } });
      }, {threshold:.1});
      io.observe(fx);
    } else {
      start();
    }
  }
})();
