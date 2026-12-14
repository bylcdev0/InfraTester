/* ==========================================================================
   InfraTester - Teste de Áudio (Saída e Entrada com gravação real)
   ========================================================================== */

window.AudioTest = (() => {
  const btnPlayTone = document.getElementById('playTone');
  const btnRecord = document.getElementById('btnRecord');
  const btnStopRecord = document.getElementById('btnStopRecord');
  const btnPlayRecord = document.getElementById('btnPlayRecord');
  const waveEl = document.getElementById('audioWave');
  const statusEl = document.getElementById('audioStatus');

  let audioCtx = null;
  let mediaRecorder = null;
  let audioChunks = [];
  let recordedBlob = null;
  let audioUrl = null;
  let analyser = null;
  let animationId = null;
  let stream = null;
  let bars = [];

  function getAudioContext() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playTone() {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);

      if (window.showToast) window.showToast('Tom de teste tocado (440 Hz).', 'success');
    } catch (err) {
      console.error(err);
      if (window.showToast) window.showToast('Não foi possível tocar o som.', 'error');
    }
  }

  function setStatus(text, type = 'info') {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = `audio-status status-${type}`;
  }

  function createBars(n = 32) {
    if (!waveEl) return;
    waveEl.innerHTML = '';
    bars = [];
    for (let i = 0; i < n; i++) {
      const bar = document.createElement('div');
      bar.className = 'audio-bar';
      bar.style.height = '4px';
      waveEl.appendChild(bar);
      bars.push(bar);
    }
  }

  function updateBars(dataArray) {
    if (!bars.length || !dataArray) return;
    const len = Math.min(bars.length, dataArray.length);
    for (let i = 0; i < len; i++) {
      const value = dataArray[i] || 0;
      const height = Math.max(4, (value / 256) * 100);
      bars[i].style.height = `${height}%`;
      bars[i].style.opacity = 0.3 + (value / 256) * 0.7;
    }
  }

  async function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus('Seu navegador não suporta gravação de áudio.', 'fail');
      if (window.showToast) window.showToast('Seu navegador não suporta gravação de áudio.', 'error');
      return;
    }

    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });

      const ctx = getAudioContext();
      const source = ctx.createMediaStreamSource(stream);
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      createBars(Math.min(32, bars.length || 32));

      mediaRecorder = new MediaRecorder(stream);
      audioChunks = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        recordedBlob = new Blob(audioChunks, { type: 'audio/webm' });
        audioUrl = URL.createObjectURL(recordedBlob);
        btnPlayRecord.disabled = false;
        setStatus('Gravação finalizada. Clique em ▶ para reproduzir.', 'pass');
        if (window.showToast) window.showToast('Áudio gravado com sucesso!', 'success');

        if (stream) {
          stream.getTracks().forEach((t) => t.stop());
          stream = null;
        }
        if (animationId) cancelAnimationFrame(animationId);
        analyser = null;
      };

      mediaRecorder.onerror = (e) => {
        console.error(e);
        setStatus('Erro ao gravar áudio.', 'fail');
      };

      mediaRecorder.start(100);

      btnRecord.disabled = true;
      btnStopRecord.disabled = false;
      btnPlayRecord.disabled = true;
      btnRecord.classList.add('recording');
      setStatus('Gravando... fale algo agora.', 'pass');
      if (window.showToast) window.showToast('Gravação iniciada. Fale algo!', 'info');

      function render() {
        if (!analyser) return;
        analyser.getByteFrequencyData(dataArray);
        updateBars(dataArray);
        animationId = requestAnimationFrame(render);
      }
      render();
    } catch (err) {
      console.error(err);
      setStatus('Permissão de microfone negada ou erro ao acessar.', 'fail');
      if (window.showToast) window.showToast('Não foi possível acessar o microfone.', 'error');
    }
  }

  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    btnRecord.disabled = false;
    btnStopRecord.disabled = true;
    btnRecord.classList.remove('recording');
  }

  function playRecording() {
    if (!audioUrl) return;
    const audio = new Audio(audioUrl);
    audio.play().then(() => {
      setStatus('Reproduzindo gravação...', 'pass');
      audio.onended = () => setStatus('Reprodução finalizada.', 'info');
    }).catch((err) => {
      console.error(err);
      setStatus('Erro ao reproduzir gravação.', 'fail');
      if (window.showToast) window.showToast('Erro ao reproduzir o áudio gravado.', 'error');
    });
  }

  function init() {
    if (!btnPlayTone || !btnRecord || !btnStopRecord || !btnPlayRecord || !waveEl) return;

    createBars();
    btnPlayTone.addEventListener('click', playTone);
    btnRecord.addEventListener('click', startRecording);
    btnStopRecord.addEventListener('click', stopRecording);
    btnPlayRecord.addEventListener('click', playRecording);

    window.addEventListener('beforeunload', () => {
      if (stream) stream.getTracks().forEach((t) => t.stop());
      if (animationId) cancelAnimationFrame(animationId);
    });
  }

  return { init };
})();