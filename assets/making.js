(() => {
  // 坐标分别对应卷中标记、推近后的构图中心（单位为画卷百分比）。
  const steps=[
    ['选皮',16,34,17,32,'一张影人的脸要透光，关节又得经得住反复挑动。艺人将牛皮迎着光展开，挑出厚薄匀净、没有伤痕的部分，留给眉眼和衣纹。'],
    ['制皮',35,41,37,33,'把选好的皮浸软，刮去毛和油脂，再绷紧晾干。原先厚重的皮料渐渐透亮，放在灯前，薄厚不匀的地方也就显了出来。'],
    ['画稿',54,36,61,33,'先在纸上定出影人的侧脸、身段和行头。眉梢向上挑几分，眼尾往下收一笔，人物的神情便有了变化。再把活动的四肢分开画。'],
    ['过稿',76,37,83,33,'将皮料润软铺平，照着纸样用针尖轻轻勾划。细细的线痕留在皮面上，哪里下刀，哪里留作关节，都要先在这一步标清。'],
    ['镂刻',19,72,15,69,'一手持刀，一手转动皮料，让细密的花纹从刀下走出来。镂空的地方能透过灯光，留下的细线则连住整片衣袖。'],
    ['敷彩',31,73,37,69,'把颜色分区铺在刻好的皮片上。衣襟、袖缘、花心一处处染开，再举到灯前看一看，颜色透过亮光，才是观众在幕上看到的样子。'],
    ['发汗熨平',62,73,61,69,'上色后的皮片容易卷曲。艺人掌握火候，隔着衬层加热、按压，使水分散去，色彩稳定下来，皮片也重新平整，演出时才能贴近影幕。'],
    ['缀结合成',90,71,85,69,'将头、身和四肢按次序叠合，在肩、肘、膝等处穿线缀接，再装上操纵杆。对着幕布试一试，抬手时袖子能垂落，迈步时双腿能交替，一位影人就做成了。']
  ];
  const nums='壹贰叁肆伍陆柒捌';
  const el=s=>document.querySelector(s);
  const main=el('#workshop'), frame=el('.viewport'), table=el('.table'), map=el('.painting'), panel=el('aside');
  const mobile=matchMedia('(max-aspect-ratio: 4/5)');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  let current=-1, lastFocus, timer, pan=0;
  const list=steps.map(([name,x,y],i)=>{
    const mark=document.createElement('button');
    mark.className='pin';mark.textContent=name;mark.style.cssText='left:'+x+'%;top:'+y+'%;--i:'+i;
    mark.setAttribute('aria-label','近看'+name);
    el('.pins').append(mark);
    const tab=document.createElement('button');tab.innerHTML='<span>'+nums[i]+'</span>'+name;el('.stages').append(tab);
    tab.onclick=mark.onclick=()=>select(i);
    return tab;
  });
  function focusMap(){
    if(current<0){map.style.transform='';return;}
    const [,,,x,y]=steps[current];
    const w=table.clientWidth,h=table.clientHeight;
    const portrait=mobile.matches;
    const scale=portrait?Math.max(frame.clientWidth/w*3.35,frame.clientHeight/h*1.85):Math.max(frame.clientWidth/w*2.88,frame.clientHeight/h*2.02);
    const dx=frame.clientWidth*(portrait?.5:.34)-w*scale*x/100-table.offsetLeft;
    const dy=frame.clientHeight*.5-h*scale*y/100-table.offsetTop;
    map.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')';
  }
  function finish(){
    clearTimeout(timer);
    main.classList.remove('opening');
  }
  function select(i){
    finish();
    if(current<0)lastFocus=document.activeElement;
    current=(i+8)%8;
    const [name,,,,,text]=steps[current];
    if(!main.classList.contains('detail')){
      pan=frame.scrollLeft;
      const before=map.getBoundingClientRect();
      main.classList.add('detail');
      frame.scrollLeft=0;
      align(before);
    }
    el('.pins').inert=true;panel.hidden=false;
    el('aside header span').textContent=nums[current];
    el('h2').textContent=name;el('aside p').textContent=text;
    el('.reading').scrollTop=0;
    list.forEach((tab,j)=>tab.setAttribute('aria-pressed',String(j===current)));
    if(!reduce.matches)el('.reading').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'});
    focusMap();
    if(lastFocus?.classList.contains('pin')&&document.activeElement===lastFocus)el('.back').focus({preventScroll:true});
  }
  function align(before){
    if(!mobile.matches)return;
    const after=table.getBoundingClientRect();
    map.style.transition='none';
    map.style.transform='translate('+(before.left-after.left)+'px,'+(before.top-after.top)+'px) scale('+(before.width/after.width)+')';
    map.offsetWidth;
    map.style.transition='';
  }
  function overview(){
    const before=map.getBoundingClientRect();
    panel.hidden=true;main.classList.remove('detail');
    frame.scrollLeft=pan;align(before);
    el('.pins').inert=false;
    current=-1;list.forEach(tab=>tab.setAttribute('aria-pressed','false'));
    focusMap();
    if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
  }
  function play(){
    if(current>=0)overview();
    finish();frame.scrollLeft=0;main.offsetWidth;
    if(reduce.matches)return;
    main.classList.add('opening');
    timer=setTimeout(finish,3700);
  }
  el('.back').onclick=overview;
  el('.replay').onclick=play;
  el('.turn button').onclick=()=>select(current-1);
  el('.turn button:last-child').onclick=()=>select(current+1);
  frame.addEventListener('click',e=>{if(current>=0&&!e.target.closest('button'))overview()});
  document.addEventListener('keydown',e=>{
    if(document.querySelector('dialog[open],.nav__item.open')||e.target.closest('.nav'))return;
    if(e.key==='Escape'&&current>=0)overview();
    if(e.key==='ArrowRight')select(current+1);
    if(e.key==='ArrowLeft')select(current===-1?7:current-1);
  });
  addEventListener('resize',focusMap);
  const art=el('.landscape');
  if(art.complete)play();
  else art.onload=()=>{if(current<0)play()};
})();
