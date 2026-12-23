const products=[
['arc','Arc One',2,'0% 0%','Over-ear headphones|头戴式耳机','Lavender|薰衣草紫','Sound in<br>full color.|听见色彩','Soft lavender, sculpted metal and a cushioned fit for long listening sessions.|柔和的薰衣草紫搭配流线金属与柔软耳垫，陪你从第一首听到最后一首。','A fabric-wrapped headband connects two curved ear cups. The twin rings sit just above the brushed edge, catching the light as you turn.|织物头梁连起两侧弧形耳罩，拉丝边缘上方的双环标记会随着转头映出细微光泽。'],
['duo','Pulse Duo',1,'','Dual USB-C charger|双口充电器','Midnight violet|午夜紫','Two ports.<br>One plug.|一插双充','Two USB-C ports in a single midnight violet wall charger.|午夜紫机身，正面配备两个 USB-C 接口。','The ports sit one above the other, leaving room for both cables. A fine silver double ring accents the curved side panel opposite the three-pin plug.|两个接口上下排列，为两条线缆留出空间。圆弧侧面饰有银色双环，背面采用英式三脚插头。'],
['mini','Pulse Mini',1,'','USB-C charger|单口充电器','Pearl white|珍珠白','Small by<br>design.|轻巧随行','A compact pearl-white charger with a single USB-C port.|小巧的珍珠白机身，配备一个 USB-C 接口。','A lavender inset makes the port easy to spot against the white shell. Rounded corners soften the transition to the three-pin UK plug.|淡紫色内芯让接口在白色外壳上清晰可见，圆角机身自然衔接英式三脚插头。'],
['orbit','Orbit Watch',3,'0% 100%','Smartwatch|智能手表','Ivory silver|象牙白与银色','Time in<br>motion.|腕间流光','A silver case, an ivory band and a dial inspired by intersecting orbits.|银色表壳搭配象牙白表带，交叠的轨道化作表盘。','Slender hands sit over two luminous arcs. A textured crown breaks the smooth curve of the case and gives your fingers a clear point of contact.|纤细指针划过两道紫色弧光。表壳侧面的纹理表冠让指尖轻松找到调节位置。'],
['air','Air Duo',2,'100% 100%','Wireless earbuds|无线耳机','Pearl white|珍珠白','A little<br>lighter.|轻巧随行','Pearl-white earbuds nest inside a pocket case lined in lilac.|珍珠白耳机收进小巧的淡紫色内衬充电盒。','Rounded white shells sit in mirrored recesses. The ear tips echo the color of the interior, with a small silver double ring on the front of the case.|圆润的白色耳机嵌入对称凹槽，耳塞与内衬采用相同的淡紫色，盒身正面点缀银色双环。']];
const main=document.querySelector('main'),lang=document.querySelector('#language'),page=products.findIndex(p=>location.pathname.endsWith('/'+p[0]+'.html'));
let zh=localStorage.getItem('sg-lang')==='zh',slide=0,filter=Number(new URLSearchParams(location.search).get('cat'))||0;
const t=s=>s.split('|')[+zh]||s.split('|')[0],cats=['All|全部','Chargers|充电器','Audio|音频','Watches|手表'];
function art(p){return '<div class="art" role="img" aria-label="'+p[1]+' '+t(p[4])+'" style="background-image:url(assets/'+p[0]+'.png)"></div>'}
function cards(){
document.querySelector('.filters').innerHTML=cats.map((c,i)=>'<button aria-pressed="'+(filter===i)+'" class="'+(filter===i?'active':'')+'" onclick="selectCat('+i+')">'+t(c)+'</button>').join('');
document.querySelector('.grid').innerHTML=products.filter((p,i)=>page<0?(!filter||filter===p[2]):page!==i).map(p=>'<a class="card" href="'+p[0]+'.html">'+art(p)+'<h3>'+p[1]+'</h3><p>'+t(p[4])+'</p><span class="arrow">↗</span></a>').join('');
}
function selectCat(i){filter=i;cards();history.replaceState(null,'','?cat='+i+'#collection')}
function hero(step=0){
slide=(slide+step+products.length)%products.length;let p=products[page<0?slide:page],detail=page>=0;
document.querySelector('.hero').innerHTML='<div class="copy"><small>'+(detail?t(p[4]):p[1]+' / '+t(p[4]))+'</small><h1>'+(detail?p[1]:t(p[6]))+'</h1><p>'+t(p[7])+'</p>'+(detail?'<br><p>'+t(p[8])+'</p><dl><dt>'+t('Finish|配色')+'</dt><dd>'+t(p[5])+'</dd><dt>'+t('Series|系列')+'</dt><dd>Samsung galaxy</dd></dl><a class="cta" href="'+products[(page+1)%products.length][0]+'.html">'+t('Next concept|下一款')+' →</a>':'<a class="cta" href="'+p[0]+'.html">'+t('Explore|探索')+' '+p[1]+'　→</a>')+'</div>'+art(p)+(detail?'':'<div class="controls"><button aria-label="'+t('Previous|上一款')+'" onclick="hero(-1)">←</button><button aria-label="'+t('Next|下一款')+'" onclick="hero(1)">→</button><span>0'+(slide+1)+' / 05</span></div>');
}
function render(){
document.documentElement.lang=zh?'zh':'en';lang.textContent=zh?'EN':'中文';
document.title=(page<0?t('Concept collection|概念产品系列'):products[page][1])+' · Samsung galaxy';
document.querySelectorAll('nav a').forEach((a,i)=>{a.textContent=t(i?cats[i]:'All products|全部产品');a.href='index.html?cat='+i+'#collection';a.onclick=e=>{if(page<0){e.preventDefault();selectCat(i);document.querySelector('#collection').scrollIntoView()}}});
main.innerHTML=(page<0?'':'<a class="back" href="index.html#collection">← '+t('All products|全部产品')+'</a>')+'<section aria-live="polite" class="hero '+(page<0?'':'detail')+'"></section><div id="collection" class="row"><h2>'+t(page<0?'The collection|产品系列':'More designs|更多设计')+'</h2><div class="filters" '+(page>=0?'style="display:none"':'')+'></div></div><section class="grid"></section>';
hero();cards();
document.querySelector('footer').innerHTML='<a href="#">'+t('Back to top|回到顶部')+' ↑</a>';
}
lang.onclick=()=>{zh=!zh;localStorage.setItem('sg-lang',zh?'zh':'en');render()};render();
