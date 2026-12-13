(() => {
  const rows = [
    ['qin','琴','清音','./assets/heritage/qin.jpg','她把七弦琴轻轻拢在怀里','琴弦从指尖一路延到发冠','青衫上的云纹绕过袖口','像一曲清音，余韵未歇','42.6% 17%,48% 16%,51% 19%,50.8% 23%,49.5% 25.5%,47.6% 26.3%,44% 26.8%,43.5% 24%,42% 23.8%,42.7% 21%'],
    ['qi','棋','一局','./assets/heritage/qi.jpg','一枚黑子，悬在指尖','她垂眼看向未落的那一步','方格从发髻铺到裙前','黑白之间，藏着一盘棋','40.1% 16%,48% 16%,50.4% 21%,49% 25%,46% 27%,41.9% 27.5%,41.8% 24.4%,39.6% 24.3%,40.9% 20.5%'],
    ['shu','书','展卷','./assets/heritage/shu.jpg','她捧起一卷书，微微低眉','金冠像两页翻开的书笺','一行行细字落在卷上','粉袖间的花也悄然开了','43% 16%,50% 15%,52% 20%,52.4% 24%,50.3% 25.5%,45.7% 26.4%,44.8% 23.8%,43.2% 23.8%,43.6% 21%'],
    ['hua','画','丹青','./assets/heritage/hua.jpg','一手舒卷，一手悬笔','画上还留着一片空白','循着青绿的裙裾望去','远山与流水，已在衣间','47% 16%,54% 17%,55.9% 24%,54.3% 26.6%,48.7% 27.6%,48.3% 24.4%,46.5% 24.2%,47.7% 21%']
  ];
  const root=document.querySelector('#gallery');
  const panels=root.querySelector('.panels');
  const keys=[...root.querySelectorAll('[data-n]')];
  let index=-1, finger;
  function change(n) {
    n=(n+4)%4;
    if(n===index)return;
    index=n;
    const [id,name,tag,img,...lines]=rows[n];
    const face=lines.pop();
    const old=panels.lastElementChild;
    if(old){
      old.setAttribute('aria-hidden','true');old.inert=true;
      old.classList.add('exit');
      setTimeout(()=>old.remove(),750);
    }
    const section=document.createElement('section');
    section.className='art '+id+(n%2?' right':'');
    const puppet='<div class="puppet"><i style="clip-path:polygon('+face+')"></i><img draggable="false" src="'+img+'" alt=""></div>';
    section.innerHTML='<div class="closeup" aria-hidden="true">'+puppet+'</div>'+
      '<div class="caption"><h2>'+name+'</h2><span>'+tag+'</span></div>'+
      '<div class="verses">'+lines.map((s,i)=>'<p style="--i:'+i+'">'+s+'</p>').join('')+'</div>'+
      '<button class="mini" aria-label="切换到'+rows[(n+1)%4][1]+'"><div class="fan"></div>'+puppet+'</button>';
    panels.append(section);
    section.querySelector('.mini').onclick=()=>change(n+1);
    keys.forEach((key,i)=>key.setAttribute('aria-pressed',String(i===n)));
    document.title='皮影延伸 · '+name+' · 灯下影';
    if(location.hash||old)history.replaceState(null,'','#'+id);
  }
  keys.forEach((key,i)=>key.onclick=()=>change(i));
  root.querySelector('.arrow').onclick=()=>change(index-1);
  root.querySelector('.arrow:last-child').onclick=()=>change(index+1);
  document.addEventListener('keydown',e=>{
    if(document.querySelector('dialog[open],.nav__item.open'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')change(index+(e.key==='ArrowLeft'?-1:1));
  });
  root.addEventListener('touchstart',e=>finger=e.touches[0],{passive:true});
  root.addEventListener('touchend',e=>{
    const tip=e.changedTouches[0];
    if(!finger)return;
    const dx=tip.clientX-finger.clientX;
    if(Math.abs(dx)>Math.max(44,Math.abs(tip.clientY-finger.clientY))){if(e.cancelable)e.preventDefault();change(index+(dx>0?-1:1));}
    finger=null;
  },{passive:false});
  const route=()=>change(Math.max(0,rows.findIndex(r=>location.hash==='#'+r[0])));
  addEventListener('hashchange',route);route();
})();
