(function () {
  const App = window.PartiApp;

  let selectedGameId = App.GAMES[0].id;
  let selectedPackId = null;

  function formatItemPreview(kind, item) {
    const esc = App.UI.escapeHtml;
    if (kind === 'taboo') {
      return `<div><strong style="color:#c4b5fd;">${esc(item.word)}</strong><div style="font-size:0.78rem;color:#fda4af;margin-top:2px;">Yasaklı: ${(item.forbidden || []).map(esc).join(', ')}</div></div>`;
    }
    if (kind === 'wavelength') {
      return `<div><strong style="color:#93c5fd;">${esc(item.left)}</strong> <span style="color:var(--text-muted);">↔</span> <strong style="color:#f9a8d4;">${esc(item.right)}</strong></div>`;
    }
    if (kind === 'ranking') {
      return `<div><strong>${esc(item.theme)}</strong><div style="font-size:0.78rem;color:var(--text-secondary);">${(item.items || []).length} öğe</div></div>`;
    }
    if (kind === 'artist') {
      return `<div><span class="badge" style="margin-right:6px;">${esc(item.category)}</span><strong>${esc(item.word)}</strong></div>`;
    }
    if (kind === 'tod') {
      const badge = item.type === 'truth' ? 'Doğruluk' : 'Cesaret';
      const lvl = item.level === 'bold' ? 'İddialı' : 'Hafif';
      const color = item.type === 'truth' ? 'rgba(124,92,255,0.22);color:#c4b5fd;' : 'rgba(255,59,92,0.22);color:#fda4af;';
      return `<div><span class="badge" style="margin-bottom:5px;background:${color}">${badge} · ${lvl}</span><div>${esc(item.text)}</div></div>`;
    }
    if (kind === 'pair') {
      return `<div><strong style="color:#60a5fa;">A:</strong> ${esc(item.a)}<br><strong style="color:#f472b6;">B:</strong> ${esc(item.b)}</div>`;
    }
    if (kind === 'spy') {
      return `<div><strong>${esc(item.word)}</strong> <span style="color:var(--text-muted);">/</span> <span style="color:var(--text-secondary);">Benzer: ${esc(item.decoy)}</span></div>`;
    }
    if (kind === 'draft') {
      return `<div><strong>${esc(item.theme)}</strong><div style="font-size:0.78rem;color:var(--text-secondary);">${(item.options || []).length} seçenek</div></div>`;
    }
    return `<div>${esc(item)}</div>`;
  }

  function renderAddForm(kind) {
    if (kind === 'taboo') {
      return `
        <form id="ed-add-form" class="list-stack">
          <input id="ed-tb-word" class="input" placeholder="Ana kelime (ör. TELEFON)" required>
          <input id="ed-tb-forb" class="input" placeholder="5 yasaklı kelimeyi virgülle yaz (Aramak, Ekran, Mesaj, Şarj, Mobil)" required>
          <button class="btn btn-primary btn-block" type="submit">+ Tabu Kartı Ekle</button>
        </form>
      `;
    }
    if (kind === 'wavelength') {
      return `
        <form id="ed-add-form" class="list-stack">
          <input id="ed-wl-l" class="input" placeholder="Sol uç (ör. Çok Soğuk)" required>
          <input id="ed-wl-r" class="input" placeholder="Sağ uç (ör. Kaynar Sıcak)" required>
          <button class="btn btn-primary btn-block" type="submit">+ Spektrum Ekle</button>
        </form>
      `;
    }
    if (kind === 'ranking') {
      return `
        <form id="ed-add-form" class="list-stack">
          <input id="ed-rk-theme" class="input" placeholder="Tema adı (ör. En İyi Diziler)" required>
          <textarea id="ed-rk-items" class="textarea" placeholder="En az 5 öğeyi virgülle veya alt alta yaz..." required></textarea>
          <button class="btn btn-primary btn-block" type="submit">+ Kör Sıralama Teması Ekle</button>
        </form>
      `;
    }
    if (kind === 'artist') {
      return `
        <form id="ed-add-form" class="list-stack">
          <input id="ed-ar-cat" class="input" placeholder="Kategori (ör. Hayvan)" required>
          <input id="ed-ar-word" class="input" placeholder="Çizilecek kelime (ör. Penguen)" required>
          <button class="btn btn-primary btn-block" type="submit">+ Çizim Kelimesi Ekle</button>
        </form>
      `;
    }
    if (kind === 'tod') {
      return `
        <form id="ed-add-form" class="list-stack">
          <div class="btn-row">
            <select id="ed-tod-type" class="select">
              <option value="truth">Doğruluk</option>
              <option value="dare">Cesaret</option>
            </select>
            <select id="ed-tod-level" class="select">
              <option value="mild">Hafif / Eğlenceli</option>
              <option value="bold">İddialı / Komik</option>
            </select>
          </div>
          <input id="ed-text" class="input" placeholder="Yeni soru veya görev yaz..." required>
          <button class="btn btn-primary btn-block" type="submit">+ Ekle</button>
        </form>
      `;
    }
    if (kind === 'pair') {
      return `
        <form id="ed-add-form" class="list-stack">
          <input id="ed-a" class="input" placeholder="1. Seçenek (O)" required>
          <input id="ed-b" class="input" placeholder="2. Seçenek (Bu)" required>
          <button class="btn btn-primary btn-block" type="submit">+ İkilem Ekle</button>
        </form>
      `;
    }
    if (kind === 'spy') {
      return `
        <form id="ed-add-form" class="list-stack">
          <input id="ed-word" class="input" placeholder="Ana kelime (ör. Çay)" required>
          <input id="ed-decoy" class="input" placeholder="Benzer ajan kelimesi (ör. Kahve)" required>
          <button class="btn btn-primary btn-block" type="submit">+ Kelime Çifti Ekle</button>
        </form>
      `;
    }
    if (kind === 'draft') {
      return `
        <form id="ed-add-form" class="list-stack">
          <input id="ed-theme" class="input" placeholder="Tema adı (ör. Süper Okul Gezisi)" required>
          <textarea id="ed-options" class="textarea" placeholder="Her satıra 'Ürün Adı | Etiket | Kısa Açıklama' yaz (en az 4 satır)&#10;Örn:&#10;Özel Otobüs | Araç | Wi-Fi ve prizli VIP otobüs&#10;Dev Hoparlör | Müzik | Yol boyunca konser havası&#10;Sınırsız Tost | Yemek | Her molada sıcak tost&#10;Fotoğrafçı | Anı | Profesyonel kamera ekibi" required></textarea>
          <button class="btn btn-primary btn-block" type="submit">+ Açık Artırma Teması Ekle</button>
        </form>
      `;
    }
    return `
      <form id="ed-add-form" class="input-row">
        <input id="ed-text" class="input" placeholder="Yeni kelime veya soru yaz..." required>
        <button class="btn btn-primary" type="submit">Ekle</button>
      </form>
    `;
  }

  function render(root) {
    const game = App.GAMES.find((g) => g.id === selectedGameId) || App.GAMES[0];
    const packs = App.Store.getPacks(game.id);
    if (!packs.find((p) => p.id === selectedPackId)) {
      selectedPackId = packs[0] ? packs[0].id : null;
    }
    const activePack = App.Store.getPack(game.id, selectedPackId);

    root.innerHTML = `
      <div class="view-enter">
        <section class="panel">
          <div class="panel-title">
            <span>Paket Yönetimi & Yedek</span>
          </div>
          <div class="btn-row" style="margin-bottom:14px;">
            <button class="btn btn-secondary btn-sm" id="ed-export">Dışa Aktar (JSON)</button>
            <button class="btn btn-secondary btn-sm" id="ed-import-btn">İçe Aktar (JSON)</button>
            <input type="file" id="ed-import-file" accept=".json,application/json" class="hidden">
          </div>

          <label class="section-label" for="ed-game-select">Oyun Modu</label>
          <select id="ed-game-select" class="select" style="margin-bottom:14px;">
            ${App.GAMES.map((g) => `<option value="${g.id}" ${g.id === game.id ? 'selected' : ''}>${App.UI.escapeHtml(g.title)}</option>`).join('')}
          </select>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <span class="section-label" style="margin:0;">Desteler (${packs.length})</span>
            <button class="btn btn-sm btn-primary" id="ed-new-pack">+ Yeni Paket Oluştur</button>
          </div>

          <div class="chip-group" style="margin-bottom:12px;">
            ${packs.map((p) => `
              <button class="chip ${activePack && p.id === activePack.id ? 'active' : ''}" data-ed-pack="${App.UI.escapeHtml(p.id)}">
                ${App.UI.escapeHtml(p.name)} (${p.items.length})
              </button>
            `).join('')}
          </div>

          ${activePack ? `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--border-subtle);">
              <span style="font-size:0.84rem;color:var(--text-secondary);">Seçili: <strong style="color:var(--text-primary);">${App.UI.escapeHtml(activePack.name)}</strong></span>
              <div style="display:flex;gap:6px;">
                ${packs.length > 1 ? `<button class="btn btn-sm btn-danger" id="ed-del-pack">Paketi Sil</button>` : ''}
                <button class="btn btn-sm btn-ghost" id="ed-reset-game">Varsayılana Dön</button>
              </div>
            </div>
          ` : ''}
        </section>

        ${activePack ? `
          <section class="panel">
            <div class="panel-title">Yeni İçerik Ekle</div>
            ${renderAddForm(game.itemKind)}
          </section>

          <section class="panel">
            <div class="panel-title">
              <span>Mevcut İçerikler</span>
              <span class="badge">${activePack.items.length} öğe</span>
            </div>
            ${activePack.items.length === 0
              ? `<div class="alert alert-warn">Bu paket şu an boş. Yukarıdan yeni içerik ekleyebilirsin.</div>`
              : `<div class="list-stack">
                  ${activePack.items.map((item, idx) => `
                    <div class="list-item">
                      <div style="font-size:0.9rem;min-width:0;flex:1;">${formatItemPreview(game.itemKind, item)}</div>
                      <button class="btn btn-sm btn-danger" data-del-item="${idx}" aria-label="Sil">Sil</button>
                    </div>
                  `).join('')}
                </div>`}
          </section>
        ` : ''}
      </div>
    `;

    root.querySelector('#ed-export').addEventListener('click', () => {
      const json = App.Store.exportPacksJSON();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `parti-kutusu-paketler-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      App.Audio.correct();
      App.UI.toast('Tüm paketler JSON dosyası olarak indirildi!', 'success');
    });

    const fileInput = root.querySelector('#ed-import-file');
    root.querySelector('#ed-import-btn').addEventListener('click', () => {
      fileInput.click();
    });
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const count = App.Store.importPacksJSON(String(reader.result || ''));
          App.Audio.correct();
          App.UI.burstFX(['#22c55e', '#7c5cff', '#fbbf24']);
          App.UI.toast(`${count} paket başarıyla içe aktarıldı!`, 'success');
          render(root);
        } catch (err) {
          App.Audio.error();
          App.UI.toast('İçe aktarma hatası: ' + (err.message || 'Geçersiz JSON'), 'error');
        }
      };
      reader.readAsText(file, 'utf-8');
    });

    root.querySelector('#ed-game-select').addEventListener('change', (e) => {
      selectedGameId = e.target.value;
      selectedPackId = null;
      App.Audio.tap();
      render(root);
    });

    root.querySelectorAll('[data-ed-pack]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedPackId = btn.dataset.edPack;
        App.Audio.tap();
        render(root);
      });
    });

    root.querySelector('#ed-new-pack').addEventListener('click', () => {
      App.Audio.tap();
      App.UI.openModal('Yeni Özel Paket Oluştur', `
        <form id="new-pack-form" class="list-stack">
          <label class="section-label" for="np-name">${App.UI.escapeHtml(game.title)} için paket adı</label>
          <input id="np-name" class="input" placeholder="Örn: Bizim Sınıf, 10-B Özel..." maxlength="32" required>
          <button class="btn btn-primary btn-block" type="submit">Oluştur</button>
        </form>
      `, (body) => {
        body.querySelector('#new-pack-form').addEventListener('submit', (ev) => {
          ev.preventDefault();
          const name = body.querySelector('#np-name').value.trim();
          if (!name) return;
          const created = App.Store.createPack(game.id, name);
          if (created) {
            selectedPackId = created.id;
            App.Audio.correct();
            App.UI.closeModal();
            App.UI.toast(`"${name}" paketi oluşturuldu!`, 'success');
            render(root);
          }
        });
      });
    });

    const delPackBtn = root.querySelector('#ed-del-pack');
    if (delPackBtn && activePack) {
      delPackBtn.addEventListener('click', () => {
        if (confirm(`"${activePack.name}" paketi kalıcı olarak silinsin mi?`)) {
          App.Store.deletePack(game.id, activePack.id);
          selectedPackId = null;
          App.Audio.pass();
          render(root);
        }
      });
    }

    const resetBtn = root.querySelector('#ed-reset-game');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm(`${game.title} için varsayılan başlangıç paketine dönülsün mü?`)) {
          App.Store.resetGamePacks(game.id);
          selectedPackId = null;
          App.Audio.tap();
          App.UI.toast('Varsayılan paket geri yüklendi.', 'info');
          render(root);
        }
      });
    }

    const addForm = root.querySelector('#ed-add-form');
    if (addForm && activePack) {
      addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let newItem = null;
        if (game.itemKind === 'taboo') {
          const word = root.querySelector('#ed-tb-word').value.trim().toLocaleUpperCase('tr-TR');
          const forbidden = root.querySelector('#ed-tb-forb').value.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 5);
          if (!word || forbidden.length < 3) {
            App.Audio.error();
            App.UI.toast('Ana kelime ve virgülle ayrılmış en az 3 yasaklı kelime gir.', 'warn');
            return;
          }
          newItem = { word, forbidden };
        } else if (game.itemKind === 'wavelength') {
          const left = root.querySelector('#ed-wl-l').value.trim();
          const right = root.querySelector('#ed-wl-r').value.trim();
          if (!left || !right) return;
          newItem = { left, right };
        } else if (game.itemKind === 'ranking') {
          const theme = root.querySelector('#ed-rk-theme').value.trim();
          const items = root.querySelector('#ed-rk-items').value.split(/[\n,]+/).map((x) => x.trim()).filter(Boolean);
          if (!theme || items.length < 5) {
            App.Audio.error();
            App.UI.toast('Tema adı ve en az 5 öğe gir.', 'warn');
            return;
          }
          newItem = { theme, items };
        } else if (game.itemKind === 'artist') {
          const category = root.querySelector('#ed-ar-cat').value.trim();
          const word = root.querySelector('#ed-ar-word').value.trim();
          if (!category || !word) return;
          newItem = { category, word };
        } else if (game.itemKind === 'tod') {
          const text = root.querySelector('#ed-text').value.trim();
          if (!text) return;
          newItem = {
            type: root.querySelector('#ed-tod-type').value,
            level: root.querySelector('#ed-tod-level').value,
            text
          };
        } else if (game.itemKind === 'pair') {
          const a = root.querySelector('#ed-a').value.trim();
          const b = root.querySelector('#ed-b').value.trim();
          if (!a || !b) return;
          newItem = { a, b };
        } else if (game.itemKind === 'spy') {
          const word = root.querySelector('#ed-word').value.trim();
          const decoy = root.querySelector('#ed-decoy').value.trim();
          if (!word || !decoy) return;
          newItem = { word, decoy };
        } else if (game.itemKind === 'draft') {
          const theme = root.querySelector('#ed-theme').value.trim();
          const rawLines = root.querySelector('#ed-options').value.split('\n').map((l) => l.trim()).filter(Boolean);
          const options = rawLines.map((line) => {
            const parts = line.includes('|') ? line.split('|') : line.split(':');
            const name = (parts[0] || '').trim();
            const tag = (parts[1] || 'Genel').trim();
            const desc = (parts[2] || '').trim();
            return name ? { name, tag, desc } : null;
          }).filter(Boolean);
          if (!theme || options.length < 4) {
            App.Audio.error();
            App.UI.toast('Lütfen bir tema ve en az 4 ürün satırı gir.', 'warn');
            return;
          }
          newItem = { theme, options };
        } else {
          const text = root.querySelector('#ed-text').value.trim();
          if (!text) return;
          newItem = text;
        }

        App.Store.addItemToPack(game.id, activePack.id, newItem);
        App.Audio.correct();
        App.UI.toast('Yeni içerik eklendi!', 'success');
        render(root);
      });
    }

    root.querySelectorAll('[data-del-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!activePack) return;
        App.Store.removeItemFromPack(game.id, activePack.id, Number(btn.dataset.delItem));
        App.Audio.tap();
        render(root);
      });
    });
  }

  App.Editor = { render };
})();
