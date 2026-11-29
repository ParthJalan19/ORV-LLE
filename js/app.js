// ORVÉLLE Maison de Parfum - Main Application Controller

(function () {
  // DOM References
  const productsGrid = document.getElementById('productsGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const productModal = document.getElementById('productModal');
  const closeProductModalBtn = document.getElementById('closeProductModal');
  const backdropOverlay = document.getElementById('backdropOverlay');
  
  // Mobile Nav References
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeMobileDrawerBtn = document.getElementById('closeMobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  // Search Modal References
  const searchTriggerBtn = document.getElementById('searchTriggerBtn');
  const searchModal = document.getElementById('searchModal');
  const closeSearchModalBtn = document.getElementById('closeSearchModal');
  const fragranceSearchInput = document.getElementById('fragranceSearchInput');
  const searchResultsGrid = document.getElementById('searchResultsGrid');

  // Bundle Builder State
  let bundleSlotIds = ['glory-oud', 'ice-breeze', 'dubai-gold'];
  let activePickingSlot = 1;

  // Active modal product state
  let currentModalProduct = null;
  let currentModalSize = '30ml';
  let currentModalPriceMult = 1.0;

  // 1. RENDER PRODUCTS CATALOG
  window.renderProductsCatalog = function (category = 'all') {
    if (!productsGrid) return;

    const filtered = category === 'all' 
      ? PRODUCTS 
      : PRODUCTS.filter(p => p.category === category);

    productsGrid.innerHTML = filtered.map(p => `
      <div class="product-card" data-id="${p.id}" data-category="${p.category}">
        <div class="card-image-box" onclick="openProductModal('${p.id}')">
          <span class="card-badge">${p.badge}</span>
          <img src="${p.image}" alt="${p.name}" class="card-bottle-img">
          <button class="quick-view-btn"><i class="fa-solid fa-eye"></i> Inspect Flacon</button>
        </div>
        <div class="card-details">
          <span class="card-cat">${p.categoryName}</span>
          <h3 class="card-title">${p.name}</h3>
          <span class="card-concentration">${p.concentration}</span>
          
          <div class="card-rating">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <span>${p.rating} (${p.reviewsCount})</span>
          </div>

          <div class="card-notes-preview">
            <strong>Notes:</strong> ${p.notes.top.split(',').slice(0, 2).join(',')} • ${p.notes.heart.split(',').slice(0, 2).join(',')}
          </div>

          <div class="card-footer">
            <div class="card-price">${window.formatPrice(p.price)}</div>
            <button class="card-add-btn" onclick="addToCart('${p.id}', '30ml', 1); openCart();">
              <i class="fa-solid fa-bag-shopping"></i> Add Flacon
            </button>
          </div>
        </div>
      </div>
    `).join('');

    if (window.updatePinnedAnthologyHeight) {
      window.updatePinnedAnthologyHeight();
    }
  };

  // Filter Tabs Event Listeners
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      window.renderProductsCatalog(filter);
    });
  });

  window.filterByNote = function (noteType) {
    const collectionsSec = document.getElementById('collections');
    if (collectionsSec) {
      collectionsSec.scrollIntoView({ behavior: 'smooth' });
    }

    // Map noteType to category
    let cat = 'all';
    if (noteType === 'oud') cat = 'oud';
    if (noteType === 'rose') cat = 'floral';
    if (noteType === 'amber') cat = 'oriental';

    filterTabs.forEach(t => {
      if (t.dataset.filter === cat) {
        t.click();
      }
    });
  };

  window.filterByFamily = function (cat) {
    const collectionsSec = document.getElementById('collections');
    if (collectionsSec) {
      collectionsSec.scrollIntoView({ behavior: 'smooth' });
    }

    filterTabs.forEach(t => {
      if (t.dataset.filter === cat) {
        t.click();
      }
    });
  };

  // 2. PRODUCT DETAIL QUICK VIEW MODAL
  window.openProductModal = function (productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    currentModalProduct = product;
    currentModalSize = '30ml';
    currentModalPriceMult = 1.0;

    document.getElementById('modalBottleImg').src = product.image;
    document.getElementById('modalBadge').textContent = product.badge;
    document.getElementById('modalConcentration').textContent = product.concentration;
    document.getElementById('modalCategory').textContent = product.categoryName;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalTagline').textContent = `"${product.tagline}"`;
    document.getElementById('modalRatingText').textContent = `${product.rating} (${product.reviewsCount} Connoisseur Reviews)`;
    document.getElementById('modalDesc').textContent = product.desc;

    document.getElementById('modalTopNotes').textContent = product.notes.top;
    document.getElementById('modalHeartNotes').textContent = product.notes.heart;
    document.getElementById('modalBaseNotes').textContent = product.notes.base;

    // Metrics
    document.getElementById('gaugeLongevityText').textContent = `${product.longevityText} (${product.metrics.longevity}%)`;
    document.getElementById('gaugeLongevityBar').style.width = `${product.metrics.longevity}%`;
    document.getElementById('gaugeSillageText').textContent = `${product.sillageText} (${product.metrics.sillage}%)`;
    document.getElementById('gaugeSillageBar').style.width = `${product.metrics.sillage}%`;

    // Sizes Prices
    document.getElementById('modalPrice30').textContent = window.formatPrice(product.price);
    document.getElementById('modalPrice50').textContent = window.formatPrice(product.price * 1.45);
    document.getElementById('modalPrice100').textContent = window.formatPrice(product.price * 2.1);
    document.getElementById('modalSelectedPrice').textContent = window.formatPrice(product.price);

    // Reset size buttons
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.size === '30ml') btn.classList.add('active');
    });

    if (productModal) productModal.classList.add('show');
    if (backdropOverlay) backdropOverlay.classList.add('show');
  };

  window.closeProductModal = function () {
    if (productModal) productModal.classList.remove('show');
    if (backdropOverlay) backdropOverlay.classList.remove('show');
  };

  if (closeProductModalBtn) {
    closeProductModalBtn.addEventListener('click', window.closeProductModal);
  }

  // Size Button Switching in Modal
  const sizeBtns = document.querySelectorAll('.size-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentModalSize = btn.dataset.size;
      currentModalPriceMult = parseFloat(btn.dataset.priceMult);

      if (currentModalProduct) {
        const finalPrice = currentModalProduct.price * currentModalPriceMult;
        document.getElementById('modalSelectedPrice').textContent = window.formatPrice(finalPrice);
      }
    });
  });

  // Modal Add to Cart
  const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');
  if (modalAddToCartBtn) {
    modalAddToCartBtn.addEventListener('click', () => {
      if (!currentModalProduct) return;
      window.addToCart(currentModalProduct.id, currentModalSize, 1);
      window.closeProductModal();
      window.openCart();
    });
  }

  // 3. BUY 2 GET 1 FREE (TRIO BUILDER)
  window.updateBundlePrices = function () {
    const p1 = PRODUCTS.find(p => p.id === bundleSlotIds[0]);
    const p2 = PRODUCTS.find(p => p.id === bundleSlotIds[1]);
    const p3 = PRODUCTS.find(p => p.id === bundleSlotIds[2]);

    if (!p1 || !p2 || !p3) return;

    document.getElementById('slotImg1').src = p1.image;
    document.getElementById('slotTitle1').textContent = p1.name;
    document.getElementById('slotPrice1').textContent = window.formatPrice(p1.price);

    document.getElementById('slotImg2').src = p2.image;
    document.getElementById('slotTitle2').textContent = p2.name;
    document.getElementById('slotPrice2').textContent = window.formatPrice(p2.price);

    document.getElementById('slotImg3').src = p3.image;
    document.getElementById('slotTitle3').textContent = p3.name;
    document.getElementById('slotPrice3').innerHTML = `<del>${window.formatPrice(p3.price)}</del> <strong>FREE (${window.formatPrice(0)})</strong>`;

    const originalTotal = p1.price + p2.price + p3.price;
    const discountedTotal = p1.price + p2.price;
    const savings = p3.price;

    document.getElementById('bundleOriginalTotal').textContent = window.formatPrice(originalTotal);
    document.getElementById('bundleDiscountedTotal').textContent = window.formatPrice(discountedTotal);
    document.querySelector('.save-tag').textContent = `YOU SAVE ${window.formatPrice(savings)}`;
  };

  // Slot Picker Modal
  const slotPickerModal = document.getElementById('slotPickerModal');
  const closeSlotPickerBtn = document.getElementById('closeSlotPicker');
  const pickerProductsGrid = document.getElementById('pickerProductsGrid');
  const pickerSlotNum = document.getElementById('pickerSlotNum');

  window.openSlotPicker = function (slotIndex) {
    activePickingSlot = slotIndex;
    if (pickerSlotNum) pickerSlotNum.textContent = slotIndex;

    if (pickerProductsGrid) {
      pickerProductsGrid.innerHTML = PRODUCTS.map(p => `
        <div class="picker-item" onclick="selectSlotProduct('${p.id}')">
          <img src="${p.image}" alt="${p.name}">
          <h5>${p.name}</h5>
          <span>${window.formatPrice(p.price)}</span>
        </div>
      `).join('');
    }

    if (slotPickerModal) slotPickerModal.classList.add('show');
    if (backdropOverlay) backdropOverlay.classList.add('show');
  };

  window.selectSlotProduct = function (productId) {
    bundleSlotIds[activePickingSlot - 1] = productId;
    window.updateBundlePrices();
    if (slotPickerModal) slotPickerModal.classList.remove('show');
    if (backdropOverlay) backdropOverlay.classList.remove('show');
  };

  if (closeSlotPickerBtn) {
    closeSlotPickerBtn.addEventListener('click', () => {
      if (slotPickerModal) slotPickerModal.classList.remove('show');
      if (backdropOverlay) backdropOverlay.classList.remove('show');
    });
  }

  // Add Trio Bundle to Bag
  const addBundleToBagBtn = document.getElementById('addBundleToBagBtn');
  if (addBundleToBagBtn) {
    addBundleToBagBtn.addEventListener('click', () => {
      // Add slot 1 & slot 2 paid, slot 3 complimentary ($0)
      window.addToCart(bundleSlotIds[0], '30ml', 1, false);
      window.addToCart(bundleSlotIds[1], '30ml', 1, false);
      window.addToCart(bundleSlotIds[2], '30ml', 1, true); // free!
      window.openCart();
    });
  }

  // 4. INSTANT SEARCH MODAL
  if (searchTriggerBtn && searchModal) {
    searchTriggerBtn.addEventListener('click', () => {
      searchModal.classList.add('show');
      if (fragranceSearchInput) fragranceSearchInput.focus();
    });
  }

  if (closeSearchModalBtn && searchModal) {
    closeSearchModalBtn.addEventListener('click', () => {
      searchModal.classList.remove('show');
    });
  }

  if (fragranceSearchInput && searchResultsGrid) {
    fragranceSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        searchResultsGrid.innerHTML = '';
        return;
      }

      const matches = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.notes.top.toLowerCase().includes(q) ||
        p.notes.heart.toLowerCase().includes(q) ||
        p.notes.base.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        searchResultsGrid.innerHTML = '<p style="color:var(--text-muted); grid-column: 1/-1;">No fragrances match your search inquiry.</p>';
      } else {
        searchResultsGrid.innerHTML = matches.map(p => `
          <div class="picker-item" onclick="searchModal.classList.remove('show'); openProductModal('${p.id}')">
            <img src="${p.image}" alt="${p.name}">
            <h5>${p.name}</h5>
            <small style="color:var(--gold-warm); font-size:0.7rem;">${p.categoryName}</small>
            <span>${window.formatPrice(p.price)}</span>
          </div>
        `).join('');
      }
    });
  }

  // 5. MOBILE DRAWER NAVIGATION
  window.closeMobileDrawer = function () {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (backdropOverlay) backdropOverlay.classList.remove('show');
  };

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      if (backdropOverlay) backdropOverlay.classList.add('show');
    });
  }

  if (closeMobileDrawerBtn) {
    closeMobileDrawerBtn.addEventListener('click', window.closeMobileDrawer);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', window.closeMobileDrawer);
  });

  // 6. AMBIENT ATELIER AUDIO SYNTHESIZER
  const ambienceBtn = document.getElementById('ambienceBtn');
  const ambienceIcon = document.getElementById('ambienceIcon');
  let ambienceActive = false;
  let synthAudioCtx = null;
  let masterGain = null;
  let osc1 = null, osc2 = null, osc3 = null;

  function toggleAmbience() {
    if (ambienceActive) {
      stopAmbience();
    } else {
      startAmbience();
    }
  }

  function startAmbience() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    if (!synthAudioCtx) {
      synthAudioCtx = new AudioContext();
    }
    if (synthAudioCtx.state === 'suspended') {
      synthAudioCtx.resume();
    }

    try {
      masterGain = synthAudioCtx.createGain();
      masterGain.gain.setValueAtTime(0.001, synthAudioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.04, synthAudioCtx.currentTime + 1.5);
      masterGain.connect(synthAudioCtx.destination);

      // Warm harmonic chord (F# - C# - A# luxury ambient pad drone)
      osc1 = synthAudioCtx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(92.5, synthAudioCtx.currentTime); // F#2

      osc2 = synthAudioCtx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(138.59, synthAudioCtx.currentTime); // C#3

      osc3 = synthAudioCtx.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(233.08, synthAudioCtx.currentTime); // A#3

      osc1.connect(masterGain);
      osc2.connect(masterGain);
      osc3.connect(masterGain);

      osc1.start();
      osc2.start();
      osc3.start();

      ambienceActive = true;
      if (ambienceIcon) {
        ambienceIcon.className = 'fa-solid fa-volume-high';
        ambienceIcon.style.color = 'var(--gold-primary)';
      }
    } catch (e) {
      console.warn('Audio synthesis not permitted without user gesture', e);
    }
  }

  function stopAmbience() {
    if (masterGain && synthAudioCtx) {
      try {
        masterGain.gain.exponentialRampToValueAtTime(0.0001, synthAudioCtx.currentTime + 0.8);
        setTimeout(() => {
          if (osc1) osc1.stop();
          if (osc2) osc2.stop();
          if (osc3) osc3.stop();
        }, 850);
      } catch (e) {}
    }
    ambienceActive = false;
    if (ambienceIcon) {
      ambienceIcon.className = 'fa-solid fa-volume-xmark';
      ambienceIcon.style.color = '';
    }
  }

  if (ambienceBtn) {
    ambienceBtn.addEventListener('click', toggleAmbience);
  }

  // 7. HEADER SCROLL SHADOW
  const mainHeader = document.getElementById('mainHeader');
  window.addEventListener('scroll', () => {
    if (mainHeader) {
      if (window.scrollY > 40) {
        mainHeader.style.padding = '4px 0';
        mainHeader.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.7)';
      } else {
        mainHeader.style.padding = '0';
        mainHeader.style.boxShadow = 'none';
      }
    }
  }, { passive: true });

  // 8. PINNED HORIZONTAL SCROLL ANIMATION FOR THE FLACON ANTHOLOGY
  const pinnedSection = document.querySelector('.anthology-pinned-section');
  const stickyViewport = document.querySelector('.anthology-sticky-viewport');
  const anthologyPrevBtn = document.getElementById('anthologyPrevBtn');
  const anthologyNextBtn = document.getElementById('anthologyNextBtn');
  const progressBar = document.getElementById('anthologyScrollProgressBar');
  const indexBadge = document.getElementById('anthologyCurrentIndex');
  const totalBadge = document.getElementById('anthologyTotalCount');

  let isDesktopPinned = window.innerWidth > 992;
  let targetHorizontalX = 0;
  let actualHorizontalX = 0;

  window.updatePinnedAnthologyHeight = function () {
    if (!pinnedSection || !productsGrid) return;
    isDesktopPinned = window.innerWidth > 992;
    if (!isDesktopPinned) {
      pinnedSection.style.minHeight = 'auto';
      return;
    }
    const maxScroll = Math.max(0, productsGrid.scrollWidth - productsGrid.clientWidth);
    const verticalTravel = Math.max(1600, Math.round(maxScroll * 0.75));
    pinnedSection.style.minHeight = `calc(100vh + ${verticalTravel}px)`;
  };

  function updateAnthologyScroll() {
    if (!pinnedSection || !productsGrid || !isDesktopPinned) return;
    const rect = pinnedSection.getBoundingClientRect();
    const headerOffset = 80;
    const scrollableDistance = pinnedSection.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;
    const scrolledPx = headerOffset - rect.top;
    const progress = Math.min(Math.max(scrolledPx / scrollableDistance, 0), 1);
    const maxScroll = Math.max(0, productsGrid.scrollWidth - productsGrid.clientWidth);
    targetHorizontalX = progress * maxScroll;

    if (progressBar) progressBar.style.width = `${Math.max(5, progress * 100)}%`;
    const cardCount = productsGrid.children.length || 20;
    if (totalBadge) totalBadge.textContent = String(cardCount).padStart(2, '0');
    if (indexBadge) {
      const activeIdx = Math.min(cardCount, Math.floor(progress * (cardCount - 0.05)) + 1);
      indexBadge.textContent = String(activeIdx).padStart(2, '0');
    }
  }

  function renderAnthologyLoop() {
    if (isDesktopPinned && productsGrid) {
      const diff = targetHorizontalX - actualHorizontalX;
      if (Math.abs(diff) > 0.4) {
        actualHorizontalX += diff * 0.16;
        productsGrid.scrollLeft = actualHorizontalX;
      } else if (actualHorizontalX !== targetHorizontalX) {
        actualHorizontalX = targetHorizontalX;
        productsGrid.scrollLeft = actualHorizontalX;
      }
    }
    requestAnimationFrame(renderAnthologyLoop);
  }
  requestAnimationFrame(renderAnthologyLoop);

  window.addEventListener('scroll', updateAnthologyScroll, { passive: true });
  window.addEventListener('resize', () => {
    isDesktopPinned = window.innerWidth > 992;
    window.updatePinnedAnthologyHeight();
    updateAnthologyScroll();
  }, { passive: true });

  if (anthologyNextBtn && pinnedSection && productsGrid) {
    anthologyNextBtn.addEventListener('click', () => {
      if (isDesktopPinned) {
        const scrollableDistance = pinnedSection.offsetHeight - window.innerHeight;
        const maxScroll = Math.max(1, productsGrid.scrollWidth - productsGrid.clientWidth);
        const windowStep = (330 / maxScroll) * scrollableDistance;
        window.scrollBy({ top: windowStep, behavior: 'smooth' });
      } else {
        productsGrid.scrollBy({ left: 320, behavior: 'smooth' });
      }
    });
  }

  if (anthologyPrevBtn && pinnedSection && productsGrid) {
    anthologyPrevBtn.addEventListener('click', () => {
      if (isDesktopPinned) {
        const scrollableDistance = pinnedSection.offsetHeight - window.innerHeight;
        const maxScroll = Math.max(1, productsGrid.scrollWidth - productsGrid.clientWidth);
        const windowStep = (330 / maxScroll) * scrollableDistance;
        window.scrollBy({ top: -windowStep, behavior: 'smooth' });
      } else {
        productsGrid.scrollBy({ left: -320, behavior: 'smooth' });
      }
    });
  }

  setTimeout(() => {
    if (window.updatePinnedAnthologyHeight) {
      window.updatePinnedAnthologyHeight();
      updateAnthologyScroll();
    }
  }, 350);

  // 9. HERO FLACON HOTSPOT INTERACTION
  const heroHotspotBtn = document.getElementById('heroHotspotBtn');
  const heroHotspotPopover = document.getElementById('heroHotspotPopover');
  const closeHeroPopover = document.getElementById('closeHeroPopover');
  if (heroHotspotBtn && heroHotspotPopover) {
    heroHotspotBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      heroHotspotPopover.classList.toggle('active');
    });
    if (closeHeroPopover) {
      closeHeroPopover.addEventListener('click', (e) => {
        e.stopPropagation();
        heroHotspotPopover.classList.remove('active');
      });
    }
    document.addEventListener('click', (e) => {
      if (!heroHotspotPopover.contains(e.target) && !heroHotspotBtn.contains(e.target)) {
        heroHotspotPopover.classList.remove('active');
      }
    });
  }

  // 10. AUTOPLAY VIDEOS RECOVERY
  const heroRotatingVideo = document.getElementById('heroRotatingVideo');
  const sprayAutoplayVideo = document.getElementById('sprayAutoplayVideo');
  [heroRotatingVideo, sprayAutoplayVideo].forEach(video => {
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }
  });

  // INITIALIZE
  window.renderProductsCatalog('all');
  window.updateBundlePrices();
})();
