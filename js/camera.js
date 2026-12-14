/* ==========================================================================
   InfraTester - Teste de Câmera
   ========================================================================== */

window.CameraTest = (() => {
  const video = document.getElementById('cameraVideo');
  const btnStart = document.getElementById('startCamera');
  const btnStop = document.getElementById('stopCamera');
  const btnSwitch = document.getElementById('switchCamera');
  const status = document.getElementById('cameraStatus');

  let stream = null;
  let currentDeviceId = null;
  let devices = [];

  async function getCameras() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return [];
    const allDevices = await navigator.mediaDevices.enumerateDevices();
    return allDevices.filter((d) => d.kind === 'videoinput');
  }

  function updateStatus(text, type = 'pending') {
    if (!status) return;
    const icons = {
      pending: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
      pass: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
      fail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
      info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
    };
    status.innerHTML = `${icons[type] || icons.pending} <span>${text}</span>`;
    status.className = `camera-status status-${type}`;
  }

  async function start(deviceId) {
    try {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }

      const constraints = {
        video: deviceId ? { deviceId: { exact: deviceId } } : { facingMode: 'user' },
        audio: false
      };

      stream = await navigator.mediaDevices.getUserMedia(constraints);
      video.srcObject = stream;
      const track = stream.getVideoTracks()[0];
      currentDeviceId = track.getSettings().deviceId || track.id;

      btnStart.disabled = true;
      btnStop.disabled = false;
      btnSwitch.disabled = false;
      updateStatus('Câmera ativa', 'pass');

      devices = await getCameras();
      btnSwitch.disabled = devices.length <= 1;

      if (window.showToast) window.showToast('Câmera iniciada com sucesso!', 'success');
    } catch (err) {
      console.error(err);
      btnStart.disabled = false;
      updateStatus(`Erro: ${err.message}`, 'fail');
      if (window.showToast) window.showToast('Não foi possível acessar a câmera. Verifique as permissões.', 'error');
    }
  }

  function stop() {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    video.srcObject = null;
    btnStart.disabled = false;
    btnStop.disabled = true;
    btnSwitch.disabled = true;
    updateStatus('Câmera parada', 'pending');
  }

  async function switchCamera() {
    devices = await getCameras();
    if (devices.length <= 1) return;
    const next = devices.find((d) => d.deviceId !== currentDeviceId) || devices[0];
    await start(next.deviceId);
  }

  function init() {
    if (!video || !btnStart) return;

    btnStart.addEventListener('click', () => start(currentDeviceId));
    btnStop.addEventListener('click', stop);
    btnSwitch.addEventListener('click', switchCamera);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      updateStatus('Seu navegador não suporta câmera via Web.', 'fail');
      btnStart.disabled = true;
    }
  }

  return { init };
})();