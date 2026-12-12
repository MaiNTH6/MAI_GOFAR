/**
 * GO FAR — Kho Lưu Trữ Hình Ảnh Thực Tế Chùa Hương (v1.0)
 * - Tự động nạp ảnh công khai từ images/real-chua-huong/gallery.json
 * - Cho phép tải lên & lưu trữ bền vững ảnh chụp thực tế trong IndexedDB (không giới hạn 5MB như localStorage)
 * - Lọc theo địa điểm (Suối Yến, Đền Trình, Chùa Thiên Trù, Động Hương Tích, Lễ Hội)
 * - Phóng to toàn màn hình bằng Lightbox có sẵn của trang Chùa Hương
 * - Xuất file JSON để dễ dàng cập nhật lên kho công khai trên GitHub
 */
(function () {
    'use strict';

    const IS_EN = (document.documentElement.lang || '').toLowerCase().startsWith('en');
    const DB_NAME = 'GoFarChuaHuongRealArchiveDB';
    const STORE_NAME = 'photos';
    const GALLERY_JSON_URL = IS_EN ? 'images/real-chua-huong/gallery-en.json' : 'images/real-chua-huong/gallery.json';

    const CATEGORIES = IS_EN ? [
        { key: 'all', label: 'All' },
        { key: 'den-trinh', label: 'Trinh Temple' },
        { key: 'suoi-yen', label: 'Yen Stream' },
        { key: 'thien-tru', label: 'Thien Tru Pagoda' },
        { key: 'huong-tich', label: 'Huong Tich Cave' },
        { key: 'video', label: 'Real Video' },
        { key: 'le-hoi', label: 'Festival & Life' }
    ] : [
        { key: 'all', label: 'Tất cả' },
        { key: 'den-trinh', label: 'Đền Trình' },
        { key: 'suoi-yen', label: 'Suối Yến' },
        { key: 'thien-tru', label: 'Chùa Thiên Trù' },
        { key: 'huong-tich', label: 'Động Hương Tích' },
        { key: 'video', label: 'Video Thực Tế' },
        { key: 'le-hoi', label: 'Lễ Hội & Đời Sống' }
    ];

    let publicPhotos = [];
    let localPhotos = [];
    let activeCategory = 'all';

    function injectStyles() {
        if (document.getElementById('chua-huong-real-gallery-styles')) return;
        const style = document.createElement('style');
        style.id = 'chua-huong-real-gallery-styles';
        style.textContent = `
            .real-archive-section {
                margin-top: 3.2rem;
                padding: 2rem 1.75rem;
                background: linear-gradient(145deg, rgba(16, 40, 58, 0.92) 0%, rgba(10, 26, 40, 0.96) 100%);
                border: 1.5px solid rgba(16, 185, 129, 0.38);
                border-radius: 20px;
                box-shadow: 0 16px 42px rgba(0, 0, 0, 0.42);
            }
            .real-archive-header {
                display: flex;
                flex-wrap: wrap;
                align-items: flex-start;
                justify-content: space-between;
                gap: 1rem;
                margin-bottom: 1.2rem;
            }
            .real-badge-verified {
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                background: rgba(16, 185, 129, 0.16);
                border: 1px solid rgba(16, 185, 129, 0.55);
                color: #34d399;
                font-size: 0.78rem;
                font-weight: 700;
                letter-spacing: 0.5px;
                text-transform: uppercase;
                padding: 0.3rem 0.85rem;
                border-radius: 999px;
                margin-bottom: 0.65rem;
            }
            .real-archive-count {
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                background: rgba(251, 191, 36, 0.14);
                border: 1px solid rgba(251, 191, 36, 0.45);
                color: #fbbf24;
                padding: 0.45rem 1rem;
                border-radius: 999px;
                font-size: 0.86rem;
                font-weight: 700;
                white-space: nowrap;
            }
            .real-archive-toolbar {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 0.9rem;
                margin: 1.25rem 0 1.5rem;
                padding-bottom: 1rem;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            }
            .real-filter-pills {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
            }
            .real-filter-pill {
                background: rgba(255, 255, 255, 0.06);
                border: 1px solid rgba(255, 255, 255, 0.14);
                color: #cbd5e1;
                padding: 0.45rem 0.95rem;
                border-radius: 999px;
                font-size: 0.84rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            .real-filter-pill:hover {
                border-color: rgba(251, 191, 36, 0.5);
                color: #fef08a;
            }
            .real-filter-pill.active {
                background: linear-gradient(135deg, #10B981, #059669);
                border-color: #34d399;
                color: #fff;
                box-shadow: 0 4px 14px rgba(16, 185, 129, 0.35);
            }
            .real-action-group {
                display: flex;
                flex-wrap: wrap;
                gap: 0.6rem;
            }
            .btn-real-upload {
                background: linear-gradient(135deg, #fbbf24, #f59e0b);
                color: #0b1926;
                border: none;
                padding: 0.55rem 1.15rem;
                border-radius: 999px;
                font-size: 0.86rem;
                font-weight: 700;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }
            .btn-real-upload:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(251, 191, 36, 0.35);
            }
            .btn-real-export {
                background: rgba(255, 255, 255, 0.07);
                color: #e2e8f0;
                border: 1px solid rgba(255, 255, 255, 0.2);
                padding: 0.55rem 1rem;
                border-radius: 999px;
                font-size: 0.84rem;
                font-weight: 600;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.4rem;
                transition: all 0.2s ease;
            }
            .btn-real-export:hover {
                border-color: #fbbf24;
                color: #fbbf24;
            }
            .real-upload-panel {
                display: none;
                background: rgba(8, 20, 32, 0.85);
                border: 1px dashed rgba(251, 191, 36, 0.5);
                border-radius: 16px;
                padding: 1.4rem;
                margin-bottom: 1.6rem;
            }
            .real-upload-panel.open {
                display: block;
            }
            .real-form-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 0.9rem;
                margin-bottom: 1rem;
            }
            @media (max-width: 680px) {
                .real-form-grid { grid-template-columns: 1fr; }
            }
            .real-field label {
                display: block;
                font-size: 0.82rem;
                font-weight: 600;
                color: #fde68a;
                margin-bottom: 0.35rem;
            }
            .real-field input,
            .real-field select,
            .real-field textarea {
                width: 100%;
                background: rgba(19, 45, 66, 0.85);
                border: 1px solid rgba(255, 255, 255, 0.16);
                border-radius: 10px;
                padding: 0.6rem 0.8rem;
                color: #f8fafc;
                font-size: 0.88rem;
                font-family: inherit;
            }
            .real-field input:focus,
            .real-field select:focus,
            .real-field textarea:focus {
                outline: none;
                border-color: #fbbf24;
            }
            .real-field-full {
                grid-column: 1 / -1;
            }
            .real-upload-actions {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 0.75rem;
                margin-top: 0.6rem;
            }
            .real-archive-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 1.15rem;
            }
            @media (max-width: 960px) {
                .real-archive-grid { grid-template-columns: repeat(2, 1fr); }
            }
            @media (max-width: 580px) {
                .real-archive-grid { grid-template-columns: 1fr; }
                .real-archive-section { padding: 1.4rem 1rem; }
            }
            .real-photo-card {
                background: rgba(13, 31, 45, 0.92);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 14px;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
                position: relative;
            }
            .real-photo-card:hover {
                transform: translateY(-4px);
                border-color: rgba(16, 185, 129, 0.65);
                box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
            }
            .real-photo-thumb {
                position: relative;
                aspect-ratio: 16 / 10;
                overflow: hidden;
                cursor: zoom-in;
                background: #07131d;
            }
            .real-photo-thumb img,
            .real-photo-thumb video {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
                transition: transform 0.35s ease;
            }
            .real-photo-card.is-featured-video {
                grid-column: 1 / -1;
                border-color: rgba(251, 191, 36, 0.5);
                box-shadow: 0 14px 36px rgba(0, 0, 0, 0.48);
            }
            .real-photo-card.is-featured-video .real-photo-thumb.is-video {
                aspect-ratio: 16 / 9;
                max-height: 520px;
                background: #000;
            }
            .real-photo-card.is-featured-video .real-photo-thumb video {
                object-fit: contain;
            }
            .real-photo-thumb.is-video {
                cursor: default;
            }
            .real-photo-card:hover .real-photo-thumb img {
                transform: scale(1.04);
            }
            .real-photo-tag {
                position: absolute;
                top: 10px;
                left: 10px;
                background: rgba(6, 78, 59, 0.88);
                border: 1px solid rgba(52, 211, 153, 0.7);
                color: #a7f3d0;
                font-size: 0.72rem;
                font-weight: 700;
                padding: 0.22rem 0.6rem;
                border-radius: 999px;
                backdrop-filter: blur(4px);
            }
            .real-photo-loc {
                position: absolute;
                bottom: 10px;
                right: 10px;
                background: rgba(11, 25, 38, 0.82);
                color: #fde68a;
                font-size: 0.74rem;
                font-weight: 600;
                padding: 0.2rem 0.6rem;
                border-radius: 8px;
                backdrop-filter: blur(4px);
            }
            .real-photo-body {
                padding: 0.95rem 1rem 1rem;
                display: flex;
                flex-direction: column;
                flex: 1;
            }
            .real-photo-title {
                font-size: 0.98rem;
                font-weight: 700;
                color: #f8fafc;
                margin: 0 0 0.35rem;
                line-height: 1.4;
            }
            .real-photo-caption {
                font-size: 0.84rem;
                color: #cbd5e1;
                line-height: 1.55;
                margin: 0 0 0.75rem;
                flex: 1;
            }
            .real-photo-meta {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 0.5rem;
                font-size: 0.76rem;
                color: #94a3b8;
                padding-top: 0.6rem;
                border-top: 1px solid rgba(255, 255, 255, 0.08);
            }
            .btn-real-del {
                background: rgba(239, 68, 68, 0.14);
                border: 1px solid rgba(239, 68, 68, 0.4);
                color: #fca5a5;
                font-size: 0.74rem;
                padding: 0.2rem 0.55rem;
                border-radius: 6px;
                cursor: pointer;
            }
            .btn-real-del:hover {
                background: rgba(239, 68, 68, 0.3);
                color: #fff;
            }
            .real-empty-state {
                text-align: center;
                padding: 2.4rem 1.5rem;
                background: rgba(8, 20, 32, 0.65);
                border: 1.5px dashed rgba(251, 191, 36, 0.35);
                border-radius: 16px;
                color: #cbd5e1;
            }
            .real-empty-icon {
                font-size: 2.6rem;
                margin-bottom: 0.65rem;
            }
            .real-empty-state h4 {
                color: #fbbf24;
                font-size: 1.1rem;
                margin: 0 0 0.5rem;
            }
            .real-empty-state p {
                max-width: 640px;
                margin: 0 auto 1.1rem;
                font-size: 0.9rem;
                line-height: 1.65;
            }
        `;
        document.head.appendChild(style);
    }

    function openDB() {
        return new Promise((resolve, reject) => {
            if (!window.indexedDB) {
                reject(new Error('IndexedDB not supported'));
                return;
            }
            const req = window.indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function loadLocalPhotos() {
        try {
            const db = await openDB();
            return await new Promise((resolve, reject) => {
                const tx = db.transaction(STORE_NAME, 'readonly');
                const req = tx.objectStore(STORE_NAME).getAll();
                req.onsuccess = () => {
                    const list = (req.result || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                    resolve(list);
                };
                req.onerror = () => reject(req.error);
            });
        } catch (e) {
            return [];
        }
    }

    async function saveLocalPhoto(item) {
        const db = await openDB();
        return await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).put(item);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    async function deleteLocalPhoto(id) {
        const db = await openDB();
        return await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).delete(id);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    async function loadPublicPhotos() {
        try {
            const res = await fetch(GALLERY_JSON_URL + '?v=' + Date.now());
            if (!res.ok) return [];
            const data = await res.json();
            return Array.isArray(data.photos) ? data.photos.map(p => Object.assign({ isPublic: true }, p)) : [];
        } catch (e) {
            return [];
        }
    }

    function compressImageFile(file, maxWidth = 1600, quality = 0.84) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (ev) => {
                const img = new Image();
                img.onload = () => {
                    let w = img.width;
                    let h = img.height;
                    if (w > maxWidth) {
                        h = Math.round((h * maxWidth) / w);
                        w = maxWidth;
                    }
                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    resolve(canvas.toDataURL('image/jpeg', quality));
                };
                img.onerror = reject;
                img.src = ev.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getCategoryLabel(key) {
        const found = CATEGORIES.find(c => c.key === key);
        return found ? found.label : 'Chùa Hương';
    }

    function notify(msg) {
        if (typeof window.showToast === 'function') {
            window.showToast(msg, '📸');
        } else {
            alert(msg);
        }
    }

    function renderGallery() {
        const gridEl = document.getElementById('realChuaHuongGrid');
        const countEl = document.getElementById('realChuaHuongCount');
        if (!gridEl) return;

        const allPhotos = [...publicPhotos, ...localPhotos];
        const imgCount = allPhotos.filter(p => p.type !== 'video').length;
        const vidCount = allPhotos.filter(p => p.type === 'video').length;
        if (countEl) {
            if (IS_EN) {
                countEl.textContent = vidCount > 0
                    ? `📷 Archived: ${imgCount} real photos & ${vidCount} video`
                    : `📷 Archived: ${imgCount} real photos`;
            } else {
                countEl.textContent = vidCount > 0
                    ? `📷 Đang lưu trữ: ${imgCount} ảnh & ${vidCount} video thực tế`
                    : `📷 Đang lưu trữ: ${imgCount} ảnh thực tế`;
            }
        }

        const filtered = activeCategory === 'all'
            ? allPhotos
            : activeCategory === 'video'
                ? allPhotos.filter(p => p.type === 'video' || p.category === 'video')
                : allPhotos.filter(p => p.category === activeCategory);

        if (filtered.length === 0) {
            gridEl.className = '';
            gridEl.innerHTML = `
                <div class="real-empty-state">
                    <div class="real-empty-icon">📸</div>
                    <h4>${allPhotos.length === 0 ? 'Kho Lưu Trữ Ảnh Thực Tế Chùa Hương Đã Sẵn Sàng' : 'Chưa có ảnh thực tế nào ở mục "' + escapeHtml(getCategoryLabel(activeCategory)) + '"'}</h4>
                    <p>
                        Khu vực này dành riêng để lưu trữ và trưng bày <strong>hình ảnh chụp thực tế tại Chùa Hương</strong> (Suối Yến, Đền Trình, Chùa Thiên Trù, Động Hương Tích...), tách biệt rõ ràng với bộ ảnh minh họa nghệ thuật AI phía trên.
                    </p>
                    <button type="button" class="btn-real-upload" id="btnEmptyOpenUpload">📤 Tải Ảnh Thực Tế Đầu Tiên Lên Kho</button>
                </div>
            `;
            const emptyBtn = document.getElementById('btnEmptyOpenUpload');
            if (emptyBtn) {
                emptyBtn.addEventListener('click', () => {
                    const panel = document.getElementById('realUploadPanel');
                    if (panel) panel.classList.add('open');
                });
            }
            return;
        }

        gridEl.className = 'real-archive-grid';
        gridEl.innerHTML = filtered.map((photo) => {
            const isVideo = photo.type === 'video' || (photo.src && photo.src.toLowerCase().endsWith('.mp4'));
            const locText = photo.location || getCategoryLabel(photo.category);
            const metaLine = [photo.date ? '📅 ' + photo.date : '', photo.author ? '📷 ' + photo.author : ''].filter(Boolean).join(' • ') || 'Tư liệu thực địa Chùa Hương';
            const sourceBadge = isVideo
                ? (IS_EN ? '🎥 Real Video' : '🎥 Video Thực Tế')
                : (photo.isPublic ? (IS_EN ? '📸 Real Photo' : '📸 Ảnh Thực Tế') : (IS_EN ? '💾 Local Archive' : '💾 Lưu Cục Bộ'));
            const mediaHtml = isVideo
                ? `<div class="real-photo-thumb is-video">
                        <video controls preload="metadata" playsinline ${photo.poster ? `poster="${escapeHtml(photo.poster)}"` : ''}>
                            <source src="${escapeHtml(photo.src)}" type="video/mp4">
                            Trình duyệt của bạn không hỗ trợ phát video MP4.
                        </video>
                        <span class="real-photo-tag">${sourceBadge}</span>
                   </div>`
                : `<div class="real-photo-thumb" data-zoom-id="${escapeHtml(photo.id)}" title="Nhấn để phóng to ảnh thực tế">
                        <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.title)}" loading="lazy">
                        <span class="real-photo-tag">${sourceBadge}</span>
                        <span class="real-photo-loc">📍 ${escapeHtml(locText)}</span>
                   </div>`;
            const featuredCls = (isVideo && photo.featured) ? ' is-featured-video' : '';
            return `
                <article class="real-photo-card${featuredCls}" data-photo-id="${escapeHtml(photo.id)}">
                    ${mediaHtml}
                    <div class="real-photo-body">
                        <h4 class="real-photo-title">${escapeHtml(photo.title)}</h4>
                        <p class="real-photo-caption">${escapeHtml(photo.caption || 'Hình ảnh chụp thực tế tại quần thể thắng cảnh Hương Sơn.')}</p>
                        <div class="real-photo-meta">
                            <span>${escapeHtml(metaLine)}</span>
                            ${!photo.isPublic ? `<button type="button" class="btn-real-del" data-del-id="${escapeHtml(photo.id)}">🗑️ Xóa</button>` : ''}
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        // Bind Lightbox zoom
        gridEl.querySelectorAll('[data-zoom-id]').forEach(el => {
            el.addEventListener('click', () => {
                const pid = el.getAttribute('data-zoom-id');
                const found = allPhotos.find(p => p.id === pid);
                if (!found) return;
                const fullCaption = [
                    found.caption || '',
                    found.location ? '📍 ' + found.location : '',
                    found.date ? '📅 ' + found.date : '',
                    found.author ? '📷 ' + found.author : ''
                ].filter(Boolean).join('  •  ');
                if (typeof window.openLightbox === 'function') {
                    window.openLightbox(found.src, '📸 [Ảnh Thực Tế] ' + found.title, fullCaption);
                }
            });
        });

        // Bind Delete for local photos
        gridEl.querySelectorAll('[data-del-id]').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const pid = btn.getAttribute('data-del-id');
                if (!confirm('Xóa ảnh thực tế này khỏi kho lưu trữ trên trình duyệt?')) return;
                await deleteLocalPhoto(pid);
                localPhotos = localPhotos.filter(p => p.id !== pid);
                renderGallery();
                notify('Đã xóa ảnh khỏi kho lưu trữ.');
            });
        });
    }

    function bindEvents() {
        // Filter pills
        document.querySelectorAll('#realFilterPills .real-filter-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                activeCategory = btn.getAttribute('data-cat') || 'all';
                document.querySelectorAll('#realFilterPills .real-filter-pill').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderGallery();
            });
        });

        // Toggle upload form
        const btnToggle = document.getElementById('btnToggleRealUpload');
        const panel = document.getElementById('realUploadPanel');
        if (btnToggle && panel) {
            btnToggle.addEventListener('click', () => {
                panel.classList.toggle('open');
            });
        }

        const btnCancel = document.getElementById('btnCancelRealUpload');
        if (btnCancel && panel) {
            btnCancel.addEventListener('click', () => panel.classList.remove('open'));
        }

        // Submit upload form (supports multiple photos at once!)
        const form = document.getElementById('realPhotoUploadForm');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const fileInput = document.getElementById('realPhotoFiles');
                const files = fileInput && fileInput.files ? Array.from(fileInput.files) : [];
                if (files.length === 0) {
                    notify('Vui lòng chọn ít nhất 1 tệp hình ảnh thực tế!');
                    return;
                }

                const baseTitle = document.getElementById('realPhotoTitle').value.trim();
                const category = document.getElementById('realPhotoCategory').value || 'suoi-yen';
                const dateVal = document.getElementById('realPhotoDate').value.trim() || new Date().toLocaleDateString('vi-VN');
                const authorVal = document.getElementById('realPhotoAuthor').value.trim() || 'Sửu nhi';
                const captionVal = document.getElementById('realPhotoCaption').value.trim();

                const submitBtn = document.getElementById('btnSaveRealPhoto');
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = '⏳ Đang nén & lưu vào kho...';
                }

                try {
                    for (let i = 0; i < files.length; i++) {
                        const f = files[i];
                        const dataUrl = await compressImageFile(f);
                        const autoName = f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
                        const item = {
                            id: 'local-' + Date.now() + '-' + i,
                            src: dataUrl,
                            title: baseTitle ? (files.length > 1 ? `${baseTitle} (${i + 1})` : baseTitle) : autoName,
                            category: category,
                            location: getCategoryLabel(category),
                            date: dateVal,
                            author: authorVal,
                            caption: captionVal || 'Ảnh chụp thực tế tại quần thể di tích Chùa Hương.',
                            createdAt: Date.now() + i,
                            isPublic: false
                        };
                        await saveLocalPhoto(item);
                        localPhotos.unshift(item);
                    }
                    form.reset();
                    if (panel) panel.classList.remove('open');
                    activeCategory = 'all';
                    document.querySelectorAll('#realFilterPills .real-filter-pill').forEach(b => {
                        b.classList.toggle('active', b.getAttribute('data-cat') === 'all');
                    });
                    renderGallery();
                    notify(`Đã lưu thành công ${files.length} ảnh thực tế vào kho Chùa Hương!`);
                } catch (err) {
                    console.error(err);
                    notify('Có lỗi khi lưu ảnh. Vui lòng thử lại với tệp JPG/PNG/WebP.');
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = '💾 Lưu Vào Kho Ảnh Thực Tế';
                    }
                }
            });
        }

        // Export JSON button
        const btnExport = document.getElementById('btnExportRealGallery');
        if (btnExport) {
            btnExport.addEventListener('click', () => {
                const all = [...publicPhotos, ...localPhotos];
                if (all.length === 0) {
                    notify('Kho ảnh hiện đang trống, hãy tải ít nhất 1 ảnh trước khi xuất.');
                    return;
                }
                const payload = {
                    destination: 'Chùa Hương (Hương Sơn, Mỹ Đức, Hà Nội)',
                    exportedAt: new Date().toISOString(),
                    total: all.length,
                    photos: all.map(({ isPublic, createdAt, ...rest }) => rest)
                };
                const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'real-chua-huong-gallery.json';
                a.click();
                URL.revokeObjectURL(url);
                notify('Đã xuất tệp cấu hình kho ảnh thực tế (JSON)!');
            });
        }
    }

    async function init() {
        const container = document.getElementById('kho-anh-thuc-te');
        if (!container) return;
        injectStyles();
        bindEvents();
        [publicPhotos, localPhotos] = await Promise.all([loadPublicPhotos(), loadLocalPhotos()]);
        renderGallery();
    }

    document.addEventListener('DOMContentLoaded', init);
})();
