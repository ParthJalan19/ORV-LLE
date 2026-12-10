// ORVÉLLE Maison de Parfum - Interactive Scent Finder Quiz

(function () {
  const quizStep1 = document.getElementById('quizStep1');
  const quizStep2 = document.getElementById('quizStep2');
  const quizStep3 = document.getElementById('quizStep3');
  const quizResult = document.getElementById('quizResult');
  const progressSteps = document.querySelectorAll('.progress-step');
  const retakeBtn = document.getElementById('retakeQuizBtn');
  const resultAddToCartBtn = document.getElementById('resultAddToCartBtn');

  let userAura = 'regal';
  let userOccasion = 'evening';
  let userNote = 'oud';
  let matchedProduct = null;
  let currentStep = 1;

  // Step 1 Options
  if (quizStep1) {
    const cards = quizStep1.querySelectorAll('.quiz-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        userAura = card.dataset.val;

        setTimeout(() => {
          goToStep(2);
        }, 300);
      });
    });
  }

  // Step 2 Options
  if (quizStep2) {
    const cards = quizStep2.querySelectorAll('.quiz-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        userOccasion = card.dataset.val;

        setTimeout(() => {
          goToStep(3);
        }, 300);
      });
    });
  }

  // Step 3 Options
  if (quizStep3) {
    const cards = quizStep3.querySelectorAll('.quiz-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        userNote = card.dataset.val;

        setTimeout(() => {
          calculateAndShowResult();
        }, 350);
      });
    });
  }

  function goToStep(stepNum) {
    currentStep = stepNum;
    // Hide all steps
    if (quizStep1) quizStep1.classList.remove('active');
    if (quizStep2) quizStep2.classList.remove('active');
    if (quizStep3) quizStep3.classList.remove('active');
    if (quizResult) quizResult.style.display = 'none';

    // Update progress bar
    progressSteps.forEach(step => {
      const stepIndex = parseInt(step.dataset.step, 10);
      if (stepIndex <= stepNum) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    if (stepNum === 1 && quizStep1) quizStep1.classList.add('active');
    if (stepNum === 2 && quizStep2) quizStep2.classList.add('active');
    if (stepNum === 3 && quizStep3) quizStep3.classList.add('active');
  }

  // Back buttons & clickable progress steps
  document.querySelectorAll('.quiz-back-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetStep = parseInt(btn.dataset.back, 10);
      if (targetStep) goToStep(targetStep);
    });
  });

  progressSteps.forEach(step => {
    step.addEventListener('click', () => {
      const targetStep = parseInt(step.dataset.step, 10);
      if (targetStep && targetStep <= currentStep) {
        goToStep(targetStep);
      }
    });
  });

  function calculateAndShowResult() {
    if (quizStep1) quizStep1.classList.remove('active');
    if (quizStep2) quizStep2.classList.remove('active');
    if (quizStep3) quizStep3.classList.remove('active');

    // Score products
    let bestProduct = PRODUCTS[0];
    let highestScore = -1;

    PRODUCTS.forEach(p => {
      let score = 0;
      if (p.category === userNote) score += 40;
      if (p.mood && p.mood.includes(userAura)) score += 35;
      if (p.occasion && p.occasion.includes(userOccasion)) score += 25;

      if (score > highestScore) {
        highestScore = score;
        bestProduct = p;
      }
    });

    matchedProduct = bestProduct;

    // Populate Result Card
    const matchPct = Math.min(99, Math.max(91, 88 + Math.round(highestScore / 9)));
    const matchScoreEl = document.querySelector('.result-match-score');
    if (matchScoreEl) matchScoreEl.textContent = `${matchPct}% Affinity Match`;
    document.getElementById('resultBottleImg').src = matchedProduct.image;
    document.getElementById('resultCategory').textContent = matchedProduct.categoryName;
    document.getElementById('resultName').textContent = matchedProduct.name;
    document.getElementById('resultTagline').textContent = `"${matchedProduct.tagline}"`;

    document.getElementById('resultTop').textContent = matchedProduct.notes.top;
    document.getElementById('resultHeart').textContent = matchedProduct.notes.heart;
    document.getElementById('resultBase').textContent = matchedProduct.notes.base;

    if (resultAddToCartBtn) {
      resultAddToCartBtn.innerHTML = `<i class="fa-solid fa-bag-shopping"></i> Add to Bag (${window.formatPrice(matchedProduct.price)})`;
      resultAddToCartBtn.onclick = () => {
        window.addToCart(matchedProduct.id, '30ml', 1);
        window.openCart();
      };
    }

    if (quizResult) {
      quizResult.style.display = 'block';
    }
  }

  if (retakeBtn) {
    retakeBtn.addEventListener('click', () => {
      goToStep(1);
    });
  }

  window.openScentFinder = function () {
    const sec = document.getElementById('scentFinder');
    if (sec) {
      sec.scrollIntoView({ behavior: 'smooth' });
    }
  };
})();
