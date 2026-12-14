/* ==========================================================================
   InfraTester - Teclado ABNT2 Completo (Layout Físico Real Contínuo)
   TODAS as teclas, SEM espaços, stagger correto, numpad integrado
   ========================================================================== */

window.KeyboardTest = (() => {
  // ==========================================================================
  // Layout COMPLETO - 8 Linhas Contínuas (Teclado Físico Real)
  // Cada linha inclui: Área Principal + Cluster Navegação + Numpad
  // ==========================================================================
  const ROWS = [
    // LINHA 1: Funções + Ins/Home/PgUp + NumLock/./*/-
    {
      className: 'kbd-row row-func',
      keys: [
        // Funções
        { code: 'Escape', label: 'ESC', width: 'std' },
        { code: 'F1', label: 'F1' }, { code: 'F2', label: 'F2' }, { code: 'F3', label: 'F3' },
        { code: 'F4', label: 'F4' }, { code: 'F5', label: 'F5' }, { code: 'F6', label: 'F6' },
        { code: 'F7', label: 'F7' }, { code: 'F8', label: 'F8' }, { code: 'F9', label: 'F9' },
        { code: 'F10', label: 'F10' }, { code: 'F11', label: 'F11' }, { code: 'F12', label: 'F12' },
        { code: 'PrintScreen', label: 'PRT\nSC' },
        { code: 'ScrollLock', label: 'SCR\nLK' },
        { code: 'PauseBreak', label: 'PAU\nSE' },
        // Cluster Navegação (esquerda do numpad)
        { code: 'Insert', label: 'INS', width: 'nav' },
        { code: 'Home', label: 'HOME', width: 'nav' },
        { code: 'PageUp', label: 'PGUP', width: 'nav' },
        // Numpad topo
        { code: 'NumLock', label: 'NUM\nLK', width: 'std' },
        { code: 'NumpadDivide', label: '/' },
        { code: 'NumpadMultiply', label: '*' },
        { code: 'NumpadSubtract', label: '-' }
      ]
    },
    // LINHA 2: Números + Backspace + Del/End/PgDn + 7/8/9/+
    {
      className: 'kbd-row row-numbers',
      keys: [
        // Números
        { code: 'Backtick', label: '\`\n~' },
        { code: 'Digit1', label: '1\n!' }, { code: 'Digit2', label: '2\n@' },
        { code: 'Digit3', label: '3\n#' }, { code: 'Digit4', label: '4\n$' },
        { code: 'Digit5', label: '5\n%' }, { code: 'Digit6', label: '6\n¶' },
        { code: 'Digit7', label: '7\n&' }, { code: 'Digit8', label: '8\n*' },
        { code: 'Digit9', label: '9\n(' }, { code: 'Digit0', label: '0\n)' },
        { code: 'Minus', label: '-\n_' }, { code: 'Equal', label: '=\n+' },
        { code: 'Backspace', label: '←', width: 'bs' },
        // Cluster Navegação
        { code: 'Delete', label: 'DEL', width: 'nav' },
        { code: 'End', label: 'END', width: 'nav' },
        { code: 'PageDown', label: 'PGDN', width: 'nav' },
        // Numpad 7/8/9/+
        { code: 'Numpad7', label: '7' },
        { code: 'Numpad8', label: '8' },
        { code: 'Numpad9', label: '9' },
        { code: 'NumpadAdd', label: '+', width: 'numpadPlus', tall: true }
      ]
    },
    // LINHA 3: QWERTY + 4/5/6
    {
      className: 'kbd-row row-qwerty',
      keys: [
        // QWERTY
        { code: 'Tab', label: 'TAB', width: 'tab' },
        { code: 'KeyQ', label: 'Q' }, { code: 'KeyW', label: 'W' },
        { code: 'KeyE', label: 'E' }, { code: 'KeyR', label: 'R' },
        { code: 'KeyT', label: 'T' }, { code: 'KeyY', label: 'Y' },
        { code: 'KeyU', label: 'U' }, { code: 'KeyI', label: 'I' },
        { code: 'KeyO', label: 'O' }, { code: 'KeyP', label: 'P' },
        { code: 'Quote', label: "'" },
        { code: 'BracketLeft', label: '[' },
        { code: 'BracketRight', label: ']' },
        { code: 'Backslash', label: '\\\n|' },
        // Numpad 4/5/6
        { code: 'Numpad4', label: '4' },
        { code: 'Numpad5', label: '5' },
        { code: 'Numpad6', label: '6' }
      ]
    },
    // LINHA 4: ASDF + 1/2/3
    {
      className: 'kbd-row row-asdf',
      keys: [
        // ASDF
        { code: 'CapsLock', label: 'CAPS', width: 'caps' },
        { code: 'KeyA', label: 'A' }, { code: 'KeyS', label: 'S' },
        { code: 'KeyD', label: 'D' }, { code: 'KeyF', label: 'F' },
        { code: 'KeyG', label: 'G' }, { code: 'KeyH', label: 'H' },
        { code: 'KeyJ', label: 'J' }, { code: 'KeyK', label: 'K' },
        { code: 'KeyL', label: 'L' }, { code: 'Semicolon', label: 'Ç' },
        { code: 'Backslash', label: '~\n`' },
        { code: 'Enter', label: 'ENTER', width: 'enter' },
        // Numpad 1/2/3
        { code: 'Numpad1', label: '1' },
        { code: 'Numpad2', label: '2' },
        { code: 'Numpad3', label: '3' }
      ]
    },
    // LINHA 5: ZXCV + 0/./Enter numpad (alto)
    {
      className: 'kbd-row row-zxcv',
      keys: [
        // ZXCV
        { code: 'ShiftLeft', label: 'SHIFT', width: 'shift' },
        { code: 'KeyZ', label: 'Z' }, { code: 'KeyX', label: 'X' },
        { code: 'KeyC', label: 'C' }, { code: 'KeyV', label: 'V' },
        { code: 'KeyB', label: 'B' }, { code: 'KeyN', label: 'N' },
        { code: 'KeyM', label: 'M' }, { code: 'Comma', label: ',' },
        { code: 'Period', label: '.' }, { code: 'Slash', label: ';' },
        { code: 'ShiftRight', label: 'SHIFT', width: 'shift' },
        // Numpad 0/. + Enter numpad (alto) - seta cima vai na linha de baixo com as outras
        { code: 'Numpad0', label: '0', width: 'numpad0' },
        { code: 'NumpadDecimal', label: '.' },
        { code: 'NumpadEnter', label: 'ENT\nER', width: 'numpadEnter', tall: true }
      ]
    },
    // LINHA 6: Modificadores
    {
      className: 'kbd-row row-modifiers',
      keys: [
        { code: 'ControlLeft', label: 'CTRL' },
        { code: 'MetaLeft', label: '', icon: '⬜' },
        { code: 'AltLeft', label: 'ALT' },
        { code: 'Space', label: '', width: 'space' },
        { code: 'AltRight', label: 'ALT' },
        { code: 'ContextMenu', label: '☰' },
        { code: 'ControlRight', label: 'CTRL' },
        // Numpad já completou na linha 5
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true }
      ]
    },
    // LINHA 7: Cluster Navegação (Ins/Home/PgUp/Del/End/PgDn)
    {
      className: 'kbd-row row-nav',
      keys: [
        // Espaço vazio para alinhar com stagger da linha 6 (modificadores)
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true },
        { code: 'dummy', label: '', width: 'std', hidden: true },
        // Cluster Navegação centralizado (6 teclas)
        { code: 'Insert', label: 'INS', width: 'nav' },
        { code: 'Home', label: 'HOME', width: 'nav' },
        { code: 'PageUp', label: 'PGUP', width: 'nav' },
        { code: 'Delete', label: 'DEL', width: 'nav' },
        { code: 'End', label: 'END', width: 'nav' },
        { code: 'PageDown', label: 'PGDN', width: 'nav' }
      ]
    },
    // LINHA 8: Setas (Layout Inverso-T: Cima no meio, Baixo no centro, Esq/Dir nas laterais)
    {
      className: 'kbd-row row-arrows',
      isArrowsRow: true,
      keys: [
        // Seta Cima (linha superior do inverso-T)
        { code: 'ArrowUp', label: '↑' },
        // Linha inferior: Esquerda, Baixo, Direita
        { code: 'ArrowLeft', label: '←' },
        { code: 'ArrowDown', label: '↓' },
        { code: 'ArrowRight', label: '→' }
      ]
    }
  ];

  // Estado
  let pressedKeys = new Set();
  let testedKeys = new Set();
  let totalKeys = 0;

  // Elementos DOM
  let container = null;
  let pressedDisplay = null;
  let progressFill = null;
  let progressText = null;
  let progressPercent = null;

  // Mapeamento de larguras
  const KEY_WIDTH_CLASS = {
    // Padrão
    'Digit1': 'std', 'Digit2': 'std', 'Digit3': 'std', 'Digit4': 'std',
    'Digit5': 'std', 'Digit6': 'std', 'Digit7': 'std', 'Digit8': 'std',
    'Digit9': 'std', 'Digit0': 'std', 'Minus': 'std', 'Equal': 'std',
    'Backtick': 'std',
    'KeyQ': 'std', 'KeyW': 'std', 'KeyE': 'std', 'KeyR': 'std', 'KeyT': 'std',
    'KeyY': 'std', 'KeyU': 'std', 'KeyI': 'std', 'KeyO': 'std', 'KeyP': 'std',
    'Quote': 'std', 'BracketLeft': 'std', 'BracketRight': 'std',
    'KeyA': 'std', 'KeyS': 'std', 'KeyD': 'std', 'KeyF': 'std', 'KeyG': 'std',
    'KeyH': 'std', 'KeyJ': 'std', 'KeyK': 'std', 'KeyL': 'std',
    'Semicolon': 'std', 'Backslash': 'std',
    'KeyZ': 'std', 'KeyX': 'std', 'KeyC': 'std', 'KeyV': 'std',
    'KeyB': 'std', 'KeyN': 'std', 'KeyM': 'std', 'Comma': 'std',
    'Period': 'std', 'Slash': 'std',
    'AltLeft': 'std', 'AltRight': 'std', 'ContextMenu': 'std',
    'ArrowUp': 'std', 'ArrowLeft': 'std', 'ArrowDown': 'std', 'ArrowRight': 'std',
    'Numpad1': 'std', 'Numpad2': 'std', 'Numpad3': 'std', 'Numpad4': 'std',
    'Numpad5': 'std', 'Numpad6': 'std', 'Numpad7': 'std', 'Numpad8': 'std',
    'Numpad9': 'std', 'NumpadDivide': 'std', 'NumpadMultiply': 'std',
    'NumpadSubtract': 'std', 'NumpadDecimal': 'std',
    'PrintScreen': 'std', 'ScrollLock': 'std', 'PauseBreak': 'std',
    'Escape': 'std', 'ControlLeft': 'std', 'MetaLeft': 'std',
    'MetaRight': 'std', 'ControlRight': 'std',
    'F1': 'std', 'F2': 'std', 'F3': 'std', 'F4': 'std', 'F5': 'std',
    'F6': 'std', 'F7': 'std', 'F8': 'std', 'F9': 'std', 'F10': 'std',
    'F11': 'std', 'F12': 'std', 'NumLock': 'std',
    'NumpadDivide': 'std', 'NumpadMultiply': 'std', 'NumpadSubtract': 'std',
    'Numpad7': 'std', 'Numpad8': 'std', 'Numpad9': 'std', 'Numpad4': 'std',
    'Numpad5': 'std', 'Numpad6': 'std', 'Numpad1': 'std', 'Numpad2': 'std',
    'Numpad3': 'std', 'NumpadDecimal': 'std',
    // Navegação
    'Insert': 'nav', 'Home': 'nav', 'PageUp': 'nav', 'Delete': 'nav',
    'End': 'nav', 'PageDown': 'nav',
    // Largas
    'Tab': 'tab', 'CapsLock': 'caps', 'ShiftLeft': 'shift', 'ShiftRight': 'shift',
    'Backspace': 'bs', 'Enter': 'enter', 'Space': 'space',
    // Numpad especiais
    'Numpad0': 'numpad0', 'NumpadEnter': 'numpadEnter', 'NumpadAdd': 'numpadPlus',
    // Funções
    'PrintScreen': 'std', 'ScrollLock': 'std', 'PauseBreak': 'std', 'NumLock': 'std',
    'NumpadDivide': 'std', 'NumpadMultiply': 'std', 'NumpadSubtract': 'std',
    'Numpad7': 'std', 'Numpad8': 'std', 'Numpad9': 'std', 'Numpad4': 'std',
    'Numpad5': 'std', 'Numpad6': 'std', 'Numpad1': 'std', 'Numpad2': 'std',
    'Numpad3': 'std',
    // Modificadores
    'ControlLeft': 'std', 'MetaLeft': 'std', 'MetaRight': 'std', 'ControlRight': 'std',
    'AltLeft': 'std', 'AltRight': 'std'
  };

  // ==========================================================================
  // Construção do Teclado
  // ==========================================================================
  function buildKeyboard() {
    if (!container) return;
    container.innerHTML = '';
    totalKeys = 0;

    ROWS.forEach((rowDef) => {
      // Linha especial das setas (layout inverso-T)
      if (rowDef.isArrowsRow) {
        const rowEl = document.createElement('div');
        rowEl.className = rowDef.className;

        const arrowsContainer = document.createElement('div');
        arrowsContainer.className = 'arrows-container';

        // Linha superior: seta cima centralizada
        const topRow = document.createElement('div');
        topRow.className = 'arrows-row-top';
        
        const upKey = rowDef.keys.find(k => k.code === 'ArrowUp');
        if (upKey) {
          totalKeys++;
          topRow.appendChild(createKeyEl(upKey));
        }
        arrowsContainer.appendChild(topRow);

        // Linha inferior: esquerda, baixo, direita
        const bottomRow = document.createElement('div');
        bottomRow.className = 'arrows-row-bottom';
        
        ['ArrowLeft', 'ArrowDown', 'ArrowRight'].forEach(code => {
          const keyDef = rowDef.keys.find(k => k.code === code);
          if (keyDef) {
            totalKeys++;
            bottomRow.appendChild(createKeyEl(keyDef));
          }
        });
        arrowsContainer.appendChild(bottomRow);

        rowEl.appendChild(arrowsContainer);
        container.appendChild(rowEl);
        return;
      }

      // Linhas normais
      const rowEl = document.createElement('div');
      rowEl.className = rowDef.className;

      rowDef.keys.forEach((keyDef) => {
        // Pula teclas dummy (espaços vazios para alinhamento)
        if (keyDef.hidden) {
          const spacer = document.createElement('div');
          spacer.className = 'key key-std';
          spacer.style.visibility = 'hidden';
          spacer.style.pointerEvents = 'none';
          rowEl.appendChild(spacer);
          return;
        }

        totalKeys++;
        const key = createKeyEl(keyDef);
        rowEl.appendChild(key);
      });

      container.appendChild(rowEl);
    });

    updateProgress();
  }

  function createKeyEl(keyDef) {
    const key = document.createElement('div');
    const widthClass = KEY_WIDTH_CLASS[keyDef.code] || 'std';
    key.className = `key key-${widthClass}`;
    if (keyDef.tall) key.classList.add('key-tall');
    key.dataset.code = keyDef.code;

    // Ícone (tecla Windows)
    if (keyDef.icon) {
      const icon = document.createElement('span');
      icon.className = 'key-icon';
      icon.textContent = keyDef.icon;
      key.appendChild(icon);
    }

    const lines = keyDef.label.split('\n');
    lines.forEach((line, idx) => {
      const span = document.createElement('span');
      span.className = idx === 0 ? 'key-main' : 'key-sub';
      span.textContent = line;
      key.appendChild(span);
    });

    key.title = keyDef.label.replace(/\n/g, ' ');
    return key;
  }

  // ==========================================================================
  // Visual das teclas
  // ==========================================================================
  function getKeyEl(code) {
    return container.querySelector(`.key[data-code="${code}"]`);
  }

  function setKeyTested(code) {
    const el = getKeyEl(code);
    if (!el) return;
    el.classList.add('key-tested');
    el.classList.remove('key-pressed');
  }

  function setKeyPressed(code) {
    const el = getKeyEl(code);
    if (!el) return;
    el.classList.add('key-pressed');
  }

  function setKeyIdle(code) {
    const el = getKeyEl(code);
    if (!el) return;
    el.classList.remove('key-pressed');
  }

  // ==========================================================================
  // Progresso
  // ==========================================================================
  function updateProgress() {
    const tested = testedKeys.size;
    const percent = totalKeys > 0 ? Math.round((tested / totalKeys) * 100) : 0;

    if (progressFill) progressFill.style.width = `${percent}%`;
    if (progressText) progressText.textContent = `Teclas testadas: ${tested} / ${totalKeys}`;
    if (progressPercent) progressPercent.textContent = `${percent}%`;

    if (tested === totalKeys && totalKeys > 0) {
      progressFill.style.background = 'linear-gradient(90deg, #10b981, #34d399)';
      window.showToast('Parabéns! Todas as teclas do teclado foram testadas ✅', 'success');
    }
  }

  // ==========================================================================
  // Exibição de teclas pressionadas
  // ==========================================================================
  function updatePressedDisplay() {
    if (!pressedDisplay) return;
    if (pressedKeys.size === 0) {
      pressedDisplay.textContent = 'Pressione uma tecla para começar...';
      pressedDisplay.style.color = '#888';
      return;
    }

    const labels = [...pressedKeys]
      .map((code) => {
        const el = getKeyEl(code);
        return el ? (el.querySelector('.key-main')?.textContent || code) : code;
      })
      .join(' + ');

    pressedDisplay.textContent = labels;
    pressedDisplay.style.color = '#3b82f6';
    pressedDisplay.style.fontWeight = '700';
  }

  // ==========================================================================
  // Detecção robusta de tecla (code + key fallback)
  // ==========================================================================
  const KEY_TO_CODE = {
    '`': 'Backtick', '~': 'Backtick', '´': 'Backtick',
    'ª': 'Backtick', 'º': 'Backtick'
  };

  function findKeyCodeFromEvent(e) {
    const code = e.code;
    if (code && getKeyEl(code)) return code;

    if (e.key) {
      const mapped = KEY_TO_CODE[e.key];
      if (mapped && getKeyEl(mapped)) return mapped;
      if (getKeyEl(e.key)) return e.key;
      if (e.key.length === 1 && getKeyEl(e.key.toLowerCase())) return e.key.toLowerCase();
      if (e.key.length === 1 && getKeyEl(e.key.toUpperCase())) return e.key.toUpperCase();
    }
    return null;
  }

  // ==========================================================================
  // Eventos de teclado
  // ==========================================================================
  function handleKeyDown(e) {
    const code = findKeyCodeFromEvent(e);
    if (!code) return;

    if (!pressedKeys.has(code)) {
      pressedKeys.add(code);
      testedKeys.add(code);
      setKeyPressed(code);
      setKeyTested(code);
      updatePressedDisplay();
      updateProgress();
    }
  }

  function handleKeyUp(e) {
    const code = findKeyCodeFromEvent(e);
    if (!code) return;

    pressedKeys.delete(code);
    setKeyIdle(code);
    updatePressedDisplay();
  }

  function handleBlur() {
    pressedKeys.forEach((code) => setKeyIdle(code));
    pressedKeys.clear();
    updatePressedDisplay();
  }

  // ==========================================================================
  // Inicialização
  // ==========================================================================
  function init() {
    container = document.getElementById('keyboardRows');
    pressedDisplay = document.getElementById('pressedKeys');
    progressFill = document.getElementById('progressFill');
    progressText = document.getElementById('progressText');
    progressPercent = document.getElementById('progressPercent');

    if (!container || !pressedDisplay) return;

    buildKeyboard();

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
  }

  return { init };
})();