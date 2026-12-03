const PRODUCTS = [
  { id:'r140', name:'Red Small 140g', type:'Red', pkg:'Kaca', style:'jar', weight:'140g', price:55000, pirt:'1073273011116-27', desc:'Jar kaca tutup kain goni & tali rami. Manis alami nektar bunga duku & durian.' },
  { id:'b140', name:'Black Small 140g', type:'Black', pkg:'Kaca', style:'jar', weight:'140g', price:65000, pirt:'1073273011116-27', desc:'Jar kaca kain goni berisi madu hitam pahit murni nektar bunga kiara & mahoni.' },
  { id:'r280', name:'Red Small 280g', type:'Red', pkg:'Kaca', style:'jar', weight:'280g', price:95000, pirt:'1073273011116-27', desc:'Ukuran terlaris untuk konsumsi harian & hampers. Jar kaca balutan kain goni.' },
  { id:'b280', name:'Black Small 280g', type:'Black', pkg:'Kaca', style:'jar', weight:'280g', price:110000, pirt:'1073273011116-27', desc:'Madu hitam pahit favorit untuk imunitas & pemulihan dalam jar kaca goni.' },
  { id:'r460', name:'Red Medium 460g', type:'Red', pkg:'Kaca', style:'rattan', weight:'460g', price:145000, pirt:'1073273011116-27', desc:'Botol kaca berbalut jaring anyaman tali rami tradisional & gantungan batok kelapa.' },
  { id:'b460', name:'Black Medium 460g', type:'Black', pkg:'Kaca', style:'rattan', weight:'460g', price:165000, pirt:'1073273011116-27', desc:'Madu hitam pahit hutan liar dalam botol kaca berjaring rotan/rami buatan tangan.' },
  { id:'r600', name:'Red Medium 600g', type:'Red', pkg:'Plastik', style:'pet', weight:'600g', price:160000, pirt:'2073273021116-27', desc:'Botol PET food-grade ringan & aman dikirim ke luar kota. Ekonomis untuk keluarga.' },
  { id:'b600', name:'Black Medium 600g', type:'Black', pkg:'Plastik', style:'pet', weight:'600g', price:185000, pirt:'2073273021116-27', desc:'Madu hitam pahit murni kemasan botol PET food-grade untuk stok kesehatan.' },
  { id:'r900', name:'Red Large 900g', type:'Red', pkg:'Kaca', style:'rattan', weight:'900g', price:255000, pirt:'1073273011116-27', desc:'Botol kaca besar 900g berbalut anyaman tali rami khas Baduy. Elegan untuk hadiah.' },
  { id:'b900', name:'Black Large 900g', type:'Black', pkg:'Kaca', style:'rattan', weight:'900g', price:285000, pirt:'1073273011116-27', desc:'Edisi kolektor madu hitam pahit 900g dalam botol kaca jaring rotan/rami premium.' },
  { id:'r1300', name:'Red Large 1300g', type:'Red', pkg:'Plastik', style:'pet', weight:'1300g', price:310000, pirt:'2073273021116-27', desc:'Ukuran keluarga paling hemat (1,3 kg) dalam botol PET food-grade bersegel rapat.' },
  { id:'b1300', name:'Black Large 1300g', type:'Black', pkg:'Plastik', style:'pet', weight:'1300g', price:350000, pirt:'2073273021116-27', desc:'Stok terapi keluarga 1,3 kg madu hitam pahit hutan Baduy 100% murni.' }
];

const HAMPERS = [
  { id:'h-single', name:'Single Classic Box (280g)', badge:'Gift Ready', price:145000, desc:'1 Jar Kaca 280g (Red/Black), 1 Wooden Honey Dipper, hardbox pita satin emas & kartu ucapan.' },
  { id:'h-duo', name:'Duo Harmoni Box (2x 280g)', badge:'Best Seller', price:255000, desc:'1 Red Small 280g + 1 Black Small 280g, Wooden Honey Dipper, kartu ucapan & hardbox pita satin.' },
  { id:'h-royal', name:'Royal Tea & Pastry Set', badge:'VIP Corporate', price:485000, desc:'2 Jar 280g (Red & Black), 2 Cangkir Smokey Glass, Jar Kaca Berukir, Nastar & Kastengels premium.' }
];

const COURIERS = [
  { id:'gosend', name:'GoSend Instant / SameDay', eta:'2–6 Jam (Bandung)', fee:22000 },
  { id:'jnt', name:'J&T Express Reguler', eta:'1–3 Hari Kerja', fee:14000 },
  { id:'jne', name:'JNE Reguler / YES', eta:'1–2 Hari Kerja', fee:16000 },
  { id:'spx', name:'Shopee Xpress (SPX)', eta:'2–3 Hari Kerja', fee:12000 }
];

const state = {
  filter:'all', cart:[], membership:null, recycleCount:0,
  courier:COURIERS[1], payment:'GoPay (QRIS)',
  user:JSON.parse(localStorage.getItem('baduyUser') || 'null'), otpSent:false
};

const $ = (id) => document.getElementById(id);
const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const mPrice = (p) => state.membership ? p * (1 - state.membership.discount) : p;

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window._tt);
  window._tt = setTimeout(() => t.classList.add('hidden'), 2400);
}

function bottleSVG(style, type) {
  const blk = type === 'Black';
  const fill = blk ? '#231710' : '#A63A14', hi = blk ? '#4A3122' : '#D96B27';
  const lbl = blk ? '#1F1E1C' : '#F4F2ED', txt = blk ? '#F5B041' : '#B91C1C', title = blk ? '#FAF6F0' : '#262927';
  if (style === 'jar') return `<svg viewBox="0 0 120 130" class="w-24 h-24 mx-auto"><rect x="28" y="42" width="64" height="72" rx="14" fill="${fill}" stroke="#2A4032" stroke-width="2"/><rect x="34" y="48" width="12" height="58" rx="6" fill="${hi}" opacity=".35"/><path d="M24 44Q60 36 96 44L92 22Q60 16 28 22Z" fill="#C9A87C" stroke="#8C6D46" stroke-width="1.5"/><path d="M26 37Q60 43 94 37" fill="none" stroke="#7A5B36" stroke-width="2.5"/><rect x="33" y="62" width="54" height="34" rx="6" fill="${lbl}" stroke="#D99B52"/><text x="60" y="76" text-anchor="middle" font-size="7" font-weight="bold" fill="${title}">Baduy Forest</text><text x="60" y="88" text-anchor="middle" font-size="7" font-weight="bold" fill="${txt}">${type.toUpperCase()}</text></svg>`;
  if (style === 'rattan') return `<svg viewBox="0 0 120 130" class="w-24 h-24 mx-auto"><rect x="49" y="10" width="22" height="14" rx="3" fill="${blk ? '#1F1E1C' : '#EAE6DF'}" stroke="#2A4032" stroke-width="1.5"/><path d="M48 24H72L80 46V116Q80 122 72 122H48Q40 122 40 116V46Z" fill="${fill}" stroke="#2A4032" stroke-width="2"/><rect x="42" y="54" width="36" height="44" rx="4" fill="${lbl}" stroke="#D99B52"/><text x="60" y="73" text-anchor="middle" font-size="6.5" font-weight="bold" fill="${title}">Baduy</text><text x="60" y="85" text-anchor="middle" font-size="6.5" font-weight="bold" fill="${txt}">${type.toUpperCase()}</text><path d="M40 50L80 85M40 80L80 115M80 50L40 85M80 80L40 115M46 28H74M46 33H74" stroke="#C8A270" stroke-width="2" opacity=".9"/></svg>`;
  return `<svg viewBox="0 0 120 130" class="w-24 h-24 mx-auto"><rect x="46" y="12" width="28" height="12" rx="3" fill="${blk ? '#1F1E1C' : '#EAE6DF'}" stroke="#2A4032" stroke-width="1.5"/><path d="M46 24H74L86 44V114Q86 122 76 122H44Q34 122 34 114V44Z" fill="${fill}" stroke="#2A4032" stroke-width="2"/><rect x="36" y="48" width="48" height="52" rx="4" fill="${lbl}" stroke="#D99B52"/><text x="60" y="70" text-anchor="middle" font-size="7" font-weight="bold" fill="${title}">Baduy Forest</text><text x="60" y="84" text-anchor="middle" font-size="7" font-weight="bold" fill="${txt}">${type.toUpperCase()} PET</text></svg>`;
}

function renderProducts() {
  const list = PRODUCTS.filter(p => state.filter === 'all' || p.pkg === state.filter || p.type === state.filter);
  $('productGrid').innerHTML = list.map(p => `
    <div class="bg-white border border-sanctuary-border rounded-2xl p-4 flex flex-col justify-between soft-shadow">
      <div>
        <div class="flex items-center justify-between gap-1 mb-2">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${p.type==='Black' ? 'bg-sanctuary-sageLight text-sanctuary-sage' : 'bg-[#F9EBE8] text-sanctuary-clay'}">${p.type} Honey</span>
          <span class="text-[10px] text-sanctuary-muted">${p.pkg} • ${p.weight}</span>
        </div>
        <div onclick="openProductModal('${p.id}')" class="bg-sanctuary-bg rounded-xl py-3 mb-3 cursor-pointer">${bottleSVG(p.style, p.type)}</div>
        <h3 class="font-serif text-xl font-bold text-sanctuary-charcoal leading-tight">${p.name}</h3>
        <p class="text-[11px] text-sanctuary-muted mt-1">${p.desc}</p>
      </div>
      <div class="mt-4 pt-3 border-t border-sanctuary-border flex items-end justify-between gap-2">
        <div>${state.membership ? `<span class="text-[10px] text-sanctuary-muted line-through block">${rp(p.price)}</span>` : ''}<span class="text-base font-bold text-sanctuary-sage">${rp(mPrice(p.price))}</span></div>
        <button onclick="addToCart('${p.id}','${p.name}',${p.price})" class="px-3.5 py-2 rounded-xl bg-sanctuary-sage text-white text-xs font-semibold">+ Keranjang</button>
      </div>
    </div>`).join('');
}

function renderHampers() {
  $('hamperGrid').innerHTML = HAMPERS.map(h => `
    <div class="bg-white border border-sanctuary-border rounded-2xl p-5 flex flex-col justify-between soft-shadow">
      <div>
        <span class="inline-block px-2.5 py-0.5 rounded-full bg-sanctuary-sageLight text-sanctuary-sage text-[10px] font-bold mb-3">${h.badge}</span>
        <div class="bg-sanctuary-bg border border-sanctuary-border rounded-xl p-4 mb-3 text-center"><span class="text-3xl">🎁</span><p class="text-[10px] uppercase tracking-widest text-sanctuary-clay font-bold mt-1">Hardbox Pita Satin</p></div>
        <h3 class="font-serif text-2xl font-bold text-sanctuary-charcoal">${h.name}</h3>
        <p class="text-xs text-sanctuary-muted mt-1.5 leading-relaxed">${h.desc}</p>
      </div>
      <div class="mt-4 pt-3 border-t border-sanctuary-border flex items-center justify-between">
        <div>${state.membership ? `<span class="text-[10px] text-sanctuary-muted line-through block">${rp(h.price)}</span>` : ''}<span class="text-base font-bold text-sanctuary-sage">${rp(mPrice(h.price))}</span></div>
        <button onclick="addToCart('${h.id}','${h.name}',${h.price})" class="px-4 py-2 rounded-xl bg-sanctuary-sage text-white text-xs font-semibold">+ Pilih</button>
      </div>
    </div>`).join('');
}

function filterProducts(cat) {
  state.filter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => {
    const on = b.dataset.filter === cat;
    b.className = on ? 'filter-btn shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold bg-sanctuary-sage text-white' : 'filter-btn shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-sanctuary-muted border border-sanctuary-border';
  });
  renderProducts();
}

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  $('productModalContent').innerHTML = `
    <div class="bg-sanctuary-bg rounded-xl py-4 mb-3">${bottleSVG(p.style, p.type)}</div>
    <span class="text-[11px] font-bold uppercase text-sanctuary-clay">${p.type} Honey • ${p.pkg} (${p.weight})</span>
    <h3 class="font-serif text-3xl font-bold text-sanctuary-charcoal mt-1">${p.name}</h3>
    <p class="text-xs text-sanctuary-muted mt-2 leading-relaxed">${p.desc}</p>
    <div class="mt-3 p-3 rounded-xl bg-sanctuary-bg border border-sanctuary-border text-xs space-y-1 text-sanctuary-muted">
      <p><strong class="text-sanctuary-charcoal">P-IRT:</strong> ${p.pirt}</p>
      <p><strong class="text-sanctuary-charcoal">Halal:</strong> ID 32110001083581122</p>
      <p><strong class="text-sanctuary-charcoal">Anjuran:</strong> Dewasa 1 sdm (2x/hari) • Anak 1 sdm (1x/hari)</p>
    </div>
    <div class="mt-4 flex items-center justify-between">
      <span class="text-xl font-bold text-sanctuary-sage">${rp(mPrice(p.price))}</span>
      <button onclick="addToCart('${p.id}','${p.name}',${p.price});closeProductModal()" class="px-5 py-2.5 rounded-xl bg-sanctuary-sage text-white text-xs font-bold">+ Tambah</button>
    </div>`;
  $('productModal').classList.remove('hidden');
}
function closeProductModal() { $('productModal').classList.add('hidden'); }

function addToCart(id, name, price) {
  const ex = state.cart.find(c => c.id === id);
  ex ? ex.qty++ : state.cart.push({ id, name, price, qty:1 });
  updateCartUI();
  showToast(name + ' masuk keranjang');
}

function addCustomHamper() {
  const j1 = $('customJar1').value, j2 = $('customJar2').value, note = $('customNote').value.trim();
  addToCart('custom-' + Date.now(), `Custom Box (${j1} + ${j2})${note ? ' • Kartu: ' + note : ''}`, 265000);
  $('customNote').value = '';
}

function changeQty(i, d) {
  state.cart[i].qty += d;
  if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
  updateCartUI();
}

function setMembership(name, discount, freeShipping) {
  state.membership = { name, discount, freeShipping };
  $('memberBanner').classList.remove('hidden');
  $('memberBannerText').textContent = `🌿 Member: ${name} (Diskon ${Math.round(discount*100)}%${freeShipping ? ' + Gratis Ongkir' : ''})`;
  $('cartMemberLabel').textContent = `Member: ${name} (${Math.round(discount*100)}% OFF)`;
  renderProducts(); renderHampers(); renderCouriers(); updateCartUI();
  showToast(`Membership ${name} aktif!`);
}

function clearMembership() {
  state.membership = null;
  $('memberBanner').classList.add('hidden');
  $('cartMemberLabel').textContent = 'Status: Regular Guest';
  renderProducts(); renderHampers(); renderCouriers(); updateCartUI();
}

function updateRecycle(d) {
  state.recycleCount = Math.max(0, state.recycleCount + d);
  $('recycleCount').textContent = state.recycleCount;
  $('recycleSaved').textContent = 'Potongan Refill: ' + rp(state.recycleCount * 10000);
  updateCartUI();
}

function renderCouriers() {
  const free = state.membership && state.membership.freeShipping;
  $('courierOptions').innerHTML = COURIERS.map(c => `
    <button onclick="selectCourier('${c.id}')" class="w-full text-left px-3 py-2.5 rounded-xl border ${state.courier.id===c.id ? 'border-sanctuary-sage bg-sanctuary-sageLight' : 'border-sanctuary-border bg-sanctuary-bg'} flex items-center justify-between text-xs">
      <div><strong class="text-sanctuary-charcoal block">${c.name}</strong><span class="text-[10px] text-sanctuary-muted">${c.eta}</span></div>
      <span class="font-bold ${free ? 'text-emerald-700' : 'text-sanctuary-sage'}">${free ? 'GRATIS' : rp(c.fee)}</span>
    </button>`).join('');
}
function selectCourier(id) { state.courier = COURIERS.find(c => c.id === id) || COURIERS[0]; renderCouriers(); updateCartUI(); }

function switchPayTab(tab) {
  ['ewallet','debit','bank'].forEach(t => $('payTab-' + t).classList.toggle('hidden', t !== tab));
  document.querySelectorAll('.pay-tab').forEach(b => {
    const on = b.dataset.tab === tab;
    b.className = on ? 'pay-tab flex-1 py-2 rounded-lg text-[11px] font-semibold bg-sanctuary-sage text-white' : 'pay-tab flex-1 py-2 rounded-lg text-[11px] font-semibold bg-sanctuary-linen text-sanctuary-muted';
  });
}

function selectPayment(method) {
  state.payment = method;
  $('selectedPayLabel').textContent = method;
  document.querySelectorAll('.pay-opt').forEach(b => {
    const on = b.dataset.pay === method;
    b.classList.toggle('border-sanctuary-sage', on);
    b.classList.toggle('bg-sanctuary-sageLight', on);
    b.classList.toggle('text-sanctuary-sage', on);
  });
}

function copyVA() { navigator.clipboard?.writeText('8801081321615334'); showToast('Nomor VA disalin!'); }

function updateCartUI() {
  const qty = state.cart.reduce((s, i) => s + i.qty, 0);
  $('cartCount').textContent = qty;
  $('mobileCartBadge').textContent = qty;
  $('cartItemsContainer').innerHTML = state.cart.length === 0
    ? '<div class="bg-white border border-sanctuary-border rounded-2xl p-5 text-center text-xs text-sanctuary-muted">Keranjang kosong. Pilih madu di katalog.</div>'
    : state.cart.map((it, i) => `
      <div class="bg-white border border-sanctuary-border rounded-xl p-3 flex items-center justify-between gap-2 text-xs">
        <div class="min-w-0"><strong class="text-sanctuary-charcoal block truncate">${it.name}</strong><span class="text-sanctuary-sage font-semibold">${rp(mPrice(it.price))}</span></div>
        <div class="flex items-center gap-2 shrink-0">
          <button onclick="changeQty(${i},-1)" class="w-7 h-7 rounded-lg bg-sanctuary-linen font-bold">−</button>
          <span class="font-bold w-4 text-center">${it.qty}</span>
          <button onclick="changeQty(${i},1)" class="w-7 h-7 rounded-lg bg-sanctuary-linen font-bold">+</button>
        </div>
      </div>`).join('');

  const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const disc = state.membership ? sub * state.membership.discount : 0;
  const rec = Math.min(sub - disc, state.recycleCount * 10000);
  const ship = state.cart.length === 0 ? 0 : (state.membership && state.membership.freeShipping ? 0 : state.courier.fee);
  const total = Math.max(0, sub - disc - rec + ship);

  $('sumSubtotal').textContent = rp(sub);
  $('rowDiscount').classList.toggle('hidden', disc === 0);
  $('sumDiscount').textContent = '-' + rp(disc);
  $('rowRecycle').classList.toggle('hidden', rec === 0);
  $('sumRecycle').textContent = '-' + rp(rec);
  $('sumShipping').textContent = ship === 0 && state.cart.length > 0 ? 'GRATIS' : rp(ship);
  $('sumTotal').textContent = rp(total);
}

function toggleCart() {
  $('cartDrawer').classList.toggle('hidden');
  if (state.user) {
    if (!$('chkName').value) $('chkName').value = state.user.name || '';
    if (!$('chkPhone').value) $('chkPhone').value = state.user.contact || '';
  }
}

function syncAuthUI() {
  if (state.user) {
    $('authBtnText').textContent = state.user.name.split(' ')[0];
    $('authSignedOutView').classList.add('hidden');
    $('authSignedInView').classList.remove('hidden');
    $('profileName').textContent = state.user.name;
    $('profileContact').textContent = `${state.user.provider} • ${state.user.contact}`;
  } else {
    $('authBtnText').textContent = 'Masuk';
    $('authSignedOutView').classList.remove('hidden');
    $('authSignedInView').classList.add('hidden');
  }
}
function openAuthModal() { syncAuthUI(); $('authModal').classList.remove('hidden'); }
function closeAuthModal() { $('authModal').classList.add('hidden'); }

function signInGoogle() {
  state.user = { name:'Member Google', contact:'pelanggan@gmail.com', provider:'Google Account' };
  localStorage.setItem('baduyUser', JSON.stringify(state.user));
  syncAuthUI(); closeAuthModal(); showToast('Masuk dengan Google berhasil');
}

function handlePhoneAuth() {
  const name = $('loginName').value.trim() || 'Pelanggan Baduy';
  const phone = $('loginPhone').value.trim();
  if (!phone) return showToast('Masukkan nomor HP Anda');
  if (!state.otpSent) {
    state.otpSent = true;
    $('otpBox').classList.remove('hidden');
    $('phoneAuthActionBtn').textContent = 'Verifikasi OTP & Masuk';
    showToast('Kode OTP demo: 1234');
  } else {
    if ($('otpInput').value.trim() !== '1234') return showToast('Kode OTP demo adalah 1234');
    state.user = { name, contact:'+62' + phone.replace(/^0/, ''), provider:'Nomor HP OTP' };
    localStorage.setItem('baduyUser', JSON.stringify(state.user));
    state.otpSent = false; syncAuthUI(); closeAuthModal(); showToast('Login Nomor HP berhasil');
  }
}

function signOutUser() { state.user = null; localStorage.removeItem('baduyUser'); syncAuthUI(); showToast('Berhasil keluar'); }

function placeOrder() {
  if (state.cart.length === 0) return showToast('Keranjang masih kosong');
  const name = $('chkName').value.trim() || (state.user ? state.user.name : 'Pelanggan');
  const phone = $('chkPhone').value.trim() || '-';
  const address = $('chkAddress').value.trim() || 'Bandung, Indonesia';
  const inv = 'BFH-' + Math.floor(100000 + Math.random() * 900000);
  const totalTxt = $('sumTotal').textContent;

  $('invCode').textContent = 'No. Pesanan: ' + inv;
  $('invDetails').innerHTML = `
    <div class="p-3 rounded-xl bg-sanctuary-bg border border-sanctuary-border space-y-1">
      <p><strong>Penerima:</strong> ${name} (${phone})</p>
      <p><strong>Alamat:</strong> ${address}</p>
      <p><strong>Kurir:</strong> ${state.courier.name}</p>
      <p><strong>Bayar:</strong> ${state.payment}</p>
      ${state.membership ? `<p><strong>Member:</strong> ${state.membership.name}</p>` : ''}
      ${state.recycleCount > 0 ? `<p><strong>Baduy Circle:</strong> ${state.recycleCount} botol kaca</p>` : ''}
    </div>
    <div class="space-y-1">
      ${state.cart.map(i => `<div class="flex justify-between"><span>${i.name} × ${i.qty}</span><span>${rp(mPrice(i.price)*i.qty)}</span></div>`).join('')}
      <div class="flex justify-between font-bold text-sm text-sanctuary-sage pt-2 border-t border-sanctuary-border"><span>Total</span><span>${totalTxt}</span></div>
    </div>`;

  const wa = encodeURIComponent(
    `Halo Baduy Forest Honey! 🍯\nKonfirmasi pesanan *${inv}*:\n\n` +
    state.cart.map(i => `- ${i.name} x${i.qty}`).join('\n') +
    `\n\nNama: ${name}\nHP: ${phone}\nAlamat: ${address}\nKurir: ${state.courier.name}\nBayar: ${state.payment}\n*Total: ${totalTxt}*`
  );
  $('invWaLink').href = 'https://wa.me/6281321615334?text=' + wa;
  $('cartDrawer').classList.add('hidden');
  $('invoiceModal').classList.remove('hidden');
}
function closeInvoiceModal() { $('invoiceModal').classList.add('hidden'); }

document.addEventListener('DOMContentLoaded', () => {
  syncAuthUI(); renderProducts(); renderHampers(); renderCouriers(); updateCartUI();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
});
