/* ==========================================================================
   InfraTester - Teste de WiFi / Rede
   O navegador não pode executar tracert direto, então usamos requisições
   a endpoints confiáveis para medir latência e conectividade (HTTP HEAD/GET).
   ========================================================================== */

window.WifiTest = (() => {
  const btn = document.getElementById('runWifiTest');
  const metrics = document.getElementById('wifiMetrics');
  const result = document.getElementById('wifiResult');

  const ENDPOINTS = [
    { name: 'Google', url: 'https://www.google.com/generate_204' },
    { name: 'Cloudflare', url: 'https://cloudflare.com/cdn-cgi/trace' },
    { name: 'Microsoft', url: 'https://www.msftconnecttest.com/connecttest.txt' }
  ];

  function clear() {
    if (metrics) metrics.innerHTML = '';
    if (result) result.innerHTML = '';
  }

  function addMetric(name, value, unit) {
    if (!metrics) return;
    const el = document.createElement('div');
    el.className = 'wifi-metric';
    el.innerHTML = `<span class="value">${value}${unit}</span><div class="label">${name}</div>`;
    metrics.appendChild(el);
  }

  async function pingEndpoint(url) {
    const start = performance.now();
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(url, { method: 'HEAD', mode: 'no-cors', signal: controller.signal });
      clearTimeout(timeout);
      return Math.round(performance.now() - start);
    } catch (e) {
      return null;
    }
  }

  async function testDNS() {
    const start = performance.now();
    try {
      await fetch('https://www.google.com/generate_204', { method: 'HEAD', mode: 'no-cors' });
      return Math.round(performance.now() - start);
    } catch (e) {
      return null;
    }
  }

  async function run() {
    clear();
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Testando rede...';
    }

    try {
      const dns = await testDNS();
      addMetric('DNS Resolução', dns !== null ? dns : '—', dns !== null ? ' ms' : '');

      const pings = await Promise.all(ENDPOINTS.map(async (ep) => {
        const ms = await pingEndpoint(ep.url);
        return { name: ep.name, ms };
      }));

      pings.forEach((p) => {
        addMetric(`Latência ${p.name}`, p.ms !== null ? p.ms : '—', p.ms !== null ? ' ms' : '');
      });

      const ok = pings.some((p) => p.ms !== null);
      if (result) {
        result.innerHTML = `
          <div class="status-badge status-badge--${ok ? 'pass' : 'fail'}">
            <span class="status-dot"></span>
            ${ok ? 'Conectado à rede com sucesso ✅' : 'Sem conectividade detectada ❌'}
          </div>
          <p style="margin-top:0.75rem; color:var(--color-text-secondary); font-size:0.85rem;">
            Observação: navegadores não permitem executar <code>tracert</code> diretamente. 
            Este teste mede conectividade e latência via HTTP, que é a alternativa viável na web.
          </p>
        `;
      }

      if (ok) {
        if (window.showToast) window.showToast('Rede conectada com sucesso!', 'success');
      } else {
        if (window.showToast) window.showToast('Sem conectividade de rede detectada.', 'error');
      }
    } catch (err) {
      if (result) result.innerHTML = `<div class="status-badge status-badge--fail">Erro: ${err.message}</div>`;
      if (window.showToast) window.showToast('Erro ao executar teste de rede.', 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Iniciar teste de rede';
      }
    }
  }

  function init() {
    if (!btn) return;
    btn.addEventListener('click', run);
  }

  return { init };
})();