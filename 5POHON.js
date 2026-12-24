
        /* =========================================================
           5. POHON HARAPAN (EMA)
        ========================================================= */
        const defaultWishes = [
            { id: 1, sender: 'Wahyudi', message: 'Terima kasih sudah menjadi alasan senyumku setiap hari, Aprilia.' },
            { id: 2, sender: 'Aprilia', message: 'Semoga cinta kita selalu hangat dan indah seperti sakura yang mekar.' }
        ];
        function getWishes() {
            try { return JSON.parse(localStorage.getItem('aw_wishes')) || defaultWishes; } catch { return defaultWishes; }
        }
        function renderWishes() {
            const list = getWishes();
            document.getElementById('wishWall').innerHTML = list.map(w => `
                <div class="ema-card rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                        <div class="ema-hole"></div>
                        <p class="text-sm text-burgundy leading-relaxed text-center italic mt-1">"${escapeHtml(w.message)}"</p>
                    </div>
                    <div class="mt-5 pt-3 border-t border-rosegold/40 flex items-center justify-between text-xs">
                        <span class="font-semibold text-sakura-600">— ${escapeHtml(w.sender)}</span>
                        <button onclick="deleteWish(${w.id})" class="text-softplum/60 hover:text-rose-500 px-2 py-1">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                    </div>
                </div>`).join('');
        }
        renderWishes();

        document.getElementById('wishForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const list = getWishes();
            list.unshift({
                id: Date.now(),
                sender: document.getElementById('wishSender').value.trim(),
                message: document.getElementById('wishMessage').value.trim()
            });
            localStorage.setItem('aw_wishes', JSON.stringify(list));
            renderWishes();
            this.reset();
            showToast('Harapan berhasil digantungkan di pohon sakura!');
        });
        function deleteWish(id) {
            localStorage.setItem('aw_wishes', JSON.stringify(getWishes().filter(w => w.id !== id)));
            renderWishes();
            showToast('Catatan dihapus.');
        }
