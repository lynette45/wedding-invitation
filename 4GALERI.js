        /* =========================================================
           4. GALERI KENANGAN & FILE READER PREVIEW
        ========================================================= */
        const galleryItems = [
            { id: 0, title: 'Jalan di Bawah Sakura', desc: 'Langkah kaki berdampingan saat kelopak bunga berjatuhan.', img: 'https://placehold.co/600x420/ffe5ec/5c2c35?text=Sakura+Walk+%F0%9F%8C%B8' },
            { id: 1, title: 'Teh Hangat Bersama', desc: 'Obrolan sederhana yang terasa begitu istimewa.', img: 'https://placehold.co/600x420/ffd6e2/5c2c35?text=Matcha+Date+%F0%9F%8D%B5' },
            { id: 2, title: 'Senja Romantis', desc: 'Langit merah muda keemasan seperti senyummu.', img: 'https://placehold.co/600x420/fff0f5/d94b67?text=Golden+Sunset+%F0%9F%8C%85' }
        ];
        let uploadTargetId = null;

        function renderGallery() {
            document.getElementById('galleryGrid').innerHTML = galleryItems.map(item => `
                <div class="glass rounded-[1.75rem] p-3.5 flex flex-col group">
                    <div class="relative overflow-hidden rounded-2xl aspect-[4/3] bg-sakura-100 cursor-pointer" onclick="openPhotoPreview(${item.id})">
                        <img src="${item.img}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    </div>
                    <div class="pt-4 px-1 flex-1 flex flex-col justify-between">
                        <div>
                            <h3 class="font-serif font-bold text-xl text-burgundy">${item.title}</h3>
                            <p class="text-xs text-softplum mt-1">${item.desc}</p>
                        </div>
                        <button onclick="triggerPhotoUpload(${item.id})" class="mt-4 w-full py-2 rounded-xl bg-white/90 hover:bg-sakura-100 border border-rosegold/40 text-burgundy text-xs font-semibold transition-colors flex items-center justify-center gap-1.5">
                            <i class="fa-solid fa-image text-sakura-500"></i> Ganti Foto
                        </button>
                    </div>
                </div>`).join('');
        }
        renderGallery();

        function openPhotoPreview(id) {
            const item = galleryItems.find(g => g.id === id);
            if (!item) return;
            document.getElementById('modalPhotoImg').src = item.img;
            document.getElementById('modalPhotoTitle').textContent = item.title;
            document.getElementById('modalPhotoDesc').textContent = item.desc;
            openModal('photoModal');
        }
        function triggerPhotoUpload(id) {
            uploadTargetId = id;
            document.getElementById('hiddenPhotoUpload').click();
        }
        document.getElementById('hiddenPhotoUpload').addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (!file || uploadTargetId === null) return;
            const reader = new FileReader();
            reader.onload = ev => {
                const target = galleryItems.find(g => g.id === uploadTargetId);
                if (target) { target.img = ev.target.result; renderGallery(); showToast('Foto berhasil diganti!'); }
            };
            reader.readAsDataURL(file);
            e.target.value = '';
        });
