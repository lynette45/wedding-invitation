        /* =========================================================
           2. LOVE COUNTER (LOCALSTORAGE)
        ========================================================= */
        let startDateStr = localStorage.getItem('aw_start_date') || '2018-05-24';
        function formatIndoDate(dateStr) {
            const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
            const d = new Date(dateStr + 'T00:00:00');
            return isNaN(d) ? '24 Mei 2018' : `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
        }
        function updateCounter() {
            const diff = Math.max(0, Date.now() - new Date(startDateStr + 'T00:00:00').getTime());
            document.getElementById('startDateLabel').textContent = formatIndoDate(startDateStr);
            document.getElementById('countDays').textContent = Math.floor(diff / 86400000);
            document.getElementById('countHours').textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
            document.getElementById('countMinutes').textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
            document.getElementById('countSeconds').textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
        }
        updateCounter();
        setInterval(updateCounter, 1000);

        function openDateModal() {
            document.getElementById('dateInput').value = startDateStr;
            openModal('dateModal');
        }
        function saveStartDate() {
            const val = document.getElementById('dateInput').value;
            if (!val) return;
            startDateStr = val;
            localStorage.setItem('aw_start_date', val);
            updateCounter();
            closeModal('dateModal');
            showToast('Tanggal jadian berhasil diperbarui!');
        }
