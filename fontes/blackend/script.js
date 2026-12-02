const menuItems = [
  {
    id: 'pizza-calabresa',
    name: 'Calabresa',
    description: 'Molho artesanal, mussarela, calabresa fatiada e cebola roxa.',
    price: 32.9,
    category: 'pizzas',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'pizza-mussarela',
    name: 'Mussarela',
    description: 'Mussarela premium, molho da casa e orégano especial.',
    price: 29.9,
    category: 'pizzas',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'pizza-frango',
    name: 'Frango com Catupiry',
    description: 'Frango desfiado, catupiry cremoso e borda dourada.',
    price: 37.9,
    category: 'pizzas',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'pizza-portuguesa',
    name: 'Portuguesa',
    description: 'Presunto, ovos, cebola, azeitonas, pimentão e mussarela.',
    price: 35.9,
    category: 'pizzas',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'combo-familia',
    name: 'Combo Família',
    description: '2 pizzas grandes + refrigerante 2L + borda recheada.',
    price: 79.9,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'combo-mega',
    name: 'Combo Mega',
    description: 'Pizza gigante + batata rústica + molho especial.',
    price: 92.9,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'borda-recheada',
    name: 'Borda Recheada',
    description: 'Creme de catupiry ou cheddar para deixar sua pizza ainda melhor.',
    price: 9.9,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1601924928892-dc2b1e587b5b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'batata-rustica',
    name: 'Batata Rústica',
    description: 'Crocante por fora, macia por dentro, com tempero da casa.',
    price: 15.9,
    category: 'sides',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'refrigerante',
    name: 'Refrigerante 2L',
    description: 'Escolha entre cola, guaraná ou laranja.',
    price: 12.9,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'suco-natural',
    name: 'Suco Natural',
    description: 'Feito na hora com frutas selecionadas.',
    price: 9.9,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1583073600538-f219abfb20bc?auto=format&fit=crop&w=1200&q=80'
  }
];

const categories = [
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'combos', label: 'Combos' },
  { id: 'sides', label: 'Adicionais' },
  { id: 'drinks', label: 'Bebidas' }
];

const state = {
  activeCategory: 'pizzas',
  cart: [],
  orders: [],
  mobileMenuOpen: false
};

const els = {};

const auth = {
  loggedIn: false,
  name: '',
};

function money(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

function icon(name) {
  const paths = {
    'cart': '<path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6l-2-3"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
    'user': '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/>',
    'menu': '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    'x': '<path d="M18 6 6 18"/><path d="M6 6l12 12"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'plus': '<path d="M12 5v14"/><path d="M5 12h14"/>',
    'minus': '<path d="M5 12h14"/>',
    'trash': '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/>'
  };

  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name] || ''}</svg>`;
}

function buildIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = icon(el.dataset.icon);
  });
}

function renderTabs() {
  els.categoryTabs.innerHTML = categories.map(cat => `
    <button class="tab ${state.activeCategory === cat.id ? 'is-active' : ''}" data-category="${cat.id}" type="button">
      ${cat.label}
    </button>
  `).join('');
}

function renderMenu() {
  const filtered = menuItems.filter(item => item.category === state.activeCategory);
  els.menuGrid.innerHTML = filtered.map(item => {
    return `
    <article class="menu-card">
      <div class="menu-card__image-wrap">
        <img class="menu-card__image" src="${item.image}" alt="${item.name}"
          onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80';" />
      </div>
      <div class="menu-card__content">
        <div class="menu-card__top">
          <h3>${item.name}</h3>
          <strong>${money(item.price)}</strong>
        </div>
        <p>${item.description}</p>
        <button class="btn btn--solid btn--full add-to-cart" data-id="${item.id}" type="button">
          <span class="icon" data-icon="plus"></span>
          Adicionar ao carrinho
        </button>
      </div>
    </article>`;
  }).join('');
  buildIcons();
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartUI() {
  const count = cartCount();
  els.cartCount.textContent = String(count);
  els.floatingCartCount.textContent = String(count);

  els.cartCount.style.display = count > 0 ? '' : 'none';
  els.floatingCartCount.style.display = count > 0 ? '' : 'none';

  if (state.cart.length === 0) {
    els.cartItems.innerHTML = `
      <div class="cart-empty">
        <div>
          <div class="icon" data-icon="pizza"></div>
          <p>Sua sacola está vazia.</p>
        </div>
      </div>
    `;
    els.subtotal.textContent = money(0);
    els.deliveryFee.textContent = money(0);
    els.total.textContent = money(0);
    buildIcons();
    return;
  }

  els.cartItems.innerHTML = state.cart.map(item => `
    <article class="cart-item" data-id="${item.id}">
      <div class="cart-item__img">
        <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80';" />
      </div>
      <div class="cart-item__body">
        <div class="cart-item__top">
          <h4>${item.name}</h4>
        </div>
        <div class="cart-item__row">
          <div class="quantity">
            <button type="button" data-dec="${item.id}" aria-label="Diminuir quantidade">${icon('minus')}</button>
            <span>${item.quantity}</span>
            <button type="button" data-inc="${item.id}" aria-label="Aumentar quantidade">${icon('plus')}</button>
          </div>
          <div class="cart-item__price">${money(item.price * item.quantity)}</div>
        </div>
        <button class="cart-item__remove" type="button" data-remove="${item.id}" aria-label="Remover item">
          ${icon('trash')} Remover
        </button>
      </div>
    </article>
  `).join('');

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 7.00 : 0;
  const total = subtotal + deliveryFee;

  els.subtotal.textContent = money(subtotal);
  els.deliveryFee.textContent = money(deliveryFee);
  els.total.textContent = money(total);

  buildIcons();
}

function addToCart(id) {
  if (!auth.loggedIn) {
    openLoginModal();
    return;
  }
  const item = menuItems.find(it => it.id === id);
  if (!item) return;

  const existing = state.cart.find(it => it.id === id);
  if (existing) existing.quantity += 1;
  else state.cart.push({ ...item, quantity: 1 });

  updateCartUI();
  openCart();
}

function changeQuantity(id, delta) {
  const item = state.cart.find(it => it.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter(it => it.id !== id);
  }
  updateCartUI();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(it => it.id !== id);
  updateCartUI();
}

function openCart() {
  els.cartDrawer.classList.add('is-open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  els.cartDrawer.classList.remove('is-open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
}

function openLoginModal() {
  if (auth.loggedIn) {
    const firstName = auth.name ? auth.name.split(' ')[0] : 'Você';
    document.getElementById('loggedInGreeting').textContent = `Olá, ${firstName}!`;
  }
  const screen = auth.loggedIn ? 'loggedIn' : 'login';
  showAuthScreen(screen);
  els.loginModal.classList.add('is-open');
  els.loginModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    const first = els.loginModal.querySelector('.auth-screen:not([hidden]) input');
    if (first) first.focus();
  }, 60);
}

function closeLoginModal() {
  els.loginModal.classList.remove('is-open');
  els.loginModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openCheckoutModal() {

  const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const fee = sub > 0 ? 5.99 : 0;
  document.getElementById('chkSubtotal').textContent = money(sub);
  document.getElementById('chkFee').textContent = money(fee);
  document.getElementById('chkTotal').textContent = money(sub + fee);

  document.getElementById('checkoutModal').classList.add('is-open');
  document.getElementById('checkoutModal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal').classList.remove('is-open');
  document.getElementById('checkoutModal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

let trackingInterval = null;
const TRACKING_STEPS = [
  { label: 'Pedido recebido', eta: '25 – 35 min' },
  { label: 'Em preparo',      eta: '20 – 30 min' },
  { label: 'No forno',        eta: '15 – 20 min' },
  { label: 'Em entrega',      eta: '10 – 15 min' },
  { label: 'Entregue!',    eta: 'Chegou!' },
];

function openTrackingModal(orderNum) {
  document.getElementById('trackOrderNum').textContent = `Pedido #${orderNum}`;
  updateTrackingStep(0);

  document.getElementById('trackingModal').classList.add('is-open');
  document.getElementById('trackingModal').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  let step = 0;
  clearInterval(trackingInterval);
  trackingInterval = setInterval(() => {
    step++;
    if (step >= TRACKING_STEPS.length) {
      clearInterval(trackingInterval);
    }
    updateTrackingStep(step);
  }, 6000);
}

function updateTrackingStep(step) {
  const info = TRACKING_STEPS[Math.min(step, TRACKING_STEPS.length - 1)];
  const steps = document.querySelectorAll('#trackSteps .step');
  steps.forEach((el, i) => {
    el.classList.remove('step--done', 'step--active');
    if (i < step) el.classList.add('step--done');
    else if (i === step) el.classList.add('step--active');
  });

  const pct = (step / (TRACKING_STEPS.length - 1)) * 100;
  document.getElementById('trackProgressBar').style.width = pct + '%';

  document.getElementById('trackStatusText').textContent = info.label;
  document.getElementById('trackEta').textContent = info.eta;

  if (step >= TRACKING_STEPS.length - 1) showArrivalToast();
}

function showArrivalToast() {
  if (document.getElementById('arrivalPopup')) return;

  const panel = document.querySelector('.tracking-modal__panel');
  const container = panel || document.body;

  const popup = document.createElement('div');
  popup.id = 'arrivalPopup';
  popup.className = panel ? 'arrival-popup arrival-popup--inpanel' : 'arrival-popup';
  popup.innerHTML = `
    <div class="arrival-popup__card">
      <h2 class="arrival-popup__title">Seu pedido chegou!</h2>
      <p class="arrival-popup__msg">Bom apetite! Aproveite sua refeição.</p>
      <button class="btn btn--solid arrival-popup__btn" id="arrivalPopupClose">Fechar</button>
    </div>
  `;
  container.appendChild(popup);

  const close = () => {
    popup.classList.add('arrival-popup--out');
    setTimeout(() => popup.remove(), 350);
  };

  popup.querySelector('#arrivalPopupClose').addEventListener('click', close);

  requestAnimationFrame(() => popup.classList.add('arrival-popup--in'));
}

function closeTrackingModal() {
  clearInterval(trackingInterval);
  document.getElementById('trackingModal').classList.remove('is-open');
  document.getElementById('trackingModal').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function showAuthScreen(name) {
  const map = {
    login: 'screenLogin',
    register: 'screenRegister',
    loggedIn: 'screenLoggedIn',
  };
  Object.values(map).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  });
  clearAuthMessages();
  const target = document.getElementById(map[name]);
  if (target) target.hidden = false;
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
}

function clearAuthMessages() {
  document.querySelectorAll('.auth-error').forEach(el => {
    el.textContent = '';
    el.classList.remove('is-visible');
  });
  document.querySelectorAll('.login-field input').forEach(i => i.classList.remove('input--error'));
}

function updateHeaderLogin() {
  if (auth.loggedIn) {
    const firstName = auth.name ? auth.name.split(' ')[0] : 'Você';
    els.loginBtn.innerHTML = `<span class="icon" data-icon="user"></span> ${firstName}`;
  } else {
    els.loginBtn.innerHTML = `<span class="icon" data-icon="user"></span> Login`;
  }
  buildIcons();
}

function toggleMobileMenu(force) {
  const open = typeof force === 'boolean' ? force : !state.mobileMenuOpen;
  state.mobileMenuOpen = open;
  els.mobileMenu.classList.toggle('is-open', open);
  els.mobileMenu.setAttribute('aria-hidden', String(!open));
}

function scrollHeader() {
  const scrolled = window.scrollY > 20;
  document.getElementById('header').classList.toggle('is-scrolled', scrolled);
}

function renderOrders() {
  const list = document.getElementById('ordersList');
  if (!list) return;
  if (state.orders.length === 0) {
    list.innerHTML = `
      <div class="orders-empty">
        <p>Você ainda não fez nenhum pedido.</p>
      </div>`;
    return;
  }
  list.innerHTML = state.orders.map(order => `
    <div class="order-card">
      <div class="order-card__header">
        <span class="order-card__num">Pedido #${order.num}</span>
        <span class="order-card__date">${order.date}</span>
      </div>
      <ul class="order-card__items">
        ${order.items.map(i => `<li><span>${i.qty}× ${i.name}</span><span>${money(i.price * i.qty)}</span></li>`).join('')}
      </ul>
      <div class="order-card__total">
        <span>Total pago</span><strong>${money(order.total)}</strong>
      </div>
    </div>
  `).join('');
}

function switchDrawerTab(tab) {
  document.querySelectorAll('.drawer-tab').forEach(btn => {
    btn.classList.toggle('drawer-tab--active', btn.dataset.drawerTab === tab);
  });
  document.getElementById('drawerCart').classList.toggle('drawer-pane--hidden', tab !== 'cart');
  document.getElementById('drawerOrders').classList.toggle('drawer-pane--hidden', tab !== 'orders');
  if (tab === 'orders') renderOrders();
}

function showNotification(msg, type = 'success') {
  const existing = document.getElementById('siteNotif');
  if (existing) existing.remove();
  const notif = document.createElement('div');
  notif.id = 'siteNotif';
  notif.className = `site-notif site-notif--${type}`;
  notif.textContent = msg;
  document.body.appendChild(notif);
  requestAnimationFrame(() => notif.classList.add('site-notif--in'));
  setTimeout(() => {
    notif.classList.remove('site-notif--in');
    setTimeout(() => notif.remove(), 400);
  }, 3000);
}

function attachEvents() {
  els.categoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderTabs();
    renderMenu();
  });

  els.menuGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart');
    const incBtn = e.target.closest('[data-card-inc]');
    const decBtn = e.target.closest('[data-card-dec]');
    if (addBtn) addToCart(addBtn.dataset.id);
    if (incBtn) { changeQuantity(incBtn.dataset.cardInc, 1); }
    if (decBtn) { changeQuantity(decBtn.dataset.cardDec, -1); }
  });

  els.cartItems.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    const remove = e.target.closest('[data-remove]');

    if (inc) changeQuantity(inc.dataset.inc, 1);
    if (dec) changeQuantity(dec.dataset.dec, -1);
    if (remove) removeFromCart(remove.dataset.remove);
  });

  els.cartBtn.addEventListener('click', openCart);
  els.floatingCartBtn.addEventListener('click', openCart);
  els.closeCartBtn.addEventListener('click', closeCart);
  els.cartOverlay.addEventListener('click', closeCart);

  document.querySelectorAll('.drawer-tab').forEach(btn => {
    btn.addEventListener('click', () => switchDrawerTab(btn.dataset.drawerTab));
  });

  els.menuBtn.addEventListener('click', () => toggleMobileMenu());
  els.loginBtn.addEventListener('click', () => openLoginModal());
  els.mobileLoginBtn.addEventListener('click', () => {
    toggleMobileMenu(false);
    openLoginModal();
  });

  document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  els.checkoutBtn.addEventListener('click', () => {
    if (state.cart.length === 0) {
      alert('Seu carrinho está vazio.');
      return;
    }
    openCheckoutModal();
    closeCart();
  });

  document.getElementById('closeCheckoutBtn').addEventListener('click', closeCheckoutModal);
  document.getElementById('checkoutOverlay').addEventListener('click', closeCheckoutModal);

  document.querySelectorAll('.payment-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.payment-tab').forEach(t => t.classList.remove('payment-tab--active'));
      tab.classList.add('payment-tab--active');
      document.getElementById('payPix').hidden = true;
      document.getElementById('payCreditCard').hidden = true;
      const map = { pix: 'payPix', credit: 'payCreditCard' };
      document.getElementById(map[tab.dataset.tab]).hidden = false;
    });
  });

  document.getElementById('pixCopyBtn').addEventListener('click', async () => {
    const key = document.getElementById('pixKeyText').textContent;
    const btn = document.getElementById('pixCopyBtn');
    try {
      await navigator.clipboard.writeText(key);
      btn.textContent = 'Copiado!';
      setTimeout(() => btn.textContent = 'Copiar', 1500);
    } catch {
      alert('Chave PIX: ' + key);
    }
  });

  {
    const el = document.getElementById('cardNumber');
    el.addEventListener('input', () => {
      let v = el.value.replace(/\D/g, '').slice(0, 16);
      el.value = v.replace(/(.{4})/g, '$1 ').trim();
    });
  }

  {
    const el = document.getElementById('cardExpiry');
    el.addEventListener('input', () => {
      let v = el.value.replace(/\D/g, '').slice(0, 4);
      if (v.length > 2) v = v.slice(0,2) + '/' + v.slice(2);
      el.value = v;
    });
  }

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('checkoutError');
    err.classList.remove('is-visible');

    const street = document.getElementById('chkStreet').value.trim();
    const number = document.getElementById('chkNumber').value.trim();
    const neighborhood = document.getElementById('chkNeighborhood').value.trim();
    if (!street || !number || !neighborhood) {
      err.textContent = 'Preencha o endereço completo.';
      err.classList.add('is-visible');
      return;
    }

    const activeTab = document.querySelector('.payment-tab--active').dataset.tab;
    if (activeTab === 'credit') {
      const num = document.getElementById('cardNumber').value.replace(/\s/g,'');
      const exp = document.getElementById('cardExpiry').value;
      const cvv = document.getElementById('cardCvv').value;
      const name = document.getElementById('cardName').value.trim();
      if (!name || num.length < 16 || exp.length < 5 || cvv.length < 3) {
        err.textContent = 'Preencha todos os dados do cartão corretamente.';
        err.classList.add('is-visible');
        return;
      }
    }

    const orderNum = Math.floor(1000 + Math.random() * 9000);

    const subtotalVal = state.cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const order = {
      num: orderNum,
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      items: state.cart.map(i => ({ name: i.name, qty: i.quantity, price: i.price })),
      total: subtotalVal + 7.00,
    };
    state.orders.unshift(order);

    state.cart = [];
    updateCartUI();
    closeCheckoutModal();
    openTrackingModal(orderNum);
  });

  document.getElementById('closeTrackingBtn').addEventListener('click', closeTrackingModal);

  window.addEventListener('scroll', scrollHeader);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      toggleMobileMenu(false);
      closeLoginModal();
      closeCheckoutModal();
    }
  });

  els.closeLoginBtn.addEventListener('click', closeLoginModal);
  els.loginOverlay.addEventListener('click', closeLoginModal);

  document.getElementById('goToRegister').addEventListener('click', () => showAuthScreen('register'));
  document.getElementById('goToLogin').addEventListener('click', () => showAuthScreen('login'));

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    clearAuthMessages();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    let valid = true;
    if (!email) { document.getElementById('loginEmail').classList.add('input--error'); valid = false; }
    if (!password) { document.getElementById('loginPassword').classList.add('input--error'); valid = false; }
    if (!valid) { showError('loginError', 'Preencha todos os campos.'); return; }

    if (password.length < 6) { showError('loginError', 'Senha deve ter pelo menos 6 caracteres.'); return; }

    const saved = JSON.parse(localStorage.getItem('eja_user') || 'null');
    if (saved && saved.email === email && saved.password === password) {
      auth.loggedIn = true;
      auth.name = saved.name;
    } else if (!saved) {
      showError('loginError', 'Conta não encontrada. Crie uma conta primeiro.');
      return;
    } else {
      showError('loginError', 'Email ou senha incorretos.');
      return;
    }

    updateHeaderLogin();
    closeLoginModal();
    showNotification('Login feito com sucesso! Bem-vindo(a)');
  });
  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    clearAuthMessages();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    let valid = true;
    if (!name) { document.getElementById('regName').classList.add('input--error'); valid = false; }
    if (!email) { document.getElementById('regEmail').classList.add('input--error'); valid = false; }
    if (!password) { document.getElementById('regPassword').classList.add('input--error'); valid = false; }
    if (!confirm) { document.getElementById('regConfirm').classList.add('input--error'); valid = false; }
    if (!valid) { showError('registerError', 'Preencha todos os campos obrigatórios.'); return; }
    if (password.length < 6) { showError('registerError', 'A senha deve ter pelo menos 6 caracteres.'); return; }
    if (password !== confirm) { showError('registerError', 'As senhas não coincidem.'); return; }

    const user = { name, email, password };
    localStorage.setItem('eja_user', JSON.stringify(user));
    auth.loggedIn = true;
    auth.name = name;
    updateHeaderLogin();
    closeLoginModal();
    showNotification('Conta criada com sucesso! Bem-vindo(a)');
  });

  document.getElementById('logoutBtn').addEventListener('click', () => {
    auth.loggedIn = false;
    auth.name = '';
    updateHeaderLogin();
    closeLoginModal();
  });
}

function init() {
  els.categoryTabs = document.getElementById('categoryTabs');
  els.menuGrid = document.getElementById('menuGrid');
  els.cartCount = document.getElementById('cartCount');
  els.floatingCartCount = document.getElementById('floatingCartCount');
  els.cartDrawer = document.getElementById('cartDrawer');
  els.cartOverlay = document.getElementById('cartOverlay');
  els.cartItems = document.getElementById('cartItems');
  els.subtotal = document.getElementById('subtotal');
  els.deliveryFee = document.getElementById('deliveryFee');
  els.total = document.getElementById('total');
  els.cartBtn = document.getElementById('cartBtn');
  els.floatingCartBtn = document.getElementById('floatingCartBtn');
  els.closeCartBtn = document.getElementById('closeCartBtn');
  els.menuBtn = document.getElementById('menuBtn');
  els.mobileMenu = document.getElementById('mobileMenu');
  els.loginBtn = document.getElementById('loginBtn');
  els.mobileLoginBtn = document.getElementById('mobileLoginBtn');
  els.checkoutBtn = document.getElementById('checkoutBtn');
  els.loginModal = document.getElementById('loginModal');
  els.loginOverlay = document.getElementById('loginOverlay');
  els.closeLoginBtn = document.getElementById('closeLoginBtn');

  buildIcons();
  renderTabs();
  renderMenu();
  updateCartUI();
  attachEvents();
  scrollHeader();
}

init();
