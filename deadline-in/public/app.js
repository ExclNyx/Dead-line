'use strict';
(() => {
  const KEY = 'deadlinein.v1';
  const THEME_KEY = 'deadlinein.theme';
  const TYPES = { text: 'Teks', h: 'Judul', todo: 'To-do', deadline: 'Deadline' };
  const HINT = { text: 'Tulis sesuatu', h: 'Judul bagian', todo: 'Tugas', deadline: 'Nama deadline' };
  const ID_RE = /^[\w-]{1,40}$/;
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  const $ = (s, r = document) => r.querySelector(s);
  const main = $('#main');
  const uid = () => Math.random().toString(36).slice(2, 10);

  let pages = [];
  let corrupt = null; // isi mentah kalau data tersimpan rusak
  let want = [];      // selector yang mau difokuskan setelah render

  function el(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, '');
      else if (v !== false && v != null) n.setAttribute(k, v);
    }
    n.append(...kids);
    return n;
  }

  /* ---------- data ---------- */
  const block = (type = 'text', text = '') => ({ id: uid(), type, text, date: '', done: false });

  function seed() {
    return [{
      id: uid(),
      title: 'Mulai di sini',
      blocks: [
        block('h', 'Cara pakai'),
        block('text', 'Tulis apa saja di halaman ini. Enter membuat blok baru. Backspace di blok kosong menghapusnya.'),
        block('todo', 'Centang saya kalau sudah selesai'),
        block('deadline', 'Blok Deadline punya tanggal tenggat dan hitung mundur'),
        block('text', 'Semua blok Deadline dari semua halaman terkumpul di "Semua deadline". Ubah jenis blok lewat menu di bawah blok yang sedang dipilih.'),
      ],
    }];
  }

  // Validasi data dari localStorage dan dari berkas impor. Id dibatasi karena dipakai di selector dan hash.
  function clean(raw) {
    if (!raw || !Array.isArray(raw.pages)) throw new Error('format');
    return raw.pages.map((p) => {
      if (!p || !ID_RE.test(p.id) || !Array.isArray(p.blocks)) throw new Error('format');
      return {
        id: p.id,
        title: String(p.title ?? '').slice(0, 120),
        blocks: p.blocks.map((b) => {
          if (!b || !ID_RE.test(b.id) || !Object.hasOwn(TYPES, b.type)) throw new Error('format');
          return {
            id: b.id,
            type: b.type,
            text: String(b.text ?? ''),
            date: DATE_RE.test(b.date) ? b.date : '',
            done: b.done === true,
          };
        }),
      };
    });
  }

  function load() {
    let raw;
    try {
      raw = localStorage.getItem(KEY);
    } catch {
      banner('Browser menolak penyimpanan (mode privat?). Data hilang saat tab ditutup. Pakai Ekspor data untuk cadangan.');
      return seed();
    }
    if (raw === null) return seed();
    try {
      return clean(JSON.parse(raw));
    } catch {
      corrupt = raw;
      return [];
    }
  }

  function save() {
    if (corrupt !== null) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, pages }));
    } catch {
      banner('Data gagal disimpan (penyimpanan penuh atau diblokir). Pakai Ekspor data sekarang.');
    }
  }

  function banner(msg) {
    $('#banner-t').textContent = msg;
    $('#banner').hidden = !msg;
  }

  /* ---------- tanggal ---------- */
  const parse = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const todayStart = () => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  };
  const left = (iso) => Math.round((parse(iso) - todayStart()) / 864e5);
  const fmt = (iso) => parse(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  function stamp(b) {
    const s = el('span', { class: 'stamp' });
    if (b.done) return (s.textContent = 'Selesai'), s;
    if (!b.date) return (s.textContent = 'Tanpa tanggal'), s;
    const n = left(b.date);
    s.textContent = n < 0 ? `Telat ${-n} hari` : n === 0 ? 'Hari ini' : `H-${n}`;
    if (n <= 2) s.classList.add('hot');
    return s;
  }

  const deadlines = () => pages.flatMap((p) => p.blocks.filter((b) => b.type === 'deadline').map((b) => ({ p, b })));
  const label = (p) => p.title || 'Tanpa judul';
  const sel = (b, what = '.ta') => `[data-id="${b.id}"] ${what}`;

  /* ---------- sidebar ---------- */
  function renderSide(cur) {
    const ul = $('#pages');
    ul.replaceChildren();
    for (const p of pages) {
      const a = el('a', { href: `#/p/${p.id}`, 'data-id': p.id, text: label(p) });
      if (cur === p.id) a.setAttribute('aria-current', 'page');
      ul.append(el('li', {}, a));
    }
    const all = $('#nav-all');
    if (cur === 'all') all.setAttribute('aria-current', 'page');
    else all.removeAttribute('aria-current');
    const urgent = deadlines().filter(({ b }) => !b.done && b.date && left(b.date) <= 0).length;
    $('#urgent').hidden = !urgent;
    $('#urgent-n').textContent = urgent || '';
  }

  /* ---------- render umum ---------- */
  const fit = (t) => {
    t.style.height = 'auto';
    t.style.height = `${t.scrollHeight}px`;
  };

  function finish() {
    main.querySelectorAll('.ta').forEach(fit);
    for (const s of want) {
      const t = $(s);
      if (t && !t.disabled) {
        t.focus();
        break;
      }
    }
    want = [];
  }

  function setHead(text) {
    $('#crumb').textContent = text;
    document.title = `${text} | deadline.in`;
  }

  /* ---------- halaman ---------- */
  function mutate(p, fn, ...focus) {
    fn();
    save();
    want = focus;
    viewPage(p);
  }

  function swapRow(p, b, focus) {
    const old = $(`[data-id="${b.id}"]`, main);
    const nr = row(p, b);
    old.replaceWith(nr);
    fit($('.ta', nr));
    renderSide(p.id);
    $(focus, nr)?.focus();
  }

  function row(p, b) {
    const i = p.blocks.indexOf(b);
    const r = el('div', { class: `block b-${b.type}${b.done ? ' done' : ''}`, 'data-id': b.id });

    if (b.type === 'todo' || b.type === 'deadline') {
      const c = el('input', { type: 'checkbox', 'aria-label': 'Tandai selesai' });
      c.checked = b.done;
      c.addEventListener('change', () => {
        b.done = c.checked;
        save();
        swapRow(p, b, 'input[type="checkbox"]');
      });
      r.append(el('label', { class: 'chk' }, c));
    }

    const ta = el('textarea', { class: 'ta', rows: 1, 'aria-label': `Isi blok ${TYPES[b.type]}`, placeholder: HINT[b.type] });
    ta.value = b.text;
    ta.addEventListener('input', () => {
      b.text = ta.value;
      fit(ta);
      save();
    });
    ta.addEventListener('keydown', (e) => {
      if (e.isComposing) return;
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (b.type === 'todo' && !b.text) {
          mutate(p, () => (b.type = 'text'), sel(b));
          return;
        }
        const nb = block(b.type === 'todo' ? 'todo' : 'text');
        mutate(p, () => p.blocks.splice(i + 1, 0, nb), sel(nb));
      } else if (e.key === 'Backspace' && !b.text && p.blocks.length > 1) {
        e.preventDefault();
        const prev = p.blocks[i - 1] || p.blocks[i + 1];
        mutate(p, () => p.blocks.splice(i, 1), sel(prev));
      }
    });

    const body = el('div', { class: 'body' }, ta);

    if (b.type === 'deadline') {
      const d = el('input', { type: 'date', id: `d-${b.id}` });
      d.value = b.date;
      d.addEventListener('change', () => {
        b.date = DATE_RE.test(d.value) ? d.value : '';
        save();
        swapRow(p, b, 'input[type="date"]');
      });
      body.append(el('div', { class: 'meta' }, el('label', { for: d.id, text: 'Tenggat' }), d, stamp(b)));
    }

    const type = el('select', { 'aria-label': 'Jenis blok' },
      ...Object.entries(TYPES).map(([t, l]) => el('option', { value: t, text: l })));
    type.value = b.type;
    type.addEventListener('change', () => mutate(p, () => (b.type = type.value), sel(b, 'select')));

    const up = el('button', { type: 'button', class: 'btn up', text: 'Naik', 'aria-label': 'Pindahkan blok ke atas', disabled: i === 0 });
    up.addEventListener('click', () =>
      mutate(p, () => [p.blocks[i - 1], p.blocks[i]] = [p.blocks[i], p.blocks[i - 1]], sel(b, '.up'), sel(b)));
    const down = el('button', { type: 'button', class: 'btn down', text: 'Turun', 'aria-label': 'Pindahkan blok ke bawah', disabled: i === p.blocks.length - 1 });
    down.addEventListener('click', () =>
      mutate(p, () => [p.blocks[i + 1], p.blocks[i]] = [p.blocks[i], p.blocks[i + 1]], sel(b, '.down'), sel(b)));
    const del = el('button', { type: 'button', class: 'btn', text: 'Hapus', 'aria-label': 'Hapus blok' });
    del.addEventListener('click', () => {
      const near = p.blocks[i + 1] || p.blocks[i - 1];
      mutate(p, () => p.blocks.splice(i, 1), near ? sel(near) : '.adders button');
    });

    body.append(el('div', { class: 'acts' }, type, up, down, del));
    r.append(body);
    return r;
  }

  function viewPage(p) {
    renderSide(p.id);
    setHead(label(p));

    const title = el('input', { class: 'title', 'aria-label': 'Judul halaman', placeholder: 'Tanpa judul', maxlength: 120 });
    title.value = p.title;
    title.addEventListener('input', () => {
      p.title = title.value;
      save();
      $(`#pages a[data-id="${p.id}"]`).textContent = label(p);
      setHead(label(p));
    });
    title.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && p.blocks[0]) {
        e.preventDefault();
        $(sel(p.blocks[0]))?.focus();
      }
    });

    const list = el('div', { class: 'blocks' }, ...p.blocks.map((b) => row(p, b)));

    const adders = el('div', { class: 'adders', role: 'group', 'aria-label': 'Tambah blok' },
      ...Object.entries(TYPES).map(([t, l]) =>
        el('button', {
          type: 'button', class: 'btn', text: `+ ${l}`,
          onclick: () => {
            const nb = block(t);
            mutate(p, () => p.blocks.push(nb), sel(nb));
          },
        })));

    const empty = p.blocks.length
      ? null
      : el('div', { class: 'empty' }, el('p', { text: 'Halaman ini kosong. Tambah blok dengan tombol di bawah.' }));

    const rm = el('button', {
      type: 'button', class: 'btn', text: 'Hapus halaman',
      onclick: () => {
        if (!confirm(`Hapus halaman "${label(p)}" beserta isinya?`)) return;
        pages = pages.filter((x) => x !== p);
        save();
        location.hash = '#/all';
      },
    });

    main.replaceChildren(el('h1', {}, title), list, empty, adders, el('div', { class: 'danger-zone' }, rm));
    finish();
  }

  /* ---------- semua deadline ---------- */
  const GROUPS = [
    ['late', 'Telat'],
    ['today', 'Hari ini'],
    ['week', '7 hari ke depan'],
    ['later', 'Nanti'],
    ['none', 'Belum ada tanggal'],
    ['done', 'Selesai'],
  ];
  function bucket(b) {
    if (b.done) return 'done';
    if (!b.date) return 'none';
    const n = left(b.date);
    return n < 0 ? 'late' : n === 0 ? 'today' : n <= 7 ? 'week' : 'later';
  }

  function viewAll() {
    renderSide('all');
    setHead('Semua deadline');
    const items = deadlines();
    main.replaceChildren(el('h1', { text: 'Semua deadline' }));

    if (!items.length) {
      main.append(el('div', { class: 'empty' },
        el('p', { text: 'Belum ada deadline. Buka sebuah halaman, lalu tambah blok Deadline. Semuanya akan terkumpul di sini.' }),
        el('button', { type: 'button', class: 'btn primary', text: 'Buat halaman', onclick: () => $('#add-page').click() })));
      return finish();
    }

    for (const [key, name] of GROUPS) {
      const rows = items
        .filter(({ b }) => bucket(b) === key)
        .sort((x, y) => (x.b.date || '9').localeCompare(y.b.date || '9'));
      if (!rows.length) continue;
      const ul = el('ul', { class: 'list' });
      for (const { p, b } of rows) {
        const c = el('input', { type: 'checkbox', 'aria-label': `Tandai selesai: ${b.text || 'Tanpa nama'}` });
        c.checked = b.done;
        c.addEventListener('change', () => {
          b.done = c.checked;
          save();
          want = [`[data-bid="${b.id}"] input`];
          viewAll();
        });
        ul.append(el('li', { class: `item${b.done ? ' done' : ''}`, 'data-bid': b.id },
          el('label', { class: 'chk' }, c),
          el('div', { class: 'body' },
            el('a', { class: 'name', href: `#/p/${p.id}`, text: b.text || 'Tanpa nama' }),
            el('div', { class: 'sub', text: b.date ? `${label(p)} · ${fmt(b.date)}` : label(p) })),
          stamp(b)));
      }
      main.append(el('h2', { text: name }), ul);
    }
    finish();
  }

  function viewCorrupt() {
    renderSide(null);
    setHead('Data rusak');
    main.replaceChildren(
      el('h1', { text: 'Data tidak bisa dibaca' }),
      el('div', { class: 'empty' },
        el('p', { text: 'Data tersimpan di browser ini rusak. Kalau browser mengizinkan, salinan mentahnya disimpan dulu sebelum mulai dari kosong.' }),
        el('button', {
          type: 'button', class: 'btn primary', text: 'Mulai dari kosong',
          onclick: () => {
            try { localStorage.setItem(`${KEY}.rusak`, corrupt); } catch { /* shortcut: backup gagal diabaikan */ }
            corrupt = null;
            pages = seed();
            save();
            location.hash = '';
            route();
          },
        })));
  }

  /* ---------- router ---------- */
  function route() {
    closeMenu();
    if (corrupt !== null) return viewCorrupt();
    const m = location.hash.match(/^#\/p\/([\w-]+)$/);
    const page = m && pages.find((p) => p.id === m[1]);
    if (page) return viewPage(page);
    if (!location.hash && pages.length) return viewPage(pages[0]);
    viewAll();
  }

  /* ---------- menu HP ---------- */
  const menuBtn = $('#menu');
  function openMenu() {
    document.body.classList.add('menu-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    $('#nav-all').focus();
  }
  function closeMenu(returnFocus) {
    if (!document.body.classList.contains('menu-open')) return;
    document.body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener('click', () =>
    document.body.classList.contains('menu-open') ? closeMenu(true) : openMenu());
  $('#scrim').addEventListener('click', () => closeMenu(true));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu(true);
  });

  /* ---------- tombol sidebar ---------- */
  $('#add-page').addEventListener('click', () => {
    const p = { id: uid(), title: '', blocks: [block()] };
    pages.push(p);
    save();
    want = ['.title'];
    location.hash = `#/p/${p.id}`;
  });

  const themeBtn = $('#theme');
  function paintTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
  }
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* tema tetap jalan untuk sesi ini */ }
    paintTheme();
  });

  $('#export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ app: 'deadline.in', v: 1, pages }, null, 2)], { type: 'application/json' });
    const a = el('a', { href: URL.createObjectURL(blob), download: `deadline-in-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  $('#import-btn').addEventListener('click', () => $('#import').click());
  $('#import').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    let next;
    try {
      next = clean(JSON.parse(await f.text()));
    } catch {
      return banner('Berkas tidak valid. Pilih berkas JSON hasil Ekspor data dari deadline.in.');
    }
    if (!confirm('Ganti semua data di browser ini dengan isi berkas?')) return;
    pages = next;
    corrupt = null;
    save();
    banner('Data berhasil diimpor.');
    location.hash = '';
    route();
  });

  $('#banner-x').addEventListener('click', () => banner(''));
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => main.querySelectorAll('.ta').forEach(fit));

  /* ---------- mulai ---------- */
  pages = load();
  paintTheme();
  route();
})();
