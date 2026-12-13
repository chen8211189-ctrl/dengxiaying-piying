(() => {
  const records = 'https://www.ihchina.cn/Article/Index/detail?id=18619';
  const scenes = [
    ['汉代','起源传说','隔幕望影','相传，汉武帝思念已故的李夫人。有人点起灯烛，隔着帷帐映出她的身影。这个故事流传至今，影戏究竟始于何时，仍无定论。','river.webp',records],
    ['唐代','灯前讲唱','以影说书','唐代，僧人用通俗的故事讲解佛经，有时还配上图画。有学者认为，图画与说唱相伴的“俗讲”，可能孕育了后来的影戏。','gorge.webp','https://www.ihchina.cn/project_details/11504'],
    ['两宋','瓦舍勾栏','影戏入市','走进汴京的瓦舍，已经能听到影戏艺人的唱声。《东京梦华录》记下了董十五、赵七等人的名字。到宋代，影戏已有了自己的观众。','city.webp',records],
    ['明清','乡音入戏','一方声腔','影班走过一地又一地，乡音唱进了戏文，地方审美也落在刻刀下。陕西、滦州、江南等地的皮影，渐渐有了各自的唱腔、造型与身段。','city.webp','https://www.ihchina.cn/project_details/11504'],
    ['当代','薪火相传','今夜有戏','2011 年，中国皮影戏列入联合国教科文组织人类非物质文化遗产代表作名录。灯火再亮，幕后的手指一动，古老的故事又有了呼吸。','theater.jpg','https://www.ihchina.cn/project_details/9992.html']
  ];
  const find = s => document.querySelector(s);
  const world = find('.landscape'), article = find('article'), steps = find('.steps');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  let index = -1, lock = 0, last = 0, start;
  // Near banks travel past the camera independently of the receding valley.
  const banks = [
    ['0 0,11% 5%,16% 13%,18% 29%,22% 23%,27% 31%,29% 48%,39% 48%,43% 65%,47% 75%,0 77%',
     '100% 12%,91% 17%,87% 28%,81% 31%,78% 50%,72% 58%,61% 74%,100% 76%'],
    ['0 0,27% 0,24% 26%,20% 40%,23% 59%,35% 66%,46% 100%,0 100%',
     '100% 0,84% 0,78% 17%,78% 37%,73% 59%,64% 74%,52% 100%,100% 100%']
  ];
  const chapters = scenes.map(([era,,,,file],i) => {
    const button = document.createElement('button');
    button.textContent = era;
    button.addEventListener('click',()=>go(i));
    steps.append(button);
    const view = document.createElement('div');
    view.className = 'view view'+i;
    const art = document.createElement('div');
    art.className = 'art';
    art.style.setProperty('--painting','url("./origins/'+file+'")');
    view.append(art);
    for (const edge of banks[i] || []) {
      const bank = document.createElement('i');
      bank.style.clipPath = 'polygon('+edge+')';
      art.append(bank);
    }
    if(i===0){
      const flock = document.createElement('div');
      flock.className='flock';
      for(let j=0;j<7;j++){
        const bird=document.createElement('i');
        bird.style.cssText='left:'+j*16+'%;top:'+(Math.abs(4-j)*15+j%2*8)+'%;scale:'+(1-j*.072)+';animation-delay:-'+j*.27+'s';
        flock.append(bird);
      }
      view.append(flock);
    }
    if(i===3){
      view.innerHTML += '<div class="troupe"><span><img src="./assets/plays/queqiao-left.webp" alt=""><img class="wrist" src="./assets/plays/queqiao-gesture.webp" alt=""></span><img src="./assets/plays/queqiao-right.webp" alt=""></div>';
    }
    world.append(view);
    return view;
  });
  for(let k=0;k<32;k++){
    const spark = document.createElement('i');
    spark.style.cssText='left:'+((k*43)%100)+'%;bottom:'+((k*29)%66)+'%;animation-delay:-'+(k*.91)+'s;animation-duration:'+(6+k%7)+'s';
    find('.lights').append(spark);
  }
  function go(to){
    if(to<0 || to>=scenes.length || to===index) return;
    const previous = chapters[index], current = chapters[to], forward = to>index;
    const ms = reduce.matches ? 0 : 1450;
    lock = performance.now() + (previous ? ms*.72 : 0);
    const animate = (node,frames,delay=0,duration=ms) => {
      if(ms)node.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.47,.06,.19,1)'});
    };
    for (const view of chapters){
      view.getAnimations({subtree:true}).filter(a=>!a.animationName).forEach(a=>a.cancel());
      view.classList.toggle('current',view===current);
    }
    if(previous){
      const pullback = to===4 || (forward && index===1);
      const depth = pullback ? .76 : forward ? 2.45 : .75;
      previous.style.zIndex='1';
      current.style.zIndex='2';
      animate(previous,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale('+depth+')'}]);
      animate(current,[{opacity:0,transform:'scale('+(depth>1?1:2.55)+')'},{opacity:1,transform:'scale(1)'}],ms*.15,ms*.85);
      previous.querySelectorAll('.art i').forEach((side,i)=>animate(side,[{transform:'none'},{transform:'translateX('+(i?1:-1)*42+'%) scale(1.35)'}],0,ms*.88));
      animate(find('.haze'),[{opacity:.1},{opacity:.87,offset:.42},{opacity:.1}]);
    }else animate(current,[{opacity:0,transform:'scale(1.22)'},{opacity:1,transform:'none'}]);
    index=to;
    const [era,label,heading,copy,,source]=scenes[to];
    document.body.dataset.step=to;
    find('#episode').textContent=era+'　·　'+label;
    find('h2').textContent=heading;
    find('#words').textContent=copy;
    find('#credit').href=source;
    find('.visit').hidden=to!==4;
    find('#back').disabled=to===0;
    find('#forward').disabled=to===4;
    Array.from(steps.children).forEach((b,i)=>b.setAttribute('aria-current',String(i===to)));
    article.getAnimations({subtree:true}).forEach(a=>a.cancel());
    [...article.children].filter(e=>e.offsetWidth).forEach((item,k)=>{
      animate(item,[{opacity:0,transform:'translateY('+(forward?24:-24)+'px)',filter:'blur(7px)'},{opacity:1,transform:'none',filter:'none'}],ms*(previous ? .43 : .09)+k*ms*.065,ms*.57);
    });
  }
  const covered=()=>document.querySelector('dialog[open],.nav__item.open');
  window.addEventListener('wheel',e=>{
    if(e.ctrlKey||covered()||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
    e.preventDefault();
    const now=performance.now(),gap=now-last;
    last=now;
    if(now<lock||gap<155||!e.deltaY)return;
    go(index+Math.sign(e.deltaY));
  },{passive:false});
  window.addEventListener('keydown',e=>{
    if(covered()||e.target.closest('.nav')||e.altKey||e.ctrlKey||e.metaKey)return;
    const shift={ArrowUp:-1,ArrowLeft:-1,PageUp:-1,ArrowDown:1,ArrowRight:1,PageDown:1}[e.key];
    if(shift){e.preventDefault();if(!e.repeat)go(index+shift)}
  });
  find('#journey').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0].clientY:null},{passive:true});
  find('#journey').addEventListener('touchend',e=>{
    if(start==null||covered())return;
    const dy=start-e.changedTouches[0].clientY;
    if(Math.abs(dy)>38)go(index+Math.sign(dy));
    start=null;
  });
  find('#back').onclick=()=>go(index-1);
  find('#forward').onclick=()=>go(index+1);
  go(0);
})();
