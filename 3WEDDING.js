      /* =========================================================
           3. WEDDING INVITATION: COUNTDOWN, ICS, GUEST LINK, RSVP, GIFT
        ========================================================= */
        let weddingDateStr = localStorage.getItem('aw_wedding_date') || '2027-06-20';
        function formatIndoFullDate(dateStr) {
            const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
            const d = new Date(dateStr + 'T08:00:00');
            return isNaN(d) ? 'Minggu, 20 Juni 2027' : `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
        }
        function updateWeddingCountdown() {
            const diff = Math.max(0, new Date(weddingDateStr + 'T08:00:00').getTime() - Date.now());
            const fullLabel = formatIndoFullDate(weddingDateStr);
            document.getElementById('weddingDateLabel').textContent = fullLabel;
            document.getElementById('akadDateText').textContent = fullLabel;
            document.getElementById('resepsiDateText').textContent = fullLabel;
            document.getElementById('wedDays').textContent = Math.floor(diff / 86400000);
            document.getElementById('wedHours').textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
            document.getElementById('wedMinutes').textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
            document.getElementById('wedSeconds').textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
        }
        updateWeddingCountdown();
        setInterval(updateWeddingCountdown, 1000);

        function openWeddingDateModal() {
            document.getElementById('weddingDateInput').value = weddingDateStr;
            openModal('weddingDateModal');
        }
        function saveWeddingDate() {
            const val = document.getElementById('weddingDateInput').value;
            if (!val) return;
            weddingDateStr = val;
            localStorage.setItem('aw_wedding_date', val);
            updateWeddingCountdown();
            closeModal('weddingDateModal');
            showToast('Tanggal acara pernikahan berhasil diperbarui!');
        }

        function downloadICS(title, startTime, endTime) {
            const cleanDate = weddingDateStr.replace(/-/g, '');
            const s = startTime.replace(':', '') + '00';
            const e = endTime.replace(':', '') + '00';
            const ics = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-//Aprilia & Wahyudi//Wedding Invitation//ID',
                'BEGIN:VEVENT',
                `DTSTART:${cleanDate}T${s}`,
                `DTEND:${cleanDate}T${e}`,
                `SUMMARY:${title}`,
                'DESCRIPTION:Undangan Pernikahan Aprilia Kurniasih & Wahyudi Tri Pamungkas',
                'LOCATION:Taman Sakura, Jakarta Selatan',
                'END:VEVENT',
                'END:VCALENDAR'
            ].join('\r\n');
            const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`;
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast('File kalender (.ics) berhasil diunduh!');
        }

        function initGuestNameFromURL() {
            const guest = new URLSearchParams(window.location.search).get('to');
            if (guest) {
                const decoded = decodeURIComponent(guest.replace(/\+/g, ' ')).trim();
                if (decoded) {
                    document.getElementById('guestNameDisplay').textContent = decoded;
                    document.getElementById('rsvpName').value = decoded;
                }
            }
        }
        initGuestNameFromURL();

        function openGuestLinkModal() {
            const cur = document.getElementById('guestNameDisplay').textContent;
            document.getElementById('guestLinkInput').value = cur === 'Tamu Undangan Terhormat' ? '' : cur;
            updateGeneratedGuestLink();
            openModal('guestLinkModal');
        }
        function updateGeneratedGuestLink() {
            const name = document.getElementById('guestLinkInput').value.trim();
            const base = window.location.href.split('?')[0].split('#')[0];
            document.getElementById('generatedGuestLink').textContent = name ? `${base}?to=${encodeURIComponent(name)}#undangan` : `${base}#undangan`;
        }
        function applyGuestNameNow() {
            const name = document.getElementById('guestLinkInput').value.trim() || 'Tamu Undangan Terhormat';
            document.getElementById('guestNameDisplay').textContent = name;
            if (name !== 'Tamu Undangan Terhormat') document.getElementById('rsvpName').value = name;
            closeModal('guestLinkModal');
            showToast(`Nama tamu diatur: ${name}`);
        }
        function copyGeneratedGuestLink() {
            copyText(document.getElementById('generatedGuestLink').textContent, 'Tautan undangan berhasil disalin!');
        }

        function copyText(text, msg) {
            const ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); showToast(msg || 'Berhasil disalin!'); }
            catch { showToast('Gagal menyalin teks.'); }
            document.body.removeChild(ta);
        }

        function toggleGiftSection() {
            const wrap = document.getElementById('giftCardsWrapper');
            const label = document.getElementById('giftToggleLabel');
            const isHidden = wrap.classList.contains('hidden');
            wrap.classList.toggle('hidden');
            label.textContent = isHidden ? 'Sembunyikan Amplop Digital' : 'Tampilkan Amplop Digital';
        }

        const defaultRSVPs = [
            { id: 1, name: 'Arcilla & Rina', guests: 2, status: 'Hadir', message: 'Selamat menempuh hidup baru Aprilia & Wahyudi! Semoga sakinah mawaddah warahmah.' },
            { id: 2, name: 'Rachel', guests: 1, status: 'Masih Ragu', message: 'InsyaAllah diusahakan hadir. Doa terbaik selalu untuk kalian berdua!' }
        ];
        function getRSVPs() {
            try { return JSON.parse(localStorage.getItem('aw_rsvp')) || defaultRSVPs; } catch { return defaultRSVPs; }
        }
        function renderRSVPs() {
            const list = getRSVPs();
            let hadir = 0, ragu = 0, tidak = 0;
            list.forEach(item => {
                if (item.status === 'Hadir') hadir += Number(item.guests || 1);
                else if (item.status === 'Masih Ragu') ragu++;
                else tidak++;
            });
            document.getElementById('rsvpHadirCount').textContent = hadir;
            document.getElementById('rsvpRaguCount').textContent = ragu;
            document.getElementById('rsvpTidakCount').textContent = tidak;

            document.getElementById('rsvpList').innerHTML = list.map(item => {
                let badge = 'bg-emerald-100 text-emerald-700 border-emerald-200';
                if (item.status === 'Masih Ragu') badge = 'bg-amber-100 text-amber-700 border-amber-200';
                if (item.status === 'Tidak Hadir') badge = 'bg-rose-100 text-rose-700 border-rose-200';
                return `
                    <div class="bg-white/80 rounded-2xl p-4 border border-white shadow-sm">
                        <div class="flex items-start justify-between gap-2 mb-2">
                            <div>
                                <p class="font-bold text-sm text-burgundy">${escapeHtml(item.name)}</p>
                                <p class="text-[11px] text-softplum">${item.guests} orang</p>
                            </div>
                            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge}">${escapeHtml(item.status)}</span>
                        </div>
                        <p class="text-xs text-burgundy/85 leading-relaxed">"${escapeHtml(item.message)}"</p>
                    </div>`;
            }).join('');
        }
        renderRSVPs();

        document.getElementById('rsvpForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const list = getRSVPs();
            list.unshift({
                id: Date.now(),
                name: document.getElementById('rsvpName').value.trim(),
                guests: Number(document.getElementById('rsvpGuests').value),
                status: document.getElementById('rsvpStatus').value,
                message: document.getElementById('rsvpMessage').value.trim()
            });
            localStorage.setItem('aw_rsvp', JSON.stringify(list));
            renderRSVPs();
            this.reset();
            showToast('Terima kasih! Konfirmasi RSVP telah tersimpan.');
        });
