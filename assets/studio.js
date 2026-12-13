(() => {
  const $ = id => document.getElementById(id);
  const dyes = [
    ['藤黄','#e99116'],['朱砂','#bf321d'],['石绿','#237463'],['花青','#284e76'],
    ['藕荷','#975170'],['赭石','#9c4a20'],['象牙','#f5dca1'],['墨棕','#432420']
  ];
  const parts=['冠饰','衣襟','衣袖','裙摆'];
  const options=[['花翎','步摇','莲冠'],['对襟','云肩','霞帔'],['花袖','水袖','飞袖'],['百褶','曲裾','霓裳']];
  const styles=[
    ['金桂',[0,0,0,0],[0,1,0,0]],
    ['绛雪',[1,1,1,1],[1,6,1,1]],
    ['青鸾',[2,2,2,2],[2,0,6,2]],
    ['芙蓉',[0,2,1,2],[4,4,4,6]]
  ];
  const crops=['315 0 455 397','340 362 330 366','86 519 400 525','150 729 815 750'];
  const copy=x=>JSON.parse(JSON.stringify(x));
  let state=copy(styles[0]), part=0;
  const history=[];
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const ink='#541b0c', rouge='#9d2012', gold='#ffcd63';
  const path=(d,fill,other='')=>'<path d="'+d+'" fill="'+fill+'" '+other+'/>';
  const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const group=(attr,children)=>'<g '+attr+'>'+children+'</g>';
  const at=(x,y,size,inside,rot=0)=>group('transform="translate('+x+' '+y+') rotate('+rot+') scale('+size+')"',inside);
  const rotate=(n,unit)=>repeat(n,i=>group('transform="rotate('+360*i/n+')"',unit));
  const use=(id,x,y,s=1,r=0)=>at(x,y,s,'<use href="#'+id+'"/>',r);
  const pin=(x,y,r)=>circle(x,y,r,'url(#joint)')+circle(x,y,r*.33,'#481505')+circle(x-3,y-4,r*.14,'#eda140');
  const flower=(x,y,r,angle=0)=>use('bloom',x,y,r/49,angle);
  const vine=(x,y,s,r)=>use('vine',x,y,s,r);
  const limb=(d,c,trim='')=>path(d,c)+path(d,'url(#leather)')+trim;
  const rosette = rotate(12,path('M-3-9 Q-17-26 0-47 Q17-26 3-9 Z',rouge)+path('M0-16 Q-8-27 0-39 Q8-27 0-16','#ffe8a8'))+circle(0,0,12,gold)+circle(0,0,6,rouge);
  const leaf = path('M0 0Q-17-26 3-55Q17-28 0 0M0 0Q-59-6-57-37Q-29-40 0 0M0 0Q47-8 50-37Q20-29 0 0',rouge)+path('M0 0Q-27-17-46-30M0 0L3-43M0 0L38-28','none');
  const texture = '<defs><radialGradient id="joint"><stop stop-color="#350f04"/><stop offset=".76" stop-color="#330e07" stop-opacity=".93"/><stop offset="1" stop-color="#771900" stop-opacity=".8"/></radialGradient>'+
    '<linearGradient id="leather" x2="1" y2=".45"><stop stop-color="#450f00" stop-opacity=".65"/><stop offset=".22" stop-color="#f96900" stop-opacity=".12"/><stop offset=".52" stop-color="#ffe197" stop-opacity=".25"/><stop offset=".8" stop-color="#ea6100" stop-opacity=".14"/><stop offset="1" stop-color="#350600" stop-opacity=".54"/></linearGradient>'+
    '<pattern id="lace" width="126" height="132" patternUnits="userSpaceOnUse">'+
    at(63,66,1,rotate(14,path('M0-17Q-11-31 0-54Q11-31 0-17','black','stroke="none"'))+circle(0,0,12,'black'))+
    repeat(4,i=>at(i%2*126,Math.floor(i/2)*132,.72,rotate(8,path('M0-9 Q-17-27 0-44 Q17-27 0-9','black','stroke="none"'))))+'</pattern>'+
    '<mask id="cuts" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1500"><rect width="1000" height="1500" fill="white"/><rect width="1000" height="1500" fill="url(#lace)"/></mask>'+
    '<g id="bloom" stroke="'+ink+'" stroke-width="1.6">'+rosette+'</g><g id="vine" stroke="'+ink+'" stroke-width="2">'+leaf+'</g></defs>';
  const hand=path('M161 614Q116 617 77 604L36 587Q44 609 83 616Q49 622 24 657Q48 645 70 635L36 665Q56 662 84 640L61 666Q80 665 100 642L126 653L166 646Z','#f9cf7d')+
    path('M84 616Q119 621 129 642M61 637L93 627M82 640L103 633','none');
  function crown(type,c){
    const base=limb('M405 222Q470 188 539 228L562 200Q514 170 436 177L395 199Z',c);
    let ornament='';
    if(type===0)ornament=path('M461 187Q355 135 414 67Q394 129 474 139Q405 82 509 67Q634-6 617 119Q598 61 564 95Q543 127 546 178L519 197Q505 132 540 91Q479 111 486 153L502 186Z',c)+
      vine(506,154,1,-21)+vine(549,165,.83,49)+vine(454,161,.66,-60)+flower(506,57,46)+flower(400,117,33)+flower(608,126,36)+flower(434,71,24)+
      repeat(3,i=>at(552+i*12,196,.72+i*.1,path('M0 0Q-5 144-13 202L0 220L13 202Q4 121 0 0Z',c)+repeat(11,j=>circle(0,51+j*14,3.9,'#fff3d4')),-39+i*4));
    if(type===1)ornament=circle(536,135,81,'#331914')+circle(531,132,69,c)+
      at(476,148,1,rotate(8,path('M0-8Q-48-38 0-99Q48-38 0-8Z',c)+path('M0-15Q-27-43 0-83Q26-41 0-15Z','#ffe7ad')))+
      flower(476,148,57)+flower(584,131,44)+flower(610,192,33)+
      repeat(5,i=>at(587+i*21,168-i*5,1,path('M0 0V'+(120+i%3*31),'none')+repeat(9,j=>circle(0,18+j*12,4,gold))+at(0,115+i%3*30,.7,path('M0 0Q-31 40 0 79Q30 40 0 0Z',c))));
    if(type===2)ornament=repeat(7,i=>at(492,200,1-Math.abs(i-3)*.09,limb('M0 0Q-66-66 0-182Q66-66 0 0Z',c)+path('M0-33Q-31-67 0-144Q31-67 0-33Z',gold)+vine(0,-55,.84,0),(i-3)*23))+flower(491,141,50)+
      path('M531 192Q746 52 741 137Q719 112 592 185Q670 169 711 245Q632 190 548 227Z',c);
    return ornament+base+repeat(5,i=>flower(411+i*34,194+(i-1)**2*1.6,21));
  }
  function head(t,c){
    return group('class="head" data-part="0"',
      path('M473 237Q477 177 552 211C602 227 614 296 563 311C676 336 594 404 540 315L508 316Z M566 320Q605 359 611 340Q614 329 566 320Z','#351714','fill-rule="evenodd"')+
      path('M422 209Q388 243 418 277L404 318Q405 327 420 321L427 329L421 333L431 342Q430 363 449 360Q478 358 505 317L524 288Q476 252 479 223Z','#ffe1a1')+
      path('M415 280Q416 253 464 254Q438 258 415 280M422 294Q442 273 463 270Q438 279 422 294','#38130a')+
      path('M421 294Q434 276 453 278Q436 295 421 294Z','#fff2cd')+circle(432,288,4,ink)+circle(420,257,3,rouge)+
      path('M420 325Q428 325 438 320L430 330L421 334L430 334L438 320',rouge)+
      path('M480 217Q463 266 506 287Q522 257 538 282Q562 248 535 220Z','#4b1a0d')+
      path('M499 291 Q501 257 522 274 Q542 292 510 314Z M507 294Q526 280 514 301','#edb96c')+circle(511,311,6,rouge)+path('M512 316Q490 353 514 351Q529 346 512 316',gold)+crown(t,c));
  }
  function blouse(t,c){
    let sash=['M429 401Q451 478 491 485L565 375L586 395Q528 475 468 606L444 587L475 514L413 454Z',
      'M425 407Q447 463 546 377Q641 374 633 492Q581 457 541 509L469 556L409 514Q369 444 425 407Z',
      'M434 395Q458 486 447 551Q495 437 557 378L598 402Q472 558 484 659L442 651Q455 504 413 417Z'][t];
    return group('data-part="1"',limb('M418 405Q461 372 540 378Q622 395 578 529L550 601L451 635Q433 559 403 526Q374 474 418 405Z',c)+
      path('M477 343Q499 391 425 418L432 486L463 495L551 386L519 298Q511 325 477 343','#ffdb91')+
      path('M458 402Q512 443 548 377','none','stroke-dasharray="4 5" stroke-width="6"')+
      path(sash,rouge)+repeat(6,i=>flower(548-i*18,402+i*34,16))+
      path('M434 599L558 575L564 621L438 646Z',gold)+repeat(4,i=>flower(453+i*30,620-i*6,16)));
  }
  function sleeves(t,c,far){
    const upper=far?'M548 459Q516 390 583 409Q634 422 713 604Q732 665 665 669L542 458Z':'M450 479Q419 381 391 425L318 636Q312 688 380 691Z';
    const silk=[
      'M396 668Q385 763 190 908Q143 814 146 603L365 611Q406 614 396 668Z',
      'M399 667Q350 759 311 976Q75 877 141 598L356 611Q400 609 399 667Z',
      'M400 665Q333 729 318 855Q204 780 74 889Q130 829 149 609L364 611Q400 612 400 665Z'
    ][t];
    const cuff=['M146 603Q141 814 190 908L236 869Q187 708 194 606Z','M141 598Q75 877 311 976L319 917Q140 829 186 600Z','M149 609Q130 829 74 889L140 844Q177 801 194 609Z'][t];
    const f=far?'translate(689 629) rotate(23) scale(-.9 1) translate(-365 -661)':'';
    return group('data-part="2"',limb(upper,c)+
      (far?flower(625,518,39)+vine(604,480,.6,0):flower(383,542,32)+vine(396,500,.53,15))+
      group('class="elbow '+(far?'far':'near')+'"',group('transform="'+f+'"',hand+group('mask="url(#cuts)"',limb(silk,c))+path(silk,'none','stroke-width="5"')+
      path(cuff,rouge)+repeat(6,i=>flower([171,161,171][t]+[1.45,2,-1.55][t]*i*i,623+40*i,18))+
      flower(277,691,65)+vine(292,796,.72,12)+vine(239,793,.62,-40)+pin(365,661,33)))+
      (far?pin(570,436,28):''));
  }
  const petal = path('M-34-16 Q-30 56 0 54Q32 57 34-16Z',rouge)+path('M0 43Q-38 3-21-4L0 28L-7-6L7-6L2 27L23-6Q27 29 0 43Z','#ffdf96');
  function skirt(t,c){
    const outlines=[
      'M447 611L552 599Q650 1091 889 1259Q812 1343 576 1380L470 1002L537 1377Q348 1386 258 1339L364 1006Q463 792 447 611Z',
      'M447 611L552 599Q653 1037 816 1268Q776 1324 680 1326L673 1373Q428 1430 222 1329Q425 1119 447 611Z',
      'M447 611L552 599Q589 966 888 1154Q936 1184 982 1167Q926 1283 733 1281L805 1345Q502 1437 219 1335L311 1232L232 1224Q441 985 447 611Z'
    ];
    const bands=[
      'M258 1339Q368 1393 537 1377L529 1317Q371 1327 285 1279ZM576 1380Q812 1343 889 1259L844 1219Q786 1270 560 1318Z',
      'M222 1329Q428 1430 673 1373L654 1312Q438 1355 267 1276ZM680 1326Q776 1324 816 1268L781 1212L650 1279Z',
      'M219 1335Q502 1437 805 1345L759 1292Q528 1352 264 1283ZM733 1281Q926 1283 982 1167Q902 1225 696 1233Z'
    ];
    return group('data-part="3"',
      path('M370 1326L351 1396Q243 1455 217 1394L196 1428Q270 1452 331 1428L341 1447L385 1440L395 1324ZM687 1324Q704 1430 644 1412L650 1440Q709 1441 768 1358L780 1367L802 1339L746 1280Z',c)+
      group('mask="url(#cuts)"',limb(outlines[t],c))+path(outlines[t],'none','stroke-width="5"')+path(bands[t],rouge)+
      (t===0?path('M506 675Q421 906 474 1002M526 681L652 1050L815 1235','none','stroke-width="10"')+pin(389,1030,37)+pin(551,1062,40):
      t===1?limb('M454 672L549 644Q533 1019 807 1233Q473 1167 414 916Z',c)+vine(546,1000,1.6,-15)+flower(503,906,70):
      path('M452 658Q465 962 257 1199Q508 1084 507 702Q577 1095 801 1230Q589 978 551 641Z',rouge)+repeat(7,i=>flower(518+3*i*i,710+i*64,30)))+
      repeat(6,i=>flower(303+39*i,1322+4*i,18))+repeat(4,i=>flower(595+28*i,1348-7*i,17))+
      (t===0?repeat(6,i=>at(292+42*i,1348+2*i*(5-i)+4*i,.72,petal,8-i*2))+repeat(7,i=>at(600+42*i,1371-7*i-1.53*i*i,.73,petal,-8-i*4)):'')+
      path('M441 629L555 611L566 674L452 701Z',rouge)+flower(499,662,37)+pin(521,710,29));
  }
  // The standalone SVG is shared by the live articulated figure, swatches and PNG export.
  function puppet([,shape,color],view='0 0 1040 1500',grain=false){
    const hue=color.map(i=>dyes[i][1]);
    const details=sleeves(shape[2],hue[2],true)+skirt(shape[3],hue[3])+blouse(shape[1],hue[1])+head(shape[0],hue[0])+sleeves(shape[2],hue[2],false);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" width="'+view.split(" ")[2]+'" height="'+view.split(" ")[3]+'" stroke="'+ink+'" stroke-linejoin="round" stroke-width="2.4">'+texture+
      (grain?'<defs><filter id="grain" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".27" numOctaves="3" seed="14" result="f"/><feColorMatrix in="f" type="saturate" values="0" result="gray"/><feComponentTransfer in="gray" result="rough"><feFuncR type="linear" slope=".93" intercept=".34"/><feFuncG type="linear" slope=".93" intercept=".34"/><feFuncB type="linear" slope=".93" intercept=".34"/></feComponentTransfer><feComposite in="rough" in2="SourceGraphic" operator="in" result="inside"/><feBlend in="SourceGraphic" in2="inside" mode="multiply"/></filter></defs>':'')+
      group(grain?'filter="url(#grain)"':'',details)+'</svg>';
  }
  const dataUrl=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  function row(id,labels,select,preview){
    const box=$(id);
    box.replaceChildren();
    labels.forEach((label,i)=>{
      const button=document.createElement('button');
      if(preview){
        const image=new Image();
        image.alt='';
        image.src=dataUrl(preview(i));
        button.append(image);
      }
      button.append(label);
      button.onclick=()=>select(i);
      box.append(button);
    });
  }
  function mark(id,selected){
    Array.from($(id).children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
  }
  function refreshParts(){
    row('variants',options[part],i=>change(next=>next[1][part]=i),i=>{
      const sample=copy(state);
      sample[1][part]=i;
      return puppet(sample,crops[part]);
    });
  }
  function render(rebuild=true){
    const preset=styles.findIndex(s=>JSON.stringify(s.slice(1))===JSON.stringify(state.slice(1)));
    $('figure').innerHTML=puppet(state,undefined,true);
    $('name').textContent=preset<0?'自选':styles[preset][0];
    $('undo').disabled=!history.length;
    if(rebuild)refreshParts();
    mark('styles',preset);
    mark('parts',part);
    mark('variants',state[1][part]);
    mark('paints',state[2][part]);
    $('pigment').textContent=options[part][state[1][part]]+'  ·  '+dyes[state[2][part]][0];
    $('notice').textContent='点影人也可选部件，选好后为它敷彩。';
  }
  function change(fn,rebuild=false){
    const next=copy(state);
    fn(next);
    if(JSON.stringify(state)===JSON.stringify(next))return;
    if(history.length>=60)history.shift();
    history.push(state);
    state=next;
    render(rebuild);
  }
  const choose=i=>change(next=>next.splice(0,3,...copy(styles[i])),true);
  function selectPart(i){part=i;render()}
  row('styles',styles.map(s=>s[0]),choose,i=>puppet(styles[i]));
  row('parts',parts,selectPart);
  row('paints',dyes.map(d=>d[0]),i=>change(next=>next[2][part]=i,true));
  dyes.forEach((d,i)=>$('paints').children[i].style.setProperty('--hue',d[1]));
  $('figure').onclick=e=>{
    const target=e.target.closest('[data-part]');
    if(target)selectPart(+target.dataset.part);
  };
  $('undo').onclick=()=>{if(history.length){state=history.pop();render()}};
  $('reset').onclick=()=>{part=0;choose(0);render()};
  $('random').onclick=()=>change(next=>{
    next[1]=options.map(opts=>Math.floor(Math.random()*opts.length));
    next[2]=parts.map(()=>Math.floor(Math.random()*dyes.length));
  },true);
  $('pose').onclick=function(){
    const on=$('figure').classList.toggle('playing');
    this.textContent=on?'停下身段':'试演身段';
    this.setAttribute('aria-pressed',String(on));
  };
  $('save').onclick=async()=>{
    const svg=puppet(state,undefined,true);
    const a=document.createElement('a');
    const name='灯下影-'+$('name').textContent;
    try{
      const im=new Image();
      im.src=dataUrl(svg);
      await im.decode();
      const canvas=document.createElement('canvas');
      canvas.width=1664;
      canvas.height=2400;
      canvas.getContext('2d').drawImage(im,0,0,1664,2400);
      a.href=canvas.toDataURL('image/png');
      a.download=name+'.png';
    }catch{
      a.href=dataUrl(svg);
      a.download=name+'.svg';
    }
    a.click();
    $('notice').textContent='已生成透明底影人图，可在下载列表中查看。';
  };
  render();
})();
