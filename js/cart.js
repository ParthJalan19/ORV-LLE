// ORVÉLLE Maison de Parfum - Luxury Shopping Bag & Currency Engine

(function () {
  // Currency Conversion Rates relative to USD
  const CURRENCIES = {
    USD: { symbol: '$', rate: 1.0, name: 'USD ($)' },
    EUR: { symbol: '€', rate: 0.92, name: 'EUR (€)' },
    GBP: { symbol: '£', rate: 0.79, name: 'GBP (£)' },
    AED: { symbol: 'د.إ ', rate: 3.67, name: 'AED (د.إ)' },
    INR: { symbol: '₹', rate: 84.5, name: 'INR (₹)' }
  };

  let currentCurrency = 'USD';
  let cart = [];
  let appliedPromo = null;

  // Load from local storage
  try {
    const savedCart = localStorage.getItem('orvelle_cart');
    if (savedCart) cart = JSON.parse(savedCart);
    const savedCurr = localStorage.getItem('orvelle_curr');
    if (savedCurr && CURRENCIES[savedCurr]) currentCurrency = savedCurr;
  } catch (e) {}

  function saveCart() {
    try {
      localStorage.setItem('orvelle_cart', JSON.stringify(cart));
      localStorage.setItem('orvelle_curr', currentCurrency);
    } catch (e) {}
  }

  // Format Price Global Utility
  window.formatPrice = function (usdAmount) {
    const curr = CURRENCIES[currentCurrency] || CURRENCIES.USD;
    const converted = usdAmount * curr.rate;
    if (currentCurrency === 'INR') {
      return `${curr.symbol}${Math.round(converted).toLocaleString('en-IN')}`;
    }
    if (currentCurrency === 'AED') {
      return `${curr.symbol}${Math.round(converted).toLocaleString()}`;
    }
    return `${curr.symbol}${converted.toFixed(2)}`;
  };

  window.getCurrentCurrency = function () {
    return currentCurrency;
  };

  // Cart Operations
  window.addToCart = function (productId, size = '30ml', qty = 1, isBundleItem = false) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    let mult = 1.0;
    if (size === '50ml') mult = 1.45;
    if (size === '100ml') mult = 2.1;

    const basePrice = product.price * mult;
    const finalPrice = isBundleItem ? 0 : basePrice;

    const existingIndex = cart.findIndex(item => item.id === productId && item.size === size && item.isBundleItem === isBundleItem);
    if (existingIndex > -1) {
      cart[existingIndex].qty += qty;
    } else {
      cart.push({
        id: productId,
        name: product.name,
        image: product.image,
        category: product.categoryName,
        size: size,
        price: finalPrice,
        originalPrice: basePrice,
        qty: qty,
        isBundleItem: isBundleItem
      });
    }

    saveCart();
    renderCart();
    updateCartBadge();
  };

  window.removeFromCart = function (index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartBadge();
  };

  window.updateQty = function (index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    renderCart();
    updateCartBadge();
  };

  function updateCartBadge() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cartCountBadge');
    const drawerCount = document.getElementById('cartItemCount');
    if (badge) badge.textContent = totalQty;
    if (drawerCount) drawerCount.textContent = totalQty;
  }

  function renderCart() {
    const list = document.getElementById('cartItemsList');
    if (!list) return;

    if (cart.length === 0) {
      list.innerHTML = `
        <div class="empty-cart-message">
          <i class="fa-solid fa-flask"></i>
          <p>Your luxury flacon bag is currently empty.</p>
          <a href="#collections" class="btn btn-luxury-gold" onclick="closeCart()">Explore The Anthology</a>
        </div>
      `;
    } else {
      list.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
          <div class="cart-item-img">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="cart-item-size">${item.size} • ${item.category} ${item.isBundleItem ? '<span style="color:#55e69e;">[Trio Privilege]</span>' : ''}</div>
            <div class="cart-qty-ctrl">
              <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
            </div>
          </div>
          <div class="cart-item-price-col">
            <span class="cart-item-price">${item.price === 0 ? '<strong style="color:#55e69e;">COMPLIMENTARY</strong>' : window.formatPrice(item.price * item.qty)}</span>
            <button class="cart-remove-btn" onclick="removeFromCart(${index})">Remove</button>
          </div>
        </div>
      `).join('');
    }

    // Calculations
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = 0;

    // Auto Buy 2 Get 1 if user has 3+ items and no manual promo
    if (appliedPromo === 'BUY2GET1') {
      // Find lowest priced non-zero item
      const paidItems = cart.filter(i => i.price > 0);
      if (paidItems.length >= 2) {
        const lowest = Math.min(...paidItems.map(i => i.price));
        discount = lowest;
      }
    } else if (appliedPromo === 'LUXURY15') {
      discount = subtotal * 0.15;
    } else if (appliedPromo === 'VIP20') {
      discount = subtotal * 0.20;
    }

    const total = Math.max(0, subtotal - discount);

    const subtotalEl = document.getElementById('cartSubtotal');
    const discountEl = document.getElementById('cartDiscount');
    const discountRow = document.getElementById('discountRow');
    const totalEl = document.getElementById('cartTotal');

    if (subtotalEl) subtotalEl.textContent = window.formatPrice(subtotal);
    if (totalEl) totalEl.textContent = window.formatPrice(total);

    if (discount > 0 && discountRow && discountEl) {
      discountRow.style.display = 'flex';
      discountEl.textContent = `-${window.formatPrice(discount)}`;
    } else if (discountRow) {
      discountRow.style.display = 'none';
    }

    // Free shipping threshold ($200)
    const threshold = 200;
    const progressEl = document.getElementById('shippingProgress');
    const noticeEl = document.getElementById('freeShippingNotice');
    if (progressEl && noticeEl) {
      const pct = Math.min(100, (subtotal / threshold) * 100);
      progressEl.style.width = `${pct}%`;
      if (subtotal >= threshold) {
        noticeEl.innerHTML = '<span style="color:#55e69e;"><i class="fa-solid fa-check"></i> You have unlocked Complimentary Worldwide Priority Delivery</span>';
      } else {
        const remaining = threshold - subtotal;
        noticeEl.textContent = `Add ${window.formatPrice(remaining)} more for Complimentary Priority Delivery`;
      }
    }
  }

  // Promo code handler
  const promoInput = document.getElementById('promoInput');
  const applyPromoBtn = document.getElementById('applyPromoBtn');
  const promoFeedback = document.getElementById('promoFeedback');

  if (applyPromoBtn && promoInput) {
    applyPromoBtn.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      if (code === 'BUY2GET1' || code === 'LUXURY15' || code === 'VIP20') {
        appliedPromo = code;
        if (promoFeedback) {
          promoFeedback.className = 'promo-feedback success';
          promoFeedback.textContent = `Privilege Code "${code}" applied successfully.`;
        }
      } else {
        if (promoFeedback) {
          promoFeedback.className = 'promo-feedback error';
          promoFeedback.textContent = 'Invalid privilege code. Try BUY2GET1 or LUXURY15.';
        }
      }
      renderCart();
    });
  }

  // Drawer Controls
  const cartDrawer = document.getElementById('cartDrawer');
  const backdropOverlay = document.getElementById('backdropOverlay');
  const cartDrawerBtn = document.getElementById('cartDrawerBtn');
  const closeCartDrawer = document.getElementById('closeCartDrawer');

  window.openCart = function () {
    if (cartDrawer) cartDrawer.classList.add('open');
    if (backdropOverlay) backdropOverlay.classList.add('show');
  };

  window.closeCart = function () {
    if (cartDrawer) cartDrawer.classList.remove('open');
    if (backdropOverlay) backdropOverlay.classList.remove('show');
  };

  if (cartDrawerBtn) cartDrawerBtn.addEventListener('click', window.openCart);
  if (closeCartDrawer) closeCartDrawer.addEventListener('click', window.closeCart);
  if (backdropOverlay) backdropOverlay.addEventListener('click', () => {
    window.closeCart();
    window.closeProductModal();
    window.closeMobileDrawer();
  });

  // Currency Dropdown
  const currencyBtn = document.getElementById('currencyBtn');
  const currencyMenu = document.getElementById('currencyMenu');
  const currentCurrencyText = document.getElementById('currentCurrency');

  if (currencyBtn && currencyMenu) {
    currencyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currencyMenu.classList.toggle('show');
    });

    currencyMenu.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', () => {
        const curr = li.dataset.curr;
        if (CURRENCIES[curr]) {
          currentCurrency = curr;
          currencyMenu.querySelectorAll('li').forEach(item => item.classList.remove('active'));
          li.classList.add('active');
          if (currentCurrencyText) currentCurrencyText.textContent = CURRENCIES[curr].name;
          currencyMenu.classList.remove('show');
          saveCart();
          renderCart();
          if (window.renderProductsCatalog) window.renderProductsCatalog();
          if (window.updateBundlePrices) window.updateBundlePrices();
        }
      });
    });

    document.addEventListener('click', () => {
      currencyMenu.classList.remove('show');
    });
  }

  // Checkout Handler
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutSuccessModal = document.getElementById('checkoutSuccessModal');
  const receiptSummary = document.getElementById('receiptSummary');

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        alert('Your flacon bag is empty. Please select a fragrance to proceed.');
        return;
      }

      window.closeCart();
      const vial1 = document.getElementById('vialSelect1').selectedOptions[0].text;
      const vial2 = document.getElementById('vialSelect2').selectedOptions[0].text;
      const totalAmount = document.getElementById('cartTotal').textContent;

      if (receiptSummary) {
        receiptSummary.innerHTML = `
          <p><strong>Allocated Flacons:</strong> ${cart.map(i => `${i.name} (${i.size}) x${i.qty}`).join(', ')}</p>
          <p><strong>Complimentary Vials:</strong> ${vial1}, ${vial2}</p>
          <p><strong>Velvet Box Packaging:</strong> Included</p>
          <p><strong>Total Paid:</strong> ${totalAmount}</p>
          <p><strong>Delivery:</strong> Express Courier with Insured Tracking</p>
        `;
      }

      if (checkoutSuccessModal) {
        checkoutSuccessModal.classList.add('show');
        if (backdropOverlay) backdropOverlay.classList.add('show');
      }

      // Clear Cart
      cart = [];
      saveCart();
      renderCart();
      updateCartBadge();
    });
  }

  window.closeCheckoutModal = function () {
    if (checkoutSuccessModal) checkoutSuccessModal.classList.remove('show');
    if (backdropOverlay) backdropOverlay.classList.remove('show');
  };

  // Initial renders
  renderCart();
  updateCartBadge();
})();
