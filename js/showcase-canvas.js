// ORVÉLLE Maison de Parfum - 360° Flacon Showcase Canvas Engine

(function () {
  const canvas = document.getElementById('showcaseCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const slider = document.getElementById('showcaseSlider');
  const frameCounter = document.getElementById('frameCounter');
  const loader = document.getElementById('showcaseLoader');
  const progressText = document.getElementById('showcaseProgressText');
  const playBtn = document.getElementById('showcasePlayBtn');
  const resetBtn = document.getElementById('showcaseResetBtn');
  const container = document.getElementById('showcaseContainer');

  const TOTAL_FRAMES = 238;
  const images = [];
  let loadedCount = 0;
  let currentFrame = 1;
  let targetFrame = 1;
  let isPlaying = false;
  let playInterval = null;
  let isDragging = false;
  let startX = 0;
  let startFrame = 1;

  // Format frame number with 3 digits
  function getFramePath(index) {
    const padded = String(index).padStart(3, '0');
    return `assets/frames/showcase/ezgif-frame-${padded}.jpg`;
  }

  // Preload initial batch and then load rest
  function preloadImages() {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
        if (progressText) {
          progressText.textContent = `Summoning Haute Flacon... ${percent}%`;
        }

        // Draw first frame as soon as frame 1 arrives
        if (i === 1) {
          renderFrame(1);
        }

        if (loadedCount >= TOTAL_FRAMES) {
          if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => { loader.style.display = 'none'; }, 500);
          }
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount >= TOTAL_FRAMES && loader) {
          loader.style.opacity = '0';
          setTimeout(() => { loader.style.display = 'none'; }, 500);
        }
      };
      images[i] = img;
    }
  }

  function renderFrame(frameNum) {
    const index = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frameNum)));
    const img = images[index];
    if (img && img.complete && img.naturalWidth !== 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
    
    currentFrame = index;
    if (slider) slider.value = index;
    if (frameCounter) {
      frameCounter.textContent = `${String(index).padStart(2, '0')} / ${TOTAL_FRAMES}`;
    }

    // Update hotspots visibility
    updateHotspots(index);
  }

  function updateHotspots(frame) {
    const pinCap = document.getElementById('pinCap');
    const pinGlass = document.getElementById('pinGlass');
    const pinExtrait = document.getElementById('pinExtrait');

    // Show pins when bottle is near front/key angles
    const isFrontAngle = (frame >= 1 && frame <= 40) || (frame >= 210 && frame <= 238);
    const isProfileAngle = (frame >= 60 && frame <= 140);

    if (pinCap) pinCap.style.display = isFrontAngle ? 'block' : 'none';
    if (pinGlass) pinGlass.style.display = (isFrontAngle || isProfileAngle) ? 'block' : 'none';
    if (pinExtrait) pinExtrait.style.display = isFrontAngle ? 'block' : 'none';
  }

  // Animation Loop for smooth Lerp
  function loop() {
    if (Math.abs(targetFrame - currentFrame) > 0.05) {
      currentFrame += (targetFrame - currentFrame) * 0.18;
      renderFrame(currentFrame);
    }
    requestAnimationFrame(loop);
  }

  // Event Listeners
  if (slider) {
    slider.addEventListener('input', (e) => {
      targetFrame = parseInt(e.target.value, 10);
      stopAutoPlay();
    });
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (isPlaying) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      stopAutoPlay();
      targetFrame = 1;
    });
  }

  function startAutoPlay() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause Rotation';
    playInterval = setInterval(() => {
      targetFrame++;
      if (targetFrame > TOTAL_FRAMES) targetFrame = 1;
    }, 40);
  }

  function stopAutoPlay() {
    isPlaying = false;
    if (playBtn) playBtn.innerHTML = '<i class="fa-solid fa-play"></i> Auto-Rotate';
    if (playInterval) {
      clearInterval(playInterval);
      playInterval = null;
    }
  }

  // Drag interaction on canvas
  if (container) {
    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startFrame = targetFrame;
      stopAutoPlay();
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX;
      const sensitivity = 0.45;
      let newFrame = Math.round(startFrame + deltaX * sensitivity);
      
      // Wrap around 1..TOTAL_FRAMES
      while (newFrame > TOTAL_FRAMES) newFrame -= TOTAL_FRAMES;
      while (newFrame < 1) newFrame += TOTAL_FRAMES;

      targetFrame = newFrame;
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch support for mobile
    container.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        startX = e.touches[0].clientX;
        startFrame = targetFrame;
        stopAutoPlay();
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - startX;
      const sensitivity = 0.5;
      let newFrame = Math.round(startFrame + deltaX * sensitivity);

      while (newFrame > TOTAL_FRAMES) newFrame -= TOTAL_FRAMES;
      while (newFrame < 1) newFrame += TOTAL_FRAMES;

      targetFrame = newFrame;
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  // Scroll Sync: when user scrolls past showcase section, gently rotate bottle
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (isDragging || isPlaying) return;
    const rect = showcaseSectionRect();
    if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
      const scrollDelta = window.scrollY - lastScrollY;
      targetFrame += scrollDelta * 0.15;
      if (targetFrame > TOTAL_FRAMES) targetFrame = 1;
      if (targetFrame < 1) targetFrame = TOTAL_FRAMES;
    }
    lastScrollY = window.scrollY;
  }, { passive: true });

  function showcaseSectionRect() {
    const sec = document.getElementById('showcase');
    return sec ? sec.getBoundingClientRect() : null;
  }

  // Initialize
  preloadImages();
  loop();

  // Export for external trigger
  window.setShowcaseFrame = function (frame) {
    targetFrame = frame;
    stopAutoPlay();
    const presetBtns = document.querySelectorAll('.angle-preset-btn');
    presetBtns.forEach(btn => {
      btn.classList.remove('active');
      if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(String(frame))) {
        btn.classList.add('active');
      }
    });
  };
})();
