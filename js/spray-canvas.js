// ORVÉLLE Maison de Parfum - The Atomizer Mist Canvas Engine

(function () {
  const canvas = document.getElementById('sprayCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const slider = document.getElementById('spraySlider');
  const frameCounter = document.getElementById('sprayFrameCounter');
  const loader = document.getElementById('sprayLoader');
  const progressText = document.getElementById('sprayProgressText');
  const atomizeBtn = document.getElementById('atomizeTriggerBtn');
  const sprayTag = document.getElementById('sprayTag');

  const TOTAL_FRAMES = 190;
  const images = [];
  let loadedCount = 0;
  let currentFrame = 1;
  let targetFrame = 1;
  let isSpraying = false;
  let sprayInterval = null;

  // Web Audio Context for realistic mist hiss
  let audioCtx = null;
  let noiseNode = null;
  let filterNode = null;
  let gainNode = null;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
  }

  function startMistSound() {
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    try {
      // White noise buffer
      const bufferSize = audioCtx.sampleRate * 2;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.15;
      }

      noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = buffer;
      noiseNode.loop = true;

      // Bandpass filter for soft air spray timbre
      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = 'bandpass';
      filterNode.frequency.setValueAtTime(3200, audioCtx.currentTime);
      filterNode.Q.setValueAtTime(1.8, audioCtx.currentTime);

      gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.1);

      noiseNode.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      noiseNode.start();
    } catch (e) {
      // Audio fallback silent
    }
  }

  function stopMistSound() {
    if (gainNode && audioCtx) {
      try {
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
        setTimeout(() => {
          if (noiseNode) {
            noiseNode.stop();
            noiseNode.disconnect();
            noiseNode = null;
          }
        }, 160);
      } catch (e) {}
    }
  }

  function getFramePath(index) {
    const padded = String(index).padStart(3, '0');
    return `assets/frames/spray/ezgif-frame-${padded}.jpg`;
  }

  function preloadImages() {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        const percent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
        if (progressText) {
          progressText.textContent = `Priming Atomizer Chamber... ${percent}%`;
        }

        if (i === 1) {
          renderFrame(1);
        }

        if (loadedCount >= TOTAL_FRAMES && loader) {
          loader.style.opacity = '0';
          setTimeout(() => { loader.style.display = 'none'; }, 500);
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
      frameCounter.textContent = `Frame: ${String(index).padStart(2, '0')} / ${TOTAL_FRAMES}`;
    }

    // Dynamic tag text based on spray progress
    if (sprayTag) {
      if (index < 40) {
        sprayTag.innerHTML = `
          <span class="tag-title">0.07ml Chamber Primed</span>
          <span class="tag-sub">Awaiting Atomizer Trigger Release</span>
        `;
      } else if (index < 120) {
        sprayTag.innerHTML = `
          <span class="tag-title">Golden Micro-Aerosol Mist</span>
          <span class="tag-sub">Top Notes: Rare Golden Saffron & Calabrian Bergamot</span>
        `;
      } else {
        sprayTag.innerHTML = `
          <span class="tag-title">Full Olfactory Cloud</span>
          <span class="tag-sub">Heart Notes: Aged Cambodian Oud & Bulgarian Rose</span>
        `;
      }
    }
  }

  function loop() {
    if (Math.abs(targetFrame - currentFrame) > 0.05) {
      currentFrame += (targetFrame - currentFrame) * 0.22;
      renderFrame(currentFrame);
    }
    requestAnimationFrame(loop);
  }

  // Atomizer Press & Hold Interaction
  function startSpray() {
    if (isSpraying) return;
    isSpraying = true;
    startMistSound();
    if (atomizeBtn) {
      atomizeBtn.classList.add('active');
    }

    // Loop through frames
    if (targetFrame >= TOTAL_FRAMES - 5) {
      targetFrame = 1;
    }

    sprayInterval = setInterval(() => {
      targetFrame += 2;
      if (targetFrame >= TOTAL_FRAMES) {
        targetFrame = TOTAL_FRAMES;
        stopSpray();
      }
    }, 28);
  }

  function stopSpray() {
    isSpraying = false;
    stopMistSound();
    if (atomizeBtn) {
      atomizeBtn.classList.remove('active');
    }
    if (sprayInterval) {
      clearInterval(sprayInterval);
      sprayInterval = null;
    }
  }

  if (atomizeBtn) {
    // Mouse events
    atomizeBtn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      startSpray();
    });

    window.addEventListener('mouseup', () => {
      if (isSpraying) stopSpray();
    });

    // Touch events for mobile
    atomizeBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      startSpray();
    }, { passive: false });

    window.addEventListener('touchend', () => {
      if (isSpraying) stopSpray();
    });
  }

  if (slider) {
    slider.addEventListener('input', (e) => {
      stopSpray();
      targetFrame = parseInt(e.target.value, 10);
    });
  }

  preloadImages();
  loop();
})();
