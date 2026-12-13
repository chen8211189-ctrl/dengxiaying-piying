
(() => {
  const directory = './assets/plays/';
  const shows = {
    xixiang: {
      scene: '西厢夜会',
      summary: '张生在普救寺遇见崔莺莺，两人一见倾心。崔母悔婚，红娘便替他们传书递简。月上柳梢，张生循着莺莺诗里的暗示，来到西厢。',
      origin: '取材于元代王实甫的杂剧《西厢记》，故事可追溯到唐代元稹的《莺莺传》。',
      edition: '陕西渭南华县（今华州区）的碗碗腔皮影戏，传统剧目中就有《西厢记》。',
      description: '张生执扇行礼，崔莺莺抬袖相迎。',
      source: 'https://www.ihchina.cn/art/detail/id/18619.html',
      actors: ['执扇的张生', '抬袖的崔莺莺'],
      pivot: '81.37% 34.69%',
      // 张生举扇、俯身，莺莺抬袖还礼。
      duration: 7400,
      arm: { width: 306, joint: [101,175], edge: [[0,124],[86,145],[99,164],[109,167],[115,183],[119,226],[104,272],[84,281],[57,362],[0,362]] },
      left: [[.09,4,-.6,-2],[.22,2,0,2],[.37,-4,.6,9],[.45,-4,.6,9],[.61,2,0,2],[.77,5,0,0]],
      right: [[.12,-3,0,2],[.28,4,-.8,0],[.42,4,0,-1],[.56,-3,.5,-6],[.64,-3,.5,-6],[.8,-5,0,1]],
      gesture: [[.13,-26],[.24,-17],[.39,22],[.46,22],[.61,-15],[.76,-8]],
      reply: [[.12,-5],[.31,23],[.4,28],[.57,7],[.66,9],[.78,19],[.89,0]]
    },
    queqiao: {
      scene: '鹊桥相会',
      summary: '织女与牛郎结为夫妻，却被一道银河隔开。每年七月初七，喜鹊飞来搭桥。两人从银河两岸走来，终于能在桥上握住彼此的手。',
      origin: '源自牛郎织女的民间传说。七夕相会的故事，寄托了人们对团圆的期盼。',
      edition: '上海闵行七宝皮影戏。1987 年，七宝艺人演出《七夕牛郎织女鹊桥相会》，还留下了现场照片。',
      description: '喜鹊飞过幕布，牛郎与织女隔着银河伸手相迎。',
      source: 'https://www.shanghai.gov.cn/shanghai/newshanghai/%E4%B8%8A%E6%B5%B7%E9%80%9A%E5%BF%97.pdf#page=412',
      actors: ['伸手相迎的牛郎', '披着长飘带的织女'],
      pivot: '80.98% 26.63%',
      // 鹊桥上两手相接，停一拍再依依分开。
      duration: 8000,
      arm: { width: 328, joint: [101,169], edge: [[0,108],[68,112],[88,143],[107,157],[113,175],[104,210],[82,232],[77,330],[0,330]] },
      left: [[.09,2,0,-2],[.21,4,-2.2,1],[.31,6.4,0,1.5],[.45,8.4,0,2.5],[.63,8.4,0,2.5],[.77,4,-1,1],[.91,1,0,0]],
      right: [[.1,2,-1,1],[.22,-2,-3.4,0],[.34,-4,-1,-1.5],[.45,-7,0,-2.5],[.63,-7,0,-2.5],[.8,-2,-1.3,0],[.92,0,0,0]],
      gesture: [[.09,16],[.25,-19],[.45,-5],[.63,-5],[.78,-22],[.93,4]],
      reply: [[.12,-9],[.29,24],[.45,12],[.63,12],[.79,23],[.93,-3]]
    },
    jinwanchai: {
      scene: '借水赠钗',
      summary: '清明时节，书生崔护踏青口渴，向桃花掩映的一户人家讨水。桃小春捧水而来，两人一见钟情。临别时，崔护赠她一支金钗。',
      origin: '取材于唐代诗人崔护《题都城南庄》背后的人面桃花故事。戏里，一支金钗成了两人定情的信物。',
      edition: '陕西渭南的碗碗腔皮影戏。此处选演崔护和桃小春初次相遇的「借水赠钗」一折。',
      description: '桃小春递水，崔护抬手相谢，以一支金钗定情。',
      source: 'https://www.sxqq.net/Information/news/5585',
      actors: ['手持金钗的崔护', '端着水杯的桃小春'],
      pivot: '69.69% 27.87%',
      // 桃小春先递水，崔护谢过，再举钗相赠。
      duration: 8400,
      arm: { width: 271, joint: [107,186], wrist: [55,151],
        edge: [[0,107],[57,107],[111,169],[110,187],[97,189],[77,196],[58,202],[47,202],[0,198]] },
      left: [[.1,-3,0,-1],[.23,2,0,3],[.31,2,.4,5],[.43,4,0,0],[.57,8,-.7,2],[.68,10,0,3],[.78,8,0,2],[.92,1,0,0]],
      right: [[.12,-7,-.9,-2],[.23,-8,0,-4],[.31,-8,0,-4],[.45,-3,0,1],[.59,-4,0,2],[.74,-8,.3,-3],[.87,-2,0,1]],
      gesture: [[.1,-14],[.28,-28],[.39,-11],[.5,-23],[.63,-13],[.72,-12],[.84,-17]],
      reply: [[.09,-7],[.23,-28],[.31,-28],[.46,-6],[.6,-12],[.73,-16],[.9,-5]],
      cup: [[.09,9],[.23,32],[.31,32],[.46,5],[.6,10],[.73,19],[.9,5]]
    },
    baishe: {
      scene: '断桥借伞',
      summary: '西湖边忽然下起雨来，许仙把油纸伞倾向白素贞。一把借出去的伞，给了两人再见的理由。后来他们结为夫妻，却因法海的阻挠而分离。',
      origin: '源自白蛇与许仙的民间传说。杭州西湖的断桥和雷峰塔，都是故事中的重要地点。',
      edition: '甘肃庆阳环县道情皮影戏。当地艺人曾把《白蛇传》搬上影幕，这里选取的是西湖借伞一幕。',
      description: '雨落断桥，许仙将油纸伞倾向迎面走来的白素贞。',
      source: 'https://www.sdada.edu.cn/info/1013/109162.htm',
      actors: ['撑着油纸伞的许仙', '向伞下靠近的白素贞'],
      pivot: '61.99% 30.02%',
      // 许仙转伞遮雨，白素贞移步入伞，举袖致谢。
      duration: 8200,
      arm: { width: 324, joint: [105,172], edge: [[0,117],[81,128],[105,157],[114,176],[110,204],[98,223],[98,242],[107,271],[106,300],[92,338],[0,338]] },
      left: [[.09,3,0,-2],[.23,13,-.8,1],[.36,21,0,3],[.52,24,0,2],[.69,24,0,2],[.83,12,-.7,0],[.95,0,0,0]],
      right: [[.1,2,0,2],[.22,-5,-.6,0],[.36,-18,0,-1],[.48,-31,-1,0],[.56,-33,0,-1],[.65,-32,.5,-6],[.72,-31,0,-1],[.86,-12,-1,1]],
      gesture: [[.09,-6],[.26,15],[.38,21],[.51,14],[.69,14],[.83,8],[.95,0]],
      reply: [[.11,24],[.23,29],[.37,6],[.5,-4],[.63,21],[.7,18],[.83,2]]
    }
  };

  const cards = Array.from(document.querySelectorAll('.play-card'));
  const showcase = document.getElementById('showcase');
  const navigation = document.querySelector('.nav');
  const galleryHeader = document.querySelector('.site-header');
  const stage = document.getElementById('stage');
  const act = document.getElementById('stage-act');
  const wheel = document.getElementById('stage-wheel');
  const previousShow = document.getElementById('previous-show');
  const nextShow = document.getElementById('next-show');
  const order = cards.map(card => card.hash.slice(1));
  const title = document.getElementById('show-title');
  const label = document.getElementById('scene-label');
  const description = document.getElementById('scene-description');
  const story = document.getElementById('story');
  const storyOpen = document.getElementById('story-open');
  const actors = act.querySelectorAll('.actor');
  let resumeStory = false;
  const source = document.getElementById('scene-source');
  const scenery = document.getElementById('scenery');
  const left = document.getElementById('left-actor');
  const right = document.getElementById('right-actor');
  const gesture = document.getElementById('gesture');
  const sleeve = act.querySelector('.actor__sleeve');
  const cup = document.createElement('span');
  cup.className = 'actor__cup';
  const poster = document.getElementById('stage-poster');
  const continuous = document.getElementById('continuous-show');
  const pause = document.getElementById('pause-show');
  const replay = document.getElementById('replay-show');
  const actions = document.getElementById('stage-actions');
  const fullscreen = document.getElementById('fullscreen-show');
  const fullscreenStatus = document.getElementById('fullscreen-status');
  const status = document.getElementById('stage-status');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  let selected = '';
  let selectionId = 0;
  let running = [];
  let wheelTurn = Promise.resolve();
  let wheelAngle = 0;
  let requestedTurn = null;
  let swipe = null;

  for (let index = 0; index < 23; index++) {
    const piece = document.createElement('i');
    piece.style.setProperty('--x', (8 + index * 37 % 84) + '%');
    piece.style.setProperty('--y', (13 + index * 21 % 52) + '%');
    piece.style.setProperty('--dx', ((index * 19 % 63) - 31) + 'px');
    piece.style.setProperty('--dy', ((index * 29 % 53) - 26) + 'px');
    piece.style.setProperty('--delay', (index * .113 % 1.35).toFixed(2) + 's');
    scenery.append(piece);
  }

  function moveNavigation(parent, hash) {
    if (navigation.parentElement !== parent) parent.prepend(navigation);
    navigation.querySelectorAll('#repertoire-menu a').forEach(link => {
      if (link.hash === hash) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
  }

  function resetMotion() {
    const previous = running;
    running = [];
    previous.forEach(animation => animation.cancel());
    stage.classList.remove('is-playing', 'is-paused');
    pause.disabled = true;
    pause.textContent = '暂停';
  }

  // Use the exposed edge of each sleeve to split the original sprite into
  // complementary cutouts. Coordinates use a 500-unit tall drawing board.
  function rigSleeve({ width, joint, edge, wrist }, path) {
    const point = ([x, y]) => (100 * x / width) + '% ' + (y / 5) + '%';
    const seam = edge.map(point).join(', ');
    sleeve.style.backgroundImage = 'url("' + path + '")';
    sleeve.style.transformOrigin = point(joint);
    sleeve.replaceChildren();
    sleeve.style.clipPath = wrist ? 'none' : 'polygon(' + seam + ')';
    right.style.position = wrist ? 'relative' : '';
    right.style.zIndex = wrist ? '1' : '';
    if (wrist) {
      // The cup stays level while the forearm pivots behind the front sleeve.
      const cuff = document.createElement('span');
      cuff.className = 'actor__cuff';
      cuff.style.clipPath = 'polygon(' + [[54,140],[83,149],[118,182],[91,221],[40,211],[52,159]].map(point).join(', ') + ')';
      cup.style.clipPath = 'polygon(' + [[0,108],[54,108],[56,159],[0,165]].map(point).join(', ') + ')';
      cup.style.transformOrigin = point(wrist);
      cup.style.backgroundImage = cuff.style.backgroundImage = sleeve.style.backgroundImage;
      sleeve.style.backgroundImage = 'none';
      sleeve.append(cuff, cup);
    }
    right.style.clipPath = 'polygon(0 0, ' + seam + ', 0 100%, 100% 100%, 100% 0)';
  }

  function bodyFrames(beats) {
    return [[0,0,0,0], ...beats, [1,0,0,0]].map(([offset, x, y, angle]) => ({
      offset, transform: 'translate(' + x + '%,' + y + '%) rotate(' + angle + 'deg)',
      easing: 'cubic-bezier(.42,0,.3,1)'
    }));
  }

  function jointFrames(beats) {
    return [[0,0], ...beats, [1,0]].map(([offset, angle]) => ({
      offset, transform: 'rotate(' + angle + 'deg)', easing: 'ease-in-out'
    }));
  }

  // Only the home page overture starts a continuous programme. Selecting a
  // specific title keeps that play on stage until the viewer chooses another.
  function setContinuous(enabled) {
    continuous.setAttribute('aria-pressed', String(enabled));
    continuous.textContent = enabled ? '连演中' : '连演';
    continuous.title = enabled ? '关闭连演，循环当前剧目' : '依次演出四折戏';
    if (running.length) scheduleTurn(running[0]);
  }

  function scheduleTurn(lead) {
    const active = continuous.getAttribute('aria-pressed') === 'true';
    const cycle = Math.floor(lead.currentTime / shows[selected].duration);
    lead.effect.updateTiming({iterations: active ? cycle + 1 : Infinity});
    lead.onfinish = active ? () => {
      if (running[0] !== lead || location.hash !== '#' + selected) return;
      if (document.hidden || document.querySelector('dialog[open], .nav__item.open') ||
          stage.classList.contains('is-paused') || swipe) {
        scheduleTurn(lead);
        return;
      }
      const slug = order[(order.indexOf(selected) + 1) % order.length];
      history.replaceState(null, '', '#' + slug);
      select(slug, false, 1);
    } : null;
  }
  setContinuous(Boolean(window.parasolOpening));
  continuous.addEventListener('click', () => setContinuous(continuous.getAttribute('aria-pressed') !== 'true'));
  navigation.querySelector('#repertoire-menu').addEventListener('click', event => {
    if (event.target.closest('a')) setContinuous(false);
  });

  function play() {
    resetMotion();
    const show = shows[selected];
    if (!show || !stage.classList.contains('is-ready') || motion.matches) return;
    stage.style.setProperty('--cycle', show.duration + 'ms');
    void stage.offsetWidth;
    stage.classList.add('is-playing');
    // The wheel arrives in the neutral pose, which is also the loop boundary.
    const options = { duration: show.duration, iterations: Infinity, fill: 'both' };
    running = [
      actors[0].animate(bodyFrames(show.left), options),
      actors[1].animate(bodyFrames(show.right), options),
      gesture.animate(jointFrames(show.gesture), options),
      sleeve.animate(jointFrames(show.reply), options)
    ];
    if (show.cup) running.push(cup.animate(jointFrames(show.cup), options));
    scheduleTurn(running[0]);
    pause.disabled = false;
    status.textContent = title.textContent + '开始演出';
  }

  function holdOutgoingAct() {
    if (!stage.classList.contains('is-ready') && poster.hidden) return null;
    const snapshot = act.cloneNode(true);
    snapshot.classList.add('is-outgoing');
    snapshot.inert = true;
    snapshot.removeAttribute('id');
    snapshot.setAttribute('aria-hidden', 'true');
    snapshot.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    snapshot.querySelector('.scenery').remove();

    const moving = act.querySelectorAll('.actor, .actor__gesture, .actor__sleeve, .actor__cup');
    const held = snapshot.querySelectorAll('.actor, .actor__gesture, .actor__sleeve, .actor__cup');
    moving.forEach((node, index) => {
      const style = getComputedStyle(node);
      Object.assign(held[index].style, {
        height: style.height, width: style.width,
        transform: style.transform, opacity: style.opacity
      });
      if (!poster.hidden) held[index].hidden = true;
    });
    stage.insertBefore(snapshot, act);
    return snapshot;
  }

  function directionBetween(from, to) {
    const move = order.indexOf(to) - order.indexOf(from);
    if (!from) return 1;
    return (Math.abs(move) <= order.length / 2 ? Math.sign(move) : -Math.sign(move)) || 1;
  }

  function revolve(outgoing, direction) {
    const sweep = 55 * direction;
    const options = { duration: 900, easing: 'cubic-bezier(.58,.03,.25,1)', fill: 'both' };
    const tracks = [
      act.animate([{ transform: 'rotate(' + sweep + 'deg)' }, { transform: 'rotate(0deg)' }], options),
      wheel.animate([{ transform: 'rotate(' + wheelAngle + 'deg)' },
        { transform: 'rotate(' + (wheelAngle - sweep) + 'deg)' }], options)
    ];
    if (outgoing) {
      tracks.push(outgoing.animate([{ transform: 'rotate(0deg)' },
        { transform: 'rotate(' + -sweep + 'deg)' }], options));
    }
    wheelAngle = (wheelAngle - sweep) % 360;
    wheel.style.transform = 'rotate(' + wheelAngle + 'deg)';
    stage.classList.add('is-turning');
    wheelTurn = Promise.allSettled(tracks.map(animation => animation.finished)).then(() => {
      tracks.forEach(animation => animation.cancel());
      outgoing?.remove();
      stage.classList.remove('is-turning');
    });
    return wheelTurn;
  }

  async function select(slug, focus, direction) {
    resumeStory = false;
    story.close();
    const token = ++selectionId;
    if (!slug) {
      const previousCard = cards[order.indexOf(selected)];
      if (document.fullscreenElement === showcase) {
        await document.exitFullscreen().catch(() => {});
        if (token !== selectionId) return;
      }
      resetMotion();
      setContinuous(false);
      selected = '';
      cards.forEach(card => card.removeAttribute('aria-current'));
      moveNavigation(galleryHeader, '#repertoire');
      showcase.hidden = true;
      fullscreenStatus.hidden = true;
      delete document.body.dataset.playingShow;
      stage.setAttribute('aria-busy', 'false');
      if (focus) previousCard?.focus({preventScroll:true});
      return;
    }

    stage.setAttribute('aria-busy', 'true');
    const show = shows[slug];
    const card = cards[order.indexOf(slug)];
    const roles = ['left', 'right', 'gesture'];
    const paths = roles.map(role => directory + slug + '-' + role + '.webp');
    const assets = await Promise.allSettled(paths.map(path => {
      const image = new Image();
      image.src = path;
      return image.decode();
    }));
    await wheelTurn;
    if (token !== selectionId) return;

    const doTurn = selected !== slug && !motion.matches;
    const outgoing = doTurn && selected ? holdOutgoingAct() : null;
    const turnDirection = direction || directionBetween(selected, slug);
    resetMotion();
    selected = slug;
    stage.classList.remove('is-ready');
    poster.hidden = true;
    cards.forEach(item => {
      if (item === card) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });

    title.textContent = card.querySelector('strong').textContent;
    label.textContent = card.querySelector('small').textContent + ' · ' + show.scene;
    document.getElementById('place-stamp').textContent = card.querySelector('small').textContent.split('·')[1].replace(/版$/, '');
    description.textContent = show.description;
    source.href = show.source;
    document.getElementById('story-title').textContent = title.textContent;
    document.getElementById('story-scene').textContent = label.textContent;
    label.textContent = label.textContent.replace('·', '').replace('版','');
    document.getElementById('story-summary').textContent = show.summary;
    document.getElementById('story-origin').textContent = show.origin;
    document.getElementById('story-edition').textContent = show.edition;
    actors.forEach((actor, i) => actor.setAttribute('aria-label', show.actors[i] + '，查看《' + title.textContent + '》介绍'));
    document.body.dataset.playingShow = slug;
    moveNavigation(showcase, '#' + slug);
    showcase.hidden = false;
    stage.dataset.show = slug;
    stage.setAttribute('aria-busy', 'false');
    actions.hidden = motion.matches;
    gesture.style.transformOrigin = show.pivot;
    rigSleeve(show.arm, paths[1]);
    left.alt = show.actors[0];
    right.alt = show.actors[1];
    [left, right, gesture].forEach((image, index) => { image.src = paths[index]; });
    replay.disabled = true;
    status.textContent = title.textContent + '准备登场';

    if (focus) {
      title.focus({preventScroll:true});
      window.scrollTo(0, 0);
    }

    const ready = assets.every(asset => asset.status === 'fulfilled');
    if (ready) {
      stage.classList.add('is-ready');
    } else {
      poster.src = directory + slug + '-poster.webp';
      poster.alt = title.textContent + '剧目图';
      poster.hidden = false;
      status.textContent = '动效加载失败，已显示剧目图';
    }

    if (window.parasolOpening) {
      await window.parasolOpening;
      if (token !== selectionId) return;
      window.parasolOpening = null;
      title.focus({preventScroll:true});
    }
    if (doTurn) await revolve(outgoing, turnDirection);
    if (token !== selectionId || !ready) return;
    replay.disabled = motion.matches;
    if (motion.matches) status.textContent = title.textContent + '剧目图已显示';
    else play();
  }

  function syncLocation(focus) {
    const slug = location.hash.slice(1);
    const turn = requestedTurn?.slug === slug ? requestedTurn : null;
    requestedTurn = null;
    select(Object.prototype.hasOwnProperty.call(shows, slug) ? slug : '', focus && !turn, turn?.direction);
  }

  function turnRelative(direction) {
    const from = order.indexOf(location.hash.slice(1));
    const slug = order[(from + direction + order.length) % order.length];
    requestedTurn = { slug, direction };
    location.hash = slug;
  }

  window.addEventListener('hashchange', event => {
    if (new URL(event.newURL).hash === location.hash) syncLocation(true);
  });
  cards.forEach(card => card.addEventListener('click', event => {
    if (card.hash !== location.hash || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    title.focus({preventScroll:true});
    window.scrollTo(0, 0);
    if (!stage.classList.contains('is-turning')) play();
  }));
  previousShow.addEventListener('click', () => turnRelative(-1));
  nextShow.addEventListener('click', () => turnRelative(1));
  showcase.addEventListener('keydown', event => {
    if (document.querySelector('dialog[open]') || event.target.closest('.nav') || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    turnRelative(event.key === 'ArrowLeft' ? -1 : 1);
  });
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.pointerType === 'mouse' || event.target.closest('.stage__turn')) return;
    swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
    // Keep taps targeted at the puppet while tracking a swipe across its edges.
    event.target.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointerup', event => {
    if (swipe?.id !== event.pointerId) return;
    const x = event.clientX - swipe.x;
    const y = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(x) >= 46 && Math.abs(x) > Math.abs(y) * 1.3) {
      turnRelative(x < 0 ? 1 : -1);
    } else if (event.target.closest('.actor') && Math.hypot(x, y) < 14) {
      // Browsers can suppress the first synthetic click after a fast swipe.
      openStory();
    }
  });
  stage.addEventListener('lostpointercapture', event => {
    if (swipe?.id === event.pointerId) swipe = null;
  });
  fullscreen.hidden = !(document.fullscreenEnabled && showcase.requestFullscreen);
  fullscreen.addEventListener('click', async () => {
    fullscreenStatus.hidden = true;
    try {
      if (document.fullscreenElement === showcase) await document.exitFullscreen();
      else await showcase.requestFullscreen();
    } catch {
      fullscreenStatus.textContent = '浏览器未能切换全屏，戏台仍铺满当前窗口。';
      fullscreenStatus.hidden = false;
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const active = document.fullscreenElement === showcase;
    fullscreen.textContent = active ? '退出全屏' : '全屏';
    fullscreen.setAttribute('aria-pressed', String(active));
    fullscreenStatus.hidden = true;
  });

  replay.addEventListener('click', () => play());
  function setPaused(paused) {
    if (!running.length || pause.disabled) return;
    stage.classList.toggle('is-paused', paused);
    running.forEach(animation => paused ? animation.pause() : animation.play());
    pause.textContent = paused ? '继续' : '暂停';
  }
  pause.addEventListener('click', () => setPaused(!stage.classList.contains('is-paused')));

  const leaves = story.querySelectorAll('.fan-choices button');
  const reading = story.querySelector('.fan-reading');
  function readLeaf(target) {
    leaves.forEach(button => {
      const active = target === button;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
      button.setAttribute('aria-pressed', String(active));
    });
    reading.scrollLeft = 0;
    reading.scrollTop = 0;
  }
  leaves.forEach(button => button.addEventListener('click', () => readLeaf(button)));

  function openStory() {
    if (story.open || selected !== location.hash.slice(1) || stage.classList.contains('is-turning')
        || stage.getAttribute('aria-busy') === 'true') return;
    resumeStory = !pause.disabled && !stage.classList.contains('is-paused');
    if (resumeStory) setPaused(true);
    backdropPressed = false;
    readLeaf(leaves[0]);
    story.showModal();
    story.scrollTop = 0;
  }
  actors.forEach(actor => actor.addEventListener('click', openStory));
  storyOpen.addEventListener('click', openStory);
  document.getElementById('story-close').addEventListener('click', () => story.close());
  let backdropPressed = false;
  story.addEventListener('pointerdown', event => {
    backdropPressed = event.target === story;
  });
  story.addEventListener('click', event => {
    if (backdropPressed && event.target === story) story.close();
    backdropPressed = false;
  });
  story.addEventListener('close', () => {
    if (story.open) return;
    if (resumeStory) setPaused(false);
    resumeStory = false;
  });
  motion.addEventListener('change', () => syncLocation(false));
  syncLocation(false);
})();

