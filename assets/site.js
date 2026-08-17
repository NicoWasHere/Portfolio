/* reveal-on-scroll: fades in .rise, draws in .anno arrows, pops in .spark accents */
(function(){
  const io = new IntersectionObserver((es)=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.2});
  document.querySelectorAll('.rise, .anno, .spark').forEach(el=>io.observe(el));
})();

/* ─────────────────────────────────────────────
   MANUAL ARROWS — connect two elements you choose, by id.
   No coordinates to guess or hand-tune: JS measures where things actually
   land on the page and draws the line between them.

   How to add one:
   1. Drop an invisible marker anywhere you want the arrow to touch — right
      after a word, inside a caption, on a corner of a photo:
        <span class="pin" id="p-start"></span>
   2. Do the same for where it should point to:
        <span class="pin" id="p-end"></span>
   3. Declare the arrow once, anywhere in the same section:
        <span class="anno-link" data-from="p-start" data-to="p-end"></span>
      Optional: data-bend="30" curves it more (px of sideways bow); 0 is a
      straight line. Default is a gentle 24px curve.
   That's it — it redraws correctly on resize, and reveals with the same
   hand-drawn animation as every other arrow on the site.
   ───────────────────────────────────────────── */
(function(){
  const links = document.querySelectorAll('.anno-link');
  if(!links.length) return;

  function closestPositioned(el){
    let p = el.parentElement;
    while(p && p !== document.body){
      const pos = getComputedStyle(p).position;
      if(pos === 'relative' || pos === 'absolute' || pos === 'fixed') return p;
      p = p.parentElement;
    }
    return document.body;
  }

  const NS = 'http://www.w3.org/2000/svg';
  const built = [];
  links.forEach(link=>{
    const fromEl = document.getElementById(link.dataset.from);
    const toEl = document.getElementById(link.dataset.to);
    if(!fromEl || !toEl) return;
    const host = closestPositioned(link);
    const svg = document.createElementNS(NS,'svg');
    svg.setAttribute('class','anno');
    svg.style.position = 'absolute';
    svg.style.inset = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    const path = document.createElementNS(NS,'path');
    const head = document.createElementNS(NS,'path');
    svg.appendChild(path); svg.appendChild(head);
    host.appendChild(svg);
    built.push({fromEl, toEl, host, svg, path, head, bend: Number(link.dataset.bend != null ? link.dataset.bend : 24)});
  });
  if(!built.length) return;

  function point(el, host){
    const r = el.getBoundingClientRect();
    const hr = host.getBoundingClientRect();
    return { x: r.left + r.width/2 - hr.left, y: r.top + r.height/2 - hr.top };
  }

  function redraw(){
    built.forEach(({fromEl,toEl,host,path,head,bend})=>{
      const a = point(fromEl, host), b = point(toEl, host);
      const dx = b.x-a.x, dy = b.y-a.y;
      const len = Math.hypot(dx,dy) || 1;
      const nx = -dy/len, ny = dx/len;
      const cx = (a.x+b.x)/2 + nx*bend, cy = (a.y+b.y)/2 + ny*bend;
      path.setAttribute('d', `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`);
      path.style.setProperty('--len', Math.round(len*1.25));
      const ang = Math.atan2(b.y-cy, b.x-cx);
      const hs = 9;
      const h1x = b.x - hs*Math.cos(ang-0.5), h1y = b.y - hs*Math.sin(ang-0.5);
      const h2x = b.x - hs*Math.cos(ang+0.5), h2y = b.y - hs*Math.sin(ang+0.5);
      head.setAttribute('d', `M ${h1x} ${h1y} L ${b.x} ${b.y} L ${h2x} ${h2y}`);
      head.style.setProperty('--len', 40);
    });
  }

  redraw();
  addEventListener('resize', redraw);
  addEventListener('load', redraw);
  document.fonts && document.fonts.ready && document.fonts.ready.then(redraw);

  const io = new IntersectionObserver((es)=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.2});
  built.forEach(({svg})=> io.observe(svg));
})();
