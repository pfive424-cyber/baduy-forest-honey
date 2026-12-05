const PRODUCTS = [
  { id:'r140', name:'Red Honey 140g', type:'Red', pkg:'Glass', weight:'140g', price:55000, notes:'Wild Duku & Durian Nectar', desc:'Naturally sweet wild forest honey in a burlap-capped glass jar. Compact daily size.' },
  { id:'b140', name:'Black Honey 140g', type:'Black', pkg:'Glass', weight:'140g', price:65000, notes:'Kiara & Mahogany Nectar', desc:'Rich, bitter-sweet dark forest honey in a rustic glass jar. Ideal for daily immunity.' },
  { id:'r280', name:'Red Honey 280g', type:'Red', pkg:'Glass', weight:'280g', price:95000, notes:'Wild Duku & Durian Nectar', desc:'Our signature smooth sweet honey in a hand-tied burlap glass jar.' },
  { id:'b280', name:'Black Honey 280g', type:'Black', pkg:'Glass', weight:'280g', price:110000, notes:'Kiara & Mahogany Nectar', desc:'Bestselling dark bitter forest honey for wellness and recovery.' },
  { id:'r460', name:'Red Honey 460g', type:'Red', pkg:'Glass', weight:'460g', price:145000, notes:'Wild Duku & Durian Nectar', desc:'Artisanal glass bottle wrapped in hand-woven natural jute netting.' },
  { id:'b460', name:'Black Honey 460g', type:'Black', pkg:'Glass', weight:'460g', price:165000, notes:'Kiara & Mahogany Nectar', desc:'Dark wild forest honey presented in a traditional woven-net glass bottle.' },
  { id:'r600', name:'Red Honey 600g', type:'Red', pkg:'PET', weight:'600g', price:160000, notes:'Wild Duku & Durian Nectar', desc:'Lightweight, travel-safe food-grade PET bottle for everyday family use.' },
  { id:'b600', name:'Black Honey 600g', type:'Black', pkg:'PET', weight:'600g', price:185000, notes:'Kiara & Mahogany Nectar', desc:'Everyday wellness size dark honey in a shatterproof food-grade PET bottle.' },
  { id:'r900', name:'Red Honey 900g', type:'Red', pkg:'Glass', weight:'900g', price:255000, notes:'Wild Duku & Durian Nectar', desc:'Large collector glass bottle dressed in woven natural cord netting.' },
  { id:'b900', name:'Black Honey 900g', type:'Black', pkg:'Glass', weight:'900g', price:285000, notes:'Kiara & Mahogany Nectar', desc:'Reserve 900g dark bitter honey in our signature woven-net glass bottle.' },
  { id:'r1300', name:'Red Honey 1300g', type:'Red', pkg:'PET', weight:'1300g', price:310000, notes:'Wild Duku & Durian Nectar', desc:'Best-value 1.3 kg family reserve bottle in sealed food-grade PET.' },
  { id:'b1300', name:'Black Honey 1300g', type:'Black', pkg:'PET', weight:'1300g', price:350000, notes:'Kiara & Mahogany Nectar', desc:'1.3 kg family wellness supply of pure bitter-sweet dark forest honey.' }
];

const HAMPERS = [
  { id:'h-single', name:'Single Classic Box', badge:'Gift Ready', price:145000, desc:'1× 280g Glass Jar (Red or Black), wooden honey dipper, satin ribbon hardbox & greeting card.' },
  { id:'h-duo', name:'Duo Harmony Box', badge:'Best Seller', price:255000, desc:'1× Red 280g + 1× Black 280g, wooden honey dipper, satin ribbon hardbox & greeting card.' },
  { id:'h-royal', name:'Royal Tea & Pastry Set', badge:'VIP Gift', price:485000, desc:'2× 280g Jars (Red & Black), 2 smokey glass tea cups, engraved honey jar & artisanal cookies.' }
];

const COURIERS = [
  { id:'gosend', name:'GoSend Instant / SameDay', eta:'2–6 Hours', fee:22000 },
  { id:'jnt', name:'J&T Express', eta:'1–3 Business Days', fee:14000 },
  { id:'jne', name:'JNE Regular / YES', eta:'1–2 Business Days', fee:16000 },
  { id:'spx', name:'Shopee Xpress (SPX)', eta:'2–3 Business Days', fee:12000 }
];

const state = {
  tab: 'shop',
  filter: 'all',
  cart: [],
  membership: JSON.parse(localStorage.getItem('bf_member') || 'null'),
  recycleCount: 0,
  courier: COURIERS[1],
  payment: 'GoPay',
  user: JSON.parse(localStorage.getItem('bf_user') || 'null'),
  orders: JSON.parse(localStorage.getItem('bf_orders') || '[]'),
  otpSent: false
};

const $ = (id) => document.getElementById(id);
const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const mPrice = (p) => state.membership ? p * (1 - state.membership.discount) : p;
const GIFT_SVG = '<svg class="w-5 h-5 text-sanctuary-sage" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 12v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8m16 0H4m16 0V9a1 1 0 00-1-1H5a1 1 0 00-1 1v3m8-4v14m0-14H8.5a2.5 2.5 0 110-5C11 3 12 8 12 8zm0 0h3.5a2.5 2.5 0 100-5C13 3 12 8 12 8z"/></svg>';

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window._tt);
  window._tt = setTimeout(() => t.classList.add('hidden'), 2200);
}

function switchTab(tab) {
  state.tab = tab;
  ['shop','hampers','club','account'].forEach(t => {
    $('tab-' + t).classList.toggle('hidden', t !== tab);
  });
  document.querySelectorAll('.nav-btn').forEach(b => {
    const on = b.dataset.tab === tab;
    b.classList.toggle('text-sanctuary-sage', on);
    b.classList.toggle('font-bold', on);
    b.classList.toggle('text-sanctuary-muted', !on);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderProducts() {
  const q = ($('searchInput')?.value || '').trim().toLowerCase();
  const list = PRODUCTS.filter(p => {
    const catOk = state.filter === 'all' || p.pkg === state.filter || p.type === state.filter;
    const qOk = !q || p.name.toLowerCase().includes(q) || p.pkg.toLowerCase().includes(q) || p.type.toLowerCase().includes(q);
    return catOk && qOk;
  });
  $('productGrid').innerHTML = list.length === 0
    ? '<div class="col-span-2 text-center py-10 text-xs text-sanctuary-muted">No honey matches your search.</div>'
    : list.map(p => `
      <div class="bg-white border border-sanctuary-border rounded-2xl p-2.5 flex flex-col justify-between soft-shadow">
        <div onclick="openProductModal('${p.id}')" class="cursor-pointer">
          <div class="relative rounded-xl overflow-hidden bg-[#1D1F1E] aspect-square mb-2.5">
            <img src="./${p.id}.jpg" alt="${p.name}" loading="lazy" class="w-full h-full object-cover" />
            <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold backdrop-blur-sm ${p.type==='Black' ? 'bg-sanctuary-sage/90 text-white' : 'bg-sanctuary-clay/90 text-white'}">${p.type}</span>
            <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-semibold bg-black/55 text-white backdrop-blur-sm">${p.pkg}</span>
          </div>
          <h3 class="font-serif text-base font-bold text-sanctuary-charcoal leading-tight px-0.5">${p.name}</h3>
          <p class="text-[10px] text-sanctuary-muted mt-0.5 truncate px-0.5">${p.notes}</p>
        </div>
        <div class="mt-2.5 pt-2 border-t border-sanctuary-border flex items-end justify-between gap-1 px-0.5">
          <div>
            ${state.membership ? `<span class="text-[9px] text-sanctuary-muted line-through block">${rp(p.price)}</span>` : ''}
            <span class="text-xs font-bold text-sanctuary-sage">${rp(mPrice(p.price))}</span>
          </div>
          <button onclick="addToCart('${p.id}','${p.name}',${p.price})" class="w-8 h-8 rounded-xl bg-sanctuary-sage text-white text-sm font-bold flex items-center justify-center active:scale-95 transition">+</button>
        </div>
      </div>`).join('');
}

function renderHampers() {
  $('hamperGrid').innerHTML = HAMPERS.map(h => `
    <div class="bg-white border border-sanctuary-border rounded-2xl p-4 flex flex-col justify-between soft-shadow">
      <div>
        <div class="flex items-center justify-between mb-2.5">
          <span class="px-2.5 py-0.5 rounded-full bg-sanctuary-sageLight text-sanctuary-sage text-[10px] font-bold">${h.badge}</span>
          <span class="w-9 h-9 rounded-xl bg-sanctuary-bg border border-sanctuary-border flex items-center justify-center">${GIFT_SVG}</span>
        </div>
        <h3 class="font-serif text-xl font-bold text-sanctuary-charcoal">${h.name}</h3>
        <p class="text-xs text-sanctuary-muted mt-1 leading-relaxed">${h.desc}</p>
      </div>
      <div class="mt-4 pt-3 border-t border-sanctuary-border flex items-center justify-between">
        <div>
          ${state.membership ? `<span class="text-[10px] text-sanctuary-muted line-through block">${rp(h.price)}</span>` : ''}
          <span class="text-sm font-bold text-sanctuary-sage">${rp(mPrice(h.price))}</span>
        </div>
        <button onclick="addToCart('${h.id}','${h.name}',${h.price})" class="px-4 py-2 rounded-xl bg-sanctuary-sage text-white text-xs font-semibold active:scale-95 transition">Add to Bag</button>
      </div>
    </div>`).join('');
}

function filterProducts(cat) {
  state.filter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => {
    const on = b.dataset.filter === cat;
    b.className = on
      ? 'filter-btn shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sanctuary-sage text-white'
      : 'filter-btn shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white text-sanctuary-muted border border-sanctuary-border';
  });
  renderProducts();
}

function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  $('productModalBody').innerHTML = `
    <div class="rounded-2xl overflow-hidden bg-[#1D1F1E] mb-4 flex items-center justify-center">
      <img src="./${p.id}.jpg" alt="${p.name}" class="w-full max-h-72 object-contain" />
    </div>
    <div class="flex items-center gap-2">
      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${p.type==='Black' ? 'bg-sanctuary-sageLight text-sanctuary-sage' : 'bg-[#F9EBE8] text-sanctuary-clay'}">${p.type} Honey</span>
      <span class="text-xs text-sanctuary-muted">${p.pkg} • ${p.weight}</span>
    </div>
    <h3 class="font-serif text-2xl font-bold text-sanctuary-charcoal mt-2">${p.name}</h3>
    <p class="text-xs text-sanctuary-sage font-semibold mt-0.5">${p.notes}</p>
    <p class="text-xs text-sanctuary-muted mt-2 leading-relaxed">${p.desc}</p>
    <div class="mt-5 pt-4 border-t border-sanctuary-border flex items-center justify-between">
      <div>
        ${state.membership ? `<span class="text-xs text-sanctuary-muted line-through block">${rp(p.price)}</span>` : ''}
        <span class="text-xl font-bold text-sanctuary-sage">${rp(mPrice(p.price))}</span>
      </div>
      <button onclick="addToCart('${p.id}','${p.name}',${p.price});closeProductModal()" class="px-6 py-3 rounded-xl bg-sanctuary-sage text-white text-xs font-bold">Add to Bag</button>
    </div>`;
  $('productModal').classList.remove('hidden');
}
function closeProductModal() { $('productModal').classList.add('hidden'); }

function addToCart(id, name, price) {
  const ex = state.cart.find(c => c.id === id);
  ex ? ex.qty++ : state.cart.push({ id, name, price, qty: 1 });
  updateCartUI();
  showToast('Added ' + name);
}

function addCustomHamper() {
  const j1 = $('customJar1').value, j2 = $('customJar2').value, note = $('customNote').value.trim();
  addToCart('custom-' + Date.now(), `Custom Duo (${j1} + ${j2})${note ? ' • "' + note + '"' : ''}`, 265000);
  $('customNote').value = '';
}

function changeQty(i, d) {
  state.cart[i].qty += d;
  if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
  updateCartUI();
}

function syncMembershipUI() {
  const chip = $('activeMemberChip');
  const status = $('clubStatusCard');
  if (state.membership) {
    const pct = Math.round(state.membership.discount * 100);
    chip.textContent = `${state.membership.name} • ${pct}% OFF`;
    chip.classList.remove('hidden');
    status.innerHTML = `<div class="flex items-center justify-between gap-2"><div><span class="text-[10px] uppercase tracking-wider text-sanctuary-sage font-bold">Active Plan</span><strong class="block text-sm text-sanctuary-charcoal">${state.membership.name} (${pct}% OFF${state.membership.freeShipping ? ' + Free Delivery' : ''})</strong></div><button onclick="clearMembership()" class="text-xs text-sanctuary-clay font-semibold underline shrink-0">Disable</button></div>`;
    $('cartMemberLabel').textContent = `${state.membership.name} (${pct}% OFF)`;
  } else {
    chip.classList.add('hidden');
    status.innerHTML = `<span class="text-xs text-sanctuary-muted">No active membership plan. Choose a tier below to unlock instant storewide savings.</span>`;
    $('cartMemberLabel').textContent = 'Standard Guest';
  }
}

function setMembership(name, discount, freeShipping) {
  state.membership = { name, discount, freeShipping };
  localStorage.setItem('bf_member', JSON.stringify(state.membership));
  syncMembershipUI(); renderProducts(); renderHampers(); renderCouriers(); updateCartUI();
  showToast(name + ' activated');
}

function clearMembership() {
  state.membership = null;
  localStorage.removeItem('bf_member');
  syncMembershipUI(); renderProducts(); renderHampers(); renderCouriers(); updateCartUI();
  showToast('Membership disabled');
}

function updateRecycle(d) {
  state.recycleCount = Math.max(0, state.recycleCount + d);
  $('recycleCount').textContent = state.recycleCount;
  $('recycleSaved').textContent = 'Refill Credit: ' + rp(state.recycleCount * 10000);
  updateCartUI();
}

function renderCouriers() {
  const free = state.membership && state.membership.freeShipping;
  $('courierList').innerHTML = COURIERS.map(c => `
    <button onclick="selectCourier('${c.id}')" class="w-full text-left px-3 py-2.5 rounded-xl border ${state.courier.id===c.id ? 'border-sanctuary-sage bg-sanctuary-sageLight' : 'border-sanctuary-border bg-sanctuary-bg'} flex items-center justify-between text-xs">
      <div><strong class="text-sanctuary-charcoal block">${c.name}</strong><span class="text-[10px] text-sanctuary-muted">${c.eta}</span></div>
      <span class="font-bold ${free ? 'text-emerald-700' : 'text-sanctuary-sage'}">${free ? 'FREE' : rp(c.fee)}</span>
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

function copyVA() { navigator.clipboard?.writeText('880100294851200'); showToast('Virtual Account copied'); }

function updateCartUI() {
  const qty = state.cart.reduce((s, i) => s + i.qty, 0);
  $('cartCount').textContent = qty;
  $('cartItems').innerHTML = state.cart.length === 0
    ? '<div class="bg-white border border-sanctuary-border rounded-2xl p-6 text-center text-xs text-sanctuary-muted">Your bag is empty.</div>'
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
  $('sumShipping').textContent = ship === 0 && state.cart.length > 0 ? 'FREE' : rp(ship);
  $('sumTotal').textContent = rp(total);
}

function toggleCart() {
  $('cartDrawer').classList.toggle('hidden');
  if (state.user) {
    if (!$('chkName').value) $('chkName').value = state.user.name || '';
    if (!$('chkPhone').value) $('chkPhone').value = state.user.contact || '';
  }
}

function syncAccountUI() {
  if (state.user) {
    $('accSignedOut').classList.add('hidden');
    $('accSignedIn').classList.remove('hidden');
    $('accName').textContent = state.user.name;
    $('accContact').textContent = `${state.user.provider} • ${state.user.contact}`;
  } else {
    $('accSignedOut').classList.remove('hidden');
    $('accSignedIn').classList.add('hidden');
  }
  renderOrders();
}

function renderOrders() {
  $('orderHistoryList').innerHTML = state.orders.length === 0
    ? '<p class="text-xs text-sanctuary-muted text-center py-4">No orders yet.</p>'
    : state.orders.map((o, idx) => `
      <button onclick="openReceipt(state.orders[${idx}], false)" class="w-full text-left p-3 rounded-xl bg-sanctuary-bg hover:bg-sanctuary-linen/70 border border-sanctuary-border text-xs space-y-1 transition">
        <div class="flex justify-between font-bold"><span>${o.id}</span><span class="text-sanctuary-sage">${o.total}</span></div>
        <p class="text-[11px] text-sanctuary-muted line-clamp-2">${o.items}</p>
        <div class="flex justify-between text-[10px] text-sanctuary-muted"><span>${o.courier} • ${o.payment}</span><span class="text-emerald-700 font-semibold">${o.status} →</span></div>
      </button>`).join('');
}

function signInGoogle() {
  state.user = { name:'Google Member', contact:'member@gmail.com', provider:'Google Sign-In' };
  localStorage.setItem('bf_user', JSON.stringify(state.user));
  syncAccountUI(); showToast('Signed in with Google');
}

function handlePhoneAuth() {
  const name = $('loginName').value.trim() || 'Baduy Member';
  const phone = $('loginPhone').value.trim();
  if (!phone) return showToast('Enter your phone number');
  if (!state.otpSent) {
    state.otpSent = true;
    $('otpBox').classList.remove('hidden');
    $('phoneAuthBtn').textContent = 'Verify OTP & Sign In';
    showToast('Demo OTP sent: 1234');
  } else {
    if ($('otpInput').value.trim() !== '1234') return showToast('Use demo OTP: 1234');
    state.user = { name, contact:'+62' + phone.replace(/^0/, ''), provider:'Phone OTP' };
    localStorage.setItem('bf_user', JSON.stringify(state.user));
    state.otpSent = false;
    $('otpBox').classList.add('hidden');
    $('phoneAuthBtn').textContent = 'Send OTP Code';
    syncAccountUI(); showToast('Signed in with phone');
  }
}

function signOutUser() {
  state.user = null;
  localStorage.removeItem('bf_user');
  syncAccountUI(); showToast('Signed out');
}

function openReceipt(o, isNew) {
  $('recBadge').textContent = isNew ? 'Order Confirmed' : o.status;
  $('recTitle').textContent = isNew ? 'Thank You' : 'Digital Receipt';
  $('recCode').textContent = `Order #${o.id}${o.date ? ' • ' + o.date : ''}`;
  const lines = o.lines
    ? o.lines.map(l => `<div class="flex justify-between gap-2"><span>${l.name} × ${l.qty}</span><span class="shrink-0">${l.total}</span></div>`).join('')
    : `<p class="text-sanctuary-muted">${o.items}</p>`;
  $('recBody').innerHTML = `
    <div class="p-3 rounded-xl bg-sanctuary-bg border border-sanctuary-border space-y-1">
      ${o.name ? `<p><strong>Recipient:</strong> ${o.name} (${o.phone || '-'})</p>` : ''}
      ${o.address ? `<p><strong>Address:</strong> ${o.address}</p>` : ''}
      <p><strong>Delivery:</strong> ${o.courier}</p>
      <p><strong>Payment:</strong> ${o.payment}</p>
    </div>
    <div class="space-y-1.5 pt-1">
      ${lines}
      <div class="flex justify-between font-bold text-sm text-sanctuary-sage pt-2 border-t border-sanctuary-border"><span>Total Paid</span><span>${o.total}</span></div>
    </div>`;
  $('recCloseBtn').textContent = isNew ? 'View in My Orders' : 'Close Receipt';
  $('recCloseBtn').onclick = () => {
    $('receiptModal').classList.add('hidden');
    if (isNew) switchTab('account');
  };
  $('receiptModal').classList.remove('hidden');
}

function placeOrder() {
  if (state.cart.length === 0) return showToast('Your bag is empty');
  const name = $('chkName').value.trim() || (state.user ? state.user.name : 'Customer');
  const phone = $('chkPhone').value.trim() || '-';
  const address = $('chkAddress').value.trim() || 'Address on file';
  const id = 'BF-' + Math.floor(100000 + Math.random() * 900000);
  const totalTxt = $('sumTotal').textContent;
  const date = new Date().toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
  const order = {
    id, date, name, phone, address,
    total: totalTxt,
    items: state.cart.map(i => `${i.name} ×${i.qty}`).join(', '),
    lines: state.cart.map(i => ({ name: i.name, qty: i.qty, total: rp(mPrice(i.price) * i.qty) })),
    courier: state.courier.name,
    payment: state.payment,
    status: 'Processing'
  };

state.orders.unshift(order);
  localStorage.setItem('bf_orders', JSON.stringify(state.orders));
  state.cart = [];
  updateCartUI(); renderOrders();
  $('cartDrawer').classList.add('hidden');
  openReceipt(order, true);
}

document.addEventListener('DOMContentLoaded', () => {
  syncMembershipUI(); syncAccountUI(); renderProducts(); renderHampers(); renderCouriers(); updateCartUI();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
});
