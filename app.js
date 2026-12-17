/* Aurelia Gems — fine jewelry boutique */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const img=id=>`images/${id}.jpg`;
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const store={get(k,d){try{const v=localStorage.getItem('aurelia_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('aurelia_'+k,JSON.stringify(v))}};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const stars=r=>'★★★★★'.slice(0,Math.round(r))+'☆☆☆☆☆'.slice(0,5-Math.round(r));
async function hashPw(pw,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+pw));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}

const CATS=[
{name:'Rings',img:3266703,blurb:'Solitaires, halos & bands'},
{name:'Necklaces',img:1454171,blurb:'Pendants & gold chains'},
{name:'Earrings',img:5370642,blurb:'Studs, hoops & drops'},
{name:'Bracelets',img:5370702,blurb:'Tennis & bangles'},
{name:'Bridal',img:5370696,blurb:'Wedding & engagement'},
{name:'Gift Sets',img:5370705,blurb:'Ready to give, beautifully boxed'}];

const PRODUCTS=[
{id:1,name:'Celeste Halo Diamond Ring',cat:'Rings',metal:'White Gold',gem:'Diamond',price:1890,was:2350,rating:4.9,reviews:812,img:3266703,stock:14,tag:'Best Seller',desc:'A brilliant-cut centre diamond cradled by a halo of pavé stones on a slim white-gold band. Hand-finished in our atelier and independently certified.',specs:{'Centre stone':'0.70 ct round brilliant','Clarity / Colour':'VS1 / F','Metal':'18k white gold','Band width':'1.8 mm',Certification:'Independent gem report included',Warranty:'Lifetime craftsmanship'}},
{id:2,name:'Aurelia Classic Gold Hoops',cat:'Earrings',metal:'Yellow Gold',gem:'None',price:420,was:520,rating:4.8,reviews:640,img:3266700,stock:38,tag:'Best Seller',desc:'The hoops that go with everything: solid 18k yellow gold with a soft satin finish and a secure click closure.',specs:{Metal:'18k yellow gold',Diameter:'24 mm',Weight:'4.6 g per pair',Closure:'Click-lock',Warranty:'Lifetime craftsmanship'}},
{id:3,name:'Regent Onyx Signet Ring',cat:'Rings',metal:'Sterling Silver',gem:'Onyx',price:290,was:0,rating:4.7,reviews:318,img:3266702,stock:22,tag:'',desc:'A bold signet with hand-engraved shoulders and a polished black onyx face. Free initials engraving on the face.',specs:{Metal:'925 sterling silver',Stone:'Natural black onyx',Engraving:'Free, up to 3 initials',Warranty:'Lifetime craftsmanship'}},
{id:4,name:'Eternity Rainbow Band',cat:'Rings',metal:'Rose Gold',gem:'Sapphire',price:1140,was:1390,rating:4.9,reviews:455,img:5370649,stock:9,tag:'Limited',desc:'A full circle of graduated sapphires, rubies and emeralds in rose gold — colour that catches light from every angle.',specs:{Stones:'2.1 ct total, natural sapphires',Metal:'18k rose gold',Setting:'Shared claw',Warranty:'Lifetime craftsmanship'}},
{id:5,name:'Solitaire Promise Ring',cat:'Rings',metal:'Platinum',gem:'Diamond',price:1290,was:0,rating:4.8,reviews:529,img:5370651,stock:17,tag:'',desc:'A single round diamond in a classic six-claw platinum setting, presented in our signature velvet box.',specs:{'Centre stone':'0.50 ct round brilliant','Clarity / Colour':'VS2 / G',Metal:'950 platinum',Certification:'Independent gem report included',Warranty:'Lifetime craftsmanship'}},
{id:6,name:'Heritage Wedding Band',cat:'Bridal',metal:'White Gold',gem:'Diamond',price:780,was:920,rating:4.9,reviews:901,img:5370645,stock:26,tag:'Best Seller',desc:'A comfort-fit band with a discreet row of channel-set diamonds — made to be worn every day for a lifetime.',specs:{Metal:'18k white gold',Diamonds:'0.24 ct channel-set',Profile:'Comfort fit, 4 mm',Warranty:'Lifetime craftsmanship'}},
{id:7,name:'Trio Stacking Bands',cat:'Rings',metal:'Yellow Gold',gem:'Diamond',price:960,was:1180,rating:4.7,reviews:374,img:5370654,stock:19,tag:'',desc:'Three slim bands in yellow, white and rose gold, one pavé-set with diamonds. Wear together or one at a time.',specs:{Metal:'18k tri-colour gold',Diamonds:'0.18 ct pavé',Band:'1.6 mm each',Warranty:'Lifetime craftsmanship'}},
{id:8,name:'Rosé Pavé Eternity Ring',cat:'Rings',metal:'Rose Gold',gem:'Diamond',price:1420,was:0,rating:4.8,reviews:286,img:5370648,stock:11,tag:'New',desc:'Rose-gold scalloped claws hold a full circle of brilliant diamonds. Romantic, warm and endlessly stackable.',specs:{Diamonds:'0.90 ct total',Metal:'18k rose gold',Setting:'Scalloped claw',Warranty:'Lifetime craftsmanship'}},
{id:9,name:'Double Diamond Bands',cat:'Bridal',metal:'Platinum',gem:'Diamond',price:1680,was:1990,rating:4.9,reviews:612,img:265906,stock:8,tag:'',desc:'A matched pair of diamond bands photographed on garden roses — the set our brides ask for by name.',specs:{Diamonds:'1.10 ct total per pair',Metal:'950 platinum',Includes:'Pair of bands',Warranty:'Lifetime craftsmanship'}},
{id:10,name:'Vows Wedding Ring Pair',cat:'Bridal',metal:'Yellow Gold',gem:'None',price:890,was:1050,rating:4.8,reviews:743,img:265907,stock:31,tag:'Best Seller',desc:'Classic court-profile wedding bands in warm 18k yellow gold, with free inside engraving of your date or initials.',specs:{Metal:'18k yellow gold',Profile:'Court, 4 mm & 5 mm',Engraving:'Free inside engraving',Warranty:'Lifetime craftsmanship'}},
{id:11,name:'Royal Gold Bridal Set',cat:'Bridal',metal:'Yellow Gold',gem:'Ruby',price:2450,was:2890,rating:5.0,reviews:198,img:248077,stock:5,tag:'Atelier',desc:'An heirloom bridal set: leaf-motif gold bangle and ring pair, handcrafted over six weeks by our master goldsmith.',specs:{Metal:'22k yellow gold',Stones:'Natural rubies',Includes:'Bangle + ring pair',Warranty:'Lifetime craftsmanship'}},
{id:12,name:'Aurelia Gold Necklace',cat:'Necklaces',metal:'Yellow Gold',gem:'None',price:980,was:1190,rating:4.9,reviews:467,img:1454171,stock:16,tag:'Best Seller',desc:'Our signature woven gold necklace with matching bracelet styling — substantial, luminous, unmistakably Aurelia.',specs:{Metal:'18k yellow gold',Length:'45 cm',Weight:'12.4 g',Clasp:'Lobster with safety catch',Warranty:'Lifetime craftsmanship'}},
{id:13,name:'Garnet Pendant Necklace',cat:'Necklaces',metal:'Yellow Gold',gem:'Garnet',price:640,was:0,rating:4.7,reviews:289,img:1454166,stock:21,tag:'',desc:'A deep-red garnet drop on a fine gold chain — the piece that turns a simple black dress into an occasion.',specs:{Stone:'2.3 ct natural garnet',Metal:'18k yellow gold',Length:'42 + 3 cm extender',Warranty:'Lifetime craftsmanship'}},
{id:14,name:'Statement Collar Necklace',cat:'Necklaces',metal:'Yellow Gold',gem:'None',price:1320,was:1540,rating:4.8,reviews:176,img:1454168,stock:7,tag:'Atelier',desc:'A sculptural gold collar that sits perfectly at the neckline. One of twelve made each season.',specs:{Metal:'18k yellow gold',Finish:'Brushed & polished',Edition:'12 per season',Warranty:'Lifetime craftsmanship'}},
{id:15,name:'Layered Gold Chain Set',cat:'Necklaces',metal:'Yellow Gold',gem:'None',price:760,was:890,rating:4.6,reviews:402,img:1454170,stock:24,tag:'',desc:'Two chains, one clasp: a fine cable chain layered with a woven gold strand for effortless depth.',specs:{Metal:'18k yellow gold',Lengths:'40 cm & 45 cm',Clasp:'Single combined clasp',Warranty:'Lifetime craftsmanship'}},
{id:16,name:'Evening Gold Ensemble',cat:'Gift Sets',metal:'Yellow Gold',gem:'None',price:1690,was:1980,rating:4.9,reviews:154,img:1454172,stock:6,tag:'Gift Ready',desc:'Necklace, bracelet and earrings in matching woven gold, presented in our lacquered gift case with a hand-written card.',specs:{Includes:'Necklace, bracelet, earrings',Metal:'18k yellow gold',Packaging:'Lacquered case + card',Warranty:'Lifetime craftsmanship'}},
{id:17,name:'Halo Diamond Studs',cat:'Earrings',metal:'White Gold',gem:'Diamond',price:1180,was:1420,rating:4.9,reviews:688,img:5370642,stock:18,tag:'Best Seller',desc:'Round diamonds framed by a halo of smaller stones — maximum sparkle, secure screw backs.',specs:{Diamonds:'0.80 ct total',Metal:'18k white gold',Backs:'Screw backs',Warranty:'Lifetime craftsmanship'}},
{id:18,name:'Classic Diamond Studs',cat:'Earrings',metal:'Platinum',gem:'Diamond',price:890,was:0,rating:4.8,reviews:934,img:5370657,stock:29,tag:'',desc:'The four-claw platinum studs every collection starts with. Matched pairs, certified, endlessly wearable.',specs:{Diamonds:'0.50 ct total',Metal:'950 platinum',Backs:'Push backs',Certification:'Independent gem report included',Warranty:'Lifetime craftsmanship'}},
{id:19,name:'Brilliant Stud Collection',cat:'Earrings',metal:'White Gold',gem:'Diamond',price:1540,was:1790,rating:4.7,reviews:221,img:5370639,stock:12,tag:'New',desc:'A graduated set of brilliant studs for curated ears — three pairs from delicate to statement.',specs:{Includes:'3 matched pairs',Diamonds:'1.20 ct total',Metal:'18k white gold',Warranty:'Lifetime craftsmanship'}},
{id:20,name:'Tennis Diamond Bracelet',cat:'Bracelets',metal:'White Gold',gem:'Diamond',price:2290,was:2690,rating:5.0,reviews:356,img:5370702,stock:10,tag:'Iconic',desc:'Forty-two hand-matched diamonds in a fluid white-gold line. The bracelet that never comes off.',specs:{Diamonds:'3.00 ct total',Metal:'18k white gold',Length:'17.5 cm',Clasp:'Box clasp with double safety',Warranty:'Lifetime craftsmanship'}},
{id:21,name:'Charm Bangle Stack',cat:'Bracelets',metal:'Sterling Silver',gem:'None',price:340,was:410,rating:4.6,reviews:518,img:1191531,stock:44,tag:'',desc:'A stack of slim silver bangles with tiny charms — add one for every milestone.',specs:{Metal:'925 sterling silver',Includes:'5 bangles',Diameter:'65 mm',Warranty:'Lifetime craftsmanship'}},
{id:22,name:'Gold Bangle & Ring Duo',cat:'Bracelets',metal:'Yellow Gold',gem:'None',price:860,was:0,rating:4.7,reviews:264,img:1454174,stock:15,tag:'',desc:'A polished gold bangle paired with a matching band — worn together, they read as one considered look.',specs:{Metal:'18k yellow gold',Includes:'Bangle + band',Warranty:'Lifetime craftsmanship'}},
{id:23,name:'Bridal Gold Necklace Set',cat:'Bridal',metal:'Yellow Gold',gem:'Emerald',price:1980,was:2350,rating:4.9,reviews:187,img:5370693,stock:6,tag:'Atelier',desc:'A traditional bridal necklace with emerald accents and matching earrings, made for the day and every anniversary after.',specs:{Metal:'22k yellow gold',Stones:'Natural emeralds',Includes:'Necklace + earrings',Warranty:'Lifetime craftsmanship'}},
{id:24,name:'Heirloom Bridal Gold Set',cat:'Bridal',metal:'Yellow Gold',gem:'Ruby',price:2640,was:0,rating:5.0,reviews:132,img:5370696,stock:4,tag:'Atelier',desc:'Our most treasured bridal set: layered gold necklaces with ruby drops, hand-finished over eight weeks.',specs:{Metal:'22k yellow gold',Stones:'Natural rubies',Includes:'2 necklaces + earrings',Warranty:'Lifetime craftsmanship'}},
{id:25,name:'Ceremony Gold Set',cat:'Bridal',metal:'Yellow Gold',gem:'None',price:1740,was:2050,rating:4.8,reviews:209,img:5370699,stock:8,tag:'',desc:'A complete ceremony set in rich yellow gold — necklace, earrings and maang tikka styling.',specs:{Metal:'22k yellow gold',Includes:'Necklace, earrings, tikka',Warranty:'Lifetime craftsmanship'}},
{id:26,name:'Festive Bangle Collection',cat:'Bracelets',metal:'Yellow Gold',gem:'None',price:720,was:840,rating:4.7,reviews:331,img:5370684,stock:20,tag:'',desc:'A set of festive gold bangles with fine etched detail — made to move, chime and celebrate.',specs:{Metal:'18k yellow gold',Includes:'6 bangles',Warranty:'Lifetime craftsmanship'}},
{id:27,name:'Solitaire Pendant Gift Box',cat:'Gift Sets',metal:'White Gold',gem:'Diamond',price:690,was:820,rating:4.8,reviews:476,img:5370705,stock:27,tag:'Gift Ready',desc:'A solitaire diamond pendant in our ribbon-tied gift box with a blank card for your words.',specs:{Diamond:'0.30 ct round brilliant',Metal:'18k white gold',Length:'45 cm',Packaging:'Gift box + card',Warranty:'Lifetime craftsmanship'}},
{id:28,name:'Two-Ring Promise Set',cat:'Gift Sets',metal:'Rose Gold',gem:'Diamond',price:980,was:0,rating:4.7,reviews:298,img:1721937,stock:13,tag:'',desc:'Two delicate diamond rings, one for each of you, nestled together in a single keepsake box.',specs:{Diamonds:'0.20 ct total',Metal:'18k rose gold',Includes:'Pair of rings',Warranty:'Lifetime craftsmanship'}},
{id:29,name:'Sunset Gold Earrings',cat:'Earrings',metal:'Yellow Gold',gem:'Garnet',price:520,was:610,rating:4.6,reviews:187,img:1454176,stock:23,tag:'',desc:'Warm gold drops with garnet accents that glow in evening light.',specs:{Metal:'18k yellow gold',Stones:'Natural garnets',Length:'32 mm',Warranty:'Lifetime craftsmanship'}},
{id:30,name:'Minimal Gold Chain',cat:'Necklaces',metal:'Yellow Gold',gem:'None',price:480,was:0,rating:4.7,reviews:612,img:1454178,stock:36,tag:'Best Seller',desc:'A fine, fluid gold chain that layers with everything you own. The quiet foundation of a jewelry wardrobe.',specs:{Metal:'18k yellow gold',Length:'45 cm',Weight:'3.1 g',Warranty:'Lifetime craftsmanship'}},
{id:31,name:'Pendant & Chain Duo',cat:'Necklaces',metal:'Yellow Gold',gem:'Garnet',price:590,was:690,rating:4.8,reviews:243,img:1454184,stock:18,tag:'',desc:'Our garnet pendant on a slightly longer chain, styled for open necklines.',specs:{Stone:'1.8 ct natural garnet',Metal:'18k yellow gold',Length:'50 cm',Warranty:'Lifetime craftsmanship'}},
{id:32,name:'Atelier Portrait Set',cat:'Gift Sets',metal:'Yellow Gold',gem:'None',price:1240,was:1450,rating:4.8,reviews:141,img:1454180,stock:9,tag:'Atelier',desc:'Necklace and earrings from the atelier portrait collection — soft gold, strong silhouette.',specs:{Includes:'Necklace + earrings',Metal:'18k yellow gold',Warranty:'Lifetime craftsmanship'}}];
const byId=id=>PRODUCTS.find(p=>p.id===Number(id));
const METALS=[{name:'Yellow Gold',add:0,c:'#d4af37'},{name:'White Gold',add:60,c:'#e8e8ec'},{name:'Rose Gold',add:40,c:'#e0a387'},{name:'Platinum',add:240,c:'#c9ccd4'}];
const PROMOS={AURELIA10:{off:.10,label:'10% off applied'},BRIDAL15:{off:.15,min:1500,label:'15% bridal saving applied'},FIRSTGEM:{off:.12,min:500,label:'12% first-order saving applied'}};
const STORES=[
{name:'Aurelia Gems Flagship — Mayfair',addr:'12 Aurelia Row, Mayfair, London',hours:'Mon–Sat 10:00–19:00 · Sun 11:00–17:00',phone:'+44 20 7946 0310',img:1454171,services:'Full collection, ring builder studio, private bridal salon'},
{name:'Aurelia Gems — City Atelier',addr:'48 Gemstone Lane, City Centre',hours:'Mon–Sat 9:30–18:30',phone:'+44 20 7946 0311',img:3266703,services:'Repairs, resizing, engraving while you wait'},
{name:'Aurelia Gems — Riverside',addr:'Unit 7, Riverside Galleria',hours:'Daily 10:00–20:00',phone:'+44 20 7946 0312',img:5370702,services:'Gift sets, appointments, valuation days'}];
const REVIEWS=[
{name:'Priya S.',stars:5,text:'The halo ring sparkles even more in person. The certificate, the box, the hand-written note — everything felt considered.',item:'Celeste Halo Diamond Ring'},
{name:'Daniel M.',stars:5,text:'Built a ring in the builder on Tuesday, proposed on Saturday. She has not stopped looking at her hand since.',item:'Ring Builder'},
{name:'Amara O.',stars:5,text:'My grandmother wore Aurelia. Now the tennis bracelet she left me sits next to my new one. Craftsmanship you can feel.',item:'Tennis Diamond Bracelet'},
{name:'Sofia L.',stars:4,text:'Resizing took four days and came back perfect, polished like new. The atelier team remembered my name.',item:'Atelier Services'}];

/* ---------- state ---------- */
let cart=store.get('cart',[]), wishlist=store.get('wishlist',[]), compare=store.get('compare',[]);
const user=()=>store.get('session',null);
const users=()=>store.get('users',[]);
function toast(msg,err){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.className='toast show'+(err?' err':'');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3400)}
function cartCount(){return cart.reduce((a,c)=>a+c.qty,0)}
function saveCart(){store.set('cart',cart);renderHeader()}
function addToCart(id,opts={}){const p=byId(id);if(!p)return;const metal=opts.metal||p.metal,size=opts.size||'',eng=opts.engraving||'';
 const key=[id,metal,size,eng].join('|');const ex=cart.find(c=>c.key===key);
 const unit=p.price+(METALS.find(m=>m.name===metal)?.add||0)+(eng?45:0);
 if(ex)ex.qty+=opts.qty||1;else cart.push({key,id,name:p.name,img:p.img,metal,size,engraving:eng,unit,qty:opts.qty||1});
 saveCart();toast(`✦ ${p.name} added to your bag`)}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];store.set('wishlist',wishlist);renderHeader();toast(wishlist.includes(id)?'♡ Saved to your wishlist':'Removed from wishlist')}
function toggleCompare(id){if(compare.includes(id))compare=compare.filter(x=>x!==id);else{if(compare.length>=3){toast('Compare holds up to 3 pieces',1);return}compare.push(id)}store.set('compare',compare);toast(compare.length?`Comparing ${compare.length} piece(s) — see Shop`:'Compare cleared')}

/* ---------- header/footer ---------- */
const NAV=[['index.html','Home'],['shop.html','Shop'],['builder.html','Ring Builder'],['services.html','Atelier Services'],['stores.html','Boutiques'],['about.html','Our Story'],['faq.html','FAQ'],['contact.html','Contact']];
function renderHeader(){const page=document.body.dataset.page;const u=user();
 $('#header').innerHTML=`<div class="topbar">Complimentary insured delivery &amp; 60-day returns · Code <b>AURELIA10</b> for 10% off</div>
 <div class="nav"><a class="logo" href="index.html">AURELIA<span> GEMS</span><small>FINE JEWELRY · EST. 1987</small></a>
 <button class="iconbtn burger" id="burger" aria-label="Menu">☰</button>
 <nav class="main" id="mainnav">${NAV.map(([h,l])=>`<a href="${h}" class="${page===h?'active':''}">${l}</a>`).join('')}</nav>
 <button class="iconbtn" id="themeBtn" aria-label="Theme">${document.documentElement.dataset.theme==='dark'?'☀':'☾'}</button>
 <a class="iconbtn" style="display:grid;place-items:center" href="dashboard.html" aria-label="Account" title="${u?esc(u.name):'Sign in'}">♙</a>
 <a class="iconbtn" style="display:grid;place-items:center" href="shop.html?wish=1" aria-label="Wishlist">♡${wishlist.length?`<span class="badge">${wishlist.length}</span>`:''}</a>
 <a class="iconbtn" style="display:grid;place-items:center" href="checkout.html" aria-label="Bag">👜${cartCount()?`<span class="badge">${cartCount()}</span>`:''}</a></div>`;
 $('#burger').onclick=()=>$('#mainnav').classList.toggle('open');
 $('#themeBtn').onclick=()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;store.set('theme',d);renderHeader()};
 $('#footer').innerHTML=`<div class="foot">
 <div><div class="logo" style="color:#f0e2c4">AURELIA<span> GEMS</span></div><p>Fine jewelry handcrafted since 1987. Ethically sourced stones, recycled gold, and a lifetime craftsmanship promise on every piece.</p><p>✦ 4.9/5 from 18,400+ clients</p></div>
 <div><h3>Shop</h3>${CATS.map(c=>`<a href="shop.html?cat=${encodeURIComponent(c.name)}">${c.name}</a>`).join('')}<a href="builder.html">Build your ring</a></div>
 <div><h3>Care</h3><a href="services.html">Repairs &amp; resizing</a><a href="services.html">Book an appointment</a><a href="faq.html">Ring size guide</a><a href="faq.html">Delivery &amp; returns</a><a href="dashboard.html">Track my order</a></div>
 <div><h3>Aurelia</h3><a href="about.html">Our story</a><a href="stores.html">Boutiques</a><a href="contact.html">Contact us</a><a href="login.html">Sign in</a><a href="signup.html">Create account</a></div></div>
 <div class="copy">© ${new Date().getFullYear()} Aurelia Gems · 12 Aurelia Row, Mayfair, London · +44 20 7946 0310 · hello@aureliagems.example</div>`}
function card(p){return `<article class="card"><div class="ph"><a href="product.html?id=${p.id}"><img src="${img(p.img)}" alt="${esc(p.name)}" loading="lazy"></a>
 ${p.tag?`<span class="tag">${p.tag}</span>`:''}<button class="heart ${wishlist.includes(p.id)?'on':''}" onclick="toggleWish(${p.id});refreshCards()" aria-label="Wishlist">${wishlist.includes(p.id)?'♥':'♡'}</button></div>
 <div class="bd"><div class="cat">${p.cat} · ${p.metal}</div><h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
 <div class="stars">${stars(p.rating)} <span class="muted">(${p.reviews})</span></div>
 <p><span class="price">${money(p.price)}</span>${p.was?`<span class="was">${money(p.was)}</span>`:''}</p>
 <p class="muted" style="font-size:.9rem">${p.stock===0?'Currently at the atelier — join the waitlist':p.stock<=8?`Only ${p.stock} remaining`:'In stock · ships in 24h'}</p>
 <div class="row"><button class="btn small" onclick="addToCart(${p.id})" ${p.stock===0?'disabled':''}>Add to Bag</button>
 <button class="chip" onclick="toggleCompare(${p.id})">Compare</button></div></div></article>`}
function refreshCards(){const el=$('#grid');if(el&&window._renderGrid)window._renderGrid();const f=$('#featured');if(f)f.innerHTML=PRODUCTS.filter(p=>p.tag==='Best Seller').slice(0,4).map(card).join('')}

/* ---------- pages ---------- */
function pageIndex(){return `
<div class="wrap"><div class="hero"><div><p class="eyebrow">The Aurelia Collection</p>
<h1>Jewelry that becomes <em>heirloom</em></h1>
<p class="lead">Handcrafted in our Mayfair atelier from recycled 18k gold and ethically sourced stones. Every Aurelia piece carries a lifetime craftsmanship promise — and a story that starts with you.</p>
<div class="row" style="margin-top:26px"><a class="btn" href="shop.html">Shop the Collection</a><a class="btn ghost" href="builder.html">💍 Build Your Ring</a></div>
<div class="stats"><div><b>38 yrs</b><span>of craftsmanship</span></div><div><b>120k+</b><span>pieces treasured</span></div><div><b>4.9 ★</b><span>18,400+ reviews</span></div><div><b>Lifetime</b><span>craftsmanship promise</span></div></div></div>
<figure class="heroimg"><img src="${img(1454171)}" alt="Model wearing the Aurelia gold necklace"><figcaption><b>Aurelia Gold Necklace</b><br>${money(980)} · <a href="product.html?id=12" style="text-decoration:underline">Shop now</a></figcaption></figure></div></div>
<section class="wrap"><div class="sec-head"><div><p class="eyebrow">Collections</p><h2>Shop by collection</h2></div><a class="btn ghost small" href="shop.html">View all ${PRODUCTS.length} pieces →</a></div>
<div class="grid g3">${CATS.map(c=>`<a class="catcard" href="shop.html?cat=${encodeURIComponent(c.name)}"><img src="${img(c.img)}" alt="${c.name}"><div><h3>${c.name}</h3><p>${c.blurb} · ${PRODUCTS.filter(p=>p.cat===c.name).length} pieces</p></div></a>`).join('')}</div></section>
<section class="wrap"><div class="sec-head"><div><p class="eyebrow">Most loved</p><h2>Best sellers</h2></div></div>
<div class="grid g4" id="featured">${PRODUCTS.filter(p=>p.tag==='Best Seller').slice(0,4).map(card).join('')}</div></section>
<section class="wrap"><div class="band"><div><p class="eyebrow" style="color:var(--gold2)">Ring Builder</p><h2>Design the ring she'll say yes to</h2>
<p>Choose a setting, a stone, a metal and an engraving — watch the price and preview update with every choice. Handmade to order in 10–14 days.</p>
<div class="row"><a class="btn" href="builder.html">Start Building</a><a class="btn ghost" style="color:#f0e2c4" href="services.html">Book a bridal appointment</a></div></div>
<img src="${img(3266703)}" alt="Celeste halo diamond ring"></div></section>
<section class="wrap"><div class="sec-head"><div><p class="eyebrow">The Aurelia promise</p><h2>Why clients stay for generations</h2></div></div>
<div class="grid g4">${[['♻','Recycled gold','100% recycled 18k gold, fully traceable from refinery to ring.'],['◆','Ethical stones','Conflict-free diamonds and natural gemstones with independent reports.'],['🛡','Lifetime promise','Free repairs for craftsmanship faults, forever. Annual polish on us.'],['↩','60-day returns','Changed your mind? Free insured returns within 60 days.']].map(([i,t,d])=>`<div class="panel"><div style="font-size:1.8rem;color:var(--gold)">${i}</div><h3>${t}</h3><p class="muted">${d}</p></div>`).join('')}</div></section>
<section class="wrap"><div class="sec-head"><div><p class="eyebrow">Client stories</p><h2>Loved, worn, handed down</h2></div></div>
<div class="grid g4">${REVIEWS.map(r=>`<div class="panel"><div class="stars">${stars(r.stars)}</div><p>“${r.text}”</p><p><b>${r.name}</b><br><span class="muted">${r.item}</span></p></div>`).join('')}</div>
<div class="panel" style="margin-top:26px;text-align:center"><h3>Join the Aurelia Circle</h3><p class="muted">Private previews, atelier evenings and 10% off your first piece.</p>
<form id="newsForm" class="row" style="justify-content:center"><input type="email" required placeholder="Your email address" style="max-width:340px"><button class="btn">Join</button></form></div></section>`}

function pageShop(){return `<div class="wrap"><section>
<p class="eyebrow">The Collection</p><h1 style="font-size:2.6rem">Shop fine jewelry</h1>
<div class="filters"><aside class="panel">
<label>Search</label><input id="q" placeholder="Ring, sapphire, halo…">
<label>Collection</label><select id="fcat"><option value="">All collections</option>${CATS.map(c=>`<option>${c.name}</option>`).join('')}</select>
<label>Metal</label><select id="fmetal"><option value="">All metals</option>${[...new Set(PRODUCTS.map(p=>p.metal))].map(m=>`<option>${m}</option>`).join('')}</select>
<label>Gemstone</label><select id="fgem"><option value="">All stones</option>${[...new Set(PRODUCTS.map(p=>p.gem))].map(m=>`<option>${m}</option>`).join('')}</select>
<label>Max price: <span id="pval">${money(2700)}</span></label><input type="range" id="fprice" min="250" max="2700" step="50" value="2700">
<label>Sort by</label><select id="fsort"><option value="feat">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="rate">Top rated</option><option value="rev">Most reviewed</option></select>
<label class="row" style="font-weight:400"><input type="checkbox" id="fwish" style="width:auto"> Wishlist only</label>
<button class="btn ghost small" id="clearF" style="margin-top:14px">Clear filters</button>
<div id="compareBox" style="margin-top:20px"></div></aside>
<div><p class="muted" id="count"></p><div class="grid g3" id="grid"></div></div></div></section></div>`}
function initShop(){const params=new URLSearchParams(location.search);
 if(params.get('cat'))$('#fcat').value=params.get('cat'); if(params.get('wish'))$('#fwish').checked=true;
 const render=()=>{let list=PRODUCTS.filter(p=>{
   const q=$('#q').value.toLowerCase();
   return(!q||(p.name+' '+p.cat+' '+p.metal+' '+p.gem).toLowerCase().includes(q))
   &&(!$('#fcat').value||p.cat===$('#fcat').value)&&(!$('#fmetal').value||p.metal===$('#fmetal').value)
   &&(!$('#fgem').value||p.gem===$('#fgem').value)&&p.price<=+$('#fprice').value
   &&(!$('#fwish').checked||wishlist.includes(p.id))});
  const s=$('#fsort').value; if(s==='lo')list.sort((a,b)=>a.price-b.price); if(s==='hi')list.sort((a,b)=>b.price-a.price);
  if(s==='rate')list.sort((a,b)=>b.rating-a.rating); if(s==='rev')list.sort((a,b)=>b.reviews-a.reviews);
  $('#pval').textContent=money($('#fprice').value);
  $('#count').textContent=`${list.length} piece${list.length!==1?'s':''} · complimentary insured delivery`;
  $('#grid').innerHTML=list.length?list.map(card).join(''):`<div class="panel"><h3>No pieces match</h3><p class="muted">Try widening the price or clearing a filter.</p></div>`;
  const cb=$('#compareBox');
  cb.innerHTML=compare.length?`<h3>Compare (${compare.length}/3)</h3><table>${compare.map(id=>{const p=byId(id);return `<tr><td><a href="product.html?id=${p.id}"><b>${p.name}</b></a><br>${p.metal} · ${p.gem}<br>${stars(p.rating)} (${p.reviews})</td><td>${money(p.price)}<br><button class="chip" onclick="toggleCompare(${p.id});window._renderGrid()">Remove</button></td></tr>`}).join('')}</table>`:'<p class="muted">Tap “Compare” on any piece to compare up to three side by side.</p>'};
 window._renderGrid=render;
 ['q','fcat','fmetal','fgem','fprice','fsort','fwish'].forEach(id=>$('#'+id).addEventListener('input',render));
 $('#clearF').onclick=()=>{['q','fcat','fmetal','fgem'].forEach(id=>$('#'+id).value='');$('#fprice').value=2700;$('#fsort').value='feat';$('#fwish').checked=false;render()};
 render()}

function pageProduct(){const p=byId(new URLSearchParams(location.search).get('id'))||PRODUCTS[0];
 const related=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 return `<div class="wrap"><section><p class="muted"><a href="index.html">Home</a> › <a href="shop.html?cat=${encodeURIComponent(p.cat)}">${p.cat}</a> › ${p.name}</p>
 <div class="grid g2" style="align-items:start"><div><div class="heroimg"><img src="${img(p.img)}" alt="${esc(p.name)}" style="height:520px"></div>
 <div class="grid g3" style="margin-top:14px">${[p.img,...PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,2).map(x=>x.img)].map(i=>`<img src="${img(i)}" style="height:120px;width:100%;object-fit:cover;border-radius:14px;cursor:pointer" onclick="this.closest('.grid').previousElementSibling.querySelector('img').src=this.src">`).join('')}</div></div>
 <div><p class="eyebrow">${p.cat}</p><h1 style="font-size:2.4rem">${p.name}</h1>
 <div class="stars">${stars(p.rating)} <span class="muted">${p.rating} · ${p.reviews} reviews</span></div>
 <p><span class="price" id="livePrice" style="font-size:1.8rem">${money(p.price)}</span>${p.was?`<span class="was">${money(p.was)}</span> <span class="tag" style="position:static">Save ${money(p.was-p.price)}</span>`:''}</p>
 <p class="lead">${p.desc}</p>
 <label>Metal</label><div class="swatches" id="metals">${METALS.map(m=>`<button class="sw ${m.name===p.metal?'on':''}" title="${m.name}${m.add?` +${money(m.add)}`:''}" data-metal="${m.name}" style="background:${m.c}"></button>`).join('')}</div>
 <p class="muted" id="metalName">${p.metal}</p>
 ${p.cat==='Rings'||p.cat==='Bridal'?`<label>Ring size <button class="chip" type="button" onclick="openSizeGuide()">Size guide</button></label>
 <select id="size">${['H','I','J','K','L','M','N','O','P','Q','R'].map(s=>`<option ${s==='M'?'selected':''}>UK ${s}</option>`).join('')}</select>`:''}
 <label>Engraving (+${money(45)}, optional, max 20 characters)</label><input id="eng" maxlength="20" placeholder="e.g. Forever &amp; always">
 <p class="muted" id="engPrev"></p>
 <label>Quantity</label><span class="qty"><button id="qminus">−</button><b id="qval">1</b><button id="qplus">+</button></span>
 <div class="row" style="margin-top:22px"><button class="btn" id="addBtn" ${p.stock===0?'disabled':''}>${p.stock===0?'At the Atelier':'Add to Bag'}</button>
 <button class="btn ghost" onclick="toggleWish(${p.id});toast(wishlist.includes(${p.id})?'♡ Saved to wishlist':'Removed from wishlist')">${wishlist.includes(p.id)?'♥ Wishlisted':'♡ Wishlist'}</button>
 <button class="btn ghost" id="giftBtn">🎁 Send as Gift</button></div>
 <p class="muted">✦ Free insured delivery · 60-day returns · Lifetime craftsmanship promise<br>${p.stock<=8&&p.stock>0?`⚠ Only ${p.stock} remaining in this metal`:p.stock>0?'In stock — ships within 24 hours':''}</p>
 <h3>Details</h3><table>${Object.entries(p.specs).map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>
 <h3 style="margin-top:26px">Client reviews</h3>${REVIEWS.slice(0,2).map(r=>`<div class="panel" style="margin-bottom:12px"><div class="stars">${stars(r.stars)}</div><p>“${r.text}”</p><b>${r.name}</b></div>`).join('')}
 </div></div></section>
 <section><div class="sec-head"><h2>You may also love</h2></div><div class="grid g4">${related.map(card).join('')}</div></section></div>
 <div class="modal" id="sizeModal"><div class="box"><h2>Ring size guide</h2>
 <table><tr><th>UK</th><th>Inside diameter</th><th>Circumference</th></tr>
 ${[['H','14.7 mm','46.2 mm'],['J','15.3 mm','48.1 mm'],['L','16.0 mm','50.2 mm'],['M','16.4 mm','51.5 mm'],['N','16.7 mm','52.5 mm'],['P','17.3 mm','54.4 mm'],['R','18.0 mm','56.5 mm']].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>
 <p class="muted">Between sizes? Choose the larger — your first resize is free within 90 days. Free ring sizer posted on request.</p>
 <button class="btn" onclick="$('#sizeModal').classList.remove('open')">Close</button></div></div>`}
function openSizeGuide(){$('#sizeModal').classList.add('open')}
function initProduct(){const p=byId(new URLSearchParams(location.search).get('id'))||PRODUCTS[0];let metal=p.metal,qty=1;
 const upd=()=>{const add=METALS.find(m=>m.name===metal)?.add||0;const eng=$('#eng').value.trim();
  $('#livePrice').textContent=money((p.price+add+(eng?45:0))*qty);$('#metalName').textContent=metal+(add?` (+${money(add)})`:'');
  $('#engPrev').textContent=eng?`Engraving preview: “${eng}” in script inside the band`:'';$('#qval').textContent=qty};
 $$('#metals .sw').forEach(b=>b.onclick=()=>{metal=b.dataset.metal;$$('#metals .sw').forEach(x=>x.classList.toggle('on',x===b));upd()});
 $('#eng').addEventListener('input',upd);
 $('#qplus').onclick=()=>{qty=Math.min(9,qty+1);upd()};$('#qminus').onclick=()=>{qty=Math.max(1,qty-1);upd()};
 $('#addBtn').onclick=()=>addToCart(p.id,{metal,size:$('#size')?.value||'',engraving:$('#eng').value.trim(),qty});
 $('#giftBtn').onclick=()=>{addToCart(p.id,{metal,size:$('#size')?.value||'',engraving:$('#eng').value.trim(),qty});store.set('gift',true);location.href='checkout.html'};
 upd()}

/* ---------- ring builder ---------- */
const SETTINGS=[{name:'Classic Solitaire',price:520,desc:'Six-claw, timeless'},{name:'Halo',price:780,desc:'Pavé halo of diamonds'},{name:'Three-Stone',price:690,desc:'Past, present, future'},{name:'Pavé Band',price:840,desc:'Diamonds along the band'},{name:'Bezel',price:560,desc:'Smooth, modern, secure'},{name:'Vintage Milgrain',price:720,desc:'Hand-cut milgrain edges'}];
const STONES=[{name:'Round Diamond 0.50ct',price:1150,c:'#eaf2ff',shape:'●'},{name:'Round Diamond 1.00ct',price:2900,c:'#eaf2ff',shape:'●'},{name:'Oval Diamond 0.80ct',price:2100,c:'#eaf2ff',shape:'⬮'},{name:'Emerald-Cut Diamond 0.80ct',price:2250,c:'#eaf2ff',shape:'▭'},{name:'Sapphire 1.20ct',price:980,c:'#2743c7',shape:'●'},{name:'Emerald 1.00ct',price:1240,c:'#0d7a4f',shape:'▭'},{name:'Ruby 1.00ct',price:1180,c:'#b3122e',shape:'⬮'},{name:'Lab Diamond 1.00ct',price:890,c:'#eaf2ff',shape:'●'}];
function pageBuilder(){return `<div class="wrap"><section>
<p class="eyebrow">Ring Builder</p><h1 style="font-size:2.6rem">Build your ring</h1>
<p class="lead">Step by step, with the price updating as you choose. Handmade to order in our atelier in 10–14 days, with free resizing for 90 days.</p>
<div class="builder"><div class="ringstage">
<svg viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="Ring preview">
<circle cx="150" cy="185" r="78" fill="none" id="bandCircle" stroke="#d4af37" stroke-width="13"/>
<circle cx="150" cy="185" r="78" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-dasharray="4 10" id="paveDots" style="display:none"/>
<g id="haloDots" style="display:none">${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<circle cx="${150+Math.cos(a)*34}" cy="${92+Math.sin(a)*34}" r="5" fill="#fff" stroke="#d4af37"/>`}).join('')}</g>
<circle id="sideL" cx="104" cy="108" r="13" fill="#eaf2ff" stroke="#b8862f" style="display:none"/>
<circle id="sideR" cx="196" cy="108" r="13" fill="#eaf2ff" stroke="#b8862f" style="display:none"/>
<polygon id="gemShape" points="150,52 182,86 150,128 118,86" fill="#eaf2ff" stroke="#b8862f" stroke-width="2"/>
<polygon points="150,52 166,86 150,128 134,86" fill="rgba(255,255,255,.55)"/>
</svg>
<h3 id="buildName">Classic Solitaire · Round Diamond 0.50ct</h3>
<p class="muted" id="buildSpec">18k Yellow Gold · UK M</p>
<p class="price" style="font-size:2rem" id="buildPrice"></p>
<p class="muted" id="buildBreak"></p>
<div class="row" style="justify-content:center"><button class="btn" id="buildAdd">Add My Ring to Bag</button>
<button class="btn ghost" id="buildSave">Save Design</button></div></div>
<div>
<h3>1 · Choose a setting</h3><div class="optgrid" id="optSetting">${SETTINGS.map((s,i)=>`<button class="opt ${i===0?'on':''}" data-i="${i}"><b>${s.name}</b><br><span class="muted">${s.desc}</span><br>${money(s.price)}</button>`).join('')}</div>
<h3 style="margin-top:26px">2 · Choose a centre stone</h3><div class="optgrid" id="optStone">${STONES.map((s,i)=>`<button class="opt ${i===0?'on':''}" data-i="${i}"><span style="font-size:1.4rem;color:${s.c==='#eaf2ff'?'#9db8d9':s.c}">${s.shape}</span><br><b>${s.name}</b><br>${money(s.price)}</button>`).join('')}</div>
<h3 style="margin-top:26px">3 · Metal, size &amp; engraving</h3>
<label>Metal</label><div class="swatches" id="buildMetals">${METALS.map((m,i)=>`<button class="sw ${i===0?'on':''}" data-metal="${m.name}" title="${m.name}" style="background:${m.c}"></button>`).join('')}</div>
<label>Ring size</label><select id="buildSize">${['H','I','J','K','L','M','N','O','P','Q','R'].map(s=>`<option ${s==='M'?'selected':''}>UK ${s}</option>`).join('')}</select>
<label>Inside engraving (+${money(45)}, max 20 characters)</label><input id="buildEng" maxlength="20" placeholder="e.g. 14.02.2027">
<div class="panel" style="margin-top:22px"><h3>Your design summary</h3><table id="buildTable"></table>
<p class="muted">✦ Independent gem report · Free 90-day resizing · Insured delivery · 60-day returns on unworn rings</p></div>
</div></div></section></div>`}
function initBuilder(){let si=0,ti=0,metal='Yellow Gold';
 const bandColor={'Yellow Gold':'#d4af37','White Gold':'#d9dce2','Rose Gold':'#e0a387','Platinum':'#b9bec9'};
 const upd=()=>{const s=SETTINGS[si],t=STONES[ti],m=METALS.find(x=>x.name===metal),eng=$('#buildEng').value.trim();
  const total=s.price+t.price+m.add+(eng?45:0);
  $('#bandCircle').setAttribute('stroke',bandColor[metal]);
  $('#gemShape').setAttribute('fill',t.c);
  $('#haloDots').style.display=s.name==='Halo'?'':'none';
  $('#paveDots').style.display=s.name==='Pavé Band'?'':'none';
  $('#sideL').style.display=$('#sideR').style.display=s.name==='Three-Stone'?'':'none';
  $('#buildName').textContent=`${s.name} · ${t.name}`;
  $('#buildSpec').textContent=`18k ${metal} · ${$('#buildSize').value}${eng?` · “${eng}”`:''}`;
  $('#buildPrice').textContent=money(total);
  $('#buildBreak').textContent=`Setting ${money(s.price)} + Stone ${money(t.price)}${m.add?` + ${metal} ${money(m.add)}`:''}${eng?` + Engraving ${money(45)}`:''}`;
  $('#buildTable').innerHTML=`<tr><th>Setting</th><td>${s.name}</td><td>${money(s.price)}</td></tr><tr><th>Stone</th><td>${t.name}</td><td>${money(t.price)}</td></tr><tr><th>Metal</th><td>${metal}</td><td>${m.add?money(m.add):'Included'}</td></tr><tr><th>Size</th><td>${$('#buildSize').value}</td><td>—</td></tr>${eng?`<tr><th>Engraving</th><td>“${esc(eng)}”</td><td>${money(45)}</td></tr>`:''}<tr><th>Total</th><td></td><td><b>${money(total)}</b></td></tr>`;
  return{total,s,t,eng}};
 $$('#optSetting .opt').forEach(b=>b.onclick=()=>{si=+b.dataset.i;$$('#optSetting .opt').forEach(x=>x.classList.toggle('on',x===b));upd()});
 $$('#optStone .opt').forEach(b=>b.onclick=()=>{ti=+b.dataset.i;$$('#optStone .opt').forEach(x=>x.classList.toggle('on',x===b));upd()});
 $$('#buildMetals .sw').forEach(b=>b.onclick=()=>{metal=b.dataset.metal;$$('#buildMetals .sw').forEach(x=>x.classList.toggle('on',x===b));upd()});
 $('#buildSize').onchange=upd;$('#buildEng').addEventListener('input',upd);
 $('#buildAdd').onclick=()=>{const{total,s,t,eng}=upd();
  cart.push({key:'custom-'+Date.now(),id:0,name:`Custom Ring — ${s.name} with ${t.name}`,img:3266703,metal,size:$('#buildSize').value,engraving:eng,unit:total,qty:1});
  saveCart();toast('💍 Your custom ring is in your bag')};
 $('#buildSave').onclick=()=>{const{total,s,t,eng}=upd();const designs=store.get('designs',[]);
  designs.unshift({name:`${s.name} · ${t.name}`,metal,size:$('#buildSize').value,engraving:eng,price:total,date:new Date().toLocaleDateString()});
  store.set('designs',designs);toast('✦ Design saved to your account dashboard')};
 upd()}

/* ---------- services / stores / about / faq / contact ---------- */
function pageServices(){const svcs=[
['Ring resizing','From '+money(45),'Up or down up to three sizes, polished and rhodium-finished. Free within 90 days of purchase.'],
['Repair & restoration','Quoted free','Claw re-tipping, chain soldering, stone replacement and heirloom restoration by master goldsmiths.'],
['Engraving','From '+money(45),'Hand and machine engraving — initials, dates, fingerprints and short messages in script or block.'],
['Cleaning & polish','Free yearly','Ultrasonic clean, polish and a full settings check. Walk in any day; ready within the hour.'],
['Valuations','From '+money(75),'Insurance valuations with photographs and gem reports, accepted by all major insurers.'],
['Bespoke commissions','From '+money(900),'From a sketch or a family stone to a finished piece in 4–8 weeks, with wax model approval.']];
 return `<div class="wrap"><section><p class="eyebrow">Atelier Services</p><h1 style="font-size:2.6rem">Care for a lifetime</h1>
 <p class="lead">Every Aurelia piece is covered by our lifetime craftsmanship promise. Book a service below or visit any boutique.</p>
 <div class="grid g3" style="margin:30px 0">${svcs.map(([t,p,d])=>`<div class="panel"><h3>${t}</h3><p class="price" style="font-size:1.05rem">${p}</p><p class="muted">${d}</p><button class="btn small ghost" onclick="document.querySelector('#svc').value='${t}';document.querySelector('#bookBox').scrollIntoView({behavior:'smooth'})">Book this</button></div>`).join('')}</div>
 <div class="grid g2" id="bookBox"><div class="panel"><h2>Book an appointment</h2>
 <form id="apptForm"><label>Service</label><select id="svc">${svcs.map(s=>`<option>${s[0]}</option>`).join('')}<option>Bridal consultation</option><option>Private viewing</option></select>
 <label>Boutique</label><select id="apptStore">${STORES.map(s=>`<option>${s.name}</option>`).join('')}</select>
 <label>Preferred date</label><input type="date" id="apptDate" required>
 <label>Time</label><select id="apptTime">${['10:00','11:30','13:00','14:30','16:00','17:30'].map(t=>`<option>${t}</option>`).join('')}</select>
 <label>Your name</label><input id="apptName" required placeholder="Full name">
 <label>Phone or email</label><input id="apptContact" required placeholder="How we confirm your booking">
 <label>Notes</label><textarea id="apptNotes" rows="3" placeholder="Ring size, occasion, anything we should prepare…"></textarea>
 <button class="btn" style="margin-top:18px">Request Appointment</button></form></div>
 <div><img src="${img(3266678)}" alt="Bridal gold jewelry at the Aurelia atelier" style="border-radius:22px;height:420px;width:100%;object-fit:cover">
 <div class="panel" style="margin-top:20px"><h3>While you wait</h3><p class="muted">Cleaning, polish and engraving are usually finished within the hour. Resizing takes 3–5 days; bespoke pieces 4–8 weeks with photo updates at every stage.</p></div></div>
 </div></section></div>`}
function initServices(){const d=$('#apptDate');d.min=new Date().toISOString().slice(0,10);
 $('#apptForm').onsubmit=e=>{e.preventDefault();
  const appts=store.get('appointments',[]);
  appts.unshift({service:$('#svc').value,store:$('#apptStore').value,date:d.value,time:$('#apptTime').value,name:$('#apptName').value,status:'Requested'});
  store.set('appointments',appts);toast('✦ Appointment requested — we will confirm shortly. See it in your dashboard.');
  e.target.reset()}}

function pageStores(){return `<div class="wrap"><section><p class="eyebrow">Boutiques</p><h1 style="font-size:2.6rem">Visit Aurelia</h1>
<div class="grid g3">${STORES.map(s=>`<article class="card"><div class="ph"><img src="${img(s.img)}" alt="${s.name}"></div><div class="bd">
<h3>${s.name}</h3><p>📍 ${s.addr}<br>🕐 ${s.hours}<br>📞 <a href="tel:${s.phone.replace(/\s/g,'')}">${s.phone}</a></p>
<p class="muted">${s.services}</p><a class="btn small ghost" href="services.html">Book an appointment</a></div></article>`).join('')}</div>
<div class="panel" style="margin-top:28px"><h3>Can't visit?</h3><p class="muted">Book a video consultation and an Aurelia specialist will show pieces live, compare stones side by side and post a free ring sizer the same day.</p>
<a class="btn small" href="services.html">Book a video consultation</a></div></section></div>`}

function pageAbout(){return `<div class="wrap"><section><div class="hero" style="padding-top:20px">
<div><p class="eyebrow">Our Story · Since 1987</p><h1>Three generations of <em>goldsmiths</em></h1>
<p class="lead">Aurelia Gems began at a single workbench in 1987, when master goldsmith Aurelia Hart began remaking family heirlooms for neighbours who trusted her hands. Today her grandchildren run the same atelier — and every piece is still finished by hand, one at a time.</p>
<div class="stats"><div><b>1987</b><span>founded</span></div><div><b>14</b><span>master goldsmiths</span></div><div><b>100%</b><span>recycled gold</span></div><div><b>120k+</b><span>pieces treasured</span></div></div></div>
<figure class="heroimg"><img src="${img(5370693)}" alt="Bridal gold set by Aurelia Gems"></figure></div>
<div class="grid g3">${[['Ethically sourced','Every diamond is conflict-free and independently certified; coloured stones are traced to named mines we visit ourselves.',1191710],
['Recycled, always','Our gold is 100% recycled and refined to the same purity as mined gold — without the footprint.',248077],
['Made to be handed down','Solid construction, lifetime craftsmanship promise and free yearly polish, so pieces outlive trends.',265907]].map(([t,d,i])=>`<article class="card"><div class="ph"><img src="${img(i)}" alt="${t}"></div><div class="bd"><h3>${t}</h3><p class="muted">${d}</p></div></article>`).join('')}</div>
<div class="band" style="margin-top:44px"><div><h2>The atelier, open to you</h2><p>Watch your ring being made. Bespoke clients receive photo updates at every stage — wax model, casting, stone setting and final polish.</p><a class="btn" href="services.html">Start a bespoke piece</a></div>
<img src="${img(1721937)}" alt="Rings held in the goldsmith's palm"></div></section></div>`}

function pageFaq(){const faqs=[
['How do I find my ring size?','Use our size guide on any ring page, or request a free plastic ring sizer — we post it the same day. Between sizes, choose the larger: your first resize is free within 90 days.'],
['Are your diamonds certified?','Yes. Every diamond of 0.30ct and above comes with an independent gem report covering cut, colour, clarity and carat, plus our own lifetime craftsmanship certificate.'],
['How long does delivery take?','In-stock pieces ship within 24 hours by insured, tracked courier (1–3 working days). Custom rings from the builder take 10–14 days; bespoke commissions 4–8 weeks.'],
['What is your returns policy?','60 days, free insured return label included, for unworn pieces in their original box. Engraved and bespoke pieces are covered by our remake promise if anything is not as agreed.'],
['Do you offer payment plans?','Yes — split any order over $300 into 3 or 6 interest-free monthly payments at checkout. The piece ships immediately.'],
['How do I care for my jewelry?','Remove before swimming and heavy work, store pieces separately, and bring them in yearly for a free ultrasonic clean, polish and settings check.'],
['Can you remake a family heirloom?','Gladly — it is how Aurelia began. Book a restoration appointment and we will photograph, quote and agree the design before any work starts.'],
['Is your gold recycled?','100% of our gold is recycled and refined to full purity. Stones are conflict-free and traceable to named sources.']];
 return `<div class="wrap"><section style="max-width:860px"><p class="eyebrow">Help</p><h1 style="font-size:2.6rem">Frequently asked questions</h1>
 <div class="faq">${faqs.map(([q,a])=>`<details><summary>${q}</summary><p class="muted">${a}</p></details>`).join('')}</div>
 <div class="panel"><h3>Still deciding?</h3><p class="muted">Talk to a specialist — no pressure, honest advice on stones, sizes and budgets.</p>
 <div class="row"><a class="btn small" href="contact.html">Contact us</a><a class="btn small ghost" href="services.html">Book a consultation</a></div></div></section></div>`}

function pageContact(){return `<div class="wrap"><section><div class="grid g2">
<div><p class="eyebrow">Contact</p><h1 style="font-size:2.6rem">We'd love to hear from you</h1>
<p class="lead">Questions about a piece, an order, a proposal plan — write to us and a specialist (never a script) replies within one working day.</p>
<p>📍 12 Aurelia Row, Mayfair, London<br>📞 <a href="tel:+442079460310">+44 20 7946 0310</a><br>✉️ hello@aureliagems.example<br>🕐 Mon–Sat 10:00–19:00 · Sun 11:00–17:00</p>
<img src="${img(1454186)}" alt="Aurelia gold jewelry portrait" style="border-radius:22px;height:340px;width:100%;object-fit:cover"></div>
<div class="panel"><h2>Send a message</h2><form id="contactForm">
<label>Your name</label><input required id="cName" placeholder="Full name">
<label>Email</label><input required type="email" id="cEmail" placeholder="you@example.com">
<label>Topic</label><select id="cTopic"><option>Product advice</option><option>My order</option><option>Repairs &amp; resizing</option><option>Bespoke commission</option><option>Press &amp; partnerships</option></select>
<label>Message</label><textarea required rows="5" id="cMsg" placeholder="How can we help?"></textarea>
<button class="btn" style="margin-top:18px">Send Message</button></form></div>
</div></section></div>`}
function initContact(){$('#contactForm').onsubmit=e=>{e.preventDefault();toast('✦ Thank you — your message is with our specialists. Reply within one working day.');e.target.reset()}}

/* ---------- auth ---------- */
function authShell(title,sub,form){return `<div class="wrap"><section style="max-width:520px;margin:auto">
<div class="panel" style="padding:36px"><p class="eyebrow" style="text-align:center">Aurelia Circle</p>
<h1 style="font-size:2rem;text-align:center">${title}</h1><p class="muted" style="text-align:center">${sub}</p>${form}</div></section></div>`}
function pageLogin(){return authShell('Welcome back','Sign in for orders, saved designs, appointments and Aurelia Circle points.',`
<form id="loginForm"><label>Email</label><input type="email" id="lEmail" required placeholder="you@example.com">
<label>Password</label><input type="password" id="lPw" required placeholder="Your password">
<button class="btn" style="width:100%;justify-content:center;margin-top:20px">Sign In</button></form>
<p class="muted" style="text-align:center"><a href="forgot.html" style="text-decoration:underline">Forgot your password?</a> · New to Aurelia? <a href="signup.html" style="text-decoration:underline">Create an account</a></p>`)}
function initLogin(){$('#loginForm').onsubmit=async e=>{e.preventDefault();
 const u=users().find(x=>x.email===$('#lEmail').value.trim().toLowerCase());
 if(!u){toast('No account with that email — create one first',1);return}
 if(await hashPw($('#lPw').value,u.salt)!==u.hash){toast('Incorrect password',1);return}
 store.set('session',{name:u.name,email:u.email});toast(`✦ Welcome back, ${u.name.split(' ')[0]}`);location.href='dashboard.html'}}
function pageSignup(){return authShell('Join the Aurelia Circle','Private previews, atelier evenings, points on every piece — and 10% off your first order.',`
<form id="signupForm"><label>Full name</label><input id="sName" required placeholder="Your name">
<label>Email</label><input type="email" id="sEmail" required placeholder="you@example.com">
<label>Password (8+ characters)</label><input type="password" id="sPw" required minlength="8" placeholder="Choose a password">
<label>Confirm password</label><input type="password" id="sPw2" required placeholder="Repeat it">
<label class="row" style="font-weight:400"><input type="checkbox" id="sNews" checked style="width:auto"> Email me private previews and atelier invitations</label>
<button class="btn" style="width:100%;justify-content:center;margin-top:18px">Create Account</button></form>
<p class="muted" style="text-align:center">Already a member? <a href="login.html" style="text-decoration:underline">Sign in</a></p>`)}
function initSignup(){$('#signupForm').onsubmit=async e=>{e.preventDefault();
 if($('#sPw').value!==$('#sPw2').value){toast('Passwords do not match',1);return}
 const email=$('#sEmail').value.trim().toLowerCase();const all=users();
 if(all.some(x=>x.email===email)){toast('That email already has an account — sign in instead',1);return}
 const salt=Math.random().toString(36).slice(2)+Date.now();
 all.push({name:$('#sName').value.trim(),email,salt,hash:await hashPw($('#sPw').value,salt),joined:new Date().toLocaleDateString()});
 store.set('users',all);store.set('session',{name:$('#sName').value.trim(),email});
 toast('✦ Welcome to the Aurelia Circle');location.href='dashboard.html'}}
function pageForgot(){return authShell('Reset your password','Enter your account email and we will send a secure reset link.',`
<form id="forgotForm"><label>Email</label><input type="email" id="fEmail" required placeholder="you@example.com">
<button class="btn" style="width:100%;justify-content:center;margin-top:20px">Send Reset Link</button></form>
<p class="muted" style="text-align:center">Remembered it? <a href="login.html" style="text-decoration:underline">Sign in</a></p>`)}
function initForgot(){$('#forgotForm').onsubmit=e=>{e.preventDefault();
 toast(users().some(x=>x.email===$('#fEmail').value.trim().toLowerCase())?'✦ Reset link sent — check your inbox':'If that email has an account, a reset link is on its way');
 e.target.reset()}}

/* ---------- dashboard ---------- */
function pageDashboard(){const u=user();
 if(!u)return authShell('Your account','Sign in to see orders, saved ring designs, appointments and Aurelia Circle points.',`
 <div class="row" style="justify-content:center"><a class="btn" href="login.html">Sign In</a><a class="btn ghost" href="signup.html">Create Account</a></div>`);
 const orders=store.get('orders',[]),designs=store.get('designs',[]),appts=store.get('appointments',[]);
 const points=orders.reduce((a,o)=>a+Math.round(o.total/10),0);
 return `<div class="wrap"><section><p class="eyebrow">Aurelia Circle</p>
 <div class="row between"><h1 style="font-size:2.4rem">Hello, ${esc(u.name.split(' ')[0])}</h1>
 <button class="btn ghost small" id="logoutBtn">Sign out</button></div>
 <div class="grid g4">
 <div class="panel"><b style="font-size:1.6rem;color:var(--gold)">${points}</b><p class="muted">Circle points<br>(${money(points)} towards your next piece)</p><div class="progress"><i style="width:${Math.min(100,points%500/5)}%"></i></div><p class="muted">${500-(points%500)} points to Gold tier</p></div>
 <div class="panel"><b style="font-size:1.6rem;color:var(--gold)">${orders.length}</b><p class="muted">Orders placed</p><a href="shop.html">Continue shopping →</a></div>
 <div class="panel"><b style="font-size:1.6rem;color:var(--gold)">${wishlist.length}</b><p class="muted">Pieces wishlisted</p><a href="shop.html?wish=1">View wishlist →</a></div>
 <div class="panel"><b style="font-size:1.6rem;color:var(--gold)">${designs.length}</b><p class="muted">Saved ring designs</p><a href="builder.html">Design another →</a></div></div>
 <div class="tabs" style="margin-top:34px">${['Orders','Saved Designs','Appointments','Wishlist'].map((t,i)=>`<button class="chip ${i===0?'on':''}" data-tab="${t}">${t}</button>`).join('')}</div>
 <div id="tabBody"></div></section></div>
 <script>window._dash=${JSON.stringify({orders,designs,appts})}</script>`}
function initDashboard(){const u=user();if(!u)return;
 $('#logoutBtn').onclick=()=>{store.set('session',null);toast('Signed out — see you soon');location.href='index.html'};
 const{orders,designs,appts}=window._dash||{orders:[],designs:[],appts:[]};
 const views={
 'Orders':orders.length?orders.map(o=>`<div class="panel" style="margin-bottom:14px"><div class="row between"><b>Order ${o.id}</b><span class="tag" style="position:static">${o.status}</span></div>
   <p class="muted">${o.date} · ${o.items.map(i=>`${i.qty} × ${esc(i.name)}`).join(', ')}</p>
   <div class="progress"><i style="width:${o.status==='Delivered'?100:o.status==='Shipped'?66:33}%"></i></div>
   <p class="muted">${o.status==='Delivered'?'Delivered — enjoy every sparkle':o.status==='Shipped'?'Shipped with insured tracking':'Being prepared at the atelier'} · Total <b>${money(o.total)}</b></p></div>`).join('')
  :`<div class="panel"><h3>No orders yet</h3><p class="muted">Your first piece is waiting.</p><a class="btn small" href="shop.html">Shop the collection</a></div>`,
 'Saved Designs':designs.length?`<div class="grid g3">${designs.map((d,i)=>`<div class="panel"><h3>💍 ${esc(d.name)}</h3><p class="muted">${d.metal} · ${d.size}${d.engraving?` · “${esc(d.engraving)}”`:''}<br>Saved ${d.date}</p><p class="price">${money(d.price)}</p>
   <div class="row"><button class="btn small" data-design="${i}">Add to Bag</button><button class="chip" data-deldesign="${i}">Delete</button></div></div>`).join('')}</div>`
  :`<div class="panel"><h3>No saved designs</h3><p class="muted">Design a ring and save it here for later.</p><a class="btn small" href="builder.html">Open the Ring Builder</a></div>`,
 'Appointments':appts.length?appts.map(a=>`<div class="panel" style="margin-bottom:12px"><b>${esc(a.service)}</b> · ${esc(a.store)}<br><span class="muted">${a.date} at ${a.time} · ${a.status}</span></div>`).join('')
  :`<div class="panel"><h3>No appointments</h3><p class="muted">Book resizing, cleaning or a bridal consultation.</p><a class="btn small" href="services.html">Book an appointment</a></div>`,
 'Wishlist':wishlist.length?`<div class="grid g4">${wishlist.map(id=>card(byId(id))).join('')}</div>`
  :`<div class="panel"><h3>Your wishlist is empty</h3><p class="muted">Tap ♡ on any piece to keep it here.</p><a class="btn small" href="shop.html">Browse pieces</a></div>`};
 const show=t=>{$('#tabBody').innerHTML=views[t];
  $$('#tabBody [data-design]').forEach(b=>b.onclick=()=>{const d=designs[+b.dataset.design];
   cart.push({key:'custom-'+Date.now(),id:0,name:'Custom Ring — '+d.name,img:3266703,metal:d.metal,size:d.size,engraving:d.engraving,unit:d.price,qty:1});
   saveCart();toast('💍 Design added to your bag')});
  $$('#tabBody [data-deldesign]').forEach(b=>b.onclick=()=>{designs.splice(+b.dataset.deldesign,1);store.set('designs',designs);location.reload()})};
 $$('[data-tab]').forEach(b=>b.onclick=()=>{$$('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));show(b.dataset.tab)});
 show('Orders')}

/* ---------- checkout ---------- */
function pageCheckout(){return `<div class="wrap"><section><p class="eyebrow">Checkout</p><h1 style="font-size:2.6rem">Your bag</h1>
<div id="checkoutBody"></div></section></div>`}
function initCheckout(){let promo=null;
 const render=()=>{const body=$('#checkoutBody');
  if(!cart.length){body.innerHTML=`<div class="panel" style="text-align:center;padding:44px"><h2>Your bag is empty</h2><p class="muted">Beautiful things are waiting.</p><a class="btn" href="shop.html">Shop the Collection</a></div>`;return}
  const sub=cart.reduce((a,c)=>a+c.unit*c.qty,0);
  const off=promo?sub*promo.off:0, ship=sub-off>=150?0:12, total=sub-off+ship;
  body.innerHTML=`<div class="grid g2" style="align-items:start"><div>
  ${cart.map((c,i)=>`<div class="panel row" style="margin-bottom:14px;flex-wrap:nowrap">
   <img src="${img(c.img)}" style="width:92px;height:92px;object-fit:cover;border-radius:14px" alt="">
   <div style="flex:1"><b>${esc(c.name)}</b><br><span class="muted">${c.metal}${c.size?' · '+c.size:''}${c.engraving?` · “${esc(c.engraving)}”`:''}</span>
   <div class="row" style="margin-top:8px"><span class="qty"><button data-dec="${i}">−</button><b>${c.qty}</b><button data-inc="${i}">+</button></span>
   <button class="chip" data-remove="${i}">Remove</button></div></div>
   <b>${money(c.unit*c.qty)}</b></div>`).join('')}
  <div class="panel"><h3>Gift options</h3>
  <label class="row" style="font-weight:400"><input type="checkbox" id="giftWrap" ${store.get('gift',false)?'checked':''} style="width:auto"> Signature gift wrap &amp; hand-written card (free)</label>
  <label>Card message</label><input id="giftMsg" maxlength="120" placeholder="Your words, in our handwriting"></div></div>
  <div class="panel"><h2>Order summary</h2>
  <form id="promoForm" class="row"><input id="promoCode" placeholder="Promo code (try AURELIA10)" style="flex:1"><button class="btn small ghost">Apply</button></form>
  <table><tr><td>Subtotal</td><td style="text-align:right">${money(sub)}</td></tr>
  ${off?`<tr><td>Promo saving</td><td style="text-align:right;color:var(--ok)">−${money(off)}</td></tr>`:''}
  <tr><td>Insured delivery</td><td style="text-align:right">${ship?money(ship):'Free'}</td></tr>
  <tr><th>Total</th><th style="text-align:right">${money(total)}</th></tr></table>
  <p class="muted">Or ${money(total/3)} × 3 interest-free monthly payments</p>
  <form id="orderForm"><label>Full name</label><input required id="oName" value="${user()?esc(user().name):''}" placeholder="Your name">
  <label>Email</label><input required type="email" id="oEmail" value="${user()?esc(user().email):''}" placeholder="you@example.com">
  <label>Delivery address</label><input required id="oAddr" placeholder="Street, city, postcode">
  <label>Payment</label><select id="oPay"><option>Card</option><option>3 interest-free payments</option><option>6 interest-free payments</option><option>Bank transfer</option></select>
  <label>Card number</label><input id="oCard" inputmode="numeric" placeholder="4242 4242 4242 4242" maxlength="19">
  <div class="grid g2"><div><label>Expiry</label><input id="oExp" placeholder="MM/YY" maxlength="5"></div>
  <div><label>CVC</label><input id="oCvc" inputmode="numeric" placeholder="123" maxlength="4"></div></div>
  <button class="btn" style="width:100%;justify-content:center;margin-top:20px">Place Order · ${money(total)}</button>
  <p class="muted" style="text-align:center">🔒 Secure checkout · 60-day returns · Lifetime craftsmanship promise</p></form></div></div>`;
  $$('[data-inc]').forEach(b=>b.onclick=()=>{cart[+b.dataset.inc].qty++;saveCart();render()});
  $$('[data-dec]').forEach(b=>b.onclick=()=>{const c=cart[+b.dataset.dec];c.qty--;if(c.qty<1)cart.splice(+b.dataset.dec,1);saveCart();render()});
  $$('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);saveCart();render();toast('Removed from bag')});
  $('#promoForm').onsubmit=e=>{e.preventDefault();const code=$('#promoCode').value.trim().toUpperCase();const p=PROMOS[code];
   if(!p){toast('That code is not valid',1);return}
   if(p.min&&sub<p.min){toast(`${code} needs a subtotal of ${money(p.min)}`,1);return}
   promo=p;toast('✦ '+p.label);render()};
  $('#orderForm').onsubmit=e=>{e.preventDefault();
   if($('#oPay').value==='Card'&&$('#oCard').value.replace(/\s/g,'').length<15){toast('Please enter a valid card number',1);return}
   const orders=store.get('orders',[]);
   const id='AG-'+Math.floor(100000+Math.random()*900000);
   orders.unshift({id,date:new Date().toLocaleDateString(),items:cart.map(c=>({name:c.name,qty:c.qty})),total,status:'Preparing',gift:$('#giftWrap').checked});
   store.set('orders',orders);cart=[];store.set('gift',false);saveCart();
   $('#checkoutBody').innerHTML=`<div class="panel" style="text-align:center;padding:50px"><div style="font-size:3rem">✦</div>
   <h2>Thank you — order ${id} confirmed</h2>
   <p class="muted">A confirmation is on its way to ${esc($('#oEmail').value)}. Your piece is being prepared at the atelier; insured tracking follows when it ships.</p>
   <div class="row" style="justify-content:center"><a class="btn" href="dashboard.html">Track in My Account</a><a class="btn ghost" href="shop.html">Continue Shopping</a></div></div>`;
   toast('✦ Order '+id+' placed')}};
 render()}

/* ---------- router ---------- */
document.documentElement.dataset.theme=store.get('theme','light');
const PAGES={'index.html':[pageIndex,()=>{const f=$('#newsForm');if(f)f.onsubmit=e=>{e.preventDefault();toast('✦ Welcome to the Aurelia Circle — your 10% code is AURELIA10');f.reset()}}],
'shop.html':[pageShop,initShop],'product.html':[pageProduct,initProduct],'builder.html':[pageBuilder,initBuilder],
'services.html':[pageServices,initServices],'stores.html':[pageStores,null],'about.html':[pageAbout,null],
'faq.html':[pageFaq,null],'contact.html':[pageContact,initContact],'login.html':[pageLogin,initLogin],
'signup.html':[pageSignup,initSignup],'forgot.html':[pageForgot,initForgot],
'dashboard.html':[pageDashboard,initDashboard],'checkout.html':[pageCheckout,initCheckout]};
renderHeader();
const[renderPage,initPage]=PAGES[document.body.dataset.page]||PAGES['index.html'];
$('#app').innerHTML=renderPage();if(initPage)initPage();
