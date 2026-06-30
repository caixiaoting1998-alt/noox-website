/* ============ NOOX APP ============ */
const app = document.getElementById('app');
const header = document.getElementById('site-header');
let CART = [];

const money = n => '¥' + n.toLocaleString('zh-CN');
const findProduct = id => NOOX_PRODUCTS.find(p => p.id === id);

function toast(msg){
  let t = document.querySelector('.toast');
  if(!t){ t = document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._tm); t._tm = setTimeout(()=>t.classList.remove('show'),1800);
}

/* ---------- cart ---------- */
function addToCart(id, qty=1){
  const p = findProduct(id); if(!p) return;
  const ex = CART.find(c=>c.id===id);
  if(ex) ex.qty += qty; else CART.push({id, qty});
  renderCart(); toast('已加入购物车 · ' + p.name);
}
function removeFromCart(id){ CART = CART.filter(c=>c.id!==id); renderCart(); }
function cartCount(){ return CART.reduce((s,c)=>s+c.qty,0); }
function cartTotal(){ return CART.reduce((s,c)=>s+findProduct(c.id).price*c.qty,0); }
function renderCart(){
  document.getElementById('cartCount').textContent = cartCount();
  const box = document.getElementById('cartItems');
  if(!CART.length){ box.innerHTML = '<div class="cart-empty">购物车还是空的<br>EMPTY</div>'; }
  else{
    box.innerHTML = CART.map(c=>{const p=findProduct(c.id);return `
      <div class="cart-line">
        <div class="ci-img"><img src="${p.img}" alt=""></div>
        <div class="ci-info">
          <div class="n">${p.name}</div>
          <div class="meta">${p.code} · ×${c.qty}</div>
          <div class="ci-rm" onclick="removeFromCart('${p.id}')">移除 REMOVE</div>
        </div>
        <div class="ci-price">${money(p.price*c.qty)}</div>
      </div>`;}).join('');
  }
  document.getElementById('cartTotal').textContent = money(cartTotal());
}

/* ---------- drawer / mask / search ---------- */
const drawer = document.getElementById('cartDrawer');
const mask = document.getElementById('mask');
const searchOv = document.getElementById('searchOverlay');
function openCart(){ drawer.classList.add('open'); mask.classList.add('show'); }
function closeAll(){ drawer.classList.remove('open'); mask.classList.remove('show'); searchOv.classList.remove('open'); }
document.getElementById('cartBtn').onclick = openCart;
document.getElementById('cartClose').onclick = closeAll;
mask.onclick = closeAll;
document.getElementById('searchBtn').onclick = ()=>{ searchOv.classList.add('open'); setTimeout(()=>document.getElementById('searchInput').focus(),200); };
document.getElementById('searchClose').onclick = closeAll;
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeAll(); });
document.getElementById('searchInput').addEventListener('keydown', e=>{
  if(e.key==='Enter'){ const q=e.target.value.trim().toLowerCase();
    const hit = NOOX_PRODUCTS.find(p=>p.name.toLowerCase().includes(q)||p.id.includes(q)||p.color.includes(q));
    closeAll(); if(hit) location.hash = '#/product/'+hit.id; else location.hash='#/collections';
  }
});

/* ---------- scroll reveal ---------- */
function bindReveal(){
  const io = new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){en.target.classList.add('in'); io.unobserve(en.target);} }),{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

/* ============ TEMPLATES ============ */
function productCard(p){
  return `<div class="prod-card" onclick="location.hash='#/product/${p.id}'">
    <div class="prod-thumb"><span class="badge">${p.tag}</span><img src="${p.img}" alt="${p.name}"></div>
    <div class="prod-info">
      <div class="pname">${p.line2}<br>${p.line3}</div>
      <div class="prow"><span class="price">${money(p.price)}</span>
      <span class="add-mini" onclick="event.stopPropagation();addToCart('${p.id}')">+ ADD TO CART</span></div>
    </div>
  </div>`;
}

/* ---------- HOME ---------- */
function pageHome(){
  const feat = findProduct('004');
  return `
  <section class="hero">
    <div class="hero-bg">
      <div class="halo"></div>
      <img class="fig" src="assets/hero.jpeg" alt="NOOX">
    </div>
    <div class="hero-content reveal in">
      <h1 class="hero-logo"><img src="assets/logo-white.png" alt="NOOX"></h1>
      <div class="tagline"><span>COLLECT.</span><span>DISCOVER.</span><span>BELONG.</span></div>
      <p class="sub">收藏感动，探索无界，属于你的世界。</p>
      <div class="cta-row">
        <a href="#/collections" data-link class="hero-link"><span class="dot"></span>EXPLORE NOW</a>
      </div>
    </div>
  </section>

  <section class="section home-section">
    <div class="sec-head reveal">
      <div><span class="eyebrow">COLLECTIONS</span><h2 style="margin-top:18px">COLLECTIONS<span class="zh" style="display:block">系列展示</span></h2></div>
      <div class="meta">每一个体都值得被收藏。<br>Each one deserves to be collected.</div>
    </div>
    <div class="prod-grid reveal">${NOOX_PRODUCTS.map(productCard).join('')}</div>
    <div class="view-all-row reveal"><a href="#/collections" data-link class="btn-ghost"><span class="dot"></span>VIEW ALL</a></div>
  </section>

  <section class="section home-section" style="padding-top:0">
    <div class="feature-split reveal">
      <div class="feature-visual"><img src="${feat.img}" alt=""></div>
      <div class="feature-text">
        <span class="eyebrow">NEW ARRIVAL · 004</span>
        <h3>${feat.name}</h3>
        <p>${feat.desc}</p>
        <div style="display:flex;gap:14px;flex-wrap:wrap">
          <a href="#/product/${feat.id}" data-link class="btn-primary">VIEW PRODUCT</a>
          <button class="btn-ghost" onclick="addToCart('${feat.id}')">+ ADD TO CART</button>
        </div>
      </div>
    </div>
  </section>

  <section class="section home-section" style="padding-top:0">
    <div class="member-banner reveal">
      <span class="eyebrow" style="justify-content:center">MEMBERSHIP</span>
      <h2 style="margin-top:18px">BELONG TO NOOX</h2>
      <p>加入 NOOX 会员，解锁限量预售、专属编号与收藏者社区。收藏，属于你的热爱。</p>
      <a href="#/member" data-link class="btn-primary">JOIN NOW</a>
    </div>
  </section>`;
}

/* ---------- PRODUCT DETAIL ---------- */
function pageProduct(id){
  const p = findProduct(id) || NOOX_PRODUCTS[0];
  const thumbs = [p.img, ...NOOX_PRODUCTS.filter(x=>x.id!==p.id).map(x=>x.img), "assets/silver.jpeg"].slice(0,5);
  return `
  <section class="section pdp">
    <a href="#/collections" data-link class="back-link">←</a>
    <div class="pdp-grid reveal in">
      <div class="pdp-thumbs">
        ${thumbs.map((t,i)=>`<div class="t ${i===0?'active':''}" onclick="swapMain(this,'${t}')"><img src="${t}" alt=""></div>`).join('')}
      </div>
      <div class="pdp-main-img"><img id="pdpMain" src="${p.img}" alt="${p.name}"></div>
      <div class="pdp-detail">
        <h1>${p.line2}<br>${p.line3.replace('EDITION ','EDITION<br>')}</h1>
        <div class="pdp-price-row"><span class="pdp-price">${money(p.price)}</span><span class="pdp-tag">${p.tag}</span></div>
        <p class="pdp-desc">${p.desc}</p>
        <div class="spec-table">
          <div class="spec-row"><span class="k">材质</span><span class="v">${p.material}</span></div>
          <div class="spec-row"><span class="k">尺寸</span><span class="v">${p.size}</span></div>
          <div class="spec-row"><span class="k">限量</span><span class="v">${p.edition}</span></div>
        </div>
        <div class="qty-row">
          <span class="lbl">数量</span>
          <div class="qty-ctrl">
            <button onclick="bumpQty(-1)">−</button>
            <span class="q" id="pdpQty">1</span>
            <button onclick="bumpQty(1)">+</button>
          </div>
        </div>
        <div class="pdp-buy-stack">
          <button class="btn-primary full" onclick="addToCart('${p.id}', +document.getElementById('pdpQty').textContent)">加入购物车</button>
          <div class="pdp-buy-line">
            <button class="btn-line" onclick="addToCart('${p.id}', +document.getElementById('pdpQty').textContent);openCart()">立即购买</button>
            <button class="fav-btn" onclick="this.classList.toggle('on')">♡</button>
          </div>
        </div>
        <div class="accordion">
          <div class="acc-item"><button class="acc-head" onclick="this.parentElement.classList.toggle('open')">产品详情<span class="ico">⌄</span></button><div class="acc-body">采用环保级 ${p.material} 材料，经多道手工上色与抛光工序。每一体均附带专属收藏编号卡与正品防伪认证。</div></div>
          <div class="acc-item"><button class="acc-head" onclick="this.parentElement.classList.toggle('open')">包装与配送<span class="ico">⌄</span></button><div class="acc-body">配以磁吸式典藏礼盒包装。全球顺丰 / DHL 配送，下单后 3–5 个工作日内发出，限量款随机赠送收藏徽章。</div></div>
          <div class="acc-item"><button class="acc-head" onclick="this.parentElement.classList.toggle('open')">售后服务<span class="ico">⌄</span></button><div class="acc-body">支持 7 天无理由退换，限量编号款享终身真伪鉴定服务。会员专属优先客服通道。</div></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section home-section" style="padding-top:30px">
    <div class="sec-head reveal"><div><span class="eyebrow">YOU MAY ALSO LIKE</span><h2 style="margin-top:18px;font-size:40px">更多系列</h2></div></div>
    <div class="prod-grid reveal">${NOOX_PRODUCTS.filter(x=>x.id!==p.id).map(productCard).join('')}</div>
  </section>`;
}
window.swapMain = (el,src)=>{ document.getElementById('pdpMain').src=src; document.querySelectorAll('.pdp-thumbs .t').forEach(t=>t.classList.remove('active')); el.classList.add('active'); };
window.bumpQty = d=>{ const q=document.getElementById('pdpQty'); let v=+q.textContent+d; if(v<1)v=1; q.textContent=v; };

/* ---------- COLLECTIONS ---------- */
function pageCollections(filter='ALL'){
  const list = filter==='ALL' ? NOOX_PRODUCTS : NOOX_PRODUCTS.filter(p=>p.series===filter);
  const series = ['ALL', ...new Set(NOOX_PRODUCTS.map(p=>p.series))];
  return `
  <section class="section page-hero reveal in">
    <h1>COLLECTIONS</h1>
    <div class="zh">系列展示</div>
    <div class="filter-tabs">
      ${series.map(s=>`<button class="filter-tab ${s===filter?'active':''}" onclick="location.hash='#/collections/${encodeURIComponent(s)}'">${s}</button>`).join('')}
    </div>
  </section>
  <section class="section" style="padding-bottom:60px">
    <div class="prod-grid reveal in">${list.map(productCard).join('')}</div>
    <div class="view-all-row reveal in"><a href="#/collections" data-link class="btn-ghost"><span class="dot"></span>VIEW ALL</a></div>
  </section>`;
}

/* ---------- STORY ---------- */
function pageStory(){
  return `
  <section class="story-hero">
    <div class="bg"><img src="assets/story.jpeg" alt="NOOX Story"></div>
    <div class="inner reveal in">
      <h1>OUR STORY</h1>
      <div class="zh">品牌故事</div>
      <p>NOOX 诞生于好奇心的召唤与热爱。<br>我们相信，每一个小小的创造都能改变。<br>通过收藏、玩味和联结彼此的热爱，找回纯粹的意义。<br>NOOX，收藏属于你的热爱。</p>
      <a href="javascript:void(0)" class="btn-ghost" onclick="toast('视频播放 · 演示')">▶ PLAY VIDEO</a>
    </div>
  </section>
  <section class="section story-block">
    <div class="txt reveal"><span class="eyebrow">THE BEGINNING</span><h2>由一束光开始</h2>
      <p>NOOX 始于 2024 年的一个夜晚——一束穿透黑暗的光，照亮了第一个体。我们想做的，不只是潮玩，而是一种属于收藏者的归属感。</p>
      <p>每一件 NOOX 作品都从素描开始，历经数十次原型迭代，最终凝固成你手中的那一体。</p>
    </div>
    <div class="story-visual reveal"><img src="assets/black.jpeg" alt=""></div>
  </section>
  <section class="section story-block" style="padding-top:0">
    <div class="story-visual reveal"><img src="assets/red.jpeg" alt=""></div>
    <div class="txt reveal"><span class="eyebrow">CRAFTSMANSHIP</span><h2>极致工艺</h2>
      <p>从哑光黑到半透明赤红，每一种材质都经过反复测试。我们坚持手工上色与抛光，让光与影在每一个棱面流转。</p>
      <p>限量、编号、认证——这是 NOOX 对每一位收藏者的承诺。</p>
    </div>
  </section>
  <section class="section">
    <div class="stat-row reveal">
      <div class="stat"><div class="num"><span class="accent">04</span></div><div class="lbl">SIGNATURE SERIES 经典系列</div></div>
      <div class="stat"><div class="num">3299<span class="accent">+</span></div><div class="lbl">EDITIONS RELEASED 已发售编号</div></div>
      <div class="stat"><div class="num">120<span class="accent">k</span></div><div class="lbl">COLLECTORS 全球收藏者</div></div>
      <div class="stat"><div class="num">36<span class="accent">国</span></div><div class="lbl">COUNTRIES 覆盖国家</div></div>
    </div>
  </section>
  <section class="section home-section">
    <div class="member-banner reveal">
      <span class="eyebrow" style="justify-content:center">JOIN US</span>
      <h2 style="margin-top:18px">成为收藏者</h2>
      <p>加入 NOOX 的世界，让收藏成为一种归属。</p>
      <a href="#/collections" data-link class="btn-primary">EXPLORE COLLECTIONS</a>
    </div>
  </section>`;
}

/* ---------- MEMBER ---------- */
function pageMember(){
  return `
  <section class="section member-page reveal in">
    <aside class="member-side">
      <div class="member-avatar"><img src="assets/black.jpeg" alt=""></div>
      <h3>NOOX COLLECTOR</h3>
      <div class="since">MEMBER SINCE 2024</div>
      <nav class="member-menu">
        <a class="active" href="javascript:void(0)">我的收藏</a>
        <a href="javascript:void(0)" onclick="openCart()">我的订单</a>
        <a href="javascript:void(0)">我的地址</a>
        <a href="javascript:void(0)">账户设置</a>
        <a href="javascript:void(0)">退出登录</a>
      </nav>
    </aside>
    <div class="member-main">
      <div class="member-head">
        <div><h1>MY COLLECTION</h1><div class="zh">我的收藏（12）</div></div>
        <a href="javascript:void(0)" class="edit" onclick="toast('编辑模式 · 演示')">编辑</a>
      </div>
      <div class="collect-grid">
        ${NOOX_COLLECTION.map(c=>`<div class="collect-card" onclick="location.hash='#/product/${c.id}'"><img src="${c.img}" alt=""></div>`).join('')}
      </div>
    </div>
  </section>`;
}

/* ============ ROUTER ============ */
function setNav(name){
  document.querySelectorAll('.main-nav a').forEach(a=>a.classList.toggle('active', a.dataset.nav===name));
}
function router(){
  const hash = location.hash || '#/';
  const parts = hash.replace('#/','').split('/');
  const route = parts[0] || '';
  window.scrollTo(0,0); closeAll();
  if(route==='' ){ app.innerHTML = pageHome(); setNav('home'); }
  else if(route==='product'){ app.innerHTML = pageProduct(parts[1]); setNav('products'); }
  else if(route==='collections'){ app.innerHTML = pageCollections(parts[1]?decodeURIComponent(parts[1]):'ALL'); setNav('collections'); }
  else if(route==='story'){ app.innerHTML = pageStory(); setNav('story'); }
  else if(route==='member'){ app.innerHTML = pageMember(); setNav('membership'); }
  else { app.innerHTML = pageHome(); setNav('home'); }
  bindReveal();
}
window.addEventListener('hashchange', router);
window.addEventListener('load', ()=>{ router(); renderCart(); });
window.addEventListener('scroll', ()=>{ header.classList.toggle('scrolled', window.scrollY>40); });
