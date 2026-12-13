(() => {
  const nav = document.querySelector('.nav');
  nav.innerHTML = `
    <a class="seal" href="./index.html?home" aria-label="返回灯下影首页" title="返回首页">
      <img src="./assets/flower-window.svg" width="52" height="52" alt="灯下影花窗标识">
    </a>
    <div class="nav__links">
      <div class="nav__item">
        <a class="nav__trigger" href="./plays.html" aria-haspopup="true" aria-expanded="false" aria-controls="repertoire-menu">剧目<i class="nav__caret"></i></a>
        <div class="nav__dd nav__dd--repertoire" id="repertoire-menu">
          <a class="all-plays" href="./plays.html#repertoire">剧目总览<span class="nav__region">四折</span></a>
          <a href="./plays.html#xixiang">
            西厢记<span class="nav__region">陕西·华县版</span>
          </a>
          <a href="./plays.html#queqiao">
            鹊桥会<span class="nav__region">上海·七宝版</span>
          </a>
          <a href="./plays.html#jinwanchai">
            金碗钗<span class="nav__region">陕西·渭南版</span>
          </a>
          <a href="./plays.html#baishe">
            白蛇传<span class="nav__region">甘肃·环县版</span>
          </a>
        </div>
      </div>
      <span class="nav__dot"></span>
      <div class="nav__item">
        <a class="nav__trigger" href="#heritage" aria-haspopup="true" aria-expanded="false">传承<i class="nav__caret"></i></a>
        <div class="nav__dd">
          <a href="./origins.html">千年源流<span>从隔幕望影到各地流派</span></a>
          <a href="#craft">刻染烫缀<span>一张牛皮上的雕刻与敷彩</span></a>
          <a href="#masters">守艺人<span>一双手，撑起整座戏台</span></a>
          <a href="#legacy">非遗保护<span>国家级非物质文化遗产</span></a>
        </div>
      </div>
      <span class="nav__dot"></span>
      <div class="nav__item">
        <a class="nav__trigger" href="#workshop" aria-haspopup="true" aria-expanded="false">工坊<i class="nav__caret"></i></a>
        <div class="nav__dd">
          <a href="#experience">体验课<span>亲手挑一次影人</span></a>
          <a href="./studio.html">定制影人<span>选冠饰、配衣袖，为影人敷彩</span></a>
          <a href="#visit">研学与参观<span>走进幕布之后</span></a>
        </div>
      </div>
      <span class="nav__dot"></span>
      <a href="#about">关于</a>
    </div>
  `;
  const theatre = document.getElementById('showcase');
  if (theatre) {
    nav.querySelectorAll('a[href^="./plays.html#"]').forEach(link => {
      link.setAttribute('href', link.hash);
    });
  }

  const sections = {
    craft: '先把人物画在处理好的皮料上，沿轮廓雕出眉眼和衣纹，再敷上颜色。肩、肘、腕分开制作，用线缀成活动的关节。灯光从镂空处透出，花纹便落在了幕上。',
    masters: '看张生行礼时，可以留意扇子和手腕。操纵影人的艺人一手稳住身杆，一手挑动手杆，让抬手、俯身、收扇各有节拍。',
    legacy: '一出戏的传承，既要留下影人和唱本，也要把挑杆的手法、唱腔和锣鼓点教给下一代。点开影人的团扇，选「流派」可以了解这一折的地方版本。',
    experience: '点左上角的花窗回到首页。先挑亮灯笼，试着挥袖、回身。再选「走步」，左右移动鼠标或在幕上拖动，看看影人的脚步和衣袖如何配合。',
    visit: '从「剧目」里选一折，观察两位影人的动作如何呼应。点一下人物，在团扇上读戏文、找故事出处，再跟着版本资料探访当地皮影。',
    about: '「灯下影」是一座可以亲手操纵影人的线上戏台。首页可以挑灯、走步、挥袖，点「今晚有戏」便可随一把油纸伞走入四折皮影戏。'
  };
  const note = document.createElement('dialog');
  note.className = 'nav-note';
  note.setAttribute('aria-labelledby','note-title');
  note.innerHTML = '<button type="button" aria-label="关闭">×</button><h2 id="note-title"></h2><p></p>';
  note.addEventListener('click', event => {
    if (event.target === note || event.target.closest('button')) note.close();
  });
  const items = nav.querySelectorAll('.nav__item');
  function expand(current) {
    items.forEach(item => {
      const active = item === current;
      item.classList.toggle('open', active);
      item.querySelector('.nav__trigger').setAttribute('aria-expanded', String(active));
    });
  }
  items.forEach(item => {
    const trigger = item.querySelector('.nav__trigger');
    item.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && matchMedia('(hover:hover)').matches) expand(item);
    });
    item.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse' && !item.matches(':focus-within')) expand(null);
    });
    // A browser can drop the compatibility click immediately after a swipe.
    let finger;
    trigger.addEventListener('touchstart', event => {
      finger = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive:true});
    trigger.addEventListener('touchend', event => {
      const end = event.changedTouches[0];
      if (!finger || !event.cancelable || Math.hypot(end.clientX-finger.clientX, end.clientY-finger.clientY)>12) return;
      event.preventDefault();
      finger = null;
      trigger.click();
    }, {passive:false});
    trigger.addEventListener('click', event => {
      event.preventDefault();
      expand(event.detail && matchMedia('(hover:hover)').matches ? item :
        item.classList.contains('open') ? null : item);
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      nav.querySelector('.open .nav__trigger')?.focus();
      expand(null);
    }
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target)) expand(null);
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('.nav a');
    if (link?.matches('.nav__trigger')) return;
    expand(null);
    if (!link) return;
    const body = sections[link.hash.slice(1)];
    if (!body) return;
    event.preventDefault();
    (document.fullscreenElement || document.body).append(note);
    note.querySelector('h2').textContent = link.firstChild.textContent;
    note.querySelector('p').textContent = body;
    note.showModal();
  });
})();
