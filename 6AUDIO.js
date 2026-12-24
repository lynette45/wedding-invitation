       /* =========================================================
           6. WEB AUDIO API - SOFT MUSIC BOX
        ========================================================= */
   /*     let audioCtx = null, isPlayingMusic = false, melodyTimer = null, noteIdx = 0;
        const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 0, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25, 0];

        function playMusicNote(freq) {
            if (!freq || !audioCtx) return;
            const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
            osc.type = 'sine'; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.065, audioCtx.currentTime + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.4);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(); osc.stop(audioCtx.currentTime + 1.45);
        }
        function toggleMusic() {
            const icon = document.getElementById('musicIcon');
            if (!isPlayingMusic) {
                try {
                    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                    if (audioCtx.state === 'suspended') audioCtx.resume();
                    isPlayingMusic = true; icon.className = 'fa-solid fa-pause text-lg';
                    showToast('Melodi kotak musik diputar ♪');
                    melodyTimer = setInterval(() => { playMusicNote(melody[noteIdx % melody.length]); noteIdx++; }, 580);
                } catch { showToast('Browser tidak mendukung audio otomatis.'); }
            } else {
                isPlayingMusic = false; clearInterval(melodyTimer); icon.className = 'fa-solid fa-music text-lg'; showToast('Musik dijeda.');
            }
        }
*/

let bgMusic = null;
let isPlayingMusic = false;

function initMusic() {
  if (!bgMusic) {
    bgMusic = new Audio('../music/lagu.mp3'); // ganti ke '/music/lagu.mp3' di Axum
    bgMusic.loop = true;
    bgMusic.preload = 'auto';
    bgMusic.volume = 0.6;
  }
}

function updateMusicIcon(playing) {
  const icon = document.getElementById('musicIcon');
  if (!icon) return;
  icon.classList.toggle('fa-volume-up', playing);
  icon.classList.toggle('fa-volume-mute', !playing);
}

async function toggleMusic() {
  initMusic();
  try {
    if (!isPlayingMusic) {
      await bgMusic.play();
      isPlayingMusic = true;
      updateMusicIcon(true);
    } else {
      bgMusic.pause();
      isPlayingMusic = false;
      updateMusicIcon(false);
    }
  } catch (err) {
    console.error('Gagal memutar MP3:', err);
  }
}