/* ==========================================================================
   InfraTester - Teste de Mouse
   ========================================================================== */

window.MouseTest = (() => {
  const stage = document.getElementById('mouseStage');
  const pointer = document.getElementById('mousePointer');
  const coordsX = document.getElementById('mouseX');
  const coordsY = document.getElementById('mouseY');

  const btnResults = {
    left: document.querySelector('[data-btn="left"]'),
    right: document.querySelector('[data-btn="right"]'),
    middle: document.querySelector('[data-btn="middle"]'),
    back: document.querySelector('[data-btn="back"]'),
    forward: document.querySelector('[data-btn="forward"]')
  };

  let isOverStage = false;

  function setBtnActive(btn, active) {
    if (!btn) return;
    if (active) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  }

  function init() {
    if (!stage || !pointer || !coordsX || !coordsY) return;

    const map = {
      0: 'left',
      1: 'middle',
      2: 'right',
      3: 'back',
      4: 'forward'
    };

    // Mouse move
    stage.addEventListener('mousemove', (e) => {
      if (!isOverStage) return;
      const rect = stage.getBoundingClientRect();
      const x = Math.round(e.clientX - rect.left);
      const y = Math.round(e.clientY - rect.top);
      pointer.style.left = `${x - 14}px`;
      pointer.style.top = `${y - 14}px`;
      pointer.style.opacity = '1';
      coordsX.textContent = x;
      coordsY.textContent = y;
    });

    stage.addEventListener('mouseenter', () => {
      isOverStage = true;
      pointer.style.opacity = '1';
      stage.classList.add('active');
    });

    stage.addEventListener('mouseleave', () => {
      isOverStage = false;
      pointer.style.opacity = '0';
      stage.classList.remove('active');
      // Reset buttons
      Object.values(btnResults).forEach(btn => btn?.classList.remove('active'));
    });

    // Mouse buttons
    stage.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const btn = map[e.button];
      if (btn && btnResults[btn]) {
        setBtnActive(btnResults[btn], true);
      }
    });

    stage.addEventListener('mouseup', (e) => {
      const btn = map[e.button];
      if (btn && btnResults[btn]) {
        setBtnActive(btnResults[btn], false);
      }
    });

    // Context menu prevention
    stage.addEventListener('contextmenu', (e) => e.preventDefault());

    // Wheel
    stage.addEventListener('wheel', (e) => {
      // Just visual feedback for scroll
    }, { passive: true });

    // Keyboard accessibility
    stage.setAttribute('tabindex', '0');
    stage.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        const rect = stage.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        pointer.style.left = `${centerX - 14}px`;
        pointer.style.top = `${centerY - 14}px`;
        coordsX.textContent = centerX;
        coordsY.textContent = centerY;
        if (window.showToast) window.showToast('Clique simulado no centro', 'info');
      }
    });
  }

  return { init };
})();