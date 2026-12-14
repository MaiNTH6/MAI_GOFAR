/**
 * GO FAR Growth & Viral Sharing Engine (v1.0)
 * - Social Share Bar (Facebook, Zalo, Copy Link, Native Mobile Share)
 * - HD Canvas Certificate PNG Generator & Share for 64 Spiritual Pages
 * - Reliable 1-Tap Prayer Text Copy fallback
 * - Contextual Internal Linking ("Hành Trình Liên Quan") to boost Pages/Session
 */
(function () {
    'use strict';

    const RELATED_SPIRITUAL = [
        { title: 'Đền Cô Chín Giếng', sub: 'Sòng Sơn, Thanh Hóa • 6 trạm', url: 'destination-den-co-chin-gieng.html', img: 'images/cochingieng_hero_toan_canh_den_chin_gieng.webp' },
        { title: 'Đền Cờn Nghệ An', sub: 'Nhất Cờn • Cửa biển Lạch Cờn', url: 'destination-den-con.html', img: 'images/dencon_hero_toan_canh_cua_bien_lach_con.webp' },
        { title: 'Đền Chợ Củi', sub: 'Hà Tĩnh • Quan Hoàng Mười', url: 'destination-den-cho-cui.html', img: 'images/denchocui_hero_ngu_ma_hong_linh_song_lam.webp' },
        { title: 'Đền Ông Hoàng Mười', sub: 'Hưng Nguyên, Nghệ An • Mỏ Hạc', url: 'destination-den-ong-hoang-muoi.html', img: 'images/onghoangmuoi_hero_mo_hac_song_lam_con_moc.webp' },
        { title: 'Chùa Bái Đính', sub: 'Ninh Bình • 9 ban thờ chiêm bái', url: 'destination-bai-dinh.html', img: 'images/baidinh_hero_xuan_trang_an.webp' },
        { title: 'Chùa Hương', sub: 'Hà Nội • Động Hương Tích', url: 'destination-chua-huong.html', img: 'images/chuahuong_hero_toan_canh.webp' },
        { title: 'Chùa Đồng Yên Tử', sub: 'Quảng Ninh • Đất tổ Trúc Lâm', url: 'destination-yen-tu.html', img: 'images/yentu_hero_toan_canh.webp' },
        { title: 'Chùa Trấn Quốc', sub: 'Hà Nội • Cổ tự 1.500 năm Hồ Tây', url: 'destination-chua-tran-quoc.html', img: 'images/tranquoc_hero_ho_tay_hoang_hon.webp' },
        { title: 'Chùa Thiên Mụ', sub: 'Cố đô Huế • Tháp Phước Duyên', url: 'destination-chua-thien-mu.html', img: 'images/thienmu_hero_song_huong.webp' },
        { title: 'Chùa Bà Đen', sub: 'Tây Ninh • Nóc nhà Nam Bộ', url: 'destination-chua-ba-den.html', img: 'images/tayninh_mua_le_hoi_xuan_chua_ba.webp' }
    ];

    const RELATED_TRAVEL = [
        { title: 'Hà Giang', sub: 'Cao nguyên đá & Làng cổ Lô Lô Chải', url: 'destination-ha-giang.html', img: 'images/hagiang_hero.webp' },
        { title: 'Ninh Bình', sub: 'Tràng An, Tam Cốc & Cố đô Hoa Lư', url: 'destination-ninh-binh.html', img: 'images/ninh_binh_hero_1783439944952.webp' },
        { title: 'Mù Cang Chải', sub: 'Ruộng bậc thang Đồi Mâm Xôi', url: 'destination-mu-cang-chai.html', img: 'images/mucangchai_hero.webp' },
        { title: 'Tà Xùa', sub: 'Thiên đường săn mây Tây Bắc', url: 'destination-ta-xua.html', img: 'images/taxua_hero.webp' },
        { title: 'Hội An', sub: 'Phố cổ đèn lồng & Di sản UNESCO', url: 'destination-hoi-an.html', img: 'images/hoian_hero.webp' },
        { title: 'Cố Đô Huế', sub: 'Đại Nội, Lăng tẩm & Sông Hương', url: 'destination-hue.html', img: 'images/hue_hero.webp' },
        { title: 'Tâm Linh Việt Nam', sub: '64 Chùa & Đền linh thiêng • Gieo quẻ', url: 'tam-linh.html', img: 'images/tamlinh_hero_co_tu_viet_nam.webp' }
    ];

    function injectStyles() {
        if (document.getElementById('gofar-growth-styles')) return;
        const style = document.createElement('style');
        style.id = 'gofar-growth-styles';
        style.textContent = `
            .gf-growth-wrap {
                max-width: 1120px;
                margin: 3rem auto 1.5rem;
                padding: 0 1.25rem;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            }
            .gf-share-card {
                background: linear-gradient(135deg, rgba(19, 45, 66, 0.92) 0%, rgba(13, 31, 45, 0.96) 100%);
                border: 1px solid rgba(251, 191, 36, 0.32);
                border-radius: 20px;
                padding: 1.75rem 1.5rem;
                text-align: center;
                box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
                margin-bottom: 2.2rem;
            }
            .gf-share-title {
                font-size: 1.15rem;
                font-weight: 700;
                color: #fbbf24;
                margin: 0 0 0.4rem;
            }
            .gf-share-sub {
                font-size: 0.9rem;
                color: #cbd5e1;
                margin: 0 0 1.2rem;
            }
            .gf-share-btns {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 0.75rem;
            }
            .gf-btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 0.45rem;
                padding: 0.65rem 1.2rem;
                border-radius: 999px;
                font-size: 0.88rem;
                font-weight: 600;
                cursor: pointer;
                border: 1px solid transparent;
                transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
                text-decoration: none;
                color: #fff;
            }
            .gf-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
            }
            .gf-btn-fb { background: #1877F2; }
            .gf-btn-zalo { background: #0068FF; }
            .gf-btn-copy {
                background: rgba(251, 191, 36, 0.16);
                border-color: rgba(251, 191, 36, 0.5);
                color: #fbbf24;
            }
            .gf-btn-native {
                background: linear-gradient(135deg, #10B981, #059669);
                color: #fff;
            }
            .gf-btn-maps {
                background: linear-gradient(135deg, #0ea5e9, #0284c7);
                color: #fff;
                border-color: rgba(125, 211, 252, 0.35);
            }
            .gf-maps-inline-bar {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 0.85rem;
                background: linear-gradient(135deg, rgba(14, 165, 233, 0.14) 0%, rgba(16, 185, 129, 0.12) 100%);
                border: 1px solid rgba(56, 189, 248, 0.38);
                border-radius: 14px;
                padding: 0.9rem 1.15rem;
                margin: 0 0 1.6rem;
            }
            .gf-maps-inline-text {
                font-size: 0.88rem;
                color: #e2e8f0;
                line-height: 1.45;
            }
            .gf-maps-inline-text strong {
                color: #7dd3fc;
            }
            .gf-maps-inline-btns {
                display: flex;
                flex-wrap: wrap;
                gap: 0.55rem;
            }
            .gf-maps-sidebar-btn {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.45rem;
                width: 100%;
                margin-top: 0.9rem;
                padding: 0.68rem 1rem;
                border-radius: 12px;
                background: linear-gradient(135deg, #0ea5e9, #0284c7);
                color: #fff !important;
                font-size: 0.86rem;
                font-weight: 700;
                text-decoration: none !important;
                box-shadow: 0 6px 16px rgba(2, 132, 199, 0.35);
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }
            .gf-maps-sidebar-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 22px rgba(2, 132, 199, 0.5);
            }
            .gf-btn-cert {
                background: linear-gradient(135deg, #fbbf24, #f59e0b);
                color: #0b1926;
                border: none;
                padding: 0.72rem 1.35rem;
                border-radius: 999px;
                font-weight: 700;
                font-size: 0.9rem;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 0.45rem;
                transition: transform 0.2s ease, box-shadow 0.2s ease;
            }
            .gf-btn-cert:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 22px rgba(251, 191, 36, 0.45);
            }
            .gf-related-section {
                margin-top: 1.5rem;
            }
            .gf-related-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 1.1rem;
                flex-wrap: wrap;
                gap: 0.5rem;
            }
            .gf-related-head h3 {
                font-size: 1.25rem;
                color: #f8fafc;
                margin: 0;
            }
            .gf-related-head a {
                color: #fbbf24;
                font-size: 0.88rem;
                font-weight: 600;
                text-decoration: none;
            }
            .gf-related-head a:hover { text-decoration: underline; }
            .gf-related-grid {
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 1rem;
            }
            @media (max-width: 960px) {
                .gf-related-grid { grid-template-columns: repeat(2, 1fr); }
            }
            @media (max-width: 520px) {
                .gf-related-grid { grid-template-columns: 1fr; }
            }
            .gf-rel-card {
                background: rgba(19, 45, 66, 0.85);
                border: 1px solid rgba(255, 255, 255, 0.1);
                border-radius: 14px;
                overflow: hidden;
                text-decoration: none;
                color: #f8fafc;
                transition: transform 0.25s ease, border-color 0.25s ease;
                display: flex;
                flex-direction: column;
            }
            .gf-rel-card:hover {
                transform: translateY(-4px);
                border-color: rgba(251, 191, 36, 0.55);
            }
            .gf-rel-card img {
                width: 100%;
                aspect-ratio: 16 / 9;
                object-fit: cover;
                display: block;
            }
            .gf-rel-body {
                padding: 0.85rem 0.95rem 1rem;
            }
            .gf-rel-title {
                font-weight: 700;
                font-size: 0.96rem;
                color: #fbbf24;
                margin-bottom: 0.25rem;
            }
            .gf-rel-sub {
                font-size: 0.8rem;
                color: #cbd5e1;
                line-height: 1.45;
            }
            .gf-toast {
                position: fixed;
                bottom: 24px;
                left: 50%;
                transform: translateX(-50%) translateY(90px);
                background: rgba(11, 26, 42, 0.96);
                color: #f8fafc;
                border: 1px solid #fbbf24;
                padding: 0.75rem 1.35rem;
                border-radius: 999px;
                font-size: 0.9rem;
                font-weight: 600;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
                z-index: 999999;
                opacity: 0;
                pointer-events: none;
                transition: all 0.28s ease;
            }
            .gf-toast.show {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        `;
        document.head.appendChild(style);
    }

    function trackEvent(eventName, params) {
        try {
            if (typeof window.gtag === 'function') {
                window.gtag('event', eventName, params || {});
            } else if (Array.isArray(window.dataLayer)) {
                window.dataLayer.push(Object.assign({ event: eventName }, params || {}));
            }
        } catch (e) {}
    }

    function showToast(msg) {
        if (typeof window.showToast === 'function') {
            try { window.showToast(msg, '✨'); return; } catch (e) {}
        }
        let el = document.getElementById('gfGlobalToast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'gfGlobalToast';
            el.className = 'gf-toast';
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(el._t);
        el._t = setTimeout(() => el.classList.remove('show'), 2800);
    }

    function copyText(text, successMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(
                () => showToast(successMsg),
                () => fallbackCopy(text, successMsg)
            );
        } else {
            fallbackCopy(text, successMsg);
        }
    }

    function fallbackCopy(text, successMsg) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast(successMsg);
        } catch (e) {
            showToast('Không thể tự động sao chép, vui lòng copy thủ công.');
        }
        document.body.removeChild(ta);
    }

    function getCurrentFile() {
        const path = window.location.pathname.split('/').pop();
        return path || 'index.html';
    }

    function getShareUrl() {
        const canonical = document.querySelector('link[rel="canonical"]');
        if (canonical && canonical.href && canonical.href.startsWith('http')) {
            return canonical.href;
        }
        return window.location.href;
    }

    function getDestinationMapQuery() {
        const rawTitle = document.title.replace(/\s*\|\s*GO FAR.*$/i, '').trim();
        const shortName = rawTitle.split(/\s+[—–-]\s+/)[0].trim();
        const cleaned = shortName
            .replace(/\(/g, ', ')
            .replace(/\)/g, '')
            .replace(/\s*&\s*/g, ' ')
            .replace(/\s*,\s*,/g, ',')
            .replace(/\s+/g, ' ')
            .trim();
        return cleaned + ', Việt Nam';
    }

    const IS_EN = (document.documentElement.lang || '').toLowerCase().startsWith('en');

    function injectGoogleMapsDirections() {
        const curFile = getCurrentFile();
        if (!curFile.startsWith('destination-')) return;

        const query = getDestinationMapQuery();
        const dirUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(query);
        const searchUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
        const displayPlace = query.replace(/,\s*(?:Việt Nam|Vietnam)$/i, '');

        // 1. Add button inside sidebar info card (desktop)
        const infoCard = document.querySelector('.sidebar .info-card, .sidebar-card');
        if (infoCard && !infoCard.querySelector('.gf-maps-sidebar-btn')) {
            const sbBtn = document.createElement('a');
            sbBtn.className = 'gf-maps-sidebar-btn';
            sbBtn.href = dirUrl;
            sbBtn.target = '_blank';
            sbBtn.rel = 'noopener noreferrer';
            sbBtn.innerHTML = IS_EN ? '🗺️ Google Maps Directions' : '🗺️ Chỉ Đường Google Maps';
            sbBtn.addEventListener('click', () => trackEvent('gofar_maps_click', { placement: 'sidebar', page: curFile }));
            infoCard.appendChild(sbBtn);
        }

        // 2. Add compact directions bar at the top of main article (visible on both mobile & desktop)
        const mainArea = document.querySelector('.article-main, main .container, .content-container');
        if (mainArea && !document.getElementById('gfMapsTopBar')) {
            const bar = document.createElement('div');
            bar.id = 'gfMapsTopBar';
            bar.className = 'gf-maps-inline-bar';
            bar.innerHTML = IS_EN ? `
                <div class="gf-maps-inline-text">
                    📍 <strong>${displayPlace}</strong> — Open GPS navigation &amp; directions from your location
                </div>
                <div class="gf-maps-inline-btns">
                    <a class="gf-btn gf-btn-maps" style="padding:0.5rem 1rem;font-size:0.84rem;" target="_blank" rel="noopener noreferrer" href="${dirUrl}">🧭 Get Directions</a>
                    <a class="gf-btn gf-btn-copy" style="padding:0.5rem 0.95rem;font-size:0.84rem;" target="_blank" rel="noopener noreferrer" href="${searchUrl}">🗺️ View on Map</a>
                </div>
            ` : `
                <div class="gf-maps-inline-text">
                    📍 <strong>${displayPlace}</strong> — Mở bản đồ định vị &amp; chỉ đường trực tiếp từ vị trí của bạn
                </div>
                <div class="gf-maps-inline-btns">
                    <a class="gf-btn gf-btn-maps" style="padding:0.5rem 1rem;font-size:0.84rem;" target="_blank" rel="noopener noreferrer" href="${dirUrl}">🧭 Chỉ Đường Ngay</a>
                    <a class="gf-btn gf-btn-copy" style="padding:0.5rem 0.95rem;font-size:0.84rem;" target="_blank" rel="noopener noreferrer" href="${searchUrl}">🗺️ Xem Vị Trí</a>
                </div>
            `;
            bar.querySelectorAll('a').forEach((a, i) => {
                a.addEventListener('click', () => trackEvent('gofar_maps_click', { placement: i === 0 ? 'top_dir' : 'top_search', page: curFile }));
            });
            mainArea.insertBefore(bar, mainArea.firstChild);
        }
    }

    function buildShareAndRelatedSection() {
        const curFile = getCurrentFile();
        if (curFile === 'index.html' || curFile === 'policy.html') return;

        const isSpiritual = Boolean(document.getElementById('stagePrayerTextBox') || document.getElementById('pilgrimCompletionModal') || curFile === 'tam-linh.html');
        const shareUrl = getShareUrl();
        const pageTitle = document.title.replace(/\s*\|\s*GO FAR.*$/i, '').trim();

        const wrap = document.createElement('section');
        wrap.className = 'gf-growth-wrap';
        wrap.setAttribute('aria-label', 'Chia sẻ và khám phá thêm');

        const shareCard = document.createElement('div');
        shareCard.className = 'gf-share-card';
        shareCard.innerHTML = `
            <div class="gf-share-title">✨ Chia Sẻ Cẩm Nang Này Đến Người Thân & Bạn Bè</div>
            <p class="gf-share-sub">${isSpiritual ? 'Lưu lại hoặc gửi lộ trình chiêm bái & bài văn khấn chuẩn mực này cho chuyến đi lễ sắp tới.' : 'Lưu lại hoặc chia sẻ cẩm nang du lịch này để cùng lên lịch trình khám phá Việt Nam.'}</p>
            <div class="gf-share-btns">
                ${curFile.startsWith('destination-') ? `<a class="gf-btn gf-btn-maps" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(getDestinationMapQuery())}">🗺️ Chỉ đường Google Maps</a>` : ''}
                <a class="gf-btn gf-btn-fb" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}">📘 Chia sẻ Facebook</a>
                <a class="gf-btn gf-btn-fb" id="gfBtnFollowFb" style="background:linear-gradient(135deg,#2563eb,#1d4ed8);border-color:rgba(147,197,253,0.4);" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/profile.php?id=61597140038774">${IS_EN ? '👍 Follow GO FAR Facebook' : '👍 Theo dõi Facebook GO FAR'}</a>
                <a class="gf-btn" id="gfBtnFollowYt" style="background:linear-gradient(135deg,#dc2626,#b91c1c);border-color:rgba(252,165,165,0.4);" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@gofarvietnam">${IS_EN ? '▶️ YouTube GO FAR' : '▶️ Kênh YouTube GO FAR'}</a>
                <button type="button" class="gf-btn gf-btn-zalo" id="gfBtnZalo">💬 Gửi qua Zalo</button>
                <button type="button" class="gf-btn gf-btn-copy" id="gfBtnCopyUrl">🔗 Sao chép liên kết</button>
                ${navigator.share ? '<button type="button" class="gf-btn gf-btn-native" id="gfBtnNative">📲 Chia sẻ nhanh</button>' : ''}
            </div>
        `;
        wrap.appendChild(shareCard);

        // Related destinations block (skip on tam-linh.html since it already lists all 64)
        if (curFile !== 'tam-linh.html') {
            const pool = (isSpiritual ? RELATED_SPIRITUAL : RELATED_TRAVEL).filter(item => item.url !== curFile);
            // Deterministic rotation based on filename so each page shows varied related links
            let seed = 0;
            for (let i = 0; i < curFile.length; i++) seed += curFile.charCodeAt(i);
            const picked = [];
            for (let i = 0; i < Math.min(4, pool.length); i++) {
                picked.push(pool[(seed + i) % pool.length]);
            }

            const relSec = document.createElement('div');
            relSec.className = 'gf-related-section';
            relSec.innerHTML = `
                <div class="gf-related-head">
                    <h3>${isSpiritual ? '⛩️ Hành Trình Tâm Linh Liên Quan' : '🧭 Khám Phá Thêm Điểm Đến Nổi Bật'}</h3>
                    <a href="${isSpiritual ? 'tam-linh.html' : 'index.html'}">${isSpiritual ? 'Xem tất cả 64 Chùa & Đền →' : 'Về Trang Chủ GO FAR →'}</a>
                </div>
                <div class="gf-related-grid">
                    ${picked.map(item => `
                        <a class="gf-rel-card" href="${item.url}">
                            <img src="${item.img}" alt="${item.title}" loading="lazy">
                            <div class="gf-rel-body">
                                <div class="gf-rel-title">${item.title}</div>
                                <div class="gf-rel-sub">${item.sub}</div>
                            </div>
                        </a>
                    `).join('')}
                </div>
            `;
            wrap.appendChild(relSec);
        }

        // Insert right before footer
        const footer = document.querySelector('footer, .footer, .article-footer');
        if (footer && footer.parentNode) {
            footer.parentNode.insertBefore(wrap, footer);
        } else {
            document.body.appendChild(wrap);
        }

        // Bind events
        const btnFb = wrap.querySelector('.gf-btn-fb');
        if (btnFb) {
            btnFb.addEventListener('click', () => trackEvent('gofar_share', { method: 'facebook', page: curFile }));
        }
        const btnFollowFb = document.getElementById('gfBtnFollowFb');
        if (btnFollowFb) {
            btnFollowFb.addEventListener('click', () => trackEvent('gofar_follow_facebook', { page: curFile }));
        }
        const btnFollowYt = document.getElementById('gfBtnFollowYt');
        if (btnFollowYt) {
            btnFollowYt.addEventListener('click', () => trackEvent('gofar_follow_youtube', { page: curFile }));
        }
        const btnCopy = document.getElementById('gfBtnCopyUrl');
        if (btnCopy) {
            btnCopy.addEventListener('click', () => {
                trackEvent('gofar_share', { method: 'copy_link', page: curFile });
                copyText(shareUrl, '✅ Đã sao chép liên kết bài viết!');
            });
        }
        const btnZalo = document.getElementById('gfBtnZalo');
        if (btnZalo) {
            btnZalo.addEventListener('click', () => {
                trackEvent('gofar_share', { method: 'zalo', page: curFile });
                copyText(shareUrl, '💬 Đã copy link! Hãy dán vào tin nhắn Zalo để gửi cho người thân.');
            });
        }
        const btnNative = document.getElementById('gfBtnNative');
        if (btnNative && navigator.share) {
            btnNative.addEventListener('click', () => {
                trackEvent('gofar_share', { method: 'native_share', page: curFile });
                navigator.share({ title: pageTitle, text: pageTitle + ' — GO FAR', url: shareUrl }).catch(() => {});
            });
        }
    }

    function generateCertificateImage() {
        const canvas = document.createElement('canvas');
        canvas.width = 1200;
        canvas.height = 675;
        const ctx = canvas.getContext('2d');

        // Background radial gradient
        const bg = ctx.createRadialGradient(600, 260, 60, 600, 338, 720);
        bg.addColorStop(0, '#183b5c');
        bg.addColorStop(0.6, '#0d2236');
        bg.addColorStop(1, '#06111c');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 1200, 675);

        // Double Gold Border
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 28, 1144, 619);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(42, 42, 1116, 591);

        // Emblem
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 48px serif';
        ctx.fillText('🪷', 600, 118);

        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#fde68a';
        ctx.fillText('GO FAR — HÀNH TRÌNH TÂM LINH VIỆT NAM', 600, 165);

        // Title
        const compTitleEl = document.querySelector('#pilgrimCompletionModal .completion-title');
        const certTitle = compTitleEl ? compTitleEl.textContent.trim() : 'CHỨNG NHẬN HÀNH HƯƠNG VIÊN MÃN';
        ctx.font = 'bold 34px serif';
        ctx.fillStyle = '#fbbf24';
        wrapCanvasText(ctx, certTitle, 600, 225, 1020, 44);

        // Subtitle
        const subEl = document.querySelector('#pilgrimCompletionModal .completion-subtitle');
        const certSub = subEl ? subEl.textContent.trim() : 'Nguyện cầu thân tâm an lạc, trí sáng tâm trong, gia đạo hưng long, vạn sự cát tường.';
        ctx.font = '20px sans-serif';
        ctx.fillStyle = '#e2e8f0';
        wrapCanvasText(ctx, certSub, 600, 320, 960, 32, 3);

        // Stats bar
        const bows = document.getElementById('compBows')?.textContent?.trim() || 'Viên mãn';
        const incense = document.getElementById('compIncense')?.textContent?.trim() || 'Thành tâm';
        const merit = document.getElementById('compMerit')?.textContent?.trim() || 'An lạc';

        ctx.fillStyle = 'rgba(251, 191, 36, 0.12)';
        ctx.fillRect(180, 455, 840, 86);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(180, 455, 840, 86);

        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#fbbf24';
        ctx.fillText(`🙏 ${bows}   •   🕯️ ${incense}   •   ✨ ${merit}`, 600, 506);

        // Footer watermark & date
        const today = new Date();
        const dateStr = `Ngày ${today.getDate()} tháng ${today.getMonth() + 1} năm ${today.getFullYear()}`;
        ctx.font = '18px sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(`${dateStr}  |  gofarvietnam.com`, 600, 595);

        // Download PNG
        const link = document.createElement('a');
        link.download = 'chung-nhan-hanh-huong-gofar.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        trackEvent('gofar_download_certificate', { page: getCurrentFile() });
        showToast('📸 Đã tải ảnh Chứng Nhận Hành Hương về máy!');
    }

    function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
        const words = text.split(/\s+/);
        let line = '';
        let lines = [];
        for (let n = 0; n < words.length; n++) {
            const testLine = line + (line ? ' ' : '') + words[n];
            if (ctx.measureText(testLine).width > maxWidth && line) {
                lines.push(line);
                line = words[n];
            } else {
                line = testLine;
            }
        }
        if (line) lines.push(line);
        if (maxLines && lines.length > maxLines) {
            lines = lines.slice(0, maxLines);
            lines[maxLines - 1] = lines[maxLines - 1].replace(/\s+\S+$/, '...');
        }
        lines.forEach((l, idx) => ctx.fillText(l, x, y + idx * lineHeight));
    }

    function enhanceCompletionModal() {
        const modal = document.getElementById('pilgrimCompletionModal');
        if (!modal || document.getElementById('gfBtnDownloadCert')) return;

        let actions = modal.querySelector('.completion-actions');
        if (!actions) {
            const box = modal.querySelector('.completion-certificate-box, .completion-card');
            if (!box) return;
            actions = document.createElement('div');
            actions.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;margin-top:1.25rem;';
            box.appendChild(actions);
        }

        const btnImg = document.createElement('button');
        btnImg.type = 'button';
        btnImg.id = 'gfBtnDownloadCert';
        btnImg.className = 'gf-btn-cert';
        btnImg.innerHTML = '📸 Tải Ảnh Chứng Nhận';
        btnImg.addEventListener('click', (e) => {
            e.stopPropagation();
            generateCertificateImage();
        });

        const btnShareCert = document.createElement('button');
        btnShareCert.type = 'button';
        btnShareCert.className = 'gf-btn gf-btn-fb';
        btnShareCert.innerHTML = '📘 Chia Sẻ Chứng Nhận';
        btnShareCert.addEventListener('click', (e) => {
            e.stopPropagation();
            const url = getShareUrl();
            window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener,noreferrer');
        });

        actions.insertBefore(btnShareCert, actions.firstChild);
        actions.insertBefore(btnImg, actions.firstChild);
    }

    function enhancePrayerCopy() {
        const prayerBox = document.getElementById('stagePrayerTextBox');
        if (!prayerBox) return;
        // If no copy button exists next to #btnReadPrayerOnline, add one
        const readBtn = document.getElementById('btnReadPrayerOnline');
        if (readBtn && readBtn.parentNode && !readBtn.parentNode.querySelector('.btn-prayer-copy-small, #gfCopyPrayerBtn')) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'gfCopyPrayerBtn';
            btn.className = 'gf-btn gf-btn-copy';
            btn.style.padding = '0.45rem 0.9rem';
            btn.style.fontSize = '0.82rem';
            btn.innerHTML = '📋 Copy Văn Khấn';
            btn.addEventListener('click', () => {
                copyText(prayerBox.textContent.trim(), '📋 Đã sao chép bài văn khấn!');
            });
            readBtn.parentNode.appendChild(btn);
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        injectStyles();
        injectGoogleMapsDirections();
        buildShareAndRelatedSection();
        enhanceCompletionModal();
        enhancePrayerCopy();
    });
})();
