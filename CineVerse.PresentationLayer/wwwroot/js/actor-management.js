/* CineVerse Admin – Oyuncu Yönetimi (arama, filtre, sıralama, sayfalama, silme onayı)
   Layout script'indeki global isimlerle ($, $$) çakışmaması için IIFE içindedir. */
(() => {
    'use strict';

    const STORAGE_KEY = 'cineverse_admin_actor_filters';
    const byId = (id) => document.getElementById(id);

    /* Türkçe karakter ve aksanlardan bağımsız arama: "cagatay" → "Çağatay" */
    const normalize = (value) => String(value ?? '')
        .toLocaleLowerCase('tr-TR')
        .replace(/ı/g, 'i')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .replace(/\s+/g, ' ');

    function initMeters() {
        document.querySelectorAll('[data-meter]').forEach((el) => {
            el.style.width = `${el.dataset.meter}%`;
        });
    }

    /* Yüklenemeyen fotoğraf kaldırılır, arkadaki baş harfler görünür. */
    function initPhotos() {
        document.querySelectorAll('.actor-card__photo').forEach((img) => {
            if (img.complete && img.naturalWidth === 0) img.remove();
            else img.addEventListener('error', () => img.remove(), { once: true });
        });
    }

    function initList() {
        const grid = byId('actorGrid');
        if (!grid) return;

        const form = byId('actorFilters');
        const search = byId('actorSearch');
        const status = byId('actorStatusFilter');
        const nationality = byId('actorNationalityFilter');
        const sort = byId('actorSort');
        const pageSize = byId('actorPageSize');
        const pagination = byId('actorPagination');
        const noResults = byId('actorNoResults');
        const info = byId('actorInfo');

        const cards = Array.from(grid.children).map((el) => ({
            el,
            name: el.dataset.name,
            search: normalize(el.dataset.name),
            status: el.dataset.status,
            nationality: el.dataset.nationality || '',
            films: Number(el.dataset.films) || 0
        }));

        const collator = new Intl.Collator('tr-TR', { sensitivity: 'base' });
        const byName = (a, b) => collator.compare(a.name, b.name);
        const sorters = {
            'name-asc': byName,
            'name-desc': (a, b) => byName(b, a),
            'films-desc': (a, b) => b.films - a.films || byName(a, b),
            'films-asc': (a, b) => a.films - b.films || byName(a, b)
        };

        let page = 1;

        /* Durum değiştirme/silme sonrası sayfa yenilense de filtreler korunur. */
        const save = () => {
            try {
                sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
                    search: search.value,
                    status: status.value,
                    nationality: nationality?.value ?? '',
                    sort: sort.value,
                    pageSize: pageSize.value,
                    page
                }));
            } catch { /* depolama kapalıysa yok say */ }
        };

        const restore = () => {
            try {
                const state = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
                if (!state) return;
                const setSelect = (select, value) => {
                    if (select && Array.from(select.options).some((o) => o.value === value)) select.value = value;
                };
                search.value = state.search ?? '';
                setSelect(status, state.status);
                setSelect(nationality, state.nationality);
                setSelect(sort, state.sort);
                setSelect(pageSize, state.pageSize);
                page = Number(state.page) || 1;
            } catch { /* bozuk kayıt: varsayılanlar kullanılır */ }
        };

        const pageButton = (target, html, { disabled = false, current = false, label }) => {
            const li = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'page-btn';
            button.dataset.page = target;
            button.disabled = disabled;
            button.setAttribute('aria-label', label);
            if (current) button.setAttribute('aria-current', 'page');
            button.innerHTML = html;
            li.append(button);
            return li;
        };

        const renderPagination = (pages) => {
            if (pages <= 1) {
                pagination.replaceChildren();
                return;
            }
            const numbers = [...new Set([1, page - 1, page, page + 1, pages])]
                .filter((n) => n >= 1 && n <= pages)
                .sort((a, b) => a - b);

            const items = [pageButton(page - 1, '<i class="bi bi-chevron-left"></i>', { disabled: page === 1, label: 'Önceki sayfa' })];
            numbers.forEach((n, i) => {
                if (i && n - numbers[i - 1] > 1) {
                    const gap = document.createElement('li');
                    gap.className = 'page-ellipsis';
                    gap.textContent = '…';
                    items.push(gap);
                }
                items.push(pageButton(n, String(n), { current: n === page, label: `${n}. sayfa` }));
            });
            items.push(pageButton(page + 1, '<i class="bi bi-chevron-right"></i>', { disabled: page === pages, label: 'Sonraki sayfa' }));
            pagination.replaceChildren(...items);
        };

        const render = () => {
            const query = normalize(search.value);
            const visible = cards
                .filter((c) => (!query || c.search.includes(query))
                    && (status.value === 'all' || c.status === status.value)
                    && (!nationality?.value || c.nationality === nationality.value))
                .sort(sorters[sort.value]);

            const size = Number(pageSize.value);
            const pages = Math.max(1, Math.ceil(visible.length / size));
            page = Math.min(Math.max(1, page), pages);
            const start = (page - 1) * size;
            const shown = new Set(visible.slice(start, start + size));

            visible.forEach((c) => grid.append(c.el));
            cards.forEach((c) => { c.el.hidden = !shown.has(c); });

            noResults.hidden = visible.length > 0;
            info.textContent = visible.length
                ? `${visible.length} oyuncudan ${start + 1}–${start + shown.size} arası gösteriliyor`
                : 'Gösterilecek oyuncu yok';

            renderPagination(pages);
            save();
        };

        const resetToFirstPage = () => { page = 1; render(); };

        search.addEventListener('input', resetToFirstPage);
        [status, nationality, sort, pageSize].forEach((el) => el?.addEventListener('change', resetToFirstPage));
        form.addEventListener('submit', (e) => e.preventDefault());
        /* reset olayı alanlar temizlenmeden önce tetiklenir */
        form.addEventListener('reset', () => setTimeout(resetToFirstPage));

        pagination.addEventListener('click', (e) => {
            const button = e.target.closest('[data-page]');
            if (!button || button.disabled) return;
            page = Number(button.dataset.page);
            render();
            form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });

        restore();
        render();
    }

    function initDeleteModal() {
        const modal = byId('deleteActorModal');
        if (!modal) return;

        modal.addEventListener('show.bs.modal', (e) => {
            const { actorId, actorName, actorFilms, actorActive } = e.relatedTarget.dataset;
            const blocked = Number(actorFilms) > 0;

            byId('deleteActorId').value = actorId;
            byId('deleteActorName').textContent = actorName;
            byId('deleteActorFilms').textContent = actorFilms;
            byId('deleteActorTitle').textContent = blocked ? 'Bu oyuncu silinemez' : 'Oyuncu silinsin mi?';
            byId('deleteActorMessage').textContent = blocked
                ? 'Oyuncunun film ilişkileri bulunuyor.'
                : 'Bu işlem geri alınamaz.';
            byId('deleteActorIcon').className = `confirm-icon ${blocked ? 'confirm-icon--warning' : 'confirm-icon--danger'}`;
            byId('deleteActorBlocked').hidden = !blocked;
            byId('deleteActorConfirm').hidden = blocked;
            /* Enter tuşu gizli silme butonunu tetiklemesin */
            byId('deleteActorConfirm').disabled = blocked;
            const deactivate = byId('deleteActorDeactivate');
            deactivate.hidden = !(blocked && actorActive === 'true');
            deactivate.disabled = deactivate.hidden;
        });
    }

    /* Çift tıklamayla aynı POST'un iki kez gitmesini (durumun geri dönmesini) engeller. */
    function initSingleSubmit() {
        document.querySelectorAll('form[data-single-submit]').forEach((form) => {
            form.addEventListener('submit', (e) => {
                if (form.dataset.submitting) e.preventDefault();
                else form.dataset.submitting = 'true';
            });
        });
        window.addEventListener('pageshow', () => {
            document.querySelectorAll('form[data-submitting]').forEach((f) => delete f.dataset.submitting);
        });
    }

    initMeters();
    initPhotos();
    initList();
    initDeleteModal();
    initSingleSubmit();
})();
