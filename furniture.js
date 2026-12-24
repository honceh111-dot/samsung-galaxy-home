const items=[
['sofa',1,'Alba Sofa|Alba 沙发','Ivory · Textured weave|象牙白 · 织纹面料','Two broad cushions sit between softly rounded arms. Pair Alba with a low table to keep the view across the room open.|两块宽坐垫搭配圆弧扶手，靠背低而平整。配一张低矮的茶几，客厅视野更开阔。'],
['chair',1,'Cora Lounge Chair|Cora 休闲椅','Cinnamon · Velvet finish|肉桂棕 · 绒面质感','A curved back wraps around a deep seat. Turn Cora toward the sofa for conversation, or angle it toward a window for reading.|弧形靠背环绕宽深的坐面。朝向沙发摆放，方便对坐聊天，转向窗边便是阅读角。'],
['table',2,'Luna Coffee Table|Luna 圆茶几','Walnut tone · Fluted base|胡桃木色 · 竖纹底座','A wide circular top extends beyond the ribbed pedestal. The round edge leaves an easy path between a sofa and a pair of chairs.|圆形桌面从竖纹底座向外延伸，圆润的边缘让沙发和单椅之间的走动更顺畅。'],
['sideboard',3,'Riva Sideboard|Riva 餐边柜','Walnut tone · Brass accents|胡桃木色 · 黄铜色拉手','Three ribbed doors keep tableware out of sight. Tapered legs lift the cabinet off the floor, while the long top leaves space for serving dishes.|三扇竖纹柜门收起餐具，细锥形柜脚将柜身托离地面，修长的台面留给餐盘和花器。']];
let zh=localStorage.getItem('sg-lang')==='zh',cat=Number(new URLSearchParams(location.search).get('cat'))||0;
const t=s=>s.split('|')[+zh],cats=['All pieces|全部家具','Seating|沙发座椅','Tables|桌几','Storage|收纳柜'],q=s=>document.querySelector(s),d=q('dialog'),current=items.find(p=>location.pathname.endsWith('/'+p[0]+'.html')),logo='<a href="index.html"><img src="assets/logo.svg" alt="samsung-galaxy"></a>';
if(!cats[cat])cat=0;
let list=items.filter(p=>(localStorage.getItem('sg-furniture')||'').split(',').includes(p[0]));
const img=p=>'<img src="assets/'+p[0]+'.png" alt="'+t(p[2])+'">';
function cards(){
q('.grid').innerHTML=items.filter(p=>current?p!==current:!cat||cat===p[1]).map(p=>'<a class="card" href="'+p[0]+'.html"><div>'+img(p)+'</div><h3><b>↗</b>'+t(p[2])+'</h3><span>'+t(p[3])+'</span></a>').join('');
if(!current)q('.tabs').innerHTML=cats.map((c,i)=>'<button class="'+(i===cat?'active':'')+'" onclick="choose('+i+')">'+t(c)+'</button>').join('')
}
function choose(i){cat=i;cards();history.replaceState(null,'','?cat='+i+'#collection')}
function render(){
document.documentElement.lang=zh?'zh':'en';document.title='samsung-galaxy | '+t(current?current[2]:'Living room furniture|客厅家具');
q('header').innerHTML=logo+'<nav>'+cats.map((c,i)=>'<a href="index.html?cat='+i+'#collection">'+t(c)+'</a>').join('')+'</nav><aside><button onclick="language()">'+(zh?'EN':'中文')+'</button><button aria-label="'+t('Enquiry list|询价清单')+'" onclick="showList()"><svg width="19" height="21" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 6h14l1 14H2ZM7 9V4a3 3 0 0 1 6 0v5"/></svg><span>'+t('Enquiry list|询价清单')+'</span> ('+list.length+')</button></aside>';
let p=current;
q('main').innerHTML=(p?'<section><a class="back" href="index.html#collection">← '+t(cats[0])+'</a><div class="detail">'+img(p)+'<article><small>'+t(cats[p[1]])+'</small><h1>'+t(p[2])+'</h1><strong>'+t(p[3])+'</strong><p>'+t(p[4])+'</p><button class="btn dark" onclick="add()">'+t(list.includes(p)?'View enquiry list|查看询价清单':'Add to enquiry list|加入询价清单')+' →</button></article></div></section>':'<div class="hero"><small>'+t('Living room collection|客厅家具系列')+'</small><h1>'+t('Settle in.<br><i>Stay awhile.</i>|坐下来，<br>慢慢聊。')+'</h1><a class="btn" href="#collection">'+t('Explore furniture|浏览家具')+' <span>↓</span></a></div>')+'<section id="collection"><div class="row"><h2>'+t(p?'Pairs well with|搭配推荐':'The collection|家具系列')+'</h2><div class="tabs"></div></div><div class="grid"></div></section>';
cards();q('footer').innerHTML=logo+'<div class="notice"><strong>'+t('Brand notice|特别说明')+'</strong>'+t('samsung-galaxy is an independent furniture brand and is not affiliated with Samsung.|samsung-galaxy 是独立家具品牌，与三星（Samsung）无任何关联。')+'</div>'+'<a href="#">'+t('Back to top|回到顶部')+' ↑</a>'
}
function language(){zh=!zh;localStorage.setItem('sg-lang',zh?'zh':'en');render()}
function add(){if(!list.includes(current))list.push(current);showList()}
function showList(){
localStorage.setItem('sg-furniture',list.map(p=>p[0]).join(','));render();
d.innerHTML='<div class="line"><h2>'+t('Enquiry list|询价清单')+'</h2><button aria-label="'+t('Close|关闭')+'" onclick="d.close()">×</button></div>'+list.map((p,i)=>'<div class="line">'+img(p)+'<span>'+t(p[2])+'</span><button aria-label="'+t('Remove|移除')+'" onclick="list.splice('+i+',1);showList()">−</button></div>').join('')+(list.length?'<p>'+t('Copy this message to share with a seller. No enquiry has been sent.|复制以下内容后可发给商家。清单仅保存在本机，尚未发送。')+'</p><textarea readonly rows="5">'+t('Please quote prices, dimensions and delivery times for these samsung-galaxy pieces:|您好，请提供下列 samsung-galaxy 家具的价格、尺寸和交期。')+'\n'+list.map(p=>t(p[2])+' / '+t(p[3])).join('\n')+'</textarea><button class="btn dark" onclick="copyText(this)">'+t('Copy enquiry|复制询价内容')+'</button>':'<p>'+t('Your list is empty. Add pieces from their product pages.|清单还是空的，可在商品详情页添加家具。')+'</p><a class="btn dark" onclick="d.close()" href="index.html#collection">'+t(cats[0])+' →</a>');
if(!d.open)d.showModal()
}
async function copyText(btn){let a=q('textarea');try{await navigator.clipboard.writeText(a.value);btn.textContent=t('Copied|已复制')}catch{a.select();btn.textContent=t('Select and copy|请手动复制')}}
render()
