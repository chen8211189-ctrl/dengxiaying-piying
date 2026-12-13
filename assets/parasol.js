// The canopy is a cone. Project each rib onto the screen, using the same
// painted rim as the rotating stage so the final frame lines up with it.
(() => {
  if (location.hash !== '#opening') return;
  history.replaceState(null, '', '#xixiang');
  const root = document.documentElement;
  if (!root.classList.contains('opening')) return;

  const cover = document.getElementById('overture');
  const skip = document.getElementById('skip-overture');
  const canvas = cover.querySelector('canvas');
  const context = canvas.getContext('2d');
  const wheel = document.querySelector('.stage__wheel');
  const paper = new Image();
  paper.src = './assets/plays/parasol.webp';
  cover.hidden = false;
  const showcase = document.getElementById('showcase');
  showcase.inert = true;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame, start, finish, stopped = false;
  window.parasolOpening = new Promise(resolve => { finish = resolve; });

  function end() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    clearTimeout(timeout);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('hashchange', end);
    window.removeEventListener('pagehide', end);
    root.classList.remove('opening');
    cover.hidden = true;
    showcase.inert = false;
    canvas.width = canvas.height = 1;
    finish();
  }
  function onKey(event) {
    if (['Escape','Enter',' '].includes(event.key)) {
      event.preventDefault();
      end();
    }
  }
  const timeout = setTimeout(end, 7700);
  skip.addEventListener('click', end);
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', end);
  window.addEventListener('pagehide', end);

  const lerp = (a, b, t) => a + (b - a) * t;
  function smooth(t, from, to) {
    const x = Math.min(1, Math.max(0, (t - from) / (to - from)));
    return x * x * (3 - 2 * x);
  }
  function shaft(r, depth) {
    const wood = context.createLinearGradient(-r*.015,0,r*.015,0);
    wood.addColorStop(0,'#1a0c06');
    wood.addColorStop(.5,'#b47b3f');
    wood.addColorStop(1,'#2b1009');
    context.fillStyle = wood;
    context.fillRect(-r*.011,0,r*.022,depth);
    context.fillStyle = '#25130f';
    context.fillRect(-r*.018,depth*.79,r*.036,depth*.21);
    const lacquer = context.createLinearGradient(-r*.024,0,r*.024,0);
    lacquer.addColorStop(0,'#3f0e06');
    lacquer.addColorStop(.42,'#ab432a');
    lacquer.addColorStop(.69,'#6c2110');
    lacquer.addColorStop(1,'#250904');
    context.fillStyle = lacquer;
    context.fillRect(-r*.024,0,r*.048,r*.14);
    context.fillStyle = '#cd9658';
    context.fillRect(-r*.019,depth*.8,r*.038,r*.012);
  }

  function canopy(r, angle, spin) {
    const ribs = 80;
    const delta = 2*Math.PI/ribs;
    const tilt = Math.sin(angle);
    const rise = r*.246*Math.cos(angle);
    const middle = paper.width/2;
    const radius = middle*.982;
    // The near edge hides the far side as the umbrella drops into view.
    if (tilt < 0) {
      const shade = context.createLinearGradient(0,r*tilt,0,-r*tilt);
      shade.addColorStop(0,'#190e0b');
      shade.addColorStop(.5,'#493021');
      shade.addColorStop(1,'#916039');
      context.fillStyle = shade;
      context.beginPath();
      context.ellipse(0,0,r,-tilt*r,0,0,2*Math.PI);
      context.fill();
      context.save();
      context.clip();
      context.globalAlpha = .33;
      context.scale(1,-tilt);
      context.rotate(-spin);
      context.drawImage(paper,-r,-r,r*2,r*2);
      context.restore();
      context.strokeStyle = '#140b07';
      context.lineWidth = Math.max(1,r*.004);
      for (let i=0;i<ribs;i++) {
        const a = i*delta + spin;
        context.beginPath();
        context.moveTo(0,0);
        context.lineTo(r*Math.cos(a),r*tilt*Math.sin(a));
        context.stroke();
      }
    }
    shaft(r, r*1.09*Math.cos(angle));
    if (tilt < 0) {
      context.fillStyle = '#8a4222';
      context.fillRect(-r*.023, -rise, r*.046, rise);
    }

    // Source vectors for one panel and its two projected edges define its
    // affine texture map. Back-facing panels are culled at the silhouette.
    const point = a => ({
      u: radius*Math.cos(a), v: radius*Math.sin(a),
      x: r*Math.cos(a+spin), y: rise + r*tilt*Math.sin(a+spin)
    });
    context.save();
    context.translate(0,-rise);
    let p = point(0);
    for (let i=1;i<=ribs;i++) {
      const q = point(i*delta);
      if (p.x*q.y - q.x*p.y > 0) {
        const det = p.u*q.v - p.v*q.u;
        const a = (p.x*q.v - q.x*p.v)/det;
        const b = (p.y*q.v - q.y*p.v)/det;
        const c = (q.x*p.u - p.x*q.u)/det;
        const d = (q.y*p.u - p.y*q.u)/det;
        context.save();
        context.beginPath();
        context.moveTo(0,0);
        context.lineTo(p.x,p.y);
        context.lineTo(q.x,q.y);
        context.closePath();
        context.strokeStyle = '#a16832';
        context.lineWidth = 1.3;
        context.stroke();
        context.clip();
        context.transform(a,b,c,d,0,0);
        context.drawImage(paper,-middle,-middle);
        context.restore();
      }
      p = q;
    }
    const bronze = context.createLinearGradient(-r*.017,0,r*.017,0);
    bronze.addColorStop(0,'#28160e');
    bronze.addColorStop(.4,'#aa7a45');
    bronze.addColorStop(.56,'#644024');
    bronze.addColorStop(1,'#180f0a');
    context.fillStyle = bronze;
    context.fillRect(-r*.016,-r*.065*Math.cos(angle),r*.032,r*.068*Math.cos(angle));
    context.beginPath();
    context.arc(0,-r*.065*Math.cos(angle),r*.017,0,Math.PI*2);
    context.fill();
    context.fillStyle = '#bc884d';
    context.fillRect(-r*.018,-r*.012*Math.cos(angle),r*.036,r*.005*Math.cos(angle));
    context.restore();
  }

  function draw(now) {
    if (stopped) return;
    if (motion.matches) return end();
    const rim = wheel.getBoundingClientRect();
    if (!rim.width) {
      frame = requestAnimationFrame(draw);
      return;
    }
    start ??= now;
    const t = (now-start)/1000;
    if (t >= 5.45) return end();
    const w = cover.clientWidth, h = cover.clientHeight;
    const density = Math.min(1.5,devicePixelRatio,1920/w);
    if (canvas.width !== Math.round(w*density) || canvas.height !== Math.round(h*density)) {
      canvas.width = Math.round(w*density);
      canvas.height = Math.round(h*density);
    }
    context.setTransform(density,0,0,density,0,0);
    context.clearRect(0,0,w,h);
    const fall = smooth(t,0,1.75);
    const zoom = smooth(t,2.05,4.4);
    const tip = smooth(t,2.67,4.45);
    const settle = smooth(t,3.2,5.1);
    const r = lerp(Math.min(w*.43,h*.52)*(.84+.16*fall),rim.width/2,zoom);
    const top = lerp(h*(-.19+.56*fall) + 7*Math.sin(t*3),rim.top,settle);
    const pitch = lerp(-.12+.42*fall+.042*Math.cos(t*2.4),Math.PI/2,tip);
    const roll = (.18*Math.sin(1.16*t+.44)-.015)*(1-tip);
    const spin = (-2.6+t*.57)*(1-settle);
    const y = top+r*Math.max(0,Math.sin(pitch));
    cover.style.setProperty('--reveal',smooth(t,4.7,5.45));
    context.translate(w/2 + (1-fall)*w*.05, y);
    context.rotate(roll);
    canopy(r,pitch,spin);
    frame = requestAnimationFrame(draw);
  }
  paper.decode().then(() => {
    if (context && !stopped) frame = requestAnimationFrame(draw);
    else end();
  }).catch(end);
})();
