/* ==========================================================================
   InfraTester - Teste de Bluetooth
   ========================================================================== */

window.BluetoothTest = (() => {
  const badge = document.getElementById('btBadge');
  const btText = document.getElementById('btText');
  const btnScan = document.getElementById('btScan');
  const devicesEl = document.getElementById('btDevices');

  function updateBadge(text, type) {
    if (!badge || !btText) return;
    btText.textContent = text;
    badge.className = `status-badge status-badge--${type}`;
  }

  async function init() {
    if (!badge) return;

    const supported = !!navigator.bluetooth;

    if (!supported) {
      updateBadge('Bluetooth não suportado pelo navegador', 'fail');
      if (btnScan) btnScan.disabled = true;
      return;
    }

    let available = false;
    try {
      if (typeof navigator.bluetooth.getAvailability === 'function') {
        available = await navigator.bluetooth.getAvailability();
      } else {
        available = true;
      }
    } catch (e) {
      available = false;
    }

    if (available) {
      updateBadge('Bluetooth disponível e operável', 'pass');
    } else {
      updateBadge('Bluetooth API suportada, mas adaptador indisponível', 'warning');
    }

    if (btnScan) {
      btnScan.addEventListener('click', scanDevices);
    }
  }

  async function scanDevices() {
    if (!devicesEl) return;
    devicesEl.innerHTML = '';
    updateBadge('Buscando dispositivos...', 'info');
    if (btnScan) btnScan.disabled = true;

    try {
      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['battery_service', 'device_information']
      });

      updateBadge('Dispositivo encontrado', 'pass');
      devicesEl.innerHTML = `
        <div class="card" style="margin-top:1rem; padding: 1rem;">
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-accent);"><path d="M2 16.1A5 5 0 0 1 2 12h0a5 5 0 0 1 5-5 5 5 0 0 1 10 0 5 5 0 0 1 5 5"></path><path d="M19 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"></path></svg>
            <div>
              <strong style="color: var(--color-text);">${device.name || 'Dispositivo sem nome'}</strong>
              <div style="font-size: 0.85rem; color: var(--color-text-secondary);">ID: ${device.id}</div>
            </div>
          </div>
        </div>
      `;
      if (window.showToast) window.showToast(`Dispositivo Bluetooth conectado: ${device.name || 'desconhecido'}`, 'success');
    } catch (err) {
      if (err.name === 'NotFoundError') {
        updateBadge('Nenhum dispositivo selecionado', 'warning');
        if (window.showToast) window.showToast('Nenhum dispositivo Bluetooth foi selecionado.', 'info');
      } else if (err.name === 'NotAllowedError' || err.name === 'SecurityError') {
        updateBadge('Acesso ao Bluetooth bloqueado', 'fail');
        if (window.showToast) window.showToast('É necessário um contexto seguro (HTTPS/localhost) e permissão do usuário.', 'error');
      } else {
        updateBadge('Erro ao buscar dispositivos', 'fail');
        if (window.showToast) window.showToast('Erro ao buscar Bluetooth: ' + err.message, 'error');
      }
    } finally {
      if (btnScan) btnScan.disabled = false;
    }
  }

  return { init };
})();