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

  // Bundle Builder State (Default: Glory Oud $185, Dubai Gold $210, Ice Breeze $165 -> lowest is Ice Breeze)
  let bundleSlotIds = ['glory-oud', 'dubai-gold', 'ice-breeze'];
  let activePickingSlot = 1;
  let currentFreeSlotIndex = 2;

  // Luxury Toast Helper
  let toastTimer = null;
  window.showToast = function (message) {
    const toast = document.getElementById('luxuryToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3400);
  };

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
          <img src="${p.image}" alt="${p.name}" class="card-bottle-img" loading="lazy" decoding="async">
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

  // 3. BUY 2 GET 1 FREE (TRIO BUILDER — LOWEST PRICED FLACON AUTOMATICALLY COMPLIMENTARY)
  window.updateBundlePrices = function () {
    const slots = bundleSlotIds.map(id => PRODUCTS.find(p => p.id === id));
    if (slots.some(p => !p)) return;

    // Find lowest-priced flacon (on tie, prefer the last slot so Slot 3 stays intuitive)
    let freeIdx = 0;
    for (let i = 1; i < slots.length; i++) {
      if (slots[i].price <= slots[freeIdx].price) {
        freeIdx = i;
      }
    }
    currentFreeSlotIndex = freeIdx;

    slots.forEach((p, idx) => {
      const slotNum = idx + 1;
      const isFree = idx === freeIdx;
      const slotEl = document.getElementById(`bundleSlot${slotNum}`);
      const badgeEl = document.getElementById(`slotBadge${slotNum}`);
      const imgEl = document.getElementById(`slotImg${slotNum}`);
      const titleEl = document.getElementById(`slotTitle${slotNum}`);
      const priceEl = document.getElementById(`slotPrice${slotNum}`);
      const btnEl = document.getElementById(`slotBtn${slotNum}`);

      if (slotEl) slotEl.classList.toggle('free-slot', isFree);
      if (badgeEl) {
        badgeEl.classList.toggle('free-badge', isFree);
        badgeEl.textContent = isFree
          ? `FLACON ${slotNum} · COMPLIMENTARY`
          : `FLACON ${slotNum}`;
      }
      if (imgEl) imgEl.src = p.image;
      if (titleEl) titleEl.textContent = p.name;
      if (priceEl) {
        priceEl.classList.toggle('free-strikethrough', isFree);
        priceEl.innerHTML = isFree
          ? `<del>${window.formatPrice(p.price)}</del> <strong>Complimentary</strong>`
          : window.formatPrice(p.price);
      }
      if (btnEl) {
        btnEl.textContent = 'Change Scent';
      }
    });

    const originalTotal = slots.reduce((sum, p) => sum + p.price, 0);
    const savings = slots[freeIdx].price;
    const discountedTotal = originalTotal - savings;

    const origEl = document.getElementById('bundleOriginalTotal');
    const discEl = document.getElementById('bundleDiscountedTotal');
    const saveEl = document.getElementById('bundleSaveTag') || document.querySelector('.save-tag');
    if (origEl) origEl.textContent = window.formatPrice(originalTotal);
    if (discEl) discEl.textContent = window.formatPrice(discountedTotal);
    if (saveEl) saveEl.textContent = `Complimentary value ${window.formatPrice(savings)}`;
  };

  // Slot Picker Modal
  const slotPickerModal = document.getElementById('slotPickerModal');
  const closeSlotPickerBtn = document.getElementById('closeSlotPicker');
  const pickerProductsGrid = document.getElementById('pickerProductsGrid');
  const pickerSlotNum = document.getElementById('pickerSlotNum');

  window.closeSlotPicker = function () {
    if (slotPickerModal) slotPickerModal.classList.remove('show');
    if (backdropOverlay) backdropOverlay.classList.remove('show');
  };

  window.openSlotPicker = function (slotIndex) {
    activePickingSlot = slotIndex;
    if (pickerSlotNum) pickerSlotNum.textContent = slotIndex;

    if (pickerProductsGrid) {
      pickerProductsGrid.innerHTML = PRODUCTS.map(p => `
        <div class="picker-item" onclick="selectSlotProduct('${p.id}')">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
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
    window.closeSlotPicker();
  };

  if (closeSlotPickerBtn) {
    closeSlotPickerBtn.addEventListener('click', window.closeSlotPicker);
  }

  // Add Trio Bundle to Bag (lowest-priced flacon is automatically complimentary)
  const addBundleToBagBtn = document.getElementById('addBundleToBagBtn');
  if (addBundleToBagBtn) {
    addBundleToBagBtn.addEventListener('click', () => {
      bundleSlotIds.forEach((id, idx) => {
        window.addToCart(id, '30ml', 1, idx === currentFreeSlotIndex);
      });
      window.showToast('Your Curated 3-Flacon Trio has been added with the lowest-priced flacon complimentary.');
      window.openCart();
    });
  }

  // 4. INSTANT SEARCH MODAL
  window.closeSearchModal = function () {
    if (searchModal) searchModal.classList.remove('show');
  };

  if (searchTriggerBtn && searchModal) {
    searchTriggerBtn.addEventListener('click', () => {
      searchModal.classList.add('show');
      if (fragranceSearchInput) fragranceSearchInput.focus();
    });
  }

  if (closeSearchModalBtn && searchModal) {
    closeSearchModalBtn.addEventListener('click', window.closeSearchModal);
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
          <div class="picker-item" onclick="closeSearchModal(); openProductModal('${p.id}')">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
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

  // 7. HEADER SCROLL SHADOW (throttled via class/state flag)
  const mainHeader = document.getElementById('mainHeader');
  let headerScrolled = false;
  window.addEventListener('scroll', () => {
    if (!mainHeader) return;
    const isScrolled = window.scrollY > 40;
    if (isScrolled !== headerScrolled) {
      headerScrolled = isScrolled;
      mainHeader.style.padding = isScrolled ? '4px 0' : '0';
      mainHeader.style.boxShadow = isScrolled ? '0 10px 30px rgba(0, 0, 0, 0.7)' : 'none';
    }
  }, { passive: true });

  // 8. PINNED HORIZONTAL SCROLL ANIMATION FOR THE FLACON ANTHOLOGY (DEMAND-DRIVEN rAF)
  const pinnedSection = document.querySelector('.anthology-pinned-section');
  const anthologyPrevBtn = document.getElementById('anthologyPrevBtn');
  const anthologyNextBtn = document.getElementById('anthologyNextBtn');
  const progressBar = document.getElementById('anthologyScrollProgressBar');
  const indexBadge = document.getElementById('anthologyCurrentIndex');
  const totalBadge = document.getElementById('anthologyTotalCount');

  let isDesktopPinned = window.innerWidth > 992;
  let targetHorizontalX = 0;
  let actualHorizontalX = 0;
  let cachedMaxScroll = 0;
  let cachedScrollableDist = 0;
  let anthologyRafId = null;

  window.updatePinnedAnthologyHeight = function () {
    if (!pinnedSection || !productsGrid) return;
    isDesktopPinned = window.innerWidth > 992;
    if (!isDesktopPinned) {
      pinnedSection.style.minHeight = 'auto';
      cachedMaxScroll = 0;
      cachedScrollableDist = 0;
      return;
    }
    cachedMaxScroll = Math.max(0, productsGrid.scrollWidth - productsGrid.clientWidth);
    const verticalTravel = Math.max(1500, Math.round(cachedMaxScroll * 0.72));
    pinnedSection.style.minHeight = `calc(100vh + ${verticalTravel}px)`;
    cachedScrollableDist = Math.max(1, pinnedSection.offsetHeight - window.innerHeight);
  };

  function startAnthologyRaf() {
    if (anthologyRafId !== null) return;
    anthologyRafId = requestAnimationFrame(stepAnthologyScroll);
  }

  function stepAnthologyScroll() {
    anthologyRafId = null;
    if (!isDesktopPinned || !productsGrid) return;
    const diff = targetHorizontalX - actualHorizontalX;
    if (Math.abs(diff) > 0.5) {
      actualHorizontalX += diff * 0.22;
      productsGrid.scrollLeft = actualHorizontalX;
      anthologyRafId = requestAnimationFrame(stepAnthologyScroll);
    } else if (actualHorizontalX !== targetHorizontalX) {
      actualHorizontalX = targetHorizontalX;
      productsGrid.scrollLeft = actualHorizontalX;
    }
  }

  function updateAnthologyScroll() {
    if (!pinnedSection || !productsGrid || !isDesktopPinned) return;
    const rect = pinnedSection.getBoundingClientRect();
    // Skip work completely when Anthology section is well outside viewport
    if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

    const headerOffset = 80;
    const scrollableDistance = cachedScrollableDist || (pinnedSection.offsetHeight - window.innerHeight);
    if (scrollableDistance <= 0) return;
    const scrolledPx = headerOffset - rect.top;
    const progress = Math.min(Math.max(scrolledPx / scrollableDistance, 0), 1);
    const maxScroll = cachedMaxScroll || Math.max(0, productsGrid.scrollWidth - productsGrid.clientWidth);
    targetHorizontalX = progress * maxScroll;
    startAnthologyRaf();

    if (progressBar) progressBar.style.width = `${Math.max(5, progress * 100)}%`;
    const cardCount = productsGrid.children.length || 20;
    if (totalBadge) totalBadge.textContent = String(cardCount).padStart(2, '0');
    if (indexBadge) {
      const activeIdx = Math.min(cardCount, Math.floor(progress * (cardCount - 0.05)) + 1);
      indexBadge.textContent = String(activeIdx).padStart(2, '0');
    }
  }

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

  // 10. SMART VIEWPORT-AWARE VIDEO & MARQUEE PLAYBACK + CACHE-FAILURE RECOVERY
  const heroRotatingVideo = document.getElementById('heroRotatingVideo');
  const sprayAutoplayVideo = document.getElementById('sprayAutoplayVideo');
  const testimonialsTrack = document.getElementById('testimonialsTrack');

  function attachVideoRecovery(video) {
    if (!video) return;
    const retryWithCacheBust = () => {
      if (video.dataset.retried === '1') return;
      video.dataset.retried = '1';
      const source = video.querySelector('source');
      const rawSrc = (source ? source.getAttribute('src') : video.getAttribute('src')) || '';
      if (!rawSrc) return;
      const cleanSrc = rawSrc.split('?')[0];
      const freshSrc = `${cleanSrc}?cb=${Date.now()}`;
      if (source) {
        source.setAttribute('src', freshSrc);
      } else {
        video.setAttribute('src', freshSrc);
      }
      video.muted = true;
      video.load();
      video.play().catch(() => {});
    };

    video.addEventListener('error', retryWithCacheBust);
    const sourceEl = video.querySelector('source');
    if (sourceEl) {
      sourceEl.addEventListener('error', retryWithCacheBust);
    }
  }

  [heroRotatingVideo, sprayAutoplayVideo].forEach(attachVideoRecovery);

  if ('IntersectionObserver' in window) {
    const mediaObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const el = entry.target;
        if (el.tagName === 'VIDEO') {
          if (entry.isIntersecting) {
            el.muted = true;
            if (el.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
              el.load();
            }
            el.play().catch(() => {});
          } else if (!el.paused && el.readyState >= 2) {
            el.pause();
          }
        } else if (el === testimonialsTrack) {
          el.classList.toggle('is-paused', !entry.isIntersecting);
        }
      });
    }, { threshold: 0.05 });

    [heroRotatingVideo, sprayAutoplayVideo].forEach(v => {
      if (v) mediaObserver.observe(v);
    });
    if (testimonialsTrack) mediaObserver.observe(testimonialsTrack);
  } else {
    [heroRotatingVideo, sprayAutoplayVideo].forEach(video => {
      if (video) {
        video.muted = true;
        video.play().catch(() => {});
      }
    });
  }

  // 10B. DYNAMIC MIST RITUAL INTERACTIVE STAGES & VIDEO SYNC
  const sprayStageTabs = document.querySelectorAll('#sprayStageTabs .disp-pill');
  const sprayReadout = document.getElementById('sprayStageReadout');
  const sprayReadoutLabel = document.getElementById('sprayReadoutLabel');
  const sprayReadoutNotes = document.getElementById('sprayReadoutNotes');
  const sprayReadoutMetric = document.getElementById('sprayReadoutMetric');
  const triggerMistBtn = document.getElementById('triggerMistBtn');
  const sprayMistFlash = document.getElementById('sprayMistFlash');

  const SPRAY_STAGES = [
    {
      label: 'OPENING NOTES (0–30 MIN)',
      notes: 'Saffron · Calabrian Bergamot · Nutmeg',
      metric: 'Crisp First Impression',
      videoRatio: 0.08
    },
    {
      label: 'HEART NOTES (1–6 HRS)',
      notes: 'Cambodian Oud · Damask Rose · Labdanum',
      metric: 'Balanced Sillage',
      videoRatio: 0.45
    },
    {
      label: 'BASE DRYDOWN (6–18 HRS)',
      notes: 'Warm Amber · Smoked Cedar · Musk',
      metric: 'Close Skin Finish',
      videoRatio: 0.78
    }
  ];

  let activeSprayStage = 0;
  let sprayManualLockUntil = 0;

  function setSprayStage(stageIdx, fromUser = false) {
    if (stageIdx < 0 || stageIdx >= SPRAY_STAGES.length) return;
    const changed = stageIdx !== activeSprayStage;
    activeSprayStage = stageIdx;

    sprayStageTabs.forEach((tab, idx) => {
      const isActive = idx === stageIdx;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    if (changed && sprayReadout) {
      const data = SPRAY_STAGES[stageIdx];
      sprayReadout.classList.add('is-switching');
      setTimeout(() => {
        if (sprayReadoutLabel) sprayReadoutLabel.textContent = data.label;
        if (sprayReadoutNotes) sprayReadoutNotes.textContent = data.notes;
        if (sprayReadoutMetric) sprayReadoutMetric.innerHTML = data.metric;
        sprayReadout.classList.remove('is-switching');
      }, 150);
    }

    if (fromUser) {
      sprayManualLockUntil = Date.now() + 4500;
      if (sprayAutoplayVideo && isFinite(sprayAutoplayVideo.duration) && sprayAutoplayVideo.duration > 0) {
        sprayAutoplayVideo.currentTime = sprayAutoplayVideo.duration * SPRAY_STAGES[stageIdx].videoRatio;
        sprayAutoplayVideo.play().catch(() => {});
      }
    }
  }

  sprayStageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.dataset.stage, 10);
      setSprayStage(idx, true);
    });
  });

  if (sprayAutoplayVideo) {
    sprayAutoplayVideo.addEventListener('timeupdate', () => {
      if (Date.now() < sprayManualLockUntil) return;
      if (!isFinite(sprayAutoplayVideo.duration) || sprayAutoplayVideo.duration <= 0) return;
      const ratio = sprayAutoplayVideo.currentTime / sprayAutoplayVideo.duration;
      const stageIdx = ratio < 0.33 ? 0 : ratio < 0.67 ? 1 : 2;
      if (stageIdx !== activeSprayStage) {
        setSprayStage(stageIdx, false);
      }
      // Smoothly update active pill progress bar
      const activePillFill = sprayStageTabs[stageIdx]?.querySelector('.disp-progress-fill');
      if (activePillFill) {
        const segStart = stageIdx * 0.333;
        const segPct = Math.min(100, Math.max(8, ((ratio - segStart) / 0.333) * 100));
        activePillFill.style.width = `${segPct}%`;
      }
    });
  }

  if (triggerMistBtn) {
    triggerMistBtn.addEventListener('click', () => {
      setSprayStage(0, true);
      if (sprayAutoplayVideo) {
        sprayAutoplayVideo.currentTime = 0;
        sprayAutoplayVideo.play().catch(() => {});
      }
      if (sprayMistFlash) {
        sprayMistFlash.classList.add('burst');
        setTimeout(() => sprayMistFlash.classList.remove('burst'), 520);
      }
    });
  }

  // 11. DYNAMIC OCCASION COUNTS SYNC
  document.querySelectorAll('[data-family-count]').forEach(el => {
    const fam = el.dataset.familyCount;
    const count = PRODUCTS.filter(p => p.category === fam).length;
    el.textContent = `${count} Fragrance${count === 1 ? '' : 's'}`;
  });

  // 12. DISCOVERY COFFRET & LAYERING PAIRINGS
  const addCoffretBtn = document.getElementById('addCoffretBtn');
  if (addCoffretBtn) {
    addCoffretBtn.addEventListener('click', () => {
      if (window.addCustomItemToCart) {
        window.addCustomItemToCart({
          id: 'discovery-coffret-5x2ml',
          name: '5×2ml Discovery Coffret',
          image: 'assets/bottles_transparent/glory-oud.png',
          category: 'Atelier Sampling Vault',
          size: '5×2ml + $45 Voucher',
          price: 45
        });
      }
      window.showToast('5×2ml Discovery Coffret added to your bag with $45 redeemable credit.');
      window.openCart();
    });
  }

  window.addLayeringPair = function (id1, id2) {
    window.addToCart(id1, '30ml', 1, false);
    window.addToCart(id2, '30ml', 1, false);
    const p1 = PRODUCTS.find(p => p.id === id1);
    const p2 = PRODUCTS.find(p => p.id === id2);
    window.showToast(`Layering duo added: ${p1 ? p1.name : id1} + ${p2 ? p2.name : id2}.`);
    window.openCart();
  };

  // 13. FAQ ACCORDION
  const faqItems = document.querySelectorAll('#faqAccordion .faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      faqItems.forEach(other => {
        other.classList.remove('active');
        const otherTrigger = other.querySelector('.faq-trigger');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 14. SCROLL REVEAL ENGINE (INTERSECTION OBSERVER)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // 15. TOP SCROLL PROGRESS BAR & OPTIMIZED LENIS SMOOTH SCROLL
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  let scrollProgressRaf = false;
  function updateScrollProgressBar() {
    if (!scrollProgressBar || scrollProgressRaf) return;
    scrollProgressRaf = true;
    requestAnimationFrame(() => {
      scrollProgressRaf = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      scrollProgressBar.style.width = `${pct}%`;
    });
  }
  window.addEventListener('scroll', updateScrollProgressBar, { passive: true });
  updateScrollProgressBar();

  let lenisInstance = null;
  function initSmoothScroll() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof window.Lenis !== 'function') return;

    lenisInstance = new window.Lenis({
      lerp: 0.11,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      syncTouch: false
    });

    lenisInstance.on('scroll', () => {
      updateAnthologyScroll();
      updateScrollProgressBar();
    });

    function lenisRaf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(lenisRaf);
    }
    requestAnimationFrame(lenisRaf);

    // Smooth anchor links via Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target && lenisInstance) {
          e.preventDefault();
          lenisInstance.scrollTo(target, { offset: -76, duration: 1.0 });
        }
      });
    });
  }

  if (document.readyState === 'complete') {
    initSmoothScroll();
  } else {
    window.addEventListener('load', initSmoothScroll);
  }

  // INITIALIZE
  window.renderProductsCatalog('all');
  window.updateBundlePrices();
})();
